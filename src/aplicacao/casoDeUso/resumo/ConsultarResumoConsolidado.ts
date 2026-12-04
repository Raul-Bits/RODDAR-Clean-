import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { MembroOrganizacaoRepositorio } from "../../../dominio/interface/MembroOrganizacaoRepositorio";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import {
    ConsultarResumoConsolidadoInputDTO,
    DespesaPorCategoriaDTO,
    ResumoConsolidadoOutputDTO,
} from "../../dto/resumo/ResumoFinanceiroDTO";

export class ConsultarResumoConsolidado {
    constructor(
        private readonly organizacaoRepositorio: OrganizacaoRepositorio,
        private readonly membroRepositorio: MembroOrganizacaoRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly receitaRepositorio: ReceitaRepositorio,
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio
    ) {}

    public async executar(input: ConsultarResumoConsolidadoInputDTO): Promise<ResumoConsolidadoOutputDTO> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(input.organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        let motoristaFiltro = input.motoristaId;

        if (input.solicitanteMembroId) {
            const solicitante = await this.membroRepositorio.buscarPorId(input.solicitanteMembroId);
            if (!solicitante || solicitante.organizacaoId !== input.organizacaoId || !solicitante.ativo) {
                throw new Error("Vínculo do solicitante inválido ou desativado nesta conta!");
            }

            if (solicitante.papel === "motorista") {
                if (input.motoristaId && input.motoristaId !== solicitante.id) {
                    throw new Error("Motorista não tem permissão para consultar dados de outro motorista!");
                }
                motoristaFiltro = solicitante.id;
            }
        }

        let dataInicioFiltro: Date | null = null;
        if (input.dataInicio) {
            dataInicioFiltro = new Date(input.dataInicio);
            if (isNaN(dataInicioFiltro.getTime())) {
                throw new Error("Data inicial inválida!");
            }
            dataInicioFiltro.setUTCHours(0, 0, 0, 0);
        }

        let dataFimFiltro: Date | null = null;
        if (input.dataFim) {
            dataFimFiltro = new Date(input.dataFim);
            if (isNaN(dataFimFiltro.getTime())) {
                throw new Error("Data final inválida!");
            }
            dataFimFiltro.setUTCHours(23, 59, 59, 999);
        }

        if (dataInicioFiltro && dataFimFiltro && dataFimFiltro < dataInicioFiltro) {
            throw new Error("A data final não pode ser anterior à data inicial!");
        }

        const todasViagens = await this.viagemRepositorio.listarPorOrganizacao(input.organizacaoId);
        const viagensFiltradas = todasViagens.filter((viagem) => {
            if (!input.incluirCanceladas && viagem.status === "cancelada") {
                return false;
            }
            if (input.veiculoId && viagem.veiculoId !== input.veiculoId) {
                return false;
            }
            if (motoristaFiltro && viagem.motoristaId !== motoristaFiltro) {
                return false;
            }
            return true;
        });

        const categorias = await this.categoriaRepositorio.listarDisponiveisPorOrganizacao(input.organizacaoId);
        const mapaCategorias = new Map<string, string>();
        for (const cat of categorias) {
            mapaCategorias.set(cat.id, cat.nome);
        }

        let somaReceitas = 0;
        let somaDespesas = 0;
        const totaisPorCategoria = new Map<string, number>();

        for (const viagem of viagensFiltradas) {
            const [receitas, despesas] = await Promise.all([
                this.receitaRepositorio.listarPorViagem(viagem.id),
                this.despesaRepositorio.listarPorViagem(viagem.id),
            ]);

            for (const receita of receitas) {
                if (dataInicioFiltro && receita.data < dataInicioFiltro) continue;
                if (dataFimFiltro && receita.data > dataFimFiltro) continue;
                somaReceitas += receita.valor;
            }

            for (const despesa of despesas) {
                if (dataInicioFiltro && despesa.data < dataInicioFiltro) continue;
                if (dataFimFiltro && despesa.data > dataFimFiltro) continue;
                somaDespesas += despesa.valor;

                const atual = totaisPorCategoria.get(despesa.categoriaId) ?? 0;
                totaisPorCategoria.set(despesa.categoriaId, atual + despesa.valor);
            }
        }

        const despesasPorCategoria: DespesaPorCategoriaDTO[] = Array.from(
            totaisPorCategoria.entries()
        ).map(([categoriaId, total]) => ({
            categoriaId,
            categoriaNome: mapaCategorias.get(categoriaId) ?? "Categoria desconhecida",
            total: Math.round(total * 100) / 100,
        }));

        const totalReceitas = Math.round(somaReceitas * 100) / 100;
        const totalDespesas = Math.round(somaDespesas * 100) / 100;
        const resultado = Math.round((totalReceitas - totalDespesas) * 100) / 100;

        return {
            organizacaoId: input.organizacaoId,
            quantidadeViagens: viagensFiltradas.length,
            totalReceitas,
            totalDespesas,
            resultado,
            despesasPorCategoria,
        };
    }
}