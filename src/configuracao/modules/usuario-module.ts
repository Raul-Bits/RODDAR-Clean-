import { UsuarioBD } from "../../infraestrutura/bd/postgres/UsuarioBD";
import { CadastrarUsuario } from "../../aplicacao/casoDeUso/usuario/CadastrarUsuario";
import { AutenticarUsuario } from "../../aplicacao/casoDeUso/usuario/AutenticarUsuario";
import { UsuarioController } from "../../infraestrutura/web/express/controle/UsuarioController";

export const usuarioRepositorio = new UsuarioBD();

const cadastrarUsuario = new CadastrarUsuario(usuarioRepositorio);
const autenticarUsuario = new AutenticarUsuario(usuarioRepositorio);

export const usuarioController = new UsuarioController(cadastrarUsuario, autenticarUsuario);