---
description: "Platoons and function roles: how a server defines its in-game parties and the signup labels that go on members."
---

# Platoons And Function Roles

A **platoon** is an in-game party. The default platoon is always available and cannot be removed. The order of platoons in the list is the order they display on a signup.

```text
/configure parties
```

## Who Can Use It

Officers/admins configure platoons and function roles. Members see their assignment reflected on signups.

## Platoon Settings

| Setting | What it does |
| --- | --- |
| Name | Display name on signups and party views. |
| Discord role | Role used to identify or assign members of that platoon. |
| Priority | Adds priority to members in that platoon. |
| Exclude class | Members of this platoon get no class priority and do not count for class limits. Useful for Defense or utility platoons. |
| Size | Maximum members in one platoon before overflow behavior starts. |
| Overflow | `SPLIT`, `OVERFLOW` or `LIMIT`. |
| Target | How many members you want in the platoon. Below it, the signup can ask for volunteers. |
| Fill first | Website only. When a spot opens, waiting members of this platoon go in before anyone else until the target is reached. |
| Limits | Website only. Rules such as "at most 6 members". See [Limits](/events/waitlist-and-priority#limits). |

<ScreenshotFigure
  src="/screenshots/parties/platoon-config.webp"
  alt="Platoons tab with the settings of each platoon"
  caption="The Platoons tab on the website mirrors /configure parties."
  maxWidth="900px"
/>

## Overflow Behavior

| Overflow | Behavior |
| --- | --- |
| `SPLIT` | Splits a large platoon into equal sub-platoons such as Main 1 and Main 2. |
| `OVERFLOW` | Keeps the platoon capped and moves extra members to the default platoon. |
| `LIMIT` | Keeps the platoon capped and leaves excess members on the waitlist. |

::: tip SPLIT Is Best For Large Flexible Groups
Use `SPLIT` when a platoon can become multiple balanced groups. Use `LIMIT` when a group is truly capped.
:::

## How Split Platoons Work

When a platoon uses `SPLIT`, GuildYapper tries to make clean sub-platoons:

1. Members pinned to a sub-platoon are placed first.
2. Sub-platoons are kept as equal in size as possible.
3. Special roles such as BSR, PA, and Shai are spread across sub-platoons where possible.
4. Classes and gearscore are balanced as a secondary improvement.
5. Shortly before the war, members stay where they are.

The [Platoon Builder](/events/platoon-builder) shows the result with the reason for each member, and lets officers set the number of sub-platoons, their size, and locks for one event.

Example: if Main has a limit of 20 and 44 attending members, it can become Main 1, Main 2, and Main 3.

::: warning Forced Party Index
If an officer forces a member into Main 2 for one event, GuildYapper treats that as intentional and does not move them just to make the math prettier. If Main 2 does not exist, for example because only one platoon is needed, the member is placed normally and the builder shows a warning.
:::

## Function Roles

Function roles are **signup labels, not Discord roles**. Each one has an emoji, an optional priority, class exclusion, and optional [limits](/events/waitlist-and-priority#limits). Out of the box, GuildYapper ships Elephant Rider, Shotcaller, and BSR Target. Function roles are assigned globally as a member's default and can be overridden per profile.

Function roles are also created and edited through `/configure parties`, on the Roles tab on the website.

<ScreenshotFigure
  src="/screenshots/parties/function-roles.webp"
  alt="Roles tab listing function roles with emoji, priority and limits"
  caption="Function roles carry an emoji, priority and optional limits, and are assigned to members."
  maxWidth="900px"
/>

## Assigning Members

A member's platoon and function role assignment can be global or overridden per profile. On the website, dragging a member into a platoon changes their global assignment. Cards marked with a dot indicate a profile override of the roster default.

Configure member-level assignment in Discord:

```text
/configure member member:@Member
```

Press **General Settings** to fill in this form:

| Field | What it does |
| --- | --- |
| Party | Sets the member's platoon. |
| Party Index | Forces the member into one sub-platoon, for example `2` for Main 2. |
| Party Leader | Marks the member as a platoon lead (🔵). |
| Member Priority | Sets the member's personal priority. |
| Custom Emoji (Premium) | An emoji shown next to the member on signups. |

The same panel has **Function Roles**, **Set Vacation** and **View Attendance** buttons.

To build the composition of one specific event instead of the server default, use the [Platoon Builder](/events/platoon-builder).

## Temporary Vs Permanent Platoon Moves

The website platoon builder and Discord management actions can handle two kinds of moves:

| Move type | Use it when |
| --- | --- |
| Temporary event move | You only want this member moved for the current signup. |
| Server roster move | You want this member's default platoon assignment changed for future signups. |

<ScreenshotFigure
  src="/screenshots/parties/platoon-builder.webp"
  alt="Platoon Builder with the participant pool, composition summary and member details"
  caption="The Platoon Builder handles temporary and permanent moves for one event."
  maxWidth="900px"
/>

## Where To Go Next

See [Waitlist and Priority](/events/waitlist-and-priority) for how platoon priority combines with class, individual, and waitlist-streak priority. See the [Glossary](/reference/glossary) for other GuildYapper and Black Desert terms used across these docs.
