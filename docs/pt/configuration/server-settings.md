---
description: Todas as configurações do servidor, no Discord e no site, e em qual aba cada uma fica.
---

# Configurações do Servidor

As mesmas configurações do servidor existem em dois lugares. No Discord, ficam em `/configure server`. No site, ficam na página **Settings**, em *Management*. O próprio bot leva à versão do site com o botão **Manage on Website**, para os oficiais alternarem entre os dois sem procurar o endereço.

```text
/configure server
/configure scheduler
```

<div class="quick-links">
  <a href="https://guildyapper.com/management/settings">Abrir as Configurações do Servidor</a>
</div>

As mudanças são salvas na hora e postadas no **canal de log** configurado do seu servidor, tanto as feitas no Discord quanto as feitas no site.

## Quem Pode Usar

Oficiais/admins com o cargo de oficial/admin configurado. No site, a página exige login com Discord e **acesso de oficial** no servidor selecionado. Use o seletor de servidor no cabeçalho da página para alternar entre seus servidores.

## Abas do Discord e Abas do Site

As abas não correspondem uma a uma. O site separa Yap e Schedulers em abas próprias, então as cinco abas do Discord viram sete no site.

| Aba no Discord | Aba no site |
| --- | --- |
| General | General, com o Yap em uma aba própria |
| Guild Tracker | Guild Tracker |
| Guild | Guild |
| Nodewar | Nodewar Signups |
| Waitlist | Waitlist & Automation |
| (dentro de `/configure scheduler`) | Schedulers |

<ScreenshotFigure
  src="/screenshots/configuration/web-settings.webp"
  alt="Página Settings do site na aba General"
  caption="A página Settings do site, aba General."
  maxWidth="900px"
/>

## General

A aba General (geral) trata da identidade do servidor:

- Tipo de servidor. **Guild / Node War** aqui é o tipo que o `/setup` chama de **Guild / Alliance**.
- Região.
- Cargo de oficial/admin.
- Cargo de membro.
- Canal de log.
- Perfil personalizado do bot (Premium): avatar, banner, apelido e bio próprios, configurados no Discord.

## Guild

A aba Guild (guilda) contém:

- Até **cinco** nomes de guilda para uma aliança: a guilda principal e mais quatro.
- Canal de férias.
- Canal de atualizações de perfil, que recebe posts de mudança de gearscore e um resumo mensal.
- O padrão de renomeação dos membros:

```text
{GUILD} {FAMILY} {CHARCLASS} {GS} {PARTY}
```

`{PARTY}` é o grupo (platoon) do membro.

O padrão precisa ter `{FAMILY}`; sem ele, muitos membros ficam com o mesmo nome. O `/configure server` e o site recusam um padrão sem ele, e a lista de verificação do `/setup` o marca com ⚠️.

O **canal de férias** é onde todo registro e cancelamento de férias é anunciado, venha do Discord ou do site. Sem ele, as férias continuam funcionando, só não são anunciadas. Veja [Férias](/pt/features/signups#ferias).

::: warning Salvar um Novo Padrão Renomeia Todos de uma Vez
Definir o padrão como `DISABLED` desliga a renomeação automática. Salvar qualquer outro padrão renomeia todos os membros imediatamente, não só os novos. No site, isso usa um botão **Apply** com confirmação.
:::

## Nodewar Signups

A aba Nodewar Signups (no Discord: Nodewar), das inscrições de Node War, contém:

- Canal de voz da Node War, usado para verificar quem está ausente da voz.
- Ordem de exibição das inscrições.
- Quais valores aparecem para cada membro. O nome de família sempre fica visível; se nada mais for selecionado, todos os valores aparecem.
- Sincronização automática dos nomes e cargos dos grupos.
- Se a prioridade aparece na inscrição.
- Inscrição automática pela disponibilidade (Premium). Sem Premium, a disponibilidade dos membros é apenas informativa e não cria inscrições automaticamente.
- Se uma troca de grupo precisa da aprovação de um oficial.

## Waitlist & Automation

A aba Waitlist & Automation (no Discord: Waitlist), da lista de espera e automação, define o modo da lista de espera, o critério de desempate, o modo justo e as notificações de movimentação. Tudo isso é explicado em [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority). No site, esta aba também tem **How signups fill (default)**, que define como as inscrições são preenchidas (por ordem de chegada ou por [draft](/pt/features/draft)), e **Set up signups**, que sugere um [preset](/pt/features/presets/).

**No-show penalty** (penalidade por no-show, Premium):

- É aplicada automaticamente quando um membro é marcado como No Show.
- Subtrai prioridade a cada ocorrência, e as ocorrências se acumulam.
- A duração pode ser de 1 a 60 dias.
- Envia uma DM ao membro afetado.

**Attendance watch channel** (canal de acompanhamento de presença, Premium): posta as penalidades por no-show aplicadas e também avisa sobre membros que estão em `Can't` ou `Undecided` há 7, 14 e 21 dias.

**Voice check** (verificação de voz, Premium): o card **Voice Check**, abaixo de No-Show Penalty, pinga os membros que se inscreveram com `Can` mas não estão na voz pouco antes da Node War. Uma linha do tempo define a primeira e a última verificação (1-15 e 1-5 minutos antes do início) e a frequência entre elas (a cada 1-3 minutos). Veja o funcionamento em [Presença](/pt/features/attendance#verificacao-de-voz).

<ScreenshotFigure
  src="/screenshots/configuration/waitlist-tab.webp"
  alt="Aba Waitlist & Automation com o modo da lista de espera e o critério de desempate"
  caption="A aba Waitlist & Automation no site."
  maxWidth="900px"
/>

## Guild Tracker

A aba Guild Tracker contém:

- Tipo de atualização: todas as guildas rastreadas, apenas PvP, apenas Node War ou postagem desativada.
- Canal de atualização.
- Filtro de guilda personalizado (até 30 guildas), enviado com `/configure guildfilter`. Veja os limites do filtro em [Guild Tracker](/pt/features/guild-tracker#filtro-de-guilda-personalizado).

## Yap

A aba Yap contém:

- Ativar ou desativar o Yap.
- Bloquear todas as menções em novos yaps (mais rígido que o bloqueio padrão de menções de cargo).
- Cooldown personalizado. O padrão é 3 minutos; `0` volta ao padrão.

## Schedulers

A aba **Schedulers** (agendadores) do site equivale ao `/configure scheduler`. Os dois agendadores de lembrete são gratuitos; postagem automática de inscrições, fechamento, anúncios de Node War e verificações de inatividade são Premium. Os agendamentos Premium existentes continuam visíveis depois que a assinatura termina e ainda podem ser desativados. Veja em [Agendadores](/pt/bot/schedulers) o que cada um faz.

## Logs do Servidor

Os oficiais podem abrir **Management → Logs** no site para ver quem mudou o quê no servidor: membros, inscrições, configurações, agendadores, Premium e problemas do bot. Os registros vêm do bot, do site e das automações. Você pode filtrá-los, ligar **Auto-refresh** (atualização automática) e exportar os registros filtrados em CSV. O canal de log no Discord continua funcionando como antes.

## No Site

### Seletores de Cargo e Canal

As listas de cargos e canais são carregadas ao vivo do seu servidor do Discord pelo bot. Os cargos mostram a cor do Discord, e os canais mostram a categoria. Se o bot não puder ser alcançado, a página mostra um aviso e os seletores ficam temporariamente desativados. Todo o resto continua funcionando.

### Configurações que Acionam o Bot

Algumas configurações fazem mais do que guardar um valor:

- **Server type** (tipo de servidor): a mudança sincroniza de novo os slash commands do servidor. Mudar para *Guild / Node War* também cria as configurações de classe e os grupos padrão.
- **User rename mode** (renomeação de membros): aplicar um novo padrão renomeia todos os membros registrados.

### Configurações Premium

As configurações que precisam do GuildYapper Premium têm a etiqueta **🔒 Premium**, como no bot:

- Perfil personalizado do bot (configurado no Discord com `/configure server`).
- DMs de movimentação da lista de espera.
- Penalidade automática por no-show, incluindo prioridade da penalidade, duração, DMs e o canal de acompanhamento de presença.
- Pings da verificação de voz antes da Node War.
- Inscrição automática em Node War pela disponibilidade (pode ser ligada em qualquer servidor, mas só funciona com Premium).

Em servidores gratuitos, esses controles ficam bloqueados. Execute `/premium` no Discord para mais detalhes ou veja [Premium](/pt/premium).

## Problemas Comuns

### Comandos desapareceram

Verifique o tipo de servidor na aba General. A sincronização de comandos do Discord depende do tipo de servidor atual.

### As abas Guild, Nodewar, Waitlist e Schedulers estão desativadas

Essas abas só valem para servidores **Guild / Node War**. Mude antes o tipo de servidor na aba General.

### Os seletores de cargo e canal mostram "Bot offline"

O bot não pôde ser alcançado para listar os cargos e canais do seu servidor. Verifique se o bot está online no seu servidor do Discord e recarregue a página.

### O Guild Tracker está desabilitado

Verifique a região e a aba Guild Tracker. O Guild Tracker é suportado apenas para EU, NA e SA; o site mostra um aviso quando a região configurada não é suportada.

### Mensagens Yap mencionam everyone

Ative o bloqueio de menções na aba Yap (no Discord: General). Menções de cargo são bloqueadas por padrão; a opção mais rígida bloqueia todas as menções em yaps recém-adicionados.
