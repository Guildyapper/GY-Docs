---
description: "Como o bot do Discord e o site dividem o trabalho, e como as regiões definem o que você vê."
---

# Como o GuildYapper Funciona

## Quem Pode Usar

Esta página é para qualquer pessoa, sem login. O GuildYapper em si é misto: alguns comandos do Discord e páginas do site são públicos, e outros exigem login com Discord. Veja a divisão exata em [O que Precisa de Login](#o-que-precisa-de-login).

## Duas Interfaces, Um Sistema

O GuildYapper é um bot do Discord e um site que trabalham com os mesmos dados, não dois produtos separados.

- **O bot** é melhor para ações rápidas: criar uma inscrição, atualizar seu perfil, consultar `/priority view`, enviar uma captura de tela da pontuação. São coisas que você faz na hora, dentro do Discord.
- **O site** é melhor quando você precisa de tabelas, filtros, gráficos, edição de roster em massa ou uma página de detalhes, tudo o que não cabe em um modal do Discord.

Uma inscrição criada no Discord aparece no site, e as edições feitas no site atualizam o mesmo evento ou registro de membro que o bot lê. O próprio `/configure server` tem um botão **Manage on Website** que leva direto à página correspondente do site.

## O que Precisa de Login

| Área | Acesso |
| --- | --- |
| Tierlists, Guild Wars, Arena of Solare, Class Statistics e Leaderboards, Streams, Tools, Guild Pages publicadas e o diretório delas, partidas e classificação da Guild League | Público, sem conta |
| Painel, guildas e jogadores do Guild Tracker, Merc Board | Exige login com Discord |
| Inscrições, roster, gerenciamento de pontuações, configurações, perfil, envio de VOD | Login com Discord e participação em um servidor que usa o GuildYapper |

::: warning O Guild Tracker Não É Público
As páginas do Guild Tracker no site exigem login com Discord. Apenas as áreas da primeira linha acima estão abertas para quem não tem conta.
:::

## O que os Oficiais Geralmente Usam

1. [Signups](https://guildyapper.com/management/signups) (inscrições) para gerenciar a presença nos eventos.
2. [Roster](https://guildyapper.com/management/roster) para revisar e editar dados de membros.
3. [Scores Management](https://guildyapper.com/management/scores) (gerenciamento de pontuações) para enviar e corrigir sessões de pontuação de guerra.
4. [Painel do Guild Tracker](https://guildyapper.com/guild-tracker/dashboard) para acompanhar a atividade das guildas rastreadas.
5. [Class Performance](https://guildyapper.com/class-performance) (desempenho de classes) para comparar resultados de classes entre fontes de dados.

## O que os Membros Geralmente Usam

1. [Profile](https://guildyapper.com/profile) (perfil) para manter as próprias informações atualizadas.
2. [Personal Scores](https://guildyapper.com/scores) (pontuações pessoais) para revisar envios, favoritos e estatísticas.
3. **Profile → Servers** para ver a própria presença e registrar férias. A página Signups do site é para oficiais; os membros respondem às inscrições no Discord.

## Regiões

O GuildYapper usa "região" em três lugares separados. Eles são independentes: mudar um não muda os outros.

1. **Padrão dos comandos do bot**: a região escolhida no [`/setup`](/pt/getting-started/setup) define a região padrão dos comandos do bot, como `/guild list` ou `/player history`, naquele servidor do Discord.
2. **Seletor de região do site**: o site tem seu próprio seletor de região no topo da página, separado da configuração de qualquer servidor do Discord. Ele muda tierlists, Guild Tracker, streams e estatísticas de classe para a região escolhida e inclui a visão **World**, que combina todas as regiões.
3. **Região do perfil do membro**: o perfil de um membro é guardado por região. Nome de família, equipamento e classe valem para a região selecionada no momento em que o perfil é visto ou editado.

::: info Não Confunda os Três
Um membro registrado na região EU não aparece quando o seletor do site está em NA, mesmo que seja o mesmo servidor do Discord. Antes de concluir que faltam dados, verifique qual dos três você está vendo.
:::

## Onde Ir a Seguir

| Objetivo | Onde ir a seguir |
| --- | --- |
| Fazer a configuração inicial | [Configuração](/pt/getting-started/setup) |
| Entender os tipos de servidor antes de escolher | [Tipos de Servidor](/pt/getting-started/server-types) |
| Acompanhar uma Node War completa, do começo ao fim | [Sua Primeira Node War](/pt/getting-started/first-node-war) |

## Problemas Comuns

### Não consigo ver meu servidor no site

Certifique-se de estar logado com a conta do Discord que está no servidor e tem o cargo de membro configurado.

### Consigo ver uma página, mas não editar

A edição exige privilégios de oficial/admin naquele servidor GuildYapper.

### Meus dados de membro estão desatualizados

Atualize seu perfil no site ou com:

```text
/member update
```
