import { Request, Response } from "express";
import { EnviarComprovante } from "../../../../aplicacao/casoDeUso/comprovante/EnviarComprovante";
import { ProcessarComprovanteOCR } from "../../../../aplicacao/casoDeUso/comprovante/ProcessarComprovanteOCR";
import { ConfirmarComprovante } from "../../../../aplicacao/casoDeUso/comprovante/ConfirmarComprovante";
import { ListarComprovantesViagem } from "../../../../aplicacao/casoDeUso/comprovante/ListarComprovantesViagem";
import { ReprocessarComprovante } from "../../../../aplicacao/casoDeUso/comprovante/ReprocessarComprovante";

export class ComprovanteController {
    constructor(
        private readonly enviarComprovante: EnviarComprovante,
        private readonly processarComprovanteOCR: ProcessarComprovanteOCR,
        private readonly confirmarComprovante: ConfirmarComprovante,
        private readonly listarComprovantesViagem: ListarComprovantesViagem,
        private readonly reprocessarComprovante: ReprocessarComprovante
    ) {}

    public async enviar(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const { nomeArquivo, mimeType } = req.body;
            const output = await this.enviarComprovante.executar({ viagemId, nomeArquivo, mimeType });
            return res.status(201).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async listar(req: Request, res: Response): Promise<Response> {
        try {
            const { viagemId } = req.params;
            if (!viagemId || typeof viagemId !== "string") {
                return res.status(400).json({ erro: "ID da viagem inválido." });
            }
            const output = await this.listarComprovantesViagem.executar(viagemId);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async processar(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID do comprovante inválido." });
            }
            const output = await this.processarComprovanteOCR.executar(id);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }

    public async confirmar(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID do comprovante inválido." });
            }
            const { categoriaId, descricao, valor, data } = req.body;
            const output = await this.confirmarComprovante.executar({
                comprovanteId: id,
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

    public async reprocessar(req: Request, res: Response): Promise<Response> {
        try {
            const { id } = req.params;
            if (!id || typeof id !== "string") {
                return res.status(400).json({ erro: "ID do comprovante inválido." });
            }
            const output = await this.reprocessarComprovante.executar(id);
            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }
}