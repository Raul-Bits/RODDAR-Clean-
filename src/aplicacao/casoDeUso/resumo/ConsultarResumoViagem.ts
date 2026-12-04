import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { DespesaPorCategoriaDTO, ResumoViagemOutputDTO } from "../../dto/resumo/ResumoFinanceiroDTO";

export class ConsultarResumoViagem {
    constructor(
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly receitaRepositorio: ReceitaRepositorio,
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio
    ) {}

    public async executar(viagemId: string): Promise<ResumoViagemOutputDTO> {
        const viagem = await this.viagemRepositorio.buscarPorId(viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }

        const [receitas, despesas, categorias] = await Promise.all([
            this.receitaRepositorio.listarPorViagem(viagemId),
            this.despesaRepositorio.listarPorViagem(viagemId),
            this.categoriaRepositorio.listarDisponiveisPorOrganizacao(viagem.organizacaoId),
        ]);

        const mapaCategorias = new Map<string, string>();
        for (const cat of categorias) {
            mapaCategorias.set(cat.id, cat.nome);
        }

        const somaReceitas = receitas.reduce((acc, r) => acc + r.valor, 0);
        const somaDespesas = despesas.reduce((acc, d) => acc + d.valor, 0);

        const totaisPorCategoria = new Map<string, number>();
        for (const despesa of despesas) {
            const atual = totaisPorCategoria.get(despesa.categoriaId) ?? 0;
            totaisPorCategoria.set(despesa.categoriaId, atual + despesa.valor);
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
            viagemId: viagem.id,
            origem: viagem.origem,
            destino: viagem.destino,
            status: viagem.status,
            totalReceitas,
            totalDespesas,
            resultado,
            despesasPorCategoria,
        };
    }
}