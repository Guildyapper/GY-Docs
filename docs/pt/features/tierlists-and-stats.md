---
description: "Resumo em português das páginas públicas de tierlists, Guild Wars, Arena of Solare, streams e estatísticas de classe."
---

# Tierlists e Estatísticas

O GuildYapper possui páginas públicas no site para tierlists de guildas, tierlists de classes, Guild Wars, Arena of Solare, streams, popularidade de classes e desempenho de classes.

<div class="quick-links">
  <a href="https://guildyapper.com/tierlist">Tierlist NW</a>
  <a href="https://guildyapper.com/class-tierlist">Tierlist de Classes</a>
  <a href="https://guildyapper.com/guildwars">Guild Wars</a>
  <a href="https://guildyapper.com/wars/solare">Arena of Solare</a>
  <a href="https://guildyapper.com/wars/streams">Streams</a>
  <a href="https://guildyapper.com/class-performance?tab=popularity">Popularidade de Classes</a>
  <a href="https://guildyapper.com/class-performance">Desempenho de Classes</a>
</div>

::: info Páginas Detalhadas em Inglês
Esta página é um resumo em português. Os detalhes estão nas páginas em inglês: [Tierlists](/public-data/tierlists), [Guild Wars](/public-data/guild-wars), [Arena of Solare](/public-data/arena-of-solare), [Class Statistics](/public-data/class-statistics) e [Streams and Tools](/public-data/streams-and-tools).
:::

## O que Faz

- Mostra tierlists de guildas/alianças por região e contexto de tierlist.
- Mostra entradas de tierlist de classe/especialização.
- Mostra histórico de atualizações de tierlist e metodologia onde disponível.
- Mostra as partidas futuras e passadas de Guild Wars (GvG ranqueado).
- Mostra pontuações de partidas e estatísticas de classe/jogador da Arena of Solare.
- Mostra streams com palavras-chave relevantes de PvP.
- Mostra visualizações de popularidade e desempenho de classes.

## Quem Pode Usar

A maioria dessas páginas é pública. As ferramentas de edição de admin estão disponíveis apenas para usuários com as permissões de admin relevantes.

## Permissões e Configuração Necessárias

- A navegação pública não requer um servidor Guild / Aliança.
- A edição de tierlist requer permissões de admin de tierlist.
- A edição de tierlist de classes requer permissões de admin de tierlist de classes.
- Os dados de Guild Wars dependem de inscrições e resultados de GvG ranqueado.
- O desempenho de classes depende dos dados de pontuação/combate disponíveis.

## Tierlists de Guildas

Use a [Tierlist NW](https://guildyapper.com/tierlist) para navegar por alianças ativas, tiers, histórico de atualizações e metodologia onde presente.

Os servidores de comunidade também podem usar:

```text
/tierlist updates announce:false days:7
/tierlist retire-guild guildname:Exemplo region:EU
```

::: info Contextos de Tierlist
As tierlists podem ser delimitadas por contextos como tiers de cerco ou cap. Use os filtros do site para garantir que está visualizando a ladder pretendida.
:::

## Sugerir uma Mudança

Na página [NW Tierlist](https://guildyapper.com/tierlist), com login do Discord:

- **Submit update**: adicionar uma nova entrada, ou alterar ou remover uma existente.
- **Suggest ranking**: mover as alianças para onde você acha que pertencem e enviar sua versão.

Só você e os responsáveis daquela região veem o que foi enviado. Eles podem chamar você no Discord. Acompanhe em **My submissions**.

## Popularidade e Desempenho de Classes

| Página | Use para |
| --- | --- |
| [Popularidade de Classes](https://guildyapper.com/class-performance?tab=popularity) | Quantos jogadores lutam, se inscrevem ou estão registrados com cada classe, a divisão entre Awakening e Succession e a tendência por semana. Em regiões com poucas guerras enviadas, a lista usa as inscrições ou os registros do bot. |
| [Desempenho de Classes](https://guildyapper.com/class-performance) | Comparar classes pelo que fizeram em node wars, com filtros de período (14d a All time), tier ou siege, e um mapa de confrontos. |

<ScreenshotFigure
  src="/screenshots/stats/class-performance.webp"
  alt="Página de desempenho de classes"
  caption="Desempenho de classes no site."
  maxWidth="900px"
/>

## Guild Wars e Arena of Solare

- [Guild Wars](https://guildyapper.com/guildwars) mostra informações de GvG ranqueado.
- [Arena of Solare](https://guildyapper.com/wars/solare) mostra pontuações de partidas e visualizações de classe/jogador.
- [Streams](https://guildyapper.com/wars/streams) exibe streams com títulos relevantes de PvP como Nodewar, NW, AOS ou RBF.

## Problemas Comuns

### Um GvG ranqueado está ausente

Certifique-se de que a inscrição de GvG foi criada como Ranked e fechada com um resultado.

### Um stream não aparece

O título do stream precisa de uma palavra-chave relevante de PvP.

### As estatísticas de classes parecem incompletas

As estatísticas dependem dos dados de pontuação e combate disponíveis para os filtros selecionados.
