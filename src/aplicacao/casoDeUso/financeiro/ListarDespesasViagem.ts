import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { DespesaOutputDTO } from "../../dto/financeiro/DespesaDTO";

export class ListarDespesasViagem {
    constructor(
        private readonly despesaRepositorio: DespesaRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio
    ) {}

    public async executar(viagemId: string): Promise<DespesaOutputDTO[]> {
        const viagem = await this.viagemRepositorio.buscarPorId(viagemId);
        if (!viagem) {
            throw new Error("Viagem não encontrada!");
        }

        const despesas = await this.despesaRepositorio.listarPorViagem(viagemId);
        return despesas.map((d) => ({
            id: d.id,
            viagemId: d.viagemId,
            categoriaId: d.categoriaId,
            comprovanteId: d.comprovanteId,
            descricao: d.descricao,
            valor: d.valor,
            data: d.data,
            criadoEm: d.criadoEm,
        }));
    }
}