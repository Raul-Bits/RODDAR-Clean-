import { ComprovanteRepositorio } from "../../../dominio/interface/ComprovanteRepositorio";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ComprovanteOutputDTO } from "../../dto/comprovante/ComprovanteDTO";

export class ReprocessarComprovante {
    constructor(
        private readonly comprovanteRepositorio: ComprovanteRepositorio,
        private readonly despesaRepositorio: DespesaRepositorio
    ) {}

    public async executar(comprovanteId: string): Promise<ComprovanteOutputDTO> {
        const comprovante = await this.comprovanteRepositorio.buscarPorId(comprovanteId);
        if (!comprovante) {
            throw new Error("Comprovante não encontrado!");
        }

        const despesaConfirmada = await this.despesaRepositorio.buscarPorComprovanteId(comprovante.id);
        if (despesaConfirmada) {
            throw new Error("Comprovante já possui despesa confirmada e não pode ser reprocessado!");
        }

        comprovante.solicitarReprocessamento();
        await this.comprovanteRepositorio.atualizar(comprovante);

        return {
            id: comprovante.id,
            viagemId: comprovante.viagemId,
            chaveArmazenamento: comprovante.chaveArmazenamento,
            nomeArquivo: comprovante.nomeArquivo,
            mimeType: comprovante.mimeType,
            status: comprovante.status,
            sugestao: comprovante.sugestao,
            mensagemErro: comprovante.mensagemErro,
            criadoEm: comprovante.criadoEm,
        };
    }
}