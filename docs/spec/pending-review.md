# Pending review

Things the weekly ingest found but will not commit on its own: **new catalog entries** and **synopsis text**. Everything else it finds — dates, episode counts, retitles on a hangul match, cast, air labels, poster refreshes — it applies and pushes itself (see `MASTER_SPEC.md` Section 13 and the 2026-10-30 entry in `decisions.md`).

The weekly run rewrites this file: it adds what it finds and removes what has been accepted. To accept an item, say so in the KALENDAR session and it gets committed to the catalog and struck from here.

**Last updated:** 2026-12-06

---

## Source status

**MyDramaList — working.** Read directly through a browser since 2026-12-03. All 83 entries were found again this week.

**Soompi — working.** It carried Green Light this week, which MyDramaList cannot match at all.

**DramaWiki — still blocked, second week.** Every attempt since 2026-11-29 has returned its "please wait while your request is being verified" screen, from a plain fetch and from a real browser alike. It recovers on its own eventually. While it is down, the six date disagreements below cannot be settled, because DramaWiki is the source holding the more precise date in each one.

---

## New titles awaiting review — 1

| Air date | Network | Title | Hangul | Eps | Poster | Lead cast |
|---|---|---|---|---|---|---|
| 2026-12-18 | Coupang Play | Family Matters 2 | 가족계획 2 | — | — | Bae Doo-na, Baek Yoon-shik, Lomon, Lee Soo-hyun, Park Byung-eun |

**Twelve days out.** Held since 2026-11-22. A premise is available: a mother who can edit people's memories, taking on the bad guys alongside her family.

---

## Synopses awaiting review — 3

| Entry | Premise, as reported | Source |
|---|---|---|
| On Your Ground | A baseball player whose career has stalled (Gong Myung as Kang Hae-hwan) and the former lawyer turned sports agent who takes him on (Han Hyo-joo as Seo Hee-seung). Sung Joon plays a hardworking ace with a soft spot for her character; Kim Shin-rok runs the agency | Soompi, 2026-11-19 and 2026-12-04 |
| Good Partner 2 | Divorce law, second season, at the REBOM firm. Jang Na-ra returns as Cha Eun-kyung, a star lawyer for whom divorce work is a calling, and takes on Kim Hye-yoon as her junior | Soompi, 2026-11-19 and 2026-12-03 |
| Green Light | An ENA romance set in 1997 | Soompi, casting report, 2026-12-04 |

Green Light's is thin — one line and a year — but it is the only description that exists for a title MyDramaList cannot find at all.

---

## Watching, not yet actionable

**Salon de Nabi is in the wrong place entirely, and this needs your decision rather than a fix.** The catalog lists it as upcoming on 2026-09-19. MyDramaList's record — matching on hangul, English title and all four cast names — says it **aired on 2026-08-01 in 2022**, sixteen episodes, Amazon Prime and JTBC. There is no 2026 version; the entry is simply four years out of date. I have not touched it, because correcting the date alone would park a 2022 show at the very front of the Discover feed, which is worse than leaving it. The real question is whether it should be in the upcoming feed at all, and that is yours to answer. Its episode count and poster, added last week, are correct for the real show.

**Six dates where the two sources disagree.** Unchanged from last week. DramaWiki gives a specific day; MyDramaList gives only a month, and a different one. The catalog keeps DramaWiki's specific day in each case, because a day beats a month — but DramaWiki cannot currently be re-read to see whether it has since moved.

| Entry | Catalog (DramaWiki, last read 2026-11-22) | MyDramaList says |
|---|---|---|
| Wolves in Suits | Feb 26, 2027 | January 2027 |
| Wed Thurs Fri | Jan 15, 2027 | February 2027 |
| I Went to School | Jan 30, 2027 | February 2027 |
| Love Cloud | Mar 6, 2027 | February 2027 |
| Divorce Investigator Hong Mal Geum | Feb 22, 2027 | March 2027 |
| Mind Doctor | May 2027 | April 2027 |

- **The Remarried Empress** — MyDramaList records it as having started 2026-11-03, where the catalog says the 4th. **Nothing changed, and the catalog is right.** MyDramaList's own "Aired On" field says Wednesday, the 4th is the Wednesday, and your own count of six episodes by 15 November fits the 4th exactly. The 3rd is almost certainly a time-zone artefact of a Disney+ release.
- **Embassy for Foreign Monsters in Korea** (주한이국대사관, tvN) — lost its 2027-08-28 date on DramaWiki on 2026-11-22, and the confirming second reading has now been impossible for three weeks. MyDramaList has it as "2027" with no month, which settles nothing. Catalog unchanged at Aug 28.
- **While You're Here**, **Gracefully Killing You** (고분고분한 킬러), **The Wife** (더 와이프) — unchanged, still undated.
- **Wi-Fi Love in the Palace** — format still unconfirmed, still excluded.

## Known gaps

- **Sixteen entries have no poster**, every one because MyDramaList still serves the grey "poster not released yet" placeholder. All 14 candidates offered this week were that placeholder and were rejected. These fill in as each show nears broadcast.
- **Nightmare** (악몽, SBS) and **Green Light** (그린라이트, ENA) have no MyDramaList record at all; searching their hangul only finds unrelated older titles. Green Light at least now has its schedule and a cast addition from Soompi.

### What the 2026-12-06 run changed

- **A bug in my own reading code, found and fixed.** MyDramaList calls a show's dates "Airs" and "Airs On" while it is upcoming, then renames them "Aired" and "Aired On" from the premiere onward. The reader added on 2026-12-03 knew only the first pair, so it went blind on every show currently on air. That is the worst possible place for a blind spot: the episodes-per-week calculation can only be done on a complete start-to-finish range, and only a show that has begun has one.
- **Nine release schedules corrected** as a direct result, including **The Blue Road**, which is a single-day Netflix drop and was being laid out as a weekly run.
- **Two batched releases found** that the bug had been hiding — Francesca Next Door (4 episodes across 2 Fridays) and One-of-a-Kind Romance (12 across 6 Mondays, two at a time).
- **One-of-a-Kind Romance also corrects an earlier fix of mine.** On 15 November I set it to Monday *and* Tuesday, from press coverage, and accepted it because twelve episodes two-a-week landed on its reported finale date. The finale date was right; the days were not. It ran Mondays only, two at a time, and MyDramaList's record of what actually aired says so.
- **Green Light** gained its Monday/Tuesday schedule and Park Jung-yeon, both from Soompi.
- Confirmed with no change needed: Gift and Sacred Jewel both premiered 2026-12-05 as scheduled, and **The Perfect Lie's finale aired 2026-12-05 — exactly where the catalog predicted**, from the Friday/Saturday schedule reconstructed on 15 November without MyDramaList. That is the second such reconstruction confirmed end to end.
