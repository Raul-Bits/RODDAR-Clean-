import { MembroOrganizacao } from "../../dominio/entidade/MembroOrganizacao";
import { MembroOrganizacaoRepositorio } from "../../dominio/interface/MembroOrganizacaoRepositorio";
import { OrganizacaoBD } from "../../infraestrutura/bd/mySQL/OrganizacaoBD";
import { UsuarioBD } from "../../infraestrutura/bd/mySQL/UsuarioBD";
import { VincularMembro } from "../../aplicacao/casoDeUso/membro/VincularMembro";
import { ListarMembrosOrganizacao } from "../../aplicacao/casoDeUso/membro/ListarMembrosOrganizacao";
import { MembroOrganizacaoController } from "../../infraestrutura/web/express/controle/MembroOrganizacaoController";

class MembroOrganizacaoMemoria implements MembroOrganizacaoRepositorio {
    private membros: MembroOrganizacao[] = [];

    public async salvar(membro: MembroOrganizacao): Promise<void> {
        this.membros.push(membro);
    }

    public async buscarPorId(id: string): Promise<MembroOrganizacao | null> {
        return this.membros.find((m) => m.id === id) ?? null;
    }

    public async buscarPorOrganizacaoEUsuario(
        organizacaoId: string,
        usuarioId: string
    ): Promise<MembroOrganizacao | null> {
        return (
            this.membros.find(
                (m) => m.organizacaoId === organizacaoId && m.usuarioId === usuarioId
            ) ?? null
        );
    }

    public async listarPorOrganizacao(organizacaoId: string): Promise<MembroOrganizacao[]> {
        return this.membros.filter((m) => m.organizacaoId === organizacaoId);
    }

    public async atualizar(membro: MembroOrganizacao): Promise<void> {
        const index = this.membros.findIndex((m) => m.id === membro.id);
        if (index !== -1) {
            this.membros[index] = membro;
        }
    }
}

export function criarMembroOrganizacaoController(): MembroOrganizacaoController {
    const membroRepositorio = new MembroOrganizacaoMemoria();
    const organizacaoRepositorio = new OrganizacaoBD();
    const usuarioRepositorio = new UsuarioBD();

    const vincularMembro = new VincularMembro(
        membroRepositorio,
        organizacaoRepositorio,
        usuarioRepositorio
    );

    const listarMembrosOrganizacao = new ListarMembrosOrganizacao(
        membroRepositorio,
        organizacaoRepositorio
    );

    return new MembroOrganizacaoController(vincularMembro, listarMembrosOrganizacao);
}