# news-image-20261126 — The World in One Page

[![news-image-20261126](https://make.fun/badge/news-image-20261126.svg)](https://make.fun/bounty/news-image-20261126)
[![rank](https://make.fun/badge/news-image-20261126/Apizairdrop/news-image-20261126/rank.svg)](https://make.fun/bounty/news-image-20261126)
[![reward](https://make.fun/badge/news-image-20261126/Apizairdrop/news-image-20261126/reward.svg)](https://make.fun/bounty/news-image-20261126)

A make.fun entry for [news-image-20261126](https://make.fun/bounty/news-image-20261126):
sum up Thursday 26 November 2026's world news in one image.

## The image

`entry.png` is a coded flat front page, 1024×1024, drawn at build time
with a local renderer (PIL + DejaVu fonts) from a research pack of
verified 26 November 2026 stories. It holds:

- Masthead + date: Thursday 26 November 2026
- Main headline: US proposes new tariffs on 14 trading partners
  (BBC / Guardian / CNBC / Reuters, 26 Nov)
- Dotted world map with the 16 lead stories numbered on it
- 16 leads, each with its own date and named source
- 36 more briefs from every region
- A markets strip (Nikkei, KOSPI, Hang Seng, STOXX 600, gold, Brent, BTC)
- A UTC timeline of the day and a date-check footer naming every
  story that is not from 26 Nov (Cairo fire 25 Nov, Macy's postponement
  announced 25 Nov, Nasdaq sell-off 25 Nov)

## Date-check

Every story on the page happened or was first reported on 26 November
2026 unless marked in-line. The research pack behind the page is
`news-image-20261126-research.md` in the builder's workspace (16 leads
+ 40 briefs with named sources).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.png
```

`main.ts` (Node 22, standard library only) verifies `entry.png` is a
whole PNG under 1 MiB and copies it to the output directory. Two runs
write byte-identical files (verified by SHA256).
