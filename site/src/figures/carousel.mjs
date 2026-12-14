// Chapter 7. Ten versions on a turntable. Each one is viewed at the same spot; three are raised to keep.
import { bench, clamp01, smooth } from "./kit/bench.mjs";

const KEPT = [2, 5, 8];
export const meta = {
  title: "The variant turntable",
  label: "A turntable holds ten different layouts. Each one turns to the same viewing frame in front. Three are raised to show they were kept.",
  control: "Version in the viewing frame",
  caption: "Look at every version in the same frame, with the same content. Keep two or three, and write down why the others went.",
  keys: [{ mark: "lit", label: "In the frame now" }, { mark: "raised", label: "Raised versions are kept" }],
  min: 1, max: 10, start: 4, tour: [4, 5, 6, 7, 8, 9, 10, 1, 2, 3], pace: 1.9,
  say: (v) => { const n = Math.round(v); return `Version ${n} of 10, ${KEPT.filter((i) => i < n - 1).length} kept so far`; },
};

const b = bench({ x: -116, y: -116, w: 232, d: 232 }, [[0, 0, 70]], { ruler: false });
const { rod, knob, post, bar, box, label, L, D, k, P, sorted } = b;
const R = 74;
const bed = b.base + label(-104, 92) + rod(0, 0, 104, 0, 3, { tone: "lo" });
const discTicks = k.radialTicks(0, 0, 98, 60, 6, 13, [3, 6], P);
const disc = rod(0, 0, 100, 3, 10, { tone: "mid" }) + L(discTicks.minor, "lo", { free: true }) + L(discTicks.major, "mid", { free: true }) + L(k.ring(0, 0, 48, 13, P, 60), "faint");
const hub = rod(0, 0, 26, 13, 5) + rod(0, 0, 18, 18, 4) + knob(0, 0, 12, 22, 16, 0.5) + rod(0, 0, 4, 38, 5);

// Each version is a small page: a plate turned with the table, with its own arrangement of blocks
const LAYOUT = [[[0, 0, 26, 8], [0, 12, 26, 14]], [[0, 0, 8, 26], [12, 0, 14, 26]], [[0, 0, 26, 16], [0, 20, 12, 6], [14, 20, 12, 6]], [[0, 0, 12, 12], [14, 0, 12, 12], [0, 14, 12, 12], [14, 14, 12, 12]], [[4, 2, 18, 22]],
  [[0, 0, 26, 6], [0, 9, 16, 17], [19, 9, 7, 17]], [[0, 0, 26, 5], [0, 8, 26, 5], [0, 16, 26, 5]], [[0, 0, 16, 26], [19, 0, 7, 12], [19, 14, 7, 12]], [[6, 0, 14, 14], [0, 18, 26, 8]], [[0, 0, 7, 26], [10, 0, 7, 26], [20, 0, 6, 26]]];
function version(i, angle, lift, lit) {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  const spot = (u, w) => [R * c + u * -s + w * c, R * s + u * c + w * s];
  const block = (u, w, uw, ww, z, h, style) => {
    const ring = [spot(u, w), spot(u, w + ww), spot(u + uw, w + ww), spot(u + uw, w)].reverse();
    return b.S(k.extrude(ring, z, h, P, { convex: true }), style);
  };
  const z = 13 + lift;
  return (lift > 0.2 ? rod(R * c, R * s, 5, 13, lift, { crease: "none" }) : "") + block(-17, -17, 34, 34, z, 3, { tone: "hi", lit }) +
    LAYOUT[i].map(([u, w, uw, ww]) => ({ at: spot(u + uw / 2 - 13, w + ww / 2 - 13), svg: block(u - 13, w - 13, uw, ww, z + 3, 2, { tone: "mid" }) }))
      .sort((p, q) => p.at[0] + p.at[1] - q.at[0] - q.at[1]).map(({ svg }) => svg).join("");
}

const FRONT = Math.PI / 4;
// The viewing frame: two posts outside the disc and a bar over the version in front
const side = (sign) => [Math.cos(FRONT + sign * 0.5) * 112, Math.sin(FRONT + sign * 0.5) * 112];
const frame = post(...side(1), 50) + post(...side(-1), 50) + bar(side(1), side(-1), 5, 50, 4) + rod(...side(1), 6, 54, 3) + rod(...side(-1), 6, 54, 3) + D([[(side(1)[0] + side(-1)[0]) / 2, (side(1)[1] + side(-1)[1]) / 2, 54]], 0.8, "hi");

export function layers(v) {
  const now = Math.round(v) - 1;
  const items = LAYOUT.map((_, i) => {
    const angle = FRONT + (v - 1 - i) * (Math.PI / 5);
    const lift = KEPT.includes(i) ? 12 * smooth(clamp01((v - 1 - i) * 2)) : 0;
    return [Math.cos(angle) * R, Math.sin(angle) * R, version(i, angle, lift, i === now)];
  });
  const far = sorted(items.filter(([x, y]) => x + y < 0));
  const near = sorted(items.filter(([x, y]) => x + y >= 0));
  return [bed, disc, far, hub, near, frame];
}
