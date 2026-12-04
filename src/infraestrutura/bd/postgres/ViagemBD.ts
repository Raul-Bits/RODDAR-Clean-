import { Viagem } from "../../../dominio/entidade/Viagem";
import { ViagemRepositorio } from "../../../dominio/interface/ViagemRepositorio";
import { pool } from "./ConexaoPostgres";

export class ViagemBD implements ViagemRepositorio {
    public async salvar(viagem: Viagem): Promise<void> {
        await pool.query(
            `INSERT INTO "Viagem"
             ("id", "organizacaoId", "veiculoId", "motoristaId", "origem", "destino", "dataInicio", "dataFim", "status", "motivoCancelamento", "criadoEm")
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`,
            [
                viagem.id,
                viagem.organizacaoId,
                viagem.veiculoId,
                viagem.motoristaId,
                viagem.origem,
                viagem.destino,
                viagem.dataInicio,
                viagem.dataFim,
                viagem.status,
                viagem.motivoCancelamento,
                viagem.criadoEm,
            ]
        );
    }

    public async buscarPorId(id: string): Promise<Viagem | null> {
        const res = await pool.query(`SELECT * FROM "Viagem" WHERE "id" = $1`, [id]);
        const row = res.rows[0];
        if (!row) return null;

        return Viagem.recriar({
            id: row.id,
            organizacaoId: row.organizacaoId,
            veiculoId: row.veiculoId,
            motoristaId: row.motoristaId,
            origem: row.origem,
            destino: row.destino,
            dataInicio: new Date(row.dataInicio),
            dataFim: row.dataFim ? new Date(row.dataFim) : null,
            status: row.status,
            motivoCancelamento: row.motivoCancelamento,
            criadoEm: new Date(row.criadoEm),
        });
    }

    public async listarPorOrganizacao(organizacaoId: string): Promise<Viagem[]> {
        const res = await pool.query(
            `SELECT * FROM "Viagem" WHERE "organizacaoId" = $1 ORDER BY "dataInicio" DESC`,
            [organizacaoId]
        );
        return res.rows.map((row) =>
            Viagem.recriar({
                id: row.id,
                organizacaoId: row.organizacaoId,
                veiculoId: row.veiculoId,
                motoristaId: row.motoristaId,
                origem: row.origem,
                destino: row.destino,
                dataInicio: new Date(row.dataInicio),
                dataFim: row.dataFim ? new Date(row.dataFim) : null,
                status: row.status,
                motivoCancelamento: row.motivoCancelamento,
                criadoEm: new Date(row.criadoEm),
            })
        );
    }

    public async atualizar(viagem: Viagem): Promise<void> {
        await pool.query(
            `UPDATE "Viagem"
             SET "veiculoId" = $1, "motoristaId" = $2, "origem" = $3, "destino" = $4,
                 "dataInicio" = $5, "dataFim" = $6, "status" = $7, "motivoCancelamento" = $8
             WHERE "id" = $9`,
            [
                viagem.veiculoId,
                viagem.motoristaId,
                viagem.origem,
                viagem.destino,
                viagem.dataInicio,
                viagem.dataFim,
                viagem.status,
                viagem.motivoCancelamento,
                viagem.id,
            ]
        );
    }
}