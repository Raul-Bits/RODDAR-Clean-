import { ResultadoExtracaoOCR, ServicoOCR } from "../../dominio/interface/ServicoOCR";

export class ServicoOCRSimulado implements ServicoOCR {
    public async extrairDados(chaveArmazenamento: string, _mimeType: string): Promise<ResultadoExtracaoOCR> {
        if (chaveArmazenamento.toLowerCase().includes("ilegivel")) {
            throw new Error("Imagem ilegível ou sem dados fiscais reconhecíveis.");
        }

        return {
            descricao: "Abastecimento Diesel S10 - Posto Rodovia",
            data: new Date(),
            valor: 450.75,
            categoriaSugeridaNome: "Combustível",
        };
    }
}
