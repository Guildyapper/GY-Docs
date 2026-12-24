---
description: "Como executar o /setup e configurar o GuildYapper no seu servidor."
---

# Configuração

Use `/setup` uma vez após convidar o GuildYapper. A configuração define o tipo de servidor, região, cargos e canais que o GuildYapper usará posteriormente.

```text
/setup
```

## Convidar o GuildYapper

Use o convite padrão para uma configuração mais tranquila:

[Convidar o GuildYapper](https://discord.com/oauth2/authorize?client_id=1238194592982110248)

O GuildYapper usa Administrador por padrão para evitar falhas de configuração ao criar ou atualizar cargos, canais, logs, mensagens de inscrição, estruturas de Trial Server e outros recursos do Discord. Esta é a opção recomendada para a maioria dos servidores, especialmente se você quiser automação do Trial Server.

Se o seu servidor preferir conceder permissões manualmente, use o convite mínimo:

[Convidar o GuildYapper com permissões mínimas](https://discord.com/oauth2/authorize?client_id=1238194592982110248&permissions=277025639488&integration_type=0&scope=bot+applications.commands)

Com o convite mínimo, alguns recursos podem exibir erros de permissão do Discord até que você conceda as permissões ausentes ao cargo do bot ou às substituições de canal. Exemplos comuns incluem criar cargos, criar ou ler canais, criar convites, renomear membros, excluir mensagens, limpar canais de inscrição e remover membros de trial que falharam.

::: warning Administrador Necessário
Apenas um membro do Discord com permissão de Administrador pode executar `/setup`. Após a configuração, as ações administrativas do GuildYapper no dia a dia usam o cargo de oficial/admin configurado.
:::

## Permissões e Privacidade

O GuildYapper não tem acesso amplo para ler o texto normal das mensagens dos canais do Discord. O Discord trata o Conteúdo de Mensagem como um intent privilegiado que controla o acesso a campos de mensagem como conteúdo, embeds, anexos e componentes. O GuildYapper não tem esse intent privilegiado aprovado, portanto o Discord não envia texto comum de mensagens de canal a ele, a menos que você interaja diretamente com o bot de uma forma que forneça dados a ele.

O GuildYapper armazena as informações que usuários e oficiais fornecem diretamente para o produto, como inscrições, presença, detalhes de perfil/roster de membros, informações de equipamento, escolhas de configuração e dados relacionados ao fluxo do bot.

Leia a explicação do Discord aqui: [What are Privileged Intents?](https://support-dev.discord.com/hc/en-us/articles/4404772028055-Message-Content-Privileged-Intent-FAQ)

<!-- Screenshot wanted: Adicione uma captura de tela da primeira tela do /setup aqui. Caminho sugerido: /screenshots/setup/setup-start.webp -->

## O que a Configuração Faz

A configuração tem alguns passos curtos. Quais aparecem depende do tipo de servidor e da região.

| Passo | O que você escolhe | Tipos de servidor |
| --- | --- | --- |
| Região e tipo de servidor | A região define o fuso horário e os horários de Node War. | Todos |
| Cargos e canal de log | Cargo de membro, cargo de oficial e o canal onde o GuildYapper registra o que os oficiais e o bot fazem. | Guild / Aliança, Comunidade |
| Sua guilda | Nomes das guildas que os membros podem escolher e se o GuildYapper define os apelidos. | Guild / Aliança |
| Node War | Modo da lista de espera, canal de férias, canal de atualizações de perfil. | Guild / Aliança |
| Guild Tracker | Desligado, todas as guildas ou apenas guildas PvP, e o canal. | Guild / Aliança e Comunidade em EU, NA e SA |

Em um Trial Server existe apenas o primeiro passo. Depois disso, o GuildYapper cria os canais e cargos sozinho, então use um servidor novo e dedicado.

**Save and continue**, depois dos cargos, salva o servidor. A partir daí cada escolha é salva na hora, e você pode parar e continuar depois.

A configuração termina com uma lista de verificação. ⚠️ marca o que ainda precisa de você, ▫️ é opcional. Cada item tem um botão que abre o passo. Para ver a lista de novo, execute `/setup` ou pressione **Open the setup checklist** no canal de log.

::: info A Configuração Pode Ser Alterada Depois
Oficiais podem alterar as escolhas pela lista, e a região e o tipo de servidor com `/configure server`. Apenas um Trial Server precisa de uma configuração nova: para mudar de ou para esse tipo, remova o bot e convide-o novamente.
:::

## Regiões

A configuração suporta estas regiões e fusos horários:

| Região | Fuso horário usado pelo GuildYapper |
| --- | --- |
| EU | Europe/Berlin |
| NA | America/New_York |
| SA | America/Sao_Paulo |
| SEA | Asia/Singapore |
| KR | Asia/Seoul |
| JP | Asia/Tokyo |
| RU | Europe/Moscow |
| MENA | Europe/Istanbul |

::: warning Suporte de Região do Guild Tracker
Os comandos do Guild Tracker estão disponíveis para EU, NA e SA. RU, MENA, SEA, KR e JP ainda podem concluir a configuração, mas os comandos do Guild Tracker são ignorados ou desabilitados.
:::

## Tipos de Servidor

| Tipo de servidor | Escolha quando | Ferramentas principais |
| --- | --- | --- |
| Guild / Aliança | Seu Discord realiza Node War, GvG, Guild League ou outros eventos de guilda. | Inscrições, presença, roster, grupos (platoons), Guild Tracker, Yap, pontuações. |
| Comunidade | Seu Discord é um hub público ou comunitário em vez de um roster de uma guilda. | Guild Tracker, posts de merc, verificação, atualizações de tierlist, Yap. |
| Trial Server | Você quer um Discord dedicado para candidatos a trial. | Inscrição de trial, canais automáticos, histórico de trial, fluxo de encerramento de trial. |

Leia mais em [Tipos de Servidor](/pt/getting-started/server-types).

## Configuração Inicial Recomendada para uma Guilda

1. [Convide o GuildYapper](https://discord.com/oauth2/authorize?client_id=1238194592982110248).
2. Execute `/setup`.
3. Escolha sua região.
4. Escolha `Guild / Alliance` (guilda / aliança).
5. Selecione o cargo de membro, o cargo de oficial e o canal de log, ou pressione **Create all for me** para criar os que faltam. Depois pressione **Save and continue**.
6. Pressione **Set guild names** e adicione as guildas da sua guilda ou aliança. Escolha um formato de apelido se quiser.
7. Escolha o modo da lista de espera. Adicione um canal de férias se os membros puderem registrar férias.
8. Escolha o que o Guild Tracker posta e o canal.
9. Percorra a lista de verificação e configure tudo que estiver marcado com ⚠️.
10. Registre-se com `/member update`. Uma inscrição precisa de pelo menos um membro registrado.
11. Execute `/signup nodewar` no canal em que os membros devem se inscrever. A inscrição é postada ali.
12. Dê aos membros o cargo de membro e peça que executem `/member update` uma vez. `/member missing` pinga quem ainda não fez isso.

```text
/setup
/member update
/signup nodewar
/member missing
```

::: tip Grupos Padrão
A configuração de Guild / Aliança cria grupos iniciais de Node War como Main, Defense e Flex. Você pode ajustá-los depois com `/configure parties`.
:::

<!-- Screenshot wanted: Adicione uma captura de tela do resumo de configuração concluído ou da visão geral do /configure server. Caminho sugerido: /screenshots/setup/setup-complete.webp -->

## Após a Configuração

As próximas ações úteis são:

```text
/configure server
/configure parties
/configure profiles
/configure class
/member missing
/signup nodewar
/premium
```

| Objetivo | Onde ir a seguir |
| --- | --- |
| Criar eventos | [Inscrições](/pt/features/signups) |
| Configurar grupos e cargos de função | [Grupos e Cargos de Função](/pt/events/platoons) |
| Configurar lista de espera e prioridade | [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority) |
| Alterar configurações do servidor | [Configurações do Servidor](/pt/configuration/server-settings) |
| Fazer a primeira Node War, passo a passo | [Sua Primeira Node War](/pt/getting-started/first-node-war) |
| Permitir que membros atualizem seu perfil | [Membros e Roster](/pt/bot/members-and-roster) |
| Ativar lembretes e automação | [Agendadores](/pt/bot/schedulers) |
| Verificar status de pagamento e trial | [Premium](/pt/premium) |

## Problemas Comuns

### A configuração abre uma lista em vez do primeiro passo

O servidor já está configurado. Use os botões da lista ou `/configure server` para as outras configurações. Apenas oficiais podem abri-la.

### O Guild Tracker está ausente

O Guild Tracker é suportado apenas para EU, NA e SA. Se a região do seu servidor for RU, MENA, SEA, KR ou JP, esses comandos não estão disponíveis.

### As pessoas erradas podem usar comandos

Verifique os cargos de membro e oficial/admin configurados em:

```text
/configure server
```

### Uma sessão de configuração expirou

Execute `/setup` novamente. Antes de **Save and continue**, uma configuração incompleta fica guardada por no máximo 12 horas e recomeça ao executar o comando de novo. Depois disso, tudo o que você escolheu está salvo e `/setup` abre a lista.
