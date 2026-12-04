export type StatusViagem = 'planejada' | 'em_andamento' | 'concluida' | 'cancelada';

export type ViagemProps = {
    id: string;
    organizacaoId: string;
    veiculoId: string;
    motoristaId: string;
    origem: string;
    destino: string;
    dataInicio: Date;
    dataFim: Date | null;
    status: StatusViagem;
    motivoCancelamento: string | null;
    criadoEm: Date;
};

export class Viagem {
    private constructor(private props: ViagemProps) {}

    public get id(): string { return this.props.id; }
    public get organizacaoId(): string { return this.props.organizacaoId; }
    public get veiculoId(): string { return this.props.veiculoId; }
    public get motoristaId(): string { return this.props.motoristaId; }
    public get origem(): string { return this.props.origem; }
    public get destino(): string { return this.props.destino; }
    public get dataInicio(): Date { return this.props.dataInicio; }
    public get dataFim(): Date | null { return this.props.dataFim; }
    public get status(): StatusViagem { return this.props.status; }
    public get motivoCancelamento(): string | null { return this.props.motivoCancelamento; }
    public get criadoEm(): Date { return this.props.criadoEm; }

    public static criar(
        organizacaoId: string,
        veiculoId: string,
        motoristaId: string,
        origem: string,
        destino: string,
        dataInicio: Date
    ): Viagem {
        if (!organizacaoId || !veiculoId || !motoristaId) {
            throw new Error("Organização, veículo e motorista são obrigatórios!");
        }

        if (!origem?.trim() || !destino?.trim()) {
            throw new Error("Origem e destino são obrigatórios!");
        }

        if (!(dataInicio instanceof Date) || isNaN(dataInicio.getTime())) {
            throw new Error("Data de início inválida!");
        }

        return new Viagem({
            id: crypto.randomUUID(),
            organizacaoId,
            veiculoId,
            motoristaId,
            origem: origem.trim(),
            destino: destino.trim(),
            dataInicio,
            dataFim: null,
            status: 'planejada',
            motivoCancelamento: null,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: ViagemProps): Viagem {
        return new Viagem(props);
    }

    public iniciar(): void {
        if (this.props.status !== 'planejada') {
            throw new Error("Apenas viagens planejadas podem ser iniciadas!");
        }
        this.props.status = 'em_andamento';
    }

    public concluir(dataFim: Date): void {
        if (this.props.status !== 'em_andamento') {
            throw new Error("Apenas viagens em andamento podem ser concluídas!");
        }

        if (!(dataFim instanceof Date) || isNaN(dataFim.getTime())) {
            throw new Error("Data final válida é obrigatória para concluir a viagem!");
        }

        if (dataFim < this.props.dataInicio) {
            throw new Error("A data final não pode ser anterior à data de início!");
        }

        this.props.dataFim = dataFim;
        this.props.status = 'concluida';
    }

    public cancelar(motivo: string): void {
        if (this.props.status === 'concluida' || this.props.status === 'cancelada') {
            throw new Error("Viagens concluídas ou canceladas não podem ser alteradas!");
        }

        if (!motivo || !motivo.trim()) {
            throw new Error("O motivo do cancelamento é obrigatório!");
        }

        this.props.motivoCancelamento = motivo.trim();
        this.props.status = 'cancelada';
    }
}