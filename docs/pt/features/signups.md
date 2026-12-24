---
description: Como as inscrições funcionam em servidores Guild / Aliança, da criação do evento à lista de espera e aos resultados.
---

# Inscrições

As inscrições são o fluxo central de eventos para servidores Guild / Aliança. Elas permitem que oficiais criem eventos, membros informem a presença, e a liderança gerencie listas de espera, grupos (platoons), gráficos, resultados e links de pontuação.

<div class="quick-links">
  <a href="https://guildyapper.com/management/signups">Inscrições no Site</a>
  <a href="/pt/events/platoons">Grupos e Cargos de Função</a>
  <a href="/pt/events/waitlist-and-priority">Lista de Espera e Prioridade</a>
  <a href="/pt/features/attendance">Presença</a>
  <a href="/pt/features/scores">Pontuações</a>
</div>

## O que Faz

- Cria inscrições de eventos de Node War, GvG, Guild League e personalizados.
- Rastreia estados de presença como Can, Waiting, Undecided, Can't, Vacation e No Show.
- Permite que oficiais atualizem caps, detalhes, participantes, resultados e gráficos.
- Suporta listas de espera e movimentações automáticas baseadas nas regras do servidor.
- Conecta a presença no evento ao gerenciamento no site e às sessões de pontuação.

## Quem Pode Usar

Os membros geralmente podem responder às inscrições. Oficiais/admins criam e gerenciam inscrições.

## Permissões e Configuração Necessárias

- Tipo de servidor Guild / Aliança.
- Cargo de membro configurado.
- Cargo de oficial/admin configurado.
- Nomes de guildas configurados para registro de guilda/aliança.
- Canal de voz opcional da Node War para verificar quem está ausente da voz.
- Grupos opcionais configurados através de `/configure parties`.

## Criar uma Inscrição de Node War

```text
/signup nodewar date:19.05.2026 max-attendance:55 server:Mediah 1
```

As opções de inscrição de Node War incluem:

| Opção | Obrigatório | Significado |
| --- | --- | --- |
| `date` | Sim | Data do evento. |
| `max-attendance` | Sim | Número máximo interno de membros confirmados. |
| `visible-attendance` | Não | Cap mostrado publicamente quando quiser que seja diferente do máximo interno. |
| `server` | Não | Servidor ou localização no jogo. |
| `info` | Não | Detalhes extras mostrados na inscrição. |
| `skip-streak` | Não | Exclui esta inscrição da lógica de sequência de lista de espera e do modo justo. |
| `role` | Não | Cargo para mencionar ao postar. |

::: tip Presença Visível
Use a presença visível quando seu cap interno e o alvo público são diferentes. Por exemplo, você pode internamente permitir overflow enquanto mostra um alvo mais limpo aos membros.
:::

<ScreenshotFigure
  src="/screenshots/signups/discord-nodewar-signup.webp"
  alt="Mensagem de inscrição de Node War no Discord com detalhes, lista de espera, grupos e botões"
  caption="Uma inscrição de Node War no Discord: detalhes, listas de indecisos, não pode e em espera, grupos e os botões dos membros."
  maxWidth="560px"
/>

## Criar uma Inscrição de GvG

```text
/signup gvg date:19.05.2026 time:20:00 max-attendance:40 enemy-guild:GuildaInimiga match-type:Ranked
```

As inscrições de GvG incluem uma guilda inimiga e um tipo de partida.

| Tipo de partida | Significado |
| --- | --- |
| Ranked | Conta como GvG ranqueado para as páginas de Guild Wars do GuildYapper. |
| Practice | Útil para scrims ou lutas de treino. |

::: warning GvG Ranqueado Precisa de Sua Guilda Configurada
Para inscrições de GvG ranqueado, certifique-se de que os nomes das suas próprias guildas estejam configurados em `/configure server`.
:::

## Guild League

A Guild League tem comando, ações de oficiais e páginas públicas de partidas próprios. Veja [Guild League](/pt/events/guild-league).

## Criar uma Inscrição Personalizada

```text
/signup custom type:Treino date:19.05.2026 time:20:00 max-attendance:30
```

Use inscrições personalizadas para treinos, reuniões ou outros eventos que ainda precisam de rastreamento de presença.

::: info Tamanho de Grupo Personalizado
Inscrições personalizadas e de GvG podem usar um tamanho de grupo personalizado. Se nenhum tamanho personalizado for definido, o GuildYapper usa o comportamento normal de inscrição.
:::

Toda inscrição usa um perfil de inscrição, que decide os grupos e cargos de função que ela oferece. Veja [Tipos de Evento e Perfis de Inscrição](/pt/features/signup-profiles) para os perfis, [Grupos e Cargos de Função](/pt/events/platoons) para como um grupo é montado, [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority) para como a prioridade decide quem ganha uma vaga e o [Platoon Builder](/pt/events/platoon-builder) para montar a composição de um evento no site.

## Estados de Presença

| Estado | Significado |
| --- | --- |
| Can / Attending (confirmado) | O membro quer participar e atualmente tem uma vaga. |
| Waiting (aguardando) | O membro quer participar, mas está na lista de espera. |
| Undecided (indeciso) | O membro ainda não fez uma escolha clara. |
| Can't (não pode) | O membro não pode participar. |
| Vacation (férias) | O membro está ausente. Definido automaticamente a partir de férias registradas. |
| No Show (não compareceu) | Estado marcado pelo oficial para presença perdida. |

## Férias

Os próprios membros registram seus períodos de ausência. As inscrições cuja data cai dentro das férias marcam o membro como **Vacation** em vez de contar como no-show, inclusive as que já estavam abertas quando as férias foram registradas.

- **Várias ao mesmo tempo.** Um membro pode planejar mais de um período de férias com antecedência; registrar um segundo não substitui o primeiro.
- **Cancelamento.** Ao cancelar as férias, as inscrições que ainda estão por vir voltam para **Undecided**. As noites já perdidas continuam justificadas, então voltar antes nunca reescreve a presença que já aconteceu.
- **Motivo.** Opcional. Algumas guildas sempre pedem um, outras nunca.
- **Datas.** Dias inteiros. O primeiro e o último dia são cobertos por completo, e um único dia também vale: escolha a mesma data duas vezes.

### No Discord

O botão **Vacation** em uma inscrição e **Set Vacation** em `/member update` abrem o mesmo painel: o que está registrado, um botão **Add vacation** (adicionar férias) e uma lista para cancelar. Os oficiais abrem o mesmo painel para qualquer membro com `/configure member`.

Cada registro e cancelamento é postado no canal de férias do servidor (veja [Configurações do Servidor](/pt/configuration/server-settings#guild)).

### No Site

**Profile → Servers → Availability & vacation** para as suas próprias férias, e a linha do membro no **Roster** para os oficiais. A visualização do roster também mostra o histórico completo: férias passadas e canceladas, o motivo informado e quem registrou cada uma. As férias importadas de antes desse histórico existir aparecem como *Imported* e não têm motivo registrado.

## Gerenciando uma Inscrição

Os oficiais podem usar o menu de gerenciamento da inscrição e `/signup list`.

```text
/signup list
```

`/signup list` mostra todas as inscrições com canal, nome, data, resultado (**N/A**, **WON**, **LOST** ou **DRAW**), número de presentes e um **Id** numérico, cada uma com seu botão **Manage** (gerenciar). O rodapé soma o número de inscrições mostradas e a **presença média do servidor**.

O menu **Officer actions** abaixo da mensagem de inscrição tem:

| Ação | O que faz |
| --- | --- |
| Refresh message | Redesenha a mensagem de inscrição. |
| Run draft now | Apenas em uma [inscrição com draft](/pt/features/draft) que ainda não rodou. |
| Ping participants | Pinga os membros que você escolher pelo estado. Mais de 100 membros são divididos em várias mensagens. |
| Update attendance limits / Update details | Altera vagas, servidor, informações e afins. |
| Ping members not in voice | Veja [Verificação de Voz](/pt/features/attendance#verificacao-de-voz). |
| Move participants | Altera a presença de um ou mais membros. |
| Post roster | Posta no canal, em imagem, quem está dentro. |
| DM selected members | Envia mensagem direta aos membros. |
| Manage volunteers | Redefine as atribuições de voluntários. |
| Move extra members to waitlist | Membros acima do limite de presença voltam para a lista de espera. |
| Set result and close | Veja [Resultados das Guerras](#resultados-das-guerras). |
| Close signup / Open signup | Para ou permite novas respostas. |
| Enable / Disable streak protection | Decide se esta inscrição conta para a sequência de lista de espera do [modo justo](/pt/events/waitlist-and-priority#modo-justo). |
| Clear channel | Exclui as mensagens abaixo da inscrição. |
| Cancel event | Cancela o evento. |
| Export attendance | Envia a presença em um arquivo CSV. |

Um menu **Charts** (gráficos) mostra classes e especializações, distribuição de gearscore e presença por guilda.

<ScreenshotFigure
  src="/screenshots/signups/signup-management.webp"
  alt="Menu Officer actions aberto abaixo de uma inscrição de Node War no Discord"
  caption="Os oficiais conduzem a inscrição pelo menu Officer actions abaixo da mensagem."
  maxWidth="560px"
/>

## Resultados das Guerras

Uma guerra tem um só resultado. A inscrição, os envios de pontuação, as páginas da guerra no site e a mensagem de inscrição o compartilham, então mudá-lo em um lugar o muda nos outros.

Um resultado pode vir de:

- Um oficial: **Set result and close** no Discord, a edição do evento no site ou a edição do resultado de uma sessão de pontuação.
- Um envio de pontuação.
- O resultado padrão do [agendador de fechamento](/pt/bot/schedulers#fechamento-de-inscricoes).

Quando eles divergem:

| Situação | Resultado |
| --- | --- |
| Um oficial define ou muda o resultado | Vale a escolha do oficial, inclusive Draw (empate). Envios e o agendador nunca a substituem. |
| Chega um envio e ainda não há resultado, ou só o padrão do agendador | O resultado do envio é usado. |
| Um envio diz Draw e outro Won (vitória) ou Lost (derrota) | Vale Won ou Lost. |
| Um envio diz Won e outro Lost | O primeiro permanece. Os oficiais veem **Results disagree** na página da guerra. |
| Um envio não tem resultado escolhido | Ele assume o resultado da guerra. |

Os membros podem corrigir o resultado do próprio envio, mas não podem substituir um definido por um oficial.

Em um **GvG ranqueado**, os envios nunca mudam o resultado. Um oficial o define como Won ou Lost.

### No Discord {#resultado-no-discord}

**Set result and close** e o agendador de fechamento finalizam uma inscrição: a mensagem vira o card de resultado com um GIF, e o card é atualizado se o resultado mudar depois.

Uma inscrição que não foi finalizada mantém o roster e mostra o resultado no status, por exemplo **Closed · Won**. Se um resultado chega mais de cerca de 12 horas depois do início, a mensagem fica como está. O site mostra o resultado atual.

Para limpar um resultado, escolha **Undefined** em **Set result and close**. Isso reabre a inscrição. **Open signup** em uma inscrição finalizada também limpa o resultado.

## Gerenciamento de Inscrições no Site

Abra as [Inscrições no Site](https://guildyapper.com/management/signups) para uma visualização maior dos eventos. A página é para oficiais, que podem navegar pelas inscrições, abrir um evento, inspecionar participantes, atualizar presença, mover membros e trabalhar com atribuições de grupos.

<ScreenshotFigure
  src="/screenshots/signups/website-signups.webp"
  alt="Página Signups do site com cards de eventos e filtros"
  caption="Cada evento em um card, com presença, perfil e um atalho para o Platoon Builder."
  maxWidth="900px"
/>

Os detalhes do evento têm atalhos de teclado: `/` leva à busca, `a` marca o membro selecionado como Can, `w` o marca como Waiting e `Esc` limpa a seleção. Três opções controlam a visualização: anunciar a mudança e enviar DM aos participantes (Premium) valem para toda mudança de presença, e a opção **priority badges** mostra a prioridade ao lado de cada membro. Veja em [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority) como essa prioridade é calculada.

Todo evento também tem um botão **VODs**. Veja [Revisões de VOD](/pt/features/vod-reviews).

<ScreenshotFigure
  src="/screenshots/signups/website-signup-detail.webp"
  alt="Detalhes do evento no site com presença, painel do draft e lista de membros"
  caption="Os detalhes do evento no site: contagem de presença, painel do draft e lista de membros."
  maxWidth="900px"
/>

## Problemas Comuns

### Um membro não está listado corretamente

Peça ao membro para atualizar seu perfil:

```text
/member update
```

### A ordem da lista de espera parece inesperada

Verifique o modo da lista de espera, prioridade de classe, prioridade do membro, prioridade do grupo, modo justo e configurações de overflow do grupo. Veja [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority).

### A mensagem de inscrição foi excluída

Use `/signup list`, abra **Manage** e reposte a inscrição se a mensagem original não puder ser encontrada.

### Membros não estão recebendo DMs

As ações de mensagem direta requerem Premium para alguns fluxos, e os membros devem permitir DMs.
