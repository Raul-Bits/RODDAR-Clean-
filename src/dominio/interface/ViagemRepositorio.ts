import { Viagem } from "../entidade/Viagem";

export interface ViagemRepositorio {
    salvar(viagem: Viagem): Promise<void>;
    buscarPorId(id: string): Promise<Viagem | null>;
    listarPorOrganizacao(organizacaoId: string): Promise<Viagem[]>;
    atualizar(viagem: Viagem): Promise<void>;
}