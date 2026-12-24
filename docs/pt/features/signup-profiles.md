---
description: Os perfis de inscrição que decidem quais grupos e cargos de função cada tipo de evento oferece.
---

# Tipos de Evento e Perfis de Inscrição

Os perfis de inscrição (signup profiles) são layouts reutilizáveis para diferentes tipos de evento: Construction Node War, Occupation Node War, Siege, Blue Battlefield, War of the Roses ou eventos personalizados. Um perfil decide quais grupos e cargos de função estão disponíveis em uma inscrição e pode dar a um membro uma atribuição diferente do padrão dele no roster.

```text
/configure parties
/configure profiles
/signup nodewar profile:Siege
```

<div class="quick-links">
  <a href="https://guildyapper.com/management/signup-profiles">Signup Profiles no Site</a>
  <a href="/pt/events/platoons">Grupos e Cargos de Função</a>
  <a href="/pt/events/waitlist-and-priority">Lista de Espera e Prioridade</a>
  <a href="/pt/bot/members-and-roster">Membros e Roster</a>
</div>

## O que Faz

- Guarda layouts de evento reutilizáveis, chamados perfis.
- Define quais grupos estão disponíveis em um perfil.
- Define quais cargos de função estão disponíveis em um perfil.
- Permite que os oficiais definam, por perfil, grupos e cargos de função diferentes para um membro.
- Permite que os oficiais escolham ou troquem o perfil usado por uma inscrição.
- Leva as prioridades de grupo, cargo de função, classe, pessoal e do modo justo para as decisões da lista de espera quando o modo Custom Priority está ativado.

::: info Compatível por Padrão
As novas inscrições de Node War usam o perfil padrão do servidor quando nenhum perfil é escolhido. O perfil padrão começa com todos os grupos existentes ativados, então os grupos de Node War se comportam como antes até que os oficiais o personalizem.
:::

## Quem Pode Usar

Oficiais/admins configuram perfis, grupos, cargos de função e atribuições de membros. Os membros veem apenas o layout resultante da inscrição e as próprias etiquetas.

A página Signup Profiles do site é apenas para oficiais. Os demais veem o cabeçalho da página, mas não podem gerenciar o conteúdo.

## Conceitos Principais

| Conceito | Significado |
| --- | --- |
| Profile (perfil) | Um layout com nome para um tipo de evento. Controla os grupos e cargos de função disponíveis. |
| Platoon (grupo) | Um grupo dentro do jogo, como Main, Defense, Flex ou Cannon. É configurado em `/configure parties`. |
| Main | O grupo padrão. Está sempre disponível e não pode ser removido de um perfil. |
| Function role (cargo de função) | Uma etiqueta de inscrição com emoji e prioridade opcional, como Flag Carrier, Shotcaller, Elephant Rider ou BSR Target. Não é um cargo do Discord. |
| Base assignment (atribuição base) | O grupo normal do membro no roster e as configurações dele. |
| Per-profile override (substituição por perfil) | Uma atribuição de grupo e cargo de função específica de um perfil, que substitui a atribuição base apenas nas inscrições que usam esse perfil. |

## Perfis Padrão

Todo servidor começa com cinco perfis do sistema:

| Perfil | Use para |
| --- | --- |
| Construction Nodewar | Node Wars de construção. É o perfil padrão inicial. |
| Occupation Nodewar | Node Wars de ocupação. |
| Siege | Guerras de siege. |
| Blue Battlefield | Eventos de Blue Battlefield. |
| War of the Roses | Eventos de War of the Roses. |

Os perfis do sistema podem ser renomeados, desativados, personalizados e definidos como padrão, mas não podem ser excluídos. Perfis personalizados exigem o GuildYapper Premium.

::: info A Ativação Não Afeta Inscrições Existentes
Ativar ou desativar um perfil muda apenas o que é oferecido para novas inscrições. As inscrições que já existem não são afetadas.
:::

<ScreenshotFigure
  src="/screenshots/parties/signup-profiles.webp"
  alt="Página Signup Profiles na aba Profiles"
  caption="Cada card de perfil lista os grupos e cargos de função que ele oferece."
  maxWidth="900px"
/>

## Cargos de Função

Os cargos de função são configurados em `/configure parties` ou na aba Roles do site. Eles não são cargos do Discord e não afetam as permissões do Discord.

Um cargo de função pode ter:

| Configuração | Significado |
| --- | --- |
| Name | Nome exibido para os oficiais, como Flag Carrier ou Shotcaller. |
| Emoji | Emoji mostrado ao lado dos membros atribuídos nas inscrições. |
| Priority | Prioridade extra para os membros com este cargo no modo Custom Priority. |
| Exclude class | Os membros com este cargo não recebem prioridade de classe e não contam para limites de classe. |
| Limits | Regras como "no máximo 1" para este cargo. Definidas no site. Veja [Limites](/pt/events/waitlist-and-priority#limites). |

Até 5 cargos de função são gratuitos. Mais de 5 exigem o GuildYapper Premium.

## Configurar no Discord

```text
/configure parties
```

Use para configurar os elementos básicos:

- Grupos: tamanho, overflow, alvo, ordem de exibição e prioridade do grupo.
- Cargos de função: emoji e prioridade.

Os [limites](/pt/events/waitlist-and-priority#limites) são definidos no site, não no Discord.

```text
/configure profiles
```

Use para configurar os perfis:

- Definir o perfil padrão das novas inscrições de Node War.
- Ativar ou desativar perfis.
- Escolher quais grupos estão disponíveis em cada perfil.
- Escolher quais cargos de função estão disponíveis em cada perfil.
- Abrir a página Signup Profiles do site para atribuições detalhadas de membros.

::: tip Perfis Só com Main
Não existe um modo separado para "desativar grupos". Se um perfil deve funcionar só com Main, deixe Main selecionado e desmarque todos os outros grupos.
:::

## Configurar no Site

Abra [Signup Profiles no site](https://guildyapper.com/management/signup-profiles).

A página tem cinco áreas de gerenciamento:

| Área | Uso |
| --- | --- |
| Profiles | Renomear perfis, mudar descrições, definir o perfil padrão, ativar/desativar perfis e escolher os grupos e cargos de função disponíveis. |
| Assign members | Arrastar membros para os grupos do perfil selecionado e atribuir cargos de função nele. |
| Platoons | Adicionar, editar, reordenar e remover grupos. Main não pode ser removido. |
| Roles | Adicionar, editar e remover cargos de função. O plano gratuito permite 5. |
| Classes | Definir prioridade de classe/especialização e tipos de classe, limites por tipo de classe e grupos de classes próprios (Premium). |

Você também pode definir atribuições por perfil na janela do membro, no roster. Deixar o grupo em `Base` significa que o membro mantém a atribuição normal do roster naquele perfil.

## Prioridade de Classe no Site

A aba **Classes** faz o mesmo que `/configure class`: adiciona, altera e exclui prioridades de classe/especialização e define o tipo (DEFAULT, BSR, PA, SHAI). Na mesma aba você define [limites](/pt/events/waitlist-and-priority#limites) por tipo de classe, por exemplo no máximo 4 Shai, e cria grupos de classes (Premium). **Reset class setup** exclui todas as prioridades de classe, devolve cada classe ao tipo padrão e desliga os limites por tipo de classe. O site pede confirmação antes.

## Usando um Perfil em uma Inscrição

Ao criar uma inscrição, a opção `profile` escolhe o layout:

```text
/signup nodewar date:25.06.2026 max-attendance:55 profile:Siege
/signup custom type:Treino date:25.06.2026 time:20:00 max-attendance:30 profile:Blue Battlefield
```

| Situação | Perfil usado |
| --- | --- |
| Opção `profile` definida | O perfil ativado que foi selecionado. |
| `profile` definido como `none` / No profile | Comportamento base, sem layout de cargos de função. |
| Node War sem `profile` | O perfil padrão do servidor. |
| Inscrição personalizada sem `profile` | Comportamento base personalizado, normalmente um único grupo Main, a menos que um perfil seja escolhido. |
| GvG | Os perfis são ignorados. |

Os oficiais também podem trocar ou limpar o perfil depois, pela ação Edit Details da inscrição no Discord ou pela janela de edição da inscrição no site.

::: warning Limpar um Perfil
Limpar o perfil de uma inscrição existente não aplica de novo o perfil padrão de Node War. A inscrição passa ao comportamento base até que um perfil seja selecionado outra vez.
:::

## Como as Atribuições São Resolvidas

Em uma inscrição com perfil, o GuildYapper decide o grupo de cada membro assim:

1. Usa a substituição do membro para aquele perfil, se existir.
2. Caso contrário, usa a atribuição base do membro no roster.
3. Se o grupo resultante não estiver disponível no perfil selecionado, coloca o membro em Main.

Os cargos de função funcionam do mesmo jeito: só os cargos disponíveis no perfil selecionado podem ser atribuídos nele, e o emoji e a prioridade só aparecem nas inscrições que usam esse perfil.

## Como a Prioridade Funciona

A prioridade afeta a entrada automática a partir da lista de espera quando o modo da lista de espera do servidor é Custom Priority (`customPriority`).

A prioridade efetiva pode incluir:

- Prioridade pessoal do membro.
- Prioridade do grupo.
- Prioridade de classe/especialização.
- Prioridade do cargo de função.
- Prioridade de sequência de lista de espera do modo justo.

Os [limites](/pt/events/waitlist-and-priority#limites) e o overflow `LIMIT` do grupo podem manter um membro na lista de espera ou reduzir a prioridade dele. Eles nunca removem membros já confirmados.

## O que Exige Premium

| Recurso | Gratuito | Premium |
| --- | --- | --- |
| Perfis do sistema | Incluído | Incluído |
| Perfis personalizados | Não disponível | Disponível |
| Cargos de função | Até 5 | Mais de 5 |
| [Limites](/pt/events/waitlist-and-priority#limites) | Até 10 | Ilimitados |
| Grupos de classes próprios | Não disponível | Disponível |
| Limites e tamanho, overflow e alvo de grupo próprios por perfil | Não disponível | Disponível |

## Problemas Comuns

### Um cargo de função não aparece em uma inscrição

Verifique se a inscrição tem um perfil, se o cargo está disponível nesse perfil e se o membro está atribuído ao cargo nesse perfil.

### Um membro está em Main em vez do grupo esperado

O membro pode não ter uma substituição para esse perfil, ou o grupo dele pode não estar disponível no perfil selecionado da inscrição. Ative o grupo no perfil ou atualize a substituição do membro.

### Uma inscrição parece ter o layout antigo

Talvez ela não tenha um perfil selecionado. Edite os detalhes da inscrição e escolha um perfil, ou defina o perfil desejado como padrão para as próximas inscrições de Node War.

### Um membro com cargo de função na lista de espera não entrou automaticamente

Verifique o cap da inscrição, o modo da lista de espera, os [limites](/pt/events/waitlist-and-priority#limites), o overflow `LIMIT` do grupo e as configurações de Custom Priority.
