---
description: "A lista completa dos slash commands do GuildYapper voltados ao usuário, agrupados por área."
---

# Comandos Slash

Esta página lista os slash commands do bot do Discord do GuildYapper voltados ao usuário. A coluna **Quem** mostra quem normalmente usa cada um.

::: info O Tipo de Servidor Importa
Guild / Aliança, Comunidade e Trial Server são tipos diferentes de servidor do Discord, escolhidos no `/setup`. O Discord só mostra os comandos que o seu tipo de servidor desbloqueia: os comandos de Comunidade e de Trial nunca aparecem em um servidor Guild / Aliança, e vice-versa. O menu `/help` do próprio bot pode estar desatualizado; esta página segue o que o Discord realmente registra. Se um comando estiver ausente, verifique `/configure server`.
:::

::: tip Membro e Oficial
Os comandos de **Membro** estão disponíveis para quem tem o cargo de membro configurado. Os comandos de **Oficial** exigem o cargo de oficial/admin configurado. Se as pessoas erradas podem ou não podem usar um comando, verifique `/configure server`.
:::

## Configuração e Ajuda

```text
/setup
/help
/premium
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/setup` | Oficial | Configuração inicial do servidor, que exige a permissão de Administrador. Depois disso, abre a lista de verificação para os oficiais. |
| `/help` | Membro | Abre o menu de ajuda de comandos. |
| `/premium` | Membro | Mostra status do Premium, trial, loja, assinatura e botões de doação. |

## Configuração

```text
/configure server
/configure parties
/configure profiles
/configure class
/configure member member:@Membro
/configure scheduler
/configure guildfilter file:guildas.txt
/priority view
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/configure server` | Oficial | Tipo de servidor, região, cargos, canais, Yap, tracker, nomes de guildas e comportamento da Node War. |
| `/configure parties` | Oficial | Grupos (platoons) e cargos de função: cargo do Discord, prioridade, exclusão de classe, tamanho, overflow e alvo. |
| `/configure profiles` | Oficial | Perfis de inscrição por tipo de evento — quais grupos e cargos de função cada layout de evento oferece. |
| `/configure class` | Oficial | Prioridades de classe/especialização e tipos de classe. Os limites são definidos no site. |
| `/configure member` | Oficial | Configuração individual de membro. |
| `/configure scheduler` | Oficial | Agendas de lembrete e automação. |
| `/configure guildfilter` | Oficial | Upload de arquivo de filtro personalizado do Guild Tracker. |
| `/priority view` | Oficial | Visão geral paginada da prioridade por Family, Priority e Class, com os botões Member list, Config overview e Get CSV. Veja [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority#verificando-a-prioridade). |

## Inscrições

```text
/signup nodewar date:19.05.2026 max-attendance:55
/signup gvg date:19.05.2026 time:20:00 max-attendance:40 enemy-guild:GuildaInimiga match-type:Ranked
/signup gleague date:19.05.2026 start-time:20:00 end-time:22:00 role:@Guilda
/signup custom type:Treino date:19.05.2026 time:20:00 max-attendance:30
/signup list
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/signup nodewar` | Oficial | Criar uma inscrição de Node War. |
| `/signup gvg` | Oficial | Criar uma inscrição de GvG ranqueado ou de treino. |
| `/signup gleague` | Oficial | Criar intervalos de tempo de inscrição de Guild League. |
| `/signup custom` | Oficial | Criar uma inscrição de evento personalizado. |
| `/signup list` | Oficial | Listar e gerenciar inscrições existentes. |

## Presença

```text
/attendance me
/attendance member member:@Membro
/attendance overview
/attendance export
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/attendance me` | Membro | Ver sua própria presença. |
| `/attendance member` | Oficial | Ver a presença de um membro. |
| `/attendance overview` | Oficial | Ver visão geral de presença do servidor. |
| `/attendance export` | Oficial | Exportar presença para CSV. |

## Membros

```text
/member update
/member view member:@Membro
/member list sorting:gearscore
/member missing
/stats classes
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/member update` | Membro | Atualizar seus próprios detalhes de membro. |
| `/member view` | Membro | Ver seu próprio equipamento e perfil. Oficiais podem ver qualquer membro, e também as pontuações e a presença de ex-membros. |
| `/member list` | Membro | Listar membros ordenados por gearscore, classe ou guilda. |
| `/member missing` | Oficial | Mencionar ou listar membros que ainda não se registraram. |
| `/stats classes` | Membro | Ver a distribuição de classes do seu servidor entre os membros registrados. |

## Pontuações

```text
/scores menu
/scores upload file:pontuacao.png
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/scores menu` | Membro | Ver as últimas 10 guerras do servidor com a sua própria pontuação e enviar pontuações. |
| `/scores upload` | Membro | Enviar um log do Ikusa, capturas de tela do placar ou uma exportação `.csv`. |

## Guild Tracker

```text
/guild add guildname:Exemplo guildtype:PVP region:EU
/guild list region:EU type:PVP
/guild history guild:Exemplo region:EU
/guild members guild:Exemplo region:EU
/guild consistency guild:Exemplo region:EU
/player history player:NomeDeFamília region:EU
/player profile player:NomeDeFamília region:EU
```

| Comando | Uso |
| --- | --- |
| `/guild add` | Adicionar uma guilda para rastrear. |
| `/guild list` | Listar guildas rastreadas. |
| `/guild history` | Ver histórico da guilda. |
| `/guild members` | Ver lista atual de membros de uma guilda. |
| `/guild consistency` | Ver informações de consistência da guilda. |
| `/player history` | Ver histórico de guildas do jogador. |
| `/player profile` | Ver perfil de um jogador. |

::: warning Limite de Região do Tracker
Os comandos do Guild Tracker estão disponíveis para EU, NA e SA.
:::

## Yap

```text
/addyap content:Sua mensagem yap
/yap
```

| Comando | Quem | Uso |
| --- | --- | --- |
| `/addyap` | Membro | Adicionar uma nova mensagem yap. |
| `/yap` | Membro | Postar um yap aleatório. |

## Comandos de Comunidade

```text
/merc lf-signup
/verify post
/tierlist updates announce:false
/tierlist retire-guild guildname:Exemplo region:EU
```

| Comando | Uso |
| --- | --- |
| `/merc lf-signup` | Postar uma mensagem de looking-for-merc (procura-se merc). |
| `/verify post` | Postar uma mensagem de verificação. |
| `/tierlist updates` | Ver ou anunciar atualizações de tierlist. |
| `/tierlist retire-guild` | Retirar uma guilda das atualizações de tierlist no Discord. |

## Comandos de Trial

```text
/trial signup
/trial configure
/trial end result:passed reason:Boa adequação trialee:NomeDeFamília
```

| Comando | Uso |
| --- | --- |
| `/trial signup` | Reenviar a mensagem de inscrição de trial. |
| `/trial configure` | Reconfigurar as configurações do Trial Server. |
| `/trial end` | Encerrar um trial como aprovado, reprovado ou desistência. `reason` é obrigatório e `feedback` para o trialee é opcional. |

## Comandos de Mensagem

Clique com o botão direito (ou toque e segure) em uma mensagem e abra **Apps**.

| Comando | Servidores | Uso |
| --- | --- | --- |
| Yap, Add Yap, Delete Yap, Mute Yaps | Guild / Aliança, Comunidade | Veja [Yap](/pt/features/yap#menu-de-contexto-da-mensagem). |
| Set Trial opening message | Trial Server | Veja [Servidores de Trial](/pt/features/trial-servers#mensagem-de-abertura-do-trial). |

## Links Rápidos do Site

<div class="quick-links">
  <a href="https://guildyapper.com/profile">Perfil</a>
  <a href="https://guildyapper.com/management/signups">Inscrições</a>
  <a href="https://guildyapper.com/management/roster">Roster</a>
  <a href="https://guildyapper.com/management/scores">Gerenciamento de Pontuações</a>
  <a href="https://guildyapper.com/scores">Pontuações Pessoais</a>
  <a href="https://guildyapper.com/guild-tracker/dashboard">Guild Tracker</a>
</div>
