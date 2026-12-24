---
description: Crie uma página pública para a sua guilda em guildyapper.com, com o histórico, os membros e o recrutamento.
---

# Guild Pages

Uma guild page é a página pública da sua guilda em `guildyapper.com/g/<region>/<guild-name>`, por exemplo `guildyapper.com/g/eu/example`. Seus oficiais a montam com blocos prontos e um tema: quem vocês são, o histórico de Node War, a semana de guerras, as pessoas que vocês querem destacar e como se candidatar. Qualquer pessoa pode abrir uma página publicada sem login.

<div class="quick-links">
  <a href="https://guildyapper.com/management/guild-page">Editor da Guild Page</a>
  <a href="/pt/features/guild-tracker">Guild Tracker</a>
  <a href="/public-data/tierlists">Tierlists (em inglês)</a>
  <a href="/pt/premium">Premium</a>
</div>

## O que Faz

- Dá à sua guilda um endereço público para usar em posts de recrutamento e no Discord.
- Preenche algumas partes sozinha com dados do GuildYapper, como número de membros, números de Node War e posições na Arena of Solare.
- Permite que os oficiais escolham quais blocos aparecem, em qual ordem e com qual visual.
- Mostra uma prévia com os seus números reais antes de qualquer coisa ficar pública.

A página é montada com blocos e temas fixos. Você não pode adicionar HTML ou CSS próprios, nem usar um domínio próprio.

## Quem Pode Usar

| Quem | O que pode fazer |
| --- | --- |
| Oficiais do servidor | Criar, editar, publicar, despublicar e excluir as páginas de guilda do servidor. |
| Qualquer pessoa | Abrir uma página publicada. Sem conta. |
| Quem estiver logado com Discord | Denunciar uma página publicada. |

## Permissões e Configuração Necessárias

- Você tem acesso de oficial naquele servidor e está logado no site.
- O nome da guilda está nos nomes de guilda do seu servidor (a aba **Guild** em [Configurações do Servidor](/pt/configuration/server-settings#guild)). Servidores de aliança podem criar uma página para cada uma das guildas.
- A região do servidor está correta. Ela faz parte do endereço da página.
- Membros suficientes do seu servidor são encontrados no roster oficial da guilda. Veja [Quem Pode Ter a Página de uma Guilda](#quem-pode-ter-a-pagina-de-uma-guilda).

## Quem Pode Ter a Página de uma Guilda

Cada guilda tem **uma página por região**. Adicionar o nome de uma guilda às configurações do servidor não prova que ela é sua, então o GuildYapper compara os membros do seu servidor com o roster oficial da guilda no jogo.

Para criar uma página:

1. **Membros suficientes do seu servidor estão no roster.** O número necessário é 30% do roster da guilda, mas nunca menos de 2 nem mais de 5.
2. **Você também está no roster.** O oficial que cria a página precisa estar na guilda.

Um membro conta quando é membro ativo do seu servidor do Discord, o [perfil no GuildYapper](/pt/bot/members-and-roster#atualizacoes-de-perfil-de-membros) dele tem o nome de família desta região e esse nome está no roster da guilda. O roster é o último que o GuildYapper leu, então quem entrou há pouco pode ainda não contar.

O roster vem dos mesmos dados de guilda do [Guild Tracker](/pt/features/guild-tracker), que cobre EU, NA e SA.

Ao publicar, é verificado de novo se o seu servidor ainda tem membros suficientes no roster. Para editar, você não precisa estar nele.

### Outro servidor tem a página da sua guilda

| Opção | Quando aparece | O que acontece |
| --- | --- | --- |
| **Take over** (assumir) | Seu servidor cumpre as regras acima e tem o direito mais forte. | A página passa para o seu servidor imediatamente. |
| **Request a review** (pedir uma análise) | Você não pode assumi-la por conta própria. | Você escreve uma mensagem curta e um admin do GuildYapper decide. |

Seu servidor tem o direito mais forte quando uma destas condições é verdadeira:

- O outro servidor não tem mais membros suficientes no roster.
- Seu servidor tem claramente mais membros no roster: pelo menos 5 a mais e pelo menos uma vez e meia o número do outro.
- Os dois números são próximos, e o mestre da guilda no jogo é um dos seus oficiais e não é um dos deles.

Depois de assumir uma página:

- Seu servidor recebe uma **página nova, não publicada**, com o layout padrão e o mesmo endereço. O conteúdo do outro servidor não é copiado.
- A página do outro servidor sai do ar. Aquele servidor a mantém como somente leitura e pode excluí-la ou retomá-la pelas mesmas regras.

### Seu servidor ainda não cumpre os requisitos

Se nenhum servidor tem a página e o seu não pode criá-la (poucos membros encontrados, você não está no roster ou a guilda não foi encontrada), escolha **Request access** (pedir acesso) e explique qual é a ligação do seu servidor com a guilda. Um admin do GuildYapper pode dar a página ao seu servidor. Uma página assim pode ser publicada sem a verificação do roster, mas um servidor com um direito claramente mais forte ainda pode assumi-la.

### Denúncias

Toda página publicada tem **Report this page** no final. Um admin do GuildYapper analisa as denúncias e pode tirar uma página do ar. Uma página retirada não é pública e não pode ser publicada até que o admin a restaure. Os oficiais ainda podem editá-la e ver o motivo no editor.

## Criar a Sua Página

1. Abra [Management → Guild Page](https://guildyapper.com/management/guild-page) e escolha o seu servidor.
2. Escolha **Create page** ao lado da sua guilda. Se o servidor tem uma só guilda e ela já tem página, o editor abre direto.
3. Percorra as abas: **Layout**, **Theme** (tema), **Content** (conteúdo), **Schedule** (agenda), **Members** (membros), **Media** (mídia), **Recruitment** (recrutamento), **Links**.
4. Pressione **Save changes** (salvar).
5. Abra a aba **Publish** e pressione **Publish page** (publicar).

Uma página nova começa como um rascunho que só os seus oficiais podem ver, no editor.

<!-- Screenshot wanted: Adicione uma captura de tela do editor da guild page com a prévia. Caminho sugerido: /screenshots/guild-pages/editor.webp -->

### Prévia e salvamento

A prévia ao lado das abas acompanha as suas edições antes de você salvar. Alterne entre **Desktop** e **Phone** (celular) ou abra-a com **Full screen**. No celular, o editor mostra **Edit** ou **Preview**.

**Save changes** guarda as suas edições, e **Discard** descarta o que não foi salvo. Em uma página publicada, as mudanças salvas são públicas. Os números automáticos podem levar alguns minutos para atualizar.

### Ver as páginas de outras guildas

**See other pages**, no topo do editor, lista as páginas que outras guildas publicaram como **Public**, com a sua região primeiro. Escolha uma para vê-la como um visitante e depois escolha **Back to examples** ou **Open live page**. As suas edições não salvas continuam como estão.

### Encontrar guildas no diretório

[Guild pages](https://guildyapper.com/guild-pages), no menu **Wars**, lista todas as páginas de guilda publicadas como **Public** na região selecionada no topo do site. Não é preciso login.

- Pesquise por nome da guilda ou slogan.
- Filtre por uma classe que elas recrutam, pelo tier de NW e por participarem ou não de siege.
- Marque **Recruiting only** para esconder as guildas que não estão recrutando.
- Ordene por quem está recrutando, por mais membros ou por nome.

Os filtros de classe e siege usam os blocos **Recruitment** e **War schedule**. Preencha-os para que os jogadores certos encontrem vocês.

## Publicar

Na aba **Publish**, você pode copiar ou abrir o endereço da página, escolher quem pode encontrá-la, publicar, despublicar e excluir.

O endereço vem do nome da guilda e da região. Você não pode escolhê-lo.

| Quem pode encontrar | Significado |
| --- | --- |
| **Public** (pública) | Qualquer pessoa com o link pode abri-la. Os buscadores podem listá-la, o diretório de guildas, o Guild Tracker e a [NW Tierlist](/public-data/tierlists) têm links para ela, e outros oficiais a veem como exemplo no editor. |
| **Unlisted** (não listada) | Qualquer pessoa com o link pode abri-la, mas ela pede aos buscadores que não a listem, o diretório de guildas, o Guild Tracker e a NW Tierlist não têm links para ela, e ela não aparece como exemplo. |

Clicar em uma guilda com página pública no Guild Tracker ou na NW Tierlist pergunta aonde ir: **Visit guild page** ou **Guild Tracker**.

::: warning Unlisted Não É Privada
Quem receber o link de uma página não listada pode lê-la. Pressione **Save changes** depois de alternar entre Public e Unlisted.
:::

- **Unpublish** (despublicar) faz o endereço responder "not found" até você publicar de novo. Nada é excluído.
- **Delete page** (excluir página) remove a página e o conteúdo dela definitivamente.

### Compartilhando o link no Discord

Um link de guild page colado no Discord mostra um card com o banner, o logo, o slogan, alguns dos seus números e um botão para abrir a página. Os botões de candidatura e do Discord são adicionados quando a página os tem. O card usa apenas o que a própria página mostra. O Discord pode mostrar uma versão antiga do card por alguns minutos depois de uma mudança na página.

## Blocos

Na aba **Layout**, arraste os blocos ou use as setas para mudar a ordem, e defina cada um como **Shown** (visível) ou **Hidden** (oculto).

| Bloco | Mostra | Preenchido por | Em uma página nova |
| --- | --- | --- | --- |
| Hero banner | Banner, logo, nome, slogan, número de membros, botões Apply e Discord. | Você, mais o número de membros. | Visível |
| Key stats (números principais) | Até seis números. | Você ou o GuildYapper, em cada número. | Visível |
| Node war record (histórico de Node War) | Nodes vencidos e K/D por tier. | GuildYapper | Visível |
| War schedule (agenda de guerras) | Um calendário semanal dos seus dias de guerra. | A NW Tierlist ou você. | Visível |
| About (sobre) | A história de vocês. | Você | Visível |
| Members (membros) | As pessoas que você quer mostrar. | Você | Visível |
| Best in class ([Premium](/pt/premium)) | Cards dos seus membros no top 10 da classe. | GuildYapper | Oculto |
| Recruitment (recrutamento) | Funções abertas, requisitos e como se candidatar. | Você | Visível |
| Media (mídia) | Montages & Highlights. | Você | Oculto |
| Arena of Solare | Seus membros na ladder atual. | GuildYapper | Oculto |
| Links | Mais links. | Você | Visível |

O cabeçalho com o nome da guilda, a região e o logo, e o rodapé, estão sempre presentes. O logo é o ícone da sua guilda no Guild Tracker. Não há envio separado de logo na guild page.

::: tip Escondendo Dados de Rivais
Um bloco oculto não fica só invisível: os dados dele nem são enviados aos visitantes. Um **número automático** é separado. Se você adicionar um número de Node War ou da Arena a Key stats, ele aparece mesmo quando o bloco correspondente está oculto.
:::

### Hero banner

O banner mostra o nome da guilda, o logo, a região e um link para a sua guilda no Guild Tracker (EU, NA, SA). Ele também pode mostrar:

- **Número de membros**, contado pelo roster oficial. Desligue com **Member count in the banner** na aba **Content**.
- **Slogan** (Tagline), da aba **Content**, com até 180 caracteres.
- Imagem de **banner**, da aba **Theme**.
- Uma etiqueta de recrutamento e um botão Apply, da aba **Recruitment**.
- **Join Discord**, do convite na aba **Links**.

### About

Escrito na aba **Content**, com até 4000 caracteres e markdown no estilo do Discord (negrito, itálico, listas, citações, spoilers, links). HTML aparece como texto simples.

### Key stats

Em **Key stats**, na aba **Content**, adicione até seis números e escolha um **Stats style**: **Cards**, **Strip** (faixa) ou **Plain** (simples). Cada um é:

- **My own text** (meu próprio texto): um valor curto e um rótulo, como `6/10` e `Noites de guerra por semana`.
- **Automatic** (automático): um número que o GuildYapper mantém atualizado.

| Número automático | De onde vem |
| --- | --- |
| Membros | O roster oficial da guilda. Omitido enquanto o banner já mostra o número. |
| Nodes vencidos (todos, T1, T2 ou T3) | Vitórias de node registradas nos últimos 30 dias. |
| Dias de guerra registrados | Dias com Node Wars registradas nos últimos 30 dias. |
| K/D de Node War | O K/D médio por dia de guerra contra os adversários contados nos últimos 30 dias. |
| Posição na NW Tierlist (melhor, T1, T2 ou T3) | O lugar da sua aliança na [NW Tierlist](/public-data/tierlists), com um marcador quando mudou. |
| Melhor posição na Arena of Solare | A melhor posição de um membro da guilda na ladder atual. |

Use **Your own label** para renomear um número automático e **Highlight this stat** para destacar um deles. Um número automático sem dados não aparece na página.

### Node war record

Este bloco mostra os números da sua **aliança** nos **últimos 30 dias**, contados como na NW Tierlist:

- Nodes vencidos e dias de guerra registrados por tier.
- K/D contra até cinco adversários por tier. Só contam adversários com combate registrado suficiente. Como na NW Tierlist, é a média do K/D de cada dia de guerra, não o total de abates dividido pelo total de mortes.
- Os últimos nodes vencidos.

::: info Só Contam Guerras Registradas
Os números vêm dos logs de guerra enviados ao GuildYapper. Uma guerra que ninguém enviou não aparece, então este não é um histórico completo. Veja em [Pontuações](/pt/features/scores) como enviar logs do Ikusa.
:::

### War schedule

Configure na aba **Schedule**:

| Configuração | Opções |
| --- | --- |
| **War days** (dias de guerra) | **From the NW tierlist** (os NW Days listados para a sua aliança) ou **I pick the days** (eu escolho os dias). |
| **Days you fight** (dias em que vocês lutam) | Os dias da semana, quando você mesmo os escolhe. |

A página mostra um pequeno calendário de segunda a domingo. Um dia de Node War tem um ícone de forte. Sábado é o siege e tem um ícone de castelo, o mesmo que a NW Tierlist usa. Os outros dias ficam vazios.

Com **From the NW tierlist**, mude os dias na tierlist e a página acompanha.

### Arena of Solare

Até dez membros atuais da guilda na última ladder geral da [Arena of Solare](/public-data/arena-of-solare) da sua região, com posição, classe, pontuação, vitórias e derrotas, e taxa de vitória.

### Members

Adicione até 24 pessoas na aba **Members**, ou 48 em um servidor [Premium](/pt/premium). Cada uma tem um nome, uma função e uma nota curta opcionais, e uma classe opcional.

- **Link to a server member** (ligar a um membro do servidor) preenche o nome e a classe e permite usar a foto do Discord. A lista tem os membros do servidor que são daquela guilda e das outras guildas da aliança dela no jogo: os que estão em um desses rosters e os que têm uma dessas guildas no perfil. Pessoas de outra guilda da aliança aparecem no editor com o nome dela; a página pública não mostra essa etiqueta. Você pode pesquisar por nome de família, nome no Discord ou nome da guilda. Quem não aparece precisa ter o nome de família ou a guilda definidos no GuildYapper.
- **Picture** (foto) pode ser **Discord**, **Class** (o retrato da classe), **Custom** (um envio seu) ou **Initials** (iniciais).
- **Show a small class icon on the picture** adiciona um marcador de classe.

Os membros que ligaram **Hide my avatar on public pages** no perfil do site mostram o retrato da classe ou as iniciais em vez da foto do Discord. O mesmo vale para quem saiu do servidor.

Se o Premium terminar, uma lista com mais de 24 pessoas é mantida, mas os visitantes veem apenas as primeiras 24.

### Best in Class

Um bloco [Premium](/pt/premium). Ele mostra um card para cada membro atual da guilda que está no **top 10 da classe** no [ranking de classes](https://guildyapper.com/class-leaderboards) da sua região, contando as Node Wars dos últimos 30 dias, como na página do ranking. Cada card tem a arte da classe, a posição e quantos jogadores daquela classe estão no ranking, além da pontuação, do K/D e dos abates por hora. As três primeiras posições recebem molduras de ouro, prata e bronze.

Um membro que está no ranking com mais de uma classe aparece uma só vez, com a melhor posição. São mostrados até 12 cards, com a melhor posição primeiro. O bloco se atualiza sozinho e não aparece enquanto ninguém estiver em um top 10.

Ligue-o na aba **Layout**. Sem Premium, você pode ver a prévia com os seus próprios membros, mas ela não é salva e os visitantes não a veem.

### Media

Adicione até 12 vídeos na aba **Media**: vídeos do YouTube, vídeos e clipes da Twitch, clipes do Medal ou links do Streamable. Os vídeos do YouTube, da Twitch e do Streamable tocam dentro da página quando o visitante aperta play. Os clipes do Medal abrem no Medal.

### Recruitment

| Campo | O que faz |
| --- | --- |
| **Headline** e **Text under the headline** | O título e o texto abaixo dele, que apresentam o recrutamento. |
| **Overall status** | **Open** (aberto) ou **Limited** (limitado) coloca uma etiqueta de recrutamento no banner. **Closed** (fechado) não mostra etiqueta nem botão Apply. |
| **Roles you need** | Até oito funções, cada uma com um status, até seis classes e uma nota. |
| **Requirements** | Requisitos, com até 1500 caracteres e markdown no estilo do Discord. |
| **Apply link** | Para onde o botão Apply leva, como um formulário ou o seu canal de tickets. |

Se você ocultar o bloco Recruitment, o banner também perde a etiqueta de recrutamento e o botão Apply.

### Links

- **Main Discord invite** (convite principal do Discord) vira o botão **Join Discord** no banner. Use um link `discord.gg` ou `discord.com/invite` que nunca expire.
- **More links** (mais links) guarda até oito links com rótulo.

Todos os links de uma guild page precisam começar com `https://`. Um link igual ao de candidatura ou ao convite principal não é listado duas vezes.

## Temas e Premium

Na aba **Theme**, escolha um tema e uma cor de destaque. Se uma cor for difícil de ler como texto, o GuildYapper a ajusta para textos e links.

| Temas | Disponíveis para |
| --- | --- |
| Ice Cyan (padrão), Daylight, Hearthside | Todas as guild pages |
| Crimson Standard, Neon Circuit, Elderwood, Dunes, Obsidian Ink | Servidores [Premium](/pt/premium) |

Dunes tem um modo escuro e um claro.

### Visual Premium

Servidores Premium também podem mudar o visual por cima de qualquer tema:

- Presets: **Midnight glass**, **Warfront**, **Parchment**, **Terminal**. **Reset look** volta ao tema.
- Cores: **Background** (fundo), **Card colour** (cor dos cards), **Second accent** (segunda cor de destaque).
- Estilo: **Heading font** (fonte dos títulos), **Backdrop** (plano de fundo), **Corners** (cantos), **Card style** (estilo dos cards), **Alignment** (alinhamento), **Logo shape** (formato do logo).
- Banner: **Banner height** (altura), **Banner shade** (sombra), **Banner focus** (foco).

::: info Experimente Antes de Comprar
Sem Premium, você pode testar todos os temas e opções de visual na prévia. Essas escolhas **não são salvas** e os visitantes não as veem. As suas outras mudanças são salvas normalmente.
:::

Se o Premium terminar, as suas escolhas são mantidas, mas deixam de valer: um tema Premium aparece como Ice Cyan e as opções de visual são ignoradas até o Premium voltar a ficar ativo.

## Imagens

Você pode enviar um banner (aba **Theme**) e fotos personalizadas de membros (aba **Members**).

| Imagem | Ajustada para caber em | Dica |
| --- | --- | --- |
| Banner | 2400 x 1000 | Use uma imagem larga. |
| Foto de membro | 512 x 512 | Uma imagem quadrada funciona melhor. |

- PNG, JPG, GIF ou WebP, com até 5 MB.
- Imagens maiores são reduzidas. GIFs animados são salvos como imagem estática.
- Pressione **Save changes** depois de enviar, ou a imagem não será usada na página.

<!-- Screenshot wanted: Adicione uma captura de tela de uma guild page publicada. Caminho sugerido: /screenshots/guild-pages/public-page.webp -->

## Problemas Comuns

### Minha guilda não aparece no editor

Adicione o nome dela aos nomes de guilda do servidor. Veja [Configurações do Servidor](/pt/configuration/server-settings#guild). Se o editor mostrar **Guild pages are built by officers**, a sua conta não é de oficial em nenhum servidor. Peça a um oficial que monte a página.

### Guilda não encontrada

Verifique a grafia do nome da guilda e a região do servidor. A guilda também precisa ser conhecida pelo [Guild Tracker](/pt/features/guild-tracker). Se ainda assim não for encontrada, use **Request access**.

### Poucos membros encontrados, ou você não está no roster

Os membros precisam ter o nome de família definido no GuildYapper para esta região e estar na guilda no jogo. Veja [Quem Pode Ter a Página de uma Guilda](#quem-pode-ter-a-pagina-de-uma-guilda).

### Publish page está desativado

Salve as suas mudanças primeiro. A publicação também fica desativada enquanto a página estiver retirada do ar.

### Um bloco que liguei não aparece

Node war record, War schedule, Arena of Solare e Links não aparecem na página pública enquanto não têm nada para mostrar. Em Links, o link de candidatura e o convite principal não contam.

### Os números de Node War estão vazios ou baixos demais

Só contam os últimos 30 dias, só entram guerras enviadas ao GuildYapper, e os números são da aliança em que a sua guilda está listada.

### A página não é encontrada

Ela não foi publicada, foi despublicada ou excluída, foi retirada do ar, ou outro servidor assumiu a página da guilda e ainda não publicou a dele.

### Os visitantes não veem o meu tema

O tema ou visual é uma opção Premium, e o Premium não está ativo no seu servidor.
