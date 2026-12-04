import { StatusComprovante, SugestaoOCR } from "../../../dominio/entidade/Comprovante";

export interface EnviarComprovanteInputDTO {
    viagemId: string;
    nomeArquivo: string;
    mimeType: string;
}

export interface ConfirmarComprovanteInputDTO {
    comprovanteId: string;
    categoriaId: string;
    descricao: string;
    valor: number;
    data: string;
}

export interface ComprovanteOutputDTO {
    id: string;
    viagemId: string;
    chaveArmazenamento: string;
    nomeArquivo: string;
    mimeType: string;
    status: StatusComprovante;
    sugestao: SugestaoOCR | null;
    mensagemErro: string | null;
    criadoEm: Date;
}