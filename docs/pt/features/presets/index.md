---
description: Um preset de inscrição é um conjunto pronto de configurações de preenchimento e lista de espera que você aplica em poucos cliques.
---

# Presets de Inscrição

Um preset é um conjunto pronto de padrões do servidor para o preenchimento das inscrições. Em vez de mudar várias configurações à mão, você responde a três perguntas e o GuildYapper sugere um preset. Você vê o que muda antes de salvar.

<div class="quick-links">
  <a href="https://guildyapper.com/management/settings?tab=waitlist#signup-fill">Configurar as inscrições</a>
  <a href="/pt/features/draft">Inscrições com Draft</a>
  <a href="/pt/features/signup-profiles">Perfis de Inscrição</a>
</div>

## Onde Encontrar

Clique em **Set up signups** em um destes dois lugares:

- **Management → Settings → Waitlist & Automation**, no cabeçalho de **How signups fill (default)**.
- **Management → Profiles**, no cabeçalho da página.

Os dois abrem a mesma janela. Você precisa ser oficial.

## As Três Perguntas

1. **Como as vagas devem ser preenchidas?** Por quem clica primeiro, por prioridade em um horário definido, ou os oficiais decidem.
2. **Vocês têm membros do núcleo que sempre devem entrar?** Se sim, você informa a prioridade que um membro precisa ter para contar como núcleo (sugestão: 5).
3. **Quão competitiva é a sua guilda?** Casual, equilibrada ou tryhard.

| Suas respostas | Preset |
|---|---|
| Quem clica primeiro | [Casual](/pt/features/presets/casual) |
| Os oficiais decidem | [Officers pick](/pt/features/presets/officer-picks) |
| Por prioridade, com núcleo, tryhard | [Reserved spots](/pt/features/presets/reserved-spots) (também pergunta quantas vagas reservar) |
| Por prioridade, com núcleo, casual ou equilibrada | [Core + rotation](/pt/features/presets/core-rotation) |
| Por prioridade, sem núcleo, tryhard | [Small tryhard](/pt/features/presets/small-tryhard) |
| Por prioridade, sem núcleo, casual ou equilibrada | [Full draft](/pt/features/presets/full-draft) |

Você pode ignorar a sugestão e escolher qualquer um dos seis.

## O que um Preset Muda

Um preset muda apenas o **padrão do servidor** para o preenchimento das inscrições e as configurações da lista de espera ao lado dele:

- modo de preenchimento (por ordem de chegada ou draft), quando o draft roda, horário do draft
- Instant confirm (prioridade, qual prioridade é comparada, quando para)
- Show rank
- modo da lista de espera e modo justo

Um preset **nunca** muda:

- as configurações próprias de um perfil de inscrição (um perfil com preenchimento próprio o mantém)
- limites, grupos e cargos de função
- prioridades dos membros

As inscrições que já estão abertas continuam sendo preenchidas como começaram. As novas usam as novas configurações.

## Depois de Aplicar

A janela lista o que mudou. Se algo não pôde ser aplicado exatamente, ela avisa. Por exemplo, **Preview first** precisa do Premium e, sem ele, passa para **Automatic**. A janela também mostra dicas de próximos passos para o preset, como definir as prioridades dos membros. As dicas são só sugestões, nada é criado para você.

A mudança é registrada no canal de log do bot como "Signup preset applied".

## Os Seis Presets

| Preset | Preenchimento | Bom para |
|---|---|---|
| [Casual](/pt/features/presets/casual) | Ordem de chegada | Guildas tranquilas que raramente têm mais Can do que vagas |
| [Core + rotation](/pt/features/presets/core-rotation) | Draft | Um núcleo estável e membros que se revezam |
| [Small tryhard](/pt/features/presets/small-tryhard) | Draft, prévia | Rosters pequenos e competitivos |
| [Full draft](/pt/features/presets/full-draft) | Draft | Todos tratados por prioridade |
| [Officers pick](/pt/features/presets/officer-picks) | Draft, manual | Os oficiais montam o roster |
| [Reserved spots](/pt/features/presets/reserved-spots) | Draft | Um número fixo de vagas para o núcleo |

::: tip Na dúvida?
Se os oficiais travam vagas à mão para segurar quem clica cedo, comece com [Full draft](/pt/features/presets/full-draft) ou [Core + rotation](/pt/features/presets/core-rotation). Veja em [Inscrições com Draft](/pt/features/draft) como um draft funciona.
:::
