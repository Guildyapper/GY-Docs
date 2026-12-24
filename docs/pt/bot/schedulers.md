---
description: "Como automatizar eventos recorrentes e lembretes com os agendadores do GuildYapper."
---

# Agendadores

Os agendadores automatizam o trabalho repetitivo de eventos e lembretes. Configure-os no Discord com:

```text
/configure scheduler
```

## O que Faz

Os agendadores podem pingar membros indecisos, lembrar registros ausentes, postar inscrições de Node War, fechar inscrições, enviar anúncios pré-guerra e verificar membros inativos.

## Quem Pode Usar

Apenas oficiais/admins podem configurar agendadores.

## Permissões e Configuração Necessárias

- Tipo de servidor Guild / Aliança.
- Cargo de oficial/admin.
- Canais de inscrição relevantes.
- Um canal de log para algumas notificações.
- Premium para agendadores avançados marcados como Premium.

::: info Agendadores Gratuitos e Premium
Pingar membros indecisos e pingar registros ausentes estão disponíveis sem Premium. Postagem automática de inscrições, fechamento, anúncios de Node War e verificações de membros inativos são ferramentas do Premium.
:::

## Agendadores Disponíveis

| Agendador | Gratuito/Premium | O que faz |
| --- | --- | --- |
| Pingar membros indecisos | Gratuito | Pinga membros ainda marcados como indecisos em até três horários de lembrete. O Premium permite oito e também pode enviar DM a quem continuar indeciso. Veja [Lembretes para Indecisos](#lembretes-para-indecisos). |
| Pingar registros de Bot ausentes | Gratuito | Executa `/member missing` em um canal selecionado aos domingos às 18:00 (horário da região do servidor). |
| Postar inscrições de Node War automaticamente | Premium | Posta inscrições nos dias e canais selecionados com caps padrão e tempo de antecedência. |
| Fechar inscrições de Node War | Premium | Fecha as inscrições um tempo definido após a Node War (por exemplo 2h ou 45m), com opções de limpeza do canal e resultado padrão. |
| Anúncio de Node War | Premium | Envia um lembrete pré-guerra nos canais de inscrição, menciona os membros marcados como **Can**, tem um botão com a composição de classes e mostra a imagem do roster (pode ser desativada). |
| Verificar membros inativos | Premium | Verifica membros que não participaram por um número configurado de dias, pode enviar DM aos membros e pode pingar oficiais no canal de log. |

<ScreenshotFigure
  src="/screenshots/premium/scheduler-config.webp"
  alt="Aba de agendadores com os horários de lembrete"
  caption="A aba Schedulers no site é o mesmo que /configure scheduler."
  maxWidth="900px"
/>

## Lembretes para Indecisos

Cada lembrete tem um de três tipos, e você pode misturá-los:

| Tipo | No Discord | Exemplo de uso |
| --- | --- | --- |
| Antes da Node War | `3h` ou `2h30m` | Uma última chamada no dia. |
| Depois que a inscrição é postada | `posted 24h` (mínimo 1h) | Dar um dia para todos responderem, por mais cedo que a inscrição tenha sido postada. |
| Em um dia da semana | `wed 18:00` (horário da região do servidor) | Guildas que postam a semana inteira de uma vez. Repete toda semana enquanto a inscrição está aberta, até quatro semanas antes do início. |

O formulário do Discord tem três campos de lembrete. Com Premium você pode definir até oito no site; salvar pelo Discord mantém os lembretes a partir do quarto. Se o Premium acabar, só os três primeiros salvos funcionam.

Regras para todas as inscrições:

- Um lembrete é ignorado se cair depois do início ou em menos de uma hora após a postagem da inscrição.
- Se dois lembretes caírem a menos de 30 minutos um do outro, só o primeiro é enviado.
- Um ping novo substitui o anterior da mesma inscrição. Pings de outras inscrições no canal continuam.
- O Discord notifica no máximo 100 membros por mensagem, então um ping para mais membros é dividido em várias mensagens.

**DM atrasada (Premium):** 30 minutos depois do último lembrete de uma inscrição, o bot envia DM aos membros que ainda estão indecisos. Ninguém recebe mensagem se a inscrição já fechou ou começou, e quem bloqueou DMs do bot é ignorado.

## Postagem Automática de Inscrições

O agendador de postagem automática permite escolher:

1. Os canais onde as inscrições serão postadas.
2. Os dias de Node War.
3. Os caps de presença padrão.
4. Caps visíveis opcionais.
5. Quando postar: um tempo antes da Node War (por exemplo 21h50m) ou, no site, o horário em que isso cai (22:10 da noite anterior). As duas formas descrevem a mesma configuração.
6. Um [perfil de inscrição](/pt/features/signup-profiles) por dia, ou Auto (Siege aos sábados, nos outros dias o perfil padrão). O bot define um perfil para todos os dias; perfis por dia são definidos no site.
7. Modo de postagem: por dia ou todas de uma vez.

::: tip Caps Visíveis
Os caps visíveis permitem que a inscrição mostre um cap público diferente do máximo interno. Use quando os oficiais querem mostrar um número mais limpo aos membros e ainda permitir um overflow controlado.
:::

## Fechamento de Inscrições

O agendador de fechamento pode:

- Fechar a inscrição um tempo configurado após a Node War, em horas e minutos.
- Limpar o canal. Isso só acontece quando o fechamento roda no horário.
- Excluir a mensagem de inscrição.
- Definir um resultado padrão: Won (vitória), Lost (derrota), Draw (empate) ou Undefined (indefinido). Configurações novas começam com Undefined.

O resultado padrão só é usado quando a guerra ainda não tem resultado. Um resultado definido por um oficial ou por um upload de pontuação é mantido, e um upload posterior ainda pode substituir o padrão. Veja [Resultados das Guerras](/pt/features/signups#resultados-das-guerras).

Se o bot estiver offline no horário do fechamento, ele fecha a inscrição quando voltar, por até 24 horas. Uma inscrição que um oficial reabriu limpando o resultado não é fechada automaticamente de novo.

::: tip Undefined Fecha Sem Resultado
Use `Undefined` quando o resultado deve vir apenas de um oficial ou de um upload de pontuação. A inscrição é fechada mesmo assim.
:::

## Verificações de Membros Inativos

As verificações de inatividade podem enviar DM aos membros ou avisar os oficiais quando alguém não participa de Node Wars há um número configurado de dias. Os pings de oficiais usam o canal de log.

## Problemas Comuns

### Um botão de agendador está bloqueado

Esse agendador requer Premium. Verifique:

```text
/premium
```

### Um agendador não postou

Verifique os canais selecionados, dias selecionados, região/fuso horário do servidor e se o canal de inscrição ainda existe.

Se uma inscrição agendada de Node War não puder ser postada, o bot escreve **Scheduled signup not posted** (inscrição agendada não postada) com o motivo no canal de log. O bot precisa das permissões View Channel (ver canal) e Send Messages (enviar mensagens) no canal da inscrição. Depois de uma interrupção curta, a inscrição ainda é postada com até 5 minutos de atraso. Se o bot ficou fora por mais tempo, crie-a com `/signup nodewar`.

### Membros não receberam DMs

Os utilitários de DM requerem Premium e os membros devem permitir DMs do servidor/bot.
