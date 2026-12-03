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

### 2.1. Implementação inicial do monorepo

Estrutura inicial criada na subfase 00.02:

- `backend/`: diretório reservado à aplicação Fastify.
- `infrastructure/`: diretório de configuração da infraestrutura.
- `docs/`: documentação oficial do projeto.

Os diretórios backend e infrastructure possuem
README.md próprios para documentar suas responsabilidades.

Todos os diretórios pertencem ao mesmo repositório Git.

O frontend foi inicializado na raiz do projeto na 00.04,
utilizando Next.js App Router, React, TypeScript e Tailwind CSS.

O pnpm workspace foi configurado e validado na 00.03,
com dois pacotes independentes e um lockfile compartilhado.

A criação de diretórios e configurações adicionais
ocorrerá conforme a necessidade de cada subfase.

Os manifestos dos pacotes estão configurados.

O frontend possui uma aplicação inicial executável.

O backend ainda não possui servidor configurado.

### 2.2. Organização do pnpm workspace

| Pacote | Diretório | Responsabilidade |
|---|---|---|
| lifeforge-web | Raiz | Frontend e configurações compartilhadas |
| lifeforge-api | backend/ | Backend e regras de negócio |

Ambos os pacotes possuem versão inicial 0.1.0
e publicação em registros de pacotes desabilitada.

O workspace utiliza:

- pnpm-workspace.yaml na raiz.
- pnpm-lock.yaml compartilhado.
- Validação rigorosa dos requisitos de versões.
- Manifestos independentes.
- Execução direcionada por filtros do pnpm.

Os diretórios docs e infrastructure não são
pacotes Node.js.

As dependências serão adicionadas aos respectivos
pacotes conforme suas responsabilidades.

### 2.3. Fundação do frontend

Frontend inicializado na subfase 00.04.

Estrutura implementada:

```text
src/
└── app/
    ├── globals.css
    ├── layout.tsx
    └── page.tsx
```

#### Decisões técnicas

- Next.js App Router.
- React com Server Components por padrão.
- TypeScript em modo strict.
- Tailwind CSS 4 integrado ao PostCSS.
- Alias @/ direcionado ao diretório src/.
- Configuração TypeScript independente do backend.
- Turbopack como ferramenta de desenvolvimento.
- Dependências diretas com versões exatas.

#### Estado atual

A rota principal apresenta uma página temporária
de validação da infraestrutura frontend.

O layout raiz define o idioma pt-BR.

A identidade visual utilizada é provisória.

O Design System definitivo será implementado
na fase correspondente do roadmap.

Nenhuma funcionalidade de negócio foi implementada.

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
