import { MembroOrganizacaoBD } from "../../infraestrutura/bd/postgres/MembroOrganizacaoBD";
import { organizacaoRepositorio } from "./organizacao-module";
import { usuarioRepositorio } from "./usuario-module";
import { VincularMembro } from "../../aplicacao/casoDeUso/membro/VincularMembro";
import { ListarMembrosOrganizacao } from "../../aplicacao/casoDeUso/membro/ListarMembrosOrganizacao";
import { MembroOrganizacaoController } from "../../infraestrutura/web/express/controle/MembroOrganizacaoController";

export const membroRepositorio = new MembroOrganizacaoBD();

export function criarMembroOrganizacaoController(): MembroOrganizacaoController {
    const vincularMembro = new VincularMembro(
        membroRepositorio,
        organizacaoRepositorio,
        usuarioRepositorio
    );
    const listarMembros = new ListarMembrosOrganizacao(
        membroRepositorio,
        organizacaoRepositorio
    );

    return new MembroOrganizacaoController(vincularMembro, listarMembros);
}