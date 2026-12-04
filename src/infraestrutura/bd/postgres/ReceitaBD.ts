import { Receita } from "../../../dominio/entidade/Receita";
import { ReceitaRepositorio } from "../../../dominio/interface/ReceitaRepositorio";
import { pool } from "./ConexaoPostgres";

export class ReceitaBD implements ReceitaRepositorio {
    public async salvar(receita: Receita): Promise<void> {
        await pool.query(
            `INSERT INTO "Receita" ("id", "viagemId", "descricao", "valor", "data", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [receita.id, receita.viagemId, receita.descricao, receita.valor, receita.data, receita.criadoEm]
        );
    }

    public async buscarPorId(id: string): Promise<Receita | null> {
        const res = await pool.query(`SELECT * FROM "Receita" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return Receita.recriar({
            id: row.id,
            viagemId: row.viagemId,
            descricao: row.descricao,
            valor: Number(row.valor),
            data: new Date(row.data),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarPorViagem(viagemId: string): Promise<Receita[]> {
        const res = await pool.query(
            `SELECT * FROM "Receita" WHERE "viagemId" = $1 ORDER BY "data" ASC`,
            [viagemId]
        );
        return res.rows.map((row) =>
            Receita.recriar({
                id: row.id,
                viagemId: row.viagemId,
                descricao: row.descricao,
                valor: Number(row.valor),
                data: new Date(row.data),
                criadoEm: new Date(row.criadoEm),
            })
        );
    }

    public async atualizar(receita: Receita): Promise<void> {
        await pool.query(
            `UPDATE "Receita" SET "descricao" = $1, "valor" = $2, "data" = $3 WHERE "id" = $4`,
            [receita.descricao, receita.valor, receita.data, receita.id]
        );
    }

    public async excluir(id: string): Promise<void> {
        await pool.query(`DELETE FROM "Receita" WHERE "id" = $1`, [id]);
    }
}