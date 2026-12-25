---
description: How GuildYapper tracks member profiles, gear, class/spec, and roster data across Discord and the website.
---

# Members And Roster

Member tools keep your GuildYapper roster usable: who is registered, which class/spec they play, their guild, gear, platoon (in-game party) assignment, attendance history, priority, and score snapshots.

<div class="quick-links">
  <a href="https://guildyapper.com/profile">Profile</a>
  <a href="https://guildyapper.com/management/roster">Roster</a>
</div>

## What It Does

- Lets members update their own profile.
- Lets officers view, sort, and filter the roster.
- Shows member details such as GS, AP, AAP, and DP, class/spec, guild, platoon, attendance, and scores.
- Helps officers find members who have not registered yet.
- Supports officer configuration for individual member settings such as priority, platoon, and signup display labels.

## Who Can Use It

Members can update and view their own information. Officers can manage member data and review server-wide roster views.

## Required Permissions And Config

- Member role configured in `/configure server`.
- Officer/admin role configured in `/configure server`.
- Guild names configured if your members should pick from known guilds.
- Optional profile update channel for gear updates and monthly gear change roundups.

```text
/configure server
/configure member member:@Member
```

`/configure member` opens a panel where you set the member's platoon (in-game party), force a sub-platoon, mark them as a platoon lead, and set their personal priority. See [Assigning Members](/events/platoons#assigning-members) for every field.

## Member Profile Updates

A profile starts with `/member update` in Discord — the website doesn't create one from scratch, only edits an existing one. Members should keep it current through either Discord or the website afterwards.

```text
/member update
```

Typical profile data includes:

| Field | Why it matters |
| --- | --- |
| Family name | Used in signups, roster, attendance, scores, and lookup. |
| Class/spec | Used for signup display, class distribution, class priority, and stats. |
| Gear (GS, AP, AAP, DP) | Shown on the roster as four separate values, used for sorting and roster context. |
| Guild | Used in roster filters, signups, and alliance views. |
| Garmoth link | Gives officers and the member a quick route to detailed gear. |
| Weekly availability | Registered per member; see [Availability](/features/attendance#availability) for how it's used. |

A profile is stored per region: family name, gear, and class apply to whichever region is currently selected. See [Regions](/getting-started/how-it-works#regions) for how the bot, website, and profile region scopes interact.

::: tip Website Profile
The [Profile page](https://guildyapper.com/profile) is usually easier for full profile cleanup because it has more room than a Discord modal.
:::

<ScreenshotFigure
  src="/screenshots/members/profile-page.webp"
  alt="Website profile page with family name, gear and class"
  caption="Members keep family name, guild, class and gear current on their profile."
  maxWidth="900px"
/>

## Listing Members

Use `/member list` for a Discord roster summary.

```text
/member list sorting:gearscore
/member list sorting:class
/member list sorting:guild
```

You can filter by guild if your server has multiple guild names configured.

```text
/member list sorting:gearscore guild-filter:ExampleGuild
```

Use `/member view member:@Member` ("View user's gear") to look up one member's gear and profile info directly. Members can only view themselves; officers can view anyone. For someone who has left, it shows [what your server keeps about them](#former-members) instead of their profile.

## Class Distribution

```text
/stats classes
```

`/stats classes` shows your own server's class distribution — how your registered members break down by class. This is separate from the public, site-wide [Class Statistics](/public-data/class-statistics), which aggregates popularity and performance across GuildYapper rather than one server's roster.

Useful for officers checking comp gaps or class stacking before adjusting class priority in `/configure class`.

## Finding Missing Registrations

Use `/member missing` when you want to see who has the Discord role but has not registered with GuildYapper yet.

```text
/member missing
/member missing role:@Member
```

::: info Private Responses
Many list and overview commands include a `private` option. Use it when the output is only useful for you or the officer team.
:::

## Officer Roster Management

The [Roster page](https://guildyapper.com/management/roster) is the main place for officer roster work.

Officers can review, per member:

- **GS, AP, AAP, and DP** as four separate gear values, not one gearscore number.
- A shortcut to the member's Garmoth link.
- Platoon assignment and class/spec.
- Personal priority and priority sources.
- Attendance percentage and recent attendance history.
- Attendance bars by state.
- A score snapshot that identifies its source (Ikusa or BDO OCR).
- Recent signups.

The **Weekdays** and **Date log** tabs show who signs up on which war nights. See [Attendance](/features/attendance#who-skips-which-days).

This is the same member details panel used by the [Platoon Builder](/events/platoon-builder#member-details).

<ScreenshotFigure
  src="/screenshots/members/roster-detail.webp"
  alt="Website roster with member stats and filters"
  caption="The roster shows the whole server at a glance: gear, combat performance, attendance and platoon."
  maxWidth="900px"
/>

## Former Members

The **Former** tab on the [Roster page](https://guildyapper.com/management/roster?view=former) lists everyone who was registered on your server and is not a member anymore, most recent first. Only officers can open it.

For each person you see:

- When they joined and left, and why they left if it is known (left Discord, kicked, banned or lost the member role).
- The family name, guild and class they had when they left.
- Their wars, kills, deaths, K/D, attendance and VODs from your server.
- Your officer note, which you can still edit.

The tab uses the same table, filters and details window as the normal roster. Scores cover every era unless you pick one.

Their gear, Garmoth link, availability and other profile data are hidden as soon as they leave. Nothing from wars they play elsewhere is shown.

A date marked **~** is an estimate from their first or last signup or score, because older joins and leaves were not recorded. For the same reason, the reason is often **Unknown** for people who left a while ago.

Someone who comes back moves to the normal roster again with their old scores. If they leave again, both stays are listed.

In Discord, `/member view member:@Member` shows the same dates, with the **Scores** and **Attendance** tabs.

## Common Issues

### A member is missing from signups

Check that they have the configured member role and have completed `/member update` or their website profile.

### A member appears under the wrong guild

Ask them to update their profile or have an officer edit the member in the roster.

### Officers cannot edit roster data

Check the officer/admin role in:

```text
/configure server
```
