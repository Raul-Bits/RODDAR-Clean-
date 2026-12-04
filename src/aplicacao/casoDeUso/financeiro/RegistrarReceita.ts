import { Receita } from "../../../dominio/entidade/Receita";
import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ReceitaOutputDTO, RegistrarReceitaInputDTO } from "../../dto/financeiro/ReceitaDTO";

export class RegistrarReceita {
    constructor(
        private readonly receitaRepositorio: ReceitaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(input: RegistrarReceitaInputDTO): Promise<ReceitaOutputDTO> {
        const viagem = await this.viagemRepositorio.buscarPorId(input.viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }
        if (viagem.status === "cancelada") {
            throw new Error("Viagens canceladas não permitem novos lançamentos!");
        }

        const receita = Receita.criar(
            input.viagemId,
            input.descricao,
            input.valor,
            new Date(input.data)
        );

        await this.receitaRepositorio.salvar(receita);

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