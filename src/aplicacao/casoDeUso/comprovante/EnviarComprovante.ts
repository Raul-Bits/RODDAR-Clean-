import { Comprovante } from "../../../dominio/entidade/Comprovante";
import { ComprovanteRepositorio } from "../../../dominio/interface/ComprovanteRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ComprovanteOutputDTO, EnviarComprovanteInputDTO } from "../../dto/comprovante/ComprovanteDTO";

export class EnviarComprovante {
    constructor(
        private readonly comprovanteRepositorio: ComprovanteRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(input: EnviarComprovanteInputDTO): Promise<ComprovanteOutputDTO> {
        const viagem = await this.viagemRepositorio.buscarPorId(input.viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }
        if (viagem.status === "cancelada") {
            throw new Error("Viagens canceladas não permitem envio de comprovantes!");
        }

        const chavePrivada = `privado/organizacoes/${viagem.organizacaoId}/viagens/${viagem.id}/${crypto.randomUUID()}-${input.nomeArquivo}`;

        const comprovante = Comprovante.criar(
            input.viagemId,
            chavePrivada,
            input.nomeArquivo,
            input.mimeType
        );

        await this.comprovanteRepositorio.salvar(comprovante);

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