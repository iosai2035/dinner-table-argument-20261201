// The Dinner Table Argument Line
// Writes one sharp, funny unpopular food opinion to /output/entry.txt.
// The program holds 18 original candidate lines, scores each one against the
// judge's five criteria (weights 5/4/3/2/1, most important first), and writes
// the highest-scoring line. No network, no randomness, no dependencies.

// Research notes (what makes a one-line food opinion start an argument):
// - State a confident contrarian take on something the table loves, as a fact.
// - Use a hyperbolic image or a sharp reframe ("just ...", "the only ...").
// - Attack a sacred ritual or rule everyone at the table has a stake in,
//   so the line invites an immediate defence, not a shrug.
// - Keep it short: the punch should land in the last few words.
// Patterns learned from stand-up food bits and viral unpopular-opinion
// threads; every candidate line below is original, written for this entry.

import { mkdirSync, writeFileSync } from "node:fs";

type Candidate = {
  text: string;
  // Scores 0-10 per criterion, in the judge's order:
  real: number; // 1. a real unpopular food opinion that could start an argument
  wit: number; // 2. lands out loud, sharp turn of phrase, not a flat complaint
  fresh: number; // 3. original take, the entrant's own line
  relatable: number; // 4. everyone at the table has a stake in the dish or habit
  brief: number; // 5. lands in as few words as possible
  note: string; // why this score, in one short phrase
};

const WEIGHTS = { real: 5, wit: 4, fresh: 3, relatable: 2, brief: 1 };

const CANDIDATES: Candidate[] = [
  {
    text: "Well-done steak is the only honest way to eat beef, and the rest of you are just eating it raw for attention.",
    real: 10, wit: 9, fresh: 8, relatable: 10, brief: 8,
    note: "Steak doneness is the classic dinner-table fight; the twist accuses the other side of showing off.",
  },
  {
    text: "Sourdough is just bread that took three days to taste like a mistake.",
    real: 9, wit: 9, fresh: 8, relatable: 8, brief: 9,
    note: "Attacks a sacred foodie trend in eleven words; every sourdough baker at the table will object.",
  },
  {
    text: "Nobody finishes a bread basket because they are hungry; they finish it because it is free.",
    real: 8, wit: 9, fresh: 8, relatable: 9, brief: 8,
    note: "Calls out a habit everyone recognises in themselves but nobody admits out loud.",
  },
  {
    text: "Cheese boards are just an excuse to charge twenty dollars for crackers and regret.",
    real: 9, wit: 8, fresh: 8, relatable: 8, brief: 9,
    note: "Turns a beloved ritual into a receipt; the punch lands on the last word.",
  },
  {
    text: "Nobody at this table can tell the expensive olive oil from the cheap one, so stop performing.",
    real: 9, wit: 8, fresh: 7, relatable: 9, brief: 8,
    note: "Accuses the host of theatre, which is exactly the kind of thing that starts a row.",
  },
  {
    text: "The best part of a roast dinner is the gravy, and the meat is just the excuse.",
    real: 8, wit: 8, fresh: 7, relatable: 9, brief: 9,
    note: "Demotes the centrepiece to a sidekick; the cook will take it personally.",
  },
  {
    text: "A restaurant that needs a tasting menu is just a kitchen that cannot commit to a dish.",
    real: 8, wit: 8, fresh: 8, relatable: 6, brief: 8,
    note: "Frames fine dining as indecision; sharp, though fewer diners have lived it.",
  },
  {
    text: "Dessert is the only course that matters, and everything before it is just waiting.",
    real: 8, wit: 7, fresh: 6, relatable: 9, brief: 9,
    note: "Everyone at the table has a favourite course, so everyone has something to lose.",
  },
  {
    text: "The only reason we serve salad first is to delay the food anyone actually wants.",
    real: 8, wit: 7, fresh: 7, relatable: 8, brief: 8,
    note: "Exposes the starter as a stalling tactic; true enough to sting.",
  },
  {
    text: "Cooking shows are just rich people arguing about salt while the rest of us eat toast.",
    real: 7, wit: 8, fresh: 8, relatable: 7, brief: 8,
    note: "Pits the television chef against the real kitchen; the contrast does the work.",
  },
  {
    text: "Nobody actually likes the crust of a pie; we just eat it so nobody feels guilty.",
    real: 8, wit: 7, fresh: 7, relatable: 8, brief: 8,
    note: "A small confession about a shared ritual; gentle, but it will get a defence.",
  },
  {
    text: "The person who invented brunch just wanted breakfast with a dress code and a hangover.",
    real: 7, wit: 8, fresh: 7, relatable: 8, brief: 7,
    note: "Brunch lovers will defend it, which is the point; slightly wordy for the punch.",
  },
  {
    text: "Nobody needs a steak knife; if the steak needs a saw, the cook failed.",
    real: 7, wit: 8, fresh: 7, relatable: 7, brief: 8,
    note: "Blames the cook with a tool joke; funnier as a grumble than as an opinion.",
  },
  {
    text: "Garlic bread is the only reason anyone comes to dinner, and the rest is decoration.",
    real: 7, wit: 7, fresh: 6, relatable: 9, brief: 8,
    note: "Everyone loves garlic bread, so the opinion is warm rather than truly unpopular.",
  },
  {
    text: "Breakfast food is the only honest meal, and we ruined it by serving it all day.",
    real: 7, wit: 7, fresh: 6, relatable: 8, brief: 8,
    note: "A defensible take, but it reads as nostalgia more than a fight-starter.",
  },
  {
    text: "Butter is just solid cream that learned to lie about being an ingredient.",
    real: 6, wit: 7, fresh: 8, relatable: 6, brief: 8,
    note: "A clever image, but nobody at the table is ready to argue about butter.",
  },
  {
    text: "The most overrated dish on this table is the one everyone pretends to love and nobody finishes.",
    real: 6, wit: 6, fresh: 6, relatable: 8, brief: 7,
    note: "True in spirit, but it names no dish, so nobody has a stake to defend.",
  },
  {
    text: "Cooking with wine is a waste of wine, and the food knows it.",
    real: 6, wit: 6, fresh: 5, relatable: 7, brief: 9,
    note: "Short and cheeky, but the opinion is mild and the target is small.",
  },
];

function score(c: Candidate): number {
  return (
    c.real * WEIGHTS.real +
    c.wit * WEIGHTS.wit +
    c.fresh * WEIGHTS.fresh +
    c.relatable * WEIGHTS.relatable +
    c.brief * WEIGHTS.brief
  );
}

function isSingleSentence(text: string): boolean {
  if (text.includes("\n") || text.includes("\r")) return false;
  const trimmed = text.trim();
  if (trimmed !== text) return false;
  // Exactly one sentence-ending mark, and it ends the line.
  const endings = trimmed.match(/[.!?]/g) ?? [];
  return endings.length === 1 && /[.!?]$/.test(trimmed);
}

const ranked = CANDIDATES.map((c) => ({ ...c, total: score(c) })).sort(
  (a, b) => b.total - a.total,
);

// Every candidate must be gate-legal on its own, so a scoring slip can never
// promote a line the gate would refuse.
for (const c of CANDIDATES) {
  if (!isSingleSentence(c.text) || c.text.length < 1 || c.text.length > 180) {
    throw new Error(`Candidate fails the gate: ${c.text}`);
  }
}

console.log("Candidate scores (weights 5/4/3/2/1, max 150):");
for (const c of ranked) {
  console.log(
    `${String(c.total).padStart(3)}  (${c.text.length} chars) ${c.text}  — ${c.note}`,
  );
}

const winner = ranked[0];
const runnerUp = ranked[1];

// The gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// a single sentence, not only whitespace.
if (!isSingleSentence(winner.text)) {
  throw new Error(`Winner is not a single sentence: ${winner.text}`);
}
if (winner.text.length < 1 || winner.text.length > 180) {
  throw new Error(
    `Winner is ${winner.text.length} characters, outside the 1-180 gate.`,
  );
}
if (winner.total <= runnerUp.total) {
  throw new Error("No clear winner: top two candidates are tied.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");

console.log(`\nWinner (${winner.total}/150, runner-up ${runnerUp.total}/150):`);
console.log(winner.text);
console.log(`Characters: ${winner.text.length}, words: ${winner.text.split(" ").length}`);
console.log("Wrote /output/entry.txt");
