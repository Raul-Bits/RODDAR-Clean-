export interface IniciarViagemInputDTO {
    viagemId: string;
}

export interface ConcluirViagemInputDTO {
    viagemId: string;
    dataFim: string;
}

export interface CancelarViagemInputDTO {
    viagemId: string;
    motivo: string;
}