---
description: O preset Reserved spots confirma primeiro o núcleo, até um número que você escolhe, e faz draft do restante.
---

# Preset Reserved Spots

**Para quem é:** guildas competitivas com um núcleo que deve ocupar um número fixo de vagas, enquanto as outras vagas vão por prioridade.

## O que Ele Configura

| Configuração | Valor |
|---|---|
| Fill mode (modo de preenchimento) | Draft |
| When the draft runs (quando o draft roda) | Automatic, 3 horas antes da Node War |
| Instant confirm (confirmação imediata) | Prioridade pessoal igual ou acima da prioridade do núcleo (sugestão: 5), para ao atingir as vagas reservadas |
| Show rank (mostrar posição) | Ligado |
| Waitlist mode (modo da lista de espera) | Custom priority (prioridade personalizada) |
| Fair mode (modo justo) | Ligado |

As outras configurações não são alteradas. Perfis com configurações próprias, limites e prioridades dos membros continuam como estão.

## O que os Membros Veem

- Os membros do núcleo são **confirmados na hora** até que o número reservado de membros esteja confirmado. Os membros que um oficial moveu também contam.
- Os demais, inclusive os membros do núcleo depois disso, ficam como **Available** (disponível) e veem a posição deles.
- No horário do draft, as vagas restantes são preenchidas por prioridade e o bot posta o resultado.

## Próximos Passos

- **Defina as prioridades dos membros** do núcleo. O preset não altera nenhuma.
- Adicione [limites de classe](/pt/events/waitlist-and-priority#limites) se precisar de equilíbrio entre classes.

## Configurar Manualmente

Você pode dispensar o assistente. Abra **Management → Settings → Waitlist & Automation** e depois **How signups fill (default)**.

1. Defina **Fill mode** como **Draft**, **When the draft runs** como **Automatic** e **Draft time** como 3 horas.
2. Ligue **Instant confirm**, defina a prioridade mínima, compare com **Personal priority** (prioridade pessoal) e pare no seu número de vagas reservadas.
3. Ligue **Show rank**.
4. Defina **Waitlist mode** como **Custom priority** e ligue **Fair mode**.

Para configurar apenas um perfil, abra **Management → Profiles**, abra a linha **Fill** do perfil e escolha **Own settings for this profile**.

Voltar para [Presets de Inscrição](/pt/features/presets/).
