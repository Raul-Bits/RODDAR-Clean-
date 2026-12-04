import { Request, Response } from "express";
import { ConsultarResumoViagem } from "../../../../aplicacao/casoDeUso/resumo/ConsultarResumoViagem";
import { ConsultarResumoConsolidado } from "../../../../aplicacao/casoDeUso/resumo/ConsultarResumoConsolidado";

export class ResumoController {
    constructor(
        private readonly consultarResumoViagem: ConsultarResumoViagem,
        private readonly consultarResumoConsolidado: ConsultarResumoConsolidado
    ) {}

    public async porViagem(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }

            const output = await this.consultarResumoViagem.executar(viagemId);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async consolidado(req: Request, res: Response): Promise<Response> {
        try {
            const { organizacaoId } = req.params;
            if (!organizacaoId || typeof organizacaoId !== "string") {
                return res.status(400).json({ erro: "ID da organização inválido." });
            }

            const solicitanteMembroId =
                typeof req.query.solicitanteMembroId === "string"
                    ? req.query.solicitanteMembroId
                    : undefined;
            const dataInicio =
                typeof req.query.dataInicio === "string" ? req.query.dataInicio : undefined;
            const dataFim =
                typeof req.query.dataFim === "string" ? req.query.dataFim : undefined;
            const veiculoId =
                typeof req.query.veiculoId === "string" ? req.query.veiculoId : undefined;
            const motoristaId =
                typeof req.query.motoristaId === "string" ? req.query.motoristaId : undefined;
            const incluirCanceladas = req.query.incluirCanceladas === "true";

            const output = await this.consultarResumoConsolidado.executar({
                organizacaoId,
                solicitanteMembroId,
                dataInicio,
                dataFim,
                veiculoId,
                motoristaId,
                incluirCanceladas,
            });

            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }
}