---
description: "Como as guildas enviam e revisam sessões de pontuação de guerra a partir de capturas de tela ou logs do Ikusa."
---

# Pontuações

As pontuações permitem que sua guilda colete resultados de guerra a partir de capturas de tela ou logs do Ikusa, e depois revise as sessões no Discord e no site.

<div class="quick-links">
  <a href="https://guildyapper.com/management/scores">Gerenciamento de Pontuações</a>
  <a href="https://guildyapper.com/scores">Pontuações Pessoais</a>
  <a href="https://guildyapper.com/class-performance">Desempenho de Classes</a>
</div>

## O que Faz

- Recebe logs do Ikusa, capturas de tela do placar e exportações `.csv` pelo Discord ou pelo site.
- Aceita até 6 arquivos em um único envio pelo Discord, também um log junto com capturas de tela.
- Permite enviar uma guerra sem inscrição: veja [Enviar Sem Inscrição](#enviar-sem-inscricao).
- Vincula sessões de pontuação a inscrições quando possível.
- Compartilha o resultado da guerra com a inscrição vinculada. Escolha um resultado no envio apenas para informar um diferente do que é mostrado. Veja [Resultados das Guerras](/pt/features/signups#resultados-das-guerras).
- Mostra detalhamentos por aliança, guilda, jogador, classe e sessão.
- Dá aos membros histórico de pontuações pessoais e análises.

## Quem Pode Usar

Os membros podem fazer upload e ver pontuações pessoais onde permitido. Os oficiais gerenciam as sessões de pontuação do servidor.

## Permissões e Configuração Necessárias

- Tipo de servidor Guild / Aliança.
- Cargo de membro para acesso normal.
- Cargo de oficial/admin para páginas de gerenciamento e correções.
- Uma inscrição é opcional. Ela liga as pontuações a um evento, acrescenta o histórico da inscrição e o link do VOD, e permite que o GuildYapper verifique quem estava inscrito mas não apareceu.

## Comandos do Discord

```text
/scores menu
/scores upload file:pontuacao.png
```

**`/scores menu`** lista as últimas 10 guerras do seu servidor com resultado e envios. Escolha uma para abri-la como descrito em [Pontuações De Uma Guerra](#pontuacoes-de-uma-guerra). Ali também ficam **Upload scores** e os links para as páginas de pontuação no site. Com `private:False` a lista é postada para todos, e cada membro que escolhe uma guerra recebe uma resposta privada.

**`/scores upload`** recebe primeiro os arquivos e depois pergunta o resto. É prático para uma captura de tela que você quer colar.

## Enviar Pelo Discord

Clique em **Upload scores** no menu ou em uma guerra, ou use `/scores upload`. É um só formulário para tudo:

| Campo | O que informar |
| --- | --- |
| Signup | A inscrição da guerra. As últimas 14 são listadas. |
| Files | Um log do Ikusa (`.log`, `.txt`, `.json`), capturas de tela do placar ou um `.csv`. Até 6 arquivos, com no máximo um log. |
| Event type | Node war, siege, GvG ou outro. |
| Your side | Para um log: a sua aliança, ou a sua guilda se ela lutou sozinha. Para um placar: a guilda que aparece nele. |
| Scores channel | Onde o resumo da guerra é postado. |

O GuildYapper reconhece o tipo de cada arquivo. Se o seu lado não estiver na lista, escolha **Another name** e digite o nome no próximo passo. Se você escolher a aliança e também enviar um placar, ele é salvo para a sua própria guilda, e a resposta diz qual.

::: tip Use Capturas de Tela Nítidas
O OCR do BDO depende da qualidade da imagem. Use capturas de tela de placar limpas e legíveis e evite compressão excessiva.
:::

## Pontuações De Uma Guerra

Clique em **Warscores** em uma inscrição para ver como foi aquela guerra. Só você vê a resposta:

- o resultado, a duração e os abates e mortes do seu lado
- **a sua própria pontuação** e a sua posição por abates, depois de registrar o nome de família com `/member update`
- qual envio ainda falta, com **Upload scores** para adicioná-lo
- **Full summary**, a tabela de jogadores e os gráficos da guerra

Os oficiais também encontram ali **Post summary** e os botões de exclusão. Se o resumo já estiver naquele canal, a mensagem é atualizada.

Uma guerra enviada sem inscrição também abre pelo `/scores menu`. Adicione ou exclua os envios dela no site.

## Ikusa ou OCR

O Ikusa é a fonte de pontuação recomendada, com o OCR do BDO como alternativa.

**Ikusa**

- Pontuações da aliança inteira a partir de um só log.
- Detecção automática de classe.
- Detalhamento de pontuação por guilda.
- Detecção automática de mercs.
- Precisa que um membro rode o logger Ikusa durante a guerra e depois envie o log.

**OCR do BDO**

- Não precisa de aplicativo de terceiros: qualquer membro pode enviar uma captura de tela rapidamente.
- Detecta abates de estruturas.
- A precisão depende da qualidade da captura de tela.

As duas podem ser enviadas para a mesma guerra e viram um só resumo.

::: tip Ikusa por Padrão, OCR para Completar
Recomende o Ikusa como fonte de pontuação padrão do servidor e mantenha o OCR do BDO como alternativa rápida para membros sem um log.
:::

## Um Resumo por Guerra

Cada guerra recebe uma só mensagem de resumo no canal de pontuações, não importa quantos arquivos foram enviados. Ela mostra o resultado e o horário da guerra, os abates e mortes da aliança e das guildas, as alianças inimigas e uma tabela de todos os jogadores com os números do log do Ikusa e do placar lado a lado.

Envie primeiro o log do Ikusa, primeiro o placar, ou os dois juntos pelo logger: o resumo é criado uma vez e **editado** quando chegam mais dados, não postado de novo. O rodapé mostra quais fontes ele usa e quando foi atualizado pela última vez. Jogadores que não estão no placar mostram um traço nas colunas do placar.

## Enviar Sem Inscrição

Você não precisa de uma inscrição para enviar uma guerra pelo site ou pelo logger Ikusa.

- **Inscrição escolhida:** as pontuações vão para aquela inscrição, como sempre.
- **Nenhuma escolhida, uma inscrição no dia da guerra:** ela é usada.
- **Nenhuma escolhida, várias no dia da guerra:** escolha aquela a que a guerra pertence.
- **Nenhuma inscrição no dia da guerra:** escolha **No signup**, depois o dia da guerra e o tipo de evento. Os dias recentes sem inscrição são listados, até 30 dias atrás.

Uma guerra sem inscrição conta nas estatísticas do servidor, na página da guerra e no resumo do Discord como qualquer outra. Ela não tem histórico de inscrição, link de VOD nem verificação de no-show. Duas guerras do mesmo tipo no mesmo dia sem inscrição contam como uma só, então use tipos de evento diferentes ou mantenha uma inscrição para cada uma. No logger, você também pode escolher o canal do Discord que recebe o resumo de cada servidor para o qual você envia.

## Conectando o Aplicativo Ikusa

O site tem uma etapa de conclusão de login para conectar um aplicativo externo. É assim que o logger Ikusa se liga a uma conta GuildYapper. Ela vem antes do seu primeiro envio pelo Ikusa.

## Pontuações OCR do BDO

O OCR do BDO usa capturas de tela do placar no jogo. É rápido e fácil porque qualquer membro pode fazer upload de capturas de tela, mas o OCR pode precisar de revisão quando a imagem é de baixa qualidade.

Os campos comuns de pontuação do BDO incluem abates, mortes, dano, dano recebido, CCs, dano ao forte, estatísticas de canhão, armadilhas, cura e tempo vivo/morto onde disponível.

## Pontuações Ikusa

Os uploads do Ikusa usam dados de log do logger Ikusa. Eles podem fornecer detalhes de combate em toda a aliança, detalhamentos de aliança/guilda inimiga, contexto de killfeed, killstreaks e relações de classe/jogador.

::: info Duas Fontes de Pontuação
O GuildYapper mantém OCR do BDO e Ikusa como fontes de pontuação separadas. Uma guerra com as duas continua sendo uma só guerra no site.
:::

## Threat

**Threat** mostra o quão perigosos eram os jogadores que você matou. Abater um Ranger que costuma fazer muitos abates vale mais do que abater alguém que quase não pontua.

Aparece como porcentagem ao lado do K/D. **+6%** significa que os seus abates valeram 6% mais que um abate médio, e **−10%** que valeram 10% menos. Passe o mouse para ver o seu **Threat K/D**, que é o seu K/D com esses pesos.

### Como um abate é pesado

| Parte | O que é |
| --- | --- |
| Classe e especialização | Um peso fixo para cada classe, com Succession e Awakening separados. Vem do dano por hora da classe nos placares. Passe o mouse sobre a palavra **Threat** para ver a lista completa. |
| O histórico do jogador abatido | Quantos abates esse jogador costuma fazer no lado da sua aliança por guerra, comparado ao inimigo médio, nos 90 dias antes da guerra. Uma única guerra boa ou ruim não muda muito esse valor. |

Um jogador sem guerras anteriores é avaliado só pela guerra atual, com menos efeito.

### Boss Hunter e Crop Farmer

Com pelo menos 5 abates, um jogador pode receber uma etiqueta:

- **Boss hunter** (caçador de chefes): Threat de +15% ou mais. Principalmente jogadores perigosos.
- **Crop farmer** (colhedor): Threat de −15% ou menos. Principalmente jogadores fáceis.

### Onde aparece

- Na coluna **Threat** das tabelas de jogadores de uma guerra e na aba Stats do servidor.
- Na janela de um jogador em uma guerra, com os **Biggest kills** (maiores abates) e quanto cada um valeu.
- Na janela de carreira de um jogador e nos detalhes do membro no roster.

::: info Só com Logs de Abates do Ikusa
Só um log de abates diz quem matou quem. Guerras que têm apenas o placar por OCR do BDO não têm Threat e ficam fora dos números de carreira.
:::

## Estatísticas Pessoais

As estatísticas pessoais aparecem em `/member view` e nas páginas pessoais do site.

<ScreenshotFigure
  src="/screenshots/scores/personal-scores.webp"
  alt="Página de pontuações pessoais com histórico geral, K/D e destaques"
  caption="Suas pontuações pessoais: histórico geral, killstreaks, melhor guerra e posição média."
  maxWidth="900px"
/>

## Estatísticas do Servidor

A página [Scores Management](https://guildyapper.com/management/scores) (gerenciamento de pontuações) tem duas abas: **Wars**, que lista cada guerra uma vez com tudo o que foi enviado para ela, e **Stats**, com filtros.

A aba Stats inclui:

- Um card de histórico com o K/D acumulado de todas as guerras.
- Destaques para quem mais matou, melhor K/D médio, maior sequência, maior killfeed e MVP da guerra.
- Um gráfico de K/D ao longo das guerras.

## Páginas de Pontuação no Site

| Página | Link | Use para |
| --- | --- | --- |
| Gerenciamento de Pontuações | [Abrir](https://guildyapper.com/management/scores) | Upload, revisão e gerenciamento por oficiais, nas abas **Wars** (cada guerra uma vez) e **Stats**. |
| Pontuações Pessoais | [Abrir](https://guildyapper.com/scores) | Uploads pessoais, favoritos e estatísticas dos membros. |
| Desempenho de Classes | [Abrir](https://guildyapper.com/class-performance) | Comparar desempenho por classe a partir dos dados de pontuação. |

Cada sessão de pontuação tem seu próprio link, formado pela fonte e por um identificador público, então pode ser compartilhada fora do Discord. Um VOD pode ser anexado a uma sessão. Veja [Revisões de VOD](/pt/features/vod-reviews).

<ScreenshotFigure
  src="/screenshots/scores/session-detail.webp"
  alt="Lista de sessões Ikusa no gerenciamento de pontuações, com resultados e confrontos"
  caption="O gerenciamento de pontuações lista as suas guerras com resultado, confrontos, abates, mortes e K/D."
  maxWidth="900px"
/>

## Problemas Comuns

### O OCR obteve um valor errado

Use a página de gerenciamento do site para revisar e corrigir a sessão se tiver acesso de oficial.

### A pontuação não está vinculada a uma inscrição

Escolha a inscrição relacionada durante o upload ou gerencie a sessão depois se a página oferecer a associação. Se a guerra não teve inscrição, envie-a com **No signup**: veja [Enviar Sem Inscrição](#enviar-sem-inscricao).

### Um membro não consegue ver estatísticas pessoais

Certifique-se de que o perfil/nome de família do GuildYapper deles corresponde aos dados de pontuação enviados com proximidade suficiente para identificá-los.
