---
description: Inscrições de Guild League com horários automáticos, ações de oficiais e as páginas públicas de partidas e classificação.
---

# Guild League

A Guild League tem seu próprio comando de inscrição. Ele gera horários para as partidas que o jogo realmente vai rodar, em vez de um único horário fixo para o período inteiro.

<div class="quick-links">
  <a href="https://guildyapper.com/wars/guild-league">Partidas</a>
  <a href="https://guildyapper.com/wars/guild-league/rankings">Classificação</a>
</div>

## Quem Pode Usar

Oficiais criam a inscrição. Qualquer membro com o cargo exigido escolhe um horário. As páginas públicas de partidas e classificação não precisam de conta.

## Criar uma Inscrição

```text
/signup gleague date:19.05.2026 start-time:20:00 end-time:22:00 role:@Guilda
```

| Opção | Obrigatório | Significado |
| --- | --- | --- |
| `date` | Sim | Formato `dd.MM.yyyy` (dia.mês.ano). |
| `start-time` | Sim | Quando a fila começa. EU usa Europe/Berlin, NA usa America/New_York. |
| `end-time` | Sim | Quando a fila termina. Cada horário de término informa quantos horários de partida ele rende. |
| `role` | Sim | Cargo a mencionar e ao qual a inscrição fica restrita quando essa opção está ligada. |
| `vc` | Não | Canal de voz verificado pela ação de ausentes na voz. Deixe em branco para contar qualquer canal de voz do servidor. |
| `interval` | Não | Minutos entre os horários. O padrão é 20, o ciclo de partidas do jogo. |
| `nodewar-slots` | Não | Use `True` para manter horários dentro da janela de Node War, que o jogo normalmente bloqueia. |

::: info Como Funcionam os Horários
As partidas de Guild League acontecem a cada 20 minutos e não podem começar durante a Node War. O preenchimento automático de `start-time` e `end-time` só oferece horários em que o jogo realmente forma partidas. Como esses campos aceitam qualquer valor digitado, `interval` e `nodewar-slots` juntos permitem montar uma inscrição fora do ciclo padrão do jogo.
:::

<ScreenshotFigure
  src="/screenshots/signups/discord-guild-league.webp"
  alt="Inscrição de Guild League no Discord com um roster para cada horário de 20 minutos"
  caption="Cada horário lista quem joga e quem espera; os membros escolhem uma função pelos botões."
  maxWidth="560px"
/>

## Ações de Oficiais

As inscrições de Guild League acrescentam ações ao menu normal de gerenciamento:

- Atualizar a mensagem, útil quando os menus travam.
- Pingar os membros ausentes da voz para a próxima partida.
- Pingar todos os participantes da próxima partida.
- Pingar os membros que ainda não responderam.

::: warning A Restrição por Cargo Vale para o Servidor Inteiro
A opção **Restrict signups to mentioned role** (restringir inscrições ao cargo mencionado) vale para todas as inscrições do servidor, não só para a inscrição de Guild League que você está criando ou gerenciando.
:::

## Como se Inscrever

No site, o membro ocupa um horário escolhendo uma função: **Tank**, **DPS** ou **Shai**. Cada entrada mostra o gearscore do membro. As abas Upcoming (próximos), Past (passados) e All (todos) permitem navegar pelos horários.

## Partidas

A página de partidas (Match Browser) é pública e lista as partidas enviadas pelo Ikusa. Ela inclui abas de partidas, estatísticas de classe e estatísticas de guilda e jogador, com filtros de temporada, guilda e visibilidade. Cada partida tem um placar por jogador com abates, mortes, dano causado, dano recebido, cura e CC. Toda partida aceita um VOD.

<!-- Screenshot wanted: Adicione uma captura de tela da página de partidas da Guild League. Caminho sugerido: /screenshots/signups/guild-league-browser.webp -->

## Classificação

A classificação (Standings) mostra o top 100 do jogo, capturado pelos jogadores com o Ikusa e guardado como histórico por data. Cada captura pode ser comparada com a anterior, com destaque para a maior subida, a maior queda e o maior ganho de pontos. A tabela traz posição, movimentação, guilda, mestre da guilda, V/D, taxa de vitória e variação de pontos.

::: warning Não É uma Fonte Oficial
A classificação depende de jogadores enviarem capturas pelo Ikusa. Não é uma fonte oficial do jogo, apenas um histórico montado com o que os jogadores enviaram.
:::

Veja [Pontuações](/pt/features/scores) para as sessões de pontuação de guerra e [Revisões de VOD](/pt/features/vod-reviews) para revisar os VODs enviados nas partidas.
