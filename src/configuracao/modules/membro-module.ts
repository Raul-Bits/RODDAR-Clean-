import { MembroOrganizacaoBD } from "../../infraestrutura/bd/postgres/MembroOrganizacaoBD";
import { organizacaoRepositorio } from "./organizacao-module";
import { usuarioRepositorio } from "./usuario-module";
import { VincularMembro } from "../../aplicacao/casoDeUso/membro/VincularMembro";
import { ListarMembrosOrganizacao } from "../../aplicacao/casoDeUso/membro/ListarMembrosOrganizacao";
import { MembroOrganizacaoController } from "../../infraestrutura/web/express/controle/MembroOrganizacaoController";

export const membroRepositorio = new MembroOrganizacaoBD();

const vincularMembro = new VincularMembro(
    membroRepositorio,
    organizacaoRepositorio,
    usuarioRepositorio
);
const listarMembros = new ListarMembrosOrganizacao(
    membroRepositorio,
    organizacaoRepositorio
);

export const membroOrganizacaoController = new MembroOrganizacaoController(
    vincularMembro,
    listarMembros
);