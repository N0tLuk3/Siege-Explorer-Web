// Siege Explorer operator viewer: attackers and defenders, full-screen 3D view with uniforms, headgear
// and single parts. Works like the weapon viewer (weapons.js) and shares its page parts, texts and
// engine set-up; what differs is the data: an operator is a set of pieces (models without textures)
// and materials (AVIF pictures), made by operators-export.ts.
import { t, applyLang, onLang, getLang } from "./lang.js";
import { setupReport, refreshReport, openReport } from "./report.js";
import { OPERATOR_ASSETS } from "./operators-config.js";
import { SIDES } from "./operators-sides.js";
import { initSkinCache, openSkinPack } from "./skin-cache.js";

const $ = (s) => document.querySelector(s);
// the operator repo on GitHub: operators.json pins it to one commit; without it the main branch
let ROOT = new URL(OPERATOR_ASSETS, location.href);
const CACHE = { prefix: "operator-textures-", recent: "operatorPacks", dir: "packs" };
async function findRoot() {
  let commit = "";
  try {
    const r = await fetch("operators.json", { cache: "no-cache" });
    if (r.ok) { const j = await r.json(); if (j.base) { ROOT = new URL(j.base, location.href); commit = j.commit || ""; } }
  } catch { /* use the branch */ }
  await initSkinCache(commit, CACHE);
}
const asset = (p) => new URL(p, ROOT).href;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtNum = (n) => new Intl.NumberFormat(getLang()).format(n);
const fmtMB = (n) => (n / 1048576).toLocaleString(getLang(), { maximumFractionDigits: 2 });
const reportCtx = { operator: "", error: "" };

// ---------- WebGL support ----------
const hasWebGL2 = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
function showGlWarn() { const w = $("#gl-warn"); w.hidden = hasWebGL2; if (!hasWebGL2) w.textContent = t("err.webgl"); }

// ---------- list ----------
let entries = []; // { id, name, side, uniforms, heads (counts), triangles, bytes, pack }
let listState = "loading"; // loading | ok | off
// what the list shows: "" = both sides, or one of them. In the address as ?side=…
let view = "";
const readView = () => { const s = new URLSearchParams(location.search).get("side") || ""; return SIDES.includes(s) ? s : ""; };
const viewUrl = (v) => location.pathname + (v ? `?side=${v}` : "");

// Links: #<id>&u=<uniform>&h=<headgear>&off=<parts taken off>, only what differs from the standard look.
// Side by side adds &vs=<the same for the second one>. Without h the headgear follows the uniform.
const bare = () => ({ look: { u: "", h: "", off: [] } });
const entryFromHash = () => {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1).split("&")[0]); } catch { /* not one of ours */ }
  return entries.find((x) => x.id === id);
};
/** the look in the address; what this operator does not have is left out later (checkLooks) */
function readSetup(text) {
  const p = new URLSearchParams(text);
  return { look: { u: p.get("u") || "", h: p.get("h") || "", off: (p.get("off") || "").split(".").filter((x) => /^[uh]\d+$/.test(x)) } };
}
const hashQuery = (hash) => hash.slice(1).split("&").slice(1).join("&");
/** one look, or two for side by side */
function setupsFromHash(hash = location.hash) {
  const text = hashQuery(hash), vs = new URLSearchParams(text).get("vs");
  return [text, ...(vs !== null ? [vs] : [])].map(readSetup);
}
function setupHash(e, { look }) {
  const p = new URLSearchParams();
  if (look.u) p.set("u", look.u);
  if (look.h) p.set("h", look.h);
  if (look.off.length) p.set("off", [...look.off].sort().join("."));
  const s = p.toString();
  return `#${encodeURIComponent(e.id)}${s ? `&${s}` : ""}`;
}
const setupsHash = (e, list) => setupHash(e, list[0]) + (list[1] ? `&vs=${encodeURIComponent(hashQuery(setupHash(e, list[1])))}` : "");
/** opens a saved design: over the list, or in the open viewer, there on the side that is being edited */
function openSetup(hash) {
  const id = decodeURIComponent(hash.slice(1).split("&")[0]);
  const e = entries.find((x) => x.id === id);
  if (!e) return;
  if (!$("#viewer").hidden && e === cur.entry) {
    const side = sides[active];
    if (setupHash(e, side) === hash) return;
    remember(side);
    Object.assign(side, setupsFromHash(hash)[0]);
    checkLooks();
    renderPanels();
    build();
    return;
  }
  const url = location.pathname + location.search + hash;
  if ($("#viewer").hidden) history.pushState({ viewer: true }, "", url);
  else history.replaceState(history.state, "", url);
  open(e, false);
}
/** keeps the address up to date, so it can be copied and survives a reload */
function updateAddress() {
  if (cur.entry && !$("#viewer").hidden) history.replaceState(history.state, "", location.pathname + location.search + setupsHash(cur.entry, shownSides()));
  drawDesign();
}
function setView(v) {
  view = v;
  $("#search").value = "";
  renderList();
}
function goView(v) {
  history.pushState(null, "", viewUrl(v));
  setView(v);
  $("#operators").scrollIntoView();
}

async function loadCatalog() {
  try {
    await findRoot();
    const r = await fetch(asset("catalog.json"), { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!r.ok) throw new Error(r.status === 429 ? t("err.busy") : `HTTP ${r.status}`);
    const c = await r.json();
    if (!Array.isArray(c.operators) || !c.operators.length) throw new Error("empty catalog");
    entries = c.operators;
    listState = "ok";
  } catch (err) {
    console.error("operator catalog", err);
    listState = "off";
  }
  // a shared link (#id) opens that operator at once, with its side behind it
  const e = entryFromHash();
  view = readView() || (e ? e.side : "");
  renderList();
  if (e) open(e, false);
}
// back and forward: sides ↔ operators ↔ viewer (also fires for a changed #id)
window.addEventListener("popstate", () => {
  const e = entryFromHash();
  if (e) { open(e, false); return; }
  if (!$("#viewer").hidden) hideViewer();
  if (readView() !== view) setView(readView());
});

/** picture of an operator (made by operators-previews.ts) */
const previewHtml = (id) => `<img src="${esc(asset(`previews/${id}.webp`))}" width="360" height="440" alt="" loading="lazy" decoding="async" crossorigin="anonymous" referrerpolicy="no-referrer">`;
/** GitHub drops a request now and then: try again twice before a picture stays away */
const hideBrokenPreviews = (box) => box.querySelectorAll("img").forEach((i) => {
  let tries = 0;
  i.addEventListener("error", () => {
    i.style.visibility = "hidden";
    if (tries++ < 2) setTimeout(() => { if (i.isConnected) i.src = i.src; }, 1500 * tries);
  });
  i.addEventListener("load", () => { i.style.visibility = ""; });
});
const simple = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/ø/gi, "o").toLowerCase(); // "nokk" finds Nøkk

function renderList() {
  renderHistory();
  const state = $("#list-state");
  state.hidden = listState === "ok";
  state.textContent = t(listState === "off" ? "o.off" : "o.loading");
  const q = simple($("#search").value.trim()), sum = (k) => entries.reduce((n, e) => n + e[k], 0);
  $("#lib-title").textContent = t(view ? `o.side.${view}` : "o.sides");
  $("#lib-back").hidden = !view;
  $("#o-stats").textContent = listState === "ok" ? t("o.stats", { o: fmtNum(entries.length), u: fmtNum(sum("uniforms")), h: fmtNum(sum("heads")) }) : "";
  // what opening an operator loads, measured on the data
  $(".lib-note").textContent = t("o.note", { a: listState === "ok" ? Math.round(sum("pack") / entries.length / 1e6) : "…" });
  const box = $("#grid");
  box.innerHTML = "";
  if (listState !== "ok") return;
  const tiles = document.createElement("div"), start = !view && !q;
  tiles.className = `tiles ops${start ? " sides" : ""}`;
  const tile = (html, click) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "map weapon pic";
    b.innerHTML = html;
    b.addEventListener("click", click);
    tiles.appendChild(b);
  };
  if (start) {
    // the start of the list: one tile per side, with three of its operators
    const cover = { attack: ["Sledge", "Ash", "Thermite"], defend: ["Jäger", "Caveira", "Rook"] };
    for (const s of SIDES) {
      const list = entries.filter((e) => e.side === s);
      if (!list.length) continue;
      const faces = (cover[s] ?? []).map((n) => list.find((e) => e.name === n)).filter(Boolean);
      tile(`<span class="faces">${(faces.length ? faces : list.slice(0, 3)).map((e) => previewHtml(e.id)).join("")}</span><b>${esc(t(`o.side.${s}`))}</b><span>${esc(t("o.nops", { n: fmtNum(list.length) }))}</span>`, () => goView(s));
    }
  } else {
    // searching on the start looks through both sides
    const list = entries.filter((e) => (!view || e.side === view) && (!q || simple(`${e.name} ${e.id}`).includes(q)));
    if (!list.length) { box.innerHTML = `<p class="empty">${t("w.nomatch")}</p>`; return; }
    for (const e of list) tile(`${previewHtml(e.id)}<b>${esc(e.name)}</b><span>${esc(t("o.tile", { u: fmtNum(e.uniforms), h: fmtNum(e.heads) }))}</span>`, () => open(e));
  }
  const sec = document.createElement("section");
  sec.className = "season";
  sec.appendChild(tiles);
  box.appendChild(sec);
  hideBrokenPreviews(box);
}
$("#lib-back").addEventListener("click", () => goView(""));
$("#search").addEventListener("input", renderList);

// ---------- 3D engine (three.js, loaded on first use) ----------
let E = null;
// metres → scene, and the middle of a standing operator. The same for all, so a new uniform never moves the camera
const SCALE = 1.5, MIDDLE = 0.93;

async function ensureEngine() {
  if (E) return E;
  if (!hasWebGL2) throw new Error(t("err.webgl"));
  const THREE = await import("./vendor/three.js");
  const host = $("#mount");
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.tabIndex = 0;
  host.appendChild(renderer.domElement);
  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer), room = new THREE.RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose(); pmrem.dispose();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 100);
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.075; controls.autoRotateSpeed = 0.65;
  controls.minDistance = 0.35; controls.maxDistance = 14; controls.maxPolarAngle = Math.PI * 0.94;
  // studio lights: not the game's lighting
  scene.add(new THREE.HemisphereLight(0xf0f4ff, 0x565b62, 0.8));
  const key = new THREE.DirectionalLight(0xfff1dd, 2.2); key.position.set(3, 5, 4); scene.add(key);
  const rim = new THREE.DirectionalLight(0xc6d9ff, 1.4); rim.position.set(-4, 2, -3); scene.add(rim);
  const fill = new THREE.DirectionalLight(0xffffff, 0.8); fill.position.set(-3, 1, 4); scene.add(fill);
  const group = new THREE.Group(); scene.add(group);
  for (const s of sides) { s.group = new THREE.Group(); group.add(s.group); }

  /** pulls the camera back (same direction) until the whole model is on screen */
  const keepInView = () => {
    group.updateMatrixWorld(true); camera.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(group);
    if (box.isEmpty()) return;
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    let retreat = 0;
    for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
      const p = new THREE.Vector3(x, y, z).applyMatrix4(camera.matrixWorldInverse);
      retreat = Math.max(retreat, Math.abs(p.x) / (tan * camera.aspect * 0.82) + p.z, Math.abs(p.y) / (tan * 0.82) + p.z);
    }
    if (retreat > 0) { camera.position.addScaledVector(camera.getWorldDirection(new THREE.Vector3()), -retreat); controls.update(); }
  };
  const fit = () => {
    controls.target.set(0, 0, 0);
    const d = 5 * (32 / camera.fov);
    camera.position.set(d * 0.2, d * 0.06, d);
    camera.updateProjectionMatrix(); controls.update(); keepInView(); controls.saveState();
  };
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2) * Math.min(Math.max(+values.res || 1, 0.25), 1));
    renderer.setSize(w, h, false);
    // side by side: next to each other, on upright screens one above the other
    const rows = h > w, before = camera.aspect;
    camera.aspect = !split ? w / h : rows ? w / (h / 2) : w / 2 / h;
    camera.updateProjectionMatrix();
    $("#v-sides").classList.toggle("rows", rows);
    // a panel that opens makes both halves narrower: the operators stay as wide as before in them
    if (split && before !== camera.aspect) { camera.position.sub(controls.target).multiplyScalar(before / camera.aspect).add(controls.target); controls.update(); }
  };
  const render = () => {
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setScissorTest(split);
    if (!split) { renderer.setViewport(0, 0, w, h); renderer.render(scene, camera); return; }
    const rows = h > w, pw = rows ? w : w / 2, ph = rows ? h / 2 : h;
    sides.forEach((s, i) => {
      const x = rows ? 0 : i * pw, y = rows ? (1 - i) * ph : 0;
      for (const o of sides) o.group.visible = o === s;
      renderer.setViewport(x, y, pw, ph); renderer.setScissor(x, y, pw, ph);
      renderer.render(scene, camera);
    });
    for (const o of sides) o.group.visible = true;
  };
  new ResizeObserver(resize).observe(host);
  renderer.domElement.addEventListener("pointerdown", (e) => {
    $("#v-hint").hidden = true;
    if (!split) return; // side by side: the touched operator is the one to edit
    const r = host.getBoundingClientRect();
    setActive((r.height > r.width ? e.clientY - r.top > r.height / 2 : e.clientX - r.left > r.width / 2) ? 1 : 0);
  });
  renderer.domElement.addEventListener("webglcontextlost", (e) => { e.preventDefault(); showError(t("err.lost"), false); });
  E = { THREE, renderer, scene, camera, controls, group, fit, keepInView, resize, render, Loader: THREE.GLTFLoader, environment };
  applySettings();
  resize();
  return E;
}

// render loop only while the viewer is on screen
let looping = false;
function startLoop() {
  if (!E || looping) return;
  looping = true;
  let last = performance.now(), frames = 0, acc = 0;
  E.renderer.setAnimationLoop((now) => {
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    E.controls.update(dt);
    E.render();
    frames++; acc += dt;
    if (acc > 0.5) { fps = frames / acc; frames = 0; acc = 0; drawHud(); }
  });
}
function stopLoop() { looping = false; E?.renderer.setAnimationLoop(null); }
let fps = 0;

// ---------- loading ----------
/** fetches a file with progress (for the bar on first open) */
async function fetchBytes(url, signal, onBytes) {
  const r = await fetch(url, { signal, credentials: "omit", referrerPolicy: "no-referrer" });
  if (!r.ok) throw new Error(r.status === 429 ? t("err.busy") : `${url.split("/").pop()}: HTTP ${r.status}`);
  if (!r.body) return r.arrayBuffer();
  const reader = r.body.getReader(), chunks = [];
  let n = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value); n += value.length; onBytes(value.length);
  }
  const out = new Uint8Array(n);
  let o = 0;
  for (const c of chunks) { out.set(c, o); o += c.length; }
  return out.buffer;
}

/** GitHub drops a request now and then: try twice more, a little later each time */
async function fetchRetry(url, signal, onBytes) {
  for (let tries = 1; ; tries++) {
    try { return await fetchBytes(url, signal, onBytes); } catch (err) {
      if (signal?.aborted || tries > 2) throw err;
      await new Promise((done) => setTimeout(done, 1200 * tries));
    }
  }
}
let pack = null; // all textures of the open operator at 256 px, loaded ahead (skin-cache.js)
const pieces = new Map(); // model id → Promise of its scene; both sides share the geometry
function loadPiece(id, onBytes) {
  if (!pieces.has(id)) {
    const load = fetchRetry(asset(`models/${id}.glb`), undefined, onBytes).then((b) => new E.Loader().parseAsync(b, "")).then((g) => g.scene);
    pieces.set(id, load);
    load.catch(() => { if (pieces.get(id) === load) pieces.delete(id); }); // again next time
  }
  return pieces.get(id);
}
function dropPieces() {
  for (const p of pieces.values()) p.then((s) => s.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }), () => { /* never loaded */ });
  pieces.clear();
}

/** pictures of a material: kind (a colour, n normals, o occlusion/roughness/metal) → texture.
 *  files: their bytes out of the pack; without them the full size ones from GitHub */
async function loadTextures(m, files, signal) {
  const { THREE } = E, made = {};
  const results = await Promise.allSettled(Object.entries(m.slots).map(async ([kind, { f }]) => {
    const bytes = files ? files[f] : await fetchRetry(asset(`textures/${f}`), signal, () => {});
    // as it is in the file: alpha not multiplied in, no colour management
    const image = await createImageBitmap(new Blob([bytes], { type: "image/avif" }), { premultiplyAlpha: "none", colorSpaceConversion: "none" });
    const tx = new THREE.Texture(image);
    tx.colorSpace = kind === "a" ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tx.flipY = false; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8; tx.needsUpdate = true;
    made[kind] = tx;
  }));
  const failed = signal.aborted ? new DOMException("Cancelled", "AbortError") : results.find((r) => r.status === "rejected")?.reason;
  if (failed) { Object.values(made).forEach(dropTexture); throw failed; }
  return made;
}
const dropTexture = (tx) => { tx.dispose(); tx.image?.close?.(); };
const texturesOf = (mat) => [mat.map, mat.normalMap, mat.roughnessMap].filter(Boolean);
function setTextures(mat, made) {
  const old = texturesOf(mat);
  if (made.a) mat.map = made.a;
  if (made.n) mat.normalMap = made.n;
  if (made.o) mat.roughnessMap = mat.metalnessMap = mat.aoMap = made.o;
  const now = texturesOf(mat);
  for (const tx of old) if (!now.includes(tx)) dropTexture(tx);
}
function dropMaterial(mat) { texturesOf(mat).forEach(dropTexture); mat.dispose(); }
/** holes: hair and nets are see-through. Headgear only: on uniforms the alpha channel means something else */
async function makeMaterial(uid, holes, signal) {
  const { THREE } = E, got = await pack.get(uid);
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  if (!got) throw new Error(`material ${uid}`);
  const m = got.material, made = await loadTextures(m, got.files, signal);
  const mat = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, aoMapIntensity: 0.7 });
  if (!made.a) mat.color.setRGB(...(m.color || [0.62, 0.62, 0.64]), THREE.SRGBColorSpace);
  mat.metalness = m.metal ? 0.9 : made.o ? 1 : 0.1;
  mat.roughness = m.metal ? 0.3 : m.glass ? 0.08 : made.o ? 1 : 0.6;
  if (holes && m.cut) mat.alphaTest = 0.4;
  if (m.glass) { mat.transparent = true; mat.depthWrite = false; mat.opacity = m.glass; }
  mat.visible = !m.hide;
  setTextures(mat, made);
  mat.userData = { data: m, full: !Object.keys(m.slots).length };
  return mat;
}

// ---------- what is shown ----------
// One operator, or the same one twice (side by side), each with a look of its own.
// mats: "<material>|<holes>" → material on screen, kept when the next look uses it too
const newSide = () => ({ ...bare(), group: null, mats: new Map(), job: 0, controller: null, busy: false });
const sides = [newSide(), newSide()];
let split = false;
let active = 0; // the side the panels edit
let second = false; // the second side has a design of its own already (kept while side by side is off)
const shownSides = () => (split ? sides : sides.slice(0, 1));
/** the operator in the viewer; stays loaded while minimized. data: its uniforms and headgear */
const cur = { entry: null, data: null, dataState: "", ready: false, get look() { return sides[active].look; } };
/** stops loading and takes the model off the screen; the design stays */
function clearSide(side) {
  side.job++;
  side.controller?.abort();
  side.group?.clear();
  side.mats.forEach(dropMaterial);
  side.mats.clear();
  spin(side, false);
}
/** the small note at the bottom, as long as one of the sides is loading */
function spin(side, on, text) {
  side.busy = on;
  $("#v-spin").hidden = !sides.some((s) => s.busy);
  if (text) $("#v-spin").textContent = text;
}

const byId = (kind, id) => cur.data?.[kind].find((x) => x.id === id);
const uniformOf = (look) => byId("uniforms", look.u) ?? cur.data?.uniforms[0];
/** the headgear of the same set, if there is one */
const matching = (u) => (u.std ? undefined : cur.data.heads.find((h) => h.name === u.name && h.season === u.season && h.no === u.no) ?? cur.data.heads.find((h) => h.name === u.name && h.season === u.season));
const headOf = (look) => (look.h ? byId("heads", look.h) : matching(uniformOf(look))) ?? cur.data?.heads[0];
/** the pieces of a look, each with its name in links: u0, u1, … h0, … */
function partsOf(look) {
  if (!cur.data) return [];
  const list = (e, k) => (e?.pieces ?? []).map((p, i) => ({ ...p, key: k + i, n: i + 1, holes: k === "h" })).filter((p) => !p.hide);
  return [...list(uniformOf(look), "u"), ...list(headOf(look), "h")];
}

function setLoad(frac, text) {
  $("#load-bar").style.width = `${Math.round(frac * 100)}%`;
  $("#load-text").textContent = text;
}
function showError(msg, retry = true) {
  reportCtx.error = msg;
  $("#v-err").hidden = false;
  $("#v-err-text").textContent = msg;
  $("#v-retry").hidden = !retry;
}
$("#v-retry").addEventListener("click", () => { $("#v-err").hidden = true; buildAll(); });

async function buildAll() {
  const e = cur.entry;
  if (!cur.data) await loadOperator(e);
  for (const side of shownSides()) if (cur.entry === e && cur.data) await build(side);
}
/** (re)builds the model of a side; the old one stays on screen until the new one is ready */
async function build(side = sides[active]) {
  if (!cur.data) return; // comes with the data
  const id = ++side.job;
  updateAddress();
  side.controller?.abort();
  side.controller = new AbortController();
  const signal = side.controller.signal, a = cur.entry, first = !cur.ready;
  $("#v-err").hidden = true;
  if (first) { $("#v-load").hidden = false; setLoad(0.05, t("load.webgl")); }
  else spin(side, true, t("load.model", { p: "…" }));
  const fresh = new Map();
  try {
    await ensureEngine();
    if (id !== side.job) return;
    startLoop();
    const { THREE } = E, parts = partsOf(side.look);
    let got = 0;
    const progress = (n) => {
      got += n;
      if (id !== side.job) return;
      const p = `${fmtMB(got)} MB`;
      if (first) setLoad(Math.min(0.9, 0.1 + (got / Math.max(a.bytes, 1)) * 0.8), t("load.model", { p }));
      else $("#v-spin").textContent = t("load.model", { p });
    };
    const keyOf = (m, p) => `${m}|${p.holes ? 1 : 0}`;
    const keys = new Map(parts.flatMap((p) => p.mats.map((m) => [keyOf(m, p), [m, p.holes]])));
    const results = await Promise.allSettled([
      Promise.all(parts.map((p) => loadPiece(p.m, progress))),
      ...[...keys].filter(([k]) => !side.mats.has(k)).map(async ([k, [m, holes]]) => { fresh.set(k, await makeMaterial(m, holes, signal)); }),
    ]);
    const failed = results.find((r) => r.status === "rejected");
    if (id !== side.job || failed) {
      fresh.forEach(dropMaterial);
      if (failed && id === side.job) throw failed.reason;
      return;
    }
    const model = new THREE.Group(), scenes = results[0].value;
    parts.forEach((p, i) => {
      const part = new THREE.Group();
      part.name = p.key;
      if (p.at) part.applyMatrix4(new THREE.Matrix4().fromArray(p.at));
      const copy = scenes[i].clone(); // shares the geometry
      copy.traverse((o) => { if (o.isMesh) { const k = keyOf(p.mats[o.geometry.userData.m], p); o.material = fresh.get(k) ?? side.mats.get(k) ?? o.material; } });
      part.add(copy);
      model.add(part);
    });
    model.rotation.y = Math.PI; // the game models look away from the camera
    model.scale.setScalar(SCALE);
    model.position.y = -MIDDLE * SCALE;
    side.group.clear();
    side.group.add(model);
    for (const [k, m] of side.mats) if (!keys.has(k)) { dropMaterial(m); side.mats.delete(k); }
    fresh.forEach((m, k) => side.mats.set(k, m));
    showParts(side);
    setWire(side.group, !!values.wire);
    if (first) { E.fit(); $("#v-hint").hidden = false; }
    cur.ready = true;
    $("#v-load").hidden = true;
    spin(side, false);
    drawHud();
    sharpen(side, signal);
  } catch (err) {
    if (id !== side.job || err?.name === "AbortError") return;
    console.error("operator load", err);
    spin(side, false);
    $("#v-load").hidden = true; // the error box (with "try again") must not be covered
    showError(t("err.wload", { e: err?.message ?? String(err) }));
  }
}
/** swaps the small textures on screen for the full size ones */
async function sharpen(side, signal) {
  if (navigator.connection?.saveData) return;
  const todo = [...side.mats.values()].filter((m) => !m.userData.full);
  const lane = async () => {
    for (let m; (m = todo.shift()) && !signal.aborted;) {
      try {
        const made = await loadTextures(m.userData.data, null, signal);
        setTextures(m, made); // not aborted, so the material is still on screen
        m.userData.full = true;
      } catch (err) { if (!signal.aborted) console.warn("full size texture", err); } // the small one stays
    }
  };
  await Promise.all([lane(), lane(), lane(), lane()]);
}
function showParts(side) {
  const model = side.group?.children[0];
  if (model) for (const p of model.children) p.visible = !side.look.off.includes(p.name);
}

function setWire(root, on) {
  root.traverse((o) => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.wireframe = on; });
}
function drawHud() {
  if (!cur.entry || !cur.data) return;
  let tris = 0;
  sides[active].group?.traverseVisible((o) => { if (o.isMesh) tris += o.geometry.index.count / 3; });
  $("#v-hud").innerHTML = `<b>${fmtNum(tris)}</b> ${t("whud.tris")} &nbsp;·&nbsp; <b>${sides[active].mats.size}</b> ${t("whud.mats")} &nbsp;·&nbsp; <b>${fps.toFixed(0)}</b> ${t("hud.fps")}`;
}

// ---------- open, minimize, close ----------
function showViewer() {
  $("#viewer").hidden = false;
  $("#v-mini").hidden = true;
  document.body.style.overflow = "hidden";
  startLoop();
  E?.resize();
}
async function loadOperator(e) {
  cur.dataState = "loading";
  renderPanels();
  try {
    const r = await fetch(asset(`operators/${e.id}.json`), { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!r.ok) throw new Error(r.status === 429 ? t("err.busy") : `HTTP ${r.status}`);
    const data = await r.json();
    if (cur.entry !== e) return;
    cur.data = data;
    cur.dataState = "ok";
    checkLooks();
  } catch (err) {
    if (cur.entry !== e) return;
    console.error("operator data", err);
    cur.dataState = "err";
    $("#v-load").hidden = true;
    showError(t("err.wload", { e: err?.message ?? String(err) }));
  }
  renderPanels();
}
/** push: opening from the list adds a step to the history, so "back" leads to the list */
function open(e, push = true) {
  // from the list: the standard look, or as it was left; by an address: what the address says
  const setups = !push ? setupsFromHash() : e === cur.entry ? shownSides() : [bare()];
  if (push) history.pushState({ viewer: true }, "", setupsHash(e, setups));
  if (e === cur.entry) {
    showViewer();
    if (setupsHash(e, setups) !== setupsHash(e, shownSides())) {
      shownSides().forEach(remember);
      useSetups(setups);
      checkLooks();
      renderPanels();
      buildAll();
    }
    return;
  }
  shownSides().forEach(remember); // another operator: the designs of the one before go to the history
  sides.forEach(clearSide);
  dropPieces();
  cur.entry = e;
  second = false;
  useSetups(setups);
  cur.data = null;
  cur.ready = false;
  pack?.close();
  pack = openSkinPack(e.id, asset, drawCache, CACHE);
  query.u = query.h = "";
  reportCtx.operator = `${e.name} (${e.id})`;
  reportCtx.error = "";
  $("#v-name").textContent = e.name;
  $("#v-ver").textContent = t(`o.side.${e.side}`);
  $("#load-name").textContent = e.name;
  $("#v-hint").hidden = true;
  $("#v-err").hidden = true;
  $("#v-load").hidden = false;
  setLoad(0, t("look.loading"));
  showViewer();
  buildAll();
}

// ---------- side by side: the same operator twice ----------
const copyLook = (l) => ({ ...l, off: [...l.off] });
function useSetups(list) {
  const looks = list.map((s) => copyLook(s.look));
  sides[0].look = looks[0];
  if (looks[1]) { sides[1].look = looks[1]; second = true; }
  else clearSide(sides[1]);
  active = 0;
  setSplit(!!looks[1]);
}
function setSplit(on) {
  const changed = split !== on;
  split = on;
  $("#viewer").classList.toggle("split", on);
  $("#v-split").classList.toggle("on", on);
  $("#v-split").setAttribute("aria-pressed", on);
  $("#v-sides").hidden = !on;
  if (changed && E) { E.resize(); E.fit(); }
}
function setActive(i) {
  if (!split || i === active) return;
  active = i;
  renderPanels();
  drawDesign();
}
$("#v-split").addEventListener("click", () => {
  if (!cur.entry) return;
  if (split) {
    // the edited one stays; the design of the other one comes back with the next side by side
    if (active === 1) sides.reverse();
    active = 0;
    clearSide(sides[1]);
    setSplit(false);
    renderPanels();
    updateAddress();
    return;
  }
  if (!second) { sides[1].look = copyLook(sides[0].look); second = true; }
  active = 1;
  setSplit(true);
  renderPanels();
  build();
});
document.querySelectorAll("#v-sides button").forEach((b, i) => b.addEventListener("click", () => setActive(i)));
const itemName = (x) => (x ? (x.std ? t("look.std") : x.name) + (x.no ? ` (${x.no})` : "") + (x.season ? ` · ${x.season}` : "") : "…");
/** what depends on the designs: names of the sides, save buttons, history */
function drawDesign() {
  document.querySelectorAll("#v-sides button").forEach((b, i) => {
    b.setAttribute("aria-pressed", i === active);
    b.innerHTML = `<b>${"AB"[i]}</b> ${esc(itemName(uniformOf(sides[i].look)))}${i === active ? ` <small>${t("side.edit")}</small>` : ""}`;
  });
  const hash = cur.entry ? setupHash(cur.entry, cur) : "", saved = past.some((h) => h.hash === hash);
  document.querySelectorAll(".save-design").forEach((b) => {
    b.disabled = saved || !canSave(sides[active]);
    b.textContent = t(saved ? "hist.saved" : "hist.save");
  });
  renderHistory();
}
// panels start below the buttons, also when those need two rows
new ResizeObserver(([x]) => $("#viewer").style.setProperty("--v-top", `${x.target.offsetHeight}px`)).observe($(".v-top"));

let leaving = false; // history.back() takes a moment: a second Esc must not go back twice
function minimizeViewer() {
  if (!history.state?.viewer) { history.replaceState(null, "", viewUrl(view)); hideViewer(); return; } // came by a link
  if (leaving) return;
  leaving = true;
  history.back(); // popstate hides the viewer
}
function hideViewer() {
  leaving = false;
  stopLoop();
  $("#viewer").hidden = true;
  document.body.style.overflow = "";
  $("#mini-name").textContent = cur.entry?.name || "";
  $("#v-mini").hidden = !cur.entry;
}
function closeOperator() {
  shownSides().forEach(remember);
  stopLoop();
  sides.forEach(clearSide);
  dropPieces();
  cur.entry = cur.data = null;
  cur.ready = false;
  pack?.close();
  pack = null;
  $("#v-mini").hidden = true;
  drawDesign();
}
$("#v-close").addEventListener("click", minimizeViewer);
$("#mini-open").addEventListener("click", () => { if (cur.entry) open(cur.entry); });
$("#mini-close").addEventListener("click", closeOperator);
$("#v-reset").addEventListener("click", () => E?.fit());
$("#v-report").addEventListener("click", openReport);
$("#v-link").addEventListener("click", async () => {
  if (!cur.entry) return;
  try {
    await navigator.clipboard.writeText(`${location.origin}${location.pathname}${setupsHash(cur.entry, shownSides())}`);
    const b = $("#v-link");
    b.textContent = t("v.copied");
    setTimeout(() => { b.textContent = t("v.link"); }, 1600);
  } catch { showError(t("err.copy"), false); }
});

// side panels: one at a time
document.querySelectorAll("[data-panel]").forEach((b) => b.addEventListener("click", () => {
  const show = $("#" + b.dataset.panel).hidden;
  document.querySelectorAll("[data-panel]").forEach((o) => {
    const on = show && o === b;
    $("#" + o.dataset.panel).hidden = !on;
    o.classList.toggle("on", on);
  });
}));

// keys while the viewer is open (not while typing in a panel or the report form)
window.addEventListener("keydown", (e) => {
  if ($("#viewer").hidden || $("#report").open || e.target.closest?.("input, select, textarea")) return;
  if (e.key === "Escape") { minimizeViewer(); return; }
  if (!E) return;
  if (e.key === "Home" || e.key.toLowerCase() === "r") { e.preventDefault(); E.fit(); }
  if (e.key === "+" || e.key === "=" || e.key === "-") {
    e.preventDefault();
    const { camera, controls, THREE } = E;
    const dir = camera.position.clone().sub(controls.target).multiplyScalar(e.key === "-" ? 1.12 : 0.89);
    camera.position.copy(controls.target).add(dir.setLength(THREE.MathUtils.clamp(dir.length(), controls.minDistance, controls.maxDistance)));
  }
});

// ---------- uniform, headgear, parts ----------
const query = { u: "", h: "" };
/** drops what is in a link but not (any more) in the data */
function checkLooks() {
  if (!cur.data) return;
  for (const { look } of sides) {
    if (look.u && (!byId("uniforms", look.u) || look.u === cur.data.uniforms[0].id)) look.u = "";
    if (look.h && !byId("heads", look.h)) look.h = "";
    const keys = partsOf(look).map((p) => p.key);
    look.off = look.off.filter((k) => keys.includes(k));
  }
}
function change(kind, id) {
  const { look } = sides[active], before = headOf(look);
  look[kind] = kind === "u" && id === cur.data.uniforms[0].id ? "" : id;
  // parts are counted per piece of clothing: another one starts complete
  look.off = look.off.filter((k) => (k[0] === "u" ? kind !== "u" : headOf(look) === before));
  renderPanels();
  build();
}
const rarity = (x) => (x?.rarity ? t(`rarity.${x.rarity}`) : "");
function optionsHtml(kind) {
  const list = kind === "u" ? cur.data.uniforms : cur.data.heads, { look } = sides[active];
  const value = kind === "u" ? uniformOf(look).id : look.h, q = query[kind].toLowerCase();
  const option = (id, label) => `<option value="${esc(id)}"${id === value ? " selected" : ""}>${esc(label)}</option>`;
  return (kind === "h" ? option("", t("look.match")) : "")
    + list.filter((x) => x.id === value || `${itemName(x)} ${rarity(x)}`.toLowerCase().includes(q)).map((x) => option(x.id, itemName(x))).join("");
}
function drawResets() {
  const { look } = sides[active];
  $("#look-reset").disabled = !look.u && !look.h && !look.off.length;
  $("#part-reset").disabled = !look.off.length;
}
function renderPanels() {
  const body = $("#look-body"), parts = $("#part-list"), { look } = sides[active];
  drawResets();
  if (!cur.data) { body.innerHTML = parts.innerHTML = cur.dataState === "err" ? "" : `<p class="p-note">${t("look.loading")}</p>`; return; }
  const u = uniformOf(look), h = headOf(look);
  const row = (kind, name, list, item, note) => `<label class="row wide"><span>${t(name)} <small>${fmtNum(list.length)}</small></span>
      <input type="search" data-q="${kind}" placeholder="${esc(t("skin.search"))}" value="${esc(query[kind])}">
      <select data-pick="${kind}">${optionsHtml(kind)}</select>
      <small>${esc([kind === "h" && !look.h && itemName(item), rarity(item)].filter(Boolean).join(" · "))}</small>${note ? `<small>${t(note)}</small>` : ""}</label>`;
  body.innerHTML = row("u", "look.uniform", cur.data.uniforms, u)
    + (cur.data.heads.length ? row("h", "look.head", cur.data.heads, h, !look.h && !u.std && !matching(u) ? "look.nomatch" : "") : "")
    + `<p class="p-note" id="pack-state" hidden></p>`;
  for (const i of body.querySelectorAll("[data-q]")) i.addEventListener("input", () => { query[i.dataset.q] = i.value; body.querySelector(`[data-pick=${i.dataset.q}]`).innerHTML = optionsHtml(i.dataset.q); });
  for (const s of body.querySelectorAll("[data-pick]")) s.addEventListener("change", () => { const k = s.dataset.pick; change(k, s.value); $(`[data-pick=${k}]`)?.focus(); });
  parts.innerHTML = partsOf(look).map((p) => `<label class="row check"><span>${esc(t(`parts.${p.key[0]}`, { n: p.n }))}</span><input type="checkbox" data-part="${p.key}"${look.off.includes(p.key) ? "" : " checked"}></label>`).join("");
  for (const c of parts.querySelectorAll("input")) c.addEventListener("change", () => {
    look.off = c.checked ? look.off.filter((k) => k !== c.dataset.part) : [...look.off, c.dataset.part];
    partsChanged();
  });
  drawCache();
}
function partsChanged() {
  drawResets();
  showParts(sides[active]);
  updateAddress();
}
$("#part-reset").addEventListener("click", () => { sides[active].look.off = []; renderPanels(); partsChanged(); });
$("#look-reset").addEventListener("click", () => { sides[active].look = bare().look; query.u = query.h = ""; renderPanels(); build(); });
/** how many of the operator's textures are loaded ahead */
function drawCache() {
  const el = $("#pack-state");
  if (!el) return;
  const p = pack?.progress() ?? 0;
  el.hidden = !p;
  el.textContent = p >= 1 ? t("look.cached") : t("look.caching", { p: Math.floor(p * 100) });
}

// ---------- history: designs saved by hand, or left behind for another operator ----------
const HISTORY_MAX = 10;
let past = []; // newest first: { id, name: the operator; label: its uniform, "" = standard; head; hash: the whole design }
function readHistory() {
  try {
    const list = JSON.parse(localStorage.getItem("operatorHistory") || "[]");
    past = (Array.isArray(list) ? list : []).filter((h) => h && typeof h.hash === "string" && h.hash[0] === "#" && h.name && typeof h.label === "string").slice(0, HISTORY_MAX);
  } catch { /* storage blocked: only for this visit */ }
}
function saveHistory() {
  try { localStorage.setItem("operatorHistory", JSON.stringify(past)); } catch { /* storage blocked */ }
  drawDesign();
}
/** not the standard look, and its names are known */
const canSave = (side) => !!cur.entry && !!cur.data && setupHash(cur.entry, side) !== setupHash(cur.entry, bare());
/** puts a design on top of the history; one that is in it already moves up */
function remember(side) {
  if (!canSave(side)) return;
  const e = cur.entry, hash = setupHash(e, side);
  readHistory(); // another tab may have added some
  past = [{ id: e.id, name: e.name, label: side.look.u ? itemName(uniformOf(side.look)) : "", head: side.look.h ? itemName(headOf(side.look)) : "", hash }, ...past.filter((h) => h.hash !== hash)].slice(0, HISTORY_MAX);
  saveHistory();
}
document.querySelectorAll(".save-design").forEach((b) => b.addEventListener("click", () => remember(sides[active])));
function historyButtons(box) {
  box.innerHTML = "";
  for (const h of past) {
    const b = document.createElement("button"), off = setupsFromHash(h.hash)[0].look.off.length;
    b.type = "button";
    b.className = "hist";
    if (cur.entry && setupHash(cur.entry, cur) === h.hash) b.setAttribute("aria-current", "true");
    b.innerHTML = `<b>${esc(h.label || t("look.std"))}</b><span>${esc([h.name, h.head && `${t("look.head")}: ${h.head}`, off && t("parts.off", { n: off })].filter(Boolean).join(" · "))}</span>`;
    b.addEventListener("click", () => openSetup(h.hash));
    box.appendChild(b);
  }
}
function renderHistory() {
  $("#hist-note").textContent = t(past.length ? "hist.otext" : "hist.onone", { n: HISTORY_MAX });
  $("#hist-clear").hidden = !past.length;
  historyButtons($("#hist-list"));
  // the same on the start of the list, so it is there without opening an operator first
  const box = $("#recent");
  box.hidden = !!view || !past.length || listState !== "ok" || !!$("#search").value.trim();
  historyButtons($("#recent-list"));
}
$("#hist-clear").addEventListener("click", () => { past = []; saveHistory(); });
readHistory();

// ---------- view settings ----------
const SETTINGS = [
  { k: "rotate", check: true, v: 0 },
  { k: "wire", check: true, v: 0 },
  { k: "light", check: true, v: 0 },
  { k: "exposure", min: 0.1, max: 2.5, step: 0.01, v: 0.6 },
  { k: "env", min: 0, max: 2, step: 0.05, v: 1 },
  { k: "fov", min: 20, max: 70, step: 1, v: 32 },
  { k: "res", min: 0.5, max: 1, step: 0.05, v: 1 },
];
const values = Object.fromEntries(SETTINGS.map((s) => [s.k, s.v]));
try { Object.assign(values, JSON.parse(localStorage.getItem("operatorView") || "{}")); } catch { /* storage blocked */ }
const saveSettings = () => {
  try { localStorage.setItem("operatorView", JSON.stringify(values)); } catch { /* storage blocked */ }
  updateSetReset();
};
const updateSetReset = () => { $("#set-reset").disabled = SETTINGS.every((s) => +values[s.k] === s.v); };
$("#set-reset").addEventListener("click", () => {
  for (const s of SETTINGS) values[s.k] = s.v;
  applySettings();
  saveSettings();
  buildSettings();
});

function applySettings() {
  $("#viewer").classList.toggle("light", !!values.light);
  if (!E) return;
  E.controls.autoRotate = !!values.rotate;
  E.renderer.toneMappingExposure = +values.exposure * (values.light ? 0.9 : 1);
  E.scene.environmentIntensity = +values.env;
  if (E.camera.fov !== +values.fov) { E.camera.fov = +values.fov; E.camera.updateProjectionMatrix(); }
  setWire(E.group, !!values.wire);
  E.resize();
}

function buildSettings() {
  const list = $("#set-list");
  list.innerHTML = "";
  const fmt = (v, step) => (+v).toFixed(step < 0.01 ? 3 : step < 1 ? 2 : 0);
  for (const s of SETTINGS) {
    const row = document.createElement("label");
    row.className = "row" + (s.check ? " check" : "");
    const name = `<span>${t("wset." + s.k)}</span>`;
    if (s.check) {
      row.innerHTML = `${name}<input type="checkbox"${values[s.k] ? " checked" : ""}>`;
      row.querySelector("input").addEventListener("change", (e) => { values[s.k] = e.target.checked ? 1 : 0; applySettings(); saveSettings(); });
    } else {
      row.innerHTML = `${name}<input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${values[s.k]}"><output>${fmt(values[s.k], s.step)}</output>`;
      const out = row.querySelector("output");
      row.querySelector("input").addEventListener("input", (e) => { values[s.k] = +e.target.value; out.textContent = fmt(values[s.k], s.step); applySettings(); saveSettings(); });
    }
    list.appendChild(row);
  }
  updateSetReset();
}

// ---------- start ----------
onLang(() => {
  showGlWarn();
  renderList();
  buildSettings();
  renderPanels();
  drawDesign();
  drawHud();
  refreshReport();
  if (cur.entry) $("#v-ver").textContent = t(`o.side.${cur.entry.side}`);
});
applyLang();
applySettings();
loadCatalog();
setupReport({ t, context: () => ({ ...reportCtx }) });
