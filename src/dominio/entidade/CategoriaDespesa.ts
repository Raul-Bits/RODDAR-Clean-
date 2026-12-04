export type CategoriaDespesaProps = {
    id: string;
    organizacaoId: string | null;
    nome: string;
    ativa: boolean;
    criadoEm: Date;
};

export class CategoriaDespesa {
    private constructor(private props: CategoriaDespesaProps) {}

    public get id(): string { return this.props.id; }
    public get organizacaoId(): string | null { return this.props.organizacaoId; }
    public get nome(): string { return this.props.nome; }
    public get ativa(): boolean { return this.props.ativa; }
    public get criadoEm(): Date { return this.props.criadoEm; }

    public static criar(nome: string, organizacaoId: string | null = null): CategoriaDespesa {
        if (!nome || !nome.trim()) {
            throw new Error("Nome da categoria é obrigatório!");
        }

        return new CategoriaDespesa({
            id: crypto.randomUUID(),
            organizacaoId,
            nome: nome.trim(),
            ativa: true,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: CategoriaDespesaProps): CategoriaDespesa {
        return new CategoriaDespesa(props);
    }

    public desativar(): void {
        if (!this.props.ativa) {
            throw new Error("Categoria já está desativada!");
        }
        this.props.ativa = false;
    }
}