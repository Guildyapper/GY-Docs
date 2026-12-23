---
description: Build a public page for your guild on guildyapper.com, with its record, members and recruitment.
---

# Guild Pages

A guild page is a public page for your guild at `guildyapper.com/g/<region>/<guild-name>`, for example `guildyapper.com/g/eu/example`. Your officers build it from ready-made blocks and a theme: who you are, your node war record, your war week, the people you want to show off, and how to apply. Anyone can open a published page without logging in.

<div class="quick-links">
  <a href="https://guildyapper.com/management/guild-page">Guild Page Editor</a>
  <a href="/features/guild-tracker">Guild Tracker</a>
  <a href="/public-data/tierlists">Tierlists</a>
  <a href="/premium">Premium</a>
</div>

## What It Does

- Gives your guild a public address you can put in recruitment posts and Discord.
- Fills some parts by itself from GuildYapper data, such as member count, node war numbers, and Arena of Solare ranks.
- Lets officers choose which blocks show, in which order, and how the page looks.
- Shows a preview with your real numbers before anything is public.

The page is built from fixed blocks and themes. You cannot add your own HTML or CSS, and you cannot use your own domain.

## Who Can Use It

| Who | What they can do |
| --- | --- |
| Officers of the server | Create, edit, publish, unpublish, and delete the server's guild pages. |
| Anyone | Open a published page. No account needed. |
| Anyone logged in with Discord | Report a published page. |

## Required Permissions And Config

- You have officer access on that server and are logged in on the website.
- The guild's name is in your server's guild names (the **Guild** tab in [Server Settings](/configuration/server-settings#guild)). Alliance servers can make one page for each of their guilds.
- The server's region is correct. It becomes part of the page address.
- Enough of your members are found on the guild's official roster. See [Who Can Have A Guild's Page](#who-can-have-a-guild-s-page).

## Who Can Have A Guild's Page

Each guild has **one page per region**. Adding a guild name to your server settings does not prove it is your guild, so GuildYapper compares your server's members with the guild's official in-game roster.

To create a page:

1. **Enough members of your server are on the roster.** The number needed is 30% of the guild's roster, but never fewer than 2 and never more than 5.
2. **You are on the roster yourself.** The officer who creates the page has to be in the guild.

A member counts when they are an active member of your Discord server, their [GuildYapper profile](/bot/members-and-roster#member-profile-updates) has their family name for this region, and that family name is on the guild's roster. The roster is the one GuildYapper last read, so someone who joined recently may not count yet.

The roster comes from the same guild data as the [Guild Tracker](/features/guild-tracker), which covers EU, NA, and SA.

Publishing checks again that your server still has enough members on the roster. Editing does not require you to be on it.

### Another server has your guild's page

| Option | When you see it | What happens |
| --- | --- | --- |
| **Take over** | Your server meets the rules above and has the stronger claim. | The page moves to your server immediately. |
| **Request a review** | You cannot take it over yourself. | You write a short message and a GuildYapper admin decides. |

Your server has the stronger claim when one of these is true:

- The other server no longer has enough members on the roster.
- Your server has clearly more roster members: at least 5 more, and at least one and a half times as many.
- The two numbers are close, the in-game guild master is one of your officers, and is not one of theirs.

After a takeover:

- Your server gets a **new, unpublished page** with the default layout, at the same address. The other server's content is not copied.
- The other server's page goes offline. That server keeps it as read-only and can delete it, or take the page back under the same rules.

### Your server does not qualify yet

If no server has the page and yours cannot create it (too few members found, you are not on the roster, or the guild was not found), choose **Request access** and explain how your server is connected to the guild. A GuildYapper admin can give your server the page. Such a page can be published without the roster check, but a server with a clearly stronger claim can still take it over.

### Reports

Every published page has **Report this page** at the bottom. A GuildYapper admin reviews reports and can take a page down. A page that was taken down is not public and cannot be published until the admin restores it. Officers can still edit it and see the reason in the editor.

## Create Your Page

1. Open [Management → Guild Page](https://guildyapper.com/management/guild-page) and pick your server.
2. Choose **Create page** next to your guild. If your server has one guild and it already has a page, the editor opens directly.
3. Work through the tabs: **Layout**, **Theme**, **Content**, **Schedule**, **Members**, **Media**, **Recruitment**, **Links**.
4. Press **Save changes**.
5. Open the **Publish** tab and press **Publish page**.

A new page starts as a draft that only your officers can see, in the editor.

<div class="screenshot-slot">
  <strong>Screenshot placeholder</strong>
  Add a screenshot of the guild page editor with the preview.
  Suggested path: `/screenshots/guild-pages/editor.webp`
</div>

### Preview and save

The preview next to the tabs follows your edits before you save. Switch it between **Desktop** and **Phone**, or open it with **Full screen**. On a phone, the editor shows either **Edit** or **Preview**.

**Save changes** stores your edits, and **Discard** throws away what you have not saved. On a published page, saved changes are public. Automatic numbers can take a few minutes to refresh.

### See other guilds' pages

**See other pages** at the top of the editor lists the pages other guilds have published as **Public**, your region first. Pick one to look at it the way a visitor does, then choose **Back to examples** or **Open live page**. Your unsaved edits stay as they are.

### Find guilds in the directory

[Guild pages](https://guildyapper.com/guild-pages) in the **Wars** menu lists every guild page that is published as **Public**, for the region selected at the top of the website. No login is needed.

- Search by guild name or tagline.
- Filter by a class they recruit, their NW tier, and whether they fight siege.
- Tick **Recruiting only** to hide guilds that are closed.
- Sort by recruiting first, most members, or name.

The class and siege filters use the **Recruitment** and **War schedule** blocks. Fill them in so the right players find you.

## Publish

On the **Publish** tab you can copy or open the page address, choose who can find the page, publish, unpublish, and delete.

The address comes from your guild name and region. You cannot pick it yourself.

| Who can find it | Meaning |
| --- | --- |
| **Public** | Anyone with the link can open it. Search engines may list it, the guild directory, the Guild Tracker and the [NW Tierlist](/public-data/tierlists) link to it, and other officers see it as an example in the editor. |
| **Unlisted** | Anyone with the link can open it, but it asks search engines to stay away, the guild directory, Guild Tracker and NW Tierlist do not link to it, and it is not shown as an example. |

Clicking a guild with a public page in the Guild Tracker or on the NW Tierlist asks where to go: **Visit guild page** or **Guild Tracker**.

::: warning Unlisted Is Not Private
Anyone who gets the link of an unlisted page can read it. Press **Save changes** after switching between Public and Unlisted.
:::

- **Unpublish** makes the address answer "not found" until you publish again. Nothing is deleted.
- **Delete page** removes the page and its content for good.

### Sharing the link in Discord

A pasted guild page link shows a card with your banner, logo, tagline, some of your numbers, and a button to open the page. Apply and Discord buttons are added when your page has them. It only uses what the page itself shows. Discord can show an older version of the card for a few minutes after you change the page.

## Blocks

On the **Layout** tab, drag blocks or use the arrows to change their order, and switch each one to **Shown** or **Hidden**.

| Block | Shows | Filled by | On a new page |
| --- | --- | --- | --- |
| Hero banner | Banner, logo, name, tagline, member count, Apply and Discord buttons. | You, plus the member count. | Shown |
| Key stats | Up to six numbers. | You or GuildYapper, per stat. | Shown |
| Node war record | Node wins and K/D per tier. | GuildYapper | Shown |
| War schedule | A week calendar of your war days. | The NW tierlist or you. | Shown |
| About | Your story. | You | Shown |
| Members | The people you want to show. | You | Shown |
| Best in class ([Premium](/premium)) | Cards for your members in the top 10 of their class. | GuildYapper | Hidden |
| Recruitment | Open roles, requirements, and how to apply. | You | Shown |
| Media | Montages & Highlights. | You | Hidden |
| Arena of Solare | Your members on the current ladder. | GuildYapper | Hidden |
| Links | More links. | You | Shown |

The header with the guild name, region and logo, and the footer, are always there. The logo is your guild icon from the Guild Tracker. There is no separate logo upload on the guild page.

::: tip Hiding Data From Rivals
A hidden block is not just invisible: its data is not sent to visitors at all. An **automatic stat** is separate. If you add a node war or Arena stat to Key stats, that number shows even when the matching block is hidden.
:::

### Hero banner

The banner shows your guild name, logo, region, and a link to your guild in the Guild Tracker (EU, NA, SA). It can also show:

- **Member count**, counted from the official roster. Switch it off with **Member count in the banner** on the **Content** tab.
- **Tagline** from the **Content** tab, up to 180 characters.
- **Banner** image from the **Theme** tab.
- A recruiting tag and an Apply button, from the **Recruitment** tab.
- **Join Discord**, from the invite on the **Links** tab.

### About

Written on the **Content** tab, up to 4000 characters, with Discord-style markdown (bold, italic, lists, quotes, spoilers, links). HTML shows as plain text.

### Key stats

Under **Key stats** on the **Content** tab, add up to six stats and pick a **Stats style**: **Cards**, **Strip**, or **Plain**. Each stat is either:

- **My own text**: a short value and a label, such as `6/10` and `War nights a week`.
- **Automatic**: a number GuildYapper keeps current.

| Automatic stat | Where it comes from |
| --- | --- |
| Members | The official guild roster. Left out while the banner already shows the count. |
| Node wins (all, T1, T2, or T3) | Recorded node wins in the last 30 days. |
| War days recorded | Days with recorded node wars in the last 30 days. |
| Node war K/D | The average K/D per war day against the counted opponents in the last 30 days. |
| NW tierlist ranking (best, T1, T2, or T3) | Your alliance's place on the [NW Tierlist](/public-data/tierlists), with a marker when it moved. |
| Best Arena of Solare rank | The best rank of a guild member on the current ladder. |

Use **Your own label** to rename an automatic stat, and **Highlight this stat** to make one stand out. An automatic stat without data is left off the page.

### Node war record

This block shows your **alliance's** numbers for the **last 30 days**, counted like the NW Tierlist:

- Nodes won and war days recorded per tier.
- K/D against up to five opponents per tier. Only opponents with enough recorded fighting are counted. Like the NW Tierlist, this is the average of each war day's K/D, not total kills divided by total deaths.
- The latest nodes won.

::: info Only Recorded Wars Count
The numbers come from the war logs uploaded to GuildYapper. A war nobody uploaded is missing, so these are not a complete war history. See [Scores](/features/scores) for uploading Ikusa logs.
:::

### War schedule

Set it up on the **Schedule** tab:

| Setting | Options |
| --- | --- |
| **War days** | **From the NW tierlist** (the NW Days listed for your alliance) or **I pick the days**. |
| **Days you fight** | The weekdays, when you pick them yourself. |

The page shows a small calendar from Monday to Sunday. A node war day has a fort icon. Saturday is the siege and has a castle icon, the same one the NW tierlist uses. Other days stay empty.

With **From the NW tierlist**, change the days on the tierlist and the page follows.

### Arena of Solare

Up to ten current guild members from your region's latest overall [Arena of Solare](/public-data/arena-of-solare) ladder, with rank, class, score, wins and losses, and win rate.

### Members

Add up to 24 people on the **Members** tab, or 48 on a [Premium](/premium) server. Each has a name, an optional role and short note, and an optional class.

- **Link to a server member** fills in the name and class, and lets you use their Discord picture. The list holds the server members of that guild and of the other guilds in its in-game alliance: those on one of these rosters, and those with one of these guilds set on their profile. People from another alliance guild are tagged with its name in the editor; the public page shows no tag. You can search by family name, Discord name or that guild name. Someone missing needs their family name or guild set in GuildYapper.
- **Picture** can be **Discord**, **Class** (the class portrait), **Custom** (your upload), or **Initials**.
- **Show a small class icon on the picture** adds a class marker.

Members who turned on **Hide my avatar on public pages** in their website profile show their class portrait or initials instead of their Discord picture. So do people who have left the server.

If Premium ends, a list longer than 24 is kept, but visitors see only the first 24.

### Best In Class

A [Premium](/premium) block. It shows a card for each current guild member who is in the **top 10 of their class** on your region's [class leaderboard](https://guildyapper.com/class-leaderboards), counting node wars of the last 30 days, the same as the leaderboard page. Each card has the class art, the rank and how many players of that class are ranked, and the score, K/D and kills per hour. The first three ranks get gold, silver and bronze frames.

A member who ranks on more than one class is shown once, with the best rank. Up to 12 cards are shown, best rank first. The block updates itself and is left out while nobody is in a top 10.

Switch it on in the **Layout** tab. Without Premium you can preview it with your own members, but it is not saved and visitors do not see it.

### Media

Add up to 12 videos on the **Media** tab: YouTube videos, Twitch videos and clips, Medal clips, or Streamable links. YouTube, Twitch and Streamable videos play inside your page once a visitor presses play. Medal clips open on Medal.

### Recruitment

| Field | What it does |
| --- | --- |
| **Headline** and **Text under the headline** | Introduce your recruitment. |
| **Overall status** | **Open** or **Limited** puts a recruiting tag on the banner. **Closed** shows no tag and no Apply button. |
| **Roles you need** | Up to eight roles, each with a status, up to six classes, and a note. |
| **Requirements** | Up to 1500 characters, with Discord-style markdown. |
| **Apply link** | Where the Apply button goes, such as a form or your ticket channel. |

If you hide the Recruitment block, the banner loses its recruiting tag and Apply button too.

### Links

- **Main Discord invite** becomes the **Join Discord** button on the banner. Use a `discord.gg` or `discord.com/invite` link that never expires.
- **More links** holds up to eight labelled links.

All links on a guild page must start with `https://`. A link that is the same as your apply link or main invite is not listed twice.

## Themes And Premium

On the **Theme** tab, pick a theme and an accent colour. If a colour would be hard to read as text, GuildYapper adjusts it for text and links.

| Themes | Available to |
| --- | --- |
| Ice Cyan (default), Daylight, Hearthside | Every guild page |
| Crimson Standard, Neon Circuit, Elderwood, Dunes, Obsidian Ink | [Premium](/premium) servers |

Dunes comes in a dark and a light mode.

### Premium look

Premium servers can also change the look on top of any theme:

- Presets: **Midnight glass**, **Warfront**, **Parchment**, **Terminal**. **Reset look** goes back to the theme.
- Colours: **Background**, **Card colour**, **Second accent**.
- Style: **Heading font**, **Backdrop**, **Corners**, **Card style**, **Alignment**, **Logo shape**.
- Banner: **Banner height**, **Banner shade**, **Banner focus**.

::: info Try Before You Buy
Without Premium you can try every theme and look option in the preview. Those choices are **not saved** and visitors do not see them. Your other changes save as usual.
:::

If Premium ends, your choices are kept but stop applying: a Premium theme shows as Ice Cyan and the look options are ignored until Premium is active again.

## Images

You can upload a banner (**Theme** tab) and custom member pictures (**Members** tab).

| Image | Fitted within | Tip |
| --- | --- | --- |
| Banner | 2400 x 1000 | Use a wide image. |
| Member picture | 512 x 512 | A square image works best. |

- PNG, JPG, GIF, or WebP, up to 5 MB.
- Larger images are scaled down. Animated GIFs are saved as a still image.
- Press **Save changes** after uploading, or the image is not used on your page.

<div class="screenshot-slot">
  <strong>Screenshot placeholder</strong>
  Add a screenshot of a published guild page.
  Suggested path: `/screenshots/guild-pages/public-page.webp`
</div>

## Common Issues

### My guild is not listed in the editor

Add its name to your server's guild names. See [Server Settings](/configuration/server-settings#guild). If the editor says **Guild pages are built by officers**, your account is not an officer on any server. Ask an officer to build the page.

### Guild not found

Check the spelling of the guild name and your server's region. The guild also has to be known to the [Guild Tracker](/features/guild-tracker). If it still is not found, use **Request access**.

### Not enough members found, or you are not on the roster

Members need their family name set in GuildYapper for this region and need to be in the guild in-game. See [Who Can Have A Guild's Page](#who-can-have-a-guild-s-page).

### Publish page is greyed out

Save your changes first. Publishing is also switched off while a page is taken down.

### A block I switched on does not show

Node war record, War schedule, Arena of Solare, and Links are left off the public page while they have nothing to show. For Links, the apply link and main invite do not count.

### The node war numbers are empty or too low

Only the last 30 days count, only wars uploaded to GuildYapper are included, and the numbers belong to the alliance your guild is listed in.

### The page is not found

It is not published, was unpublished or deleted, was taken down, or another server took over the guild's page and has not published its own yet.

### Visitors do not see my theme

The theme or look is a Premium option and Premium is not active for your server.
