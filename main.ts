// Kitchen Belle — an original, inspired-by DIY perfume recipe.
// Built only from the public notes of La Vie Est Belle:
//   top: blackcurrant, pear
//   heart: iris, jasmine, orange blossom
//   base: praline, vanilla, patchouli, tonka bean
// This is not the proprietary formula and does not claim to copy it.
// No dependencies; Node 22 type-stripping runs this file directly.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Ingredient = { note: string; grams: number };

const top: Ingredient[] = [
  { note: "blackcurrant FO", grams: 0.5 },
  { note: "pear FO", grams: 0.5 },
];
const heart: Ingredient[] = [
  { note: "iris FO", grams: 0.5 },
  { note: "jasmine FO", grams: 0.4 },
  { note: "orange-blossom FO", grams: 0.4 },
];
const base: Ingredient[] = [
  { note: "praline FO", grams: 0.8 },
  { note: "vanilla FO", grams: 0.7 },
  { note: "tonka-bean FO", grams: 0.4 },
  { note: "patchouli oil", grams: 0.3 },
];
const alcoholGrams = 25.5;

const sum = (items: Ingredient[]): number =>
  Math.round(items.reduce((total, item) => total + item.grams, 0) * 10) / 10;

const scentGrams = sum([...top, ...heart, ...base]); // 4.5 g
const totalGrams = Math.round((scentGrams + alcoholGrams) * 10) / 10; // 30.0 g
const scentPercent = Math.round((scentGrams / totalGrams) * 100); // 15%

// Arithmetic guards: the printed recipe must add up exactly, every amount
// must be weighable on a 0.1 g kitchen scale, and the gate caps the text
// at 800 characters.
if (scentGrams !== 4.5) throw new Error(`scent total ${scentGrams}g != 4.5g`);
if (totalGrams !== 30) throw new Error(`batch total ${totalGrams}g != 30.0g`);
if (scentPercent !== 15) throw new Error(`scent load ${scentPercent}% != 15%`);
for (const item of [...top, ...heart, ...base]) {
  if (item.grams < 0.3) throw new Error(`${item.note} below weighable 0.3g`);
  if (Math.abs(item.grams * 10 - Math.round(item.grams * 10)) > 1e-9) {
    throw new Error(`${item.note} is not a multiple of 0.1g`);
  }
}

// Every public note must appear exactly once: 2 top + 3 heart + 4 base.
if (top.length !== 2 || heart.length !== 3 || base.length !== 4) {
  throw new Error("note layers must be 2 top / 3 heart / 4 base");
}

const line = (label: string, items: Ingredient[]): string =>
  `${label}: ${items.map((i) => `${i.note} ${i.grams.toFixed(1)}g`).join(", ")}.`;

const recipe = [
  `Kitchen Belle, inspired by La Vie Est Belle's public notes (not its formula): ${totalGrams.toFixed(1)}g at ${scentPercent}% scent.`,
  "Cosmetic-grade, skin-safe fragrance oils (FO) within supplier limits; 0.1g scale:",
  line("Top", top),
  line("Heart", heart),
  line("Base", base),
  `Perfumer's alcohol ${alcoholGrams.toFixed(1)}g. Check: ${scentGrams.toFixed(1)}g scent + ${alcoholGrams.toFixed(1)}g alcohol = ${totalGrams.toFixed(1)}g.`,
  "1) Tare a glass bottle; weigh in base, heart, then top oils.",
  "2) Swirl 1 minute, add alcohol slowly, cap and shake 30 seconds.",
  "3) Label/date; macerate 14 days dark, shaking daily in week 1.",
  "4) Rest 2 days; if cloudy, coffee-filter into a spray bottle.",
  "Patch test: dab a little inside your elbow, wait 24 hours, and skip it if skin itches, burns or reddens.",
].join("\n") + "\n";

if (recipe.length < 1 || recipe.length > 800) {
  throw new Error(`entry is ${recipe.length} characters, gate allows 1-800`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
console.log(`wrote entry.txt (${recipe.length} chars, ${totalGrams.toFixed(1)}g batch)`);
