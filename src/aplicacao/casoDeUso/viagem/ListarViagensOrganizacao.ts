import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ViagemOutputDTO } from "../../dto/viagem/CriarViagemDTO";

export class ListarViagensOrganizacao {
    constructor(
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio
    ) {}

    public async executar(organizacaoId: string): Promise<ViagemOutputDTO[]> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        const viagens = await this.viagemRepositorio.listarPorOrganizacao(organizacaoId);

        return viagens.map((v) => ({
            id: v.id,
            organizacaoId: v.organizacaoId,
            veiculoId: v.veiculoId,
            motoristaId: v.motoristaId,
            origem: v.origem,
            destino: v.destino,
            dataInicio: v.dataInicio,
            dataFim: v.dataFim,
            status: v.status,
            motivoCancelamento: v.motivoCancelamento,
            criadoEm: v.criadoEm,
        }));
    }
}