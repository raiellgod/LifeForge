# LifeForge — Infrastructure

Diretório responsável pela infraestrutura local do LifeForge.

## 1. Tecnologias

| Tecnologia | Versão validada |
| --- | --- |
| Docker Engine | 29.4.1 |
| Docker Compose | 5.1.3 |
| PostgreSQL | 18.7 |

A imagem utilizada pelo Docker Compose é `postgres:18`.

## 2. Estrutura

```text
infrastructure/
├── .env
├── .env.example
├── compose.yaml
└── README.md
```

O arquivo `.env` é exclusivamente local e não deve ser
versionado.

## 3. Configuração do PostgreSQL

| Propriedade | Valor |
| --- | --- |
| Projeto Compose | lifeforge |
| Serviço | postgres |
| Container | lifeforge-postgres |
| Banco de dados | lifeforge |
| Usuário local | lifeforge |
| Host | 127.0.0.1 |
| Porta externa | 5434 |
| Porta interna | 5432 |
| Volume | lifeforge_postgres_data |
| Rede | lifeforge_default |

O PostgreSQL permanece acessível somente pelo endereço
local configurado no Docker Compose.

## 4. Configuração do ambiente

Na raiz do repositório, execute:

```bash
cp -n infrastructure/.env.example infrastructure/.env
```

Preencha a variável `POSTGRES_PASSWORD` no arquivo
`infrastructure/.env` com uma senha local segura.

Não utilize credenciais reais de produção.

## 5. Comandos disponíveis

Todos os comandos devem ser executados a partir da raiz
do repositório.

### Validar a configuração

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml config --quiet
```

### Baixar a imagem

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml pull
```

### Iniciar a infraestrutura

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml up -d --wait
```

### Consultar o estado

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml ps
```

### Consultar os logs

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml logs postgres
```

### Encerrar a infraestrutura

```bash
docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml down
```

O comando `down` preserva o volume de dados.

Não utilize `down -v` sem intenção explícita de excluir
os dados persistidos.

## 6. Acesso ao banco de dados

```bash
docker exec -it lifeforge-postgres psql -U lifeforge -d lifeforge
```

Para validar o funcionamento:

```sql
SELECT 1;
```

Para sair do cliente PostgreSQL:

```text
\q
```

## 7. Persistência

O volume nomeado `lifeforge_postgres_data` é montado em:

```text
/var/lib/postgresql
```

O diretório de dados identificado no PostgreSQL 18 é:

```text
/var/lib/postgresql/18/docker
```

A persistência foi validada mediante criação de uma
tabela de teste, inserção de dados, remoção e recriação
do container e recuperação do registro armazenado.

A tabela de teste foi removida após a validação.

## 8. Segurança

- Credenciais locais não versionadas.
- Arquivo `.env.example` sem senha real.
- PostgreSQL vinculado ao endereço de loopback.
- Volume exclusivo do LifeForge.
- Rede independente dos demais projetos.
- Healthcheck configurado com `pg_isready`.
- Nenhuma credencial deve ser publicada no GitHub.

## 9. Estado atual

Infraestrutura local implementada e tecnicamente
validada em 2026-12-09.

A integração com o backend, a configuração do ORM e
as migrations serão realizadas nas subfases previstas
no roadmap oficial.

## 10. Documentação relacionada

- [Arquitetura](../docs/02_ARCHITECTURE.md)
- [Setup](../docs/03_SETUP.md)
- [Segurança](../docs/06_SECURITY_AND_INTEGRATIONS.md)
- [Roadmap](../docs/07_ROADMAP.md)
- [Estado de desenvolvimento](../docs/08_DEV_STATE.md)
