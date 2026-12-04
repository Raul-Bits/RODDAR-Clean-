import { CategoriaDespesa } from "../../../dominio/entidade/CategoriaDespesa";
import { CategoriaDespesaRepositorio } from "../../../dominio/interface/CategoriaDespesaRepositorio";
import { pool } from "./ConexaoPostgres";

export class CategoriaDespesaBD implements CategoriaDespesaRepositorio {
    public async salvar(categoria: CategoriaDespesa): Promise<void> {
        await pool.query(
            `INSERT INTO "CategoriaDespesa" ("id", "organizacaoId", "nome", "ativa", "criadoEm")
             VALUES ($1, $2, $3, $4, $5)`,
            [categoria.id, categoria.organizacaoId, categoria.nome, categoria.ativa, categoria.criadoEm]
        );
    }

    public async buscarPorId(id: string): Promise<CategoriaDespesa | null> {
        const res = await pool.query(`SELECT * FROM "CategoriaDespesa" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return CategoriaDespesa.recriar({
            id: row.id,
            organizacaoId: row.organizacaoId,
            nome: row.nome,
            ativa: Boolean(row.ativa),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarDisponiveisPorOrganizacao(organizacaoId: string): Promise<CategoriaDespesa[]> {
        const res = await pool.query(
            `SELECT * FROM "CategoriaDespesa"
             WHERE "organizacaoId" IS NULL OR "organizacaoId" = $1
             ORDER BY "criadoEm" ASC`,
            [organizacaoId]
        );
        return res.rows.map((row) =>
            CategoriaDespesa.recriar({
                id: row.id,
                organizacaoId: row.organizacaoId,
                nome: row.nome,
                ativa: Boolean(row.ativa),
                criadoEm: new Date(row.criadoEm),
            })
        );
    }
}