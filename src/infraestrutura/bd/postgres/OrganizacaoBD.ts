import { Organizacao } from "../../../dominio/entidade/Organizacao";
import { OrganizacaoRepositorio } from "../../../dominio/interface/OrganizacaoRepositorio";
import { pool } from "./ConexaoPostgres";

export class OrganizacaoBD implements OrganizacaoRepositorio {
    public async salvar(organizacao: Organizacao): Promise<void> {
        await pool.query(
            `INSERT INTO "Organizacao" ("id", "usuarioId", "nome", "tipo", "ativa", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [
                organizacao.id,
                organizacao.usuarioId,
                organizacao.nome,
                organizacao.tipo,
                organizacao.ativa,
                organizacao.criadoEm,
            ]
        );
    }

    public async buscarPorId(id: string): Promise<Organizacao | null> {
        const res = await pool.query(`SELECT * FROM "Organizacao" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return Organizacao.recriar({
            id: row.id,
            usuarioId: row.usuarioId,
            nome: row.nome,
            tipo: row.tipo,
            ativa: Boolean(row.ativa),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarPorUsuario(usuarioId: string): Promise<Organizacao[]> {
        const res = await pool.query(
            `SELECT * FROM "Organizacao" WHERE "usuarioId" = $1`,
            [usuarioId]
        );
        return res.rows.map((row) =>
            Organizacao.recriar({
                id: row.id,
                usuarioId: row.usuarioId,
                nome: row.nome,
                tipo: row.tipo,
                ativa: Boolean(row.ativa),
                criadoEm: new Date(row.criadoEm),
            })
        );
    }
}