export type ReceitaProps = {
    id: string;
    viagemId: string;
    descricao: string;
    valor: number;
    data: Date;
    criadoEm: Date;
};

export class Receita {
    private constructor(private props: ReceitaProps) {}

    public get id(): string { return this.props.id; }
    public get viagemId(): string { return this.props.viagemId; }
    public get descricao(): string { return this.props.descricao; }
    public get valor(): number { return this.props.valor; }
    public get data(): Date { return this.props.data; }
    public get criadoEm(): Date { return this.props.criadoEm; }

    private static validarDados(descricao: string, valor: number, data: Date): number {
        if (!descricao || !descricao.trim()) {
            throw new Error("Descrição da receita é obrigatória!");
        }
        if (typeof valor !== "number" || isNaN(valor) || valor <= 0) {
            throw new Error("O valor da receita deve ser positivo!");
        }
        if (!(data instanceof Date) || isNaN(data.getTime())) {
            throw new Error("Data da receita inválida!");
        }
        return Math.round(valor * 100) / 100;
    }

    public static criar(viagemId: string, descricao: string, valor: number, data: Date): Receita {
        if (!viagemId) {
            throw new Error("ID da viagem é obrigatório!");
        }
        const valorFormatado = Receita.validarDados(descricao, valor, data);

        return new Receita({
            id: crypto.randomUUID(),
            viagemId,
            descricao: descricao.trim(),
            valor: valorFormatado,
            data,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: ReceitaProps): Receita {
        return new Receita(props);
    }

    public atualizar(descricao: string, valor: number, data: Date): void {
        const valorFormatado = Receita.validarDados(descricao, valor, data);
        this.props.descricao = descricao.trim();
        this.props.valor = valorFormatado;
        this.props.data = data;
    }
}