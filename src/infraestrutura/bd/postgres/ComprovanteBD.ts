import { Comprovante } from "../../../dominio/entidade/Comprovante";
import { ComprovanteRepositorio } from "../../../dominio/interface/ComprovanteRepositorio";
import { pool } from "./ConexaoPostgres";

export class ComprovanteBD implements ComprovanteRepositorio {
    private mapearLinha(row: any): Comprovante {
        const temSugestao =
            row.sugestaoDescricao !== null ||
            row.sugestaoData !== null ||
            row.sugestaoValor !== null ||
            row.sugestaoCategoriaId !== null;

        return Comprovante.recriar({
            id: row.id,
            viagemId: row.viagemId,
            chaveArmazenamento: row.chaveArmazenamento,
            nomeArquivo: row.nomeArquivo,
            mimeType: row.mimeType,
            status: row.status,
            sugestao: temSugestao
                ? {
                      descricao: row.sugestaoDescricao ?? null,
                      data: row.sugestaoData ? new Date(row.sugestaoData) : null,
                      valor: row.sugestaoValor !== null ? Number(row.sugestaoValor) : null,
                      categoriaId: row.sugestaoCategoriaId ?? null,
                  }
                : null,
            mensagemErro: row.mensagemErro ?? null,
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async salvar(comprovante: Comprovante): Promise<void> {
        await pool.query(
            `INSERT INTO "Comprovante"
             ("id", "viagemId", "chaveArmazenamento", "nomeArquivo", "mimeType", "status",
              "sugestaoDescricao", "sugestaoData", "sugestaoValor", "sugestaoCategoriaId", "mensagemErro", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`,
            [
                comprovante.id,
                comprovante.viagemId,
                comprovante.chaveArmazenamento,
                comprovante.nomeArquivo,
                comprovante.mimeType,
                comprovante.status,
                comprovante.sugestao?.descricao ?? null,
                comprovante.sugestao?.data ?? null,
                comprovante.sugestao?.valor ?? null,
                comprovante.sugestao?.categoriaId ?? null,
                comprovante.mensagemErro,
                comprovante.criadoEm,
            ]
        );
    }

    public async buscarPorId(id: string): Promise<Comprovante | null> {
        const res = await pool.query(`SELECT * FROM "Comprovante" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;
        return this.mapearLinha(row);
    }

    public async listarPorViagem(viagemId: string): Promise<Comprovante[]> {
        const res = await pool.query(
            `SELECT * FROM "Comprovante" WHERE "viagemId" = $1 ORDER BY "criadoEm" DESC`,
            [viagemId]
        );
        return res.rows.map((row) => this.mapearLinha(row));
    }

    public async atualizar(comprovante: Comprovante): Promise<void> {
        await pool.query(
            `UPDATE "Comprovante"
             SET "status" = $1, "sugestaoDescricao" = $2, "sugestaoData" = $3,
                 "sugestaoValor" = $4, "sugestaoCategoriaId" = $5, "mensagemErro" = $6
             WHERE "id" = $7`,
            [
                comprovante.status,
                comprovante.sugestao?.descricao ?? null,
                comprovante.sugestao?.data ?? null,
                comprovante.sugestao?.valor ?? null,
                comprovante.sugestao?.categoriaId ?? null,
                comprovante.mensagemErro,
                comprovante.id,
            ]
        );
    }
}