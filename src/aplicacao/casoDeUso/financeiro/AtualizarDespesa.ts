import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { AtualizarDespesaInputDTO, DespesaOutputDTO } from "../../dto/financeiro/DespesaDTO";

export class AtualizarDespesa {
    constructor(
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio
    ) {}

    public async executar(input: AtualizarDespesaInputDTO): Promise<DespesaOutputDTO> {
        const despesa = await this.despesaRepositorio.buscarPorId(input.despesaId);
        if (!despesa) {
            throw new Error("Despesa não encontrada!");
        }

        const viagem = await this.viagemRepositorio.buscarPorId(despesa.viagemId);
        if (!viagem || viagem.status === "cancelada") {
            throw new Error("Não é possível alterar lançamentos de uma viagem cancelada!");
        }

        const categoria = await this.categoriaRepositorio.buscarPorId(input.categoriaId);
        if (!categoria || !categoria.ativa) {
            throw new Error("Categoria não encontrada ou desativada!");
        }
        if (categoria.organizacaoId !== null && categoria.organizacaoId !== viagem.organizacaoId) {
            throw new Error("A categoria não pertence à organização desta viagem!");
        }

        despesa.atualizar(input.categoriaId, input.descricao, input.valor, new Date(input.data));
        await this.despesaRepositorio.atualizar(despesa);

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