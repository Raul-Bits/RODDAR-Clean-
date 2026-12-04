import { CategoriaDespesaBD } from "../../infraestrutura/bd/postgres/CategoriaDespesaBD";
import { ReceitaBD } from "../../infraestrutura/bd/postgres/ReceitaBD";
import { DespesaBD } from "../../infraestrutura/bd/postgres/DespesaBD";
import { organizacaoRepositorio } from "./organizacao-module";
import { viagemRepositorio } from "./viagem-module";
import { ListarCategoriasOrganizacao } from "../../aplicacao/casoDeUso/financeiro/ListarCategoriasOrganizacao";
import { RegistrarReceita } from "../../aplicacao/casoDeUso/financeiro/RegistrarReceita";
import { ListarReceitasViagem } from "../../aplicacao/casoDeUso/financeiro/ListarReceitasViagem";
import { AtualizarReceita } from "../../aplicacao/casoDeUso/financeiro/AtualizarReceita";
import { ExcluirReceita } from "../../aplicacao/casoDeUso/financeiro/ExcluirReceita";
import { RegistrarDespesa } from "../../aplicacao/casoDeUso/financeiro/RegistrarDespesa";
import { ListarDespesasViagem } from "../../aplicacao/casoDeUso/financeiro/ListarDespesasViagem";
import { AtualizarDespesa } from "../../aplicacao/casoDeUso/financeiro/AtualizarDespesa";
import { ExcluirDespesa } from "../../aplicacao/casoDeUso/financeiro/ExcluirDespesa";
import { FinanceiroController } from "../../infraestrutura/web/express/controle/FinanceiroController";

export const categoriaRepositorio = new CategoriaDespesaBD();
export const receitaRepositorio = new ReceitaBD();
export const despesaRepositorio = new DespesaBD();

export function criarFinanceiroController(): FinanceiroController {
    const listarCategorias = new ListarCategoriasOrganizacao(
        categoriaRepositorio,
        organizacaoRepositorio
    );
    const registrarReceita = new RegistrarReceita(
        receitaRepositorio,
        viagemRepositorio
    );
    const listarReceitas = new ListarReceitasViagem(
        receitaRepositorio,
        viagemRepositorio
    );
    const atualizarReceita = new AtualizarReceita(
        receitaRepositorio,
        viagemRepositorio
    );
    const excluirReceita = new ExcluirReceita(
        receitaRepositorio,
        viagemRepositorio
    );
    const registrarDespesa = new RegistrarDespesa(
        despesaRepositorio,
        viagemRepositorio,
        categoriaRepositorio
    );
    const listarDespesas = new ListarDespesasViagem(
        despesaRepositorio,
        viagemRepositorio
    );
    const atualizarDespesa = new AtualizarDespesa(
        despesaRepositorio,
        viagemRepositorio,
        categoriaRepositorio
    );
    const excluirDespesa = new ExcluirDespesa(
        despesaRepositorio,
        viagemRepositorio
    );

    return new FinanceiroController(
        listarCategorias,
        registrarReceita,
        listarReceitas,
        atualizarReceita,
        excluirReceita,
        registrarDespesa,
        listarDespesas,
        atualizarDespesa,
        excluirDespesa
    );
}