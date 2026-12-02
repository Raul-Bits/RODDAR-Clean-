import { PapelMembro } from "../../../dominio/entidade/MembroOrganizacao";

export interface VincularMembroInputDTO {
    organizacaoId: string;
    usuarioId: string;
    papel: PapelMembro;
}

export interface VincularMembroOutputDTO {
    id: string;
    organizacaoId: string;
    usuarioId: string;
    papel: PapelMembro;
    ativo: boolean;
    criadoEm: Date;
}