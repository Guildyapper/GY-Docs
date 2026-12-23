---
description: "Recruiting posts, merc ads and the merc board, and verification tools."
---

# Recruiting, Mercs, And Verify

Community servers get tools for public coordination: recruiting posts, looking-for-merc posts, and verification messages.

```text
/recruiting register
/merc lf-signup
/verify post
```

## What It Does

- Registers guilds in the recruitment browser.
- Updates or removes recruiting entries.
- Posts looking-for-merc signup messages.
- Posts verification messages.

## Who Can Use It

These commands are intended for Community servers. Recruiting updates are tied to the user/server responsible for the guild entry. Verification and merc post permissions depend on your configured roles.

## Required Permissions And Config

- Community server type.
- Officer/admin role for controlled posting actions.
- Region selected during setup.

## Recruiting Browser

Register a guild:

```text
/recruiting register guildname:Example dc-server-link:https://discord.gg/example gs-requirement:700 region:EU
```

Optional fields include a second contact and region.

The command asks for a recruiting description in a Discord modal. Discord markdown is supported.

::: warning Discord Invite Links
The invite is only shown as a Discord invite when it starts with `https://discord.gg/`. Other links are hidden.
:::

Update a guild:

```text
/recruiting update gs-requirement:720
```

Remove a guild:

```text
/recruiting remove region:EU
```

<div class="screenshot-slot">
  <strong>Screenshot placeholder</strong>
  Add a screenshot of a recruiting browser post.
  Suggested path: `/screenshots/community/recruiting-post.webp`
</div>

## Merc Posts

Use merc posts when a community wants to collect players looking for merc spots.

```text
/merc lf-signup
```

An officer runs the command once in the channel. It posts a message with a **Post Ad** button. Players press it, choose today or tomorrow, and check their family name, gear score and class. They can edit or delete their ad with the buttons on it.

To post an ad, a player needs a GuildYapper profile in the server's region. They create it with `/member update` on a Guild / Alliance server that uses GuildYapper.

Ads are deleted from the channel about an hour after the war starts.

## Merc Board

The [Merc Board](https://guildyapper.com/merc) on the website lists the merc ads of your region in one place. Ads posted with the bot show up there too. You find it in the **Wars** menu, and you need to log in with Discord.

**Looking for a merc**

- Pick a day, or filter by class, gear score, and capped or uncapped gear.
- An ad shows the player's class, gear and guild. If their family name has wars on GuildYapper, it also shows how many in the last 180 days and their K/D.
- Officers of any GuildYapper server can message the player on Discord from the ad.

**Offering yourself**

1. Press **Advertise myself**.
2. Choose the war day, up to 7 days ahead.
3. Check your family name, class and gear score. They come from your profile, like your AP, AAP, DP and guild.
4. Add a note if you like, then press **Post ad**.

You can have one ad per war day and 7 open ads in total. Posting again for the same day updates your ad. Your own ads are at the top of the board, where you can edit or remove them. Removing an ad also deletes its Discord message if it was posted with the bot.

An ad you place on the website is only on the board. It is not posted in a Discord channel.

## Verification Message

Post the verification message with:

```text
/verify post
```

## Tierlist Updates From Discord

Community servers can announce or view recent tierlist updates.

```text
/tierlist updates announce:false days:7
```

Officers can announce updates to a channel and optionally mention a role.

## Common Issues

### I cannot place an ad on the merc board

You have no GuildYapper profile in that region. Run `/member update` on a server that uses GuildYapper, or switch the region at the top of the website.

### Recruiting description is rejected

Rewrite the description without inappropriate content and submit again.

### The guild already exists

Use `/recruiting update` instead of registering a duplicate.

### The invite is not visible

Use a permanent `https://discord.gg/...` invite link.
