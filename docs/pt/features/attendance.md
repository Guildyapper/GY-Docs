---
description: "Como o GuildYapper registra a presença nos eventos e dá aos oficiais o histórico de participação."
---

# Presença

A presença rastreia como os membros respondem aos eventos e dá aos oficiais uma forma de revisar a participação ao longo do tempo.

<div class="quick-links">
  <a href="https://guildyapper.com/management/signups">Inscrições no Site</a>
  <a href="/pt/features/signups">Inscrições</a>
  <a href="/pt/bot/members-and-roster">Membros e Roster</a>
</div>

## O que Faz

- Mostra presença pessoal.
- Mostra presença de membros para oficiais.
- Fornece visões gerais de presença do servidor.
- Exporta presença para CSV.
- Permite que oficiais atualizem manualmente os estados de presença nas inscrições.
- Alimenta resumos de roster e visualizações de detalhes de membros.

## Quem Pode Usar

Os membros podem ver sua própria presença. Oficiais/admins podem ver a presença de membros e do servidor, exportar arquivos CSV e atualizar presença de eventos.

## Permissões e Configuração Necessárias

- Tipo de servidor Guild / Aliança.
- Cargo de membro para visualizações de membros.
- Cargo de oficial/admin para visão geral, exportação e visualizações de membros.
- Histórico de inscrições existente.

## Comandos do Discord

```text
/attendance me
/attendance member member:@Membro
/attendance overview
/attendance export
```

| Comando | Uso |
| --- | --- |
| `/attendance me` | Ver sua própria presença. |
| `/attendance member` | Ver a presença de um membro. |
| `/attendance overview` | Ver uma visão geral da presença do servidor. |
| `/attendance export` | Exportar a presença para CSV. |

A visão geral pode ser postada publicamente, mas o botão de exportação dela só funciona para oficiais.

Opções úteis:

| Opção | Usada em | Significado |
| --- | --- | --- |
| `range` | overview, export, me, member | Olha para trás pelos últimos X dias. |
| `guild` | overview, export | Filtra por nome de guilda. |
| `member` | member, export | Mostra ou exporta um membro. |
| `private` | overview, export | Mantém a resposta visível apenas para você. |

::: tip Mantenha as Exportações Privadas
As exportações CSV podem incluir dados de presença em nível de membro. Use a opção `private` a menos que queira intencionalmente que seja visível.
:::

## Visualizações de Presença no Site

A presença é mostrada dentro das ferramentas de inscrição e roster:

- Visualização detalhada da inscrição: estados de presença atuais e visualização de grupos (platoons).
- Card de detalhes do membro: detalhamento de presença e histórico recente.
- Página de roster: resumos de presença entre membros, além das abas **Weekdays** e **Date log**.
- **Profile → Servers**: seu próprio histórico de presença.

### Quem Falta em Quais Dias

Os oficiais têm três abas na página [Roster](https://guildyapper.com/management/roster):

| Aba | O que mostra |
| --- | --- |
| Members | O roster, com etiquetas de presença como reliable (confiável) ou dropped off (parou de participar). |
| Weekdays | Uma linha por membro com a taxa de inscrição por dia da semana, para ver quem pula certos dias ou só aparece no siege. |
| Date log | Uma linha por membro e uma coluna por noite de guerra. |

As duas visões de presença seguem a busca e os filtros do roster e podem ser exportadas em CSV.

<!-- Screenshot wanted: Adicione uma captura de tela de um detalhamento de presença de membro. Caminho sugerido: /screenshots/attendance/member-breakdown.webp -->

## Atualizações Manuais de Presença

Os oficiais podem mover membros entre estados como Can, Waiting, Can't, Vacation, No Show e Undecided. Veja [Estados de Presença](/pt/features/signups#estados-de-presenca). As atualizações também podem ser registradas no canal de log configurado.

::: info Presença e Pontuações
O histórico de presença pode se conectar a snapshots de pontuação quando as pontuações do evento são enviadas, tornando as visualizações de detalhes do membro mais úteis após as guerras.
:::

## Penalidade por No-Show

**Premium.** Quando ativada, o GuildYapper aplica uma penalidade automaticamente no momento em que um membro é marcado como No Show. Ela subtrai prioridade a cada ocorrência e se **acumula**: cada novo no-show soma mais uma penalidade às anteriores. A penalidade dura de **1 a 60 dias** depois da guerra perdida e pode enviar ao membro uma DM com o valor e a duração.

O efeito depende do modo da lista de espera:

- **Modo Custom Priority**: a penalidade é aplicada como prioridade negativa e reduz a prioridade efetiva do membro durante esse período.
- **Todos os outros modos**: o membro vai para o fim da lista de espera.

Veja em [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority) como funcionam a prioridade efetiva e o modo da lista de espera, e em [Configurações do Servidor](/pt/configuration/server-settings#waitlist-automation) como configurar o valor e a duração da penalidade.

## Canal de Acompanhamento de Presença

**Premium.** Um canal dedicado (Attendance watch channel) em que o GuildYapper posta as penalidades por no-show quando são aplicadas. O mesmo canal também avisa sobre membros que estão em **Can't** ou **Undecided** há **7, 14 e 21 dias**, para os oficiais agirem antes que isso vire um padrão.

Configure o canal nas [Configurações do Servidor](/pt/configuration/server-settings#waitlist-automation).

## Verificação de Voz

**Premium.** Nos minutos antes do início de uma Node War, o GuildYapper verifica quem se inscreveu com **Can** mas ainda não está na voz e pinga esses membros. Isso substitui pingar os ausentes à mão a cada minuto.

Como funciona:

- Cada verificação menciona todos os membros em **Can** que não estão no canal de voz. Membros na lista de espera, de férias, em **Can't**, **Undecided** ou marcados como no-show não são pingados, nem os que saíram do servidor.
- Cada nova verificação exclui a anterior, então o canal mostra uma só lista atual em vez de uma pilha de pings.
- Quando todos estão na voz, a última mensagem diz isso e as verificações param.
- Na última verificação, quem ainda está ausente é listado. Essa mensagem fica como registro de quem não apareceu.
- Estar em qualquer canal de voz ou palco conta como presente, exceto o canal AFK.
- Os pings são postados no canal da inscrição.
- Só inscrições de Node War são verificadas (isso inclui Siege). As [inscrições com draft](/pt/features/draft) são verificadas tendo o draft rodado ou não: enquanto ele não rodou, só contam os membros já **Confirmed**, não os que ainda estão **Available**.
- Os oficiais também podem fazer uma verificação à mão no menu de oficiais da inscrição, com **Ping members not in voice**. Ela posta a mesma mensagem, substitui o ping anterior (automático ou manual) e, quando todos estão na voz, também encerra as verificações automáticas. O ping manual funciona em todos os servidores, não só nos Premium.

O card **Voice Check** no site (Settings, aba **Waitlist & Automation**) tem uma linha do tempo em vez de campos de número. Arraste o marcador da primeira verificação para definir quando elas começam (1-15 minutos antes da Node War) e o da última para definir a verificação final (1-5 minutos antes). A primeira sempre fica antes da última. Abaixo da linha do tempo, escolha a frequência entre elas: a cada 1, 2 ou 3 minutos. O card mostra os horários resultantes.

| Configuração | Padrão | Intervalo | Significado |
| --- | --- | --- | --- |
| Voice check pings | Desligado | Ligado / Desligado | Liga o recurso no servidor. |
| First check (primeira verificação) | 10 minutos antes | 1-15 | Quando a primeira verificação acontece. |
| Last check (última verificação) | 2 minutos antes | 1-5 | Quando a verificação final acontece. |
| Time between checks (tempo entre verificações) | 2 minutos | 1-3 | O intervalo entre as verificações. Com os padrões, elas acontecem 10, 8, 6, 4 e 2 minutos antes do início. |

::: warning O Bot Precisa Ver os Canais
O bot precisa poder ver os canais de voz e escrever no canal da inscrição. Membros em um canal de voz que o bot não vê parecem ausentes.
:::

## Disponibilidade

Todo membro tem uma disponibilidade semanal registrada no perfil. Sem Premium, ela é apenas informativa: os oficiais podem vê-la, mas nada age sobre ela automaticamente. Com o Premium ativo, as inscrições de Node War usam essa disponibilidade para marcar o membro automaticamente como **Can** ou **Can't**.

A opção de inscrição automática fica nas [Configurações do Servidor](/pt/configuration/server-settings#nodewar-signups).

## Problemas Comuns

### A presença parece vazia

A presença precisa de histórico de inscrições. Crie e execute inscrições primeiro.

### Um membro diz que sua presença está errada

Abra a inscrição, verifique o estado do evento deles e atualize-o na visualização de gerenciamento se necessário.

### A exportação CSV não inclui o período esperado

Verifique a opção `range`. Ela significa "últimos X dias".
