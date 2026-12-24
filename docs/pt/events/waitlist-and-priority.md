---
description: Como a prioridade efetiva é calculada e como os membros da lista de espera ocupam as vagas abertas.
---

# Lista de Espera e Prioridade

O **grupo** (platoon) é uma das várias fontes que formam a prioridade efetiva de um membro. Esta página explica como essas fontes se somam, como o modo da lista de espera usa o resultado e como os oficiais verificam por que um membro conseguiu ou não uma vaga.

```text
/priority view
/configure class
/configure server
```

## Quem Pode Usar

Oficiais/admins configuram a lista de espera e a prioridade. Os membros são afetados por elas. `/priority view` é apenas para oficiais.

## Pilha de Prioridade

No modo de lista de espera Custom Priority, o GuildYapper soma quatro fontes para cada membro:

- Prioridade de classe, de `/configure class`.
- Prioridade de grupo, do grupo do membro.
- Prioridade de cargo de função, do cargo de função do membro.
- Prioridade pessoal, definida para cada membro.

::: info As Prioridades se Somam
Essas quatro fontes são somadas e formam a prioridade efetiva do membro. `/priority view` mostra exatamente esse número combinado para cada membro registrado.
:::

## Tipos de Classe Dinâmicos

```text
/configure class
```

A configuração de classe permite que os oficiais deem a uma classe/especialização uma prioridade e um tipo: `DEFAULT`, `PA`, `BSR` ou `SHAI`. O formulário tem estes campos:

| Campo | O que faz |
| --- | --- |
| Class | A classe que está sendo configurada. |
| Spec | Succession, Awakening ou Both (as duas). |
| Type | Tipo de classe: `DEFAULT`, `PA`, `BSR` ou `SHAI`. |
| Priority | Valor de prioridade dessa classe/especialização. |

As classes com tipo `PA`, `BSR` ou `SHAI` recebem um marcador na inscrição, para os oficiais as verem de relance, e são distribuídas entre os grupos divididos em vez de se concentrarem em um só. Para restringir quantos membros de um tipo entram, adicione um [limite](#limites).

**Reset ALL configs to default** (redefinir tudo) exclui todas as configurações de classe, com prioridade e tipo, e desliga os limites por tipo de classe. O bot pede confirmação antes, porque isso não pode ser desfeito.

::: tip Prioridade de Classe É uma Ferramenta de Planejamento
Use-a para expressar o que sua composição precisa, não como um julgamento permanente dos membros. Mantenha as prioridades compreensíveis para os oficiais.
:::

## Limites

Limites são regras como "no máximo 4 Shai" ou "de preferência no máximo 6 em Defense". Você os define no site, em [Signup Profiles](https://guildyapper.com/management/signup-profiles):

- na aba **Platoons**, para um grupo;
- na aba **Roles**, para um cargo de função;
- na aba **Classes**, para um tipo de classe ou um grupo de classes próprio (Premium), por exemplo "Rangers".

| Tipo | O que faz |
| --- | --- |
| at most (no máximo) | Teto rígido. Atingido o número, os demais membros correspondentes ficam na lista de espera. Oficiais ainda podem movê-los manualmente. |
| prefer at most (de preferência no máximo) | Teto flexível. Acima desse número, os membros correspondentes em espera perdem a prioridade que você informar. Só vale no modo de lista de espera Custom Priority. |
| at least (no mínimo) | Quando abre uma vaga e há menos confirmados que o mínimo, um membro correspondente da lista de espera entra primeiro. Nenhuma vaga fica reservada. |
| exactly (exatamente) | Mínimo e máximo com o mesmo número. |

Grupos só aceitam **at most** e **prefer at most**. Para um mínimo, use o **Target** do grupo com **Fill first**. Veja [Configurações do Grupo](/pt/events/platoons#configuracoes-do-grupo).

Um limite pode ser um número de membros ou uma porcentagem das vagas da inscrição. **at least** não tem efeito no modo de lista de espera Manual. Os limites nunca removem quem já está confirmado.

Servidores gratuitos podem ter 10 limites. O Premium remove esse teto e adiciona grupos de classes e limites separados para um único perfil de inscrição.

## Modos de Lista de Espera

O modo da lista de espera é configurado em:

```text
/configure server
```

| Modo | Significado |
| --- | --- |
| Default (padrão) | Quem se inscreveu antes entra primeiro. |
| Custom Priority (prioridade personalizada) | A prioridade efetiva mais alta entra primeiro. |
| Gearscore | O gearscore mais alto entra primeiro. |
| Random (aleatório) | As entradas são sorteadas. |
| Manual | O GuildYapper não move automaticamente os membros da lista de espera. |

Quando dois membros estão empatados, o critério de desempate da lista de espera decide entre eles: quem se inscreveu antes, ou sorteio.

## Modo Justo

O modo justo (fair mode) dá prioridade extra aos membros que ficaram na lista de espera em Node Wars anteriores. Os oficiais decidem quanta prioridade é adicionada por Node War na lista de espera, e uma opção define se `Can't` também conta como participação na lista de espera.

::: info Objetivo do Modo Justo
O modo justo ajuda os membros que ficam de fora do roster final repetidamente a ter uma chance melhor depois, enquanto os oficiais ainda mantêm no sistema as necessidades de classe e grupo.
:::

## Notificações de Movimentação

Quando um membro passa da lista de espera para confirmado, o GuildYapper pode anunciar isso no canal da inscrição e enviar uma DM ao membro (Premium). A janela de notificação define quantos minutos antes do evento isso vale; `0` significa notificar em toda movimentação, a qualquer momento.

## Verificando a Prioridade

```text
/priority view
```

`/priority view` é a ferramenta dos oficiais para responder "por que este membro entrou e aquele não". Ela tem três botões, e o rodapé mostra o cálculo exatamente assim:

```text
Individual + Party + Class + Function roles = Total Priority
```

| Botão | Mostra |
| --- | --- |
| Member list | Os membros registrados e a prioridade efetiva de cada um. |
| Config overview | Uma visão compacta de todas as prioridades de classe. |
| Get CSV | A configuração completa de prioridade em um arquivo CSV. |

<!-- Screenshot wanted: Adicione uma captura de tela do /priority view. Caminho sugerido: /screenshots/parties/priority-view.webp -->

## Movendo Excedentes para a Lista de Espera

Quando os caps mudam, os oficiais podem usar **Move extra members to waitlist** no menu Officer actions da inscrição. Isso é útil depois de reduzir um cap ou para arrumar uma inscrição que teve respostas Can demais.

## Problemas Comuns

### Uma divisão de grupos parece irregular

Verifique os índices de grupo forçados, os tamanhos dos grupos e a distribuição de funções especiais. O GuildYapper pode manter algumas atribuições estáveis mesmo que uma divisão perfeita exigisse movê-las.

### Um membro não saiu da lista de espera

Verifique o modo da lista de espera, o cap, os [limites](#limites), o status da inscrição, a prioridade e se o modo manual está ativado.

### Um membro continua voltando para o mesmo grupo

Ele pode ter uma atribuição permanente de grupo no servidor. Atualize-a no roster ou em `/configure member`.
