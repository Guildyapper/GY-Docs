---
description: How effective priority is calculated and how waitlisted members move into open spots.
---

# Waitlist And Priority

A **platoon** (in-game party) is one of several sources that add up to a member's effective priority. This page covers how that priority stack is built, how waitlist mode uses it, and how officers check why a specific member did or did not get a spot.

```text
/priority view
/configure class
/configure server
```

## Who Can Use It

Officers/admins configure waitlist behavior and priority. Members are affected by it. `/priority view` is for officers only.

## The Priority Stack

In Custom Priority waitlist mode, GuildYapper sums four sources for each member:

- Class priority, from `/configure class`.
- Platoon priority, from the member's platoon.
- Function role priority, from the member's function role.
- Personal priority, set per member.

::: info Priority Adds Together
These four sources are added together to produce a member's effective priority. `/priority view` shows exactly that combined number for every registered member.
:::

## Dynamic Class Types

```text
/configure class
```

Class configuration lets officers give a class/spec a priority and a type: `DEFAULT`, `PA`, `BSR`, or `SHAI`. The form has these fields:

| Field | What it does |
| --- | --- |
| Class | The class being configured. |
| Spec | Succession, Awakening, or Both. |
| Type | Class type: `DEFAULT`, `PA`, `BSR`, or `SHAI`. |
| Priority | Priority value for that class/spec. |

Classes typed `PA`, `BSR`, or `SHAI` get a marker on the signup so officers can see them at a glance, and they are spread across split platoons instead of clustering in one. To cap how many of a type get in, add a [limit](#limits).

**Reset ALL configs to default** deletes every class config with its priority and type, and turns off limits on class types. It asks for confirmation first, because it cannot be undone.

::: tip Class Priority Is A Planning Tool
Use it to express what your comp needs, not as a permanent judgment of members. Keep priorities understandable for officers.
:::

## Limits

Limits are rules such as "at most 4 Shai" or "prefer at most 6 in Defense". You set them on the website, under [Signup Profiles](https://guildyapper.com/management/signup-profiles):

- on the **Platoons** tab for a platoon,
- on the **Roles** tab for a function role,
- on the **Classes** tab for a class type or your own class group (Premium), for example "Rangers".

| Kind | What it does |
| --- | --- |
| at most | Hard cap. Once that many match, more matching members stay on the waitlist. Officers can still move them in by hand. |
| prefer at most | Soft cap. Past that number, matching waitlisted members lose the priority you enter. Only matters in Custom Priority waitlist mode. |
| at least | When a spot opens and fewer are attending, a matching waitlisted member goes first. No spot is held open. |
| exactly | At least and at most with the same number. |

Platoons only take **at most** and **prefer at most**. For a minimum, use the platoon's **Target** with **Fill first**. See [Platoon Settings](/events/platoons#platoon-settings).

A limit can be a number of members or a percentage of the signup's spots. **at least** has no effect in Manual waitlist mode. Limits never remove somebody who is already attending.

Free servers can have 10 limits. Premium removes the cap and adds class groups and separate limits for a single signup profile.

## Waitlist Modes

Waitlist mode is configured in:

```text
/configure server
```

| Mode | Meaning |
| --- | --- |
| Default | Earlier signups move in first. |
| Custom Priority | Higher effective priority moves in first. |
| Gearscore | Higher gearscore moves in first. |
| Random | Move-ins are randomized. |
| Manual | GuildYapper does not automatically move waitlisted members. |

When two members are otherwise tied, the waitlist tie-breaker decides between them: earlier signup time, or random.

## Fair Mode

Fair mode gives members extra priority when they were waitlisted on previous Node Wars. Officers can decide how much priority is added per waitlisted Node War, and there is a switch deciding whether `Can't` also counts as a waitlist appearance.

::: info Fair Mode Goal
Fair mode helps members who repeatedly miss the final roster get a better chance later, while still letting officers keep class and platoon needs in the system.
:::

## Move Notifications

When a member moves from waitlist to attending, GuildYapper can announce it in the signup's channel and DM the member directly (Premium). The notification window sets how many minutes before the event this applies, with `0` meaning notify on every move regardless of timing.

## Checking Priority

```text
/priority view
```

`/priority view` is the tool for answering "why did this member get in and that one didn't." It has three buttons, and its footer prints the breakdown verbatim:

```text
Individual + Party + Class + Function roles = Total Priority
```

| Button | Shows |
| --- | --- |
| Member list | Registered members and their effective priority. |
| Config overview | A compact view of all class priorities. |
| Get CSV | The full priority configuration as a CSV file. |

<!-- Screenshot wanted: Add a screenshot of /priority view. Suggested path: /screenshots/parties/priority-view.webp -->

## Moving Extra Attendees To The Waitlist

When caps change, officers can use **Move extra members to waitlist** in the signup's Officer actions menu. This is useful after lowering a cap or cleaning up a signup that had too many Can responses.

## Common Issues

### A platoon split looks uneven

Check forced platoon indexes, platoon sizes, and special role distribution. GuildYapper may keep some assignments stable even if a perfect split would require moving them.

### A member did not move from waitlist

Check waitlist mode, cap, [limits](#limits), signup status, priority, and whether manual mode is enabled.

### A member keeps returning to the same platoon

They may have a permanent server platoon assignment. Update it in the roster or `/configure member`.
