// Chapter 8. A copying machine: one head follows the drawing, the other builds the matching part.
import { bench, clamp01 } from "./kit/bench.mjs";

const STATES = ["default", "hover", "focus", "active", "disabled", "loading", "error"];
const PITCH = 46;
export const meta = {
  title: "The copying machine",
  label: "A carriage crosses a bed with two rows. The rear head follows seven drawn states of a button, and the front head builds each matching part.",
  control: "States built",
  caption: "Every state in the drawing gets a part. If the drawing skips one, the machine has nothing to follow.",
  keys: [{ mark: "lit", label: "The part being built" }, { mark: "flat", label: "The drawing it follows" }],
  min: 0, max: 7, start: 4, tour: [4, 5, 6, 7, 0, 1, 2, 3], pace: 1.9,
  say: (v) => { const n = Math.round(v); return n < 7 ? `${n} of 7 states built, next is ${STATES[n]}` : "All 7 states built"; },
};

const b = bench({ x: -190, y: -84, w: 380, d: 168 }, [[-150, -60, 70], [150, 50, 70]]);
const { box, rod, knob, rails, label, L, D, k, P } = b;
const X = (i) => -138 + i * PITCH;
const bed = b.base + label(-172, 52, 30, 10) + rails(-178, 356, [-68, 46]) +
  [-181, 175].map((x) => box(x, -74, 6, 12, 0, 12) + box(x, 40, 6, 12, 0, 12)).join("") +
  box(-166, -54, 332, 42, 0, 3, { r: 4 }) + box(-166, -4, 332, 42, 0, 3, { r: 4 }) + [[-161, -49], [161, -49], [-161, 33], [161, 33]].map(([x, y]) => D([[x, y, 3]], 0.5)).join("");

// A mark for each state, drawn the same way on the drawing and on the part
function mark(i, y, z, tone) {
  const x = X(i);
  const pill = (by, t = tone) => L(k.planOutline({ x: x - 17 + by, y: y - 8 + by, w: 34 - by * 2, d: 16 - by * 2, r: 8 - by }, z, P), t);
  const text = L(k.lineOnTop([x - 7, y], [x + 7, y], z, P), tone, { free: true });
  return [text, text + pill(2, "lo"), text + pill(2.4) + pill(4, "lo"), text + pill(3), L(k.lineOnTop([x - 7, y], [x + 7, y], z, P), "lo", { free: true }),
    [-6, 0, 6].map((dx) => L(k.ring(x + dx, y, 1.7, z, P, 12), tone)).join(""), L(k.lineOnTop([x - 4, y], [x + 9, y], z, P), tone, { free: true }) + L(k.ring(x - 9, y, 2.6, z, P, 14), tone) + D([[x - 9, y, z]], 0.6, tone)][i];
}
const drawing = STATES.map((_, i) => L(k.planOutline({ x: X(i) - 17, y: -41, w: 34, d: 16, r: 8 }, 3, P), "mid", i === 4 ? { dotted: true } : {}) + mark(i, -33, 3, "mid")).join("");
const seats = STATES.map((_, i) => L(k.planOutline({ x: X(i) - 17, y: 9, w: 34, d: 16, r: 8 }, 3, P), "faint")).join("");

export function layers(v) {
  const now = Math.min(6, Math.max(0, Math.ceil(v) - 1));
  const parts = STATES.map((_, i) => {
    const grown = clamp01((v - i) * 1.1);
    if (!grown) return "";
    const h = (i === 3 ? 3 : 7) * grown;
    return b.S(k.slabOf({ x: X(i) - 17, y: 9, w: 34, d: 16, r: 8 }, 3, h, P, 8, 0.6), { tone: "hi", lit: i === now }) + (grown === 1 ? mark(i, 17, 3 + h, "hi") : "");
  }).join("");
  const x = X(0) - PITCH / 2 + v * PITCH;
  const carriage =
    box(x - 13, -76, 26, 16, 3, 9, { r: 3 }) + rod(x, -68, 4, 12, 26, { crease: "none" }) +
    rod(x, -33, 1.6, 4, 8, { tone: "hi" }) + rod(x, -33, 4, 12, 12) + rod(x, -33, 6.5, 24, 14) +
    rod(x, 17, 3, 12, 6, { tone: "hi" }) + rod(x, 17, 6, 18, 6) + box(x - 8, 9, 16, 16, 24, 14) +
    box(x - 13, 38, 26, 16, 3, 9, { r: 3 }) + rod(x, 46, 4, 12, 26, { crease: "none" }) +
    box(x - 9, -78, 18, 134, 38, 7, { r: 3, bevel: 0.8 }) + knob(x, -33, 6, 45, 7, v * 2) + rod(x, 17, 6, 45, 4) +
    [[x - 5, -72], [x + 5, -72], [x - 5, 50], [x + 5, 50]].map(([bx, by]) => D([[bx, by, 45]], 0.5)).join("");
  return [bed, drawing, seats, parts, carriage];
}
