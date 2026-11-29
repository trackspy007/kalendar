# Pending review

Things the weekly ingest found but will not commit on its own: **new catalog entries** and **synopsis text**. Everything else it finds — dates, episode counts, retitles on a hangul match, cast, air labels, poster refreshes — it applies and pushes itself (see `MASTER_SPEC.md` Section 13 and the 2026-10-30 entry in `decisions.md`).

The weekly run rewrites this file: it adds what it finds and removes what has been accepted. To accept an item, say so in the KALENDAR session and it gets committed to the catalog and struck from here.

**Last updated:** 2026-11-29

---

## ⚠ Both structured sources were unavailable this run

**MyDramaList API — week four.** `my-drama-list-api-ten.vercel.app` still returns HTTP 402 `DEPLOYMENT_DISABLED` on every path.

**DramaWiki — blocked this week.** Every fetch of the upcoming index returned the "please wait while your request is being verified" bot check, on three attempts across the run, including a fallback to the raw-wikitext URL. This has happened before and cleared by itself, so it is probably a bad week rather than a second permanent loss — but it does mean **no date checking happened at all this run**, and any date that moved between 2026-11-22 and now has gone unnoticed.

That leaves **Soompi as the only source that answered**, and it carried the run: both fixes below came from it. But Soompi is a news feed, not an index — it reports what is happening this week, so it can confirm a show that is currently airing and tell you nothing about one six months out. If DramaWiki is still blocked next week, that is worth treating as a real problem rather than noise.

Nothing in the app is broken. The risk is silent staleness: dates drifting with nothing watching them.

---

## New titles awaiting review — 1

| Air date | Network | Title | Hangul | Eps | Poster | Lead cast |
|---|---|---|---|---|---|---|
| 2026-12-18 | Coupang Play | Family Matters 2 | 가족계획 2 | — | — | Bae Doo-na, Baek Yoon-shik, Lomon, Lee Soo-hyun, Park Byung-eun |

Carried from last week and **now under three weeks out**. The date came from DramaWiki on 2026-11-22 and could not be re-confirmed this run. A premise is available with it: a mother who can edit people's memories, taking on the bad guys alongside her family; Park Byung-eun joins this season.

---

## Synopses awaiting review — 2

| Entry | Premise, as reported | Source |
|---|---|---|
| Your Ground | A baseball player whose career has stalled (Gong Myung as Kang Hae-hwan) and the former lawyer turned sports agent who takes him on (Han Hyo-joo as Seo Hee-seung). Kim Shin-rok plays the agency's CEO | Soompi, first stills, 2026-11-19 |
| Good Partner 2 | Divorce law, second season. Jang Na-ra returns as star lawyer Cha Eun-kyung and sets out to recruit Kim Hye-yoon onto her team | Soompi, cast keywords + premiere coverage, 2026-11-19/21 |

Both carried from last week, unchanged. Good Partner 2 is now three episodes in and took its slot on 2026-11-28 with its best rating yet.

---

## Watching, not yet actionable

- **Embassy for Foreign Monsters in Korea** (주한이국대사관, tvN) — lost its 2027-08-28 date to a bare "2027" on 2026-11-22. **The second reading was due this week and could not be taken**, because DramaWiki was blocked. Still unchanged in the catalog; the decision rolls to next run.
- **Retired Agent + Management Team** (tvN, 2027-01-04) — Soompi is calling this **"Retired Personnel Management"**. Same leads, Cha Seung-won and Kim Do-hoon, so it is very likely the same show, but Soompi gave no hangul and DramaWiki could not be read to check. Not applied on one source with no hangul to join on.
- **Your Ground** (너의 그라운드, MBC) — Soompi has been writing it as ***On* Your Ground*. Unresolved for the same reason: DramaWiki was the tiebreaker and was unreadable.
- **Tantara's episode count** — see below. The 22 on file predates the outage and nothing this run could confirm it.
- **The Wife** (더 와이프, MBC), **While You're Here**, **Gracefully Killing You** (고분고분한 킬러, TVING) — all unchanged, all still undated.
- **Wi-Fi Love in the Palace** — format still unconfirmed, still excluded.

## Known gaps that no source can currently close

- **The Second Signal** (두 번째 시그널, tvN) — **premieres 2026-12-07, eight days away**, still no episode count and no poster. It will premiere bare.
- **The fourteen titles accepted on 2026-11-15** — all without posters; all but Wolves in Suits and Unnatural without an episode count.
- **Nightmare** (악몽, SBS), **Love O'Clock** (24분의 1 로맨스), **Salon de Nabi** (날아올라라 나비), **All of Us Are Dead 2** (지금 우리 학교는 2), **Happy Anding** (뜨거운 안녕).

### Resolved on 2026-11-29

- **Tantara is not a weekly show.** Netflix is releasing it in **three parts, on Dec 11, Dec 18 and Dec 25** (Soompi, 2026-11-27). The catalog had it as plain weekly, which spread 22 episodes out to May 2027. It is now a Friday with three drops. **The split between the parts is provisional**: Soompi does not say how many episodes each part holds, so 8/7/7 is this model's standard division of 22 across three slots. Every episode now lands on one of the three real dates, which is what was badly wrong before, but the exact episode-to-date mapping within December may need a nudge once the parts are described — and the 22 itself is unverified.
- **Nine to Six is Wednesday/Thursday.** Soompi's two ratings reports put the premiere on Nov 25 and the second episode on Nov 26, "the night before" the second report. Those are a Wednesday and a Thursday. Twelve episodes now run six weeks to Dec 31, where a bare "Weekly" had strung them to mid-February.
- **100 Days of Deception** finished on 2026-11-29, exactly where the catalog said it would: Oct 10 start, Sat / Sun, 16 episodes, eight weekends. No change needed — recording it because it is the first end-to-end confirmation that one of the reconstructed air labels was right.
