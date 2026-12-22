# 01 — Design System

## 1. Identidade aprovada
Ember Forge: dark mode exclusivo, industrial minimalista, esportivo, jovem, geek/RPG. Sem verde na interface. Cantos discretamente arredondados, Lucide, gradientes e animações sutis. Gold para sucesso, laranja neon para alerta. Nunca depender exclusivamente de cor.

| Token | Hex | Uso |
|---|---|---|
| Obsidian | #101114 | Fundo |
| Forged Steel | #1C1E23 | Superfícies |
| Ember Orange | #FF6B35 | Primário |
| Molten Gold | #FFC857 | Sucesso |
| Ash White | #F4F4F5 | Texto |
| Cold Steel | #A1A1AA | Texto secundário |
| Warning (proposta) | #FF9100 | Alerta |
| Error (proposta) | #F87171 | Erro |
| Info (proposta) | #60A5FA | Informação |
| Record (proposta) | #C084FC | Recordes |

## 2. Cyber Forge
Oxanium 600/700/800 para logo, banners, níveis e conquistas; Chakra Petch 400/500/600/700 para títulos de UI, navegação, botões, estatísticas; Inter 400/500/600/700 para leitura, descrições, formulários, saúde e tabelas. Verificar licença SIL OFL e caracteres PT-BR na implementação; next/font é proposta. Não distribuir fontes sem licença correspondente.

## 3. Logo
Monograma LF rotacionado, L martelo, F bancada/bigorna. Referência geométrica aprovada (não é arquivo final de marca):
```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160" fill="none" stroke-width="12">
  <path d="M130 32 H30 V68" stroke="#F4F4F5"/>
  <path d="M25 86 H130 V136 M98 86 V136" stroke="#FF6B35"/>
</svg>
```
Primário sem moldura; monocromático branco; marca d'água cinza opacidade .25; variante conquista com hexágono dourado. Proporções finais, favicon e wordmark pendentes.

### 3.1. Assinatura visual do desenvolvedor

O LifeForge possui uma assinatura visual discreta,
representada por uma rosa e um tridente estilizados.

A assinatura representa uma homenagem pessoal
do idealizador do projeto.

Diretrizes:

- Presença global nas páginas da aplicação.
- Integração por meio do RootLayout.
- Opacidade reduzida.
- Dimensões discretas.
- Sem interação ou animação.
- Sem interferência na navegação.
- Elemento exclusivamente decorativo.
- Compatibilidade com dispositivos móveis.
- Independente da identidade visual principal.

A assinatura deverá ser preservada nas futuras
reformulações do Design System e nas novas
áreas da aplicação.

## 4. UX e acessibilidade
Mobile First, desktop igualmente completo. Personalização de dashboard e navegação; nenhuma função essencial exclusiva do desktop. Uso com uma mão, poucos toques, teclado numérico, salvamento automático, retomada, erro de rede explícito. Não depender de hover, arrastar ou rolagem horizontal. Alvos de toque preferencialmente 48px. Testar 320/360/390/430/768/1024/1440/1920px (proposta).
Acessibilidade gratuita: fonte alternativa/sistema, tamanho, espaçamento de letras/linhas/parágrafos, alto contraste escuro, zoom/reflow, densidade e layout simplificados, redução de movimento, teclado, leitores NVDA/TalkBack/VoiceOver, controle por voz, alternativas a arrastar, legendas/transcrições/alt text, linguagem clara e ausência de limites de tempo desnecessários. Meta proposta WCAG 2.2 AA; axe-core, Lighthouse, eslint jsx-a11y, Playwright e testes manuais. Não declarar conformidade apenas por automação.

## 5. Componentes
Botões, inputs, selects, diálogos, cards, tabs, navegação, tabelas responsivas, estados vazios, skeletons, erros, feedback de salvamento, confirmação de ações destrutivas, badges com texto/ícone, calendário, editor de ficha, registro por série, histórico, cards de atributos, inventário e sequências. Raridades: comum cinza, incomum azul, rara roxo, épica laranja, lendária dourado. Cosméticos estáticos na 1.0; sem 3D.

## 6. Ecos da Forja
`ForgeEchoes`: área obrigatória com princípios rotativos, pequena, desktop lateral/mobile compacta, sem XP, sem interferência na tarefa. Rotação de 15s proposta, pausa e navegação manual, respeitar redução de movimento. Catálogo estático inicial; gestão futura. Não substitui avisos fixos, que não podem ser ocultados.

## 7. Mapa de telas proposto
Públicas: `/`, `/login`, `/register`, `/forgot-password`, `/reset-password`, `/verify-email`, `/terms`, `/privacy`, `/forge-code`, `/community-guidelines`, `/accessibility`.
Privadas: `/app` dashboard; `/app/activities` planos, importação, edição, execução, prática livre, finalização e histórico; `/app/calendar` mês/semana/dia; `/app/library` exercícios, planos, favoritos e criações; `/app/progress` registros esportivos e memória; `/app/care` autocuidado; `/app/character` RPG; `/app/knowledge` educação opcional; `/app/settings` conta, perfil, módulos, RPG, acessibilidade, notificações, integrações, segurança, privacidade, exportação/exclusão. `/admin` usuários, biblioteca oficial, moderação, recursos, auditoria, gamificação, Ecos e integrações, sem acesso irrestrito à saúde.
Mobile: proposta de cinco posições (Início e Mais fixos, três personalizáveis). Desktop ordem personalizável; preferências independentes por dispositivo a validar. Figma ainda não criado. PWA 1.0 proposta, offline completo pendente; app nativo 2.0.
