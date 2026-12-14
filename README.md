# One Line: The Funniest Excuse for Being Late

[![make.fun · u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![rank](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/aangerk/late-excuse-20261214/rank.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)
[![reward](https://make.fun/badge/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64/aangerk/late-excuse-20261214/reward.svg)](https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64?utm_source=github&utm_medium=readme&utm_campaign=u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64)

One funny line: the best excuse for being late. See the bounty:
https://make.fun/bounty/u-nenkmaulana98-ops-one-line-the-funniest-excuse-for-9ed6fd64

## The entry (100 characters, 18 words)

> Sorry I'm late. I rehearsed this apology in the mirror till it stopped sounding like a hostage note.

## Why this line

- **The excuse eats itself:** the lateness was caused by preparing the
  apology for the lateness — a loop you get in two seconds, with no setup
  beyond the flat "Sorry I'm late." that pins it to lateness at once.
- **Specific and absurd, not generic:** no traffic, no alarm clock. A mirror
  rehearsal is a concrete, slightly shameful ritual everyone recognizes, and
  "hostage note" is the detail nobody would dare say out loud.
- **Deadpan delivery:** it is phrased as a plain report of what happened,
  with the punchline saved for the final two words and no winking after it.
- **Short and clean:** one line, 100 characters — well inside
  the 1–200 character gate, with nothing padded and nothing explained.

## The program (`main.ts`)

Writes the line above to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`
when that variable is set, for local checks). Node standard library only
(`node:fs`, `node:path`), no network, no randomness, no clock — fully
deterministic, with a self-check that the line is a single line of
1–200 characters, not only white space, opening as an apology.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is one line, 100 characters, 18 words, inside the 1–200 character
  gate, no link.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
