// Chapter 3. Five skills stand in a rack with only their labels showing. The one you need goes into the console.
import { bench, smooth } from "./kit/bench.mjs";

const SKILLS = ["frame-brief", "write-design-md", "state-check", "break-ui", "grill-me"];
export const meta = {
  title: "The skill console",
  label: "A console with a rack of five cartridges, one for each skill. Their labels are always in view. The chosen cartridge drops into the slot and its instructions appear on the screen.",
  control: "Skill in use",
  caption: "Claude always sees the labels, which are the descriptions. It reads the full instructions only when a skill goes in.",
  keys: [{ mark: "lit", label: "The skill in use" }, { mark: "raised", label: "Only the description is read" }],
  min: 0, max: 5, start: 3, tour: [3, 1, 5, 0, 2, 4], pace: 3,
  say: (v) => { const n = Math.round(v); return n ? `${SKILLS[n - 1]} is open` : "5 descriptions, nothing open"; },
};

const b = bench({ x: -128, y: -96, w: 256, d: 190 }, [[-90, -70, 96], [90, -70, 96]]);
const { box, rod, knob, label, windowOn, rulesOn, L, D, k, P } = b;
const RACK_Y = -62;
const SLOT_Y = 26;
const homeX = (i) => -84 + i * 42;

const cart = (x, y, z, lit) =>
  box(x - 16, y - 6, 32, 12, z, 42, { tone: "hi", r: 2, lit }) +
  windowOn(x - 12, y + 6, z + 20, 24, 17, "mid") + rulesOn(x - 9, y + 6, z + 32, [17, 13, 16], 4, "mid") +
  [-8, -4, 0, 4, 8].map((dx) => L(k.segment([x + dx, y + 6, z], [x + dx, y + 6, z + 5], P), "lo", { free: true })).join("") + D([[x, y, z + 42]], 0.5);

const bed = b.base + label(-110, 62) +
  box(-112, RACK_Y - 14, 224, 28, 0, 4, { r: 4 }) + box(-112, RACK_Y - 14, 224, 6, 4, 20);
const rackFront = box(-112, RACK_Y + 8, 224, 6, 4, 13) + windowOn(-106, RACK_Y + 14, 6, 212, 8, "faint") +
  SKILLS.map((_, i) => D([[homeX(i), RACK_Y + 14, 10]], 0.7)).join("") + box(-116, RACK_Y - 16, 6, 32, 0, 24) + box(110, RACK_Y - 16, 6, 32, 0, 24);
const body = box(-76, -4, 152, 22, 0, 26, { r: 4, bevel: 1 }) + box(-76, 18, 50, 16, 0, 26, { r: 1 });
const slot = L(k.planOutline({ x: -20, y: SLOT_Y - 8, w: 40, d: 16, r: 2 }, 4, P, 4), "lo");
const screen = { x: -62, z: 5, w: 54, h: 16 };
const front =
  box(26, 18, 50, 16, 0, 26, { r: 1 }) + box(-76, 34, 152, 26, 0, 26, { r: 4, bevel: 1 }) +
  windowOn(screen.x, 60, screen.z, screen.w, screen.h, "mid") + [18, 28, 38, 48].map((x) => windowOn(x, 60, 8, 6, 10, "lo")).join("") +
  knob(54, 47, 7, 26, 7, 0.6) + rod(-58, 47, 4, 26, 2.4) + rod(-44, 47, 4, 26, 2.4) + b.bolt(-70, 40, 26) + b.bolt(70, 40, 26) + b.bolt(70, 54, 26) + b.bolt(-70, 54, 26);

export function layers(v) {
  const p = SKILLS.map((_, i) => smooth(1 - 2 * Math.abs(v - i - 1)));
  const spot = (i) => {
    const up = smooth(p[i] / 0.3), along = smooth((p[i] - 0.3) / 0.4), drop = smooth((p[i] - 0.7) / 0.3);
    return [homeX(i) * (1 - along), RACK_Y + (SLOT_Y - RACK_Y) * along, 4 + 44 * up - 40 * drop];
  };
  const draw = (want) => SKILLS.map((_, i) => (want(p[i]) ? cart(...spot(i), p[i] > 0.5) : "")).join("");
  const open = Math.max(...p);
  const text = open > 0.92 ? rulesOn(screen.x + 5, 60, screen.z + 12.5, [40, 28, 44, 34], 3.2, "hi") : rulesOn(screen.x + 5, 60, screen.z + 12.5, [8], 3.2, "lo");
  return [bed, draw((q) => q < 0.3), rackFront, body + slot, draw((q) => q >= 0.3), front, text];
}
