---
description: "Como os membros salvam e postam mensagens curtas da comunidade com o recurso Yap."
---

# Yap

O Yap é o recurso de mensagens comunitárias leve do GuildYapper. Os membros podem salvar mensagens curtas, e o bot pode postar depois um yap salvo aleatório.

```text
/addyap content:Lembre de reparar antes da guerra
/yap
```

## O que Faz

- Armazena mensagens yap específicas do servidor.
- Posta um yap aleatório com `/yap`.
- Adiciona quatro ações ao menu de contexto das mensagens: Yap, Add Yap, Delete Yap e Mute Yaps.
- Permite que admins ativem ou desativem o Yap.
- Bloqueia menções de cargo por padrão.
- Pode bloquear todas as menções se ativado na configuração do servidor.
- Usa um cooldown para reduzir spam.

## Quem Pode Usar

Servidores Guild / Aliança e Comunidade podem usar o Yap quando está ativado. Os membros podem adicionar e postar yaps a menos que as regras do seu servidor restrinjam isso.

## Permissões e Configuração Necessárias

- Yap ativado em `/configure server`.
- Cargo de membro configurado.
- Cooldown personalizado opcional configurado em `/configure server`.
- Configuração opcional de "bloquear todas as menções" ativada para segurança mais rigorosa.

## Como Usar

1. Adicione uma mensagem.

```text
/addyap content:Hidrate-se antes do nodewar
```

2. Poste um yap aleatório.

```text
/yap
```

3. Gerencie os yaps pelo [menu de contexto](#menu-de-contexto-da-mensagem) da mensagem.

::: info Cooldown
O cooldown padrão do yap é de 3 minutos. Os oficiais podem definir um cooldown personalizado em `/configure server`.
:::

::: warning Menções
As menções de cargo são bloqueadas por padrão. Se sua comunidade continua tentando adicionar yaps barulhentos, ative a configuração que bloqueia todas as menções.
:::

## Menu de Contexto da Mensagem

Clique com o botão direito (ou toque e segure) em uma mensagem e abra **Apps** para ver quatro ações:

| Ação | O que faz |
| --- | --- |
| Yap | Responde à mensagem com um yap salvo aleatório. |
| Add Yap | Transforma a mensagem selecionada em um novo yap salvo. |
| Delete Yap | Apenas oficiais. Remove um yap e registra a ação no canal de log. |
| Mute Yaps | Impede o bot de mencionar você quando alguém usa Yap nas suas mensagens. É o único controle que um membro incomodado tem. |

Os yaps novos e excluídos são registrados no canal de log. Um yap novo tem os botões **Delete** (excluir) e **Delete & Blacklist** (excluir e bloquear), e um excluído tem **Blacklist** (bloquear). Apenas oficiais podem usar esses botões. Yaps muito longos (mais de 1024 caracteres) são registrados sem botões.

<!-- Screenshot wanted: Adicione uma captura de tela de uma mensagem yap no Discord. Caminho sugerido: /screenshots/yap/yap-message.webp -->

## Problemas Comuns

### `/yap` não faz nada útil

Adicione alguns yaps primeiro:

```text
/addyap content:Sua mensagem
```

### Um yap com menções é rejeitado

Isso é esperado. As menções são restritas para evitar abuso.

### Usuários estão fazendo spam de yaps

Aumente o cooldown personalizado ou desative o Yap em:

```text
/configure server
```
