export interface RegistrarDespesaInputDTO {
    viagemId: string;
    categoriaId: string;
    descricao: string;
    valor: number;
    data: string;
    comprovanteId?: string | null;
}

export interface AtualizarDespesaInputDTO {
    despesaId: string;
    categoriaId: string;
    descricao: string;
    valor: number;
    data: string;
}

export interface DespesaOutputDTO {
    id: string;
    viagemId: string;
    categoriaId: string;
    comprovanteId: string | null;
    descricao: string;
    valor: number;
    data: Date;
    criadoEm: Date;
}