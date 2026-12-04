import { Veiculo } from "../entidade/Veiculo";

export interface VeiculoRepositorio {
    salvar(veiculo: Veiculo): Promise<void>;
    buscarPorId(id: string): Promise<Veiculo | null>;
    buscarPorPlaca(placa: string): Promise<Veiculo | null>;
    listarPorOrganizacao(organizacaoId: string): Promise<Veiculo[]>;
    atualizar(veiculo: Veiculo): Promise<void>;
}