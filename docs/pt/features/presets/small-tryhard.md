---
description: O preset Small tryhard faz draft por prioridade e deixa os oficiais conferirem o roster antes.
---

# Preset Small Tryhard

**Para quem é:** rosters pequenos e competitivos em que cada vaga conta e os oficiais querem revisar o resultado antes de ele valer.

## O que Ele Configura

| Configuração | Valor |
|---|---|
| Fill mode (modo de preenchimento) | Draft |
| When the draft runs (quando o draft roda) | Preview first (Premium); sem Premium, Automatic. 3 horas antes da Node War |
| Instant confirm (confirmação imediata) | Desligado |
| Show rank (mostrar posição) | Desligado |
| Waitlist mode (modo da lista de espera) | Custom priority (prioridade personalizada) |
| Fair mode (modo justo) | Desligado |

As outras configurações não são alteradas. Perfis com configurações próprias, limites e prioridades dos membros continuam como estão.

## O que os Membros Veem

- Ao clicar em **Can**, eles ficam como **Available** (disponível). Nenhuma posição é mostrada.
- Com Premium, os oficiais recebem o roster previsto antes do horário do draft e podem alterá-lo. No horário do draft, o roster é preenchido e o bot posta o resultado.
- Sem Premium, o draft roda automaticamente e não há prévia.

## Próximos Passos

- **Adicione limites por grupo de classes** (Management → Profiles → Classes) para que o draft mantenha a mistura de classes de que você precisa.
- Defina as prioridades dos membros para que a ordem reflita quem você quer no roster.

::: info Premium
**Preview first** (prévia antes) precisa do [Premium](/pt/premium). Sem ele, o preset aplica **Automatic** e avisa você. Veja em [Inscrições com Draft](/pt/features/draft) como a prévia funciona.
:::

## Configurar Manualmente

Você pode dispensar o assistente. Abra **Management → Settings → Waitlist & Automation** e depois **How signups fill (default)**.

1. Defina **Fill mode** como **Draft** e **Draft time** como 3 horas.
2. Defina **When the draft runs** como **Preview first** (Premium) ou **Automatic**.
3. Desligue **Instant confirm** e **Show rank**.
4. Defina **Waitlist mode** como **Custom priority** e desligue **Fair mode**.

Para configurar apenas um perfil, abra **Management → Profiles**, abra a linha **Fill** do perfil e escolha **Own settings for this profile**.

Voltar para [Presets de Inscrição](/pt/features/presets/).
