// Chapter 10. A change passes three gates in a fixed order. Each gate opens only when its check is done.
import { bench, smooth } from "./kit/bench.mjs";

export const meta = {
  title: "The three gates",
  label: "A carriage holding one change moves along a rail through three gates: automatic checks, review, and merge. Each gate lifts only after the one before it.",
  control: "Gates passed",
  caption: "The gates always open in this order. Machines can open the first. A person opens the last.",
  keys: [{ mark: "lit", label: "Your change" }, { mark: "raised", label: "Checks, review, merge" }],
  min: 0, max: 3, start: 1, tour: [1, 2, 3, 0], pace: 2.6,
  say: (v) => ["Waiting for the checks", "Checks passed, waiting for review", "Reviewed, waiting for you to merge", "Merged by a person"][Math.round(v)],
};

const b = bench({ x: -196, y: -64, w: 392, d: 128 }, [[-70, -40, 92], [90, 40, 92]]);
const { box, rod, knob, post, rails, label, windowOn, L, D, k, P } = b;
const GATE = [-74, 10, 94];
const STOP = [-132, -32, 52, 152];
const bed = b.base + label(-178, 30) + rails(-182, 364, [-12, 12]) + box(-186, -18, 5, 36, 0, 9) + box(181, -18, 5, 36, 0, 9) +
  STOP.map((x) => box(x - 3, -22, 6, 44, 0, 1.2, { tone: "lo" })).join("");
const rearPosts = GATE.map((x) => box(x - 11, -46, 22, 18, 0, 5) + post(x, -37, 62, 5));
const frontPosts = GATE.map((x, i) => box(x - 11, 28, 22, 18, 0, 5) + post(x, 37, 62, 5) + box(x - 8, -44, 16, 88, 67, 9, { r: 3, bevel: 0.8 }) +
  // One, two or three studs tell the gates apart
  Array.from({ length: i + 1 }, (_, n) => rod(x, -8 * i + n * 16, 4, 76, 3)).join("") + D([[x, -38, 76], [x, 38, 76]], 0.6));

export function layers(v) {
  const step = Math.min(2, Math.floor(v + 1e-6));
  const part = v - step;
  const open = (i) => smooth((v - i) / 0.4);
  const x = STOP[step] + (STOP[step + 1] - STOP[step]) * smooth((part - 0.35) / 0.65);
  const barrier = (i) => {
    const z = 13 + open(i) * 34;
    const gx = GATE[i];
    return box(gx - 2.5, -32, 5, 64, z, 12, { tone: "mid" }) + [-20, -4, 12].map((y) => L(k.pathOf([[gx + 2.5, y, z + 2], [gx + 2.5, y + 8, z + 2], [gx + 2.5, y + 8, z + 10], [gx + 2.5, y, z + 10]].map(b.at), true), "lo")).join("");
  };
  const carriage =
    box(x - 24, -17, 48, 34, 3, 6, { r: 4, bevel: 0.6 }) + windowOn(x - 18, 17, 4.6, 36, 2.8) +
    box(x - 17, -11, 34, 22, 9, 8, { lit: true, r: 2 }) + [-6, -1, 4].map((y, i) => L(k.lineOnTop([x - 12, y], [x - 12 + [20, 14, 23][i], y], 17, P), "mid", { free: true })).join("") + rod(x + 20, 12, 2.4, 9, 4) + rod(x - 20, 12, 2.4, 9, 4);
  return [bed + rearPosts.join(""), carriage, ...GATE.map((_, i) => barrier(i) + frontPosts[i]), knob(176, 44, 8, 0, 9, v)];
}
