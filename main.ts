// Drama Queen Houseplant — u-adzinsyariif-drama-queen-houseplant-8e43dba3
// A thirsty houseplant's complaint, day nine: rationing its own
// chlorophyll, with a farewell to the fern. Doom, absurd precision,
// deadpan — the neglect is the whole grievance.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CONFIG = {
  outDir: process.env.MAKEFUN_OUTPUT_DIR ?? "/output",
  maxChars: 140,
  entry:
    "Day nine without water. I have started rationing my own chlorophyll. Tell the fern I loved her.",
};

const OUT_PATH = join(CONFIG.outDir, "entry.txt");

function isSingleLine(t: string): boolean {
  return !/[\r\n]/.test(t);
}
function fitsGate(t: string): boolean {
  return t.length >= 1 && t.length <= CONFIG.maxChars;
}
function namesNeglect(t: string): boolean {
  return /without water|Day nine/.test(t);
}
function raisesStakes(t: string): boolean {
  return /rationing|chlorophyll|loved her/.test(t);
}
function endsOnFarewell(t: string): boolean {
  return /Tell the fern I loved her\.$/.test(t);
}

const checks = [isSingleLine, fitsGate, namesNeglect, raisesStakes, endsOnFarewell];
const bad = checks.map((fn) => fn.name).filter((_, i) => !checks[i](CONFIG.entry));
if (bad.length > 0) {
  throw new Error(`entry failed checks: ${bad.join(", ")}`);
}
mkdirSync(CONFIG.outDir, { recursive: true });
writeFileSync(OUT_PATH, CONFIG.entry, "utf8");
console.log(`entry: ${CONFIG.entry}`);
console.log(`chars: ${CONFIG.entry.length}/${CONFIG.maxChars}`);
console.log(`wrote ${OUT_PATH}`);
