// Chapter 5. One knob sets one token, rounded.md. Every part made from it changes together. One unit is one pixel.
import { bench } from "./kit/bench.mjs";

export const meta = {
  title: "The master pattern",
  label: "A control knob sets the corner radius of a master pattern. Shafts carry the setting to a button, a text field and a card, and their corners change by the same amount.",
  control: "Value of rounded.md in pixels",
  caption: "Change the value once and every part that uses the token follows. A part with a typed-in value would stay behind.",
  keys: [{ mark: "lit", label: "The token in DESIGN.md" }, { mark: "raised", label: "Parts that use it" }],
  min: 0, max: 16, start: 8, tour: [8, 16, 4, 0, 12],
  say: (v) => `rounded.md: ${Math.round(v)}px`,
};

const b = bench({ x: -176, y: -92, w: 352, d: 184 }, [[-120, 0, 36]]);
const { box, rod, knob, label, L, D, k, P } = b;
const PARTS = [
  { x: -50, y: -66, w: 86, d: 32, rules: [[18, 16, 50]] },
  { x: -50, y: 4, w: 100, d: 36, rules: [[10, 18, 44]] },
  { x: 72, y: -62, w: 88, d: 108, rules: [[10, 62, 46], [10, 72, 66], [10, 80, 58], [10, 88, 30]] },
];

const pedestal = ({ x, y, w, d }) => box(x + 12, y + 8, w - 24, d - 16, 3, 5, { tone: "lo" });
const bed = b.base + label(-158, 56) +
  // Line shafts from the gearbox to each part
  box(-100, -52, 60, 4, 1, 3) + box(-100, 20, 60, 4, 1, 3) + box(-100, -12, 184, 4, 1, 3) +
  [-84, -62].flatMap((x) => [-50, -10, 22].map((y) => box(x - 3, y - 5, 6, 10, 0, 6))).join("") + box(56, -15, 6, 10, 0, 6) +
  box(-156, -62, 58, 98, 0, 12, { r: 6, bevel: 1 }) + [[-150, -56], [-104, -56], [-150, 30], [-104, 30]].map(([x, y]) => b.bolt(x, y, 12)).join("");
const scale = (() => {
  const ticks = k.radialTicks(-127, 4, 22, 16, 4, 12, [3, 5], P, -Math.PI * 0.75, Math.PI * 1.5);
  return L(ticks.minor, "lo", { free: true }) + L(ticks.major, "mid", { free: true }) + rod(-127, 4, 15, 12, 2);
})();

export function layers(v) {
  const angle = -Math.PI * 0.75 + (v / 16) * Math.PI * 1.5 - Math.PI / 2;
  const master = { x: -145, y: -56, w: 36, d: 34, r: v };
  const token = b.S(k.slabOf(master, 12, 5, P, 8, 0.6), { lit: true }) + L(k.planOutline(k.insetPlan(master, 5), 17, P), "mid");
  const part = ({ x, y, w, d, rules }) => {
    const plan = { x, y, w, d, r: v };
    return pedestal({ x, y, w, d }) + b.S(k.slabOf(plan, 8, 5, P, 8, 0.6), { tone: "hi" }) + L(k.planOutline(k.insetPlan(plan, 3.5), 13, P), "faint") +
      rules.map(([dx, dy, rw]) => L(k.lineOnTop([x + dx, y + dy], [x + dx + rw, y + dy], 13, P), "mid", { free: true })).join("") +
      (d > 60 ? L(k.planOutline({ x: x + 9, y: y + 9, w: w - 18, d: 42, r: Math.max(0, v - 4) }, 13, P), "mid") + rod(x + w / 2, y + 30, 9, 13, 2) : "");
  };
  return [bed, token, scale, knob(-127, 4, 11, 14, 12, angle) + D([[-127, 4, 26]], 0.7, "hi"), part(PARTS[0]), part(PARTS[1]), part(PARTS[2])];
}
