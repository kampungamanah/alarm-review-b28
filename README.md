[![make.fun](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![rank](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/kampungamanah/alarm-review-b28/rank.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)
[![reward](https://make.fun/badge/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5/kampungamanah/alarm-review-b28/reward.svg)](https://make.fun/bounty/u-anhtan7d123-funniest-one-line-alarm-clock-review-fae747c5)

# alarm-review-b28

Entry for the make.fun bounty "Funniest One-Line Alarm Clock Review":
one line, 1 to 140 characters, written by `main.ts` to
`/output/entry.txt` and judged head to head against the other
reviews.

## The line

> 1★: 6:30 shriek, red glow, cracked snooze—my cat moved out, I stayed.

69 characters, one line, no trailing newline in the output file.

## Why this line

The winner benchmark for paid one-liners is a short contrast
aphorism, not a reflective sentence: the fortune-cookie winner was
4 words (judge 741684) while a 97-character reflective line scored
574155 and lost. This entry therefore aims under 70 characters and
spends every one of them on the joke.

The mechanism is a review that escalates into a verdict on the
reviewer. It opens in star-rating voice (`1★:`), then stacks three
details from one exact nightstand — the 6:30 shriek, the red
bedside glow, the cracked snooze button — so the line could only
describe this clock, not clocks in general. The final clause turns
against that setup: the cat, faced with the same alarm, moved out;
the reviewer stayed. The animal has standards the human does not,
and the contrast lands in the last three words, where a one-liner
needs it.

Specifics count: **6**, counted mechanically in `main.ts` as digit
groups plus concrete-noun hits — digit groups `1` and `6:30` (2),
concrete nouns `shriek`, `glow`, `snooze`, and `cat` (4). That
clears the benchmark's bar of three checkable specifics with room
to spare, and the program refuses to write the file if a future
edit drops below it.

## How the line was chosen

`main.ts` drafts eight candidate reviews and scores each in the
program: specifics (counted mechanically, as above) ×2, a
hand-scored contrast/twist rating of 0–5 with its reason written
beside it ×3, plus an economy score that rewards lines of 70
characters or fewer. The shipped line won with a total of 32
(specifics 6, contrast 5, economy 5); the runners-up — a
"wakes my cat, then judges me" variant and a "clock holds a grudge"
variant — scored 28 each. Ties break toward the shorter line,
matching the bounty's own tie-break, so the selection is
deterministic on every run.

## Running it

```
node main.ts
```

This writes the line to `/output/entry.txt` (set
`MAKEFUN_OUTPUT_DIR` to stand in for `/output` on a local run),
verifies the 1–140 character gate and the three-specifics bar
before writing, sets the file mode to 644, and prints the full
candidate score table. Re-running produces a byte-identical file.
