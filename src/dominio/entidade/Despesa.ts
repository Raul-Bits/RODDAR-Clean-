export type DespesaProps = {
    id: string;
    viagemId: string;
    categoriaId: string;
    comprovanteId: string | null;
    descricao: string;
    valor: number;
    data: Date;
    criadoEm: Date;
};

export class Despesa {
    private constructor(private props: DespesaProps) {}

    public get id(): string { return this.props.id; }
    public get viagemId(): string { return this.props.viagemId; }
    public get categoriaId(): string { return this.props.categoriaId; }
    public get comprovanteId(): string | null { return this.props.comprovanteId; }
    public get descricao(): string { return this.props.descricao; }
    public get valor(): number { return this.props.valor; }
    public get data(): Date { return this.props.data; }
    public get criadoEm(): Date { return this.props.criadoEm; }

    private static validarDados(categoriaId: string, descricao: string, valor: number, data: Date): number {
        if (!categoriaId) {
            throw new Error("Categoria da despesa é obrigatória!");
        }
        if (!descricao || !descricao.trim()) {
            throw new Error("Descrição da despesa é obrigatória!");
        }
        if (typeof valor !== "number" || isNaN(valor) || valor <= 0) {
            throw new Error("O valor da despesa deve ser positivo!");
        }
        if (!(data instanceof Date) || isNaN(data.getTime())) {
            throw new Error("Data da despesa inválida!");
        }
        return Math.round(valor * 100) / 100;
    }

    public static criar(
        viagemId: string,
        categoriaId: string,
        descricao: string,
        valor: number,
        data: Date,
        comprovanteId: string | null = null
    ): Despesa {
        if (!viagemId) {
            throw new Error("ID da viagem é obrigatório!");
        }
        const valorFormatado = Despesa.validarDados(categoriaId, descricao, valor, data);

        return new Despesa({
            id: crypto.randomUUID(),
            viagemId,
            categoriaId,
            comprovanteId,
            descricao: descricao.trim(),
            valor: valorFormatado,
            data,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: DespesaProps): Despesa {
        return new Despesa(props);
    }

    public atualizar(categoriaId: string, descricao: string, valor: number, data: Date): void {
        const valorFormatado = Despesa.validarDados(categoriaId, descricao, valor, data);
        this.props.categoriaId = categoriaId;
        this.props.descricao = descricao.trim();
        this.props.valor = valorFormatado;
        this.props.data = data;
    }
}