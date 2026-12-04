import { Request, Response } from "express";
import { CriarViagem } from "../../../../aplicacao/casoDeUso/viagem/CriarViagem";
import { ListarViagensOrganizacao } from "../../../../aplicacao/casoDeUso/viagem/ListarViagensOrganizacao";
import { IniciarViagem } from "../../../../aplicacao/casoDeUso/viagem/IniciarViagem";
import { ConcluirViagem } from "../../../../aplicacao/casoDeUso/viagem/ConcluirViagem";
import { CancelarViagem } from "../../../../aplicacao/casoDeUso/viagem/CancelarViagem";

export class ViagemController {
    constructor(
        private readonly criarViagem: CriarViagem,
        private readonly listarViagensOrganizacao: ListarViagensOrganizacao,
        private readonly iniciarViagem: IniciarViagem,
        private readonly concluirViagem: ConcluirViagem,
        private readonly cancelarViagem: CancelarViagem
    ) {}

    public async criar(req: Request, res: Response): Promise<Response> {
        try {
            const { organizacaoId, veiculoId, motoristaId, origem, destino, dataInicio } = req.body;
            const output = await this.criarViagem.executar({
                organizacaoId,
                veiculoId,
                motoristaId,
                origem,
                destino,
                dataInicio,
            });
            return res.status(201).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async listar(req: Request, res: Response): Promise<Response> {
        try {
            const { organizacaoId } = req.params;
            if (!organizacaoId || typeof organizacaoId !== "string") {
                return res.status(400).json({ erro: "ID da organização inválido." });
            }
            const output = await this.listarViagensOrganizacao.executar(organizacaoId);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async iniciar(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const output = await this.iniciarViagem.executar({ viagemId: id });
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async concluir(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const { dataFim } = req.body;
            const output = await this.concluirViagem.executar({ viagemId: id, dataFim });
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async cancelar(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const { motivo } = req.body;
            const output = await this.cancelarViagem.executar({ viagemId: id, motivo });
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }
}