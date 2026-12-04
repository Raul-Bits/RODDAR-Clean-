import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ReceitaOutputDTO } from "../../dto/financeiro/ReceitaDTO";

export class ListarReceitasViagem {
    constructor(
        private readonly receitaRepositorio: ReceitaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(viagemId: string): Promise<ReceitaOutputDTO[]> {
        const viagem = await this.viagemRepositorio.buscarPorId(viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }

        const receitas = await this.receitaRepositorio.listarPorViagem(viagemId);
        return receitas.map((r) => ({
            id: r.id,
            viagemId: r.viagemId,
            descricao: r.descricao,
            valor: r.valor,
            data: r.data,
            criadoEm: r.criadoEm,
        }));
    }
}