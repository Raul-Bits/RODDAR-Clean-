import { Despesa } from "../../../dominio/entidade/Despesa";
import { DespesaRepositorio } from "../../../dominio/interface/DespesaRepositorio";
import { pool } from "./ConexaoPostgres";

export class DespesaBD implements DespesaRepositorio {
    public async salvar(despesa: Despesa): Promise<void> {
        await pool.query(
            `INSERT INTO "Despesa" ("id", "viagemId", "categoriaId", "comprovanteId", "descricao", "valor", "data", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
                despesa.id,
                despesa.viagemId,
                despesa.categoriaId,
                despesa.comprovanteId,
                despesa.descricao,
                despesa.valor,
                despesa.data,
                despesa.criadoEm,
            ]
        );
    }

    public async buscarPorId(id: string): Promise<Despesa | null> {
        const res = await pool.query(`SELECT * FROM "Despesa" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return Despesa.recriar({
            id: row.id,
            viagemId: row.viagemId,
            categoriaId: row.categoriaId,
            comprovanteId: row.comprovanteId,
            descricao: row.descricao,
            valor: Number(row.valor),
            data: new Date(row.data),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async buscarPorComprovanteId(comprovanteId: string): Promise<Despesa | null> {
        const res = await pool.query(
            `SELECT * FROM "Despesa" WHERE "comprovanteId" = $1`,
            [comprovanteId]
        );
        const row = res.rows[0];
        if (!row) return null;

        return Despesa.recriar({
            id: row.id,
            viagemId: row.viagemId,
            categoriaId: row.categoriaId,
            comprovanteId: row.comprovanteId,
            descricao: row.descricao,
            valor: Number(row.valor),
            data: new Date(row.data),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarPorViagem(viagemId: string): Promise<Despesa[]> {
        const res = await pool.query(
            `SELECT * FROM "Despesa" WHERE "viagemId" = $1 ORDER BY "data" ASC`,
            [viagemId]
        );
        return res.rows.map((row) =>
            Despesa.recriar({
                id: row.id,
                viagemId: row.viagemId,
                categoriaId: row.categoriaId,
                comprovanteId: row.comprovanteId,
                descricao: row.descricao,
                valor: Number(row.valor),
                data: new Date(row.data),
                criadoEm: new Date(row.criadoEm),
            })
        );
    }

    public async atualizar(despesa: Despesa): Promise<void> {
        await pool.query(
            `UPDATE "Despesa"
             SET "categoriaId" = $1, "descricao" = $2, "valor" = $3, "data" = $4
             WHERE "id" = $5`,
            [despesa.categoriaId, despesa.descricao, despesa.valor, despesa.data, despesa.id]
        );
    }

    public async excluir(id: string): Promise<void> {
        await pool.query(`DELETE FROM "Despesa" WHERE "id" = $1`, [id]);
    }
}