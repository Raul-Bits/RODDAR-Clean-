import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ViagemOutputDTO } from "../../dto/viagem/CriarViagemDTO";
import { ConcluirViagemInputDTO } from "../../dto/viagem/TransicaoViagemDTO";

export class ConcluirViagem {
    constructor(private readonly viagemRepositorio: ViagemRepositorio) {}

    public async executar(input: ConcluirViagemInputDTO): Promise<ViagemOutputDTO> {
        const viagem = await this.viagemRepositorio.buscarPorId(input.viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }

        viagem.concluir(new Date(input.dataFim));
        await this.viagemRepositorio.atualizar(viagem);

        return {
            id: viagem.id,
            organizacaoId: viagem.organizacaoId,
            veiculoId: viagem.veiculoId,
            motoristaId: viagem.motoristaId,
            origem: viagem.origem,
            destino: viagem.destino,
            dataInicio: viagem.dataInicio,
            dataFim: viagem.dataFim,
            status: viagem.status,
            motivoCancelamento: viagem.motivoCancelamento,
            criadoEm: viagem.criadoEm,
        };
    }
}