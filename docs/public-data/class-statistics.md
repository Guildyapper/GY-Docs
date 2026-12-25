---
description: "Class popularity, combat performance and the node war leaderboards."
---

# Class Statistics

<div class="quick-links">
  <a href="https://guildyapper.com/class-performance?tab=popularity">Class Popularity</a>
  <a href="https://guildyapper.com/class-performance">Class Performance</a>
  <a href="https://guildyapper.com/class-leaderboards">Leaderboards</a>
</div>

## Who Can Use It

All of this is public. No account and no Guild / Alliance server are required to browse them.

## Where The Data Comes From

Performance and leaderboards come from uploaded war scores, so they only cover wars that a guild uploaded. Popularity uses the same wars where there are enough of them, and otherwise what players set on the bot.

## Class Popularity

[Class Popularity](https://guildyapper.com/class-performance?tab=popularity) is a tab on the Class Performance page. It shows three counts per class:

- **Fought**: players in uploaded wars. Everyone counts once, with the class they fought on most.
- **Signed up**: players on a node war signup in the last 30 days, with the class they set on the bot.
- **Registered**: everyone with a class on the bot, including people who stopped playing.

The list is ranked by **Fought** as soon as 300 players fought with your filters. In regions with fewer uploaded wars it is ranked by **Signed up**, and by **Registered** if fewer than 300 people signed up. A note above the table says when that happens.

Next to the counts you see how the share changed against the previous time range, the share per week, the split between **Awakening** and **Succession**, K/D from uploaded wars, and the average gearscore. **Underplayed** marks classes that few people pick although they do well.

Select a line under **Per week**, or **Compare trends** above the table, to open a large chart. It goes back as far as there is data and shows up to three lines at once. A line can be a class or one of its specs: **Specs** next to a class adds its Awakening and Succession lines. Pick 3 months, 6 months or all, or drag across the chart to zoom in on some weeks. Point at a week, or tap it, to read the exact share.

The time range and war filters only change the numbers from wars. Signed up and registered are always for the whole region.

## Class Performance

The [Class Performance](https://guildyapper.com/class-performance) page compares classes by what they did in node wars. Filter by region, time range (**14d**, **30d**, **90d**, **180d** or **All time**), and node war tier or siege.

- **Overview**: highlight cards (such as most picked, best K/D, most damage per hour and strongest as enemy) and a table of all classes. Switch between **Classes** and **Specs**, and pick which percentile the per-hour numbers show. Select a class for its full detail.
- **Popularity**: how many players each class has, see [above](#class-popularity).
- **Matchup heatmap**: how each class does against each enemy class, compared with its own usual K/D.

Hover the column names and the small info icons on the page to see how each number is calculated. The browser for single war lines in a class's detail needs [Premium](/premium).

<ScreenshotFigure
  src="/screenshots/stats/class-performance.webp"
  alt="Class Performance page with highlight cards and class comparison"
  caption="Class Performance: highlight cards per category and a comparison of the classes."
  maxWidth="900px"
/>

## Leaderboards

The [Leaderboards](https://guildyapper.com/class-leaderboards) page shows the best players, overall and per class, by what they did per hour of war. Filter by time range and node war tier or siege.

- **Single-war highs**: the records for one war, such as most damage, most CCs, most ally heal, highest killfeed, most fort damage and most damage taken.
- **Top 100**: the best players over all classes. Use **Rank by** to change the order, and search for a player by name.
- **Best node wars**: single wars ranked by kills minus deaths.
- **Top utility**: players of the Flame Tower, Hwacha and Elephant.
- **Classes**: a ranking inside each class, so every class can reach the top.

Players need a minimum number of wars to be ranked; the page shows the number. **How scoring works** explains the score out of 100.

## Related Pages

Class stats are war-derived, not live. For live PvP streams, see [Streams and Tools](/public-data/streams-and-tools).
