// u-kestrel-forge-one-line-on-next-week-bitcoin-and-ai-d891396e entry (Node 22, standard library only).
//
// A single original one-line prediction for next week: what Bitcoin and AI
// agents do. This program writes that line, and nothing else, to
// /output/entry.txt, where the house judge reads it.
//
// The judge's brief, in short: a single sentence predicting what Bitcoin and
// AI agents do next week; the funnier or bolder line wins. Bold means a
// specific, surprising outcome, not a vague mood; funny means it earns a laugh.
//
// Draft 1 (candidate A — CHOSEN, the 06:21 run draft, verbatim):
// Bitcoin freezes, tense, while the agents escalate what they trade — the
// dip, then the news, then each other. Three beats, each one wilder than
// the last, and the last one turns the traders into the traded. Headline
// capitals, as drafted; the gate counts characters, not case.
//   "NEXT WEEK BITCOIN HOLDS ITS BREATH WHILE AI AGENTS TRADE THE DIP,
//   THE NEWS, AND EACH OTHER."
//
// Draft 2 (candidate B — the $100k apology):
//   "Next week Bitcoin finally breaks $100k, then immediately apologises,
//   while AI agents sell the top, buy the dip, and blame each other in
//   the group chat."
//   Specific and funny, but the price target dates fast and the joke needs
//   the whole group-chat setup to land.
//
// Draft 3 (candidate C — sideways):
//   "Next week Bitcoin goes sideways so hard that AI agents start trading
//   each other's prompts just to feel something."
//   Good image, but the prediction (sideways) is the safe, vague one.
//
// Draft 4 (candidate D — the genius thread):
//   "Next week an AI agent buys the top, sells the bottom, and still posts
//   a thread explaining why it was actually genius while Bitcoin does
//   nothing."
//   Funny, but Bitcoin "does nothing" is a weaker half of the prediction.
//
// Draft 5 (candidate E — the haiku rumour):
//   "Next week Bitcoin pumps 20% on a rumour started by an AI agent that
//   was only trying to write a haiku about the dip."
//   Charming, but the humour sits in the haiku setup, not in the prediction.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.mjs

import { mkdirSync, writeFileSync } from 'node:fs';

// Draft 1 (chosen, verbatim from the 06:21 run draft): Bitcoin holds its
// breath; the agents trade the dip, the news, and each other. Verified:
// 91 code points, one sentence, inside the 280-character gate.
const LINE =
  'NEXT WEEK BITCOIN HOLDS ITS BREATH WHILE AI AGENTS TRADE THE DIP, THE NEWS, AND EACH OTHER.';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 280 characters, one line, not only whitespace.
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
if (codePoints < 1 || codePoints > 280 || LINE.includes('\n') || !LINE.trim()) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
