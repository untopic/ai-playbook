// Home page. The playbook as a network: ten nodes, one for each chapter, linked to the chapters they lean on.
import { bench, smooth } from "./kit/bench.mjs";
import { CHAPTERS } from "./index-box.mjs";

export const meta = {
  title: "The playbook",
  label: "A network diagram with ten nodes, one for each chapter, linked to the chapters they connect to. The chosen node rises and its links are lit.",
  control: "Chapter",
  keys: [],
  min: 1, max: 10, start: 3, tour: [3, 4, 5, 6, 7, 8, 9, 10, 1, 2], pace: 2,
  say: (v) => { const n = Math.round(v); return `${n}. ${CHAPTERS[n - 1]}`; },
};

const b = bench({ x: -180, y: -100, w: 360, d: 200 }, [[0, -70, 20], [0, 80, 20]], { ruler: false });
const { box, bar, D, k, P } = b;
// Hand-placed so no link runs under another node
const AT = [[-130, -55], [-140, 40], [-65, -5], [-10, -65], [10, 20], [75, -40], [135, 20], [-70, 70], [70, 65], [140, -65]];
// Chapter numbers, from 1
const LINKS = [[1, 2], [1, 3], [1, 4], [2, 3], [2, 8], [3, 5], [3, 4], [4, 6], [4, 10], [5, 6], [5, 8], [5, 9], [6, 7], [6, 10], [7, 9], [7, 10]];
const ORDER = AT.map((_, i) => i).sort((a, c) => k.depthOf([...AT[a], 0], P) - k.depthOf([...AT[c], 0], P));

const bed = b.base + box(-166, -86, 332, 172, 0, 1, { r: 3, bevel: 0, tone: "lo", crease: "none" });

// Raised bars read as links at this size; a hairline disappears
const links = (v) => {
  const n = Math.round(v);
  return LINKS.map(([a, c]) => { const lit = a === n || c === n; return bar(AT[a - 1], AT[c - 1], 3.5, 1, 2, { tone: lit ? "hi" : "mid", lit, crease: "none" }); }).join("") +
    D(AT.map(([x, y]) => [x, y, 3]), 0.5);
};

function node(i, up) {
  const [x, y] = AT[i];
  const z = 1 + up * 12;
  const top = z + 6;
  return box(x - 19, y - 13, 38, 26, z, 6, { r: 2.5, bevel: 0.6, tone: "hi", lit: up > 0.5 }) +
    [[-12, -4, 16], [-12, 1, 22], [-12, 6, 10]].map(([dx, dy, w]) => b.L(k.lineOnTop([x + dx, y + dy], [x + dx + w, y + dy], top, P), "mid", { free: true })).join("") +
    D([[x + 13, y - 6, top]], 0.7, up > 0.5 ? "hi" : "lo");
}

export function layers(v) {
  return [bed, links(v), ...ORDER.map((i) => node(i, smooth(1 - Math.abs(v - i - 1))))];
}
