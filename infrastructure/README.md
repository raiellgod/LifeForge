# LifeForge — Infrastructure

Diretório responsável pelas configurações
de infraestrutura do LifeForge.

## Responsabilidades planejadas

- Configuração de serviços locais.
- Orquestração de containers com Docker Compose.
- Persistência de volumes.
- Configuração de redes e healthchecks.
- Suporte à separação de ambientes.

## Estado atual

Diretório inicial criado na subfase 00.02.

Nenhum container ou serviço do LifeForge foi criado.

A configuração inicial do Docker Compose e PostgreSQL
será realizada na subfase 00.06.

Serviços opcionais serão adicionados somente
nas fases correspondentes.

## Segurança

Credenciais reais, chaves privadas e arquivos
de ambiente sensíveis não devem ser versionados.

O repositório é público.

## Documentação

- [Arquitetura](../docs/02_ARCHITECTURE.md)
- [Setup e infraestrutura](../docs/03_SETUP.md)
- [Segurança e integrações](../docs/06_SECURITY_AND_INTEGRATIONS.md)
- [Roadmap](../docs/07_ROADMAP.md)
