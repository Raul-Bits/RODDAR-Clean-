export type StatusComprovante = 'pendente' | 'processando' | 'concluido' | 'falhou';

export type SugestaoOCR = {
    descricao: string | null;
    data: Date | null;
    valor: number | null;
    categoriaId: string | null;
};

export type ComprovanteProps = {
    id: string;
    viagemId: string;
    chaveArmazenamento: string;
    nomeArquivo: string;
    mimeType: string;
    status: StatusComprovante;
    sugestao: SugestaoOCR | null;
    mensagemErro: string | null;
    criadoEm: Date;
};

const MIME_TYPES_VALIDOS = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

export class Comprovante {
    private constructor(private props: ComprovanteProps) {}

    public get id(): string { return this.props.id; }
    public get viagemId(): string { return this.props.viagemId; }
    public get chaveArmazenamento(): string { return this.props.chaveArmazenamento; }
    public get nomeArquivo(): string { return this.props.nomeArquivo; }
    public get mimeType(): string { return this.props.mimeType; }
    public get status(): StatusComprovante { return this.props.status; }
    public get sugestao(): SugestaoOCR | null { return this.props.sugestao; }
    public get mensagemErro(): string | null { return this.props.mensagemErro; }
    public get criadoEm(): Date { return this.props.criadoEm; }

    public static criar(
        viagemId: string,
        chaveArmazenamento: string,
        nomeArquivo: string,
        mimeType: string
    ): Comprovante {
        if (!viagemId) {
            throw new Error("ID da viagem é obrigatório!");
        }
        if (!chaveArmazenamento?.trim() || !nomeArquivo?.trim()) {
            throw new Error("Arquivo e chave de armazenamento são obrigatórios!");
        }
        if (!MIME_TYPES_VALIDOS.includes(mimeType)) {
            throw new Error("Formato de comprovante inválido! Envie JPG, PNG, WEBP ou PDF.");
        }

        return new Comprovante({
            id: crypto.randomUUID(),
            viagemId,
            chaveArmazenamento: chaveArmazenamento.trim(),
            nomeArquivo: nomeArquivo.trim(),
            mimeType,
            status: 'pendente',
            sugestao: null,
            mensagemErro: null,
            criadoEm: new Date(),
        });
    }

    public static recriar(props: ComprovanteProps): Comprovante {
        return new Comprovante(props);
    }

    public iniciarProcessamento(): void {
        if (this.props.status !== 'pendente' && this.props.status !== 'falhou') {
            throw new Error("Apenas comprovantes pendentes ou com falha podem ser processados!");
        }
        this.props.status = 'processando';
        this.props.mensagemErro = null;
    }

    public concluirProcessamento(sugestao: SugestaoOCR): void {
        if (this.props.status !== 'processando') {
            throw new Error("O comprovante precisa estar em processamento para ser concluído!");
        }
        this.props.sugestao = sugestao;
        this.props.status = 'concluido';
        this.props.mensagemErro = null;
    }

    public registrarFalha(motivo: string): void {
        this.props.status = 'falhou';
        this.props.mensagemErro = motivo?.trim() || "Falha ao extrair dados do comprovante.";
    }

    public solicitarReprocessamento(): void {
        if (this.props.status !== 'falhou') {
            throw new Error("Novo processamento só pode ser solicitado após falha!");
        }
        this.props.status = 'pendente';
        this.props.mensagemErro = null;
    }
}