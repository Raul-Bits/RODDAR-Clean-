import { MembroOrganizacao } from "../../../dominio/entidade/MembroOrganizacao";
import { MembroOrganizacaoRepositorio } from "../../../dominio/interface/MembroOrganizacaoRepositorio";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { UsuarioRepositorio } from "../../../dominio/interface/UsuarioRepositorio";
import { VincularMembroInputDTO, VincularMembroOutputDTO } from "../../dto/membro/VincularMembroDTO";

export class VincularMembro {
    constructor(
        private readonly membroRepositorio: MembroOrganizacaoRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio,
        private readonly usuarioRepositorio: UsuarioRepositorio
    ) {}

    public async executar(input: VincularMembroInputDTO): Promise<VincularMembroOutputDTO> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(input.organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        if (!organizacao.ativa) {
            throw new Error("Não é possível vincular membros a uma organização desativada!");
        }

        const usuario = await this.usuarioRepositorio.buscarPorId(input.usuarioId);
        if (!usuario) {
            throw new Error("Usuário não encontrado!");
        }

        const vinculoExistente = await this.membroRepositorio.buscarPorOrganizacaoEUsuario(
            input.organizacaoId,
            input.usuarioId
        );
        if (vinculoExistente) {
            throw new Error("Este usuário já está vinculado a esta organização!");
        }

        const membro = MembroOrganizacao.criar(
            input.organizacaoId,
            input.usuarioId,
            input.papel
        );

        await this.membroRepositorio.salvar(membro);

        return {
            id: membro.id,
            organizacaoId: membro.organizacaoId,
            usuarioId: membro.usuarioId,
            papel: membro.papel,
            ativo: membro.ativo,
            criadoEm: membro.criadoEm,
        };
    }
}