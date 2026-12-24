---
description: "Como funciona a detecção de guildas e jogadores, a classificação PvP/PvX e o painel do Guild Tracker no site."
---

# Guild Tracker

O Guild Tracker ajuda as comunidades a acompanhar a composição das guildas, histórico de guildas, histórico de jogadores e consistência nas regiões suportadas.

<div class="quick-links">
  <a href="https://guildyapper.com/guild-tracker/dashboard">Painel</a>
  <a href="https://guildyapper.com/guild-tracker/guilds">Guildas</a>
  <a href="https://guildyapper.com/guild-tracker/players">Jogadores</a>
</div>

## O que Faz

- Adiciona guildas à lista de guildas rastreadas.
- Mostra listas de guildas rastreadas por região e tipo.
- Mostra histórico de guildas.
- Mostra membros atuais de uma guilda.
- Mostra informações de consistência da guilda.
- Mostra histórico de jogadores e perfis de jogadores.
- Pode postar atualizações do tracker em um canal do Discord configurado.
- Alimenta as páginas do Guild Tracker no site (é preciso entrar com Discord).

## O que É Detectado

O Guild Tracker posta no canal configurado todos os dias às **18:00 no fuso horário da região do servidor**. Cada execução pode detectar:

- Entradas e saídas de guilda.
- Mudanças de nome de guildas e de jogadores.
- Guildas dissolvidas.
- Contas excluídas.

## Quem Pode Usar

Servidores Guild / Aliança e Comunidade podem usar comandos do Guild Tracker em regiões suportadas. Algumas ações de adição/configuração são voltadas para oficial/admin.

## Permissões e Configuração Necessárias

- A região do servidor deve ser EU, NA ou SA.
- Tipo de atualização e canal do Guild Tracker configurados em `/setup` ou `/configure server`.
- A guilda rastreada deve existir na lista do tracker antes de poder ser incluída em um filtro personalizado.

::: warning Regiões Não Suportadas
Os comandos do Guild Tracker não são suportados para as regiões de servidor RU, MENA, SEA, KR ou JP.
:::

## Comandos do Discord

```text
/guild add guildname:Exemplo guildtype:PVP region:EU
/guild list region:EU type:PVP
/guild history guild:Exemplo region:EU
/guild members guild:Exemplo region:EU
/guild consistency guild:Exemplo region:EU
/player history player:NomeDeFamília region:EU
/player profile player:NomeDeFamília region:EU
```

`guildtype` classifica uma guilda rastreada como **PVP** ou **PVX**; `/guild list` filtra por essa mesma classificação e separa a resposta em guildas ativas e guildas dissolvidas.

::: info A Maioria dos Comandos do Tracker É Privada por Padrão
Quase todos os comandos do Guild Tracker aceitam o parâmetro `private`, que vem ligado por padrão.
:::

## Tipos de Atualização do Tracker

A postagem do tracker é configurada em `/configure server`.

| Configuração | Significado |
| --- | --- |
| All Updates | Posta atualizações de todas as guildas rastreadas. |
| PvP only | Posta apenas atualizações de guildas PvP. |
| Node War only | Posta apenas atualizações de guildas de Node War. |
| Disabled | Mantém os comandos do tracker disponíveis mas interrompe a postagem de atualizações. |

## Filtro de Guilda Personalizado

Use um filtro personalizado quando seu servidor se importa apenas com uma lista específica de guildas.

```text
/configure guildfilter file:guildas.txt
```

Apenas oficiais podem usar este comando. O arquivo enviado deve conter nomes de guildas, um por linha.

::: info Limites do Filtro
Mantenha os filtros do tracker personalizados com até 30 nomes de guildas. As guildas que ainda não estão na lista do tracker devem ser adicionadas primeiro com `/guild add`.
:::

## No Site

O painel do Guild Tracker exige login com Discord.

Ele filtra por **All guilds** (todas as guildas), **PvP**, **PvX** e **NW alliances** (alianças de NW). Os indicadores do topo mostram guildas rastreadas, jogadores, entradas, saídas e mudanças de nome, cada um com a variação em 24 horas.

Um **feed de movimentação** cobre os últimos três dias em três abas: entradas e saídas, mudanças de nome e alertas. Cada linha mostra há quanto tempo a pessoa estava na guilda antes da mudança, e etiquetas automáticas apontam padrões como **guild hopper** (troca muito de guilda) e **likely temporary** (provavelmente temporário).

Um painel de ganhos e perdas destaca quem mais cresceu e quem mais encolheu em duas semanas, e mostra de qual guilda veio ou para qual foi cada jogador.

A lista de guildas, a janela da guilda e a página de cada guilda mostram o mesmo saldo de movimentação de 14 dias, então o número de uma guilda é igual em qualquer lugar.

As páginas de detalhes de guildas e jogadores trazem o histórico completo por trás de qualquer nome do feed.

Uma guilda com uma [guild page](/pt/features/guild-pages) publicada e pública tem um link na lista de guildas e na página de detalhes (**Visit guild page**). Clicar em uma guilda assim, aqui ou na [NW Tierlist](/public-data/tierlists) (em inglês), pergunta se você quer abrir a guild page ou o Guild Tracker.

O site oferece visualizações maiores para os dados do tracker:

- [Painel](https://guildyapper.com/guild-tracker/dashboard): visão geral ampla.
- [Guildas](https://guildyapper.com/guild-tracker/guilds): lista de guildas pesquisável e detalhes.
- [Jogadores](https://guildyapper.com/guild-tracker/players): lista de jogadores pesquisável e detalhes.

### Link para uma busca

As páginas Guilds e Players guardam a busca e os filtros na barra de endereço. Assim você pode enviar a alguém um link direto para um resultado, e o botão voltar retorna à mesma lista. Quem abrir o link entra primeiro com o Discord e chega à mesma busca.

```
https://guildyapper.com/guild-tracker/players?region=EU&search=Player1234
```

| Parâmetro | Páginas | Significado |
| --- | --- | --- |
| `region` | as duas | `EU`, `NA` ou `SA` |
| `search` | as duas | O texto da busca |
| `status` | Players | `guilded` (com guilda), `guildless` (sem guilda) ou `nwAlliance` (padrão: todos os jogadores) |
| `charName` | Players | `true` para pesquisar também nomes de personagem |
| `active` | Guilds | `false` para incluir guildas dissolvidas (padrão: só ativas) |
| `alliance` | Guilds | `true` para mostrar só guildas em uma aliança |
| `sort` | Guilds | `name`, `members` ou `movement` |
| `dir` | as duas | `desc` para ordem decrescente |
| `page`, `pageSize` | as duas | Número da página, e `15`, `25`, `50` ou `100` linhas por página |

Só as opções que você muda aparecem no link. Valores que a página não reconhece são ignorados.

<!-- Screenshot wanted: Adicione uma captura de tela do painel do Guild Tracker. Caminho sugerido: /screenshots/guild-tracker/dashboard.webp -->

## Problemas Comuns

### Os comandos do Guild Tracker dizem que a região não é suportada

A região do seu servidor não é EU, NA ou SA. Altere a região apenas se o servidor foi configurado incorretamente.

### Uma guilda não está no filtro

Certifique-se de que a guilda está rastreada primeiro, depois faça upload do filtro personalizado novamente.

### Os dados do site e os resultados do comando do Discord diferem

Verifique se está usando a mesma região e a mesma grafia do nome da guilda.
