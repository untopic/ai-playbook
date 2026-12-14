// Chapter 12. One set of tools slides from project to project. The panel behind it and the work in each tray stay put.
import { bench, smooth } from "./kit/bench.mjs";

const OWN = ["brief", "design system", "decisions"];
export const meta = {
  title: "The project bench",
  label: "A bench with three trays, one for each project, and a fixed panel along the back. A caddy of tools slides on a rail and stops behind one tray at a time.",
  control: "Project in hand",
  caption: "The panel at the back is your general setup. The tools travel. What is in a tray stays in that project.",
  keys: [{ mark: "lit", label: "Reusable, moves with you" }, { mark: "raised", label: "Specific, stays in its tray" }],
  min: 1, max: 3, start: 2, tour: [2, 3, 1], pace: 2.8,
  say: (v) => { const n = Math.round(v); return `Project ${n}: same tools, its own ${OWN[n - 1]}`; },
};

const b = bench({ x: -184, y: -100, w: 368, d: 196 }, [[-170, -88, 66], [170, -88, 66]]);
const { box, rod, rails, label, bolt, windowOn, rulesOn, L, D, k, P } = b;
const X = [-112, 0, 112];

const panel = box(-168, -90, 336, 7, 0, 52, { r: 2, bevel: 0.8 }) +
  X.map((x) => windowOn(x - 46, -83, 10, 92, 34, "mid") + rulesOn(x - 38, -83, 36, [64, 48, 70, 40], 6, "mid") + D([[x - 50, -83, 47], [x + 50, -83, 47]], 0.6)).join("") +
  box(-174, -94, 6, 16, 0, 56) + box(168, -94, 6, 16, 0, 56);
const bed = b.base + panel + rails(-164, 328, [-56, -34]) + box(-168, -62, 4, 34, 0, 9) + box(164, -62, 4, 34, 0, 9);

// Each project holds something different, and more of it while it is in hand
const work = [
  (x, h) => [[-30, 16, 32, 42, 24], [8, 16, 24, 18, 12], [8, 40, 24, 18, 17]].map(([dx, y, w, d, z]) =>
    box(x + dx, y, w, d, 3, z * h, { tone: "hi" }) + [5, 9].map((dy, i) => L(k.lineOnTop([x + dx + 4, y + dy], [x + dx + w - [4, 10][i], y + dy], 3 + z * h, P), "mid", { free: true })).join("")).join(""),
  (x, h) => [[-22, 26, 9, 12], [2, 26, 9, 18], [26, 26, 9, 24], [-22, 50, 9, 18], [2, 50, 9, 10], [26, 50, 9, 15]].map(([dx, y, r, z], i) =>
    i % 2 ? box(x + dx - r, y - r, r * 2, r * 2, 3, z * h, { tone: "hi", r: 4 }) : rod(x + dx, y, r, 3, z * h, { tone: "hi" })).join(""),
  (x, h) => [18, 29, 40, 51].map((y, i) =>
    box(x - 30, y, 60, 3, 3, (30 - i * 4) * h, { tone: "hi", r: 1 }) + rulesOn(x - 24, y + 3, 3 + (30 - i * 4) * h - 4, i === 3 ? [38, 24] : [38], 4, "mid")).join(""),
];
const tray = (i, h) => {
  const x = X[i];
  return box(x - 46, 6, 92, 66, 0, 3, { r: 3 }) + box(x - 46, 6, 92, 4, 3, 11) + box(x - 46, 10, 4, 58, 3, 11) + work[i](x, h) +
    box(x + 42, 10, 4, 58, 3, 11) + box(x - 46, 68, 92, 4, 3, 11) + windowOn(x - 16, 72, 4, 32, 7, "mid") + rulesOn(x - 12, 72, 8.6, [[20, 12], [14, 22], [24, 16]][i], 2.4, "mid") +
    D([[x - 40, 72, 8], [x + 40, 72, 8]], 0.6);
};

function caddy(x) {
  const tools = [[-20, 22], [-10, 30], [10, 26], [20, 18]];
  return box(x - 34, -60, 68, 30, 3, 5, { r: 2 }) + [[-29, -56], [29, -56], [-29, -34], [29, -34]].map(([dx, y]) => bolt(x + dx, y, 8)).join("") +
    tools.map(([dx, h], i) => (i % 2 ? box(x + dx - 3, -48, 6, 6, 8, h, { tone: "hi", r: 1 }) : rod(x + dx, -45, 3.4, 8, h, { tone: "hi" }))).join("") +
    rod(x, -45, 2, 8, 36, { crease: "none" }) + box(x - 13, -48, 26, 6, 44, 5, { tone: "hi", r: 2 }) +
    box(x - 27, -38, 54, 5, 8, 15, { lit: true, r: 1.5 }) + rulesOn(x - 20, -33, 18, [34, 24], 5, "mid");
}

export function layers(v) {
  return [bed, caddy(X[1] + (v - 2) * 112), ...X.map((_, i) => tray(i, 0.45 + 0.55 * smooth(1 - Math.abs(v - i - 1))))];
}
