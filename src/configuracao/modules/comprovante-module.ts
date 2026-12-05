import { ComprovanteBD } from "../../infraestrutura/bd/postgres/ComprovanteBD";
import { ServicoOCRSimulado } from "../../infraestrutura/ocr/ServicoOCRSimulado";
import { viagemRepositorio } from "./viagem-module";
import { categoriaRepositorio, despesaRepositorio } from "./financeiro-module";
import { EnviarComprovante } from "../../aplicacao/casoDeUso/comprovante/EnviarComprovante";
import { ProcessarComprovanteOCR } from "../../aplicacao/casoDeUso/comprovante/ProcessarComprovanteOCR";
import { ConfirmarComprovante } from "../../aplicacao/casoDeUso/comprovante/ConfirmarComprovante";
import { ListarComprovantesViagem } from "../../aplicacao/casoDeUso/comprovante/ListarComprovantesViagem";
import { ReprocessarComprovante } from "../../aplicacao/casoDeUso/comprovante/ReprocessarComprovante";
import { ComprovanteController } from "../../infraestrutura/web/express/controle/ComprovanteController";

export const comprovanteRepositorio = new ComprovanteBD();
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

export const comprovanteController = new ComprovanteController(
    enviarComprovante,
    processarComprovanteOCR,
    confirmarComprovante,
    listarComprovantesViagem,
    reprocessarComprovante
);