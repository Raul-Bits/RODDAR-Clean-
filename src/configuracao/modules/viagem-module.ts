import { ViagemBD } from "../../infraestrutura/bd/postgres/ViagemBD";
import { organizacaoRepositorio } from "./organizacao-module";
import { veiculoRepositorio } from "./veiculo-module";
import { membroRepositorio } from "./membro-module";
import { CriarViagem } from "../../aplicacao/casoDeUso/viagem/CriarViagem";
import { ListarViagensOrganizacao } from "../../aplicacao/casoDeUso/viagem/ListarViagensOrganizacao";
import { IniciarViagem } from "../../aplicacao/casoDeUso/viagem/IniciarViagem";
import { ConcluirViagem } from "../../aplicacao/casoDeUso/viagem/ConcluirViagem";
import { CancelarViagem } from "../../aplicacao/casoDeUso/viagem/CancelarViagem";
import { ViagemController } from "../../infraestrutura/web/express/controle/ViagemController";

export const viagemRepositorio = new ViagemBD();

export function criarViagemController(): ViagemController {
    const criarViagem = new CriarViagem(
        viagemRepositorio,
        organizacaoRepositorio,
        veiculoRepositorio,
        membroRepositorio
    );
    const listarViagens = new ListarViagensOrganizacao(
        viagemRepositorio,
        organizacaoRepositorio
    );
    const iniciarViagem = new IniciarViagem(viagemRepositorio);
    const concluirViagem = new ConcluirViagem(viagemRepositorio);
    const cancelarViagem = new CancelarViagem(viagemRepositorio);

    return new ViagemController(
        criarViagem,
        listarViagens,
        iniciarViagem,
        concluirViagem,
        cancelarViagem
    );
}