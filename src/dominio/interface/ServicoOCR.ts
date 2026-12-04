export interface ResultadoExtracaoOCR {
    descricao: string;
    data: Date;
    valor: number;
    categoriaSugeridaNome?: string;
}

export interface ServicoOCR {
    extrairDados(chaveArmazenamento: string, mimeType: string): Promise<ResultadoExtracaoOCR>;
}