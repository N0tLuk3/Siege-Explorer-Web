// Touch controls of the map viewer: a stick for moving, buttons for up/down and speed, a drag
// anywhere else looks around, a tap asks for the object at that spot.
const $ = (s) => document.querySelector(s);

/** phones and tablets. iPads call themselves a Mac, but a Mac has no touch screen. */
export const isTouch = matchMedia("(hover: none) and (pointer: coarse)").matches
  || (navigator.maxTouchPoints > 1 && /Android|iPhone|iPad|Macintosh/.test(navigator.userAgent));

/** a finger covers less way than a mouse: drag across a phone's width = about a quarter turn */
const LOOK = 8;
const TAP_PX = 10, TAP_MS = 350;

/**
 * @param canvas the 3D picture
 * @param get () => the Viewer, or null while there is none
 * @param onStart first touch of any control
 * @param onTap (clientX, clientY)
 * @returns show(): switches the controls on; speed(v): writes the speed
 */
export function setupTouch({ canvas, get, onStart, onTap }) {
  const root = document.documentElement;
  const show = () => root.classList.add("touch");
  const move = { x: 0, y: 0, up: 0, down: 0 };
  const send = () => get()?.set_stick(move.x, move.y, move.up - move.down);
  let lastTouch = -1e9;

  // ---- look and tap ----
  let look = null; // the finger that looks around
  canvas.addEventListener("pointerdown", (e) => {
    if (e.pointerType !== "touch") return;
    lastTouch = performance.now();
    show(); // also a laptop with a touch screen, once it is touched
    if (look) { look.moved = Infinity; return; } // a second finger: no tap
    look = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: onStart() ? Infinity : 0, t: e.timeStamp };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener("pointermove", (e) => {
    if (look?.id !== e.pointerId) return;
    const dx = e.clientX - look.x, dy = e.clientY - look.y;
    look.x = e.clientX;
    look.y = e.clientY;
    look.moved += Math.abs(dx) + Math.abs(dy);
    get()?.look(dx * LOOK, dy * LOOK, false);
  });
  const lookEnd = (e) => {
    if (e.pointerType === "touch") lastTouch = performance.now();
    if (look?.id !== e.pointerId) return;
    if (e.type === "pointerup" && look.moved < TAP_PX && e.timeStamp - look.t < TAP_MS) onTap(e.clientX, e.clientY);
    look = null;
  };
  canvas.addEventListener("pointerup", lookEnd);
  canvas.addEventListener("pointercancel", lookEnd);

  // ---- stick ----
  const pad = $("#t-stick"), knob = pad.firstElementChild;
  let finger = null;
  const push = (e) => {
    const r = pad.getBoundingClientRect();
    const reach = r.width * 0.36;
    let x = (e.clientX - r.left - r.width / 2) / reach, y = (e.clientY - r.top - r.height / 2) / reach;
    const len = Math.hypot(x, y);
    if (len > 1) { x /= len; y /= len; }
    knob.style.transform = `translate(${x * reach}px, ${y * reach}px)`;
    // nothing in the very middle, then slowly up to full speed at the rim
    const n = Math.min(len, 1), k = n < 0.12 ? 0 : n;
    move.x = x * k;
    move.y = -y * k;
    send();
  };
  pad.addEventListener("pointerdown", (e) => {
    if (finger !== null) return;
    e.preventDefault();
    onStart();
    finger = e.pointerId;
    pad.setPointerCapture(finger);
    push(e);
  });
  pad.addEventListener("pointermove", (e) => { if (e.pointerId === finger) push(e); });
  const release = () => { finger = null; move.x = move.y = 0; knob.style.transform = ""; send(); };
  for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) pad.addEventListener(ev, (e) => { if (e.pointerId === finger) release(); });

  // ---- up, down ----
  for (const [id, k] of [["#t-up", "up"], ["#t-down", "down"]]) {
    const b = $(id);
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); onStart(); b.setPointerCapture(e.pointerId); move[k] = 1; send(); });
    for (const ev of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(ev, () => { move[k] = 0; send(); });
  }

  // ---- speed ----
  const speed = (v) => { $("#t-speed").textContent = v < 10 ? v.toFixed(1) : v.toFixed(0); };
  for (const [id, f] of [["#t-slower", 1 / 1.5], ["#t-faster", 1.5]]) {
    $(id).addEventListener("click", () => {
      const v = get();
      if (!v) return;
      v.set_option("speed", JSON.parse(v.hud()).speed * f);
      speed(JSON.parse(v.hud()).speed);
    });
  }
  // a long press must not open the browser's menu or select text
  $("#t-controls").addEventListener("contextmenu", (e) => e.preventDefault());

  if (isTouch) show();
  return {
    speed,
    /** browsers send a mouse click after a tap: not meant as "click to fly" */
    justTouched: () => performance.now() - lastTouch < 800,
    reset: () => { look = null; move.up = move.down = 0; release(); },
  };
}
