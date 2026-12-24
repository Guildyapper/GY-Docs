# Pontuações

As pontuações permitem que sua guilda colete resultados de guerra a partir de capturas de tela ou logs do Ikusa, e depois revise as sessões no Discord e no site.

<div class="quick-links">
  <a href="https://guildyapper.com/management/scores">Gerenciamento de Pontuações</a>
  <a href="https://guildyapper.com/scores">Pontuações Pessoais</a>
  <a href="https://guildyapper.com/class-performance">Desempenho de Classes</a>
</div>

## O que Faz

- Faz upload de pontuações de guerra do BDO (capturas de tela ou exportação `.csv`) pelo Discord ou pelo site.
- Suporta múltiplos anexos de capturas de tela em um único upload pelo Discord.
- Suporta uploads do logger Ikusa no site.
- Permite enviar uma guerra sem inscrição: no site ou no logger, escolha **No signup**, o dia da guerra e o tipo de evento.
- Vincula sessões de pontuação a inscrições quando possível.
- Mostra detalhamentos por aliança, guilda, jogador, classe e sessão.
- Dá aos membros histórico de pontuações pessoais e análises.

## Quem Pode Usar

Os membros podem fazer upload e ver pontuações pessoais onde permitido. Os oficiais gerenciam as sessões de pontuação do servidor.

## Permissões e Configuração Necessárias

- Tipo de servidor Guild / Aliança.
- Cargo de membro para acesso normal.
- Cargo de oficial/admin para páginas de gerenciamento e correções.
- Uma inscrição é útil quando você quer pontuações vinculadas a um evento.

## Comandos do Discord

```text
/scores menu
/scores upload file:pontuacao.png
```

`/scores upload` aceita capturas de tela ou uma exportação `.csv`. Você pode anexar um arquivo obrigatório e capturas adicionais opcionais.

::: tip Use Capturas de Tela Nítidas
O OCR do BDO depende da qualidade da imagem. Use capturas de tela de placar limpas e legíveis e evite compressão excessiva.
:::

## Pontuações OCR do BDO

O OCR do BDO usa capturas de tela do placar no jogo. É rápido e fácil porque qualquer membro pode fazer upload de capturas de tela, mas o OCR pode precisar de revisão quando a imagem é de baixa qualidade.

Os campos comuns de pontuação do BDO incluem mortes, mortes sofridas, dano, dano recebido, CCs, dano ao forte, estatísticas de canhão, armadilhas, cura e tempo vivo/morto onde disponível.

## Pontuações Ikusa

Os uploads do Ikusa usam dados de log do logger Ikusa. Eles podem fornecer detalhes de combate em toda a aliança, detalhamentos de aliança/guilda inimiga, contexto de killfeed, killstreaks e relações de classe/jogador.

::: info Duas Fontes de Pontuação
O GuildYapper mantém OCR do BDO e Ikusa como fontes de pontuação separadas. Uma guerra com as duas continua sendo uma só guerra no site.
:::

## Threat

**Threat** mostra o quão perigosos eram os jogadores que você matou. Aparece como porcentagem ao lado do K/D e só existe em guerras com log de abates do Ikusa. Detalhes em [Scores](/features/scores#threat) (em inglês).

## Páginas de Pontuação no Site

| Página | Link | Use para |
| --- | --- | --- |
| Gerenciamento de Pontuações | [Abrir](https://guildyapper.com/management/scores) | Upload, revisão e gerenciamento por oficiais, nas abas **Wars** (cada guerra uma vez) e **Stats**. |
| Pontuações Pessoais | [Abrir](https://guildyapper.com/scores) | Uploads pessoais, favoritos e estatísticas dos membros. |
| Desempenho de Classes | [Abrir](https://guildyapper.com/class-performance) | Comparar desempenho por classe a partir dos dados de pontuação. |

<!-- Screenshot wanted: Adicione uma captura de tela de uma página de detalhes de sessão de pontuação. Caminho sugerido: /screenshots/scores/session-detail.webp -->

## Problemas Comuns

### O OCR obteve um valor errado

Use a página de gerenciamento do site para revisar e corrigir a sessão se tiver acesso de oficial.

### A pontuação não está vinculada a uma inscrição

Escolha a inscrição relacionada durante o upload ou gerencie a sessão depois se a página oferecer a associação.

### Um membro não consegue ver estatísticas pessoais

Certifique-se de que o perfil/nome de família do GuildYapper deles corresponde aos dados de pontuação enviados com proximidade suficiente para identificá-los.
