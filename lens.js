/* Spyglass lens: a third compare mode beside Swipe and Fade.
   The era picked on the timeline shows only inside a round lens; outside it
   is whatever the "Against" picker shows (today's map or another era of the
   same track). Drag the lens by its rim or the round knob; drag the small
   knob on the rim to make it bigger or smaller. The lens stays put on the
   screen while the map pans and zooms underneath it.

   Loaded after the main script and uses its globals (map, mode, currentDef,
   currentOverlay, eraTopPane, applyMode). The main script calls lensApply()
   from applyMode() and lensClip() from clipOverlay().

   Preview: the Lens button shows only with ?lens in the address, and that
   address also opens in lens mode. Set LENS_LIVE to true to show it to all. */
const LENS_LIVE = false;
const LENS_PREVIEW = new URLSearchParams(location.search).has("lens");

(function () {
  const css = `
  .lens { position: fixed; z-index: 600; pointer-events: none; left: 0; top: 0; width: 0; height: 0; }
  body.popup-open .lens { visibility: hidden; }
  .lens-ring { position: absolute; overflow: visible; pointer-events: none; }
  .lens-ring .lens-edge { fill: none; stroke: var(--plaster); stroke-width: 3; }
  .lens-ring .lens-shade { fill: none; stroke: rgba(38,36,31,.55); stroke-width: 5; }
  .lens-ring .lens-grip { fill: none; stroke: transparent; stroke-width: 30; pointer-events: stroke;
                          cursor: grab; touch-action: none; }
  .lens-knob {
    position: absolute; pointer-events: auto; touch-action: none; cursor: grab;
    width: 44px; height: 44px; margin: -22px 0 0 -22px; padding: 0;
    border-radius: 50%; border: 2px solid var(--plaster);
    background: var(--brick); color: var(--plaster); box-shadow: var(--shadow);
    font: 600 1.05rem/1 var(--font-display);
  }
  .lens-size {
    position: absolute; pointer-events: auto; touch-action: none; cursor: nwse-resize;
    width: 30px; height: 30px; margin: -15px 0 0 -15px; padding: 0;
    border-radius: 50%; border: 2px solid var(--ink);
    background: var(--plaster); color: var(--ink); box-shadow: var(--shadow);
    font: 600 .8rem/1 var(--font-display);
  }
  .lens-knob:focus-visible, .lens-size:focus-visible { outline: 2px solid var(--blue); outline-offset: 2px; }
  .lens-tag {
    position: absolute; transform: translate(-50%, -100%); white-space: nowrap;
    font: 600 .7rem/1 var(--font-display); letter-spacing: .12em; text-transform: uppercase;
    background: var(--ink); color: var(--plaster); padding: 4px 6px; border-radius: var(--radius);
  }
  .lens.dragging .lens-grip, .lens.dragging .lens-knob { cursor: grabbing; }`;
  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  const el = document.createElement("div");
  el.className = "lens"; el.id = "lens"; el.hidden = true;
  el.innerHTML = `
    <svg class="lens-ring" aria-hidden="true">
      <circle class="lens-shade"></circle><circle class="lens-edge"></circle><circle class="lens-grip"></circle>
    </svg>
    <span class="lens-tag" id="lensTag"></span>
    <button class="lens-knob" id="lensKnob" aria-label="Drag to move the lens. Arrow keys move it.">&#10021;</button>
    <button class="lens-size" id="lensSize" aria-label="Drag to resize the lens. Plus and minus keys resize it.">&#8596;</button>`;
  document.body.appendChild(el);

  const svg = el.querySelector(".lens-ring");
  const circles = [...svg.querySelectorAll("circle")];
  const grip = el.querySelector(".lens-grip");
  const knob = el.querySelector("#lensKnob");
  const sizer = el.querySelector("#lensSize");
  const tag = el.querySelector("#lensTag");

  // centre as a fraction of the map's size, radius in px
  let cx = 0.5, cy = 0.45, r = 0;
  const box = () => map.getContainer().getBoundingClientRect();
  const minR = 50;
  const maxR = () => { const b = box(); return Math.max(minR, Math.min(b.width, b.height) * 0.48); };
  const defaultR = () => { const b = box(); return Math.round(Math.min(b.width, b.height) * 0.3); };

  function centrePx() {
    const b = box();
    return { x: b.width * cx, y: b.height * cy, b };
  }
  function keepOnScreen() {
    const b = box();
    if (!b.width || !b.height) return;
    r = Math.min(Math.max(r || defaultR(), minR), maxR());
    // keep at least half the lens on screen
    cx = Math.min(1, Math.max(0, cx)); cy = Math.min(1, Math.max(0, cy));
  }

  /* Clip the picked era's pane to the lens. Pane coordinates are layer points. */
  window.lensClip = function () {
    if (!currentOverlay) { eraTopPane.style.clipPath = eraTopPane.style.webkitClipPath = ""; return; }
    keepOnScreen();
    const { x, y } = centrePx();
    const p = map.containerPointToLayerPoint([x, y]);
    const shape = `circle(${r}px at ${p.x}px ${p.y}px)`;
    eraTopPane.style.clip = "";
    eraTopPane.style.clipPath = shape;
    eraTopPane.style.webkitClipPath = shape;
    draw();
  };

  function draw() {
    const { x, y, b } = centrePx();
    el.style.left = `${b.left}px`; el.style.top = `${b.top}px`;
    const pad = 20, s = 2 * (r + pad);
    svg.setAttribute("width", s); svg.setAttribute("height", s);
    svg.style.left = `${x - r - pad}px`; svg.style.top = `${y - r - pad}px`;
    circles.forEach(c => { c.setAttribute("cx", r + pad); c.setAttribute("cy", r + pad); c.setAttribute("r", r); });
    // move knob at the bottom of the rim, size knob at the lower right
    knob.style.left = `${x}px`; knob.style.top = `${y + r}px`;
    const a = Math.PI / 4;
    sizer.style.left = `${x + r * Math.cos(a)}px`; sizer.style.top = `${y + r * Math.sin(a)}px`;
    tag.style.left = `${x}px`; tag.style.top = `${y - r - 8}px`;
    tag.textContent = currentDef ? currentDef.year : "";
  }

  window.lensApply = function (on) {
    el.hidden = !on;
    const chip = document.getElementById("modeLens");
    if (chip) chip.setAttribute("aria-pressed", String(mode === "lens"));
    if (!on) { eraTopPane.style.clipPath = eraTopPane.style.webkitClipPath = ""; }
  };

  /* Dragging: pointer events work for mouse, pen and touch alike. */
  function drag(handle, onMove) {
    handle.addEventListener("pointerdown", e => {
      e.preventDefault(); e.stopPropagation();
      handle.setPointerCapture?.(e.pointerId);
      el.classList.add("dragging");
      const start = { x: e.clientX, y: e.clientY, cx, cy, r };
      const move = ev => { onMove(ev, start); lensClip(); };
      const up = () => {
        el.classList.remove("dragging");
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        handle.removeEventListener("pointercancel", up);
      };
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
      handle.addEventListener("pointercancel", up);
    });
  }
  const moveBy = (ev, s) => {
    const b = box();
    cx = s.cx + (ev.clientX - s.x) / b.width;
    cy = s.cy + (ev.clientY - s.y) / b.height;
  };
  drag(knob, moveBy);
  drag(grip, moveBy);
  drag(sizer, (ev, s) => {
    const { x, y, b } = centrePx();
    const d = Math.hypot(ev.clientX - b.left - x, ev.clientY - b.top - y);
    r = Math.min(Math.max(d, minR), maxR());
  });
  // keep map gestures from starting under the knobs
  [knob, sizer].forEach(h => L.DomEvent.disableClickPropagation(h));

  knob.addEventListener("keydown", e => {
    const b = box(), step = e.shiftKey ? 60 : 15;
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (k) { cx += k[0] * step / b.width; cy += k[1] * step / b.height; }
    else if (e.key === "+" || e.key === "=") r += 15;
    else if (e.key === "-") r -= 15;
    else return;
    e.preventDefault(); lensClip();
  });
  sizer.addEventListener("keydown", e => {
    if (["ArrowRight", "ArrowDown", "+", "="].includes(e.key)) r += 15;
    else if (["ArrowLeft", "ArrowUp", "-"].includes(e.key)) r -= 15;
    else return;
    e.preventDefault(); lensClip();
  });

  map.on("zoom", () => { if (mode === "lens") lensClip(); });
  window.addEventListener("resize", () => { if (mode === "lens") lensClip(); });

  /* The Lens chip beside Swipe and Fade */
  const chip = document.getElementById("modeLens");
  if (chip && (LENS_LIVE || LENS_PREVIEW)) {
    chip.hidden = false;
    chip.addEventListener("click", () => { mode = "lens"; applyMode(); });
  }
  if (LENS_PREVIEW) { mode = "lens"; applyMode(); }
})();
