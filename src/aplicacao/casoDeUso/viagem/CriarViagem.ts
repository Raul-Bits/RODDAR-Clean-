import { Viagem } from "../../../dominio/entidade/Viagem";
import { MembroOrganizacaoRepositorio } from "../../../dominio/interface/MembroOrganizacaoRepositorio";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { VeiculoRepositorio } from "../../../dominio/interface/VeiculoRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { CriarViagemInputDTO, ViagemOutputDTO } from "../../dto/viagem/CriarViagemDTO";

export class CriarViagem {
    constructor(
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio,
        private readonly veiculoRepositorio: VeiculoRepositorio,
        private readonly membroRepositorio: MembroOrganizacaoRepositorio
    ) {}

    public async executar(input: CriarViagemInputDTO): Promise<ViagemOutputDTO> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(input.organizacaoId);
        if (!organizacao || !organizacao.ativa) {
            throw new Error("Organização não encontrada ou desativada!");
        }

        const veiculo = await this.veiculoRepositorio.buscarPorId(input.veiculoId);
        if (!veiculo || veiculo.organizacaoId !== input.organizacaoId) {
            throw new Error("Veículo não pertence a esta organização!");
        }
        if (!veiculo.ativo) {
            throw new Error("O veículo selecionado está desativado!");
        }

        const motorista = await this.membroRepositorio.buscarPorId(input.motoristaId);
        if (!motorista || motorista.organizacaoId !== input.organizacaoId) {
            throw new Error("Motorista não pertence a esta organização!");
        }
        if (!motorista.ativo) {
            throw new Error("O motorista selecionado está desativado!");
        }

        const viagem = Viagem.criar(
            input.organizacaoId,
            input.veiculoId,
            input.motoristaId,
            input.origem,
            input.destino,
            new Date(input.dataInicio)
        );

        await this.viagemRepositorio.salvar(viagem);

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