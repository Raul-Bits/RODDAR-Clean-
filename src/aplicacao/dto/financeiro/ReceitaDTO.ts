export interface RegistrarReceitaInputDTO {
    viagemId: string;
    descricao: string;
    valor: number;
    data: string;
}

export interface AtualizarReceitaInputDTO {
    receitaId: string;
    descricao: string;
    valor: number;
    data: string;
}

export interface ReceitaOutputDTO {
    id: string;
    viagemId: string;
    descricao: string;
    valor: number;
    data: Date;
    criadoEm: Date;
}