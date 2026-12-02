# 04 — Modelagem conceitual

Não é schema Prisma implementado. Entidades aprovadas conceitualmente; campos, índices e cardinalidades devem ser homologados na fase correspondente. PascalCase Prisma, camelCase campos, snake_case PostgreSQL, UUID salvo compatibilidade Better Auth, instantes UTC e data civil/fuso do usuário, Decimal para medidas/cargas. Unidades métricas internas, migrações Git, seeds por domínio. Exclusão conforme finalidade e retenção, não soft delete indiscriminado.

## 1. Identity
- `User`, `Account`, `Session`, `Verification`: schema Better Auth, respeitar contratos oficiais.
- `UserProfile`: userId único, nome privado (evitar duplicação com auth), displayName, pronouns, username único a homologar, avatar, bio opcional, timestamps.
- `UserPreferences`, `AccessibilityPreferences`, `DashboardPreferences`, `NavigationPreferences`, `UserPrivacySettings`: 1:1 ou configuração versionada por usuário.
- `UserModule`: usuário/módulo único, ativo/visível; `OnboardingProgress`: progresso retomável.
- `UserConsent`: finalidade, versão, data, revogação; `UserAgeStatus`, `AgeVerification`, `GuardianConsent`: estado etário e consentimento mínimo necessário.
- `Role`, `Permission`, `RolePermission`, `UserRole`: relações N:N, autorização backend. USER/MODERATOR/ADMIN/OWNER propostos.

## 2. Library
- `Exercise`: autor, visibilidade, estado de moderação, categoria, dificuldade, movimento, descrição, idioma, revisão, imagem opcional (0..1).
- `ExerciseTranslation`, `ExerciseAlias`: N por exercício, idioma, texto; pesquisa normalizada.
- `ExerciseCategory`, `MuscleGroup`, `Equipment`: catálogos; `ExerciseMuscle`, `ExerciseEquipment`: relações N:N, principal/secundário para músculo.
- `ExerciseAttribute`: exercício + atributo físico único, principal/secundário; `ExerciseRevision`: versão de conteúdo.
- `ExerciseReview`, `ExerciseFavorite`: usuário + exercício únicos, nota 1–5, comentário opcional permitido, sem autoavaliação.
- `ActivityCategory`, `ActivityModality`: categoria 1:N modalidade, autor, descrição, visibilidade, revisão/moderação; `ActivityPracticeType`, `ModalityPracticeType`: tipos N:N; `ModalityAttribute`: classificação física homologada.

## 3. Planning
- `WorkoutProgram`: proprietário, modalidade, nome, descrição, modo SEQUENTIAL/CALENDAR/FREE, visibilidade, origem de cópia opcional.
- `Workout`: programa 1:N, ordem e nome (A/B/C etc.).
- `WorkoutExercise`: ficha 1:N, exerciseId, ordem, instrução, identidade estável da ocorrência; mesmo exercício pode repetir.
- `WorkoutSet`: ocorrência 1:N, ordem, tipo, repetições, carga, unidade, intervalo, parâmetros opcionais de cardio/estático.
- `ActiveProgram`: unique(userId, modalityId), ponteiro de sequência; `ProgramSchedule`: frequência/dias/horário.
- `ProgramReview`, `ProgramFavorite`: unique(userId, programId); `ProgramImport`: estado, formato, erros e confirmação.

## 4. Activity
- `ActivitySession`: usuário, modalidade, data local, timezone, instante, tipo de prática, duração, intensidade, descrição opcional, status.
- `WorkoutSession`: extensão 0..1 de ActivitySession, origem de ficha/plano e snapshot.
- `SessionExercise`: sessão 1:N, referência de ocorrência quando disponível, snapshot de nome/classificação/instruções, confirmação, intensidade opcional.
- `SessionSet`: exercício 1:N, ordem, carga/reps/duração/intervalo, proveniência por valor, confirmação.
- `SessionConfirmation`: modo integral/parcial/automático, decisão de avanço, data e correções; `ExerciseRecord`: projeção derivada do histórico real.
- Estados: PLANNED, IN_PROGRESS, COMPLETED, PARTIAL, SKIPPED, UNCONFIRMED, CANCELLED. Proveniência: MANUAL, CARRIED_FORWARD, PLANNED_DEFAULT, NOT_RECORDED. Indexar usuário/ocorrência/data e usuário/exercício/data. Não criar métricas esportivas específicas de gols etc. Limite duas sessões de musculação/dia incluindo parcial, transacional.

## 5. Calendar
`ScheduledActivity` (usuário, modalidade, data, horário/flexível, origem, status); `ScheduleRule` (recorrência); `ScheduleException` (alteração pontual); `PlannedRest`; `UserPause` (intervalo, modalidade ou geral); `CommitmentSettings` (Pacto opt-in, vigência). Preservar snapshots de compromissos para cálculo histórico. Sem exigir motivo médico.

## 6. Care
`Medication` (nome, tipo CONTINUOUS/TEMPORARY/AS_NEEDED, dose/instruções/início/fim opcionais); `MedicationSchedule` (frequência/horário); `MedicationIntake` (ocorrência, estado, confirmação); `MedicationStockMovement` (quantidade, unidade, ajuste); `BloodPressureRecord` (data, sistólica/diastólica, contexto opcional); `BodyMeasurement` (tipo, valor, unidade, data); `PelvicFloorProgram`, `PelvicFloorSession`. Campos clínicos exatos pendentes. Criptografia, acesso restrito, sem DTO público. Não expor metadados reveladores em logs. `SensitiveDataAccessLog` proposto com acesso mínimo.

## 7. Gamification
`Character` (usuário, projeções privada/esportiva separadas); `ExperienceTransaction` (origem, escopo, valor, data, chave idempotente, reversão); `LevelDefinition` (nível/limiar); `PrestigeDefinition`; `Attribute` (FOR/RES/MOB/DIS/DES/CST); `CharacterAttribute` (usuário/atributo/escopo); `AttributeTransaction` (data, origem, delta, idempotência); `Achievement`, `UserAchievement` (unique usuário/conquista); `Mission`, `UserMission` (unique usuário/missão/período); `Title`, `UserTitle`; `CosmeticItem`; `RewardDefinition`, `RewardGrant`; `InventoryItem` (quantidade/usuário/item); `CharacterEquipment` (slot); `ProtectionUsage` (evento protegido, escudo, transação); `StreakDefinition`, `UserStreak`, `StreakHistory` (período, cumprido/protegido/pausado/interrompido). Projeções reconstruíveis, transações atômicas, sem duplicar recompensa. Separação de dados privados deve incluir títulos, cosméticos e sequências derivados de saúde.

## 8. Community
`ContentReport`, `ModerationCase`, `ModerationAction`, `DisciplinaryPenalty`, `ModerationAppeal`, `AuditLog`. Alvo, estado, evidência restrita, decisão, responsável, data, política aplicada, recurso e reversão. LIGHT/MODERATE/CRITICAL. Modelar alvos com integridade referencial, não aceitar IDs arbitrários sem validação.

## 9. Media
`MediaAsset` (owner, objectKey, MIME validado, tamanho, dimensões, finalidade, visibilidade, estado); `MediaModeration`; `MediaConsent`; `AvatarDefinition`. Finalidades avatar, exercício educativo, imagem privada, social futuro. Uma imagem ativa por exercício e um avatar fotográfico ativo por usuário. Quota transacional, exclusão de órfãos após retenção autorizada. Binários fora do banco.

## 10. Integrations
`NotificationPreference`, `Reminder`, `Notification`, `NotificationDelivery`, `IntegrationConnection`, `WebhookEvent`, `OutboxEvent`, `AutomationExecution`. Identificador externo único, tentativas, estado, próxima tentativa, timestamps, segredo fora do payload. Dados mínimos; nunca replicar prontuário.

## 11. Restrições e ordem
FKs, uniques, checks de faixa, autorização e concorrência; snapshot de históricos, arquivo em vez de exclusão quando referenciado, correção auditável. Um plano ativo por modalidade; uma avaliação por usuário/conteúdo; uma imagem por exercício; recompensas idempotentes; transações para XP/inventário; proteção de dados desde a primeira migração relevante. Ordem: identidade, biblioteca, planos, atividades, calendário, cuidados, RPG, mídia/comunidade, integrações. Sem tabelas de feed/chat/wearables/IA/exames/pagamentos antecipadas.
