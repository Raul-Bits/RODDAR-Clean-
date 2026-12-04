export interface CadastrarVeiculoInputDTO {
    organizacaoId: string;
    placa: string;
    modelo: string;
    capacidadeKg: number;
}

export interface CadastrarVeiculoOutputDTO {
    id: string;
    organizacaoId: string;
    placa: string;
    modelo: string;
    capacidadeKg: number;
    ativo: boolean;
    criadoEm: Date;
}