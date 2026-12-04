import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";

export class ExcluirReceita {
    constructor(
        private readonly receitaRepositorio: ReceitaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(receitaId: string): Promise<void> {
        const receita = await this.receitaRepositorio.buscarPorId(receitaId);
        if (!receita) {
            throw new Error("Receita não encontrada!");
        }

        const viagem = await this.viagemRepositorio.buscarPorId(receita.viagemId);
        if (!viagem || viagem.status === "cancelada") {
            throw new Error("Não é possível excluir lançamentos de uma viagem cancelada!");
        }

        await this.receitaRepositorio.excluir(receitaId);
    }
}