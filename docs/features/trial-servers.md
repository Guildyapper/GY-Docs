---
description: How Trial Server mode runs a separate applicant workflow from a normal guild Discord.
---

# Trial Servers

Trial Server mode creates a dedicated Discord workflow for applicants. It is separate from a normal Guild / Alliance server.

```text
/setup
/trial signup
/trial configure
/trial end result:passed reason:Good fit trialee:FamilyName
```

## What It Does

- Creates trial roles, categories, text channels, and voice channels.
- Posts a trial signup button.
- Creates private trial channels for applicants.
- Stores trial history.
- Lets staff end trials as passed, failed or withdrawn, in Discord or on the website.
- Archives completed trial channels.
- Gives officers a trial board on the website with notes, reminders, VODs and settings.

## Who Can Use It

Trial staff use the TrialMaster/officer role. Applicants use the trial signup button and receive access as Trialee.

## Required Permissions And Config

- A Discord server dedicated to trials.
- `/setup` run as Trial Server.
- Bot permissions to create roles, channels, categories, and invites. The default invite is recommended; the minimal-permission invite usually needs manual permission work for Trial Servers.
- TrialMaster/officer role and Trialee role configured.

::: warning Use A Dedicated Server
Trial setup creates several channels, roles, categories, and permissions. Do not run Trial Server setup on your main guild Discord unless you intentionally want that structure there.
:::

## What Setup Creates

| Type | Created item |
| --- | --- |
| Role | `TrialMaster` |
| Role | `Trialee` |
| Category | `Staff` |
| Category | `Trialee` |
| Category | `Trials` |
| Category | `Archive` |
| Text channel | `signup` |
| Text channel | `trial-history` |
| Text channel | `staff` |
| Voice channel | `Staff` |
| Voice channel | `General` |
| Voice channel | `GroupFights-1` |
| Voice channel | `GroupFights-2` |

<!-- Screenshot wanted: Add a screenshot of the generated Trial Server structure. Suggested path: /screenshots/trials/generated-structure.webp -->

## Trial Signup Message

If the signup message is deleted or you want to post it again, use:

```text
/trial signup
```

The message includes a button that applicants click to sign up for a trial.

## Trial Opening Message

The opening message is shown in every new trial channel. Edit it on the website under **Management > Trials > Settings > Welcome message**, with a live Discord preview, or in Discord:

```text
Apps -> Set Trial opening message
```

Placeholders are filled in for each trialee: `{user}`, `{family}`, `{class}`, `{gearscore}`, `{guild}` and `{vod}`. Image links in the text become a gallery. Saving an empty message restores the default text.

## The Trial Board

Officers open **Management > Trials** on the website. The board lists everyone on trial, filtered by Open, Overdue, Passed, Failed, Withdrawn or All, with a search over names, classes and answers.

Open a trial to see:

- the signup answers and how long they have been on trial,
- earlier trials of the same member ("Returning"),
- **notes** that only officers can read,
- a **reminder** (tomorrow, in 3 days, next week, or a date you pick). The bot posts it in the reminder channel when it is due,
- the trialee's uploaded **VODs**,
- the decision buttons: Pass, Fail or Withdrawn, each with an optional reason and feedback for the trialee.

Select several open trials to decide them in one go (up to 25 at a time). **Select the overdue ones** picks every overdue trial for you.

Tick **Close quietly** to close trials without any noise: nothing is posted, nobody is messaged or kicked and no role changes, but the trial channel is still archived so no stale channel is left behind. Use it to clean up trials that were never ended in Discord. Closed this way, up to 200 trials can go at once; the channels are archived in the background, and any that fail show **Not synced** with a **Resync** button.

A decision is saved first and then carried out in Discord: result message, kick or keep, and the optional DM, channel archive. If the bot cannot be reached, the trial shows **Not synced** and a **Resync** button.

Trial servers have no website registration for trialees. Staff with the TrialMaster role, the Administrator permission or server ownership get board access automatically.

## Settings

Everything below is under **Management > Trials > Settings** and needs officer rights on the trial server.

| Setting | What it does |
| --- | --- |
| Signups open | Closes the signup button and shows your message instead. |
| Minimum gearscore | Tells applicants below it so in the modal. |
| Signup modal | Edit, reorder, add or remove the questions (five at most, family name stays). Choice lists are supported. |
| Welcome message | The opening message, with placeholders and preview. |
| Home server | Links your main guild or alliance server, see below. |
| Overdue after (days) | Open trials older than this are marked overdue. |
| Daily summary | Posts the overdue trials once a day in the reminder channel. |
| Reminder channel | Where reminders and the summary go. |
| When a trial ends | Kick or keep the member after pass and after fail or withdrawn, and whether the trialee gets a DM with the result and feedback (off by default). |

Keep means the member stays and only loses the Trialee role. A withdrawn trial follows the setting for failed trials.

## Home Server And VODs

Trials are usually judged by the people of the main guild or alliance server. Link it as the **home server**:

- Its officers get the board, can read the settings and work on the trials, but cannot change the settings. Either side can unlink.
- Every trialee gets a personal **VOD upload link** in their welcome message and on the **My trial** page. The VODs land in the home server's VOD library and on the trial.
- Optionally, a passed trialee gets a one-use invite to the home server, inside the result DM (so the DM has to be on).

You need officer rights on the home server to link it. The upload links stop working when the trial is decided.

## My Trial

Trialees see their own trials on the website under **My trial** (`/trials`): the status, the result and feedback, and the upload link while the trial is open. They never see notes.

## Ending A Trial

Use the board, or `/trial end` in Discord. In Discord, `result`, `reason` and `trialee` are required and `feedback` is optional.

```text
/trial end result:passed reason:Strong performance trialee:FamilyName
/trial end result:failed reason:Did not meet requirements trialee:FamilyName feedback:Work on positioning
/trial end result:withdrawn reason:Left the trial trialee:FamilyName
```

When a trial ends, GuildYapper records the result, posts the outcome, renames the channel with `-passed`, `-failed` or `-withdrawn`, and moves the channel into an Archive category. If needed, it creates another Archive category when the current one is full.

::: warning Failed Trials Can Remove The Member
By default a failed trialee is kicked from the server. Change this in the settings (Keep) if you want them to stay. Make sure the selected trialee and result are correct before you decide.
:::

## Common Issues

### The signup button is missing

Repost it:

```text
/trial signup
```

### Trial channels are not private

Check TrialMaster and Trialee role permissions, then run:

```text
/trial configure
```

### Trial history is not posting

Check the configured trial-history channel in `/trial configure`.

### I cannot see the Trials page

You need officer access on the trial server or on its linked home server. Trial staff are added automatically when they hold the TrialMaster role or the Administrator permission, which can take up to 30 minutes after a role change.
