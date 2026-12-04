export interface ListarVeiculosOrganizacaoInputDTO {
    organizacaoId: string;
}

export interface VeiculoItemDTO {
    id: string;
    organizacaoId: string;
    placa: string;
    modelo: string;
    capacidadeKg: number;
    ativo: boolean;
    criadoEm: Date;
}