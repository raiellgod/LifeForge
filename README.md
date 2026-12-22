# LifeForge

### Forje sua evolução.

![Version](https://img.shields.io/badge/Version-1.0_Core-FF6B35?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-FFC857?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

## Sobre o projeto

O LifeForge é uma plataforma de organização pessoal,
atividades físicas, rotina e autocuidado, com um sistema
opcional de gamificação inspirado em RPG.

O projeto nasceu com o propósito de transformar a organização
da rotina em uma jornada de evolução individual, valorizando
a consistência, a autonomia, a acessibilidade e o respeito
aos limites de cada pessoa.

Mais do que acompanhar atividades físicas, o LifeForge
pretende reunir ferramentas que auxiliem o usuário a
organizar sua rotina e acompanhar sua própria evolução.

> Sua saúde vem antes de qualquer conquista.

## Objetivos

- Facilitar a organização de atividades físicas e esportivas.
- Centralizar planejamentos, exercícios e registros.
- Incentivar a consistência acima da intensidade.
- Tornar a gamificação uma ferramenta opcional de motivação.
- Garantir privacidade e acessibilidade como princípios
  fundamentais.
- Construir uma aplicação sustentável, modular e evolutiva.

## Funcionalidades planejadas — 1.0 Core

### Atividades físicas

- Biblioteca de exercícios.
- Exercícios com descrições de execução.
- Planejamentos personalizados.
- Importação de fichas de treino.
- Registro de séries, repetições e cargas.
- Memória contextual de execução.
- Registro de diferentes modalidades esportivas.
- Histórico de atividades.

### Organização pessoal

- Calendário integrado.
- Planejamento de atividades.
- Compromissos recorrentes.
- Organização de períodos de descanso.
- Reagendamentos, pausas e férias.

### Autocuidado

- Organização privada de medicamentos.
- Lembretes configuráveis.
- Registros de pressão arterial.
- Registros de medidas corporais.
- Organização de exercícios do assoalho pélvico.

### Gamificação RPG

- Progressão por níveis.
- Pontos de experiência.
- Atributos independentes.
- Missões e conquistas.
- Títulos e personalizações.
- Inventário de recompensas.
- Sequências de consistência.
- Prestígio.

A gamificação será opcional e não limitará o acesso
às ferramentas essenciais da plataforma.

### Comunidade

- Biblioteca comunitária.
- Compartilhamento de planejamentos.
- Avaliações de exercícios e planos.
- Favoritos.
- Moderação de conteúdo.

### Automações

- Lembretes configuráveis.
- Integração opcional com n8n.
- Integração opcional com WhatsApp.
- Assistente baseado em templates estruturados.

O funcionamento principal da aplicação não dependerá
de serviços externos de automação ou inteligência artificial.

## Princípios do LifeForge

- Saúde acima das conquistas.
- Evolução individual, não comparativa.
- Consistência acima da intensidade.
- Descanso também é evolução.
- Privacidade é inegociável.
- Acessibilidade não é um recurso premium.
- Gamificação é um incentivo, nunca uma obrigação.
- Nenhuma conquista poderá ser comprada.
- Todos os corpos e identidades merecem respeito.

Conheça o [Código da Forja](docs/00_PROJECT_OVERVIEW.md).

## Identidade visual

O LifeForge terá uma identidade visual inspirada em
forjas industriais, tecnologia, esportes e RPG.

### Ember Forge

| Cor | Hexadecimal | Aplicação |
|---|---|---|
| Obsidian | `#101114` | Fundo |
| Forged Steel | `#1C1E23` | Superfícies |
| Ember Orange | `#FF6B35` | Cor primária |
| Molten Gold | `#FFC857` | Sucesso |
| Ash White | `#F4F4F5` | Texto principal |
| Cold Steel | `#A1A1AA` | Texto secundário |

### Cyber Forge

- Oxanium.
- Chakra Petch.
- Inter.

A interface será desenvolvida com foco em Mobile First,
modo escuro e acessibilidade.

Consulte o [Design System](docs/01_DESIGN_SYSTEM.md).

## Stack tecnológica

### Frontend

- Next.js — App Router.
- React.
- TypeScript.
- Tailwind CSS.

### Backend

- Node.js.
- Fastify.
- TypeScript.
- Zod.
- Better Auth.

### Banco de dados

- PostgreSQL 18.
- PostgreSQL 18.7 validado no ambiente local.
- Prisma ORM 7.10.1.
- Prisma Client 7.10.1.
- Prisma Adapter PostgreSQL.
- Driver PostgreSQL pg.
- Migrations versionadas com Prisma Migrate.
- Persistência local por meio de volume Docker.

### Infraestrutura e desenvolvimento

- Docker.
- Docker Compose.
- pnpm.
- Git.
- GitHub.
- GitHub Actions.

### Integrações opcionais

- n8n.
- Evolution API.

Next.js, React, TypeScript, Tailwind CSS, Fastify,
pnpm, Docker, PostgreSQL e Prisma ORM já estão
configurados.

As demais tecnologias da aplicação serão implementadas
nas etapas previstas pelo roadmap. já estão configurados. As demais tecnologias da aplicação serão implementadas nas etapas previstas.

## Arquitetura

O LifeForge será desenvolvido utilizando uma arquitetura
de monorepo e monólito modular, com separação entre
frontend, backend, persistência e integrações.

O backend e o banco de dados serão a fonte de verdade
das informações e regras de negócio.

Consulte a [Arquitetura](docs/02_ARCHITECTURE.md)
para conhecer os detalhes técnicos.

## Segurança e privacidade

A privacidade faz parte da concepção do LifeForge.

O projeto prevê:

- Autenticação e autorização.
- Isolamento de dados entre usuários.
- Proteção de informações sensíveis.
- Controle de visibilidade.
- Consentimento para compartilhamentos.
- Moderação de conteúdo.
- Proteção da identidade de menores.
- Separação entre dados esportivos e dados de saúde.

Esses mecanismos serão implementados e validados
nas respectivas fases de desenvolvimento.

Consulte a documentação de
[Segurança e Integrações](docs/06_SECURITY_AND_INTEGRATIONS.md).

## Roadmap

| Versão | Nome | Escopo |
|---|---|---|
| 1.0 | Core | Aplicação web principal |
| 2.0 | Mobile | Aplicação mobile nativa |
| 2.1 | Social | Recursos sociais |
| 2.5 | Connected | Wearables e integrações |
| 3.0 | Intelligence | Recursos de inteligência |
| 3.5 | Health Advanced | Recursos avançados de saúde |

As versões futuras representam planejamento
e não funcionalidades atualmente disponíveis.

### Desenvolvimento da versão 1.0

### Infraestrutura local

Com o Docker Desktop em execução, prepare o ambiente:

```bash
cp -n infrastructure/.env.example infrastructure/.env
```

Configure uma senha local segura na variável
`POSTGRES_PASSWORD` do arquivo `infrastructure/.env`.

Inicie o PostgreSQL:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml up -d --wait
```

O banco estará disponível em `127.0.0.1:5434`.

Para consultar o estado da infraestrutura:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml ps
```

Para encerrar os serviços preservando os dados:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml down
```

Consulte a [documentação da infraestrutura](infrastructure/README.md)
para informações adicionais.

- [ ] 00 — Fundação
- [ ] 01 — Design System
- [ ] 02 — Autenticação e segurança
- [ ] 03 — O Despertar da Forja
- [ ] 04 — Dashboard
- [ ] 05 — Biblioteca
- [ ] 06 — Planejamentos
- [ ] 07 — Execução
- [ ] 08 — Calendário
- [ ] 09 — Meus Cuidados
- [ ] 10 — Progressão
- [ ] 11 — Missões e inventário
- [ ] 12 — Mídia e comunidade
- [ ] 13 — Automações
- [ ] 14 — Homologação
- [ ] 15 — Lançamento

Consulte o [Roadmap oficial](docs/07_ROADMAP.md).

### Estado atual

O LifeForge encontra-se na Fase 00 — Fundação.

Implementações realizadas:

- Repositório GitHub configurado.
- Estrutura inicial do monorepo.
- Gerenciamento de dependências com pnpm workspace.
- Frontend com Next.js, React, TypeScript e Tailwind CSS.
- Backend com Node.js, Fastify e TypeScript.
- Endpoint de verificação de saúde da API.
- Tratamento padronizado de erros HTTP.
- Infraestrutura local com Docker Compose.
- PostgreSQL 18 com armazenamento persistente.
- Isolamento de portas, redes e volumes.
- Validação de leitura, escrita e persistência do banco.
- Integração do Prisma ORM com PostgreSQL.
- Geração automatizada do Prisma Client.
- Gerenciamento do ciclo de vida da conexão com o banco.
- Endpoint independente de verificação da saúde do banco.
- Tratamento de indisponibilidade do PostgreSQL.
- Recuperação da conexão após restabelecimento do banco.
- Validação de migrations em banco de dados isolado.
- Auditoria e correção de vulnerabilidade transitiva.
- Validação centralizada das variáveis do backend com Zod.
- Configuração independente do ambiente do frontend.
- Comunicação HTTP entre Next.js e Fastify.
- Monitoramento de disponibilidade da API e do banco.
- Tratamento de falhas e recuperação dos serviços.
- Assinatura visual global ForgeSignature.
- Auditoria e correção de dependências transitivas.

As subfases 00.01 a 00.08 foram tecnicamente
validadas e integradas à branch main.

A subfase 00.07 — Prisma ORM foi concluída
em 19/12/2026.

A subfase 00.08 — Variáveis de ambiente foi concluída,
integrada e validada em 22/12/2026.

A assinatura visual global ForgeSignature também
está integrada à branch main.

Próxima subfase: 00.09 — Lint, formatação e testes.

O banco de dados principal permanece sem tabelas
de negócio. A modelagem definitiva será implementada
conforme as fases previstas pelo roadmap.

As funcionalidades de negócio ainda não foram implementadas.

## Estrutura do repositório

```text
LifeForge/
├── .vscode/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma
│   ├── scripts/
│   │   └── check-database.ts
│   ├── src/
│   │   ├── lib/
│   │   │   └── prisma.ts
│   │   ├── routes/
│   │   │   └── health.routes.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   ├── prisma7.config.ts
│   ├── README.md
│   └── tsconfig.json
├── docs/
├── infrastructure/
|    ├── .env
|    ├── .env.example
|    ├── compose.yaml
|    └── README.md
├── src/app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── .gitattributes
├── .gitignore
├── AGENTS.md
├── package.json
├── pnpm-lock.yaml
├── pnpm-workspace.yaml
├── postcss.config.mjs
├── README.md
└── tsconfig.json
```

Estrutura principal, sem arquivos gerados. O frontend ocupa a raiz do workspace; o backend possui manifesto independente. A infraestrutura será expandida conforme o roadmap.

## Documentação técnica

| Documento | Descrição |
|---|---|
| [Visão do projeto](docs/00_PROJECT_OVERVIEW.md) | Escopo, princípios e Código da Forja |
| [Design System](docs/01_DESIGN_SYSTEM.md) | Identidade visual e acessibilidade |
| [Arquitetura](docs/02_ARCHITECTURE.md) | Estrutura e decisões técnicas |
| [Setup](docs/03_SETUP.md) | Ambiente e infraestrutura |
| [Modelagem de dados](docs/04_DATA_MODEL.md) | Entidades e relacionamentos |
| [Regras de negócio](docs/05_BUSINESS_RULES.md) | Comportamento da plataforma |
| [Segurança e integrações](docs/06_SECURITY_AND_INTEGRATIONS.md) | Privacidade, moderação e automações |
| [Roadmap](docs/07_ROADMAP.md) | Planejamento e evolução |
| [Estado de desenvolvimento](docs/08_DEV_STATE.md) | Progresso e decisões registradas |

## Executando localmente

### Pré-requisitos

- Git.
- Node.js >=24.15.0 e inferior a 25.
- pnpm 10.33.4.

### Instalação

```bash
git clone https://github.com/raiellgod/LifeForge.git
cd LifeForge
pnpm install --frozen-lockfile
```

Antes de iniciar o backend, configure suas variáveis
de ambiente:

```bash
cp -n backend/.env.example backend/.env
```

Configure a variável `DATABASE_URL` utilizando as
credenciais locais do PostgreSQL.

Inicie a infraestrutura Docker conforme as
instruções deste documento.

Valide a conexão com o banco:

```bash
pnpm --filter lifeforge-api db:check
```

Configure também as variáveis do frontend:

```bash
cp -n .env.example .env.local
```

A variável API_URL define o endereço interno da API.

```env
API_URL=http://127.0.0.1:3333
```

O frontend não utiliza credenciais do PostgreSQL.
A comunicação com a API ocorre pelo servidor Next.js.

O Prisma Client será gerado automaticamente pelos
scripts de desenvolvimento, verificação de tipos
e compilação do backend.

### Desenvolvimento

Frontend, em um terminal na raiz:

```bash
pnpm dev
```

Backend, em outro terminal na raiz:

```bash
pnpm --filter lifeforge-api dev
```

| Serviço | Endereço |
| --- | --- |
| Frontend | http://localhost:3000 |
| Backend | http://127.0.0.1:3333 |
| Database healthcheck | http://127.0.0.1:3333/health/database |
| PostgreSQL | 127.0.0.1:5434 |

```bash
curl http://127.0.0.1:3333/health
```

Resposta esperada:

```json
{
  "status": "ok",
  "service": "lifeforge-api"
}
```

### Validação e compilação

```bash
pnpm typecheck
pnpm build
pnpm --filter lifeforge-api typecheck
pnpm --filter lifeforge-api build
pnpm audit
```

### Execução compilada

Em terminais independentes, após os builds:

```bash
pnpm start
```

```bash
pnpm --filter lifeforge-api start
```

Consulte [Setup e infraestrutura](docs/03_SETUP.md) e [Backend](backend/README.md) para detalhes técnicos.

## Responsabilidade

O LifeForge é uma ferramenta de apoio à organização,
ao acompanhamento e à evolução pessoal.

Não substitui avaliações, diagnósticos, prescrições
ou acompanhamento de profissionais qualificados.

Nenhum resultado físico, clínico ou psicológico
é prometido pela plataforma.

## Licença

A licença do código-fonte encontra-se em definição.

## Desenvolvedor

Projeto pessoal e de portfólio desenvolvido por
[Raiel Godinho](https://github.com/raiellgod).

---

**LifeForge — Forje sua evolução.**

Sua saúde vem antes de qualquer conquista.
