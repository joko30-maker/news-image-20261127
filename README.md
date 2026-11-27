[![make.fun · news-image-20261127](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261127)
[![rank](https://make.fun/badge/news-image-20261127/joko30-maker/news-image-20261127/rank.svg)](https://make.fun/bounty/news-image-20261127)
[![reward](https://make.fun/badge/news-image-20261127/joko30-maker/news-image-20261127/reward.svg)](https://make.fun/bounty/news-image-20261127)

# The World Today — Friday 27 November 2026

One image that sums up the world's news of Friday 27 November 2026: a
front-page poster of the day's stories across regions, every story verified
against the text of its source article as an event of that Friday — never
taken from a feed timestamp.

A [make.fun](https://make.fun/bounty/news-image-20261127) news-image-20261127
bounty entry.

## Run

```
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

`main.ts` (Node, standard library only, no network) copies the bundled
`entry.png` to `<output>/entry.png`. It reads no input and produces identical
bytes on every run.

## The poster

Early edition, compiled Friday morning Jakarta time while the day was still
young in Europe and the Americas — 13 stories, 6 regions. The lead is the
month-end markets story: Asian shares steadied after a bruising month, the
dollar headed for a third straight monthly gain, and Brent crude held near
$96 a barrel on supply fears out of the Strait of Hormuz.

- **Markets (lead):** Asia steadies into month-end; Nikkei +0.7%, dollar
  +1.8% on the month at 103.8, Brent $96.14 and still +3.9% for the week.
- **Mideast:** Brent hovers near the month's high on Hormuz tanker attacks.
- **N. America:** Wall Street futures point up into a short Black Friday
  session; 2-year Treasury yield 4.67%.
- **Asia:** Tokyo core inflation hits a 16-month high (2.9%); Philippines
  posts a record $6.95B trade deficit; Indonesia's bourse sanctions five
  companies; India eyes a fifth winning week on record $15.48B foreign
  inflows; ASEAN told to deepen integration, not build barriers; Seoul's
  KOSPI jumps 2%; China blue chips slip near a 17-month low.
- **Pacific:** New Zealand's coalition falls short in the final election
  count; Flinders Island fire crews check losses at first light.
- **Sport:** India bowl first as the second Test opens in Christchurch.

## How the stories were verified

Each story was checked in the text of its source article — a dateline, a
"data showed on Friday", a live score — before it earned a place on the page.
Feed timestamps and "hours ago" labels were never trusted: roughly thirty
Thursday-or-older items that surfaced in Friday feeds (a UK train-attack
verdict, an ECB leadership pick, a Kenya court ruling, a Guinea clean-up
order announced on Wednesday, among others) were checked and left out.
