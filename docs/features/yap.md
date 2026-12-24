---
description: How members save and post short community messages with the Yap feature.
---

# Yap

Yap is GuildYapper's lightweight community message feature. Members can save short messages, and the bot can later post a random saved yap.

```text
/addyap content:Remember to repair before war
/yap
```

## What It Does

- Stores server-specific yap messages.
- Posts a random yap with `/yap`.
- Adds four message context menu actions: Yap, Add Yap, Delete Yap, and Mute Yaps.
- Lets admins enable or disable Yap.
- Blocks role mentions by default.
- Can block all mentions if enabled in server config.
- Uses a cooldown to reduce spam.

## Who Can Use It

Guild / Alliance and Community servers can use Yap when it is enabled. Members can add and post yaps unless your server rules restrict it.

## Required Permissions And Config

- Yap enabled in `/configure server`.
- Member role configured.
- Optional custom cooldown configured in `/configure server`.
- Optional "block all mentions" setting enabled for stricter safety.

## How To Use It

1. Add a message.

```text
/addyap content:Hydrate before nodewar
```

2. Post a random yap.

```text
/yap
```

3. Manage yaps through the message [context menu](#message-context-menu).

::: info Cooldown
The default yap cooldown is 3 minutes. Officers can set a custom cooldown in `/configure server`.
:::

::: warning Mentions
Role mentions are blocked by default. If your community keeps trying to add noisy yaps, enable the setting that blocks all mentions.
:::

## Message Context Menu

Right-click (or long-press) a message and open **Apps** for four yap actions:

| Action | What it does |
| --- | --- |
| Yap | Replies to the message with a random saved yap. |
| Add Yap | Turns the selected message into a new saved yap. |
| Delete Yap | Officers only. Removes a yap and logs it to the log channel. |
| Mute Yaps | Stops the bot from mentioning you when someone yaps on your messages — the only control an annoyed member has. |

New and deleted yaps are written to the log channel. A new yap has the buttons **Delete** and **Delete & Blacklist**, a deleted one has **Blacklist**. Only officers can use these buttons. Very long yaps (over 1024 characters) are logged without buttons.

<!-- Screenshot wanted: Add a screenshot of a yap message in Discord. Suggested path: /screenshots/yap/yap-message.webp -->

## Common Issues

### `/yap` does nothing useful

Add some yaps first:

```text
/addyap content:Your message
```

### A yap with mentions is rejected

That is expected. Mentions are restricted to prevent abuse.

### Users are spamming yaps

Increase the custom cooldown or disable Yap in:

```text
/configure server
```
