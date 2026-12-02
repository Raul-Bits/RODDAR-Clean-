import { MembroOrganizacao } from "../entidade/MembroOrganizacao";

export interface MembroOrganizacaoRepositorio {
    salvar(membro: MembroOrganizacao): Promise<void>;
    buscarPorId(id: string): Promise<MembroOrganizacao | null>;
    buscarPorOrganizacaoEUsuario(organizacaoId: string, usuarioId: string): Promise<MembroOrganizacao | null>;
    listarPorOrganizacao(organizacaoId: string): Promise<MembroOrganizacao[]>;
    atualizar(membro: MembroOrganizacao): Promise<void>;
}