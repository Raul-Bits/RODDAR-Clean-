import { Usuario } from "../../../dominio/entidade/Usuario";
import { UsuarioRepositorio } from "../../../dominio/interface/UsuarioRepositorio";
import { pool } from "./ConexaoPostgres";

export class UsuarioBD implements UsuarioRepositorio {
    public async salvar(usuario: Usuario): Promise<void> {
        await pool.query(
            `INSERT INTO "Usuario" ("id", "nome", "email", "senhaHash", "criadoEm", "atualizadoEm")
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [
                usuario.id,
                usuario.nome,
                usuario.email,
                usuario.senhaHash,
                usuario.criadoEm,
                usuario.atualizadoEm ?? null,
            ]
        );
    }

    public async buscarPorEmail(email: string): Promise<Usuario | null> {
        const res = await pool.query(`SELECT * FROM "Usuario" WHERE "email" = $1`, [email]);
        const row = res.rows[0];
        if (!row) return null;

        return Usuario.recriar({
            id: row.id,
            nome: row.nome,
            email: row.email,
            senhaHash: row.senhaHash,
            criadoEm: new Date(row.criadoEm),
            atualizadoEm: row.atualizadoEm ? new Date(row.atualizadoEm) : undefined,
        });
    }

    public async buscarPorId(id: string): Promise<Usuario | null> {
        const res = await pool.query(`SELECT * FROM "Usuario" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return Usuario.recriar({
            id: row.id,
            nome: row.nome,
            email: row.email,
            senhaHash: row.senhaHash,
            criadoEm: new Date(row.criadoEm),
            atualizadoEm: row.atualizadoEm ? new Date(row.atualizadoEm) : undefined,
        });
    }
}