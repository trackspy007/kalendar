# Pending review

Things the weekly ingest found but will not commit on its own: **new catalog entries** and **synopsis text**. Everything else it finds — dates, episode counts, retitles on a hangul match, cast, air labels, poster refreshes — it applies and pushes itself (see `MASTER_SPEC.md` Section 13 and the 2026-10-30 entry in `decisions.md`).

The weekly run rewrites this file: it adds what it finds and removes what has been accepted. To accept an item, say so in the KALENDAR session and it gets committed to the catalog and struck from here.

**Last updated:** 2026-12-03

---

## ✅ The data outage is over

MyDramaList is readable again, and this time it is the real site rather than the third-party copy that shut down on 1 November. The user added `mydramalist.com` to the environment's allowed hosts; the site needs to be opened in a browser rather than fetched, because it sits behind a "enable JavaScript" check, but past that everything works.

A full re-read of all 83 catalog entries ran on 2026-12-03 — the first complete check in a month. What it changed is listed at the bottom. The old API is retired; Section 13 has the details and the matching rules learned from this sweep.

**DramaWiki is still blocking.** It has returned its bot check on every attempt since 2026-11-29, including from a real browser, where the verification page simply reloads itself forever. It has recovered on its own before. It matters less now that MyDramaList is back, but it is still the better source for *dated upcoming* titles, and losing it is why the disagreements below cannot be settled.

---

## New titles awaiting review — 1

| Air date | Network | Title | Hangul | Eps | Poster | Lead cast |
|---|---|---|---|---|---|---|
| 2026-12-18 | Coupang Play | Family Matters 2 | 가족계획 2 | — | — | Bae Doo-na, Baek Yoon-shik, Lomon, Lee Soo-hyun, Park Byung-eun |

**Now a fortnight out.** Carried since 2026-11-22. A premise is available with it: a mother who can edit people's memories, taking on the bad guys alongside her family.

---

## Synopses awaiting review — 2

| Entry | Premise, as reported | Source |
|---|---|---|
| On Your Ground | A baseball player whose career has stalled (Gong Myung as Kang Hae-hwan) and the former lawyer turned sports agent who takes him on (Han Hyo-joo as Seo Hee-seung). Kim Shin-rok plays the agency's CEO | Soompi, first stills, 2026-11-19 |
| Good Partner 2 | Divorce law, second season. Jang Na-ra returns as star lawyer Cha Eun-kyung and sets out to recruit Kim Hye-yoon onto her team | Soompi, 2026-11-19/21 |

Both carried since 2026-11-22.

---

## Watching, not yet actionable

**Six dates where the two sources disagree.** DramaWiki has a specific day; MyDramaList has only a month, and a different one. The catalog keeps DramaWiki's precise date in every case, because a specific day beats a month — but these are genuine conflicts, not rounding, and DramaWiki cannot currently be re-read to see whether it has since moved.

| Entry | Catalog (DramaWiki, last read 2026-11-22) | MyDramaList says |
|---|---|---|
| Wolves in Suits | Feb 26, 2027 | January 2027 |
| Wed Thurs Fri | Jan 15, 2027 | February 2027 |
| I Went to School | Jan 30, 2027 | February 2027 |
| Love Cloud | Mar 6, 2027 | February 2027 |
| Divorce Investigator Hong Mal Geum | Feb 22, 2027 | March 2027 |
| Mind Doctor | May 2027 | April 2027 |

- **Embassy for Foreign Monsters in Korea** (주한이국대사관, tvN) — lost its 2027-08-28 date on DramaWiki on 2026-11-22. The confirming second reading has now been impossible for two weeks running. MyDramaList has it as "2027" with no month, which neither confirms nor denies. Catalog unchanged at Aug 28; still waiting.
- **While You're Here**, **Gracefully Killing You** (고분고분한 킬러, TVING), **The Wife** (더 와이프, MBC) — all unchanged, all still undated.
- **Wi-Fi Love in the Palace** — format still unconfirmed, still excluded.

## Known gaps

Much shorter than it has been. Everything here is simply a show with no artwork yet, not a show no source can find.

- **Sixteen entries have no poster**, all because MyDramaList serves the grey "poster not released yet" placeholder for them: Gold Digger, Wolves in Suits, Dash, Love O'Clock, Human X Gumiho, The Queen of Taming, Mind Doctor, Rediscovery of Love, Love Bait, Handle with Care, Unnatural, Pyramid, My Reason to Die, Embassy for Foreign Monsters, plus Nightmare and Green Light below. These will fill in as each show nears broadcast.
- **Nightmare** (악몽, SBS) and **Green Light** (그린라이트, ENA) have no record at all. Searching their hangul only finds unrelated older titles, and the sweep's records for both were rejected as wrong matches.

### What the 2026-12-03 re-read changed

The first full check since the outage began. 83 entries re-read, every one found.

- **The Second Signal** went from entirely bare to complete four days before it premieres: 8 episodes, Mondays and Tuesdays from Dec 7 to Dec 29, a real poster, writer Kim Eun-hee and director Ahn Tae-jin, and Ahn Jae-hong added to the cast.
- **26 shows had the wrong release schedule.** Each said a plain "Weekly", which builds one episode a week, where every one of them runs two a week. Their Calendar grids were roughly twice too long.
- **14 episode counts** filled or corrected, including New Recruit 4, which said 8 and is 12.
- **Three gaps closed that had been called unclosable**: Love O'Clock, Salon de Nabi and All of Us Are Dead 2 all have records, episode counts and — for two of them — posters.
- **Your Ground moved a fortnight**, from Dec 11 to Dec 25. The new range is self-consistent: Dec 25 is a Friday, the run ends Saturday Jan 23, and Friday/Saturday across those five weekends is exactly its 10 episodes.
- **Two retitles finally settled.** *Your Ground* → **On Your Ground** and *Retired Agent + Management Team* → **R.P.M.: Retired Personnel Management**. Soompi started using both weeks ago; MyDramaList now agrees, which is the second source that was missing at the time.
- **Portraits of Delusion came back out of TBA** with a real date: Jan 6–20 2027, Wednesdays, three episodes a week. Moving it to TBA on Nov 22 rather than leaving a stale December date turned out to be right.
- **10 posters** added or refreshed, out of 24 candidates — the other 14 were grey placeholders and were rejected by the screen.
- **106 writer and director credits** filled in, where the catalog had blanks.
- **Three wrong matches rejected**, each a page with no episode count, no dates and no network: 뜨거운 안녕 matched a 1967 film, 악몽 and 그린라이트 unrelated titles. That pattern is now a standing rejection rule in Section 13.
