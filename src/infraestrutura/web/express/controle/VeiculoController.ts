import { Request, Response } from "express";
import { CadastrarVeiculo } from "../../../../aplicacao/casoDeUso/veiculo/CadastrarVeiculo";
import { ListarVeiculosOrganizacao } from "../../../../aplicacao/casoDeUso/veiculo/ListarVeiculosOrganizacao";

export class VeiculoController {
    constructor(
        private readonly cadastrarVeiculo: CadastrarVeiculo,
        private readonly listarVeiculosOrganizacao: ListarVeiculosOrganizacao
    ) {}

    public async cadastrar(req: Request, res: Response): Promise<Response> {
        try {
            const { organizacaoId, placa, modelo, capacidadeKg } = req.body;

            const output = await this.cadastrarVeiculo.executar({
                organizacaoId,
                placa,
                modelo,
                capacidadeKg,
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

            const output = await this.listarVeiculosOrganizacao.executar({
                organizacaoId,
            });

            return res.status(200).json(output);
        } catch (error: any) {
            return res.status(400).json({ erro: error.message });
        }
    }
}