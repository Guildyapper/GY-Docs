---
description: A ferramenta do site para montar a composição de um evento, com mudanças planejadas e envio para o Discord.
---

# Platoon Builder

O Platoon Builder (construtor de grupos) é uma ferramenta do site para montar a composição de grupos de um evento específico. Abra-o pela página Signups: há um botão **Platoon Builder** no card do evento, na linha da lista de inscrições e nos detalhes do evento.

Esta página trata do construtor em si. Para saber como os grupos são configurados e como os membros recebem a atribuição padrão, veja [Grupos e Cargos de Função](/pt/events/platoons). Para saber como a prioridade decide quem ganha uma vaga, veja [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority).

<ScreenshotFigure
  src="/screenshots/parties/platoon-builder.webp"
  alt="Platoon Builder com a lista de participantes, o resumo da composição e os detalhes do membro"
  caption="Participantes e filtros à esquerda, resumo da composição e grupos à direita, detalhes do membro abaixo."
  maxWidth="900px"
/>

## Quem Pode Usar

O Platoon Builder é apenas para oficiais/admins. É uma ferramenta de gerenciamento.

## Os Mesmos Grupos do Discord

O construtor mostra os mesmos grupos, na mesma ordem, que a mensagem de inscrição no Discord. Uma linha de status acima do quadro informa se o Discord está atualizado, ainda atualizando ou se não pôde ser atualizado. Mudanças feitas em outros lugares, como equipamento novo ou troca de classe, chegam à mensagem de inscrição em cerca de um minuto.

Passe o mouse sobre o nome de um membro, ou selecione-o, para ver por que ele está naquele grupo. Os avisos acima do quadro listam tudo o que não pôde ser aplicado, como um membro fixado em um grupo que não existe.

## Número, Tamanho e Bloqueio dos Grupos

Nos grupos com overflow `SPLIT`, você pode ajustar um evento sem mexer nas configurações do servidor:

| Controle | Efeito |
| --- | --- |
| Add platoon / Remove platoon | Define o número de subgrupos deste evento. **Back to automatic** deixa a presença decidir de novo. |
| Size | Define quantos membros cabem em um subgrupo neste evento. |
| Lock | Mantém exatamente os membros mostrados. Ninguém é adicionado nem retirado automaticamente. |

Mover um membro para um subgrupo o **fixa** ali, o que aparece como uma nota curta abaixo do nome. Selecione o membro e use **Unpin for this war** (desafixar nesta guerra) para que o GuildYapper o posicione de novo. Fixar um membro nunca cria um grupo.

Se todos os subgrupos estiverem bloqueados, quem se inscrever depois aparece em **No platoon** (sem grupo), no construtor e no Discord.

## Mover e Trocar Pessoas

Arraste um membro (ou uma seleção de vários) para movê-lo:

| Solte em | Resultado |
| --- | --- |
| O quadro, vindo da lista de participantes | Marca o membro como **Can**. O grupo continua automático: ninguém fica fixado no grupo em que por acaso foi solto, então não há nada para voltar ao automático. |
| Um grupo, vindo de outro grupo | Move o membro para esse grupo, fixado nesta guerra. O rótulo diz o que vai acontecer, por exemplo **Move to Main 2**, e avisa quando o grupo já está cheio. |
| Outra pessoa | **Troca** as duas. Veja abaixo. |
| A lista de participantes | Move o membro para a lista de espera. |

O lugar de onde você arrasta fica esmaecido durante o movimento. Um grupo que não pode receber o membro, como aquele em que ele já está, mostra o cursor de "não permitido" em vez de parecer aberto.

**Troca (swap).** Solte um membro de um grupo sobre outro: a linha se acende com **Swap with** e o nome arrastado, e a barra no topo da lista mostra as duas pessoas e onde estão, por exemplo **Swap Niyah (Main 1) ⇄ Atteria (Main 2)**. Solte para trocar os lugares:

- Duas pessoas em grupos diferentes trocam de grupo.
- Uma pessoa em um grupo e outra na lista de espera também trocam: a que esperava passa a confirmada e entra naquele grupo, e a outra vai para a lista de espera. Nesse caso, segure **Shift** ao soltar, para que arrastar pessoas nunca tire alguém por acidente. Sem Shift, a barra mostra **Move to Can · hold Shift to swap with Atteria**.
- Duas pessoas no mesmo grupo, ou duas na lista de espera, não podem ser trocadas.
- Só uma pessoa arrastada faz troca. Uma seleção de várias é movida como descrito acima.

Com exatamente duas pessoas selecionadas, o botão **Swap the two** faz o mesmo sem arrastar. Se as duas não puderem ser trocadas, passe o mouse sobre o botão para ver o motivo.

Uma troca nunca muda quantas pessoas há em um grupo. No modo Planner, ela é uma única mudança pendente que você pode desfazer com `Ctrl+Z`, e segue a escolha de **Applies To** como qualquer outra movimentação.

## Pouco Antes da Guerra

A partir de 30 minutos antes do início, os membros ficam no próprio subgrupo para ninguém precisar trocar de grupo no jogo. No máximo, membros isolados são movidos para equilibrar tamanhos e especialistas. O número de grupos pode crescer, mas não diminui sozinho. Quando a presença cai bastante, o construtor oferece **Merge** (juntar), que remove o último subgrupo e move apenas os membros dele.

## Applies To (Onde a Mudança Vale)

Toda movimentação no construtor segue uma escolha em **Applies To**:

| Opção | Efeito |
| --- | --- |
| This signup (esta inscrição) | Muda o grupo do membro apenas neste evento. |
| Default party (grupo padrão) | Muda a atribuição fixa de grupo do membro, usada também em eventos futuros. |

É a mesma diferença entre temporário e permanente explicada em [Grupos e Cargos de Função](/pt/events/platoons#movimentacoes-temporarias-e-permanentes), na forma de um seletor que você ajusta antes de mover.

## Instant e Planner

O modo **Changes** controla quando uma movimentação passa a valer:

| Modo | Comportamento |
| --- | --- |
| Instant (imediato) | Cada mudança é gravada na hora. |
| Planner (planejamento) | As mudanças se acumulam em um contador de pendências e só valem quando você seleciona **Save**. **Discard all** descarta todas. |

::: tip Use o Planner para Grandes Reformas
Mude para o Planner antes de refazer uma composição grande. Você pode testar várias movimentações, ver o contador de pendências crescer e desistir de tudo com Discard all se o resultado não agradar, em vez de cada arraste valer na hora.
:::

## A Lista de Participantes

A lista (pool) mostra todos na inscrição, com busca e filtros por classe, grupo, status e guilda.

**Promote top by priority** promove vários membros da lista de espera de uma vez, começando pela maior prioridade efetiva. Veja [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority) para saber como essa prioridade é calculada.

## Lendo a Composição

O construtor resume a composição atual:

- Quantidade por classe.
- Quantidade por cargo de função.
- Quantidade de especialistas: BSR, PA e Shai.
- Presença.
- Por grupo: quão cheio está e o gearscore médio.

## Detalhes do Membro

Selecionar um membro abre um painel lateral feito para responder a uma pergunta: devo escolher esta pessoa hoje?

- **Etiquetas** abaixo do nome, as mesmas que o [Roster](https://guildyapper.com/management/roster) mostra (reliable, dropped off, no-shows, away, old gear e assim por diante), para que o painel e o roster nunca se contradigam. Passe o mouse sobre uma etiqueta para ver o que a justifica.
- **Uma linha de equipamento**: GS, AP, AAP e DP, o link do Garmoth e, abaixo, o grupo e a prioridade.
- **Disponibilidade**: uma frase como "Signed up for 7 of the last 8 wars" (inscrito em 7 das últimas 8 guerras), as últimas dez noites de guerra em uma faixa (inscrito, em espera, não pode, sem resposta, no-show, férias) e quando foi o último no-show.
- **Guerras recentes**: as últimas oito guerras com o K/D, o dano e os CCs do membro, a guilda inimiga que ele mais enfrentou (ou o principal adversário da guerra, quando o log dele não indica uma) e o resultado. As guerras em que ele ficou em espera ou faltou mostram apenas o status.
- **Comparação com a classe**: dano, CCs e K/D médios nas últimas seis guerras jogadas, em porcentagem acima ou abaixo da média da mesma classe no seu servidor nos últimos 90 dias.
- Botões para mover o membro para cada grupo e **Details** para abrir o perfil completo.

A disponibilidade mede em que o membro se inscreveu, não quem apareceu. Só os no-shows marcados por um oficial aparecem como no-show. Dano e CCs vêm das capturas de tela de pontuação enviadas, e a guilda inimiga vem do log do Ikusa, então guerras sem esses envios mostram um traço.

## Compartilhando o Resultado

| Ação | Resultado |
| --- | --- |
| Preview screenshot | Gera uma imagem da composição. |
| Send to Discord | Posta essa imagem no servidor. |

## Notificações

Duas opções controlam o que acontece quando a composição muda:

- Anunciar a mudança.
- Enviar DM aos participantes (Premium).
