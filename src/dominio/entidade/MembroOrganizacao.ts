export type PapelMembro = 'gestor' | 'motorista';

export type MembroOrganizacaoProps = {
    id: string;
    organizacaoId: string;
    usuarioId: string;
    papel: PapelMembro;
    ativo: boolean;
    criadoEm: Date;
};

export class MembroOrganizacao {
    private constructor(private props: MembroOrganizacaoProps) {}

    public get id(): string {
        return this.props.id;
    }

    public get organizacaoId(): string {
        return this.props.organizacaoId;
    }

    public get usuarioId(): string {
        return this.props.usuarioId;
    }

    public get papel(): PapelMembro {
        return this.props.papel;
    }

    public get ativo(): boolean {
        return this.props.ativo;
    }

    public get criadoEm(): Date {
        return this.props.criadoEm;
    }

    public static criar(
        organizacaoId: string,
        usuarioId: string,
        papel: PapelMembro
    ): MembroOrganizacao {
        if (!organizacaoId || !usuarioId) {
            throw new Error("ID da organização e ID do usuário são obrigatórios!");
        }

        if (papel !== 'gestor' && papel !== 'motorista') {
            throw new Error("Papel de membro inválido");
        }

        return new MembroOrganizacao({
            id: crypto.randomUUID(),
            organizacaoId,
            usuarioId,
            papel,
            ativo: true,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: MembroOrganizacaoProps): MembroOrganizacao {
        return new MembroOrganizacao(props);
    }

    public ativar(): void {
        if (this.props.ativo) {
            throw new Error("Membro já está ativo");
        }

        this.props.ativo = true;
    }

    public desativar(): void {
        if (!this.props.ativo) {
            throw new Error("Membro já está desativado");
        }

        this.props.ativo = false;
    }
}