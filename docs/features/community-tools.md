---
description: "Merc ads, the merc board, verification messages and tierlist updates for Community servers."
---

# Mercs And Verify

Community servers get tools for public coordination: looking-for-merc posts, verification messages, and tierlist updates.

```text
/merc lf-signup
/verify post
/tierlist updates announce:false
```

## What It Does

- Posts looking-for-merc signup messages.
- Lists merc ads on the website's Merc Board.
- Posts verification messages.
- Shows or announces tierlist updates.

## Who Can Use It

The bot commands are for Community servers. Posting the merc signup message and the verification message needs the officer role. The [Merc Board](#merc-board) on the website works for anyone who logs in with Discord.

## Required Permissions And Config

- Community server type.
- Officer role for posting actions.
- Region selected during setup.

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

Members who confirm it get the member role chosen in `/setup`, if you picked one.

## Tierlist Updates From Discord

Community servers can announce or view recent tierlist updates.

```text
/tierlist updates announce:false days:7
```

Officers can announce updates to a channel and optionally mention a role.

## Common Issues

### I cannot place an ad on the merc board

You have no GuildYapper profile in that region. Run `/member update` on a server that uses GuildYapper, or switch the region at the top of the website.
