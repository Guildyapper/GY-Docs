---
description: "Como o GuildYapper acompanha perfis de membros, equipamento, classe/especialização e dados do roster no Discord e no site."
---

# Membros e Roster

As ferramentas de membros mantêm seu roster do GuildYapper utilizável: quem está registrado, qual classe/especialização eles jogam, sua guilda, equipamento, atribuição de grupo (platoon), histórico de presença, prioridade e snapshots de pontuação.

<div class="quick-links">
  <a href="https://guildyapper.com/profile">Perfil</a>
  <a href="https://guildyapper.com/management/roster">Roster</a>
</div>

## O que Faz

- Permite que membros atualizem seu próprio perfil.
- Permite que oficiais visualizem, classifiquem e filtrem o roster.
- Mostra detalhes do membro como GS, AP, AAP e DP, classe/especialização, guilda, grupo, presença e pontuações.
- Ajuda os oficiais a encontrar membros que ainda não se registraram.
- Suporta configuração de oficial para configurações individuais de membros, como prioridade, grupo e etiquetas de exibição nas inscrições.

## Quem Pode Usar

Os membros podem atualizar e visualizar suas próprias informações. Os oficiais podem gerenciar dados de membros e revisar visualizações de roster em todo o servidor.

## Permissões e Configuração Necessárias

- Cargo de membro configurado em `/configure server`.
- Cargo de oficial/admin configurado em `/configure server`.
- Nomes de guildas configurados se seus membros devem escolher de guildas conhecidas.
- Canal de atualização de perfil opcional para atualizações de equipamento e resumos mensais de mudanças de equipamento.

```text
/configure server
/configure member member:@Membro
```

`/configure member` abre um painel em que você define o grupo do membro, força um subgrupo, marca o membro como líder de grupo e define a prioridade individual. Veja todos os campos em [Atribuindo Membros](/pt/events/platoons#atribuindo-membros).

## Atualizações de Perfil de Membros

Um perfil começa com `/member update` no Discord. O site não cria um perfil do zero, só edita um que já existe. Depois disso, os membros devem mantê-lo atualizado pelo Discord ou pelo site.

```text
/member update
```

Os dados típicos de perfil incluem:

| Campo | Por que é importante |
| --- | --- |
| Nome de família | Usado em inscrições, roster, presença, pontuações e pesquisa. |
| Classe/especialização | Usado para exibição de inscrição, distribuição de classe, prioridade de classe e estatísticas. |
| Equipamento (GS, AP, AAP, DP) | Mostrado no roster como quatro valores separados, usado para ordenação e contexto do roster. |
| Guilda | Usado em filtros de roster, inscrições e visualizações de aliança. |
| Link do Garmoth | Dá aos oficiais e ao membro uma rota rápida para equipamentos detalhados. |
| Disponibilidade semanal | Registrada por membro; veja em [Disponibilidade](/pt/features/attendance#disponibilidade) como ela é usada. |

Um perfil é guardado por região: nome de família, equipamento e classe valem para a região selecionada no momento. Veja em [Regiões](/pt/getting-started/how-it-works#regioes) como as regiões do bot, do site e do perfil se relacionam.

::: tip Perfil no Site
A [página de Perfil](https://guildyapper.com/profile) geralmente é mais fácil para uma limpeza completa do perfil porque tem mais espaço do que um modal do Discord.
:::

<ScreenshotFigure
  src="/screenshots/members/profile-page.webp"
  alt="Página de perfil do membro"
  caption="A página de perfil no site."
  maxWidth="900px"
/>

## Listando Membros

Use `/member list` para um resumo do roster no Discord.

```text
/member list sorting:gearscore
/member list sorting:class
/member list sorting:guild
```

Você pode filtrar por guilda se o seu servidor tiver vários nomes de guildas configurados.

```text
/member list sorting:gearscore guild-filter:ExemploGuilda
```

Use `/member view member:@Membro` para ver o equipamento e o perfil de um membro. Membros só podem ver a si mesmos; oficiais podem ver qualquer um. Para quem já saiu, o comando mostra [o que o seu servidor guarda sobre a pessoa](#ex-membros) em vez do perfil.

## Distribuição de Classes

```text
/stats classes
```

`/stats classes` mostra a distribuição de classes do seu próprio servidor, ou seja, como os membros registrados se dividem por classe. É diferente da página pública [Class Statistics](/public-data/class-statistics) (em inglês), que reúne popularidade e desempenho de todo o GuildYapper, não do roster de um servidor.

É útil para os oficiais verificarem lacunas na composição ou excesso de uma classe antes de ajustar a prioridade em `/configure class`.

## Encontrando Registros Ausentes

Use `/member missing` quando quiser ver quem tem o cargo do Discord mas ainda não se registrou no GuildYapper.

```text
/member missing
/member missing role:@Membro
```

::: info Respostas Privadas
Muitos comandos de lista e visão geral incluem uma opção `private`. Use quando a saída for útil apenas para você ou para a equipe de oficiais.
:::

## Gerenciamento de Roster por Oficiais

A [página de Roster](https://guildyapper.com/management/roster) é o principal lugar para o trabalho de roster dos oficiais.

Os oficiais podem revisar, para cada membro:

- **GS, AP, AAP e DP** como quatro valores separados de equipamento, não um só número de gearscore.
- Um atalho para o link do Garmoth do membro.
- Atribuição de grupo e classe/especialização.
- Prioridade pessoal e fontes de prioridade.
- Porcentagem de presença e histórico de presença recente.
- Barras de presença por estado.
- Um snapshot de pontuação que identifica a fonte (Ikusa ou OCR do BDO).
- Inscrições recentes.

As abas **Weekdays** e **Date log** mostram quem se inscreve em quais noites de guerra. Veja [Presença](/pt/features/attendance#quem-falta-em-quais-dias).

É o mesmo painel de detalhes do membro usado pelo [Platoon Builder](/pt/events/platoon-builder#detalhes-do-membro).

<ScreenshotFigure
  src="/screenshots/members/roster-detail.webp"
  alt="Roster com os detalhes de um membro"
  caption="O roster e os detalhes de um membro."
  maxWidth="900px"
/>

## Ex-membros

A aba **Former** na [página de Roster](https://guildyapper.com/management/roster?view=former) lista todos que estavam registrados no seu servidor e não são mais membros, começando por quem saiu por último. Só oficiais podem abri-la.

Para cada pessoa você vê:

- Quando entrou e saiu, e o motivo da saída, se for conhecido (saiu do Discord, foi expulsa, banida ou perdeu o cargo de membro).
- O nome de família, a guilda e a classe que tinha ao sair.
- Guerras, abates, mortes, K/D, presença e VODs do seu servidor.
- A sua nota de oficial, que você ainda pode editar.

A aba usa a mesma tabela, os mesmos filtros e a mesma janela de detalhes do roster normal. As pontuações cobrem todas as eras, a menos que você escolha uma.

Equipamento, link do Garmoth, disponibilidade e outros dados do perfil ficam ocultos assim que a pessoa sai. Nada das guerras que ela joga em outros lugares é mostrado.

Uma data marcada com **~** é uma estimativa feita a partir da primeira ou última inscrição ou pontuação, porque entradas e saídas antigas não eram registradas. Pelo mesmo motivo, o motivo costuma aparecer como **Unknown** para quem saiu há mais tempo.

Quem volta aparece de novo no roster normal, com as pontuações antigas. Se sair outra vez, os dois períodos são listados.

No Discord, `/member view member:@Membro` mostra as mesmas datas, com as abas **Scores** e **Attendance**.

## Problemas Comuns

### Um membro está ausente das inscrições

Verifique se ele tem o cargo de membro configurado e concluiu `/member update` ou seu perfil no site.

### Um membro aparece na guilda errada

Peça a ele para atualizar o perfil ou peça a um oficial para editar o membro no roster.

### Oficiais não conseguem editar os dados do roster

Verifique o cargo de oficial/admin em:

```text
/configure server
```
