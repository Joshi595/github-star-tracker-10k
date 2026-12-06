---
version: alpha
name: GitHub Star Tracker 10K
description: A dark-first market board for GitHub's 10,000-star club, for developers skimming for what is worth a look; it should feel exact and quick, like a well-kept leaderboard.
colors:
  surface: '#0d1014'
  surface-raised: '#14181e'
  text: '#e7eaf0'
  text-muted: '#a6aebb'
  action: '#8e9bff'
  accent: '#e3b341'
  focus: '#8e9bff'
  success: '#4cc38a'
  danger: '#f47067'
typography:
  display-home:
    fontFamily: Inter Variable
    fontSize: 34px
    fontWeight: 520
    lineHeight: 1.2
  display-home-phone:
    fontFamily: Inter Variable
    fontSize: 26px
    fontWeight: 520
    lineHeight: 1.2
  display:
    fontFamily: Inter Variable
    fontSize: 28px
    fontWeight: 650
    lineHeight: 1.2
  display-phone:
    fontFamily: Inter Variable
    fontSize: 23px
    fontWeight: 650
    lineHeight: 1.2
  editable-title:
    fontFamily: Inter Variable
    fontSize: 20px
    fontWeight: 620
    lineHeight: 1.3
  title:
    fontFamily: Inter Variable
    fontSize: 17px
    fontWeight: 620
    lineHeight: 1.3
  figure:
    fontFamily: JetBrains Mono Variable
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.4
  lede:
    fontFamily: Inter Variable
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: Inter Variable
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
  secondary:
    fontFamily: Inter Variable
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter Variable
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.4
  data:
    fontFamily: JetBrains Mono Variable
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.4
  caption:
    fontFamily: Inter Variable
    fontSize: 11px
    fontWeight: 500
    lineHeight: 1.4
  unit:
    fontFamily: JetBrains Mono Variable
    fontSize: 10px
    fontWeight: 400
    lineHeight: 1.4
spacing:
  base: 4px
rounded:
  hairline: 1px
  inset: 4px
  control: 6px
  avatar-s: 7px
  avatar-m: 9px
  container: 10px
  container-l: 14px
  pill: 999px
---

## Overview

A ranked, searchable board of every public GitHub repository with 10,000+ stars. The audience is developers skimming at a desk (see `PRODUCT.md`). The site is a tool first (Operate mode): the explorer list owns the viewport and patterns from GitHub's own lists earn their place. Brand lives in the details.

The memorable thing is the live count: the home page headline states how many repositories are in the club today, the number set at weight 800 against a 520 headline, and the gold star of the brand mark ties every page to the subject. Everything else stays quiet.

References (from `PRODUCT.md`): GitHub Trending fixed the row anatomy; the gainers table shaped the Rising lists' signed figures; star-history.com put the chart under the headline figures on repository pages.

## Colors

Tokens live in `src/styles/tokens.css`. Dark is the base; light applies by system preference or the theme toggle. The YAML above lists the dark values.

- `--bg` / `--surface` / `--surface-2`: page, raised panels and rows, inset controls. Neutrals carry a faint blue cast from GitHub's dark theme so the site sits next to it without a seam.
- `--text`, `--text-2`, `--text-3`: primary, secondary and tertiary text; all pass 4.5:1 on every surface, `--surface-2` included. Tertiary is `#7f8898` dark and `#636c78` light.
- `--accent` (indigo): links, focus rings, the primary button, the selected state. Kept because links are blue-violet everywhere developers read; changing them would cost recognition for no gain.
- `--star` (gold): the subject's own colour. Used only for star icons, the brand mark and the favicon. Never for text on light surfaces (it fails contrast there).
- `--up` / `--down`: signed deltas (light `--up` is `#136f40`, dark enough for 4.5:1 on its own 12% tint). Always paired with a sign (`+`/`−`) so colour is never the only cue. The ranked figure on Rising lists (`.meta-highlight`) uses `--up` too, so a gain looks the same everywhere.
- `--series-1..4`: chart lines, validated for colour-blind separation.

## Typography

- Inter Variable for interface and prose: neutral, legible at 12–15 px in dense rows, has tabular figures.
- JetBrains Mono Variable only for data and identifiers: star counts, deltas, dates in tables, topics (they are slugs), keyboard hints, and the brand wordmark (the product names a code-hosting concept). Never as decoration on prose or labels. Not for the home count either: at display size its full-width comma splits "5,848" apart.
- Scale (dense product UI, ~1.2 steps): 11 caption, 12 label/data, 13 secondary body, 14 body, 15 lede and row name, 17 section title, 28 page title (23 on phones). The home headline alone is 34 px (26 on phones), weight 520, with the count at 800.
- All figures that sit in columns use `font-variant-numeric: tabular-nums`.

## Layout

- 4 px base. Shell max width 1360 px, gutter 20 px (14 px on phones).
- Explorer: 252 px filter rail plus a fluid results column; under 920 px the rail becomes an off-canvas panel.
- Row: rank, avatar, body (name, description, topics) and a fixed set of right-aligned data columns. Columns drop in order of importance as width shrinks: forks and language go below 1180 px; below 640 px the data wraps under the body.
- Top bar: brand, navigation, actions on one line from 801 px. At 800 px and below the navigation drops to its own line, and brand and actions share the first line at every width down to 320 px.

### Home composition

Two concepts were drawn for the first viewport.

**A. Count-led band (chosen).** One short band states what the site is with today's live count, then gets out of the way of the list.

```
desktop                                                    phone
+------------------------------------------------------+   +----------------------+
| * GitHub Star Tracker 10K   Explore Guides ...  Star |   | * GitHub Star..  [*][q][o]
+------------------------------------------------------+   | Explore Guides ... More|
| 5,848 GitHub repositories have 10,000+ stars         |   +----------------------+
| Ranked by stars, updated daily. 12 joined this week. |   | 5,848 GitHub repos   |
| Start from a guide: CLI essentials  Run AI locally   |   | have 10,000+ stars   |
+-----------+------------------------------------------+   | Ranked..., daily.    |
| Filters   | [ Search repositories, owners, topics ]  |   | Guides: a  b  c      |
| Domain    | 5,848 repositories        Sort  [=][#]   |   | [ Search ........ ]  |
| Language  | 1  codecrafters-io/build-your-own-x  ... |   | [Filters] [Sort   v] |
|  ...      | 2  sindresorhus/awesome              ... |   | row                  |
+-----------+------------------------------------------+   +----------------------+
```

**B. Movers ticker.** The headline shares the band with this week's top three gainers as a live ticker.

```
+------------------------------------------------------+
| 5,848 repositories with 10,000+ stars | +14.3K orca  |
| Ranked daily.                         | +8.7K  ...   |
+------------------------------------------------------+
```

A wins: the primary task is search, and B's ticker competes with the list for the first glance while duplicating the Rising page. A spends its boldness on the one number that defines the subject and keeps the list above the fold at 1440 × 900.

## Elevation & Depth

Three levels only: flat page; raised `--surface` panels and rows with a 1 px border; overlays (drawer, palette, menus) with `--shadow`. No shadows on rows or cards.

## Shapes

Inset elements (code, kbd, segmented buttons) 4 px, controls 6 px, containers 10 px, large surfaces and the 64 px repository avatar 14 px. Avatars round at about a quarter of their size (7 px at 28, 9 px at 40). Pills (999 px) only for topics, chips and badges, which are tokens of data. The 1 px radius only softens the 2 px chart legend stroke.

## Motion & Micro-interaction

State changes only: hover colour, the drawer and palette appearing. No entrance animations. Reduced motion collapses all transitions.

## Voice & Content Strategy

- Primary action: the search field, "Search repositories, owners, topics, languages".
- Empty state: "No repositories match. Remove a filter or try a broader search." with a "Clear all filters" button.
- Error: "The repository data could not be loaded, so search and filters are unavailable." with "Try again".
- Sentence case everywhere. Numbers are real or absent.

## Components

Rows (`RepoRow`), stat tiles (`.stat`), chips, badges, segmented controls, buttons (`.button`, `.button-primary`, `.icon-button`), the trend chart, the command palette and the detail drawer. Styles in `src/styles/base.css` (shell and controls) and `src/styles/components.css`.

## Do's and Don'ts

- Do keep the brand and actions on one line at every width from 320 px; only the navigation wraps (at 880 px and below).
- Do keep the Star link visible at every width: labelled above 480 px, icon-only below. Phones lose visible labels, never the link.
- Do draw stars with `StarIcon`; no `★` or `▲` text glyphs in the interface (Markdown exports may keep them).
- Do hide lower-priority row columns with selectors at least as specific as `.row-meta > span`, or the rule silently loses.
- Do put a breadcrumb above a page title only when it links somewhere; never a decorative label ("Tools", "Browse", "Momentum") above a heading.
- Do put information such as a rank into the page's data (a stat tile), not into a kicker above the title.
- Do use a full border or a tint for notices; no single coloured bar down one side of a box.
- Don't use gold (`--star`) for text or anything but stars and the brand mark.
- Don't set prose or labels in the mono face.
- Do underline links inside running text (paragraphs, the footer); colour alone does not set them apart.
- Do let a button's visible text be its accessible name; an `aria-label` must contain the words on screen.
- Do keep `e2e/accessibility.spec.ts` green: axe, in both themes, with no serious or critical violations.
