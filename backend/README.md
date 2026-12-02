# LifeForge — Backend

Backend responsável pela API, autenticação, autorização,
validação, regras de negócio e acesso à persistência
do LifeForge.

## Stack planejada

- Node.js.
- Fastify.
- TypeScript.
- Zod.
- Better Auth.
- Prisma ORM.
- PostgreSQL.

## Arquitetura

Monólito modular organizado por domínios de negócio.

O backend e o banco de dados são a fonte de verdade
das informações e regras de negócio da aplicação.

## Estado atual

Diretório inicial criado na subfase 00.02.

Nenhuma dependência do backend foi instalada.

A inicialização do servidor Fastify será realizada
na subfase 00.05, conforme o roadmap oficial.

## Documentação

- [Arquitetura](../docs/02_ARCHITECTURE.md)
- [Modelagem de dados](../docs/04_DATA_MODEL.md)
- [Regras de negócio](../docs/05_BUSINESS_RULES.md)
- [Segurança e integrações](../docs/06_SECURITY_AND_INTEGRATIONS.md)
- [Roadmap](../docs/07_ROADMAP.md)
