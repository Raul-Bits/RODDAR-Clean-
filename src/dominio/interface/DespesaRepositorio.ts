import { Despesa } from "../entidade/Despesa";

export interface DespesaRepositorio {
    salvar(despesa: Despesa): Promise<void>;
    buscarPorId(id: string): Promise<Despesa | null>;
    buscarPorComprovanteId(comprovanteId: string): Promise<Despesa | null>;
    listarPorViagem(viagemId: string): Promise<Despesa[]>;
    atualizar(despesa: Despesa): Promise<void>;
    excluir(id: string): Promise<void>;
}