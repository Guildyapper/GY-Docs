---
description: "Grupos (platoons) e cargos de função: como um servidor define seus grupos no jogo e as etiquetas que os membros recebem nas inscrições."
---

# Grupos e Cargos de Função

Um **grupo** é um grupo dentro do jogo. No bot e no site ele aparece como **platoon**. O grupo padrão (Main) está sempre disponível e não pode ser removido. A ordem dos grupos na lista é a ordem em que eles aparecem na inscrição.

```text
/configure parties
```

## Quem Pode Usar

Oficiais/admins configuram grupos e cargos de função. Os membros veem a própria atribuição nas inscrições.

## Configurações do Grupo

| Configuração | O que faz |
| --- | --- |
| Name | Nome exibido nas inscrições e nas visualizações de grupos. |
| Discord role | Cargo do Discord usado para identificar ou atribuir os membros daquele grupo. |
| Priority | Adiciona prioridade aos membros daquele grupo. |
| Exclude class | Os membros deste grupo não recebem prioridade de classe e não contam para limites de classe. Útil para Defense ou grupos de utilidade. |
| Size | Máximo de membros em um grupo antes de o overflow (excedente) entrar em ação. |
| Overflow | `SPLIT`, `OVERFLOW` ou `LIMIT`. |
| Target | Quantos membros você quer no grupo. Abaixo disso, a inscrição pode pedir voluntários. |
| Fill first | Só no site. Quando abre uma vaga, quem espera por este grupo entra antes de todos os outros até o alvo ser atingido. |
| Limits | Só no site. Regras como "no máximo 6 membros". Veja [Limites](/pt/events/waitlist-and-priority#limites). |

<ScreenshotFigure
  src="/screenshots/parties/platoon-config.webp"
  alt="Aba Platoons com as configurações de cada grupo"
  caption="A aba Platoons do site corresponde ao /configure parties."
  maxWidth="900px"
/>

## Tipos de Overflow

| Overflow | Comportamento |
| --- | --- |
| `SPLIT` | Divide um grupo grande em subgrupos iguais, como Main 1 e Main 2. |
| `OVERFLOW` | Mantém o grupo no cap e move os membros extras para o grupo padrão. |
| `LIMIT` | Mantém o grupo no cap e deixa os membros em excesso na lista de espera. |

::: tip SPLIT É Melhor para Grupos Grandes e Flexíveis
Use `SPLIT` quando um grupo pode se tornar vários grupos equilibrados. Use `LIMIT` quando um grupo é realmente limitado.
:::

## Como Funcionam os Grupos Divididos

Quando um grupo usa `SPLIT`, o GuildYapper tenta criar subgrupos organizados:

1. Os membros fixados em um subgrupo são colocados primeiro.
2. Os subgrupos ficam com tamanhos tão iguais quanto possível.
3. Funções especiais como BSR, PA e Shai são distribuídas entre os subgrupos quando possível.
4. Classes e gearscore são equilibrados como melhoria secundária.
5. Pouco antes da guerra, os membros ficam onde estão.

O [Platoon Builder](/pt/events/platoon-builder) mostra o resultado com o motivo de cada membro e permite que os oficiais definam, para um evento, o número de subgrupos, o tamanho deles e os bloqueios.

Exemplo: se Main tem um limite de 20 e há 44 membros confirmados, ele pode se tornar Main 1, Main 2 e Main 3.

::: warning Índice de Grupo Forçado
Se um oficial força um membro para Main 2 em um evento, o GuildYapper trata isso como intencional e não o move só para deixar a conta mais bonita. Se Main 2 não existir, por exemplo porque basta um grupo, o membro é colocado normalmente e o Platoon Builder mostra um aviso.
:::

## Cargos de Função

Os cargos de função (function roles) são **etiquetas de inscrição, não cargos do Discord**. Cada um tem um emoji, uma prioridade opcional, exclusão de classe e [limites](/pt/events/waitlist-and-priority#limites) opcionais. O GuildYapper já vem com Elephant Rider, Shotcaller e BSR Target. Um cargo de função é atribuído globalmente como padrão do membro e pode ser substituído em cada perfil.

Os cargos de função também são criados e editados em `/configure parties`, ou na aba Roles do site.

<ScreenshotFigure
  src="/screenshots/parties/function-roles.webp"
  alt="Aba Roles com a lista de cargos de função, emoji, prioridade e limites"
  caption="Os cargos de função têm emoji, prioridade e limites opcionais, e são atribuídos aos membros."
  maxWidth="900px"
/>

## Atribuindo Membros

O grupo e o cargo de função de um membro podem ser globais ou substituídos em cada perfil. No site, arrastar um membro para um grupo muda a atribuição global dele. Um ponto no card indica que aquele perfil substitui o padrão do roster.

Para configurar a atribuição de um membro no Discord:

```text
/configure member member:@Membro
```

Pressione **General Settings** para preencher este formulário:

| Campo | O que faz |
| --- | --- |
| Party | Define o grupo do membro. |
| Party Index | Força o membro em um subgrupo, por exemplo `2` para Main 2. |
| Party Leader | Marca o membro como líder de grupo (🔵). |
| Member Priority | Define a prioridade pessoal do membro. |
| Custom Emoji (Premium) | Um emoji mostrado ao lado do membro nas inscrições. |

O mesmo painel tem os botões **Function Roles** (cargos de função), **Set Vacation** (registrar férias) e **View Attendance** (ver presença).

Para montar a composição de um evento específico em vez do padrão do servidor, use o [Platoon Builder](/pt/events/platoon-builder).

## Movimentações Temporárias e Permanentes

O Platoon Builder do site e as ações de gerenciamento do Discord lidam com dois tipos de movimentação:

| Tipo de movimentação | Use quando |
| --- | --- |
| Temporária, só no evento | Você quer mover o membro apenas na inscrição atual. |
| No roster do servidor | Você quer mudar o grupo padrão do membro para as próximas inscrições. |

<ScreenshotFigure
  src="/screenshots/parties/platoon-builder.webp"
  alt="Platoon Builder com a lista de participantes, o resumo da composição e os detalhes do membro"
  caption="O Platoon Builder cuida das movimentações temporárias e permanentes de um evento."
  maxWidth="900px"
/>

## Onde Ir a Seguir

Veja [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority) para saber como a prioridade do grupo se combina com a de classe, a individual e a de sequência de lista de espera. O [Glossário](/pt/reference/glossary) explica outros termos do GuildYapper e do Black Desert usados nesta documentação.
