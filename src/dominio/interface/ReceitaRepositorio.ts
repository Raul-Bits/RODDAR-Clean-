import { Receita } from "../entidade/Receita";

export interface ReceitaRepositorio {
    salvar(receita: Receita): Promise<void>;
    buscarPorId(id: string): Promise<Receita | null>;
    listarPorViagem(viagemId: string): Promise<Receita[]>;
    atualizar(receita: Receita): Promise<void>;
    excluir(id: string): Promise<void>;
}