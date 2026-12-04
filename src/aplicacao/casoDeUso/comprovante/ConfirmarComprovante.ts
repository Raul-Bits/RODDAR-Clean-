import { Despesa } from "../../../dominio/entidade/Despesa";
import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { ComprovanteRepositorio } from "../../../dominio/interface/ComprovanteRepositorio";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ConfirmarComprovanteInputDTO } from "../../dto/comprovante/ComprovanteDTO";
import { DespesaOutputDTO } from "../../dto/financeiro/DespesaDTO";

export class ConfirmarComprovante {
    constructor(
        private readonly comprovanteRepositorio: ComprovanteRepositorio,
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio
    ) {}

    public async executar(input: ConfirmarComprovanteInputDTO): Promise<DespesaOutputDTO> {
        const comprovante = await this.comprovanteRepositorio.buscarPorId(input.comprovanteId);
        if (!comprovante) {
            throw new Error("Comprovante não encontrado!");
        }

        const viagem = await this.viagemRepositorio.buscarPorId(comprovante.viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }
        if (viagem.status === "cancelada") {
            throw new Error("Viagens canceladas não permitem confirmar lançamentos!");
        }

        // RN11: Se já existe uma despesa vinculada a este comprovante, retorna ela sem duplicar
        const despesaExistente = await this.despesaRepositorio.buscarPorComprovanteId(comprovante.id);
        if (despesaExistente) {
            return {
                id: despesaExistente.id,
                viagemId: despesaExistente.viagemId,
                categoriaId: despesaExistente.categoriaId,
                comprovanteId: despesaExistente.comprovanteId,
                descricao: despesaExistente.descricao,
                valor: despesaExistente.valor,
                data: despesaExistente.data,
                criadoEm: despesaExistente.criadoEm,
            };
        }

        const categoria = await this.categoriaRepositorio.buscarPorId(input.categoriaId);
        if (!categoria || !categoria.ativa) {
            throw new Error("Categoria não encontrada ou desativada!");
        }
        if (categoria.organizacaoId !== null && categoria.organizacaoId !== viagem.organizacaoId) {
            throw new Error("A categoria não pertence à organização desta viagem!");
        }

        const despesa = Despesa.criar(
            comprovante.viagemId,
            input.categoriaId,
            input.descricao,
            input.valor,
            new Date(input.data),
            comprovante.id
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