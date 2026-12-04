import { CategoriaDespesa } from "../entidade/CategoriaDespesa";

export interface CategoriaDespesaRepositorio {
    salvar(categoria: CategoriaDespesa): Promise<void>;
    buscarPorId(id: string): Promise<CategoriaDespesa | null>;
    listarDisponiveisPorOrganizacao(organizacaoId: string): Promise<CategoriaDespesa[]>;
}