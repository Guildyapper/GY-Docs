---
description: The website tool for building one event's composition, with staged changes and Discord hand-off.
---

# Platoon Builder

The Platoon Builder is a website tool for assembling the platoon (in-game party) composition of one specific event. Open it from the Signups page: a **Platoon Builder** button appears on the event card, in the signup list row, and inside the event's detail view.

This page covers the builder itself. For how platoons are configured and how members get their default assignment, see [Platoons and Function Roles](/events/platoons). For how priority decides who gets a spot, see [Waitlist and Priority](/events/waitlist-and-priority).

<ScreenshotFigure
  src="/screenshots/parties/platoon-builder.webp"
  alt="Platoon Builder with the participant pool, composition summary and member details"
  caption="Pool and filters on the left, composition summary and platoons on the right, member details below."
  maxWidth="900px"
/>

## Who Can Use It

The Platoon Builder is for officers/admins only. It is a management tool.

## Same Platoons As Discord

The builder shows the same platoons, in the same order, as the signup message in Discord. A status line above the board says whether Discord is up to date, still updating, or could not be updated. Changes made elsewhere, such as new gear or a class change, reach the signup message within about a minute.

Hover a member's name, or select the member, to see why they sit in that platoon. Warnings above the board list anything that could not be applied, such as a member pinned to a platoon that does not exist.

## Platoon Count, Size And Lock

For platoons with `SPLIT` overflow you can adjust one event without touching the server settings:

| Control | Effect |
| --- | --- |
| Add platoon / Remove platoon | Sets the number of sub-platoons for this event. **Back to automatic** lets attendance decide again. |
| Size | Sets how many members one sub-platoon takes in this event. |
| Lock | Keeps exactly the members shown. Nobody is added or moved out automatically. |

Moving a member into a sub-platoon **pins** them there, shown as a short note under their name. Select the member and use **Unpin for this war** to let GuildYapper place them again. A pin never creates a platoon.

If every sub-platoon is locked, anyone who signs up afterwards is listed under **No platoon**, in the builder and in Discord.

## Moving And Swapping People

Drag a member (or a selection of several) to move them:

| Drop on | Result |
| --- | --- |
| The board, dragged in from the pool | Marks them **Can**. The platoon stays automatic: nobody is pinned to the platoon they happened to land on, so there is nothing to set back to auto. |
| A platoon, dragged from another platoon | Moves them into that platoon, pinned for this war. The label says what will happen, for example **Move to Main 2**, and notes when the platoon is already full. |
| Another person | **Swaps** the two. See below. |
| The pool | Moves them to the waitlist. |

The place you drag from dims while you drag. A platoon that cannot take the drop, such as the one the member is already in, shows a "not allowed" cursor instead of looking open.

**Swap.** Drop one platoon member onto another and the row lights up solid with **Swap with** and the dragged name, and the bar on top of that list names both people and where they are, for example **Swap Niyah (Main 1) ⇄ Atteria (Main 2)**. Release to trade places:

- Two people in different platoons trade platoons.
- A person in a platoon and a person on the waitlist trade too: the waitlisted one is marked attending and lands in that platoon, the other goes to the waitlist. For this one hold **Shift** while you drop, so dragging people in or out never bumps somebody by accident. Without Shift the bar says **Move to Can · hold Shift to swap with Atteria**.
- Two people in the same platoon, or two on the waitlist, cannot be swapped.
- Only one dragged person swaps. A dragged selection of several moves as above.

With exactly two people selected, a **Swap the two** button does the same without dragging. If the two cannot be swapped, hover the button to see why.

A swap never changes how many people a platoon holds. In Planner mode it is one pending change you can undo with `Ctrl+Z`, and it follows the **Applies To** choice like any other move.

## Shortly Before The War

From 30 minutes before the start, members stay in their sub-platoon so nobody has to switch parties in game. At most single members move to even out sizes and specialists. The number of platoons can grow but does not shrink on its own. When attendance drops far enough, the builder offers **Merge**, which removes the last sub-platoon and moves only its members.

## Applies To

Every move in the builder is made with an **Applies To** choice:

| Option | Effect |
| --- | --- |
| This signup | Changes the member's platoon for this event only. |
| Default party | Changes the member's standing platoon assignment, used for future events too. |

This is the temporary-versus-permanent distinction from [Platoons and Function Roles](/events/platoons), turned into a switch you set before making a move.

## Instant And Planner

**Changes** mode controls when a move actually takes effect:

| Mode | Behavior |
| --- | --- |
| Instant | Each change writes immediately. |
| Planner | Changes accumulate as a pending count and only apply when you select **Save**. **Discard all** abandons them. |

::: tip Use Planner For Big Remakes
Switch to Planner before reworking a large composition. It lets you try several moves, see the pending count grow, and back out cleanly with Discard all if the result isn't right — instead of every drag committing on the spot.
:::

## The Participant Pool

The pool lists everyone in the signup, with search and filters by class, platoon, status, and guild.

**Promote top by priority** promotes members from the waitlist in bulk, taking the top of the list by effective priority. See [Waitlist and Priority](/events/waitlist-and-priority) for how that priority is calculated.

## Reading The Composition

The builder summarizes the current composition:

- Count by class.
- Count by function role.
- Count of specialists: BSR, PA, and Shai.
- Attendance.
- Per platoon: how full it is and its average gearscore.

## Member Details

Selecting a member opens a side panel built to answer one question: should I pick this person tonight?

- **Tags** under the name, the same ones the [Roster](https://guildyapper.com/management/roster) shows (reliable, dropped off, no-shows, away, old gear and so on), so the panel and the roster never disagree. Hover a tag for the evidence.
- **One line of gear**: GS, AP, AAP and DP, the Garmoth link, and below it the platoon and priority.
- **Availability**: a sentence such as "Signed up for 7 of the last 8 wars", the last ten war nights as a strip (signed up, waited, can't, no answer, no-show, vacation), and when the last no-show was.
- **Recent wars**: the last eight wars with the member's K/D, damage, CCs, the enemy guild they fought most (or the war's main opponent when their own log does not name one) and the result. Wars they waited out or missed show only their status.
- **Against their class**: average damage, CCs and K/D over the last six wars played, as a percentage above or below the average of the same class on your server over the last 90 days.
- Buttons to move the member to each platoon, and **Details** for the full profile.

Availability measures what the member signed up for, not who showed up. Only no-shows an officer marked appear as no-shows. Damage and CCs come from uploaded score screenshots, and the enemy guild from the Ikusa log, so wars without those uploads show a dash.

## Sharing The Result

| Action | Result |
| --- | --- |
| Preview screenshot | Generates an image of the composition. |
| Send to Discord | Posts that image to the server. |

## Notifications

Two switches control what happens when the composition changes:

- Announce the change.
- DM participants (Premium).
