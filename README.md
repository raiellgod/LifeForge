# LifeForge

### Forje sua evolução.

![Version](https://img.shields.io/badge/Version-1.0_Core-FF6B35?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Em_desenvolvimento-FFC857?style=for-the-badge)
![TypeScript](https://img.shields.io/badge/TypeScript-Stack_planejada-3178C6?style=for-the-badge&logo=typescript&logoColor=white)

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

## Stack tecnológica planejada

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

- PostgreSQL.
- Prisma ORM.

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

As tecnologias serão instaladas, configuradas e validadas
progressivamente durante o desenvolvimento.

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

## Estado atual

- Planejamento da versão 1.0 aprovado.
- Desenvolvimento iniciado em 02/12/2026.
- Fase atual: 00 — Fundação.
- Última subfase validada tecnicamente: 00.04 — Fundação do frontend.
- Próxima subfase: 00.05 — Backend Fastify.
- Repositório local inicializado.
- Repositório remoto conectado e sincronizado.
- Documentação oficial versionada.

O LifeForge encontra-se em desenvolvimento.

Nenhuma funcionalidade da aplicação está disponível
para utilização neste momento.

## Instalação e execução

As instruções de instalação e execução serão
disponibilizadas conforme a conclusão das etapas
de configuração do ambiente.

Consulte o [Setup e Infraestrutura](docs/03_SETUP.md).

### Estrutura inicial

| Diretório | Responsabilidade |
|---|---|
| `backend/` | API e regras de negócio |
| `infrastructure/` | Configurações de infraestrutura |
| `docs/` | Documentação técnica |
| `package.json` | Manifesto do frontend e raiz do workspace |
| `backend/package.json` | Manifesto do backend |
| `pnpm-workspace.yaml` | Configuração do workspace |
| `pnpm-lock.yaml` | Registro das dependências resolvidas |
| `src/app/` | Páginas, layouts e rotas do Next.js |
| `src/app/globals.css` | Estilos globais e integração Tailwind CSS |
| `tsconfig.json` | Configuração TypeScript do frontend |
| `postcss.config.mjs` | Configuração do processamento CSS |
| `AGENTS.md` | Orientações para agentes de desenvolvimento |

O frontend será inicializado na raiz do monorepo
durante a configuração do Next.js.

A estrutura será expandida progressivamente
conforme o roadmap oficial.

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

- Node.js >=24.15.0 e inferior a 25.
- pnpm 10.33.4.
- Git.

### Instalação

```bash
git clone https://github.com/raiellgod/LifeForge.git
cd LifeForge
pnpm install --frozen-lockfile
```

### Desenvolvimento

```bash
pnpm dev
```

Acesse http://localhost:3000.

### Validação

```bash
pnpm typecheck
pnpm build
```

### Execução do build de produção

```bash
pnpm start
```

O frontend encontra-se em desenvolvimento inicial.

A página disponível é uma interface temporária
de validação da infraestrutura frontend.

As funcionalidades de negócio ainda não estão disponíveis.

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
