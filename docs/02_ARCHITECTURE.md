# 02 — Arquitetura

## 1. Stack e princípios

Monólito modular, PostgreSQL único, Prisma, Fastify/Node/TS, Zod, Better Auth, Next.js App Router/React/TS/Tailwind. Backend e banco são fonte de verdade. Frontend, futuro mobile e automações usam a mesma API. Redis opcional para filas/cache; não obrigatório para o core. Não criar tabelas de versões futuras. Sem IA integrada na 1.0.

## 2. Estrutura planejada

```text
LifeForge/
  src/
    app/
    components/
    hooks/
    lib/
    types/
    styles/
  public/
  backend/
    src/
      routes/
      services/
      repositories/
      schemas/
      lib/
    prisma/
    package.json
  automation/n8n/workflows/
  infrastructure/docker-compose.yml
  docs/
  package.json
  pnpm-workspace.yaml
  pnpm-lock.yaml
  .env.example
  README.md
```
Estrutura exata de módulos e arquivos será definida na fase 00; não presumir arquivos existentes. Domínios: Identity, Library, Planning, Activity, Calendar, Care, Gamification, Community, Media, Integrations.

### 2.1. Estrutura implementada até a 00.08

| Pacote | Diretório | Responsabilidade |
| --- | --- | --- |
| lifeforge-web | Raiz | Frontend e configuração compartilhada |
| lifeforge-api | backend/ | API e regras de negócio |

Ambos são privados no registro npm, versão 0.1.0, com manifestos independentes, `engineStrict`, filtros pnpm e lockfile compartilhado. O GitHub permanece público. `docs/` e `infrastructure/` não são pacotes Node.js; possuem a documentação e as configurações de infraestrutura, respectivamente.

### 2.2. Frontend — 00.04

App Router em `src/app/`, React Server Components por padrão, TypeScript strict, Tailwind CSS 4 com PostCSS, alias `@/` para `src/`, Turbopack e layout pt-BR. Página inicial provisória; Design System definitivo reservado à fase 01. Dependências e versões registradas no Setup.

### 2.3. Backend — 00.05

- `backend/src/app.ts`: composição da instância Fastify, rotas e tratamento de erros.
- `backend/src/server.ts`: abertura da porta HTTP e encerramento controlado.
- `backend/src/routes/health.routes.ts`: disponibilidade HTTP.
- TypeScript estrito e configuração de compilação independente.
- Construção separada da escuta HTTP, permitindo testes com `app.inject()`.
- Logs estruturados e erros JSON sem detalhes internos.

Frontend na porta 3000; backend restrito ao endereço
127.0.0.1:3333.

Ambos executam simultaneamente, mas a comunicação
funcional entre frontend e backend ainda não foi
implementada.

A integração entre backend e PostgreSQL está
implementada na subfase 00.07.

Autenticação e domínios de negócio permanecem
planejados.

### 2.4. Infraestrutura — 00.06

A infraestrutura local utiliza Docker Compose para
orquestração dos serviços necessários ao desenvolvimento.

O PostgreSQL é executado em um container independente
do frontend e do backend.

#### Componentes implementados

| Componente | Configuração |
| --- | --- |
| Projeto Compose | lifeforge |
| Serviço | postgres |
| Imagem | postgres:18 |
| Container | lifeforge-postgres |
| Rede | lifeforge_default |
| Volume | lifeforge_postgres_data |
| Host | 127.0.0.1 |
| Porta externa | 5434 |
| Porta interna | 5432 |

#### Decisões de infraestrutura

- Frontend e backend permanecem executados localmente.
- PostgreSQL executado por meio do Docker Compose.
- Serviços isolados dos demais projetos.
- Banco publicado somente no endereço de loopback.
- Credenciais configuradas por variáveis de ambiente.
- Healthcheck implementado com `pg_isready`.
- Reinicialização configurada como `unless-stopped`.
- Dados armazenados em volume nomeado persistente.

#### Persistência

O volume é montado em `/var/lib/postgresql`.

O diretório de dados identificado no PostgreSQL 18 é
`/var/lib/postgresql/18/docker`.

A persistência foi comprovada após remoção e recriação
do container, sem exclusão do volume.

#### Limites da implementação da infraestrutura

- Serviços opcionais ainda não provisionados.
- Infraestrutura de produção ainda não configurada.
- Modelagem de negócio ainda não implementada.

### 2.5. Persistência — 00.07

A camada de persistência utiliza Prisma ORM 7.10.1
com o adaptador PostgreSQL e Prisma Client gerado
em TypeScript.

#### Componentes

| Componente | Responsabilidade |
| --- | --- |
| Prisma ORM | Modelagem e gerenciamento do acesso aos dados |
| Prisma Client | Interface tipada de acesso ao banco |
| Prisma Adapter PG | Integração com o driver PostgreSQL |
| pg | Comunicação com PostgreSQL |
| Prisma Migrate | Gerenciamento de alterações estruturais |
| dotenv | Carregamento das variáveis de ambiente |
| Fastify | Gerenciamento do ciclo de vida da aplicação |

#### Organização

- backend/prisma/schema.prisma
- backend/prisma7.config.ts
- backend/src/lib/prisma.ts
- backend/src/generated/prisma/
- backend/scripts/check-database.ts

O Prisma Client é gerado automaticamente e excluído
do versionamento.

#### Fluxo de persistência

```text
Frontend
    |
    v
API Fastify
    |
    v
Regras de negócio
    |
    v
Prisma Client
    |
    v
Prisma Adapter PG
    |
    v
Driver pg
    |
    v
PostgreSQL
```

A comunicação funcional entre frontend e API e as
regras de negócio ainda serão implementadas.

#### Ciclo de vida da conexão

Cada instância da aplicação Fastify gerencia sua
instância do Prisma Client.

O encerramento da aplicação executa a desconexão
por meio do hook onClose.

A configuração estabelece limite de tempo para
obtenção de conexão com o PostgreSQL.

Não criar uma nova instância do Prisma Client
a cada requisição HTTP.

#### Disponibilidade

A aplicação possui dois endpoints independentes:

- GET /health: disponibilidade da API.
- GET /health/database: disponibilidade do PostgreSQL.

A indisponibilidade do PostgreSQL retorna HTTP 503
na rota de banco, sem comprometer a rota de
disponibilidade HTTP.

A recuperação da conexão foi validada após
restabelecimento do container PostgreSQL.

#### Migrations

O mecanismo de migrations foi validado utilizando
um banco temporário separado do banco principal.

Os artefatos temporários de teste e o banco auxiliar
foram removidos.

Migrations definitivas deverão ser versionadas
quando os primeiros modelos de negócio forem
implementados.

Não executar migrations destrutivas em produção.

#### Limites atuais

- Banco principal sem tabelas de negócio.
- Autenticação ainda não implementada.
- Modelos de negócio ainda não implementados.
- Seeds definitivas ainda não implementadas.
- Comunicação funcional frontend/backend pendente.

### 2.6. Configuração de ambiente e integração — 00.08

#### Componentes implementados

| Arquivo | Responsabilidade |
| --- | --- |
| backend/src/config/env.ts | Validação com Zod |
| src/lib/server/env.ts | Validação da URL da API |
| src/lib/server/api-health.ts | Comunicação HTTP e healthchecks |
| src/app/page.tsx | Exibição do estado dos serviços |
| src/app/forge-signature.tsx | Assinatura visual global |

#### Fluxo de comunicação

```text
Browser
    |
    v
Next.js Server Component
    |
    v
API Fastify
    |
    v
Prisma ORM
    |
    v
PostgreSQL
```

A comunicação utiliza HTTP e JSON, com tratamento
de indisponibilidade, validação das respostas,
limite de espera por requisição e ausência de
cache nos healthchecks.

A renderização da página inicial ocorre sob demanda.

#### Configuração e segurança

- Variáveis de ambiente independentes por aplicação.
- Credenciais PostgreSQL restritas ao backend.
- API_URL utilizada exclusivamente no servidor.
- Módulos server-only para comunicação interna.
- Validação das configurações antes do uso.
- Tratamento de erros sem exposição de credenciais.

#### Disponibilidade

A indisponibilidade da API ou do PostgreSQL não
deve impedir a renderização da página inicial.

O frontend diferencia serviços disponíveis,
indisponíveis e não verificados.

A assinatura ForgeSignature permanece integrada
ao RootLayout, independentemente da disponibilidade
dos serviços.

## 3. Contratos técnicos propostos

API HTTP JSON versionável, validação Zod no backend, autenticação Better Auth, autorização por proprietário/visibilidade/permissão, paginação e filtros. Respostas de erro estáveis e sem dados sensíveis. DTOs explícitos para público/privado; nunca serializar modelos de saúde diretamente. Rotas e payloads definitivos durante cada fase. Sessões de treino, confirmação, XP, inventário e outbox devem ter transações e chaves idempotentes. Correções retroativas recalculam projeções e preservam histórico. Eventos externos autenticados, deduplicados, com retry e auditoria. n8n não calcula regras de negócio. Cache nunca é fonte de verdade.

## 4. Fluxos críticos

- Plano → ficha → ocorrência → série → snapshot da sessão → confirmação → histórico → progressão e eventos.
- Calendário → compromisso → confirmação/ausência/pausa → cálculo de cumprimento → Pacto e bônus.
- Conteúdo privado → submissão comunitária → moderação → publicação; edição pública reavaliada.
- Upload → validação → compressão/EXIF → armazenamento privado → moderação → autorização de leitura.
- Autocuidado → persistência protegida → lembrete privado → confirmação; projeção privada isolada da esportiva.

## 5. Qualidade

TypeScript estrito, lint, testes unitários de regras, integração com PostgreSQL, E2E de jornadas, testes de concorrência, segurança, acessibilidade, restauração e simulações de XP. GitHub Actions; Vitest/Playwright propostos. Ambientes dev/homologação/produção isolados, dados sintéticos em testes. Observabilidade sem conteúdo sensível. Provedores e versões de dependências não homologados.
