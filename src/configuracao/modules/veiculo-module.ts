import { VeiculoBD } from "../../infraestrutura/bd/postgres/VeiculoBD";
import { organizacaoRepositorio } from "./organizacao-module";
import { CadastrarVeiculo } from "../../aplicacao/casoDeUso/veiculo/CadastrarVeiculo";
import { ListarVeiculosOrganizacao } from "../../aplicacao/casoDeUso/veiculo/ListarVeiculosOrganizacao";
import { VeiculoController } from "../../infraestrutura/web/express/controle/VeiculoController";

export const veiculoRepositorio = new VeiculoBD();

export function criarVeiculoController(): VeiculoController {
    const cadastrarVeiculo = new CadastrarVeiculo(
        veiculoRepositorio,
        organizacaoRepositorio
    );
    const listarVeiculos = new ListarVeiculosOrganizacao(
        veiculoRepositorio,
        organizacaoRepositorio
    );

    return new VeiculoController(cadastrarVeiculo, listarVeiculos);
}