// Chapter 1. Proposals queue on a rail. Each one waits under the stamp until someone turns the handle.
import { bench, clamp01, smooth } from "./kit/bench.mjs";

const COUNT = 5;
const PITCH = 36;
export const meta = {
  title: "The approval press",
  label: "A stamping press on a heavy base. Five proposals queue on a rail and stop under the stamp. Turning the handle approves one and lets the next move up.",
  control: "Proposals approved",
  caption: "Proposals can queue as fast as they like. Each one stops under the stamp until you turn the handle.",
  keys: [{ mark: "lit", label: "Your decision" }, { mark: "raised", label: "A proposal from Claude" }],
  min: 0, max: COUNT, start: 2, tour: [2, 3, 4, 5, 0, 1],
  say: (v) => { const n = Math.round(v); return n < COUNT ? `${n} approved, ${COUNT - n} waiting for you` : "All 5 approved, by you"; },
};

const b = bench({ x: -190, y: -66, w: 412, d: 132 }, [[0, -44, 112], [-40, 44, 112]]);
const { box, rod, knob, post, rails, label, bar, L, D, k, P } = b;

const bed = b.base + label(-172, 30) + rails(-176, 384, [-13, 13]) +
  box(-178, -18, 5, 36, 0, 9) + box(207, -18, 5, 36, 0, 9) +
  [-92, 92].map((x) => box(x - 4, -20, 8, 40, 0, 1.4, { tone: "lo" })).join("") +
  box(-24, -20, 48, 40, 0, 2.4) +
  box(-14, -56, 28, 22, 0, 5) + post(0, -44, 70, 5);

const proposal = (x, stamped) =>
  box(x - 16, -17, 32, 34, 3, 3.2, { tone: "hi", r: 2.5 }) +
  [[-11, 16], [-6, 12], [-1, 18]].map(([dy, w]) => L(k.lineOnTop([x - 10, dy], [x - 10 + w, dy], 6.2, P), "lo", { free: true })).join("") +
  (stamped ? L(k.ring(x + 5, 8, 5.4, 6.2, P, 26), "hi") + L(k.onTop([[x + 2.9, 10.1], [x + 7.1, 11.5], [x + 4.6, 2.8]], 6.2, P), "hi", { free: true }) : D([[x + 5, 8, 6.2]], 0.5));

export function layers(v) {
  const done = Math.floor(v + 1e-6);
  const part = v - done;
  const down = part < 0.55 ? Math.sin(clamp01(part / 0.55) * Math.PI) : 0;
  const passed = done + smooth((part - 0.55) / 0.45);
  const stamped = part > 0.27 ? done + 1 : done;
  const sheets = Array.from({ length: COUNT }, (_, i) => proposal((passed - i) * PITCH, i < stamped)).reverse().join("");
  const z = 34 - down * 24.6;
  const turn = -0.9 + down * 1.5;
  const tip = [Math.cos(turn) * 40, Math.sin(turn) * 40];
  const stamp =
    rod(0, 0, 4, z + 13, 92 - z - 13, { crease: "none" }) +
    rod(0, 0, 13, z, 5, { lit: true }) + rod(0, 0, 8, z + 5, 5) + rod(0, 0, 5.6, z + 10, 4);
  const beam =
    box(-11, -56, 22, 112, 64, 13, { r: 4, bevel: 1 }) +
    [-46, 46].map((y) => b.bolt(-5, y, 77) + b.bolt(5, y, 77)).join("") + rod(0, 0, 10, 77, 4) + rod(0, 0, 5, 81, 8);
  const handle = knob(0, 0, 8, 89, 8, turn) + bar([0, 0], tip, 4, 97, 3) + rod(0, 0, 4, 97, 5) + rod(tip[0], tip[1], 5, 99, 11, { tone: "hi" });
  return [bed, sheets, stamp, box(-14, 34, 28, 22, 0, 5) + post(0, 44, 59, 5), beam, handle];
}
