// Home page. A card index with one card for each chapter; the chosen card rises out of the box.
import { bench, smooth } from "./kit/bench.mjs";

// scripts/check.mjs keeps these in step with the chapter titles
const CHAPTERS = ["Principles", "Workspace", "SKILL.md", "Agent files", "DESIGN.md", "Discover and define", "Structure and explore", "Design and build", "Check and fix", "Ship and share", "My setup", "Ongoing projects", "Sources"];
export const meta = {
  title: "The playbook",
  label: "A card index box with thirteen cards, one for each chapter. The chosen card rises above the others.",
  control: "Chapter",
  keys: [],
  min: 1, max: 13, start: 5, tour: [5, 6, 7, 8, 9, 10, 11, 12, 13, 1, 2, 3, 4], pace: 2,
  say: (v) => { const n = Math.round(v); return `${n}. ${CHAPTERS[n - 1]}`; },
};

const b = bench({ x: -100, y: -100, w: 200, d: 200 }, [[0, -66, 112], [0, 0, 124]]);
const { box, rod, knob, label, windowOn, rulesOn, L, D, k, P } = b;
const W = 116;
const GAP = 9;
const Y = (i) => 48 - i * GAP; // chapter 1 stands at the front
const back =
  b.base + label(-84, 74, 30, 9) + knob(82, 78, 7, 0, 8, 0.6) +
  k.corners({ x: -70, y: -78, w: 140, d: 146 }, 8).map(([x, y]) => rod(x, y, 5, 0, 4)).join("") +
  box(-70, -78, 140, 146, 4, 4, { r: 4 }) + box(-70, -78, 140, 5, 8, 44) + box(-70, -73, 5, 136, 8, 34);
const front =
  box(65, -73, 5, 136, 8, 34) + box(-70, 63, 140, 5, 8, 34) +
  windowOn(-26, 68, 18, 52, 15, "mid") + rulesOn(-19, 68, 28, [38, 24], 5, "mid") +
  D([[-62, 68, 14], [62, 68, 14], [-62, 68, 36], [62, 68, 36]], 0.6);

function card(i, up) {
  const x = -W / 2;
  const y = Y(i);
  const z = 9 + up * 34;
  const tab = x + 4 + (i % 4) * 28;
  const style = { tone: "hi", r: 0.8, lit: up > 0.5 };
  return box(x, y, W, 2.6, z, 50, style) + box(tab, y, 24, 2.6, z + 50, 8, style) +
    L(k.segment([tab + 5, y + 2.6, z + 54], [tab + 19, y + 2.6, z + 54], P), "mid", { free: true }) +
    rulesOn(x + 9, y + 2.6, z + 41, [52, 84, 70, 46], 6, "mid");
}

export function layers(v) {
  const cards = CHAPTERS.map((_, i) => card(i, smooth(1 - Math.abs(v - i - 1)))).reverse();
  return [back, ...cards, front];
}
