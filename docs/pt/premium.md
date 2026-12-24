---
description: "Preços do Premium e do VIP, a lista completa do que o Premium desbloqueia e o que acontece com a configuração quando ele termina."
---

# Premium

O Premium desbloqueia automação avançada e personalização para um servidor GuildYapper, além de apoiar o desenvolvimento.

```text
/premium
```

## Planos

| Plano | Preço | Inclui |
| --- | --- | --- |
| Free (gratuito) | — | Inscrições, presença, roster, pontuações e todos os trackers públicos, além dos 5 perfis de inscrição padrão, 5 cargos de função, 10 [limites](/pt/events/waitlist-and-priority#limites) e 1 mapa pessoal no War Map. |
| Premium | US$11.99/mês | Tudo o que está em [O que o Premium Desbloqueia](#o-que-o-premium-desbloqueia), abaixo. |
| VIP | US$24.99/mês | Os mesmos recursos do Premium, além de suporte prioritário e prioridade para pedidos de recursos. |

::: info O VIP Não Desbloqueia Mais que o Premium
O VIP desbloqueia **exatamente os mesmos recursos** que o Premium. Além disso, dá suporte prioritário no Discord de suporte e prioridade nos pedidos de recursos para o bot e o site. Ele existe para guildas que querem apoiar mais o desenvolvimento do GuildYapper.
:::

Os preços são definidos na loja do Discord, cobrados em dólares americanos como assinatura recorrente, e gerenciados e cancelados nas configurações de assinatura do próprio usuário no Discord.

<ScreenshotFigure
  src="/screenshots/premium/plans.webp"
  alt="Cards dos planos Free, Premium e VIP"
  caption="Os planos Free, Premium e VIP como aparecem em guildyapper.com/premium."
  maxWidth="900px"
/>

## O que o Premium Desbloqueia

- **Revisões de VOD** — notas no tempo do vídeo e contexto do Ikusa sobre qualquer gravação enviada. Veja [Revisões de VOD](/pt/features/vod-reviews).
- **Automação de agendadores** — postagem e fechamento automáticos de inscrições, anúncios pré-guerra, verificações de membros inativos, até 8 lembretes para indecisos e DMs atrasadas para indecisos. Veja [Agendadores](/pt/bot/schedulers).
- **Proteções de presença** — penalidades por no-show e um canal de acompanhamento para respostas paradas. Veja [Configurações do Servidor](/pt/configuration/server-settings#waitlist-automation).
- **Verificação de voz** — pings automáticos para membros inscritos que não estão na voz pouco antes da Node War. Veja [Presença](/pt/features/attendance#verificacao-de-voz).
- **Fluxo de inscrição inteligente** — inscrição automática pela disponibilidade semanal, DMs de movimentação da lista de espera e uma prévia do [draft](/pt/features/draft) antes de ele valer. Veja [Configurações do Servidor](/pt/configuration/server-settings) e [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority).
- **Layouts de inscrição flexíveis** — perfis de inscrição personalizados, cargos de função e [limites](/pt/events/waitlist-and-priority#limites) ilimitados, grupos de classes próprios, e limites e configurações de grupo por perfil. Veja [Tipos de Evento e Perfis de Inscrição](/pt/features/signup-profiles).
- **Planejamento no War Map** — mapas compartilhados do servidor para rotações e chamadas, também mostrados nas revisões de mapa do Ikusa, e até 25 mapas pessoais por membro. Veja [Streams and Tools](/public-data/streams-and-tools#war-map) (em inglês).
- **Sem anúncios de parceiros** para membros logados.
- **Extras da guild page** — cards [Best in Class](/pt/features/guild-pages#best-in-class) para os seus membros mais bem colocados, 48 membros em destaque em vez de 24, temas extras, e cores, fontes e formas próprias para a página pública da guilda. Veja [Guild Pages](/pt/features/guild-pages#temas-e-premium).
- **Marcadores de membros, perfil personalizado do bot e DMs de oficiais** — explicados abaixo em [Recursos Incluídos](#recursos-incluidos).

## Quem Pode Usar

Qualquer membro no servidor do Discord pode abrir `/premium`. A ativação do trial gratuito requer o cargo de oficial. A compra é feita pelo fluxo de assinatura do Discord quando disponível.

## Permissões e Configuração Necessárias

- O GuildYapper deve estar configurado no servidor.
- O cargo de oficial é necessário para ativar o trial de 30 dias.
- Os recursos do Premium se aplicam ao servidor/aliança onde a assinatura está ativa.

::: info Pagamentos São Feitos pelo Discord
`/premium` mostra os botões de Premium do Discord quando estão disponíveis. Se esses botões não carregarem, use o botão `Open Store` exibido na mensagem de Premium.
:::

## Recursos Incluídos

### Agendadores Avançados

O Premium desbloqueia automação através de:

```text
/configure scheduler
```

Os recursos de agendador do Premium incluem postagem automática de inscrições de Node War, fechamento e limpeza automática de inscrições, anúncios pré-Node War, verificações de membros inativos e opções adicionais de mensagem direta.

### Personalização de Inscrições

O Premium permite personalização mais rica das inscrições através da configuração de membros.

```text
/configure member member:@Membro
```

Use isso para etiquetas ou emojis personalizados de membros que devem aparecer nas inscrições, como cargos especiais ou anotações de utilidade.

### Perfil Personalizado do Bot

O Premium permite que um servidor personalize o perfil do bot para aquele Discord.

```text
/configure server
```

Os campos de perfil personalizável disponíveis incluem apelido, bio, avatar e banner onde o Discord permitir que o bot os atualize.

### Utilitários de Mensagem Direta

O Premium desbloqueia auxiliares de mensagem direta para fluxos como DMs de movimentação de lista de espera, DMs para participantes selecionados e DMs relacionados a agendadores.

::: warning Membros Podem Bloquear DMs
O Premium ativa o recurso no lado do bot, mas os usuários do Discord ainda podem bloquear DMs ou ter configurações de privacidade que impedem a entrega.
:::

<!-- Screenshot wanted: Adicione uma captura de tela da mensagem de status do /premium. Caminho sugerido: /screenshots/premium/premium-status.webp -->

## Trial de 30 Dias

Os servidores podem ativar um trial Premium de 30 dias único através de `/premium`.

Regras:

1. O usuário que ativa o trial deve ter o cargo de oficial.
2. O servidor só pode usar o trial uma vez.
3. Um trial não pode ser ativado se uma assinatura paga/manual já estiver ativa.
4. Um novo trial não pode ser ativado enquanto outro trial estiver ativo.

```text
/premium
```

::: tip Experimente o Trial Primeiro
Use o trial antes de redesenhar sua configuração de agendadores. Ele dá aos oficiais tempo suficiente para testar a postagem automática, fechamento, DMs e verificações de membros inativos com eventos reais.
:::

## Titularidade da Assinatura

A mensagem de Premium do GuildYapper indica que qualquer membro no servidor do Discord pode comprar a assinatura para a aliança.

::: warning Comprador Sai do Servidor
As assinaturas são canceladas quando o usuário que comprou a assinatura sai do servidor do Discord.
:::

## O que Acontece Quando Ele Termina

Quando o Premium termina, a sua configuração é **preservada**. Ela só deixa de valer até o Premium voltar a ficar ativo.

A única exceção é o perfil personalizado do bot: ele é revertido, porque um avatar ou apelido exclusivo do Premium continuaria visível em um servidor sem assinatura ativa.

## Loja e Doações

A mensagem de Premium inclui:

- Botão de assinatura Premium.
- Botão de assinatura VIP quando disponível.
- Botão para ativar o trial de 30 dias.
- Botão `Open Store` (abrir a loja).
- Doação pelo Ko-fi.

## Problemas Comuns

### Os botões de Premium não carregam

Use o botão `Open Store` em `/premium` ou diretamente com [este link](https://discord.com/discovery/applications/1238194592982110248/store).

### A ativação do trial está desabilitada

O servidor pode já ter uma assinatura ativa, um trial ativo ou um trial utilizado anteriormente.

### Um recurso do Premium ainda parece bloqueado

Execute `/premium` para verificar o status, depois reabra o comando do recurso após o Discord atualizar o direito.
