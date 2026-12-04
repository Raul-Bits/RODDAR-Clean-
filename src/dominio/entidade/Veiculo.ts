export type VeiculoProps = {
    id: string;
    organizacaoId: string;
    placa: string;
    modelo: string;
    capacidadeKg: number;
    ativo: boolean;
    criadoEm: Date;
};

export class Veiculo {
    private constructor(private props: VeiculoProps) {}

    public get id(): string { return this.props.id; }
    public get organizacaoId(): string { return this.props.organizacaoId; }
    public get placa(): string { return this.props.placa; }
    public get modelo(): string { return this.props.modelo; }
    public get capacidadeKg(): number { return this.props.capacidadeKg; }
    public get ativo(): boolean { return this.props.ativo; }
    public get criadoEm(): Date { return this.props.criadoEm; }

    public static criar(
        organizacaoId: string,
        placa: string,
        modelo: string,
        capacidadeKg: number
    ): Veiculo {
        if (!organizacaoId) {
            throw new Error("ID da organização é obrigatório!");
        }

        const placaFormatada = placa?.trim().toUpperCase();
        if (!placaFormatada) {
            throw new Error("Placa do veículo é obrigatória!");
        }

        if (!modelo || !modelo.trim()) {
            throw new Error("Modelo do veículo é obrigatório!");
        }

        if (!capacidadeKg || capacidadeKg <= 0) {
            throw new Error("A capacidade em kg deve ser maior que zero!");
        }

        return new Veiculo({
            id: crypto.randomUUID(),
            organizacaoId,
            placa: placaFormatada,
            modelo: modelo.trim(),
            capacidadeKg,
            ativo: true,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: VeiculoProps): Veiculo {
        return new Veiculo(props);
    }

    public ativar(): void {
        if (this.props.ativo) {
            throw new Error("Veículo já está ativo");
        }
        this.props.ativo = true;
    }

    public desativar(): void {
        if (!this.props.ativo) {
            throw new Error("Veículo já está desativado");
        }
        this.props.ativo = false;
    }
}