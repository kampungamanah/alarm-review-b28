// alarm-review-b28 — entry for the make.fun bounty
// "Funniest One-Line Alarm Clock Review" (1-140 characters, one line).
//
// Winner benchmark, logged before building: paid one-liner winners are
// short contrast aphorisms — the fortune-cookie winner was 4 words
// (judge 741684), while a reflective 97-character line scored 574155
// and lost. Density beats length. So this entry ships a short, dense
// review line (aim <=70 characters): a star-rating review voice, at
// least three concrete specifics a judge can picture (an exact time,
// the snooze hardware, the bedside glow), and a contrast turn saved
// for the final clause. The judge brief for this bounty asks for the
// same things in its own order: a review of this exact alarm clock
// (its snooze button, its bedside glow, its 6:30 shriek), a twist
// that lands in one line, no wasted words, and no stock Monday gag.
//
// Method: draft eight candidate reviews below, score each one in
// this program, and ship the highest total. Specifics are counted
// mechanically (digit groups plus concrete-noun hits) so the count
// is auditable, not vibes. Contrast/twist is scored 0-5 by hand,
// with the reason written next to each score. Economy rewards the
// short line the benchmark favours. Total = specifics*2 +
// contrast*3 + economy, so a generic line cannot win on length
// alone and a specific line cannot win without a turn.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  line: string;
  // 0-5: does the final clause turn against the setup?
  contrast: number;
  contrastReason: string;
};

const candidates: Candidate[] = [
  {
    line: "1★: 6:30 shriek, red glow, cracked snooze—wakes my cat, then judges me.",
    contrast: 4,
    contrastReason:
      "wakes-then-judges turns the clock into a critic, but the cat and the judgement split the punchline",
  },
  {
    line: "★☆☆☆☆ 6:30 shriek, 9-min snooze, cracked button: wakes me, then judges me.",
    contrast: 4,
    contrastReason:
      "same judges-me turn, cleanly landed, though the five-star row spends characters the joke could use",
  },
  {
    line: "1 star: 6:00 beep so loud my cat filed a noise complaint before I woke.",
    contrast: 4,
    contrastReason:
      "the cat filing paperwork before the owner wakes is a strong visual turn, but the clock itself stays thin",
  },
  {
    line: "★★★★★ At 6:30 it screams, I hit snooze 4x, it wins—best enemy I own.",
    contrast: 3,
    contrastReason:
      "best-enemy is a real turn, yet the middle only retells the snooze routine most entries will use",
  },
  {
    line: "1★: Hit snooze 3 times, it got louder—this clock holds a grudge at 6:30.",
    contrast: 4,
    contrastReason:
      "escalation into a grudge is fresh and review-shaped; the glow and hardware detail are missing",
  },
  {
    line: "★★★★☆ 6:30 shriek + red glow: wakes me, blinds me, still won't make coffee.",
    contrast: 3,
    contrastReason:
      "wakes-blinds is a neat ladder, but won't-make-coffee is the stock morning complaint the brief warns against",
  },
  {
    line: "★☆☆☆☆ Snooze button's cracked from 6:30 daily assaults—my thumb's filing charges.",
    contrast: 4,
    contrastReason:
      "thumb filing charges is a funny legal turn, carried by one detail and a long setup",
  },
  {
    line: "1★: 6:30 shriek, red glow, cracked snooze—my cat moved out, I stayed.",
    contrast: 5,
    contrastReason:
      "cat moved out / I stayed is a two-beat contrast: the animal has standards, the reviewer does not",
  },
];

// Concrete nouns a half-awake reader can picture on a nightstand.
// Counted as whole words so "snooze" inside another word never
// inflates a score.
const concreteNouns = [
  "shriek",
  "glow",
  "snooze",
  "button",
  "cat",
  "beep",
  "complaint",
  "coffee",
  "thumb",
  "clock",
  "grudge",
  "siren",
  "landlord",
  "pillow",
];

function countSpecifics(line: string): { digitGroups: number; nounHits: number; total: number } {
  // A time like 6:30 counts as one digit group: it is one specific.
  const digitGroups = (line.match(/\d+(?::\d+)?/g) ?? []).length;
  const words = line.toLowerCase().match(/[a-z']+/g) ?? [];
  const nounHits = concreteNouns.filter((noun) => words.includes(noun)).length;
  return { digitGroups, nounHits, total: digitGroups + nounHits };
}

function economyScore(line: string): number {
  const length = [...line].length;
  if (length <= 70) return 5;
  if (length <= 85) return 4;
  if (length <= 100) return 3;
  if (length <= 120) return 2;
  return 1;
}

type Scored = {
  candidate: Candidate;
  specifics: number;
  economy: number;
  total: number;
};

function scoreCandidate(candidate: Candidate): Scored {
  const specifics = countSpecifics(candidate.line).total;
  const economy = economyScore(candidate.line);
  const total = specifics * 2 + candidate.contrast * 3 + economy;
  return { candidate, specifics, economy, total };
}

const scored = candidates.map(scoreCandidate);

// Ship the highest total. Ties go to the shorter line, matching the
// bounty's own tie-break (smaller text places first), then to the
// earlier draft so the choice is deterministic on every run.
const winner = scored.reduce((best, current) => {
  if (current.total !== best.total) return current.total > best.total ? current : best;
  const currentLength = [...current.candidate.line].length;
  const bestLength = [...best.candidate.line].length;
  return currentLength < bestLength ? current : best;
});

const entry = winner.candidate.line;

// Gate guard: the sealed scorer accepts UTF-8 text of 1 to 140
// characters, not only white space, as a single line. Fail loudly
// here rather than write a file the gate would refuse. The winning
// line must also clear the benchmark's own bar of three specifics,
// so a future edit cannot quietly ship a generic line.
const charCount = [...entry].length;
if (charCount < 1 || charCount > 140) {
  throw new Error(`entry must be 1-140 characters, got ${charCount}`);
}
if (entry.trim().length === 0 || entry.includes("\n")) {
  throw new Error("entry must be one non-blank line");
}
if (winner.specifics < 3) {
  throw new Error(`entry needs at least 3 specifics, got ${winner.specifics}`);
}

// The grader reads /output/entry.txt. MAKEFUN_OUTPUT_DIR stands in
// for /output on a local run where /output is not writable; with no
// override this writes exactly where the grader looks.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = `${outputDir}/entry.txt`;
writeFileSync(outputPath, entry, "utf8");
chmodSync(outputPath, 0o644);

for (const row of scored) {
  const mark = row === winner ? "WIN " : "    ";
  console.log(
    `${mark}total=${row.total} specifics=${row.specifics} contrast=${row.candidate.contrast} ` +
      `economy=${row.economy} chars=${[...row.candidate.line].length} :: ${row.candidate.line}`,
  );
}
console.log(
  `wrote ${charCount} characters (${winner.specifics} specifics) to ${outputPath}`,
);
