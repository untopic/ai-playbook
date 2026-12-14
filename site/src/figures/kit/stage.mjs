// Every machine is a pure function of one number: layers(v) returns SVG strings, back to front.
// The server draws them once; the browser redraws only the layers whose string changed.
import { figureSvg } from "./iso-kit.mjs";
import { WIDTH, HEIGHT } from "./bench.mjs";

const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

export const stageHtml = ({ meta, layers }) =>
  `<div class="iso-stage" tabindex="0" role="slider" aria-label="${meta.control}" aria-valuemin="${meta.min}" aria-valuemax="${meta.max}" aria-valuenow="${meta.start}" aria-valuetext="${meta.say(meta.start)}">${figureSvg({
    width: WIDTH,
    height: HEIGHT,
    label: meta.label,
    body: layers(meta.start).map((layer) => `<g data-layer>${layer}</g>`).join(""),
  })}</div><button class="pill tour" type="button">Pause</button>`;

export function mount(root, { meta, layers }) {
  const stage = root.querySelector(".iso-stage");
  const groups = [...stage.querySelectorAll("[data-layer]")];
  const readout = root.querySelector("[data-readout]");
  const button = root.querySelector(".tour");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const step = meta.step ?? 1;
  let shown = layers(meta.start);
  let v = meta.start, target = v, touring = !still.matches, visible = false, frame = 0, last = 0, wait = 0, stop = 0;

  const draw = () => {
    layers(v).forEach((layer, index) => { if (layer !== shown[index]) groups[index].innerHTML = shown[index] = layer; });
    const text = meta.say(v);
    if (readout.textContent !== text) {
      readout.textContent = text;
      stage.setAttribute("aria-valuenow", String(Math.round(v / step) * step));
      stage.setAttribute("aria-valuetext", text);
    }
  };
  const tick = (now) => {
    const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 1 / 60;
    last = now;
    if (touring && (wait += dt) > (meta.pace ?? 2.2)) { wait = 0; stop = (stop + 1) % meta.tour.length; target = meta.tour[stop]; }
    v = still.matches || Math.abs(target - v) < step / 400 ? target : v + (target - v) * (1 - Math.exp(-dt / 0.3));
    draw();
    frame = visible && (touring || v !== target) ? requestAnimationFrame(tick) : 0;
  };
  const run = () => { if (!frame && visible) { last = 0; frame = requestAnimationFrame(tick); } };
  const tour = (on) => { touring = on; wait = 0; button.textContent = on ? "Pause" : "Play"; run(); };
  const steer = (next) => { target = clamp(next, meta.min, meta.max); tour(false); };

  button.addEventListener("click", () => tour(!touring));
  still.addEventListener("change", () => tour(!still.matches));
  const follow = (event) => {
    const box = stage.getBoundingClientRect();
    const share = clamp(((event.clientX - box.left) / box.width - 0.15) / 0.7, 0, 1);
    steer(Math.round((meta.min + share * (meta.max - meta.min)) / step) * step);
  };
  stage.addEventListener("pointerdown", (event) => { stage.setPointerCapture(event.pointerId); follow(event); });
  stage.addEventListener("pointermove", (event) => { if (stage.hasPointerCapture(event.pointerId)) follow(event); });
  stage.addEventListener("keydown", (event) => {
    const to = { ArrowRight: target + step, ArrowUp: target + step, ArrowLeft: target - step, ArrowDown: target - step, Home: meta.min, End: meta.max }[event.key];
    if (to === undefined) return;
    event.preventDefault();
    steer(Math.round(to / step) * step);
  });
  new IntersectionObserver((entries) => { visible = entries.at(-1).isIntersecting; run(); }, { rootMargin: "80px 0px" }).observe(stage);
  tour(touring);
}
