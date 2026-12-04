import { MembroOrganizacao } from "../../../dominio/entidade/MembroOrganizacao";
import { MembroOrganizacaoRepositorio } from "../../../dominio/interface/MembroOrganizacaoRepositorio";
import { pool } from "./ConexaoPostgres";

export class MembroOrganizacaoBD implements MembroOrganizacaoRepositorio {
    public async salvar(membro: MembroOrganizacao): Promise<void> {
        await pool.query(
            `INSERT INTO "MembroOrganizacao" ("id", "organizacaoId", "usuarioId", "papel", "ativo", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [
                membro.id,
                membro.organizacaoId,
                membro.usuarioId,
                membro.papel,
                membro.ativo,
                membro.criadoEm,
            ]
        );
    }

    public async buscarPorId(id: string): Promise<MembroOrganizacao | null> {
        const res = await pool.query(`SELECT * FROM "MembroOrganizacao" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return MembroOrganizacao.recriar({
            id: row.id,
            organizacaoId: row.organizacaoId,
            usuarioId: row.usuarioId,
            papel: row.papel,
            ativo: Boolean(row.ativo),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async buscarPorOrganizacaoEUsuario(
        organizacaoId: string,
        usuarioId: string
    ): Promise<MembroOrganizacao | null> {
        const res = await pool.query(
            `SELECT * FROM "MembroOrganizacao" WHERE "organizacaoId" = $1 AND "usuarioId" = $2`,
            [organizacaoId, usuarioId]
        );
        const row = res.rows[0];
        if (!row) return null;

        return MembroOrganizacao.recriar({
            id: row.id,
            organizacaoId: row.organizacaoId,
            usuarioId: row.usuarioId,
            papel: row.papel,
            ativo: Boolean(row.ativo),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarPorOrganizacao(organizacaoId: string): Promise<MembroOrganizacao[]> {
        const res = await pool.query(
            `SELECT * FROM "MembroOrganizacao" WHERE "organizacaoId" = $1`,
            [organizacaoId]
        );
        return res.rows.map((row) =>
            MembroOrganizacao.recriar({
                id: row.id,
                organizacaoId: row.organizacaoId,
                usuarioId: row.usuarioId,
                papel: row.papel,
                ativo: Boolean(row.ativo),
                criadoEm: new Date(row.criadoEm),
            })
        );
    }

    public async atualizar(membro: MembroOrganizacao): Promise<void> {
        await pool.query(
            `UPDATE "MembroOrganizacao" SET "papel" = $1, "ativo" = $2 WHERE "id" = $3`,
            [membro.papel, membro.ativo, membro.id]
        );
    }
}