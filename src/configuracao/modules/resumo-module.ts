import { organizacaoRepositorio } from "./organizacao-module";
import { membroRepositorio } from "./membro-module";
import { viagemRepositorio } from "./viagem-module";
import { categoriaRepositorio, despesaRepositorio, receitaRepositorio } from "./financeiro-module";
import { ConsultarResumoViagem } from "../../aplicacao/casoDeUso/resumo/ConsultarResumoViagem";
import { ConsultarResumoConsolidado } from "../../aplicacao/casoDeUso/resumo/ConsultarResumoConsolidado";
import { ResumoController } from "../../infraestrutura/web/express/controle/ResumoController";

export function criarResumoController(): ResumoController {
    const consultarResumoViagem = new ConsultarResumoViagem(
        viagemRepositorio,
        receitaRepositorio,
        despesaRepositorio,
        categoriaRepositorio
    );

    const consultarResumoConsolidado = new ConsultarResumoConsolidado(
        organizacaoRepositorio,
        membroRepositorio,
        viagemRepositorio,
        receitaRepositorio,
        despesaRepositorio,
        categoriaRepositorio
    );

    return new ResumoController(consultarResumoViagem, consultarResumoConsolidado);
}