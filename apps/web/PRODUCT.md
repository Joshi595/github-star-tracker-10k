# GitHub Star Tracker 10K

## Mode

Restyle as a refinement: keep the routes, flows, copy, data contracts and the dark-first data-tool look. Fix what the rendered pages get wrong and give the identity one deliberate signature.

## Subject and its world

Every public GitHub repository with 10,000 or more stars, re-ranked daily. Its world is GitHub itself: stars, forks, owner avatars, topics, languages and their colours, release tags, push dates. Its language is the market board's: who gained, who climbed, who is new to the list, rank changes and signed deltas. Its artifacts are ranked rows, star-history lines and weekly reports.

## Audience and context of use

Developers at a desk, mostly on a laptop or a wide monitor, often in a dark editor theme. They arrive from a search result, a README badge or a social post, with a vague need ("what do people use for X?", "what is popular right now?"). A second group checks on a phone from a link someone shared. Both are skimming, not reading.

## Primary task

Find the repositories worth a look for a need: search or filter the list, see what is rising, and open a repository's history.

## Primary action

The search field, "Search repositories, owners, topics, languages". The secondary action for the project itself: "Star" (links to the repository on GitHub).

## Success signal

A visitor opens a repository page or the detail drawer, saves or compares repositories, or follows the "Star" link to GitHub.

## Real content

The daily snapshot built by `packages/pipeline` (about 5,800 repositories). The longest repository names run past 40 characters; descriptions run to several hundred characters and include emoji and CJK text; some repositories have no description, no language or no topics. Guide copy lives in `content/`. Avatars come from GitHub.

## Required states

Loading (rows are server-rendered; the full dataset loads after), no results (with a corrected-query suggestion), load error (with "Try again"), empty shortlists, a stale-data notice when the daily refresh is overdue, and a one-snapshot state where no trend data exists yet.

## Constraints

Astro static site with Preact islands, served from GitHub Pages under a project path. Self-hosted Inter and JetBrains Mono. No new runtime dependencies. Light and dark themes, both first-class. WCAG 2.2 AA. Must not scroll sideways at any width from 320 px. Playwright end-to-end tests guard the flows.

## References

None of these was screenshotted in this session: the job notes come from familiarity with each page.

- https://github.com/trending, the daily list. Job: the row anatomy developers already read without effort (owner/name, description, language dot, stars, stars gained). Adapt: keep that order in every row so nothing has to be learned.
- https://finance.yahoo.com/markets/stocks/gainers/, the gainers table. Job: a dense movers table where the signed change is the column the eye lands on. Adapt: the Rising lists lead with the gain figure, set in tabular numerals and coloured by direction.
- https://star-history.com, a single repository's chart. Job: the star line as the centre of a repository's story. Adapt: the repository page puts its chart directly under the headline figures.
- https://npmtrends.com, a compare flow. Job: picking packages and seeing the chart and the table together in one task. Adapt: the compare page keeps the picker, the chart and the table on one screen.
