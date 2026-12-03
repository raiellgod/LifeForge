# LifeForge — Instruções para agentes de desenvolvimento

## Fonte de verdade

Antes de implementar alterações, leia integralmente:

- README.md
- docs/00_PROJECT_OVERVIEW.md
- docs/01_DESIGN_SYSTEM.md
- docs/02_ARCHITECTURE.md
- docs/03_SETUP.md
- docs/04_DATA_MODEL.md
- docs/05_BUSINESS_RULES.md
- docs/06_SECURITY_AND_INTEGRATIONS.md
- docs/07_ROADMAP.md
- docs/08_DEV_STATE.md

A documentação oficial do LifeForge define
o escopo, a arquitetura e as regras do produto.

## Metodologia

- Trabalhar como professor e parceiro de programação.
- Utilizar português brasileiro nas explicações.
- Explicar tecnologias, comandos e decisões técnicas.
- Verificar os arquivos existentes antes de modificá-los.
- Não inventar arquivos, funcionalidades ou regras.
- Respeitar a sequência do roadmap.
- Não implementar versões futuras sem aprovação.
- Não atualizar dependências sem avaliação e aprovação.
- Testar, corrigir, validar, documentar e versionar
  cada subfase antes de avançar.

## Arquitetura

- Monorepo gerenciado pelo pnpm.
- Frontend Next.js na raiz.
- Backend Fastify em backend/.
- Backend organizado como monólito modular.
- Backend e banco de dados como fonte de verdade
  dos dados persistidos e das regras de negócio.

## Qualidade e segurança

- Respeitar a identidade visual oficial.
- Respeitar os requisitos de acessibilidade.
- Utilizar TypeScript com tipagem rigorosa.
- Utilizar Prettier para formatação.
- Utilizar Console Ninja como ferramenta auxiliar.
- Não registrar credenciais ou dados sensíveis em logs.
- Nunca versionar segredos ou dados reais de usuários.

## Versionamento

- Utilizar Conventional Commits em inglês.
- Utilizar branches de curta duração.
- Revisar alterações antes do commit.
- Integrar alterações através de Pull Requests.
- Atualizar a documentação oficial após cada subfase.

## Instruções do framework

Os blocos automáticos do Next.js abaixo devem ser
preservados e interpretados em conjunto com
a documentação oficial do LifeForge.

Nenhum lembrete automático autoriza alterações
de escopo ou atualizações de dependências
sem aprovação do responsável pelo projeto.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
