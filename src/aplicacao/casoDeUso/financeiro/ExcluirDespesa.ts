import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";

export class ExcluirDespesa {
    constructor(
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(despesaId: string): Promise<void> {
        const despesa = await this.despesaRepositorio.buscarPorId(despesaId);
        if (!despesa) {
            throw new Error("Despesa não encontrada!");
        }

        const viagem = await this.viagemRepositorio.buscarPorId(despesa.viagemId);
        if (!viagem || viagem.status === "cancelada") {
            throw new Error("Não é possível excluir lançamentos de uma viagem cancelada!");
        }

        await this.despesaRepositorio.excluir(despesaId);
    }
}