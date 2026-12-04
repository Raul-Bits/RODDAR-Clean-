import { Veiculo } from "../../../dominio/entidade/Veiculo";
import { VeiculoRepositorio } from "../../../dominio/interface/VeiculoRepositorio";
import { pool } from "./ConexaoPostgres";

export class VeiculoBD implements VeiculoRepositorio {
    public async salvar(veiculo: Veiculo): Promise<void> {
        await pool.query(
            `INSERT INTO "Veiculo" ("id", "organizacaoId", "placa", "modelo", "capacidadeKg", "ativo", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [
                veiculo.id,
                veiculo.organizacaoId,
                veiculo.placa,
                veiculo.modelo,
                veiculo.capacidadeKg,
                veiculo.ativo,
                veiculo.criadoEm,
            ]
        );
    }

    public async buscarPorId(id: string): Promise<Veiculo | null> {
        const res = await pool.query(`SELECT * FROM "Veiculo" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return Veiculo.recriar({
            id: row.id,
            organizacaoId: row.organizacaoId,
            placa: row.placa,
            modelo: row.modelo,
            capacidadeKg: Number(row.capacidadeKg),
            ativo: Boolean(row.ativo),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async buscarPorPlaca(placa: string): Promise<Veiculo | null> {
        const res = await pool.query(`SELECT * FROM "Veiculo" WHERE "placa" = $1`, [placa]);
        const row = res.rows[0];
        if (!row) return null;

        return Veiculo.recriar({
            id: row.id,
            organizacaoId: row.organizacaoId,
            placa: row.placa,
            modelo: row.modelo,
            capacidadeKg: Number(row.capacidadeKg),
            ativo: Boolean(row.ativo),
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarPorOrganizacao(organizacaoId: string): Promise<Veiculo[]> {
        const res = await pool.query(
            `SELECT * FROM "Veiculo" WHERE "organizacaoId" = $1`,
            [organizacaoId]
        );
        return res.rows.map((row) =>
            Veiculo.recriar({
                id: row.id,
                organizacaoId: row.organizacaoId,
                placa: row.placa,
                modelo: row.modelo,
                capacidadeKg: Number(row.capacidadeKg),
                ativo: Boolean(row.ativo),
                criadoEm: new Date(row.criadoEm),
            })
        );
    }

    public async atualizar(veiculo: Veiculo): Promise<void> {
        await pool.query(
            `UPDATE "Veiculo" SET "modelo" = $1, "capacidadeKg" = $2, "ativo" = $3 WHERE "id" = $4`,
            [veiculo.modelo, veiculo.capacidadeKg, veiculo.ativo, veiculo.id]
        );
    }
}