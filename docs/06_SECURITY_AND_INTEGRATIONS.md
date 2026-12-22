# 06 — Segurança, comunidade e integrações

## 1. Privacidade e segurança
Somente apelido e avatar permitido públicos por padrão. Todo resto privado ou opt-in explícito; dados sensíveis nunca compartilháveis, nem derivados em ranking, títulos, cosméticos ou sequências públicas. Google login com escopos mínimos, sem publicar foto automaticamente. Autorização backend por proprietário/role/visibilidade, DTOs separados, HTTPS, hash via Better Auth, criptografia autenticada de campos sensíveis (AES-256-GCM proposta), chaves fora do banco, rotação, backups protegidos. Máscara visual não substitui criptografia. Admin/moderador sem acesso indiscriminado à saúde; MFA admin proposto obrigatório, usuário opcional; rate limit, sessões revogáveis, auditoria, exportação/exclusão, consentimento versionado, retenção por finalidade. Não registrar segredos, dados clínicos ou payloads sensíveis em logs. Testar isolamento, IDOR, concorrência, uploads, CSRF/CORS conforme arquitetura, restauração. LGPD e revisão jurídica/profissional antes de lançamento público; não alegar conformidade já obtida.

### 1.1. Proteções implementadas na fundação

- Separação das variáveis de ambiente por aplicação.
- Exclusão de credenciais reais do Git.
- Modelos de configuração sem segredos reais.
- Validação das variáveis do backend com Zod.
- Rejeição de configurações inválidas na inicialização.
- Comunicação frontend/backend pelo servidor Next.js.
- Ausência de credenciais PostgreSQL no frontend.
- Tratamento seguro de falhas de comunicação.
- Auditoria de dependências diretas e transitivas.

Na subfase 00.08 foi corrigida uma vulnerabilidade
transitiva relacionada ao pacote mysql2, por meio
de override no workspace.

A auditoria posterior não identificou
vulnerabilidades conhecidas.

Essas medidas não substituem a implementação
futura de autenticação, autorização, isolamento
de usuários e proteção de dados sensíveis.

## 2. Menores
Organização e conhecimento para todas as idades em princípio, social e publicação de fotos sociais 18+. Revisão LGPD/ECA/ECA Digital, verificação etária, consentimento/supervisão de responsável conforme exigência legal, antes de liberar recursos. Menor pode ter foto pessoal privada, avatar público iniciais/personagem ou imagem não identificável moderada. Adulto foto pública opt-in. Menor pode usar biblioteca, planos privados, propor texto de exercícios/modalidades, avaliar por estrelas; sem comentários públicos livres, chat, seguidores, ranking ou social. Imagens educativas de menores somente equipamentos/ilustrações/diagramas sem pessoas; não publicar corpo/rosto próprio ou alheio. Foto privada de equipamento possível; foto corporal privada não homologada. Adultos podem enviar demonstrações educativas moderadas, exibidas no exercício, não automaticamente no feed. Direitos de imagem, consentimento, remoção EXIF, armazenamento privado, URLs assinadas, recorte/desfoque; detecção de pessoa/rosto sem identificação biométrica. 1.0 regras e revisão humana, sem API paga de IA. Não tratar detecção como garantia.

## 3. Mídia
Uma imagem opcional por exercício (oficial/comunitário/privado), um avatar fotográfico ativo. Limites aprovados: original 5 MB, resolução armazenada até 1600x1600 preservando proporção, WebP preferencial, quota 100 MB por usuário, sem vídeo 1.0. Registros textuais sem limite comercial (controles técnicos antiabuso possíveis). Sem cobrança por quota. Validar bytes/MIME, dimensões e segurança do decoder, comprimir, remover EXIF, autorização de leitura; substituir imagem e remover órfãos quando sem referência/retenção necessária. Substituição comunitária reavaliada. Objetos fora do PostgreSQL.

## 4. Comunidade e moderação
Permitir fotos comuns de esporte/evolução, roupa esportiva, sem camisa, biquíni/sunga, mesmos critérios para todos os corpos e gêneros. Exposição corporal não equivale a sexualização. Remover nudez explícita/pornografia, sexualização de menores, imagens íntimas sem consentimento, violência gráfica, conteúdo discriminatório, assédio, humilhação, incentivo a transtornos alimentares, promessas enganosas. Proteger corpo, orientação sexual, etnia, cor, gênero, identidade/expressão; religião, nacionalidade, idade, deficiência, saúde e condição socioeconômica também contempladas na proposta de política. Contexto e revisão humana, não decisões irreversíveis apenas por IA. 1.0 moderação de biblioteca/perfil/imagens/avaliações; 2.1 feed/chat somente após moderação e controles de bloqueio, silenciar, denunciar, restringir comentários/DM, remover seguidores, perfil privado. Pré-publicação aprovar/reter/bloquear, fila, evidências restritas, recursos, auditoria, métricas e revisão de vieses.

| Gravidade | Exemplos | Resposta possível |
|---|---|---|
| Leve | Spam pontual, off-topic, mau uso | Orientação, aviso, remoção |
| Moderada | Reincidência leve, spam comercial, manipulação intencional de ranking | Perda XP, restrição, suspensão social temporária |
| Crítica | Discriminação, assédio, humilhação, racismo, LGBTfobia, perseguição, ameaças, violação de privacidade | Remoção imediata, perda XP/nível/prestígio, suspensão longa ou banimento social |

Agressão comprovada não rebaixada por contexto. Valores/durações pendentes. Evidência, revisão, recurso, reversão, sem humilhação pública. Banimento social preserva acesso ao organizador. Escudos não protegem infrações disciplinares.

## 5. Notificações
Silêncio por padrão. Floating web opcional desligado; no app apenas lembretes de medicamentos padrão ligado após configuração e permissão, desativável. Outros opt-in, WhatsApp por tipo. Avisos essenciais dentro do sistema, feedback transacional separado. Tela bloqueada discreta, quiet hours/snooze/dismiss propostos; adiar lembrete não altera prescrição. Sem reengajamento por ansiedade/comparação. Desativar módulo interrompe lembretes. Push web/central interna a homologar.

## 6. n8n e WhatsApp
Integração opcional via Evolution API/Baileys (WhatsApp comum, QR). Não oficial, risco de bloqueio/suspensão e mudanças; número separado recomendado, verificar termos antes de disponibilizar. Backend é fonte de verdade, workflows determinísticos, sem IA obrigatória. Autenticar webhooks, vincular conta com consentimento, deduplicar, validar remetente, comandos e estado, retry com backoff, não duplicar envio/XP, falhas sem penalidade. Minimizar dados e evitar conteúdo de saúde em mensagens salvo autorização específica; revogar integração. Não decidir medicamentos.

Workflows propostos:
- `LF_01_Academia`: pergunta diária se foi ontem; sim confirma e avança sequência uma vez; não registra falta e mantém ficha; envia próximo treino completo conforme API. Não confundir ausência de resposta com não.
- `LF_02_WhatsApp_Router`: roteia comandos/respostas, identifica contexto e usuário, confirma ambiguidades.
- `LF_03_Kegel`: lembrete horário fixo configurado, plano aprovado pelo usuário.
- `LF_04_Medicamentos`: lembretes configurados, sem dose inventada, confirmação privada.
- `LF_05_Historico`: consulta/registros autorizados pela API.
Outbox e histórico de entregas, integração desligada não afeta core. Horários/fuso configuráveis. Sem segredos nos exports n8n.

## 7. Assistente da Forja (proposta 1.0)
Sem API de IA, chaves ou custo de inferência. Templates determinísticos para criar plano, organizar semana, descrever exercício, converter plano existente para TXT/JSON estruturado. Usuário revisa/copia e abre ChatGPT/Gemini/Claude por conta própria, importa resultado e valida. Não enviar automaticamente nome, saúde, medicamentos, medidas, identidade ou dados privados. Respeitar idade/termos externos. Sem análise médica. IA integrada somente 3.0, sujeita a segurança, custo, revisão e consentimento.
