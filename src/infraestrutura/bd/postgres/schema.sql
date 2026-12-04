-- 1. Usuários (RF01)
CREATE TABLE IF NOT EXISTS "Usuario" (
    "id" VARCHAR(36) PRIMARY KEY,
    "nome" VARCHAR(150) NOT NULL,
    "email" VARCHAR(255) NOT NULL UNIQUE,
    "senhaHash" VARCHAR(255) NOT NULL,
    "criadoEm" TIMESTAMP NOT NULL,
    "atualizadoEm" TIMESTAMP NULL
);

-- 2. Organizações / Contas (RF03)
CREATE TABLE IF NOT EXISTS "Organizacao" (
    "id" VARCHAR(36) PRIMARY KEY,
    "usuarioId" VARCHAR(36) NOT NULL REFERENCES "Usuario"("id") ON DELETE RESTRICT,
    "nome" VARCHAR(150) NOT NULL,
    "tipo" VARCHAR(20) NOT NULL CHECK ("tipo" IN ('individual', 'frota')),
    "ativa" BOOLEAN NOT NULL DEFAULT TRUE,
    "criadoEm" TIMESTAMP NOT NULL
);

-- 3. Vínculos de Gestores e Motoristas (RF04)
CREATE TABLE IF NOT EXISTS "MembroOrganizacao" (
    "id" VARCHAR(36) PRIMARY KEY,
    "organizacaoId" VARCHAR(36) NOT NULL REFERENCES "Organizacao"("id") ON DELETE RESTRICT,
    "usuarioId" VARCHAR(36) NOT NULL REFERENCES "Usuario"("id") ON DELETE RESTRICT,
    "papel" VARCHAR(20) NOT NULL CHECK ("papel" IN ('gestor', 'motorista')),
    "ativo" BOOLEAN NOT NULL DEFAULT TRUE,
    "criadoEm" TIMESTAMP NOT NULL,
    UNIQUE ("organizacaoId", "usuarioId")
);

-- 4. Veículos da Conta (RF05)
CREATE TABLE IF NOT EXISTS "Veiculo" (
    "id" VARCHAR(36) PRIMARY KEY,
    "organizacaoId" VARCHAR(36) NOT NULL REFERENCES "Organizacao"("id") ON DELETE RESTRICT,
    "placa" VARCHAR(10) NOT NULL,
    "modelo" VARCHAR(100) NOT NULL,
    "capacidadeKg" NUMERIC(10, 2) NOT NULL,
    "ativo" BOOLEAN NOT NULL DEFAULT TRUE,
    "criadoEm" TIMESTAMP NOT NULL,
    UNIQUE ("organizacaoId", "placa")
);

-- 5. Viagens (RF06 e RF07)
CREATE TABLE IF NOT EXISTS "Viagem" (
    "id" VARCHAR(36) PRIMARY KEY,
    "organizacaoId" VARCHAR(36) NOT NULL REFERENCES "Organizacao"("id") ON DELETE RESTRICT,
    "veiculoId" VARCHAR(36) NOT NULL REFERENCES "Veiculo"("id") ON DELETE RESTRICT,
    "motoristaId" VARCHAR(36) NOT NULL REFERENCES "MembroOrganizacao"("id") ON DELETE RESTRICT,
    "origem" VARCHAR(150) NOT NULL,
    "destino" VARCHAR(150) NOT NULL,
    "dataInicio" TIMESTAMP NOT NULL,
    "dataFim" TIMESTAMP NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'planejada'
        CHECK ("status" IN ('planejada', 'em_andamento', 'concluida', 'cancelada')),
    "motivoCancelamento" VARCHAR(255) NULL,
    "criadoEm" TIMESTAMP NOT NULL
);

-- 6. Categorias de Despesa (RF16 e RF17)
CREATE TABLE IF NOT EXISTS "CategoriaDespesa" (
    "id" VARCHAR(36) PRIMARY KEY,
    "organizacaoId" VARCHAR(36) NULL REFERENCES "Organizacao"("id") ON DELETE RESTRICT,
    "nome" VARCHAR(100) NOT NULL,
    "ativa" BOOLEAN NOT NULL DEFAULT TRUE,
    "criadoEm" TIMESTAMP NOT NULL
);

-- 7. Comprovantes e Sugestões OCR (RF10, RF11 e RF15)
CREATE TABLE IF NOT EXISTS "Comprovante" (
    "id" VARCHAR(36) PRIMARY KEY,
    "viagemId" VARCHAR(36) NOT NULL REFERENCES "Viagem"("id") ON DELETE RESTRICT,
    "chaveArmazenamento" VARCHAR(500) NOT NULL,
    "nomeArquivo" VARCHAR(255) NOT NULL,
    "mimeType" VARCHAR(100) NOT NULL,
    "status" VARCHAR(20) NOT NULL DEFAULT 'pendente'
        CHECK ("status" IN ('pendente', 'processando', 'concluido', 'falhou')),
    "sugestaoDescricao" VARCHAR(255) NULL,
    "sugestaoData" TIMESTAMP NULL,
    "sugestaoValor" NUMERIC(10, 2) NULL,
    "sugestaoCategoriaId" VARCHAR(36) NULL REFERENCES "CategoriaDespesa"("id") ON DELETE RESTRICT,
    "mensagemErro" VARCHAR(500) NULL,
    "criadoEm" TIMESTAMP NOT NULL
);

-- 8. Receitas da Viagem (RF08)
CREATE TABLE IF NOT EXISTS "Receita" (
    "id" VARCHAR(36) PRIMARY KEY,
    "viagemId" VARCHAR(36) NOT NULL REFERENCES "Viagem"("id") ON DELETE RESTRICT,
    "descricao" VARCHAR(255) NOT NULL,
    "valor" NUMERIC(10, 2) NOT NULL,
    "data" TIMESTAMP NOT NULL,
    "criadoEm" TIMESTAMP NOT NULL
);

-- 9. Despesas da Viagem (RF09 e RF12)
CREATE TABLE IF NOT EXISTS "Despesa" (
    "id" VARCHAR(36) PRIMARY KEY,
    "viagemId" VARCHAR(36) NOT NULL REFERENCES "Viagem"("id") ON DELETE RESTRICT,
    "categoriaId" VARCHAR(36) NOT NULL REFERENCES "CategoriaDespesa"("id") ON DELETE RESTRICT,
    "comprovanteId" VARCHAR(36) NULL UNIQUE REFERENCES "Comprovante"("id") ON DELETE RESTRICT,
    "descricao" VARCHAR(255) NOT NULL,
    "valor" NUMERIC(10, 2) NOT NULL,
    "data" TIMESTAMP NOT NULL,
    "criadoEm" TIMESTAMP NOT NULL
);

-- Carga inicial das 6 categorias padrão do sistema (RF16)
INSERT INTO "CategoriaDespesa" ("id", "organizacaoId", "nome", "ativa", "criadoEm") VALUES
    ('00000000-0000-0000-0000-000000000001', NULL, 'Combustível', TRUE, NOW()),
    ('00000000-0000-0000-0000-000000000002', NULL, 'Pedágio', TRUE, NOW()),
    ('00000000-0000-0000-0000-000000000003', NULL, 'Alimentação', TRUE, NOW()),
    ('00000000-0000-0000-0000-000000000004', NULL, 'Hospedagem', TRUE, NOW()),
    ('00000000-0000-0000-0000-000000000005', NULL, 'Manutenção', TRUE, NOW()),
    ('00000000-0000-0000-0000-000000000006', NULL, 'Outros', TRUE, NOW())
ON CONFLICT ("id") DO NOTHING;