---
description: "O passo a passo completo: do convite do bot ao envio das pontuações da guerra."
---

# Sua Primeira Node War

## Quem Pode Usar

Este tutorial é para o oficial/admin que está configurando o GuildYapper em um servidor Guild / Aliança. Os passos que cabem aos próprios membros estão indicados abaixo.

Este é um mapa do fluxo completo, em ordem. Cada passo tem um link para a página que trata do assunto em detalhes, com opções, casos especiais e capturas de tela.

1. Convide o bot e execute `/setup`. Ele pergunta a região, o tipo de servidor, os cargos, o canal de log, os nomes das guildas e o modo da lista de espera. Veja [Configuração](/pt/getting-started/setup).
2. Percorra a lista de verificação no final do `/setup` até que nada esteja marcado com ⚠️. Todo o resto pode ser alterado depois em `/configure server` ou na página Settings do site. Veja [Configurações do Servidor](/pt/configuration/server-settings).
3. Registre-se primeiro com `/member update`, porque uma inscrição precisa de pelo menos um membro registrado. Depois os membros também o executam, e `/member missing` mostra quem ainda não fez isso. Veja [Membros e Roster](/pt/bot/members-and-roster).
4. Configure os grupos (platoons, os grupos dentro do jogo) com `/configure parties` e, se quiser, perfis por tipo de evento com `/configure profiles`. Veja [Grupos e Cargos de Função](/pt/events/platoons).
5. Ajuste a prioridade e o comportamento da lista de espera e confira com `/priority view`. Veja [Lista de Espera e Prioridade](/pt/events/waitlist-and-priority#verificando-a-prioridade).
6. Crie a inscrição com `/signup nodewar`. Veja [Inscrições](/pt/features/signups#criar-uma-inscricao-de-node-war).
7. Acompanhe as respostas e a lista de espera; `/signup list` abre o gerenciamento. Veja [Inscrições](/pt/features/signups#gerenciando-uma-inscricao).
8. Monte a composição no Platoon Builder e envie-a para o Discord. Veja [Platoon Builder](/pt/events/platoon-builder).
9. Depois da guerra, envie as pontuações com `/scores upload` ou pelo Ikusa. Veja [Pontuações](/pt/features/scores).
10. Feche o evento com um resultado e confira a presença com `/attendance overview`. Veja [Presença](/pt/features/attendance).

::: tip Automatize o Trabalho Repetitivo
Quando este fluxo já for familiar, veja os [Agendadores](/pt/bot/schedulers) para automatizar a postagem e o fechamento das inscrições em vez de fazer cada passo à mão em toda Node War.
:::
