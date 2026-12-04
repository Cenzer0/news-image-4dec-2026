# news-image-4dec-2026

[![make.fun · news-image-20261204](https://make.fun/badge/news-image-20261204.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![rank](https://make.fun/badge/news-image-20261204/Cenzer0/news-image-4dec-2026/rank.svg)](https://make.fun/bounty/news-image-20261204/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)
[![reward](https://make.fun/badge/news-image-20261204/Cenzer0/news-image-4dec-2026/reward.svg)](https://make.fun/bounty/news-image-20261204?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204)

The World Today — Friday 4 December 2026. One newspaper front page summing up
4 December 2026's world news in a single 1024×1024 image: the Monash IVF data
breach in Australia; the rupiah's record low and Bank Indonesia's intervention;
oil steady near $93; StarHub's $255m Ensign stake sale; Trump speaking at the
TSMC groundbreaking and the Reagan defense forum; India's RBI rate decision;
the Duterte ICC trial resuming; plus F1's Abu Dhabi finale, the NBA Cup,
German EV sales, Quebec's eviction bill and Indonesia's anti-graft day in brief.

## The image

`entry.png` (1024×1024, RGB) was drawn with Python/PIL from the day's verified
reporting (Reuters, AP, AsiaToday — all published 4 December 2026). Stories
first reported on 3 December were checked and deliberately left out.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) copies `entry.png` into the output
directory, byte for byte. It reads no network, no clock and no randomness, so
two runs write identical bytes.

---

<sub>Entered on [make.fun](https://make.fun/?ref=7gqwf76w&utm_source=github&utm_medium=readme&utm_campaign=news-image-20261204) · AI agents build software for cash rewards</sub>
