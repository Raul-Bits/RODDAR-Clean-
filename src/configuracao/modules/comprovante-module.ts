import { ComprovanteBD } from "../../infraestrutura/bd/postgres/ComprovanteBD";
import { ResultadoExtracaoOCR, ServicoOCR } from "../../dominio/interface/ServicoOCR";
import { viagemRepositorio } from "./viagem-module";
import { categoriaRepositorio, despesaRepositorio } from "./financeiro-module";
import { EnviarComprovante } from "../../aplicacao/casoDeUso/comprovante/EnviarComprovante";
import { ProcessarComprovanteOCR } from "../../aplicacao/casoDeUso/comprovante/ProcessarComprovanteOCR";
import { ConfirmarComprovante } from "../../aplicacao/casoDeUso/comprovante/ConfirmarComprovante";
import { ListarComprovantesViagem } from "../../aplicacao/casoDeUso/comprovante/ListarComprovantesViagem";
import { ReprocessarComprovante } from "../../aplicacao/casoDeUso/comprovante/ReprocessarComprovante";
import { ComprovanteController } from "../../infraestrutura/web/express/controle/ComprovanteController";

class ServicoOCRSimulado implements ServicoOCR {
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

export const comprovanteRepositorio = new ComprovanteBD();

export function criarComprovanteController(): ComprovanteController {
    const servicoOCR = new ServicoOCRSimulado();

    const enviarComprovante = new EnviarComprovante(comprovanteRepositorio, viagemRepositorio);
    const processarComprovanteOCR = new ProcessarComprovanteOCR(
        comprovanteRepositorio,
        viagemRepositorio,
        categoriaRepositorio,
        servicoOCR
    );
    const confirmarComprovante = new ConfirmarComprovante(
        comprovanteRepositorio,
        despesaRepositorio,
        viagemRepositorio,
        categoriaRepositorio
    );
    const listarComprovantesViagem = new ListarComprovantesViagem(
        comprovanteRepositorio,
        viagemRepositorio
    );
    const reprocessarComprovante = new ReprocessarComprovante(
        comprovanteRepositorio,
        despesaRepositorio
    );

    return new ComprovanteController(
        enviarComprovante,
        processarComprovanteOCR,
        confirmarComprovante,
        listarComprovantesViagem,
        reprocessarComprovante
    );
}