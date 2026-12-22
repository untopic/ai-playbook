// Home page. A thinking orb: a wire sphere that turns over a round pedestal, with a bead on a tilted orbit.
// layers(t) takes t in turns, 0 to 1; the drawing at 1 matches the one at 0, so it loops without a seam.
import * as k from "./kit/iso-kit.mjs";

export const SIZE = 320;
const R = 34; // sphere radius
const ZC = 74; // sphere centre height
const ORBIT = 50;
const TILT = 0.45;
const C = [0, 0, ZC];

const P = k.fitProjection(
  [...k.boxCorners({ x: -44, y: -44, w: 88, d: 88 }, 0, 0), [0, 0, ZC + ORBIT], [0, 0, ZC - ORBIT], [ORBIT, 0, ZC], [-ORBIT, 0, ZC], [0, ORBIT, ZC], [0, -ORBIT, ZC]],
  SIZE, SIZE, { pad: 10 },
);
const { sinA, cosA, sinE, cosE, k: scale } = k.cameraOf(P);
const VIEW = [cosA * cosE, sinA * cosE, sinE]; // points towards the viewer
const facing = ([x, y, z]) => (x - C[0]) * VIEW[0] + (y - C[1]) * VIEW[1] + (z - C[2]) * VIEW[2] > 0;
const S = (paths, style) => k.solidSvg(paths, { tone: "mid", ...style });
const L = (d, tone = "lo", more) => k.lineSvg(d, { tone, free: true, ...more });

// Split a closed loop of 3D points into the runs that face the viewer and the runs that face away
function split(points) {
  const front = [], back = [];
  let run = [], side = facing(points[0]);
  for (const point of [...points, points[0]]) {
    const now = facing(point);
    if (now !== side) { run.push(point); (side ? front : back).push(run); run = [point]; side = now; }
    else run.push(point);
  }
  (side ? front : back).push(run);
  const d = (runs) => runs.filter((r) => r.length > 1).map((r) => k.pathOf(r.map((p) => k.iso(p, P)))).join("");
  return { front: d(front), back: d(back) };
}
const loop = (f, steps = 72) => Array.from({ length: steps }, (_, i) => f((i / steps) * Math.PI * 2));

// The pedestal never moves
const pedestal =
  S(k.cylinder(0, 0, 42, 0, 7, P, 64, 0.6), { halo: true }) +
  L(k.ring(0, 0, 36, 7, P, 64), "faint") +
  S(k.cylinder(0, 0, 22, 7, 9, P, 48, 0.5)) +
  L(k.knurl(0, 0, 22, 7.5, 15.5, 60, P)) +
  S(k.cylinder(0, 0, 12, 16, 6, P, 40, 0.4), { tone: "hi" }) +
  k.dotsSvg([k.iso([0, 0, 22], P)], { size: 0.8, tone: "hi" });

// The sphere's outline in a parallel projection is a circle
const [cx, cy] = k.iso(C, P);
const radius = R * scale;
const shell =
  `<clipPath id="orb-clip"><circle cx="${cx}" cy="${cy}" r="${radius}"/></clipPath>` +
  `<circle class="iso-top" cx="${cx}" cy="${cy}" r="${radius}"/>` +
  `<g clip-path="url(#orb-clip)"><circle class="iso-shade" data-shade="2" cx="${cx + radius * 0.35}" cy="${cy + radius * 0.4}" r="${radius * 1.05}"/>` +
  `<circle class="iso-top" cx="${cx - radius * 0.12}" cy="${cy - radius * 0.14}" r="${radius * 0.9}"/></g>`;
const rim = `<circle class="iso-line" data-tone="hi" cx="${cx}" cy="${cy}" r="${radius}"/>`;
const latitudes = [-60, -30, 0, 30, 60].map((deg) => {
  const phi = (deg * Math.PI) / 180;
  return split(loop((a) => [Math.cos(a) * R * Math.cos(phi), Math.sin(a) * R * Math.cos(phi), ZC + R * Math.sin(phi)]));
});
const orbit = (u) => [Math.cos(u) * ORBIT, Math.sin(u) * ORBIT * Math.cos(TILT), ZC + Math.sin(u) * ORBIT * Math.sin(TILT)];
const orbitPath = split(loop(orbit, 96));

export function layers(t) {
  const turn = t * (Math.PI / 3); // three great circles repeat every 60 degrees
  const meridians = [0, 1, 2].map((j) => {
    const a = turn + (j * Math.PI) / 3;
    return split(loop((th) => [Math.cos(th) * Math.cos(a) * R, Math.cos(th) * Math.sin(a) * R, ZC + Math.sin(th) * R]));
  });
  const bead = orbit(t * Math.PI * 2);
  const beadSvg = `<circle class="iso-top" cx="${k.iso(bead, P)[0]}" cy="${k.iso(bead, P)[1]}" r="3.2"/>` +
    `<circle class="iso-line" data-tone="hi" cx="${k.iso(bead, P)[0]}" cy="${k.iso(bead, P)[1]}" r="3.2"/>`;
  const beadInFront = facing(bead);
  // One meridian at a time is lit: the sphere seems to think in turns
  const lit = Math.floor(t * 3) % 3;
  const lines =
    latitudes.map((l) => L(l.back, "faint")).join("") + meridians.map((m) => L(m.back, "faint")).join("") +
    latitudes.map((l) => L(l.front, "mid")).join("") + meridians.map((m, j) => L(m.front, j === lit ? "hi" : "mid")).join("");
  return [
    pedestal,
    L(orbitPath.back, "lo") + (beadInFront ? "" : beadSvg),
    shell + lines + rim,
    L(orbitPath.front, "mid") + (beadInFront ? beadSvg : ""),
  ];
}
