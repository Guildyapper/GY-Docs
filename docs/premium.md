---
description: Premium and VIP pricing, the full list of what Premium unlocks, and what happens to your config when it lapses.
---

# Premium

Premium unlocks advanced automation and customization for a GuildYapper server while supporting development.

```text
/premium
```

## Plans

| Plan | Price | Includes |
| --- | --- | --- |
| Free | — | Signups, attendance, roster, scores, and every public tracker, plus the 5 default signup profiles, 5 function roles, 10 [limits](/events/waitlist-and-priority#limits), and 1 personal War Map plan. |
| Premium | US$11.99/month | Everything listed in [What Premium Unlocks](#what-premium-unlocks) below. |
| VIP | US$24.99/month | The same feature set as Premium, plus priority support and priority for feature requests. |

::: info VIP Does Not Unlock More Than Premium
VIP unlocks **exactly the same features** as Premium. On top of that it adds priority support in the support Discord and priority for bot and website feature requests. It exists for guilds that want to back GuildYapper's development at a higher level.
:::

Prices are set by Discord's store, billed in US dollars as a recurring subscription, and are managed and cancelled from Discord's own user subscription settings.

<ScreenshotFigure
  src="/screenshots/premium/plans.webp"
  alt="Free, Premium and VIP plan cards"
  caption="Free, Premium and VIP plans as shown on guildyapper.com/premium."
  maxWidth="900px"
/>

## What Premium Unlocks

- **VOD Reviews** — timestamped notes and Ikusa context on top of any uploaded recording. See [VOD Reviews](/features/vod-reviews).
- **Scheduler automation** — automatic signup posting and closing, pre-war announcements, inactive-member checks, up to 8 undecided reminders, and delayed undecided DMs. See [Schedulers](/bot/schedulers).
- **Attendance safeguards** — no-show penalties and an attendance watch channel for stale responses. See [Server Settings](/configuration/server-settings).
- **Voice check** — automatic pings for signed-up members who are not in voice shortly before Node War. See [Attendance](/features/attendance#voice-check).
- **Smart signup flow** — auto-signup from weekly availability, waitlist move DMs, and a preview of the [draft](/features/draft) before it applies. See [Server Settings](/configuration/server-settings) and [Waitlist and Priority](/events/waitlist-and-priority).
- **Flexible signup layouts** — custom signup profiles, unlimited function roles and [limits](/events/waitlist-and-priority#limits), custom class groups, and per-profile limits and platoon settings. See [Event Types and Signup Profiles](/features/signup-profiles).
- **War Map planning** — shared server maps for rotations and callouts, also shown on Ikusa map reviews, and up to 25 personal maps per member. See [Streams and Tools](/public-data/streams-and-tools#war-map).
- **No partner ads** for signed-in members.
- **Guild page extras** — [Best in class](/features/guild-pages#best-in-class) cards for your top ranked members, 48 showcased members instead of 24, extra themes, and your own colours, fonts, and shapes for your public guild page. See [Guild Pages](/features/guild-pages#themes-and-premium).
- **Member markers, a custom bot profile, and officer DMs** — covered below in [Included Features](#included-features).

## Who Can Use It

Any member in the Discord server can open `/premium`. Activating the free trial requires the officer role. Purchasing is handled through Discord's subscription flow when available.

## Required Permissions And Config

- GuildYapper must be set up on the server.
- Officer role is required to activate the 30-day trial.
- Premium features apply to the server/alliance where the subscription is active.

::: info Payments Are Handled Through Discord
`/premium` shows Discord Premium buttons when they are available. If those buttons do not load, use the `Open Store` button shown in the Premium message.
:::

## Included Features

### Advanced Schedulers

Premium unlocks automation through:

```text
/configure scheduler
```

Premium scheduler features include automatic Node War signup posting, automatic signup closing and cleanup, pre-Node War announcements, inactive-member checks, and additional DM options.

### Signup Customization

Premium enables richer signup personalization through member configuration.

```text
/configure member member:@Member
```

Use this for custom member labels or emojis that should appear in signups, such as special roles or utility notes.

### Custom Bot Profile

Premium lets a server customize the bot profile for that Discord.

```text
/configure server
```

Available custom profile fields include nickname, bio, avatar, and banner where Discord allows the bot to update them.

### Direct Message Utilities

Premium unlocks direct-message helpers for flows such as waitlist move DMs, selected participant DMs, and scheduler-related DMs.

::: warning Members Can Block DMs
Premium enables the bot-side feature, but Discord users can still block DMs or have privacy settings that prevent delivery.
:::

<!-- Screenshot wanted: Add a screenshot of the /premium status message. Suggested path: /screenshots/premium/premium-status.webp -->

## 30-Day Trial

Servers can activate a one-time 30-day Premium trial from `/premium`.

Rules:

1. The user activating the trial must have the officer role.
2. The server can only use the trial once.
3. A trial cannot be activated if a paid/manual subscription is already active.
4. A new trial cannot be activated while another trial is active.

```text
/premium
```

::: tip Trial First
Use the trial before redesigning your scheduler setup. It gives officers enough time to test automatic posting, closing, DMs, and inactive-member checks with real events.
:::

## Subscription Ownership

GuildYapper's Premium message states that any member on the Discord server can purchase the subscription for the alliance.

::: warning Purchaser Leaves The Server
Subscriptions are cancelled when the user who purchased the subscription leaves the Discord server.
:::

## What Happens When It Ends

When Premium ends, your configuration is **preserved** — it simply stops applying until Premium is active again.

The one exception is the custom bot profile: it is reverted, since a Premium-only avatar or nickname would otherwise stay visibly active on a server without an active subscription.

## Store And Donations

The Premium message includes:

- Premium subscription button.
- VIP subscription button when available.
- Activate 30-Day Trial.
- Open Store.
- Donate instead through Ko-fi.

## Common Issues

### Premium buttons do not load

Use the `Open Store` button in `/premium` or directly with [this link](https://discord.com/discovery/applications/1238194592982110248/store).

### Trial activation is disabled

The server may already have an active subscription, an active trial, or a previously used trial.

### A Premium feature still looks locked

Run `/premium` to check status, then reopen the feature command after Discord updates the entitlement.