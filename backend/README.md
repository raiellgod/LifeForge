# LifeForge — Backend

API HTTP do LifeForge. A aplicação será responsável por autenticação, autorização, validação, regras de negócio e persistência. A arquitetura prevista é um monólito modular; backend e banco são fonte de verdade.

## Estado atual

Fundação 00.05 validada tecnicamente em 08/12/2026. Commit e integração pendentes. Disponíveis: servidor Fastify local, healthcheck, tratamento centralizado de erros, logs estruturados e encerramento controlado. Persistência, Zod, Better Auth, Prisma e domínios de negócio ainda não implementados.

## Dependências instaladas

| Dependência | Versão |
| --- | --- |
| Fastify | 5.12.8 |
| TypeScript | 7.0.2 |
| @types/node | 24.19.4 |
| tsx | 4.23.15 |

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| `src/app.ts` | Composição Fastify, rotas e erros |
| `src/server.ts` | Inicialização HTTP e encerramento |
| `src/routes/health.routes.ts` | Healthcheck |
| `tsconfig.json` | Compilador TypeScript estrito |
| `package.json` | Dependências e scripts |

## Execução

Na raiz do monorepo:

```bash
pnpm --filter lifeforge-api dev
```

| Comando | Finalidade |
| --- | --- |
| `pnpm --filter lifeforge-api typecheck` | Tipagem |
| `pnpm --filter lifeforge-api build` | Compilação |
| `pnpm --filter lifeforge-api start` | Execução compilada |

Console Ninja (opcional, desenvolvimento):

```bash
console-ninja pnpm --filter lifeforge-api exec tsx src/server.ts
```

## Contrato HTTP inicial

`GET http://127.0.0.1:3333/health` retorna HTTP 200:

```json
{"status":"ok","service":"lifeforge-api"}
```

Verifica apenas o servidor HTTP, não o banco de dados.

| HTTP | Código |
| --- | --- |
| 400 | REQUEST_ERROR |
| 404 | NOT_FOUND |
| 500 | INTERNAL_SERVER_ERROR |

Erros são retornados em JSON, sem expor detalhes internos. As rotas usadas para simular erros 400 e 500 existiram apenas na instância temporária de teste.

## Validação

Typecheck, build, execução compilada, SIGINT, liberação de porta, Console Ninja, auditoria, frozen lockfile e respostas HTTP 200/400/404/500 validados. Frontend e backend executados simultaneamente. A auditoria não encontrou vulnerabilidades conhecidas naquele momento. A suíte permanente de testes permanece prevista no roadmap.

## Documentação

- [Arquitetura](../docs/02_ARCHITECTURE.md)
- [Setup](../docs/03_SETUP.md)
- [Modelagem de dados](../docs/04_DATA_MODEL.md)
- [Regras de negócio](../docs/05_BUSINESS_RULES.md)
- [Segurança e integrações](../docs/06_SECURITY_AND_INTEGRATIONS.md)
- [Roadmap](../docs/07_ROADMAP.md)
