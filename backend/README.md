# LifeForge — Backend

API HTTP do LifeForge, responsável pela validação,
autenticação, autorização, regras de negócio e
persistência da aplicação.

A arquitetura adotada é um monólito modular.
Backend e banco de dados são a fonte de verdade
das informações e regras de negócio.

## Estado atual

Fundação HTTP implementada na subfase 00.05.

Integração com PostgreSQL por meio do Prisma ORM
tecnicamente validada na subfase 00.07, em
19/12/2026.

Disponíveis:

- Servidor Fastify.
- Tratamento centralizado de erros.
- Logs estruturados.
- Encerramento controlado.
- Prisma ORM e Prisma Client.
- Adaptador PostgreSQL.
- Healthcheck HTTP.
- Healthcheck do banco de dados.
- Script independente de validação do banco.
- Geração automatizada do Prisma Client.
- Mecanismo de migrations validado em banco isolado.

A validação centralizada das variáveis de ambiente
com Zod foi implementada na subfase 00.08.

Better Auth e os domínios de negócio permanecem
planejados para as próximas fases.

## Dependências instaladas

| Dependência | Versão |
| --- | --- |
| Fastify | 5.12.8 |
| TypeScript | 7.0.2 |
| @types/node | 24.19.4 |
| tsx | 4.23.15 |
| Prisma | 7.10.1 |
| @prisma/client | 7.10.1 |
| @prisma/adapter-pg | 7.10.1 |
| pg | 8.23.1 |
| @types/pg | 8.23.1 |
| dotenv | 18.0.10 |
| Zod | 4.6.7 |

Consulte o manifesto e o lockfile para verificar
as versões declaradas e resolvidas.

## Estrutura

| Arquivo | Responsabilidade |
| --- | --- |
| src/app.ts | Composição Fastify e gerenciamento de recursos |
| src/server.ts | Inicialização HTTP e encerramento |
| src/routes/health.routes.ts | Healthchecks HTTP e PostgreSQL |
| src/lib/prisma.ts | Criação e configuração do Prisma Client |
| prisma/schema.prisma | Schema do Prisma |
| prisma7.config.ts | Configuração da CLI e migrations |
| scripts/check-database.ts | Validação independente do PostgreSQL |
| src/generated/prisma/ | Prisma Client gerado automaticamente |
| .env.example | Modelo de variáveis de ambiente |
| tsconfig.json | Configuração TypeScript |
| package.json | Dependências e scripts |
| src/config/env.ts | Leitura e validação centralizada do ambiente |

## Configuração do ambiente

Na raiz do monorepo:

```bash
cp -n backend/.env.example backend/.env
```

Configure no arquivo backend/.env:

```env
DATABASE_URL="postgresql://lifeforge:PASSWORD@127.0.0.1:5434/lifeforge?schema=public"
```

Substitua PASSWORD pela senha local configurada
na infraestrutura PostgreSQL.

Caracteres reservados presentes na senha devem ser
codificados adequadamente para utilização na URL.

Nunca versionar credenciais reais.

### Variáveis homologadas

| Variável | Configuração local |
| --- | --- |
| NODE_ENV | development |
| API_HOST | 127.0.0.1 |
| API_PORT | 3333 |
| DATABASE_URL | URL obrigatória do PostgreSQL |

A configuração é validada antes da abertura do
servidor HTTP.

Configurações inválidas impedem a inicialização
da aplicação, com identificação da variável
incorreta e código de saída 1.

Credenciais e valores sensíveis não devem ser
expostos nas mensagens de erro.

## Infraestrutura

Com Docker Desktop em execução:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml up -d --wait
```

## Execução

Na raiz do monorepo:

```bash
pnpm --filter lifeforge-api dev
```

Endereço local:

http://127.0.0.1:3333

## Scripts disponíveis

| Comando | Finalidade |
| --- | --- |
| pnpm --filter lifeforge-api dev | Desenvolvimento |
| pnpm --filter lifeforge-api typecheck | Verificação de tipos |
| pnpm --filter lifeforge-api build | Compilação |
| pnpm --filter lifeforge-api start | Execução compilada |
| pnpm --filter lifeforge-api db:generate | Gerar Prisma Client |
| pnpm --filter lifeforge-api db:validate | Validar schema |
| pnpm --filter lifeforge-api db:format | Formatar schema |
| pnpm --filter lifeforge-api db:check | Verificar conexão PostgreSQL |

O Prisma Client é gerado automaticamente pelos
scripts dev, typecheck, build e db:check.

Seu código gerado não deve ser versionado.

Console Ninja é uma ferramenta auxiliar opcional
de desenvolvimento.

## Contratos HTTP

### GET /health

Verifica a disponibilidade do servidor HTTP,
independentemente do banco de dados.

Resposta HTTP 200:

```json
{
  "status": "ok",
  "service": "lifeforge-api"
}
```

### GET /health/database

Verifica a disponibilidade do PostgreSQL.

Resposta HTTP 200:

```json
{
  "status": "ok",
  "service": "lifeforge-api",
  "database": "connected"
}
```

Quando o banco estiver indisponível, retorna
HTTP 503 com o código DATABASE_UNAVAILABLE.

A indisponibilidade do banco não deve impedir
o funcionamento da rota GET /health.

## Tratamento de erros

| HTTP | Código |
| --- | --- |
| 400 | REQUEST_ERROR |
| 404 | NOT_FOUND |
| 500 | INTERNAL_SERVER_ERROR |
| 503 | DATABASE_UNAVAILABLE |

Erros são retornados em JSON, sem exposição
de credenciais ou detalhes internos.

## Persistência

O Prisma Client utiliza o adaptador PostgreSQL
e possui seu ciclo de vida associado à instância
do Fastify.

O encerramento da aplicação fecha os recursos
de conexão com o banco.

O schema de negócio ainda não foi implementado.

Migrations de desenvolvimento foram validadas
em um banco temporário e independente.

O banco principal permanece sem tabelas de negócio.

## Segurança

- Credenciais armazenadas em variáveis de ambiente.
- Arquivos .env excluídos do versionamento.
- PostgreSQL restrito ao endereço de loopback.
- Erros internos não expostos nas respostas HTTP.
- Scripts de instalação de dependências autorizados
  individualmente.
- Auditoria periódica de dependências.
- Override transitivo do Effect para correção
  da vulnerabilidade identificada na subfase 00.07.

## Validação

Validações realizadas:

- Conexão real com PostgreSQL.
- Consulta SQL de diagnóstico.
- Validação do schema.
- Geração do Prisma Client.
- Typecheck.
- Build.
- Execução compilada.
- Healthchecks HTTP 200 e 503.
- Recuperação após indisponibilidade do PostgreSQL.
- Encerramento controlado via SIGINT.
- Migrations em banco isolado.
- Comparação entre schema e banco principal.
- Auditoria de dependências.

A suíte permanente de testes será implementada
conforme o roadmap.

## Documentação

- [Arquitetura](../docs/02_ARCHITECTURE.md)
- [Setup](../docs/03_SETUP.md)
- [Modelagem de dados](../docs/04_DATA_MODEL.md)
- [Regras de negócio](../docs/05_BUSINESS_RULES.md)
- [Estado do desenvolvimento](../docs/08_DEV_STATE.md)
