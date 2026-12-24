---
description: O preset Core + rotation confirma o núcleo na hora e faz draft do restante.
---

# Preset Core + Rotation

**Para quem é:** guildas com um núcleo estável que sempre deve jogar, e outros membros que se revezam nas vagas restantes.

## O que Ele Configura

| Configuração | Valor |
|---|---|
| Fill mode (modo de preenchimento) | Draft |
| When the draft runs (quando o draft roda) | Automatic, 3 horas antes da Node War |
| Instant confirm (confirmação imediata) | Prioridade pessoal igual ou acima da prioridade do núcleo (você escolhe, sugestão: 5) |
| Show rank (mostrar posição) | Ligado |
| Waitlist mode (modo da lista de espera) | Custom priority (prioridade personalizada) |
| Fair mode (modo justo) | Ligado |

As outras configurações não são alteradas. Perfis com configurações próprias, limites e prioridades dos membros continuam como estão.

## O que os Membros Veem

- Os membros do núcleo (prioridade pessoal igual ou acima do número escolhido) são **confirmados na hora** quando clicam em Can.
- Os demais ficam como **Available** (disponível) e veem a posição deles, por exemplo "You're **#31 of 50** (likely in)".
- No horário do draft, as vagas restantes são preenchidas por prioridade e o bot posta o resultado. Quem sobra vai para a lista de espera.

## Próximos Passos

- **Defina as prioridades dos membros.** O preset não altera nenhuma. Dê aos membros do núcleo uma prioridade pessoal igual ou acima do valor escolhido, ou ninguém será confirmado na hora.
- Adicione [limites de classe](/pt/events/waitlist-and-priority#limites) se precisar de equilíbrio entre classes no draft.

## Configurar Manualmente

Você pode dispensar o assistente. Abra **Management → Settings → Waitlist & Automation** e depois **How signups fill (default)**.

1. Defina **Fill mode** como **Draft**, **When the draft runs** como **Automatic** e **Draft time** como 3 horas.
2. Ligue **Instant confirm**, defina a prioridade mínima e compare com **Personal priority** (prioridade pessoal).
3. Ligue **Show rank**.
4. Defina **Waitlist mode** como **Custom priority** e ligue **Fair mode**.

Para configurar apenas um perfil, abra **Management → Profiles**, abra a linha **Fill** do perfil e escolha **Own settings for this profile**.

Voltar para [Presets de Inscrição](/pt/features/presets/).
