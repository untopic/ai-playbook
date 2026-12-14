// What every machine shares: the camera, a heavy base on feet, and the small parts it is built from.
import * as k from "./iso-kit.mjs";

export const WIDTH = 640;
export const HEIGHT = 400;
const PLATE_H = 12;
const FOOT_H = 5;

// plate: {x, y, w, d} on the floor, top face at z = 0. reach: other points the camera must include.
export function bench(plate, reach = [], { azimuth = 45, elevation = 30, pad = 26, ruler = true } = {}) {
  const PLATE = { r: 8, ...plate };
  const P = k.fitProjection([...k.boxCorners(PLATE, -PLATE_H - FOOT_H, 0), ...reach], WIDTH, HEIGHT, { pad, azimuth, elevation });
  const at = (point) => k.iso(point, P);
  const S = (paths, style) => k.solidSvg(paths, { tone: "mid", ...style });
  const L = (d, tone = "lo", more) => k.lineSvg(d, { tone, ...more });
  const D = (points, size = 0.45, tone = "mid") => k.dotsSvg(points.map(at), { size, tone });
  const move = (offset, svg) => `<g transform="${k.translateAlong(P, offset)}">${svg}</g>`;
  // Far to near. Items are [x, y, svg].
  const sorted = (items) => [...items].sort((a, b) => k.depthOf([a[0], a[1], 0], P) - k.depthOf([b[0], b[1], 0], P)).map((item) => item[2]).join("");

  const box = (x, y, w, d, z, h, style = {}) => {
    const { r = 1.5, bevel = 0.5, ...look } = style;
    return S(k.slabOf({ x, y, w, d, r }, z, h, P, 4, bevel), look);
  };
  const rod = (x, y, r, z, h, style = {}) => S(k.cylinder(x, y, r, z, h, P, r > 12 ? 64 : 28, r > 5 ? 0.5 : 0), style);
  const knob = (x, y, r, z, h, turn = 0) =>
    rod(x, y, r, z, h) +
    L(k.knurl(x, y, r, z, z + h, Math.round(r * 6), P)) +
    L(k.lineOnTop([x, y], [x + Math.cos(turn) * r, y + Math.sin(turn) * r], z + h, P), "hi") +
    D([[x, y, z + h]], 0.6, "hi");
  const bolt = (x, y, z) => L(k.ring(x, y, 1.9, z, P, 14)) + D([[x, y, z]]);
  const post = (x, y, h, z = 0) => rod(x, y, 5, z, 3) + rod(x, y, 3, z + 3, h - 3, { crease: "none" });
  const rails = (x, w, ys, z = 0) =>
    sorted(ys.map((y) => [x + w / 2, y, box(x, y - 2.5, w, 5, z, 3, { r: 1 }) + D([[x + 6, y, z + 3], [x + w - 6, y, z + 3]], 0.4)]));
  // A bar lying at any angle, from one point to another
  const bar = ([x0, y0], [x1, y1], width, z, h, style = {}) => {
    const length = Math.hypot(x1 - x0, y1 - y0);
    const [nx, ny] = [((y1 - y0) / length) * (width / 2), (-(x1 - x0) / length) * (width / 2)];
    return S(k.extrude([[x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny]], z, h, P, { convex: true }), style);
  };
  // Marks on an upright face that looks towards +y: a window, and the rule lines that stand for text
  const windowOn = (x, y, z, w, h, tone = "lo") => L(k.pathOf([[x, y, z], [x + w, y, z], [x + w, y, z + h], [x, y, z + h]].map(at), true), tone);
  const rulesOn = (x, y, z, widths, gap = 3, tone = "lo") => widths.map((w, i) => L(k.segment([x, y, z - i * gap], [x + w, y, z - i * gap], P), tone, { free: true })).join("");
  // A printed label plate: the rule lines stand for text
  const label = (x, y, w = 34, d = 12) =>
    box(x, y, w, d, 0, 0.8, { r: 1.5, bevel: 0, tone: "lo", crease: "none" }) +
    [3.4, 6, 8.6].map((dy, i) => L(k.lineOnTop([x + 4, y + dy], [x + w - [5, 12, 8][i], y + dy], 0.8, P), "lo", { free: true })).join("") +
    D([[x + 1.8, y + 1.8, 0.8], [x + w - 1.8, y + 1.8, 0.8]], 0.35);

  const feet = sorted(k.corners(PLATE, 20).map(([x, y]) => [x, y, rod(x, y, 7, -PLATE_H - FOOT_H, 1.6, { tone: "lo" }) + rod(x, y, 5.4, -PLATE_H - FOOT_H + 1.6, FOOT_H - 1.6)]));
  let base = `<path class="iso-halo" d="${k.haloOf(PLATE, -PLATE_H - FOOT_H, PLATE_H, P)}"/>${feet}`;
  base += S(k.slabOf(PLATE, -PLATE_H, PLATE_H, P, 8, 1.6), { inner: L(k.sideSeam(PLATE, -PLATE_H + 3, P, 8), "faint") });
  base += L(k.planOutline(k.insetPlan(PLATE, 4.5), 0, P), "faint") + k.corners(PLATE, 10).map(([x, y]) => bolt(x, y, 0)).join("");
  if (ruler) {
    const strip = { x: PLATE.x + 20, y: PLATE.y + PLATE.d - 15, w: PLATE.w - 40, d: 7 };
    const ticks = k.topTicks(strip.x + 4, strip.x + strip.w - 4, 4, 5, strip.y, 0.6, [2.4, 4.2], P);
    base += box(strip.x, strip.y, strip.w, strip.d, 0, 0.6, { r: 1, bevel: 0, tone: "lo", crease: "none" }) + L(ticks.minor) + L(ticks.major, "mid");
  }
  return { k, P, PLATE, at, S, L, D, move, sorted, box, rod, knob, bolt, post, rails, label, bar, windowOn, rulesOn, base };
}

export const mix = (a, b, t) => a + (b - a) * t;
export const clamp01 = (t) => Math.min(1, Math.max(0, t));
export const smooth = (t) => { const s = clamp01(t); return s * s * (3 - 2 * s); };
