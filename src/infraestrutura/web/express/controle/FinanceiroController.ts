import { Request, Response } from "express";
import { ListarCategoriasOrganizacao } from "../../../../aplicacao/casoDeUso/financeiro/ListarCategoriasOrganizacao";
import { RegistrarReceita } from "../../../../aplicacao/casoDeUso/financeiro/RegistrarReceita";
import { ListarReceitasViagem } from "../../../../aplicacao/casoDeUso/financeiro/ListarReceitasViagem";
import { AtualizarReceita } from "../../../../aplicacao/casoDeUso/financeiro/AtualizarReceita";
import { ExcluirReceita } from "../../../../aplicacao/casoDeUso/financeiro/ExcluirReceita";
import { RegistrarDespesa } from "../../../../aplicacao/casoDeUso/financeiro/RegistrarDespesa";
import { ListarDespesasViagem } from "../../../../aplicacao/casoDeUso/financeiro/ListarDespesasViagem";
import { AtualizarDespesa } from "../../../../aplicacao/casoDeUso/financeiro/AtualizarDespesa";
import { ExcluirDespesa } from "../../../../aplicacao/casoDeUso/financeiro/ExcluirDespesa";

export class FinanceiroController {
    constructor(
        private readonly listarCategoriasOrganizacao: ListarCategoriasOrganizacao,
        private readonly registrarReceita: RegistrarReceita,
        private readonly listarReceitasViagem: ListarReceitasViagem,
        private readonly atualizarReceita: AtualizarReceita,
        private readonly excluirReceita: ExcluirReceita,
        private readonly registrarDespesa: RegistrarDespesa,
        private readonly listarDespesasViagem: ListarDespesasViagem,
        private readonly atualizarDespesa: AtualizarDespesa,
        private readonly excluirDespesa: ExcluirDespesa
    ) {}

    public async listarCategorias(req: Request, res: Response): Promise<Response> {
        try {
            const { organizacaoId } = req.params;
            if (!organizacaoId || typeof organizacaoId !== "string") {
                return res.status(400).json({ erro: "ID da organização inválido." });
            }
            const output = await this.listarCategoriasOrganizacao.executar(organizacaoId);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async criarReceita(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const { descricao, valor, data } = req.body;
            const output = await this.registrarReceita.executar({ viagemId, descricao, valor, data });
            return res.status(201).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async listarReceitas(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const output = await this.listarReceitasViagem.executar(viagemId);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async editarReceita(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da receita inválido." });
            }
            const { descricao, valor, data } = req.body;
            const output = await this.atualizarReceita.executar({ receitaId: id, descricao, valor, data });
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async removerReceita(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da receita inválido." });
            }
            await this.excluirReceita.executar(id);
            return res.status(204).send();
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async criarDespesa(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const { categoriaId, descricao, valor, data } = req.body;
            const output = await this.registrarDespesa.executar({
                viagemId,
                categoriaId,
                descricao,
                valor,
                data,
            });
            return res.status(201).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async listarDespesas(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const output = await this.listarDespesasViagem.executar(viagemId);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async editarDespesa(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da despesa inválido." });
            }
            const { categoriaId, descricao, valor, data } = req.body;
            const output = await this.atualizarDespesa.executar({
                despesaId: id,
                categoriaId,
                descricao,
                valor,
                data,
            });
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async removerDespesa(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da despesa inválido." });
            }
            await this.excluirDespesa.executar(id);
            return res.status(204).send();
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }
}