---
description: How guilds upload and review war score sessions from screenshots or Ikusa logs.
---

# Scores

Scores let your guild collect war results from screenshot uploads or Ikusa logs, then review sessions on Discord and the website.

<div class="quick-links">
  <a href="https://guildyapper.com/management/scores">Scores Management</a>
  <a href="https://guildyapper.com/scores">Personal Scores</a>
  <a href="https://guildyapper.com/class-performance">Class Performance</a>
</div>

## What It Does

- Uploads Ikusa logs, scoreboard screenshots and `.csv` exports through Discord or the website.
- Takes up to 6 files in one Discord upload, also a log and screenshots together.
- Links score sessions to signups where possible. A war without a signup can be uploaded too: see [Uploading Without A Signup](#uploading-without-a-signup).
- Shares the war result with the linked signup. Pick a result during upload only to report one that differs from what is shown. See [War Results](/features/signups#war-results).
- Shows alliance, guild, player, class, and session-level breakdowns.
- Gives members personal score history and analytics.

## Who Can Use It

Members can upload and view personal scores where allowed. Officers manage server score sessions.

## Required Permissions And Config

- Guild / Alliance server type.
- Member role for normal access.
- Officer/admin role for management pages and corrections.
- A signup is optional. It ties the scores to an event, adds the signup history and the VOD link, and lets GuildYapper check who was signed up but did not show.

## Discord Commands

```text
/scores menu
/scores upload file:score.png
```

**`/scores menu`** lists your server's last 10 wars with result and uploads. Pick one to open it as described in [Scores Of One War](#scores-of-one-war). It also has **Upload scores** and links to the scores pages on the website. With `private:False` the list is posted for everyone, and each member who picks a war gets a private answer.

**`/scores upload`** takes the files first, then asks for the rest. It is handy for a screenshot you want to paste.

## Uploading On Discord

Press **Upload scores** in the menu or on a war, or use `/scores upload`. It is one form for everything:

| Field | What to enter |
| --- | --- |
| Signup | The signup of the war. The last 14 are listed. |
| Files | An Ikusa log (`.log`, `.txt`, `.json`), screenshots of the scoreboard, or a `.csv`. Up to 6 files, with one log at most. |
| Event type | Node war, siege, GvG or other. |
| Your side | For a log: your alliance, or your guild if it fought alone. For a scoreboard: the guild on it. |
| Scores channel | Where the war summary is posted. |

GuildYapper tells the files apart by itself. If your side is not in the list, choose **Another name** and type it in the next step. When you pick your alliance and also upload a scoreboard, the scoreboard is saved for your own guild, and the answer tells you which one.

::: tip Use Clear Screenshots
BDO OCR depends on image quality. Use clean, readable scoreboard screenshots and avoid heavy compression.
:::

## Scores Of One War

Press **Warscores** on a signup to see how that war went. Only you see the answer:

- the result, the duration and your side's kills and deaths
- **your own score** and your place by kills, once you registered your family name with `/member update`
- which upload is still missing, with **Upload scores** to add it
- **Full summary**, the player table and charts of the war

Officers also find **Post summary** and the delete buttons there. Posting updates the message when the summary is already in that channel.

A war uploaded without a signup opens from `/scores menu` too. Add or delete its uploads on the website.

## Ikusa Or OCR

Ikusa is the recommended score source, with BDO OCR as the alternative.

**Ikusa**

- Alliance-wide scores from one log.
- Automatic class detection.
- Guild-level score breakdowns.
- Automatic merc detection.
- Needs one member to run the Ikusa logger during the war, then upload the log afterward.

**BDO OCR**

- No third-party app needed — any member can upload a screenshot quickly.
- Detects structure kills.
- Accuracy depends on screenshot quality.

Both can be uploaded for the same war, and they become one summary.

::: tip Ikusa By Default, OCR To Fill Gaps
Recommend Ikusa as your server's default score source, and keep BDO OCR available as a quick fallback for members without a log.
:::

## Allies And Mercs From The Logger

In an alliance, one player running the Ikusa logger covers the other guilds too. The war page lists their players with an **ally** tag and their guild, and hired players with a **merc** tag. Their numbers count for their own guild, not for the guild that uploaded.

- **Kills and deaths** come from the combat log and cover the whole side.
- **Damage, healing and CCs** of allies show only where the game sent them to the uploader's logger. This can be every allied player, some of them or none.
- Allied numbers come from the logger's live readings, so damage and healing can be a little low.
- When the allied guild uploads its own scoreboard, its numbers replace these.

## One Summary Per War

Each war gets one summary message in your scores channel, no matter how many files were uploaded for it. It shows the war result and time, the alliance and guild kills and deaths, the enemy alliances and a table of every player with the Ikusa log and scoreboard numbers side by side.

Upload the Ikusa log first or the scoreboard first, or both together from the logger — the summary is built once and **edited** when more data arrives, not posted again. The footer shows which sources it uses and when it was last updated. Players the scoreboard does not list show a dash in the scoreboard columns.

## Uploading Without A Signup

You do not need a signup to upload a war on the website or from the Ikusa logger.

- **Signup chosen:** the scores go to that signup, as always.
- **No signup chosen, one signup on the war day:** that signup is used.
- **No signup chosen, several on the war day:** pick the one the war belongs to.
- **No signup on the war day:** choose **No signup**, then the war day and the event type. The recent days without a signup are listed, up to 30 days back.

A war without a signup counts in server stats, on the war page and in the Discord summary like any other. It has no signup history, no VOD link and no no-show check. Two wars of the same type on one day without a signup count as one war, so give them different event types or keep a signup for each. The logger can also pick the Discord channel for the summary of each server you upload to.

## Connecting The Ikusa App

The website has a login-completion step for pairing an external app — this is how the Ikusa logger links to a GuildYapper account. It comes before your first Ikusa upload.

## BDO OCR Scores

BDO OCR uses in-game scoreboard screenshots. It is fast and easy because any member can upload screenshots, but OCR may need review when the image is low quality.

Common BDO score fields include kills, deaths, damage, damage taken, CCs, fort damage, cannon stats, traps, healing, and alive/death time where available.

## Ikusa Scores

Ikusa uploads use log data from the Ikusa logger. They can provide alliance-wide combat detail, enemy alliance/guild breakdowns, killfeed context, killstreaks, and class/player relationships.

::: info Two Score Sources
GuildYapper keeps BDO OCR and Ikusa as separate score sources. A war that has both is still one war on the website.
:::

## Threat

**Threat** tells you how dangerous the players you killed were. A kill on a Ranger who usually takes many kills counts for more than a kill on someone who barely scores.

It is shown as a percentage next to K/D. **+6%** means your kills were worth 6% more than an average kill, **−10%** means they were worth 10% less. Hover over it to see your **Threat K/D**, which is your K/D with those weights.

### How a kill is weighted

| Part | What it is |
| --- | --- |
| Class and spec | A fixed weight for each class, Succession and Awakening separately. It comes from the class's damage per hour on scoreboards. Hover over the word **Threat** to see the full list. |
| The killed player's record | How many kills that player usually takes on your alliance's side per war, compared with the average enemy, over the 90 days before the war. One good or bad war does not move it much. |

A player without an earlier war is judged by the current war alone, with less effect.

### Boss Hunter And Crop Farmer

With at least 5 kills, a player can get a label:

- **Boss hunter**: Threat of +15% or more. Mostly dangerous players.
- **Crop farmer**: Threat of −15% or less. Mostly easy ones.

### Where you see it

- The **Threat** column in the player tables of a war and in your server's Stats tab.
- A player's popup in a war, with their **Biggest kills** and what each kill counted.
- A player's career popup and the member details in the roster.

::: info Ikusa Kill Logs Only
Only a kill log says who killed whom. Wars with just a BDO OCR scoreboard have no Threat and are left out of the career numbers.
:::

## Personal Stats

Personal stats surface through `/member view` ("View user's gear") and the personal pages on the website.

<ScreenshotFigure
  src="/screenshots/scores/personal-scores.webp"
  alt="Personal scores page with all-time record, K/D and highlights"
  caption="Your personal scores: all-time record, killstreaks, best war and average rank."
  maxWidth="900px"
/>

## Server Score Stats

The [Scores Management](https://guildyapper.com/management/scores) page has two tabs: **Wars**, which lists each war once with whatever was uploaded for it, and **Stats**, with filters.

The Stats tab includes:

- A historical record card with cumulative K/D across all wars.
- Highlights for top killer, best average K/D, longest streak, largest killfeed, and war MVP.
- A K/D-over-wars chart.

## Website Score Pages

| Page | Link | Use it for |
| --- | --- | --- |
| Scores Management | [Open](https://guildyapper.com/management/scores) | Officer upload, review, and session management. |
| Personal Scores | [Open](https://guildyapper.com/scores) | Member personal uploads, bookmarks, and stats. |
| Class Performance | [Open](https://guildyapper.com/class-performance) | Comparing class-level performance from score data. |

Each score session has its own link, keyed by source and public identifier, so it can be shared outside Discord. A VOD can be attached to a session — see [VOD Reviews](/features/vod-reviews).

<ScreenshotFigure
  src="/screenshots/scores/session-detail.webp"
  alt="Scores Management list of Ikusa sessions with results and matchups"
  caption="Scores Management lists your wars with result, matchups, kills, deaths and K/D."
  maxWidth="900px"
/>

## Common Issues

### OCR got a value wrong

Use the website management page to review and correct the session if you have officer access.

### The score is not linked to a signup

Choose the related signup during upload or manage the session afterwards if the page offers the association. If the war had no signup, upload it with **No signup** instead: see [Uploading Without A Signup](#uploading-without-a-signup).

### A member cannot see personal stats

Make sure their GuildYapper profile/family name matches the uploaded score data closely enough to resolve them.
