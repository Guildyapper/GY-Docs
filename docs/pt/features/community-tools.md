---
description: "Anúncios de merc, o Merc Board, mensagens de verificação e atualizações de tierlist para servidores de Comunidade."
---

# Mercs e Verificação

Os servidores de comunidade recebem ferramentas de coordenação pública: posts de looking-for-merc, mensagens de verificação e atualizações de tierlist.

```text
/merc lf-signup
/verify post
/tierlist updates announce:false
```

## O que Faz

- Posta mensagens de looking-for-merc (procura-se merc).
- Lista os anúncios de merc no Merc Board do site.
- Posta mensagens de verificação.
- Mostra ou anuncia atualizações de tierlist.

Para recrutar, veja também as [Guild Pages](/pt/features/guild-pages).

## Quem Pode Usar

Os comandos do bot são para servidores de Comunidade. Postar a mensagem de merc e a de verificação exige o cargo de oficial. O [Merc Board](#merc-board) no site funciona para qualquer pessoa logada com Discord.

## Permissões e Configuração Necessárias

- Tipo de servidor Comunidade.
- Cargo de oficial para ações de postagem.
- Região selecionada durante a configuração.

## Posts de Merc

Use posts de merc quando uma comunidade quer coletar jogadores procurando vagas de merc.

```text
/merc lf-signup
```

Um oficial executa o comando uma vez no canal. Ele posta uma mensagem com o botão **Post Ad**. Os jogadores pressionam o botão, escolhem hoje ou amanhã e conferem o nome de família, o gear score e a classe. Depois podem editar ou excluir o anúncio pelos botões dele.

Para postar um anúncio, o jogador precisa de um perfil GuildYapper na região do servidor. Ele o cria com `/member update` em um servidor Guild / Aliança que usa o GuildYapper.

Os anúncios são excluídos do canal cerca de uma hora depois do início da guerra.

## Merc Board

O [Merc Board](https://guildyapper.com/merc) no site reúne em um só lugar os anúncios de merc da sua região, incluindo os postados pelo bot. Ele fica no menu **Wars** e exige login com Discord.

**Procurando um merc**

- Escolha um dia ou filtre por classe, gear score e equipamento capado ou não.
- O anúncio mostra a classe, o equipamento e a guilda do jogador. Se o nome de família tiver guerras no GuildYapper, mostra também quantas nos últimos 180 dias e o K/D.
- Oficiais de qualquer servidor GuildYapper podem mandar mensagem ao jogador no Discord a partir do anúncio.

**Oferecendo-se como merc**

1. Pressione **Advertise myself**.
2. Escolha o dia da guerra, até 7 dias à frente.
3. Confira o nome de família, a classe e o gear score. Eles vêm do seu perfil, assim como AP, AAP, DP e guilda.
4. Se quiser, adicione uma nota e pressione **Post ad**.

Você pode ter um anúncio por dia de guerra e 7 anúncios abertos no total. Postar de novo para o mesmo dia atualiza o anúncio. Os seus anúncios ficam no topo do Merc Board, onde você pode editá-los ou removê-los. Remover um anúncio também exclui a mensagem dele no Discord, se foi postado com o bot.

Um anúncio criado no site fica apenas no Merc Board. Ele não é postado em um canal do Discord.

## Mensagem de Verificação

Poste a mensagem de verificação com:

```text
/verify post
```

Os membros que confirmarem recebem o cargo de membro escolhido no `/setup`, se você escolheu um.

## Atualizações de Tierlist pelo Discord

Os servidores de comunidade podem anunciar ou ver atualizações recentes de tierlist.

```text
/tierlist updates announce:false days:7
```

Os oficiais podem anunciar atualizações para um canal e opcionalmente mencionar um cargo.

## Problemas Comuns

### Não consigo publicar um anúncio no Merc Board

Você não tem um perfil GuildYapper naquela região. Execute `/member update` em um servidor que usa o GuildYapper, ou troque a região no topo do site.
