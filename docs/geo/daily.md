# get.koza-lab.co: daily SEO/GEO

Kaan, 17 Dec 2026: "seo geo günlük get koza lab traffic content her dilde". Every
day: read the traffic, fill up to three content slots, have ChatGPT check them,
publish, write a short report. Since 27 Dec 2026 Bilgehan has the run publish by
itself: the day's work goes from a `seo/daily-*` branch straight to main, only
when the check ran on every changed page, no finding marked wrong is left open
and `node scripts/check-site.mjs` is clean. Otherwise it stays on the branch and
the report says why.

## Languages

The site carries each app in the languages its App Store listing has:

| App | Languages on the site |
|---|---|
| Gloura | en, de, fr, ja, ko, ru, tr, uk |
| MaxMe | en, ar, de, ja, ko, ru, tr, uk, zh |
| TallerBoost | en, de, es, id, ja, ko, zh |
| Daily Bites | en, ar, de, nl |
| Focus Buddy | en, da, de, fr, it, ja, ko, nl, zh |
| Bali Guide | en, es, id, ru, uk, zh |

A new page goes only into an app's own languages. The ChatGPT check covers the
language too; a native reader is welcome but not a condition (27 Dec 2026).

## Three slots a day

One page and one commit per slot. A slot stays empty when there is nothing true
and new to say: Google has been slow to index this site, and a thin or
look-alike page hurts.

1. **Query slot:** a page with impressions in the last 28 days, position 4-20
   first, then the most impressions. Fix its title, H1, first paragraph or FAQ
   in the query's own words, the answer first.
2. **App slot:** Monday MaxMe, Tuesday TallerBoost, Wednesday Gloura, Thursday
   Daily Bites, Friday Focus Buddy, Saturday Bali Guide, Sunday the app with the
   fewest impressions. Strengthen an existing English guide first; a new guide
   only for a real question no page answers.
3. **Language slot:** the next item of the queue below; when it is empty, carry a
   page with impressions into another of its app's languages.

Three is a ceiling, not a target: one page people act on beats three that only
add text. On skin, height or body pages, say what the sources say and link them,
call our own plan our own, and never describe the app beyond what its code does.

Skip a page changed in the last 14 days (`learnings.md`): it has not had time.
Log every change in `learnings.md`.

## Queue (27 Dec 2026)

| # | Page | Why | Status |
|---|---|---|---|
| 1 | /dailybites/books/deep-work/ (en) | Half the site's impressions; "work deep" 9, "deep work schedule" 10, "deep work" 23 | done 17 Dec: schedule and examples sections, 2 FAQ |
| 2 | /dailybites/de/books/deep-work/ | Same book, Daily Bites language | draft 17 Dec, needs a German reader |
| 3 | /dailybites/nl/books/deep-work/ | Daily Bites language | draft 22 Dec, needs a Dutch reader |
| 4 | /dailybites/ar/books/deep-work/ | Daily Bites language (right to left) | draft 23 Dec, needs an Arabic reader |
| 5 | /taller/ja/guides/how-tall-will-i-be-calculator/ | 15 impressions for 身長 予測 計算 and similar, position 70-96 | done 22 Dec: calculator, the Japanese ranges, 1 FAQ; needs a Japanese reader |
| 6 | /dailybites/books/best-books-on-habits/ in de, nl, ar | Second book page, no translations | de draft 24 Dec, needs a German reader; nl draft 25 Dec, needs a Dutch reader; ar draft 26 Dec, needs an Arabic reader |
| 7 | New English book summaries for Daily Bites' free books | Deep Work shows book-summary queries reach the site | The Power of Habit done 24 Dec, Thinking, Fast and Slow 30 Dec; next is The Psychology of Money (list on /dailybites/guides/free-book-summaries/), in our own words |
| 8 | /taller/ de, es, id, ko, zh versions of the height guide | The English and Japanese ones have a calculator since 22 Dec; carry it over only if those two move | wait for the 5 Jan reading |
| 9 | /taller/guides/best-app-to-grow-taller/ and /taller/guides/tallerboost-app-price-free-trial/ | The last FAQ answer in their JSON-LD carries the download line from below the FAQ, so it differs from the visible FAQ | done 27 Dec, both pages |
| 10 | /gloura/ skin type guide in fr, de, ja, ko, ru, tr, uk | The English one has a quiz since 23 Dec; carry it over only if it moves | wait for the 6 Jan reading |
| 11 | /maxme/guides/sharper-jawline/ | 28 impressions for "sharp jawline", "sharper jawline", position 51 | done 24 Dec: title, chewing gum trial, 1 FAQ |
| 12 | New MaxMe guide: how to glow up as a guy, a 30-day plan | A question no page answers (outside review, 23 Dec) | candidate for a Monday app slot; check Search Console first |
| 13 | New TallerBoost guide: how to measure your height at home | Same review; it feeds the height calculator | the steps are a section of /taller/guides/best-app-to-grow-taller/ since 27 Dec; a page of its own only if that section brings queries (10 Jan reading) |
| 14 | New Gloura guide: is my skin dry or dehydrated, with a short test | Same review; sits beside the skin type quiz | wait for the 6 Jan reading of the quiz |
| 15 | /focusbuddy/ all pages and llms.txt | The live App Store text (1.2.2) says "AI Coach", our pages say there is no AI service | decided 27 Dec: no AI claim. Our pages are right as they stand; the 1.2.3 store draft drops the words |
| 16 | /focusbuddy/ Pomodoro guide in da, de, fr, it, ja, ko, nl, zh | The English one has the two student trials since 25 Dec; carry them over only if it moves | wait for the 8 Jan reading |
| 17 | /dailybites/books/the-power-of-habit/ in de, nl, ar | The one free habit book; the three habit lists link to the English summary | de done 27 Dec, nl 28 Dec, ar 29 Dec |
| 18 | /baliguide/ events guide in es, zh, uk, ru, id | The English one has the area table since 26 Dec; the translations have only the corrected facts | wait for the 9 Jan reading |
| 19 | /maxme/guides/face-shape-haircut-men/ in ar, de, ja, ko, ru, tr, uk, zh | English only, with a quiz since 28 Dec; carry it over only if it moves | wait for the 11 Jan reading |
| 20 | /taller/guides/can-you-grow-taller-after-18/ in de, es, id, ja, ko, zh | English only, with the numbers by age since 29 Dec; carry it over only if it moves | wait for the 12 Jan reading |
| 21 | /dailybites/books/thinking-fast-and-slow/ in de, nl, ar | Same path as The Power of Habit | de done 31 Dec, nl 1 Jan, ar 2 Jan |
| 22 | /gloura/guides/pore-clogging-ingredients-list/ in de, fr, ja, ko, ru, tr, uk | English only, with a checker since 30 Dec; carry it over only if it moves | wait for the 13 Jan reading |
| 23 | /maxme/guides/looksmaxxing-tips/ in ar, de, ja, ko, ru, tr, uk, zh | The English one has the timing table and first-week plan since 31 Dec; carry them over only if it moves | wait for the 14 Jan reading |
| 24 | "10 complete books" and "10 full books" on the other Daily Bites pages (landing, FAQ, free-book-summaries, best-microlearning-app, daily-bites-vs-blinkist, the ar, nl, de versions) | They can read as full texts, not summaries; the English app page says "complete summaries of 10 books" since 2 Jan, and daily-bites-vs-blinkist still has quizzes "for each section" | fix on the next Daily Bites day |
| 25 | /baliguide/ rental guide in es, zh, uk, ru, id, and the landing, app guide and support page | They still describe the viewing form and "Ask about this home". Both leave the app with the version after 1.3.3 (30 Dec decision) | when that version is on the App Store |
| 26 | /dailybites/books/the-psychology-of-money/ (en) | Next free book in the list of row 7 | next in line for the language slot while no translation waits |

## Daily report (in Turkish, at most 15 lines)

- Search Console: yesterday and 28 days, impressions and clicks for get.koza pages; the new queries.
- GA4: yesterday's users and sessions, sources (AI sources apart), app_store_click by app.
- Indexing: the latest GEO brief's koza-lab.co counts.
- What each slot changed, the live links, what the ChatGPT check found, and what had no access.
