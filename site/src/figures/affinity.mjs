// Chapter 6. Twelve interview notes move from a loose tray into four themes.
import { bench, mix, smooth } from "./kit/bench.mjs";

const THEME = [0, 1, 0, 2, 0, 3, 1, 0, 2, 1, 0, 3]; // five, three, two and two notes
export const meta = {
  title: "The sorting table",
  label: "A table with twelve interview notes in a loose tray on the left. The notes are lifted one at a time into four trays, one for each theme. The largest theme holds five notes.",
  control: "Notes sorted",
  caption: "Every note keeps its source while it moves. The count shows where the evidence is, and you decide what it means.",
  keys: [{ mark: "lit", label: "The largest theme" }, { mark: "raised", label: "One note from one person" }],
  min: 0, max: 12, start: 8, tour: [8, 10, 12, 0, 3, 6], pace: 2.6,
  say: (v) => { const n = Math.round(v); return `${n} of 12 notes sorted, ${THEME.slice(0, n).filter((t) => t === 0).length} in the largest theme`; },
};

const b = bench({ x: -186, y: -92, w: 372, d: 184 }, [[-120, -60, 46]]);
const { box, rod, label, L, D, k, P, sorted } = b;
const LOOSE = [[-158, -62], [-128, -54], [-96, -66], [-150, -30], [-118, -22], [-88, -34], [-160, 4], [-130, 12], [-100, 2], [-152, 36], [-120, 42], [-92, 32]];
const TRAYS = [{ x: -44, y: -74, w: 104, d: 66 }, { x: 76, y: -74, w: 94, d: 66 }, { x: -44, y: 8, w: 104, d: 48 }, { x: 76, y: 8, w: 94, d: 48 }];
const seat = (theme, n) => { const t = TRAYS[theme]; return [t.x + 20 + (n % 3) * 30, t.y + (theme > 1 ? 24 : 19) + Math.floor(n / 3) * 28]; };
const HOME = THEME.map((theme, i) => seat(theme, THEME.slice(0, i).filter((t) => t === theme).length));

const tray = (t, lit) => box(t.x, t.y, t.w, t.d, 0, 4, { r: 6, bevel: 0.8, lit }) + L(k.planOutline(k.insetPlan({ ...t, r: 6 }, 4), 4, P), "lo") +
  box(t.x + t.w / 2 - 12, t.y + t.d - 3, 24, 4, 4, 3) + D([[t.x + 7, t.y + 7, 4], [t.x + t.w - 7, t.y + 7, 4]], 0.5);
const bed = b.base + label(-168, 64) + tray({ x: -176, y: -82, w: 112, d: 142 }) +
  LOOSE.map(([x, y]) => L(k.ring(x, y, 3, 4, P, 14), "faint") + D([[x, y, 4]], 0.4)).join("") + TRAYS.map((t, i) => tray(t, i === 0)).join("") +
  HOME.map(([x, y]) => L(k.planOutline({ x: x - 10, y: y - 10, w: 20, d: 20, r: 2 }, 4, P, 4), "lo")).join("") +
  rod(176, 74, 4, 0, 7) + rod(162, 74, 4, 0, 5);

const note = (i, x, y, z) =>
  box(x - 10, y - 10, 20, 20, z, 3.4, { tone: "hi", r: 2 }) +
  [-4, 0, 4].map((dy, n) => L(k.lineOnTop([x - 6, y + dy], [x - 6 + [12, 7, 10][(n + i) % 3], y + dy], z + 3.4, P), "mid", { free: true })).join("") +
  rod(x, y - 7.5, 1.5, z + 3.4, 1.6, { crease: "none" });

export function layers(v) {
  const notes = LOOSE.map(([x, y], i) => {
    const t = smooth(v - i);
    return { i, t, x: mix(x, HOME[i][0], t), y: mix(y, HOME[i][1], t), z: 4 + Math.sin(t * Math.PI) * 34 };
  });
  const draw = (list) => sorted(list.map(({ i, x, y, z }) => [x, y, note(i, x, y, z)]));
  return [bed, draw(notes.filter(({ t }) => t === 0)), draw(notes.filter(({ t }) => t === 1)), draw(notes.filter(({ t }) => t > 0 && t < 1))];
}
