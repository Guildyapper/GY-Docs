---
description: O preset Full draft preenche todas as vagas por prioridade no horário do draft.
---

# Preset Full Draft

**Para quem é:** guildas que querem tratar todos do mesmo jeito: todos os membros se inscrevem, e as melhores prioridades ficam com as vagas.

## O que Ele Configura

| Configuração | Valor |
|---|---|
| Fill mode (modo de preenchimento) | Draft |
| When the draft runs (quando o draft roda) | Automatic, 3 horas antes da Node War |
| Instant confirm (confirmação imediata) | Desligado |
| Show rank (mostrar posição) | Ligado |
| Waitlist mode (modo da lista de espera) | Custom priority (prioridade personalizada) |
| Fair mode (modo justo) | Ligado |

As outras configurações não são alteradas. Perfis com configurações próprias, limites e prioridades dos membros continuam como estão.

## O que os Membros Veem

- Ao clicar em **Can**, eles ficam como **Available** (disponível) e o bot informa a posição, por exemplo "You're **#31 of 50** (likely in)".
- No horário do draft, o roster é preenchido por prioridade e o bot posta o resultado no canal da inscrição.
- O modo justo adiciona prioridade aos membros que ficaram na lista de espera em Node Wars anteriores.

## Próximos Passos

- Defina as prioridades dos membros, se ainda não fez isso.
- Adicione [limites de classe](/pt/events/waitlist-and-priority#limites) se precisar de equilíbrio entre classes.
- Se alguns membros precisam sempre entrar, use [Core + rotation](/pt/features/presets/core-rotation).

## Configurar Manualmente

Você pode dispensar o assistente. Abra **Management → Settings → Waitlist & Automation** e depois **How signups fill (default)**.

1. Defina **Fill mode** como **Draft**, **When the draft runs** como **Automatic** e **Draft time** como 3 horas.
2. Deixe **Instant confirm** desligado e ligue **Show rank**.
3. Defina **Waitlist mode** como **Custom priority** e ligue **Fair mode**.

Para configurar apenas um perfil, abra **Management → Profiles**, abra a linha **Fill** do perfil e escolha **Own settings for this profile**.

Voltar para [Presets de Inscrição](/pt/features/presets/).
