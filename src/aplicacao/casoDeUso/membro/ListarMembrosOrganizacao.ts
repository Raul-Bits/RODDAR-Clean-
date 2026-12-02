import { MembroOrganizacaoRepositorio } from "../../../dominio/interface/MembroOrganizacaoRepositorio";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import {
    ListarMembrosOrganizacaoInputDTO,
    MembroOrganizacaoItemDTO,
} from "../../dto/membro/ListarMembrosOrganizacaoDTO";

export class ListarMembrosOrganizacao {
    constructor(
        private readonly membroRepositorio: MembroOrganizacaoRepositorio,
        private readonly organizacaoRepositorio: OrganizacaoRepositorio
    ) {}

    public async executar(input: ListarMembrosOrganizacaoInputDTO): Promise<MembroOrganizacaoItemDTO[]> {
        const organizacao = await this.organizacaoRepositorio.buscarPorId(input.organizacaoId);
        if (!organizacao) {
            throw new Error("Organização não encontrada!");
        }

        const membros = await this.membroRepositorio.listarPorOrganizacao(input.organizacaoId);

        return membros.map((membro) => ({
            id: membro.id,
            organizacaoId: membro.organizacaoId,
            usuarioId: membro.usuarioId,
            papel: membro.papel,
            ativo: membro.ativo,
            criadoEm: membro.criadoEm,
        }));
    }
}