import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { ComprovanteRepositorio } from "../../../dominio/interface/ComprovanteRepositorio";
import { ServicoOCR } from "../../../dominio/interface/ServicoOCR";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { ComprovanteOutputDTO } from "../../dto/comprovante/ComprovanteDTO";

export class ProcessarComprovanteOCR {
    constructor(
        private readonly comprovanteRepositorio: ComprovanteRepositorio,
        private readonly viagemRepositorio: ViagemRepositorio,
        private readonly categoriaRepositorio: CategoriaDespesaRepositorio,
        private readonly servicoOCR: ServicoOCR
    ) {}

    public async executar(comprovanteId: string): Promise<ComprovanteOutputDTO> {
        const comprovante = await this.comprovanteRepositorio.buscarPorId(comprovanteId);
        if (!comprovante) {
            throw new Error("Comprovante não encontrado!");
        }

        const viagem = await this.viagemRepositorio.buscarPorId(comprovante.viagemId);
        if (!viagem) {
            throw new Error("Viagem vinculada não encontrada!");
        }

        comprovante.iniciarProcessamento();
        await this.comprovanteRepositorio.atualizar(comprovante);

        try {
            const extracao = await this.servicoOCR.extrairDados(
                comprovante.chaveArmazenamento,
                comprovante.mimeType
            );

            let categoriaIdSugerida: string | null = null;
            if (extracao.categoriaSugeridaNome) {
                const categorias = await this.categoriaRepositorio.listarDisponiveisPorOrganizacao(
                    viagem.organizacaoId
                );
                const encontrada = categorias.find(
                    (c) => c.ativa && c.nome.toLowerCase() === extracao.categoriaSugeridaNome!.toLowerCase()
                );
                categoriaIdSugerida = encontrada ? encontrada.id : null;
            }

            comprovante.concluirProcessamento({
                descricao: extracao.descricao,
                data: extracao.data,
                valor: Math.round(extracao.valor * 100) / 100,
                categoriaId: categoriaIdSugerida,
            });
        } catch (error: any) {
            comprovante.registrarFalha(error.message);
        }

        await this.comprovanteRepositorio.atualizar(comprovante);

        return {
            id: comprovante.id,
            viagemId: comprovante.viagemId,
            chaveArmazenamento: comprovante.chaveArmazenamento,
            nomeArquivo: comprovante.nomeArquivo,
            mimeType: comprovante.mimeType,
            status: comprovante.status,
            sugestao: comprovante.sugestao,
            mensagemErro: comprovante.mensagemErro,
            criadoEm: comprovante.criadoEm,
        };
    }
}