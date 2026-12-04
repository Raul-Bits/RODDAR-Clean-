export interface DespesaPorCategoriaDTO {
    categoriaId: string;
    categoriaNome: string;
    total: number;
}

export interface ResumoViagemOutputDTO {
    viagemId: string;
    origem: string;
    destino: string;
    status: string;
    totalReceitas: number;
    totalDespesas: number;
    resultado: number;
    despesasPorCategoria: DespesaPorCategoriaDTO[];
}

export interface ConsultarResumoConsolidadoInputDTO {
    organizacaoId: string;
    solicitanteMembroId?: string | undefined;
    dataInicio?: string | undefined;
    dataFim?: string | undefined;
    veiculoId?: string | undefined;
    motoristaId?: string | undefined;
    incluirCanceladas?: boolean | undefined;
}

export interface ResumoConsolidadoOutputDTO {
    organizacaoId: string;
    quantidadeViagens: number;
    totalReceitas: number;
    totalDespesas: number;
    resultado: number;
    despesasPorCategoria: DespesaPorCategoriaDTO[];
}