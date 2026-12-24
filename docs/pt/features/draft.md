---
description: No draft, todos se inscrevem e o roster é preenchido por prioridade em um horário definido, em vez de por ordem de chegada.
---

# Inscrições com Draft

Um draft permite que todos se inscrevam e preenche o roster **por prioridade em um horário definido**, em vez de por quem clicou primeiro. Ele substitui o truque de reduzir as vagas de uma inscrição para segurar quem clica cedo e aumentá-las de novo antes da Node War.

<div class="quick-links">
  <a href="https://guildyapper.com/management/settings?tab=waitlist#signup-fill">Configurar um draft</a>
  <a href="/pt/features/presets/">Presets de Inscrição</a>
  <a href="/pt/features/signup-profiles">Perfis de Inscrição</a>
  <a href="/pt/events/waitlist-and-priority">Lista de Espera e Prioridade</a>
</div>

## Como Funciona

1. Os membros clicam em **Can**. Eles ficam como **Available** (disponível): inscritos, esperando o draft.
2. Ao clicar em Can, o bot informa a posição do membro, por exemplo "You're **#31 of 50** (likely in)" (você é o 31º de 50, provavelmente dentro). A guilda pode esconder isso.
3. No **horário do draft** (por padrão, 3 horas antes da Node War), o roster é preenchido de uma vez. Os membros ficam **Confirmed** (confirmados) ou na **lista de espera**, e o bot posta o resultado no canal da inscrição.
4. Depois do draft, tudo funciona como em qualquer inscrição: quando alguém desiste, o melhor membro da lista de espera entra.

O draft usa a ordem da sua lista de espera (prioridade, gearscore, horário da inscrição ou aleatória) e todos os seus [limites](/pt/events/waitlist-and-priority#limites): "at most", "prefer at most", "at least" e grupos com **Fill first**.

## Configurando

O jeito mais rápido é **Set up signups**: três perguntas sugerem um [preset de inscrição](/pt/features/presets/) que configura tudo isso para você. Ou configure à mão, como abaixo.

Defina uma vez como **padrão do servidor** e todos os perfis de inscrição o seguem. Um perfil também pode ter **configurações próprias**, para que Siege use draft enquanto Node War continua por ordem de chegada. Ligar o draft vale para as inscrições postadas dali em diante; as que já estão abertas continuam sendo preenchidas por ordem de chegada.

- **Padrão do servidor:** **Management → Settings → Waitlist & Automation**, **How signups fill (default)**.
- **Um perfil:** **Management → Profiles**, abra a linha **Fill** do perfil e escolha **Own settings for this profile**.

| Configuração | O que faz |
|---|---|
| Draft time | Quanto tempo antes da Node War o roster é preenchido. A página mostra o horário. |
| When the draft runs | **Automatic** (automático): nenhuma ação necessária. **Preview first** (prévia antes): os oficiais recebem o roster antes do horário do draft e podem alterá-lo; ele ainda é aplicado automaticamente. **Manual**: nada acontece sozinho. Um oficial roda o draft, ou escolhe o roster à mão e nunca o roda. |
| Instant confirm | Membros com pelo menos uma prioridade definida entram na hora e pulam o draft. Escolha se a comparação usa a prioridade pessoal, a prioridade total ou qualquer uma das duas. Você pode interromper isso quando um certo número de membros estiver confirmado (todos os confirmados contam, inclusive os que um oficial moveu). |
| Show rank | Informa aos membros a posição deles quando clicam em Can. |

::: tip Qualquer uma das duas
Com **Either one**, um membro do núcleo com prioridade pessoal alta ainda entra na hora quando a penalidade de um limite reduz a prioridade total dele.
:::

## Oficiais

- **Run draft now** (rodar o draft agora): no menu de oficiais da inscrição ou no site. Preenche o roster na hora. Uma inscrição com 0 vagas não faz draft: aumente as vagas antes.
- **Preview** (prévia, Premium): o bot posta o roster previsto no canal de log antes do horário do draft, com **Apply now** (aplicar agora) e **Open on website** (abrir no site).
- **Pin in / pin out** (fixar dentro / fixar fora): no site, antes do draft. Membros fixados dentro são confirmados mesmo acima de um limite; membros fixados fora ficam na lista de espera.
- Mover membros para dentro e para fora à mão funciona como sempre. Ninguém é removido automaticamente.
- Com um draft **manual**, você não precisa rodá-lo. Basta mover os membros à mão, e a [verificação de voz](/pt/features/attendance#verificacao-de-voz) pinga os membros confirmados de qualquer forma. Até o draft rodar, ninguém entra sozinho quando alguém desiste, e um **Can** tardio continua como Available, a menos que o Instant confirm o aceite.
- Oficiais que travam uma inscrição por ordem de chegada (8 vagas ou menos, ou menos que o cap mostrado) recebem uma dica para usar um draft, com um link para mudar.

## Gratuito e Premium

| Gratuito | Premium |
|---|---|
| Draft automático e manual, "Run draft now" a qualquer momento, Instant confirm, fixar membros, posição antes do draft | Prévia antes do draft, DMs aos membros com o resultado do draft (ligadas com **Waitlist move DMs** em Settings) |
