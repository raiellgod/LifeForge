# 03 — Setup e infraestrutura

## 1. Estado

Ambiente de desenvolvimento verificado em 02/12/2026.
Repositório Git local inicializado através do GitHub Desktop.

A subfase 00.01 teve sua configuração técnica validada
em 02/12/2026.

O repositório local está conectado e sincronizado
com o GitHub.

A estrutura inicial do monorepo foi criada
e validada tecnicamente na subfase 00.02.

O pnpm workspace foi configurado e validado na 00.03.

A fundação do frontend foi implementada na 00.04.

Próxima subfase: 00.05 — Backend Fastify.

### 1.1. Ambiente local

- Sistema operacional: Windows.
- Terminal: PowerShell 5.1.
- Editor: Visual Studio Code.
- Diretório oficial: `C:\Repo\LifeForge`.
- Versionamento visual: GitHub Desktop.
- Branch principal: `main`.

O GitHub Desktop foi utilizado para inicializar
e publicar o repositório.

As operações de stage, commit, push e validação
serão realizadas preferencialmente pelo terminal
integrado do Visual Studio Code.

O GitHub Desktop permanece como ferramenta auxiliar
para visualização de alterações e histórico.

### 1.2. Versões verificadas

| Ferramenta | Versão |
|---|---|
| Git | 2.54.0.windows.1 |
| Node.js | 24.15.0 |
| pnpm | 10.33.4 |
| Docker CLI | 29.4.1 |
| Docker Engine | 29.4.1 |
| Docker Compose | 5.1.3 |
| Visual Studio Code | 1.147.0 |

As versões acima representam o ambiente instalado e verificado.
A compatibilidade e fixação das versões do projeto serão
homologadas nas respectivas subfases.

### 1.3. Versionamento inicial

- Identidade Git configurada.
- Branch padrão global configurada como `main`.
- Repositório local criado pelo GitHub Desktop.
- `.gitattributes` criado automaticamente e ajustado para LF.
- Scripts Windows `.bat` e `.cmd` configurados com CRLF.
- Repositório com visibilidade pública aprovada.
- `.gitignore` inicial criado manualmente e testado.
- Documentação oficial rastreada pelo Git.

Nenhuma dependência da aplicação foi instalada até esta etapa.

### 1.4. Repositório remoto

- URL: https://github.com/raiellgod/LifeForge
- Remote: `origin`.
- Branch local: `main`.
- Branch remota: `origin/main`.
- Upstream configurado.
- Sincronização inicial validada em 02/12/2026.
- Visibilidade definida pelo proprietário: pública.
- Licença do código: pendente de homologação.

A publicação inicial foi realizada através
da opção Publish repository do GitHub Desktop.

Os próximos commits poderão ser enviados
diretamente através do comando `git push`.

### 1.5. Estrutura inicial do monorepo

Diretórios criados:

- `backend/`
- `infrastructure/`

Cada diretório possui README.md documentando
suas responsabilidades.

Os diretórios pertencem ao repositório Git principal.

A configuração compartilhada do VS Code está localizada em
`.vscode/settings.json`, definindo UTF-8, LF, quebra de linha
final e remoção de espaços finais durante o salvamento.

Nenhuma dependência da aplicação foi instalada.

### 1.6. Ferramentas auxiliares de desenvolvimento

| Ferramenta | Extensão VS Code | Estado |
|---|---|---|
| Prettier | esbenp.prettier-vscode | Instalada |
| Console Ninja | wallabyjs.console-ninja | Instalada |

Prettier será utilizado para padronizar a formatação
dos arquivos compatíveis em todo o monorepo.

Console Ninja será utilizado como ferramenta auxiliar
de depuração em ambiente de desenvolvimento.

A presença das extensões foi verificada em 02/12/2026.

A configuração definitiva e os testes de integração
ocorrerão nas subfases correspondentes.

### 1.7. Configuração do pnpm workspace

Configuração inicial validada em 02/12/2026.

#### Versões definidas

| Ferramenta | Requisito |
|---|---|
| Node.js | >=24.15.0 <25 |
| pnpm | 10.33.4 |
| Versão inicial dos pacotes | 0.1.0 |

Versões declaradas nos manifestos do projeto.

A versão do pnpm é centralizada no packageManager
do package.json da raiz.

#### Pacotes

- lifeforge-web: raiz do repositório.
- lifeforge-api: diretório backend/.

#### Configurações

- Lockfile compartilhado.
- engineStrict habilitado.
- Pacotes privados para impedir publicação acidental no npm.
- Repositório GitHub permanece público.

#### Comandos de validação

```bash
node --version
pnpm --version

pnpm install --lockfile-only
pnpm list -r --depth -1

pnpm --filter lifeforge-web exec node -p "process.cwd()"
pnpm --filter lifeforge-api exec node -p "process.cwd()"

pnpm install --frozen-lockfile --lockfile-only
```

Todos os comandos apresentaram os resultados esperados.

Nenhuma dependência da aplicação foi adicionada.

O pnpm-lock.yaml deve ser versionado e atualizado
pelo gerenciador de pacotes, não manualmente.

### 1.8. Fundação do frontend

Frontend configurado na subfase 00.04.

#### Dependências instaladas

| Dependência | Versão |
|---|---|
| Next.js | 16.5.0 |
| React | 19.3.1 |
| React DOM | 19.3.1 |
| TypeScript | 7.0.2 |
| Tailwind CSS | 4.3.5 |
| @tailwindcss/postcss | 4.3.5 |
| PostCSS | 8.5.34 |
| @types/node | 24.19.4 |
| @types/react | 19.3.3 |
| @types/react-dom | 19.3.0 |

#### Scripts disponíveis

| Comando | Finalidade |
|---|---|
| pnpm dev | Servidor de desenvolvimento |
| pnpm build | Build de produção |
| pnpm start | Execução do build |
| pnpm typecheck | Validação TypeScript |
| pnpm audit | Auditoria de dependências |

#### Configurações

- App Router em src/app/.
- TypeScript strict.
- Tailwind CSS 4 com PostCSS.
- Dependências diretas com versões exatas.
- Lockfile compartilhado.
- Prettier com formatação automática ao salvar.
- Console Ninja conectado ao Next.js.

#### Prettier

A extensão está configurada no workspace do VS Code.

A propriedade prettier.requireConfig permanece
temporariamente desabilitada.

A instalação e configuração definitiva do Prettier
como dependência ocorrerão na subfase 00.09.

#### Console Ninja

Integração com Next.js confirmada.

A conexão com o navegador e a execução de logs
foram verificadas.

O log temporário utilizado no teste foi removido.

#### Arquivos gerados

- .next/
- node_modules/
- next-env.d.ts
- tsconfig.tsbuildinfo

Os arquivos e diretórios gerados acima não devem
ser versionados.

AGENTS.md será versionado como documento auxiliar
de orientação para agentes de desenvolvimento.

## 2. Pré-requisitos
Git, GitHub, Node.js LTS compatível, pnpm, Docker com Compose, editor (VS Code sugerido). Verificar `git --version`, `node --version`, `pnpm --version`, `docker --version`, `docker compose version`. Definir versão Node/pnpm no projeto e lockfile. Não instalar dependências globais desnecessárias.

## 3. Sequência de bootstrap
Criar repositório; clonar; inicializar Next.js na raiz com TS/App Router/Tailwind/src; criar workspace incluindo backend; inicializar Fastify TS; configurar Compose PostgreSQL; Prisma e migração inicial; variáveis de ambiente; endpoint de saúde sem dados pessoais; validar comunicação frontend/backend/banco; lint/typecheck/testes/CI. Comandos exatos serão explicados e validados passo a passo. Não executar migração destrutiva em produção.

## 4. Serviços locais propostos
`lifeforge-postgres`, `lifeforge-redis` (opcional), `lifeforge-n8n` (opcional), `lifeforge-evolution` (opcional). Banco `lifeforge`; separar credenciais e bases dos serviços de automação conforme necessidade. Volumes persistentes, healthchecks, rede privada; não expor PostgreSQL/Redis publicamente. Redis não obrigatório no core.

## 5. Variáveis propostas (nomes a homologar)
`DATABASE_URL`, `BETTER_AUTH_SECRET`, `BETTER_AUTH_URL`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXT_PUBLIC_API_URL`, `CORS_ORIGINS`, `DATA_ENCRYPTION_KEY`, `STORAGE_ENDPOINT`, `STORAGE_BUCKET`, `STORAGE_ACCESS_KEY`, `STORAGE_SECRET_KEY`, `REDIS_URL`, `N8N_WEBHOOK_SECRET`, `EVOLUTION_API_URL`, `EVOLUTION_API_KEY`, credenciais de e-mail. Apenas valores fictícios em `.env.example`; nunca segredos em Git ou variáveis NEXT_PUBLIC. Chaves de criptografia separadas do banco, rotação e backup seguro.

## 6. Operação e custo
Meta aprovada: gratuito ou mínimo investimento. R$0 ideal, até R$30 aceitável e R$50 limite sugerido, não orçamento aprovado. Candidatos a verificar na época do deploy: Vercel/Netlify (web), Render/VPS (API), Neon/Supabase (Postgres), Cloudflare R2 (objetos), Upstash (Redis opcional), Resend (e-mail), Sentry (erros), GitHub Actions. Não há preços ou disponibilidade verificados. n8n/Evolution locais opcionais. Separar dev/staging/prod, backups automatizados e testes de restauração, monitorar custo/erros, compressão de imagens e paginação. Não sacrificar segurança por custo; adiar recursos se necessário.

## 7. Validação proposta
Frontend `pnpm lint`, `pnpm tsc --noEmit`; backend lint e `pnpm tsc --noEmit`; scripts de testes e build definidos na fase 00. Antes de commit revisar `git diff --stat` e `git status --short`; após stage revisar `git diff --stat --cached` e `git status --short`. Commits em inglês. Licenças de fontes/dependências e código próprio a revisar antes da release.
