import { Comprovante } from "../entidade/Comprovante";

export interface ComprovanteRepositorio {
    salvar(comprovante: Comprovante): Promise<void>;
    buscarPorId(id: string): Promise<Comprovante | null>;
    listarPorViagem(viagemId: string): Promise<Comprovante[]>;
    atualizar(comprovante: Comprovante): Promise<void>;
}