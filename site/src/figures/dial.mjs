// Chapter 9. Reads the real WCAG contrast of a grey on white. The scale is logarithmic, from 1:1 to 21:1.
import { bench } from "./kit/bench.mjs";

const light = (grey) => { const c = grey / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
const ratio = (grey) => 1.05 / (light(grey) + 0.05);
const hex = (grey) => `#${Math.round(grey).toString(16).padStart(2, "0").repeat(3)}`;
export const meta = {
  title: "The contrast gauge",
  label: "A dial gauge measures the contrast of grey text on a white card. A raised stop on the dial marks 4.5 to 1, the minimum for normal text.",
  control: "Lightness of the grey text",
  caption: "The text on the card is drawn in the grey being measured. The stop marks 4.5 to 1, the AA minimum for normal text.",
  keys: [{ mark: "lit", label: "The reading" }, { mark: "raised", label: "The 4.5 to 1 stop" }],
  min: 40, max: 200, start: 107, tour: [107, 118, 119, 160, 70], pace: 2.8,
  // Cut, not rounded: 4.499 must not read as a pass
  say: (v) => { const r = Math.floor(ratio(Math.round(v)) * 100) / 100; return `${hex(v)} on white, ${r.toFixed(2)} to 1, ${ratio(Math.round(v)) >= 4.5 ? "passes" : "fails"} AA`; },
};

const b = bench({ x: -176, y: -88, w: 352, d: 176 }, [[-90, -10, 46], [60, -60, 44]]);
const { box, rod, knob, bar, label, L, D, k, P } = b;
const C = [-84, -10];
const SWEEP = Math.PI * 1.5;
// Angle on the dial, with the gap towards the reader
const turn = (r) => -Math.PI * 0.75 - Math.PI / 4 + (Math.log(r) / Math.log(21)) * SWEEP;
const spot = (angle, radius) => [C[0] + Math.sin(angle) * radius, C[1] - Math.cos(angle) * radius];
const tick = (r, long, tone) => L(k.lineOnTop(spot(turn(r), 54), spot(turn(r), 54 - long), 20, P), tone, { free: true });
const values = [1, 1.5, 2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10, 12, 14, 16, 18, 21];

const bed = b.base + label(-162, 60, 30, 10) + box(C[0] - 68, C[1] - 68, 136, 136, 0, 5, { r: 10, bevel: 0.8 }) +
  k.corners({ x: C[0] - 68, y: C[1] - 68, w: 136, d: 136 }, 9).map(([x, y]) => b.bolt(x, y, 5)).join("") +
  rod(...C, 64, 5, 15) + rod(...C, 59, 20, 0.4, { tone: "lo" }) + L(k.ring(...C, 54, 20, P, 72), "lo") +
  values.map((r) => tick(r, [1, 3, 4.5, 7, 21].includes(r) ? 11 : 6, r === 4.5 ? "hi" : [1, 3, 7, 21].includes(r) ? "mid" : "lo")).join("") +
  L(k.ring(...C, 30, 20, P, 48), "faint") + rod(...spot(turn(4.5), 59), 3.4, 20, 7, { tone: "hi" }) +
  // The arm that carries the reading from the card to the dial
  box(-18, -14, 54, 8, 2, 5) + box(-6, -18, 8, 16, 0, 9) +
  box(30, -70, 130, 112, 0, 4, { r: 6, bevel: 0.8 }) + [[36, -64], [154, -64], [36, 36], [154, 36]].map(([x, y]) => b.bolt(x, y, 4)).join("") +
  box(42, -58, 106, 88, 4, 3, { tone: "hi", r: 4 }) +
  // White in both themes, because the reading is for grey on white
  `<path fill="#fff" d="${k.planOutline({ x: 43, y: -57, w: 104, d: 86, r: 3 }, 7, P)}"/>` + rod(60, 60, 12, 0, 4) + rod(136, 60, 4, 0, 6) + rod(148, 60, 4, 0, 6);
const copy = [[-46, 52], [-30, 84], [-20, 76], [-10, 86], [0, 70], [10, 82], [20, 40]];

export function layers(v) {
  const grey = hex(v);
  const ink = copy.map(([y, w], i) => `<path data-free="" fill="none" stroke="${grey}" stroke-linecap="round" stroke-width="${i ? 2.2 : 4.4}" d="${k.lineOnTop([52, y], [52 + w, y], 7, P)}"/>`).join("");
  const angle = turn(ratio(v));
  const needle = bar(spot(angle + Math.PI, 14), spot(angle, 47), 3, 23, 1.6, { lit: true }) + rod(...C, 7, 20, 6) + rod(...C, 3, 26, 2.4) + D([[...C, 28.4]], 0.7, "hi");
  return [bed, ink, needle, knob(60, 60, 9, 4, 9, (v / 160) * Math.PI)];
}
