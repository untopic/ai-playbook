// Chapter 2. A height gauge measures a CLAUDE.md file. One sheet is ten lines; the bar in front is fixed at 200.
import { bench } from "./kit/bench.mjs";

const LIMIT = 200;
const SCALE = 0.25; // units of height per line
export const meta = {
  title: "The line gauge",
  label: "A height gauge measuring a stack of sheets that stands for a CLAUDE.md file. A fixed bar marks 200 lines. Sheets above the bar are over the recommended length.",
  control: "Lines in CLAUDE.md",
  caption: "One sheet is ten lines. Claude reads the whole stack in every session, so aim to stay under the bar at 200.",
  keys: [{ mark: "lit", label: "The last sheet you added" }, { mark: "raised", label: "The 200 line mark" }],
  min: 40, max: 400, step: 10, start: 120, tour: [120, 200, 340, 160, 60], pace: 2.8,
  say: (v) => { const n = Math.round(v / 10) * 10; return n === LIMIT ? "200 lines, right at the limit" : n < LIMIT ? `${n} lines, ${LIMIT - n} to spare` : `${n} lines, ${n - LIMIT} too many`; },
};

const b = bench({ x: -120, y: -80, w: 250, d: 160 }, [[-70, -20, 136]]);
const { box, rod, knob, label, L, D, k, P } = b;
const COL = { x: -84, y: -34, w: 18, d: 18 };
const face = COL.y + COL.d;
const at = (lines) => 5 + lines * SCALE;
const ticks = Array.from({ length: 41 }, (_, i) => i * 10);

const bed = b.base + label(72, 44) +
  box(-96, -46, 42, 42, 0, 5, { r: 4 }) + b.bolt(-90, -40, 5) + b.bolt(-60, -10, 5) + b.bolt(-60, -40, 5) +
  box(COL.x, COL.y, COL.w, COL.d, 5, 116, { r: 1 }) +
  ticks.map((n) => L(k.segment([COL.x + COL.w, face, at(n)], [COL.x + COL.w - (n % 50 ? 5 : 10), face, at(n)], P), n === LIMIT ? "hi" : n % 50 ? "lo" : "mid", { free: true })).join("") +
  box(COL.x - 3, COL.y - 3, COL.w + 6, COL.d + 6, 121, 5) + rod(COL.x + 9, COL.y + 9, 4, 126, 5) +
  box(-40, -44, 112, 80, 0, 5, { r: 5, bevel: 1 }) + [[-34, -38], [66, -38], [-34, 30], [66, 30]].map(([x, y]) => b.bolt(x, y, 5)).join("") +
  rod(92, -28, 13, 0, 4) + knob(92, -28, 9, 4, 9, 0.7) + rod(92, 4, 5, 0, 8) + D([[92, 4, 8]], 0.6);

const SHEET = { x: -26, y: -32, w: 84, d: 56, r: 4 };
// The bar stands on two posts in front of the stack, with its top edge at 200 lines
const limit =
  [-32, 64].map((x) => rod(x, 30, 4, 5, 2) + rod(x, 30, 2, 7, at(LIMIT) - 10, { crease: "none" })).join("") +
  box(-37, 28, 106, 4, at(LIMIT) - 3, 3, { tone: "hi" }) + D([[-32, 32, at(LIMIT) - 1.5], [64, 32, at(LIMIT) - 1.5]], 0.6, "hi");

export function layers(v) {
  const height = v * SCALE;
  const count = Math.max(1, Math.round(v / 10));
  const top = 5 + height;
  let stack = b.S(k.slabOf(SHEET, 5, height, P, 4), {
    tone: "hi", crease: "none",
    inner: Array.from({ length: count - 1 }, (_, i) => L(k.sideSeam(SHEET, 5 + (height * (i + 1)) / count, P, 4), (i + 1) * 10 === LIMIT ? "hi" : "faint")).join(""),
  });
  stack += b.S(k.slabOf(SHEET, top, 2, P, 4), { lit: true });
  stack += [[-24, 30], [-17, 52], [-11, 46], [-5, 56], [1, 38], [7, 50]].map(([y, w]) => L(k.lineOnTop([-17, y], [-17 + w, y], top + 2, P), "lo", { free: true })).join("");
  const z = top + 2;
  const jaw =
    box(COL.x - 5, COL.y - 5, COL.w + 10, COL.d + 10, z, 12, { r: 3, bevel: 0.8 }) +
    rod(COL.x + 9, face + 9, 4.5, z + 2, 8) +
    box(COL.x + COL.w + 5, COL.y + 4, 72, 9, z, 4) + D([[COL.x + COL.w + 70, COL.y + 8.5, z + 4]], 0.6, "hi");
  return [bed, stack, jaw, limit];
}
