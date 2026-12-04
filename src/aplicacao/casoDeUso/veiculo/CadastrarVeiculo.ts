import { Veiculo } from "../../../dominio/entidade/Veiculo";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { VeiculoRepositorio } from "../../../dominio/interface/VeiculoRepositorio";
import { CadastrarVeiculoInputDTO, CadastrarVeiculoOutputDTO } from "../../dto/veiculo/CadastrarVeiculoDTO";

export class CadastrarVeiculo {
    constructor(
        private readonly veiculoRepositorio: VeiculoRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio
    ) {}

    public async executar(input: CadastrarVeiculoInputDTO): Promise<CadastrarVeiculoOutputDTO> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(input.organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        if (!organizacao.ativa) {
            throw new Error("Não é possível cadastrar veículos em uma organização desativada!");
        }

        const placaNormalizada = input.placa?.trim().toUpperCase();
        const veiculoExistente = await this.veiculoRepositorio.buscarPorPlaca(placaNormalizada);
        if (veiculoExistente) {
            throw new Error("Já existe um veículo cadastrado com esta placa!");
        }

        const veiculo = Veiculo.criar(
            input.organizacaoId,
            input.placa,
            input.modelo,
            input.capacidadeKg
        );

        await this.veiculoRepositorio.salvar(veiculo);

        return {
            id: veiculo.id,
            organizacaoId: veiculo.organizacaoId,
            placa: veiculo.placa,
            modelo: veiculo.modelo,
            capacidadeKg: veiculo.capacidadeKg,
            ativo: veiculo.ativo,
            criadoEm: veiculo.criadoEm,
        };
    }
}