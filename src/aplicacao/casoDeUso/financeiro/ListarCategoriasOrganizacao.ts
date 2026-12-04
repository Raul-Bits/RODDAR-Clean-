import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { CategoriaOutputDTO } from "../../dto/financeiro/CategoriaDTO";

export class ListarCategoriasOrganizacao {
    constructor(
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio
    ) {}

    public async executar(organizacaoId: string): Promise<CategoriaOutputDTO[]> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        const categorias = await this.categoriaRepositorio.listarDisponiveisPorOrganizacao(organizacaoId);
        return categorias
            .filter((c) => c.ativa)
            .map((c) => ({
                id: c.id,
                organizacaoId: c.organizacaoId,
                nome: c.nome,
                ativa: c.ativa,
            }));
    }
}