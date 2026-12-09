# 03 — Setup e infraestrutura

## 1. Estado do ambiente

Ambiente inicial verificado em 02/12/2026.

Frontend concluído na subfase 00.04 e backend
concluído na subfase 00.05.

Infraestrutura Docker e PostgreSQL implementada e
validada em 09/12/2026 na subfase 00.06, atualmente
em encerramento documental e versionamento.

Próxima etapa: Prisma (00.07).

### 1.1. Ferramentas

| Ferramenta | Versão verificada |
| --- | --- |
| Git | 2.54.0.windows.1 |
| Node.js | 24.15.0 |
| pnpm | 10.33.4 |
| Docker CLI / Engine | 29.4.1 |
| Docker Compose | 5.1.3 |
| VS Code | 1.147.0 em 02/12; 1.149.0 em 08/12 |

Windows; Git Bash no terminal integrado do VS Code (PowerShell 5.1 também verificado inicialmente). Diretório local: `C:\Repo\LifeForge`. Repositório público: https://github.com/raiellgod/LifeForge. Remote `origin`, branch `main`, upstream `origin/main`. GitHub Desktop usado para criação e publicação inicial; commits e pushes pelo terminal. Licença pendente.

### 1.2. Versionamento e workspace

- `.gitattributes`: LF para texto; CRLF para `.bat` e `.cmd`.
- `.gitignore`: dependências, builds e segredos excluídos; `.env.example` permitido.
- `.vscode/settings.json`: UTF-8, LF, newline final e remoção de espaços finais.
- Node.js >=24.15.0 e inferior a 25; pnpm 10.33.4 fixado em `packageManager`.
- Pacotes `lifeforge-web` (raiz) e `lifeforge-api` (`backend/`), versão 0.1.0, privados no npm.
- `engineStrict` habilitado; lockfile compartilhado, versionado e atualizado pelo pnpm.
- Não atualizar versões major automaticamente nem instalar ferramentas globais desnecessárias.

### 1.3. Dependências verificadas

| Dependência | Frontend | Backend |
| --- | --- | --- |
| Next.js | 16.5.0 | — |
| React / React DOM | 19.3.1 | — |
| TypeScript | 7.0.2 | 7.0.2 |
| Tailwind CSS / @tailwindcss/postcss | 4.3.5 | — |
| PostCSS | 8.5.34 | — |
| @types/node | 24.19.4 | 24.19.4 |
| @types/react | 19.3.3 | — |
| @types/react-dom | 19.3.0 | — |
| Fastify | — | 5.12.8 |
| tsx | — | 4.23.15 |

Versões efetivamente observadas na instalação; consulte os manifestos e lockfile para intervalos declarados. Não presumir que versões resolvidas sejam sempre fixadas exatamente.

O esbuild 0.28.2, transitivo de tsx, teve seu postinstall autorizado individualmente após inspeção de repositório, script e auditoria, via `pnpm approve-builds`:

```yaml
allowBuilds:
  esbuild: true
```

Não autorizar automaticamente outras dependências.

### 1.4. Ferramentas auxiliares

| Extensão | Estado |
| --- | --- |
| esbenp.prettier-vscode | Instalada; formatação ao salvar |
| wallabyjs.console-ninja | Instalada; frontend e backend validados |

`prettier.requireConfig` temporariamente desabilitado. Prettier como dependência, configuração oficial, lint e testes permanecem previstos na 00.09. Console Ninja é auxiliar, não requisito de produção; nunca registrar credenciais ou informações sensíveis.

### 1.5. Arquivos gerados

Não versionar `.next/`, `node_modules/`, `next-env.d.ts`, `tsconfig.tsbuildinfo` ou `backend/dist/` (JavaScript e source maps). `AGENTS.md` é versionado como orientação auxiliar, preservando os blocos do Next.js.

### 1.6. Infraestrutura local — 00.06

A infraestrutura do LifeForge foi implementada com
Docker Compose e PostgreSQL 18.

#### Arquivos

- `infrastructure/compose.yaml`
- `infrastructure/.env.example`
- `infrastructure/.env` — exclusivamente local.
- `infrastructure/README.md`

#### Variáveis homologadas para a infraestrutura

| Variável | Valor ou finalidade |
| --- | --- |
| POSTGRES_DB | lifeforge |
| POSTGRES_USER | lifeforge |
| POSTGRES_PASSWORD | Senha local obrigatória |
| POSTGRES_PORT | 5434 |

#### Preparação do ambiente

O Docker Desktop deve estar em execução.

```bash
docker info --format '{{.ServerVersion}}'
```

Copiar o modelo de configuração:

```bash
cp -n infrastructure/.env.example infrastructure/.env
```

Preencher a senha local no arquivo `.env`.

Validar a configuração:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml config --quiet
```

Iniciar o PostgreSQL:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml up -d --wait
```

Verificar o estado:

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml ps
```

Validar a execução de consultas:

```bash
docker exec -it lifeforge-postgres psql -U lifeforge -d lifeforge -c "SELECT 1;"
```

#### Validações realizadas

- Docker Engine e Docker Compose operacionais.
- Configuração do Compose válida.
- Download da imagem PostgreSQL 18.
- Inicialização do container.
- Healthcheck aprovado.
- Identificação da versão PostgreSQL 18.7.
- Banco e usuário conferidos.
- Criação de tabela de teste.
- Inserção e leitura de registro.
- Remoção e recriação do container.
- Recuperação do registro persistido.
- Remoção da tabela de teste.
- Conexão TCP pela porta 5434.
- Consulta autenticada por cliente PostgreSQL externo.
- Exclusão do container temporário de validação.
- Preservação dos volumes dos demais projetos.
- Proteção do arquivo `.env` pelo `.gitignore`.

#### Observações

A porta 5434 foi escolhida para evitar conflitos com
outros projetos existentes no ambiente local.

O cliente `psql` não está disponível diretamente no
PATH do ambiente Windows. As consultas administrativas
podem ser executadas pelo container PostgreSQL.

A instalação de um cliente PostgreSQL nativo não é
obrigatória para esta subfase.

A configuração geral das variáveis de ambiente da
aplicação será consolidada na subfase 00.08.

## 2. Instalação e execução

Na raiz do repositório, para executar o backend:

```bash
pnpm install --frozen-lockfile
```

| Ação | Frontend | Backend |
| --- | --- | --- |
| Desenvolvimento | `pnpm dev` | `pnpm --filter lifeforge-api dev` |
| Tipagem | `pnpm typecheck` | `pnpm --filter lifeforge-api typecheck` |
| Build | `pnpm build` | `pnpm --filter lifeforge-api build` |
| Execução compilada | `pnpm start` | `pnpm --filter lifeforge-api start` |

Frontend: http://localhost:3000. Backend: http://127.0.0.1:3333. Execute em terminais independentes. Backend dev usa `tsx watch src/server.ts`, typecheck usa `tsc --noEmit`, build usa `tsc`, start usa `node dist/server.js`.

```bash
curl http://127.0.0.1:3333/health
pnpm audit
```

Console Ninja no backend (opcional):

```bash
console-ninja pnpm --filter lifeforge-api exec tsx src/server.ts
```

## 3. Validação e bootstrap restante

- 00.03: workspace e filtros dos dois pacotes.
- 00.04: frontend, renderização e build.
- 00.05: backend, respostas HTTP, compilação,
  encerramento, frozen lockfile, auditoria e
  execução simultânea.
- 00.06: Docker Compose, PostgreSQL, healthcheck,
  isolamento, conectividade, autenticação e
  persistência após recriação do container. Evidências e commits em [08_DEV_STATE.md](08_DEV_STATE.md).

Próximas etapas: Compose PostgreSQL, Prisma e migração inicial, variáveis de ambiente, comunicação frontend/backend/banco, lint/formatação/testes e CI. Não executar migração destrutiva em produção. Docker instalado não implica banco configurado.

## 4. Serviços locais propostos

`lifeforge-postgres`, `lifeforge-redis` (opcional), `lifeforge-n8n` (opcional), `lifeforge-evolution` (opcional). Banco `lifeforge`; separar credenciais e bases dos serviços de automação conforme necessidade. Volumes persistentes, healthchecks, rede privada; não expor PostgreSQL/Redis publicamente. Redis não obrigatório no core.

## 5. Variáveis propostas (nomes a homologar)

`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_API_URL`, `CORS_ORIGINS`, `DATA_ENCRYPTION_KEY`, `STORAGE_ENDPOINT`, `STORAGE_BUCKET`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY`, `REDIS_URL`, `N8N_WEBHOOK_SECRET`, `EVOLUTION_API_URL`, `EVOLUTION_API_KEY`, credenciais de e-mail. Apenas valores fictícios em `.env.example`; nunca segredos em Git ou variáveis NEXT_PUBLIC. Chaves de criptografia separadas do banco, rotação e backup seguro.

## 6. Operação e custo

Meta aprovada: gratuito ou mínimo investimento. R$0 ideal, até R$30 aceitável e R$50 limite sugerido, não orçamento aprovado. Candidatos a verificar na época do deploy: Vercel/Netlify (web), Render/VPS (API), Neon/Supabase (Postgres), Cloudflare R2 (objetos), Upstash (Redis opcional), Resend (e-mail), Sentry (erros), GitHub Actions. Não há preços ou disponibilidade verificados. n8n/Evolution locais opcionais. Separar dev/staging/prod, backups automatizados e testes de restauração, monitorar custo/erros, compressão de imagens e paginação. Não sacrificar segurança por custo; adiar recursos se necessário.

## 7. Validação proposta

Frontend `pnpm lint`, `pnpm tsc --noEmit`; backend lint e `pnpm tsc --noEmit`; scripts de testes e build definidos na fase 00. Antes de commit revisar `git diff --stat` e `git status --short`; após stage revisar `git diff --stat --cached` e `git status --short`. Commits em inglês. Licenças de fontes/dependências e código próprio a revisar antes da release.
