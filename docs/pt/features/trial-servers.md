---
description: "Como o modo Trial Server mantém um fluxo de candidatos separado de um Discord de guilda normal."
---

# Servidores de Trial

O modo Trial Server cria um fluxo dedicado do Discord para candidatos. É separado de um servidor Guild / Aliança normal.

```text
/setup
/trial signup
/trial configure
/trial end result:passed reason:Boa adequação trialee:NomeDeFamília
```

## O que Faz

- Cria cargos, categorias, canais de texto e canais de voz para trials.
- Posta um botão de inscrição de trial.
- Cria canais privados de trial para candidatos.
- Armazena histórico de trial.
- Permite que a equipe encerre trials como aprovado, reprovado ou desistência, no Discord ou no site.
- Arquiva canais de trial concluídos.
- Dá aos oficiais um quadro de trials no site com notas, lembretes, VODs e configurações.

## Quem Pode Usar

A equipe de trial usa o cargo TrialMaster/oficial. Os candidatos usam o botão de inscrição de trial e recebem acesso como Trialee.

## Permissões e Configuração Necessárias

- Um servidor Discord dedicado a trials.
- `/setup` executado como Trial Server.
- Permissões do bot para criar cargos, canais, categorias e convites. O convite padrão é recomendado; o convite com permissões mínimas geralmente precisa de trabalho manual de permissões para Trial Servers.
- Cargo TrialMaster/oficial e cargo Trialee configurados.

::: warning Use um Servidor Dedicado
A configuração de trial cria vários canais, cargos, categorias e permissões. Não execute a configuração do Trial Server no seu Discord principal da guilda, a menos que queira intencionalmente essa estrutura lá.
:::

## O que a Configuração Cria

| Tipo | Item criado |
| --- | --- |
| Cargo | `TrialMaster` |
| Cargo | `Trialee` |
| Categoria | `Staff` |
| Categoria | `Trialee` |
| Categoria | `Trials` |
| Categoria | `Archive` |
| Canal de texto | `signup` |
| Canal de texto | `trial-history` |
| Canal de texto | `staff` |
| Canal de voz | `Staff` |
| Canal de voz | `General` |
| Canal de voz | `GroupFights-1` |
| Canal de voz | `GroupFights-2` |

<!-- Screenshot wanted: Adicione uma captura de tela da estrutura gerada do Trial Server. Caminho sugerido: /screenshots/trials/generated-structure.webp -->

## Mensagem de Inscrição de Trial

Se a mensagem de inscrição for excluída ou você quiser postá-la novamente, use:

```text
/trial signup
```

A mensagem inclui um botão que os candidatos clicam para se inscrever em um trial.

## Mensagem de Abertura do Trial

A mensagem de abertura aparece em cada novo canal de trial. Edite-a no site em **Management > Trials > Settings > Welcome message**, com pré-visualização do Discord, ou no Discord:

```text
Apps -> Set Trial opening message
```

Os marcadores são preenchidos para cada trialee: `{user}`, `{family}`, `{class}`, `{gearscore}`, `{guild}` e `{vod}`. Links de imagem no texto viram uma galeria. Salvar uma mensagem vazia restaura o texto padrão.

## O Quadro de Trials

Os oficiais abrem **Management > Trials** no site. O quadro lista todos em trial, filtrados por Open, Overdue, Passed, Failed, Withdrawn ou All, com busca por nomes, classes e respostas.

Abra um trial para ver:

- as respostas da inscrição e há quanto tempo está em trial,
- trials anteriores do mesmo membro ("Returning"),
- **notas** que só os oficiais podem ler,
- um **lembrete** (amanhã, em 3 dias, na próxima semana ou uma data à sua escolha). O bot o posta no canal de lembretes quando chega a hora,
- os **VODs** enviados pelo trialee,
- os botões de decisão: Pass, Fail ou Withdrawn, cada um com motivo e feedback opcionais para o trialee.

Selecione vários trials abertos para decidi-los de uma vez (até 25 por vez). **Select the overdue ones** seleciona todos os trials atrasados.

Marque **Close quietly** para encerrar trials sem barulho: nada é postado, ninguém recebe mensagem nem é expulso e nenhum cargo muda, mas o canal do trial continua sendo arquivado, para não sobrar canal antigo. Use para limpar trials que nunca foram encerrados no Discord. Assim, até 200 trials podem ser encerrados de uma vez; os canais são arquivados em segundo plano e os que falharem mostram **Not synced** com o botão **Resync**.

Uma decisão é salva primeiro e depois executada no Discord: mensagem de resultado, expulsar ou manter e a DM opcional, arquivar o canal. Se o bot não puder ser alcançado, o trial mostra **Not synced** e um botão **Resync**.

Os trialees não se registram no site dos Trial Servers. A equipe com o cargo TrialMaster, a permissão de Administrador ou a posse do servidor recebe acesso ao quadro automaticamente.

## Configurações

Tudo abaixo fica em **Management > Trials > Settings** e exige permissão de oficial no servidor de trial.

| Configuração | O que faz |
| --- | --- |
| Signups open | Fecha o botão de inscrição e mostra sua mensagem no lugar. |
| Minimum gearscore | Avisa no modal os candidatos abaixo dele. |
| Signup modal | Edite, reordene, adicione ou remova as perguntas (no máximo cinco, o nome de família permanece). Listas de opções são suportadas. |
| Welcome message | A mensagem de abertura, com marcadores e pré-visualização. |
| Home server | Vincula seu servidor principal de guilda ou aliança, veja abaixo. |
| Overdue after (days) | Trials abertos há mais tempo que isso são marcados como atrasados. |
| Daily summary | Posta os trials atrasados uma vez por dia no canal de lembretes. |
| Reminder channel | Para onde vão os lembretes e o resumo. |
| When a trial ends | Expulsar ou manter o membro após aprovação e após reprovação ou desistência, e se o trialee recebe uma DM com o resultado e o feedback (desativado por padrão). |

Manter significa que o membro fica e perde apenas o cargo Trialee. Um trial com desistência segue a configuração dos trials reprovados.

## Servidor Principal e VODs

Os trials geralmente são avaliados pelo pessoal do servidor principal de guilda ou aliança. Vincule-o como **home server**:

- Seus oficiais recebem o quadro, podem ler as configurações e trabalhar nos trials, mas não podem alterar as configurações. Qualquer um dos lados pode desvincular.
- Cada trialee recebe um **link pessoal de envio de VODs** na mensagem de boas-vindas e na página **My trial**. Os VODs vão para a biblioteca de VODs do servidor principal e para o trial.
- Opcionalmente, um trialee aprovado recebe um convite de uso único para o servidor principal, dentro da DM de resultado (a DM precisa estar ativada).

Você precisa de permissão de oficial no servidor principal para vinculá-lo. Os links de envio deixam de funcionar quando o trial é decidido.

## Meu Trial

Os trialees veem seus próprios trials no site em **My trial** (`/trials`): o status, o resultado e o feedback, e o link de envio enquanto o trial está aberto. Eles nunca veem as notas.

## Encerrando um Trial

Use o quadro ou `/trial end` no Discord. No Discord, `result`, `reason` e `trialee` são obrigatórios e `feedback` é opcional.

```text
/trial end result:passed reason:Forte desempenho trialee:NomeDeFamília
/trial end result:failed reason:Não atendeu aos requisitos trialee:NomeDeFamília feedback:Trabalhe o posicionamento
/trial end result:withdrawn reason:Saiu do trial trialee:NomeDeFamília
```

Quando um trial termina, o GuildYapper registra o resultado, posta o desfecho, renomeia o canal com `-passed`, `-failed` ou `-withdrawn` e move o canal para uma categoria de Archive. Se necessário, cria outra categoria de Archive quando a atual estiver cheia.

::: warning Trials Reprovados Podem Remover o Membro
Por padrão, um trialee reprovado é expulso do servidor. Altere isso nas configurações (Keep) se quiser que ele fique. Certifique-se de que o trialee e o resultado selecionados estão corretos antes de decidir.
:::

## Problemas Comuns

### O botão de inscrição está ausente

Reposte-o:

```text
/trial signup
```

### Os canais de trial não são privados

Verifique as permissões dos cargos TrialMaster e Trialee, depois execute:

```text
/trial configure
```

### O histórico de trial não está sendo postado

Verifique o canal de trial-history configurado em `/trial configure`.

### Não vejo a página Trials

Você precisa de acesso de oficial no servidor de trial ou no servidor principal vinculado. A equipe de trial é adicionada automaticamente quando tem o cargo TrialMaster ou a permissão de Administrador, o que pode levar até 30 minutos após uma mudança de cargo.
