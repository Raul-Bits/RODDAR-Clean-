import { ComprovanteRepositorio } from "../../../dominio/interface/ComprovanteRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ComprovanteOutputDTO } from "../../dto/comprovante/ComprovanteDTO";

export class ListarComprovantesViagem {
    constructor(
        private readonly comprovanteRepositorio: ComprovanteRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(viagemId: string): Promise<ComprovanteOutputDTO[]> {
        const viagem = await this.viagemRepositorio.buscarPorId(viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }

        const comprovantes = await this.comprovanteRepositorio.listarPorViagem(viagemId);

        return comprovantes.map((c) => ({
            id: c.id,
            viagemId: c.viagemId,
            chaveArmazenamento: c.chaveArmazenamento,
            nomeArquivo: c.nomeArquivo,
            mimeType: c.mimeType,
            status: c.status,
            sugestao: c.sugestao,
            mensagemErro: c.mensagemErro,
            criadoEm: c.criadoEm,
        }));
    }
}