import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { VeiculoRepositorio } from "../../../dominio/interface/VeiculoRepositorio";
import {
    ListarVeiculosOrganizacaoInputDTO,
    VeiculoItemDTO,
} from "../../dto/veiculo/ListarVeiculosOrganizacaoDTO";

export class ListarVeiculosOrganizacao {
    constructor(
        private readonly veiculoRepositorio: VeiculoRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio
    ) {}

    public async executar(input: ListarVeiculosOrganizacaoInputDTO): Promise<VeiculoItemDTO[]> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(input.organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        const veiculos = await this.veiculoRepositorio.listarPorOrganizacao(input.organizacaoId);

        return veiculos.map((veiculo) => ({
            id: veiculo.id,
            organizacaoId: veiculo.organizacaoId,
            placa: veiculo.placa,
            modelo: veiculo.modelo,
            capacidadeKg: veiculo.capacidadeKg,
            ativo: veiculo.ativo,
            criadoEm: veiculo.criadoEm,
        }));
    }
}