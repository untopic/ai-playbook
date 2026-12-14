// Chapter 11. One drawer for each step of the work, holding as many tokens as there are recommended skills.
import { bench, smooth } from "./kit/bench.mjs";

const DRAWERS = [["Discover", 4], ["Define", 4], ["Structure", 2], ["Explore", 2], ["Design", 4], ["Build", 4], ["Motion", 3], ["Check", 3], ["Fix", 1], ["Write", 2], ["Hand over", 1]];
export const meta = {
  title: "The skills cabinet",
  label: "A cabinet with eleven drawers, one for each step of the work. The open drawer shows one token for each recommended skill in that step. There are thirty in all.",
  control: "Open drawer",
  caption: "Eleven steps and thirty skills. Open the drawer you need and leave the others closed.",
  keys: [{ mark: "lit", label: "Skills for this step" }, { mark: "raised", label: "The other steps" }],
  min: 1, max: 11, start: 5, tour: [5, 6, 7, 8, 9, 10, 11, 1, 2, 3, 4], pace: 2,
  say: (v) => { const [name, count] = DRAWERS[Math.round(v) - 1]; return `${name}: ${count} ${count === 1 ? "skill" : "skills"}`; },
};

const b = bench({ x: -136, y: -78, w: 272, d: 170 }, [[-120, -60, 132], [120, -60, 132]]);
const { box, rod, label, windowOn, rulesOn, L, D, k, P } = b;
const FACE = 4; // the front of the cabinet
const BODY = { x: -120, y: -62, w: 240, d: FACE + 62 };
// Three wide drawers on top, then two rows of four
const CELLS = DRAWERS.map((_, i) => (i < 3 ? { x: -114 + i * 76.6, w: 74.6, z: 82 } : { x: -114 + ((i - 3) % 4) * 57.5, w: 55.5, z: i < 7 ? 47 : 12 }));
const H = 32;

const front = ({ x, w, z }, y, i) =>
  box(x, y, w, 3, z, H, { r: 0.8, tone: "hi" }) + windowOn(x + w / 2 - 14, y + 3, z + 18, 28, 9, "mid") + rulesOn(x + w / 2 - 10, y + 3, z + 23.8, [12 + ((i * 5) % 8), 10], 2.8, "mid") +
  box(x + w / 2 - 8, y + 3, 16, 3, z + 8, 3) + D([[x + 4, y + 3, z + 4], [x + w - 4, y + 3, z + 4], [x + 4, y + 3, z + H - 4], [x + w - 4, y + 3, z + H - 4]], 0.45);

const bed = b.base + label(-118, 60) + [[-112, -54], [112, -54], [-112, -4], [112, -4]].map(([x, y]) => rod(x, y, 5, 0, 6)).join("") +
  box(BODY.x, BODY.y, BODY.w, BODY.d, 6, 112, { r: 2, bevel: 1 }) +
  box(BODY.x - 4, BODY.y - 4, BODY.w + 8, BODY.d + 8, 118, 5, { r: 4, bevel: 1 }) +
  // On top: a small tray and two pots
  box(-96, -48, 74, 34, 123, 4, { r: 4 }) + L(k.planOutline({ x: -92, y: -44, w: 66, d: 26, r: 3 }, 127, P), "lo") + rod(56, -32, 12, 123, 14) + L(k.ring(56, -32, 9, 137, P, 30), "lo") + rod(86, -26, 8, 123, 9) + L(k.ring(86, -26, 5.6, 132, P, 24), "lo");

const hole = ({ x, w, z }) => {
  const d = k.pathOf([[x, FACE, z], [x + w, FACE, z], [x + w, FACE, z + H], [x, FACE, z + H]].map(b.at), true);
  return `<path class="iso-shade" data-shade="0" d="${d}"/>` + L(d, "mid");
};
const closed = DRAWERS.map((_, i) => front(CELLS[i], FACE, i));

export function layers(v) {
  const out = DRAWERS.map((_, i) => 48 * smooth(1 - 1.6 * Math.abs(v - i - 1)));
  const shut = closed.map((svg, i) => (out[i] > 0.05 ? hole(CELLS[i]) : svg)).join("");
  const drawer = (i) => {
    const { x, w, z } = CELLS[i];
    const reach = out[i];
    if (reach <= 0.05) return "";
    const count = DRAWERS[i][1];
    const tokens = Array.from({ length: count }, (_, n) => {
      const across = count === 1 ? 0.5 : count === 3 ? [0.22, 0.5, 0.78][n] : n % 2 ? 0.72 : 0.28;
      const y = FACE + reach - (count === 4 ? (n < 2 ? 32 : 13) : 22);
      return y - 6 > FACE ? rod(x + w * across, y, 6, z + 4, 19, { lit: true }) + D([[x + w * across, y, z + 23]], 0.7, "hi") : "";
    }).join("");
    return box(x + 2, FACE, w - 4, reach, z + 1, 3, { r: 0 }) + box(x + 2, FACE, 2, reach, z + 4, 18, { r: 0 }) + tokens + box(x + w - 4, FACE, 2, reach, z + 4, 18, { r: 0 }) + front(CELLS[i], FACE + reach, i);
  };
  // Lower rows first, so an open drawer above covers them
  const order = DRAWERS.map((_, i) => i).sort((p, q) => CELLS[p].z - CELLS[q].z || CELLS[p].x - CELLS[q].x);
  return [bed, shut, order.map(drawer).join("")];
}
