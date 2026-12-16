# get.koza-lab.co: SEO and GEO

The app pages are meant to be found in Google and cited by AI assistants
(ChatGPT, Gemini, Claude, Perplexity) the way balievents.co and baliestate.co
are. This file says what the site already does, what is measured where, and
the weekly check. `learnings.md` logs each change and what it did 14+ days on.

## What the site has

| | Where | Since |
|---|---|---|
| Landing per app, no redirect to the App Store, so crawlers see the text | `<app>/index.html` | PR #1 |
| Guides, FAQ pages, Daily Bites book pages; translated landings and guides with reciprocal hreflang | `<app>/guides/`, `<app>/faq/`, `<app>/<lang>/` | PR #2, 2 Dec |
| JSON-LD: Organization (koza-lab.co's id), WebSite, MobileApplication, FAQPage, Article, BreadcrumbList | every page | PR #2 |
| `robots.txt` naming the search and AI crawlers | root | PR #2 |
| `sitemap.xml` with lastmod, `llms.txt` (what to cite each app for, latest release) | root | PR #2 |
| `llms-full.txt`: every English FAQ answer in full, by app | root, `scripts/llms-full.mjs` | 16 Dec |
| Share card (og:image 1200x630, twitter:card) and favicon on every page | `og/`, `icons/`, `scripts/social-meta.mjs`, `scripts/og-images.py` | 16 Dec |
| 404 page that links every app (noindex) | `404.html` | 16 Dec |
| IndexNow key; the sitemap sent to Google and Bing | root | PR #3 |
| GA4 property 569065627 "get.koza-lab.co – apps" (G-JNCSY9V7QB), `app_store_click` with `app` | `ga.js` | PR #8, 10 Dec |
| App Store links carry `pt=129081430` and a `ct` per page, so App Store Connect counts web-sourced views and downloads per page | every App Store link | PR #2 |

Before a push: `node scripts/check-site.mjs`. After changing an FAQ:
`node scripts/llms-full.mjs`. A new page: `node scripts/social-meta.mjs`.

## What is measured where

- **Visits, sources, top pages, App Store taps:** GA4 property 569065627,
  only since 10 Dec 2026. Before 9 Dec the site had no analytics at all;
  9-10 Dec it went to koza-lab.co's properties. So 30 and 90 day numbers
  exist only from 10 Dec on.
- **Google queries, impressions, clicks, indexing:** Search Console domain
  property `sc-domain:koza-lab.co`, which covers get.koza-lab.co. Kaan's
  `growth-ingest` job (bali-events-co repo) reads it every day into the
  BaliEvents database (`growth.gsc_*`, filter `page like
  'https://get.koza-lab.co/%'`) and writes a "koza-lab.co indexing" section in
  the GEO brief (`ops/geo-brief` branch).
- **Downloads from the site:** App Store Connect > App Analytics > Sources >
  Campaigns, by `ct` (for example `web-landing`, `web-llms`).
- **AI answers:** not measured yet. growth-ingest asks Gemini, ChatGPT and
  Claude its daily questions for balievents.co and baliestate.co only. Until
  get.koza-lab.co is added there, the weekly check asks the questions below
  by web search.

## Questions to track

One per app plus the company, in the words people use. A question is
"won" when an answer cites a get.koza-lab.co page or the app's App Store page
by name.

| Key | Question |
|---|---|
| koza | Who makes Gloura, MaxMe and Focus Buddy? / Koza Lab iOS apps |
| gloura | Gloura AI skin coach app |
| maxme | MaxMe glow up looksmax AI app |
| taller | TallerBoost height tracking posture app |
| focusbuddy | Focus Buddy ADHD focus timer app iPhone |
| dailybites | Daily Bites app key ideas from nonfiction books |
| baliguide | Bali Guide app events and long-term rentals Bali iPhone |
| generic-adhd | best ADHD timer app for iPhone with routines |
| generic-skin | AI skincare app with ingredient checker iPhone |
| generic-books | Blinkist alternative free book summaries app |

Baseline, 16 Dec 2026 (web search): 0 of 7 brand questions cite
get.koza-lab.co. Gloura and TallerBoost are found through appgoblin.info and
Product Hunt; MaxMe, Daily Bites and Bali Guide are not found at all (other
apps with similar names come first). Google had indexed 58 of the 231 sitemap
URLs of both koza-lab.co sitemaps on 16 Dec (17 on 7 Dec, 39 on 14 Dec).

Search Console baseline for get.koza-lab.co pages (`growth.gsc_page_daily`,
data through 15 Dec): 99 impressions and 1 click in 28 days on 12 pages;
112 and 1 since 1 Nov. Half the impressions are /dailybites/books/deep-work/
("deep work" queries, position 8-22); "koza lab" brings the hub at position 6.

## Weekly check (Monday)

1. GA4, last 7 days against the 7 before: users, sessions by default channel
   group and by session source (chatgpt.com, perplexity.ai, gemini.google.com,
   copilot, claude.ai count as AI), top 10 landing pages, `app_store_click` by
   `app`.
2. Search Console for get.koza-lab.co pages, 28 days: impressions, clicks,
   the top queries and the pages at position 4-20; the indexing counts from
   the latest GEO brief.
3. The questions above: which are won, and by which page.
4. One line per finding in `learnings.md` when it is about a change logged
   there 14+ days earlier.
