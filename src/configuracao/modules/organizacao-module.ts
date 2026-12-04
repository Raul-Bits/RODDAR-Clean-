import { OrganizacaoBD } from "../../infraestrutura/bd/postgres/OrganizacaoBD";
import { usuarioRepositorio } from "./usuario-module";
import { CriarOrganizacao } from "../../aplicacao/casoDeUso/organizacao/CriarOrganizacao";
import { OrganizacaoController } from "../../infraestrutura/web/express/controle/OrganizacaoController";

export const organizacaoRepositorio = new OrganizacaoBD();

export function criarOrganizacaoController(): OrganizacaoController {
    const criarOrganizacao = new CriarOrganizacao(usuarioRepositorio, organizacaoRepositorio);

    return new OrganizacaoController(criarOrganizacao);
}