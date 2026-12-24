---
description: How to run /setup and configure GuildYapper for your server.
---

# Setup

Use `/setup` once after inviting GuildYapper. Setup chooses the server type, region, roles, and channels GuildYapper uses later.

```text
/setup
```

## Invite GuildYapper

Use the default invite for the smoothest setup:

[Invite GuildYapper](https://discord.com/oauth2/authorize?client_id=1238194592982110248)

GuildYapper uses Administrator by default to avoid setup failures while it creates or updates roles, channels, logs, signup messages, Trial Server structures, and other Discord resources. This is the recommended option for most servers, especially if you want Trial Server automation.

If your server prefers to grant permissions manually, use the minimal invite:

[Invite GuildYapper with minimal permissions](https://discord.com/oauth2/authorize?client_id=1238194592982110248&permissions=277025639488&integration_type=0&scope=bot+applications.commands)

With the minimal invite, some features may show Discord permission errors until you grant the missing permissions to the bot role or channel overrides. Common examples include creating roles, creating or reading channels, creating invites, renaming members, deleting messages, clearing signup channels, and removing failed trial members.

::: warning Admin Required
Only a Discord member with Administrator permission can run `/setup`. After setup, day-to-day GuildYapper admin actions use the configured officer/admin role.
:::

## Permissions And Privacy

GuildYapper does not have broad access to read normal Discord channel message text. Discord treats Message Content as a privileged intent that controls access to message fields such as content, embeds, attachments, and components. GuildYapper does not have that privileged intent approved, so Discord does not send it ordinary channel message text unless you directly interact with the bot in a way that provides data to it.

GuildYapper stores the information users and officers directly provide for the product, such as signups, attendance, roster/member profile details, gear information, configuration choices, and related bot workflow data.

Read Discord's explanation here: [What are Privileged Intents?](https://support-dev.discord.com/hc/en-us/articles/4404772028055-Message-Content-Privileged-Intent-FAQ)

<!-- Screenshot wanted: Add a screenshot of the first /setup screen here. Suggested path: /screenshots/setup/setup-start.webp -->

## What Setup Does

Setup is a few short steps. Which ones you get depends on the server type and region.

| Step | What you choose | Server types |
| --- | --- | --- |
| Region and server type | The region sets the time zone and the Node War times. | All |
| Roles and log channel | Member role, officer role, and the channel where GuildYapper writes what officers and the bot do. | Guild / Alliance, Community |
| Your guild | Guild names your members choose from, and whether GuildYapper sets nicknames. | Guild / Alliance |
| Nodewar | Waitlist mode, vacation channel, profile update channel. | Guild / Alliance |
| Guild tracker | Off, all guilds, or PvP guilds only, and the channel. | Guild / Alliance and Community in EU, NA and SA |

On a Trial Server, only the first step exists. GuildYapper then creates the channels and roles by itself, so use a new, dedicated server.

**Save and continue** after the roles saves your server. From then on each choice is saved right away, and you can stop and continue later.

Setup ends with a checklist. ⚠️ marks what still needs you, ▫️ is optional. Every entry has a button that opens its step. To see the checklist again, run `/setup` or press **Open the setup checklist** in the log channel.

::: info Setup Can Be Changed Later
Officers can change the choices from the checklist, and region and server type with `/configure server`. Only a Trial Server has to come from a fresh setup: to switch to or from one, remove the bot and invite it again.
:::

## Regions

Setup supports these regions and time zones:

| Region | Time zone used by GuildYapper |
| --- | --- |
| EU | Europe/Berlin |
| NA | America/New_York |
| SA | America/Sao_Paulo |
| SEA | Asia/Singapore |
| KR | Asia/Seoul |
| JP | Asia/Tokyo |
| RU | Europe/Moscow |
| MENA | Europe/Istanbul |

::: warning Guild Tracker Region Support
Guild Tracker commands are available for EU, NA, and SA. RU, MENA, SEA, KR, and JP can still complete setup, but Guild Tracker commands are skipped or disabled.
:::

## Server Types

| Server type | Choose it when | Main tools |
| --- | --- | --- |
| Guild / Alliance | Your Discord runs Node War, GvG, Guild League, or other guild events. | Signups, attendance, roster, platoons (in-game parties), Guild Tracker, Yap, scores. |
| Community | Your Discord is a public or community hub rather than one guild roster. | Guild Tracker, merc posts, verification, tierlist updates, Yap. |
| Trial Server | You want a dedicated Discord for trial applicants. | Trial signup, automatic channels, trial history, trial ending flow. |

Read more in [Server Types](/getting-started/server-types).

## Recommended First Setup For A Guild

1. [Invite GuildYapper](https://discord.com/oauth2/authorize?client_id=1238194592982110248).
2. Run `/setup`.
3. Choose your region.
4. Choose `Guild / Alliance`.
5. Select your member role, officer role and log channel, or press **Create all for me** to have the missing ones created. Then press **Save and continue**.
6. Press **Set guild names** and add the guilds of your guild or alliance. Choose a nickname format if you want one.
7. Choose the waitlist mode. Add a vacation channel if members should be able to register vacations.
8. Choose what the Guild Tracker posts, and its channel.
9. Go through the checklist and set up everything marked ⚠️.
10. Register yourself with `/member update`. A signup needs at least one registered member.
11. Run `/signup nodewar` in the channel where your members should sign up. The signup is posted there.
12. Give your members the member role and ask them to run `/member update` once. `/member missing` pings everyone who hasn't yet.

```text
/setup
/member update
/signup nodewar
/member missing
```

::: tip Default Platoons
Guild / Alliance setup creates starter Node War platoons such as Main, Defense, and Flex. You can adjust these later with `/configure parties`.
:::

<!-- Screenshot wanted: Add a screenshot of the completed setup summary or /configure server overview. Suggested path: /screenshots/setup/setup-complete.webp -->

## After Setup

The next useful actions are:

```text
/configure server
/configure parties
/configure profiles
/configure class
/member missing
/signup nodewar
/premium
```

| Goal | Where to go next |
| --- | --- |
| Create events | [Signups](/features/signups) |
| Configure platoons and function roles | [Platoons and Function Roles](/events/platoons) |
| Configure waitlist and priority behavior | [Waitlist and Priority](/events/waitlist-and-priority) |
| Change server settings | [Server Settings](/configuration/server-settings) |
| Let members update their profile | [Members and Roster](/bot/members-and-roster) |
| Enable reminders and automation | [Schedulers](/bot/schedulers) |
| Check paid and trial status | [Premium](/premium) |

## Common Issues

### Setup opens a checklist instead of the first step

The server is already set up. Use the buttons in the checklist, or `/configure server` for every other setting. Only officers can open it.

### Guild Tracker is missing

Guild Tracker is only supported for EU, NA, and SA. If your server region is RU, MENA, SEA, KR, or JP, those commands are not available.

### The wrong people can use commands

Check the configured member and officer/admin roles in:

```text
/configure server
```

### A setup session expired

Run `/setup` again. Before you press **Save and continue**, an unfinished setup is kept for 12 hours at most and starts over when you run the command again. After that, everything you chose is saved and `/setup` opens the checklist.
