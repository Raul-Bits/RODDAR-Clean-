import { PapelMembro } from "../../../dominio/entidade/MembroOrganizacao";

export interface ListarMembrosOrganizacaoInputDTO {
    organizacaoId: string;
}

export interface MembroOrganizacaoItemDTO {
    id: string;
    organizacaoId: string;
    usuarioId: string;
    papel: PapelMembro;
    ativo: boolean;
    criadoEm: Date;
}