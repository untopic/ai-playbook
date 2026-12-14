// Chapter 4. A task travels to a separate booth with its own tools. Only a report comes back.
import { bench, mix, smooth } from "./kit/bench.mjs";

export const meta = {
  title: "The agent booth",
  label: "A rail joins a desk to a separate booth. A capsule carries one task to the booth, where an agent works with its own tools, and returns with one report.",
  control: "Progress of the task",
  caption: "The agent starts with your request, not your conversation. Its reading stays in the booth, and one report comes back.",
  keys: [{ mark: "lit", label: "The task, then the report" }, { mark: "raised", label: "Tools only the agent has" }],
  min: 0, max: 4, start: 2, tour: [2, 3, 4, 0, 1], pace: 2.6,
  say: (v) => ["Your conversation and one task", "The task is on its way", "Working with its own tools", "Coming back with a report", "One report on your desk"][Math.round(v)],
};

const b = bench({ x: -190, y: -76, w: 380, d: 152 }, [[170, -60, 84], [70, 56, 84]]);
const { box, rod, post, rails, label, windowOn, rulesOn, L, D, k, P } = b;

const bed = b.base + label(-172, 40) + box(-118, -14, 6, 28, 0, 8) +
  // The desk, with the stack that stands for your conversation
  box(-178, -62, 92, 40, 0, 10, { r: 4, bevel: 0.8 }) + windowOn(-170, -22, 2, 34, 6) + windowOn(-128, -22, 2, 34, 6) +
  b.S(k.slabOf({ x: -170, y: -56, w: 34, d: 28, r: 2 }, 10, 22, P, 4), { tone: "hi", inner: Array.from({ length: 9 }, (_, i) => L(k.sideSeam({ x: -170, y: -56, w: 34, d: 28, r: 2 }, 12.2 + i * 2.2, P, 4), "faint")).join("") }) +
  [-50, -45, -40].map((y, i) => L(k.lineOnTop([-165, y], [-165 + [20, 24, 16][i], y], 32, P), "lo", { free: true })).join("") +
  rod(-106, -42, 8, 10, 2) + rod(-106, -42, 2, 12, 14, { crease: "none" }) + rod(-106, -42, 6, 26, 4) +
  // The booth floor and its two far walls
  L(k.planOutline({ x: 64, y: -62, w: 113, d: 124, r: 2 }, 0, P), "lo") +
  box(64, -62, 113, 5, 0, 67.6) + box(64, -57, 5, 36, 0, 67.6) +
  box(80, -57, 92, 3, 46, 4, { tone: "lo" }) + windowOn(80, -57, 10, 92, 26, "faint");
const rail = rails(-112, 284, [-9, 9]);
const nearWall = box(64, 21, 5, 41, 0, 67.6) + box(64, -62, 5, 124, 67.6, 6) + box(69, -62, 108, 5, 67.6, 6) + post(174, 59, 67.6) +
  box(172, -57, 5, 119, 67.6, 6) + box(69, 57, 108, 5, 67.6, 6) + [[67, -59], [67, 59], [174, -59], [174, 59]].map(([x, y]) => D([[x, y, 73.6]], 0.6)).join("");

const tools = [88, 112, 136, 160];
export function layers(v) {
  const go = v < 2 ? smooth(v / 1.8) : 1 - smooth((v - 2.2) / 1.8);
  const x = mix(-84, 140, go);
  const busy = smooth(1 - Math.abs(v - 2) / 0.35);
  const back = v > 2;
  // Tools hang on the rack and drop to the bench while the agent works
  const rack = tools.map((tx, i) => {
    const z = 22 - busy * 8 * (i % 2 ? 1 : 0.6);
    return L(k.segment([tx, -52, 46], [tx, -52, z + 16], P), "mid") + (i % 2 ? rod(tx, -50, 5, z, 16, { tone: "hi" }) : box(tx - 6, -54, 12, 7, z, 16, { tone: "hi" })) + D([[tx, -52, 46], [tx, -50, z + 16]], 0.6);
  }).join("");
  const pages = Math.round(busy * 6);
  const reading = pages ? box(80, 24, 28, 24, 0, pages * 2, { tone: "mid" }) : "";
  const capsule =
    box(x - 20, -15, 40, 30, 3, 5, { r: 4, bevel: 0.6 }) + box(x - 20, -15, 40, 4, 8, 7) + box(x - 20, -11, 4, 22, 8, 7) +
    box(x - 13, -9, 26, 18, 8, back ? 5 : 2.4, { lit: true, r: 1.5 }) +
    [-5, -1, 3].map((y, i) => L(k.lineOnTop([x - 9, y], [x - 9 + [14, 18, 10][i], y], back ? 13 : 10.4, P), "mid", { free: true })).join("") +
    box(x + 16, -11, 4, 22, 8, 7) + box(x - 20, 11, 40, 4, 8, 7) + rulesOn(x - 14, 15, 12.6, [16, 10], 3);
  return [bed, rack, rail, capsule, reading, nearWall];
}
