import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { AtualizarReceitaInputDTO, ReceitaOutputDTO } from "../../dto/financeiro/ReceitaDTO";

export class AtualizarReceita {
    constructor(
        private readonly receitaRepositorio: ReceitaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(input: AtualizarReceitaInputDTO): Promise<ReceitaOutputDTO> {
        const receita = await this.receitaRepositorio.buscarPorId(input.receitaId);
        if (!receita) {
            throw new Error("Receita não encontrada!");
        }

        const viagem = await this.viagemRepositorio.buscarPorId(receita.viagemId);
        if (!viagem || viagem.status === "cancelada") {
            throw new Error("Não é possível alterar lançamentos de uma viagem cancelada!");
        }

        receita.atualizar(input.descricao, input.valor, new Date(input.data));
        await this.receitaRepositorio.atualizar(receita);

        return {
            id: receita.id,
            viagemId: receita.viagemId,
            descricao: receita.descricao,
            valor: receita.valor,
            data: receita.data,
            criadoEm: receita.criadoEm,
        };
    }
}