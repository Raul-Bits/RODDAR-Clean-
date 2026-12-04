import { Despesa } from "../../../dominio/entidade/Despesa";
import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { DespesaOutputDTO, RegistrarDespesaInputDTO } from "../../dto/financeiro/DespesaDTO";

export class RegistrarDespesa {
    constructor(
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio
    ) {}

    public async executar(input: RegistrarDespesaInputDTO): Promise<DespesaOutputDTO> {
        const viagem = await this.viagemRepositorio.buscarPorId(input.viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }
        if (viagem.status === "cancelada") {
            throw new Error("Viagens canceladas não permitem novos lançamentos!");
        }

        const categoria = await this.categoriaRepositorio.buscarPorId(input.categoriaId);
        if (!categoria || !categoria.ativa) {
            throw new Error("Categoria não encontrada ou desativada!");
        }
        if (categoria.organizacaoId !== null && categoria.organizacaoId !== viagem.organizacaoId) {
            throw new Error("A categoria não pertence à organização desta viagem!");
        }

        const despesa = Despesa.criar(
            input.viagemId,
            input.categoriaId,
            input.descricao,
            input.valor,
            new Date(input.data),
            input.comprovanteId ?? null
        );

        await this.despesaRepositorio.salvar(despesa);

        return {
            id: despesa.id,
            viagemId: despesa.viagemId,
            categoriaId: despesa.categoriaId,
            comprovanteId: despesa.comprovanteId,
            descricao: despesa.descricao,
            valor: despesa.valor,
            data: despesa.data,
            criadoEm: despesa.criadoEm,
        };
    }
}