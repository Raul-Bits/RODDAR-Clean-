import { StatusViagem } from "../../../dominio/entidade/Viagem";

export interface CriarViagemInputDTO {
    organizacaoId: string;
    veiculoId: string;
    motoristaId: string;
    origem: string;
    destino: string;
    dataInicio: string;
}

export interface ViagemOutputDTO {
    id: string;
    organizacaoId: string;
    veiculoId: string;
    motoristaId: string;
    origem: string;
    destino: string;
    dataInicio: Date;
    dataFim: Date | null;
    status: StatusViagem;
    motivoCancelamento: string | null;
    criadoEm: Date;
}