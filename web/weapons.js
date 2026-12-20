// Siege Explorer weapon viewer: weapon and charm list, full-screen 3D view with attachments,
// skins and charms. Works like the map page (list → viewer that can be minimized), but draws
// with three.js and WebGL 2. The 3D part is adapted from the Siege Vault viewer
// (app/viewer.tsx, app/customization.tsx, app/skin-materials.ts).
import { t, applyLang, onLang, getLang } from "./lang.js";
import { setupReport, refreshReport, openReport } from "./report.js";
import { WEAPON_ASSETS } from "./weapons-config.js";
import { CLASSES, CLASS_COVER, classOf } from "./weapons-classes.js";
import { initSkinCache, openSkinPack } from "./skin-cache.js";

const $ = (s) => document.querySelector(s);
// the weapon repo on GitHub: weapons.json pins it to one commit; without it the main branch
let ROOT = new URL(WEAPON_ASSETS, location.href);
async function findRoot() {
  let commit = "";
  try {
    const r = await fetch("weapons.json", { cache: "no-cache" });
    if (r.ok) { const j = await r.json(); if (j.base) { ROOT = new URL(j.base, location.href); commit = j.commit || ""; } }
  } catch { /* use the branch */ }
  await initSkinCache(commit);
}
/** "/assets/models/x.glb" in the catalog → a file under the asset root */
const asset = (p) => new URL(String(p).replace(/^\/?assets\//, ""), ROOT).href;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtNum = (n) => new Intl.NumberFormat(getLang()).format(n);
const fmtMB = (n) => (n / 1048576).toLocaleString(getLang(), { maximumFractionDigits: 2 });
const seasonLabel = (s) => (!s || s === "Aktuell" ? t("w.current") : s);
const reportCtx = { weapon: "", error: "" };

// ---------- WebGL support ----------
const hasWebGL2 = (() => { try { return !!document.createElement("canvas").getContext("webgl2"); } catch { return false; } })();
function showGlWarn() { const w = $("#gl-warn"); w.hidden = hasWebGL2; if (!hasWebGL2) w.textContent = t("err.webgl"); }

// ---------- list ----------
let entries = [];
let charms = [];
let listState = "loading"; // loading | ok | off
let showAll = false;
const CHARM_LIMIT = 120;
// what the list shows: "" = the classes, a weapon class, or "charm". In the address as ?class=…
let view = "";
const readView = () => { const c = new URLSearchParams(location.search).get("class") || ""; return c === "charm" || CLASSES.includes(c) ? c : ""; };
const viewUrl = (v) => location.pathname + (v ? `?class=${v}` : "");
const viewOf = (e) => (e.type === "charm" ? "charm" : classOf(e.id));
// Links: #<id>&<slot>=<attachment>&skin=<weapon skin>&skin.<slot>=<attachment skin>&charm=<charm>,
// only what differs from the bare weapon. Side by side adds &vs=<the same for the second one>.
const entryFromHash = () => {
  let id = "";
  try { id = decodeURIComponent(location.hash.slice(1).split("&")[0]); } catch { /* not one of ours */ }
  return entries.find((x) => x.id === id);
};
/** the setup in the address; what this weapon does not have is left out (skins: see checkSkins) */
function readSetup(e, query) {
  const p = new URLSearchParams(query);
  const att = {}, parts = {};
  if (e.type !== "weapon") return { att, skin: { weaponId: "", parts, charmId: "" } };
  for (const g of e.attachments || []) {
    const id = p.get(g.slot);
    if (id && id !== g.defaultId && g.options.some((o) => o.id === id)) att[g.slot] = id;
  }
  for (const [k, v] of p) if (k.startsWith("skin.") && v) parts[k.slice(5)] = v;
  const charmId = p.get("charm") || "";
  return { att, skin: { weaponId: p.get("skin") || "", parts, charmId: e.charmMount && charms.some((c) => c.id === charmId) ? charmId : "" } };
}
const hashQuery = (hash) => hash.slice(1).split("&").slice(1).join("&");
/** one setup, or two for side by side */
function setupsFromHash(e, hash = location.hash) {
  const query = hashQuery(hash), vs = new URLSearchParams(query).get("vs");
  return [query, ...(vs !== null && e.type === "weapon" ? [vs] : [])].map((q) => readSetup(e, q));
}
const setupsHash = (e, list) => setupHash(e, list[0]) + (list[1] ? `&vs=${encodeURIComponent(hashQuery(setupHash(e, list[1])))}` : "");
function setupHash(e, { att, skin }) {
  const p = new URLSearchParams();
  for (const g of e.attachments || []) if (att[g.slot] && att[g.slot] !== g.defaultId) p.set(g.slot, att[g.slot]);
  if (skin.weaponId) p.set("skin", skin.weaponId);
  for (const slot of Object.keys(skin.parts).sort()) if (skin.parts[slot]) p.set(`skin.${slot}`, skin.parts[slot]);
  if (skin.charmId) p.set("charm", skin.charmId);
  const s = p.toString();
  return `#${encodeURIComponent(e.id)}${s ? `&${s}` : ""}`;
}
/** opens a saved design (an address part made by setupHash): over the list, or in the open viewer.
 *  The weapon that is open takes it over on the side that is being edited */
function openSetup(hash) {
  const id = decodeURIComponent(hash.slice(1).split("&")[0]);
  const e = entries.find((x) => x.id === id);
  if (!e) return;
  if (!$("#viewer").hidden && e === cur.entry) {
    const side = sides[active];
    if (setupHash(e, side) === hash) return;
    remember(side);
    Object.assign(side, setupsFromHash(e, hash)[0]);
    checkSkins();
    renderAttachments();
    renderSkins();
    skinsLate = cur.customState === "loading";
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
  showAll = false;
  $("#search").value = "";
  $("#season").value = "";
  renderList();
}
function goView(v) {
  history.pushState(null, "", viewUrl(v));
  setView(v);
  $("#weapons").scrollIntoView();
}

async function loadCatalog() {
  try {
    await findRoot();
    const r = await fetch(asset("catalog.json"), { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!r.ok) throw new Error(r.status === 429 ? t("err.busy") : `HTTP ${r.status}`);
    const c = await r.json();
    if (!Array.isArray(c.entries) || !c.entries.length) throw new Error("empty catalog");
    entries = c.entries;
    charms = entries.filter((e) => e.type === "charm").sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true }));
    listState = "ok";
  } catch (err) {
    console.error("weapon catalog", err);
    listState = "off";
  }
  // a shared link (#id) opens that weapon at once, with its class behind it
  const e = entryFromHash();
  view = readView() || (e ? viewOf(e) : "");
  renderList();
  if (e) open(e, false);
}
// back and forward: classes ↔ weapons of a class ↔ viewer (also fires for a changed #id)
window.addEventListener("popstate", () => {
  const e = entryFromHash();
  if (e) { open(e, false); return; }
  if (!$("#viewer").hidden) hideViewer();
  if (readView() !== view) setView(readView());
});

function seasonOrder(s) { const m = /^Y(\d+)S(\d+)$/.exec(s || ""); return m ? +m[1] * 100 + +m[2] : 1e6; } // "Aktuell" first

function renderList() {
  renderHistory();
  const state = $("#list-state");
  state.hidden = listState === "ok";
  state.textContent = t(listState === "off" ? "w.off" : "w.loading");
  const q = $("#search").value.trim().toLowerCase();
  const cat = view === "charm" ? "charm" : "weapon";
  $("#lib-title").textContent = t(view === "charm" ? "w.cat.charm" : view ? `w.class.${view}` : "w.classes");
  $("#lib-back").hidden = !view;
  $("#w-stats").textContent = listState === "ok" ? t("w.stats", { w: fmtNum(entries.length - charms.length), c: fmtNum(charms.length) }) : "";
  // season filter: charms only
  const sel = $("#season");
  sel.hidden = cat !== "charm";
  const curSeason = sel.value;
  const seasons = [...new Set(charms.map((e) => e.season))].sort((a, b) => seasonOrder(b) - seasonOrder(a));
  sel.innerHTML = `<option value="">${t("lib.all")}</option>` + seasons.map((s) => `<option value="${esc(s)}"${s === curSeason ? " selected" : ""}>${esc(seasonLabel(s))}</option>`).join("");
  const season = cat === "charm" ? sel.value : "";
  if (!view && !q) { renderClasses(); return; }
  // searching on the class page looks through all weapons
  let list = entries.filter((e) => e.type === cat && (!view || viewOf(e) === view) && (!season || e.season === season) && (!q || `${e.name} ${e.id} ${seasonLabel(e.season)}`.toLowerCase().includes(q)));
  list.sort((a, b) => (cat === "charm" ? seasonOrder(b.season) - seasonOrder(a.season) : 0) || a.name.localeCompare(b.name, "en", { numeric: true }));
  const more = $("#show-all");
  more.hidden = list.length <= CHARM_LIMIT;
  if (!more.hidden) {
    more.textContent = showAll ? t("w.showless") : t("w.showall", { n: fmtNum(list.length) });
    if (!showAll) list = list.slice(0, CHARM_LIMIT);
  }
  const box = $("#grid");
  box.innerHTML = list.length || listState !== "ok" ? "" : `<p class="empty">${t("w.nomatch")}</p>`;
  // weapons in one block, charms one block per season
  let group = null, tiles = null;
  for (const e of list) {
    const g = cat === "charm" ? e.season : "all";
    if (g !== group) {
      group = g;
      const sec = document.createElement("section");
      sec.className = "season";
      sec.innerHTML = `${cat === "charm" ? `<h3>${esc(seasonLabel(e.season))}</h3>` : ""}<div class="tiles"></div>`;
      tiles = sec.lastElementChild;
      box.appendChild(sec);
    }
    const b = document.createElement("button");
    b.type = "button";
    b.className = "map weapon pic";
    b.innerHTML = `${cat === "weapon" ? previewHtml(e.id) : charmHtml(e.id)}<b>${esc(e.name)}</b><span>${esc(t("w.tris", { n: fmtNum(e.triangles) }))} · ${fmtMB(e.bytes)} MB</span>`;
    b.addEventListener("click", () => open(e));
    tiles.appendChild(b);
  }
  placeCells(box);
  hideBrokenPreviews(box);
  if (cat === "charm" && !charmSheets) loadCharmSheets();
}

// Charm pictures: sheets of 48 (made by weapons-previews.ts), one <img> per charm that shows its cell.
let charmSheets = null; // { cols, rows, cell: id → number }
let charmSheetsLoad = null;
function loadCharmSheets() {
  if (listState !== "ok") return;
  charmSheetsLoad ??= fetch(asset("previews/charms.json"), { credentials: "omit", referrerPolicy: "no-referrer" })
    .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
    .then((j) => { charmSheets = { cols: j.cols, rows: j.rows, cell: new Map(j.ids.map((id, i) => [id, i])) }; if (view === "charm") renderList(); })
    .catch((err) => { console.warn("charm pictures", err); charmSheetsLoad = null; }); // icons stay; next time again
}
function charmHtml(id) {
  const n = charmSheets?.cell.get(id);
  if (n === undefined) return CHARM_ICON;
  const { cols, rows } = charmSheets, c = n % (cols * rows);
  return `<span class="cell"><img src="${esc(asset(`previews/charms-${Math.floor(n / (cols * rows))}.webp`))}" data-x="${c % cols}" data-y="${Math.floor(c / cols)}" alt="" loading="lazy" decoding="async" crossorigin="anonymous" referrerpolicy="no-referrer"></span>`;
}
/** set by script: the page's CSP may not allow style attributes */
function placeCells(box) {
  for (const i of box.querySelectorAll(".cell img")) {
    i.style.width = `${charmSheets.cols * 100}%`;
    i.style.height = `${charmSheets.rows * 100}%`;
    i.style.left = `${-100 * i.dataset.x}%`;
    i.style.top = `${-100 * i.dataset.y}%`;
  }
}

/** side view of a weapon (made by weapons-previews.ts) */
const previewHtml = (id) => `<img src="${esc(asset(`previews/${id}.webp`))}" width="560" height="280" alt="" loading="lazy" decoding="async" crossorigin="anonymous" referrerpolicy="no-referrer">`;
/** GitHub drops a request now and then: try again twice before a picture stays away */
const hideBrokenPreviews = (box) => box.querySelectorAll("img").forEach((i) => {
  let tries = 0;
  i.addEventListener("error", () => {
    i.style.visibility = "hidden";
    if (tries++ < 2) setTimeout(() => { if (i.isConnected) i.src = i.src; }, 1500 * tries);
  });
  i.addEventListener("load", () => { i.style.visibility = ""; });
});
const CHARM_ICON = `<svg viewBox="0 0 112 56" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="56" cy="7" r="4"/><path d="M56 11v10M42 28l14-7 14 7v15l-14 8-14-8zM42 28l14 8 14-8M56 36v15"/></svg>`;

/** the start of the list: one tile per weapon class, and the charms */
function renderClasses() {
  $("#show-all").hidden = true;
  const box = $("#grid");
  box.innerHTML = "";
  if (listState !== "ok") return;
  const tiles = document.createElement("div");
  tiles.className = "tiles classes";
  for (const c of [...CLASSES, "charm"]) {
    const list = entries.filter((e) => viewOf(e) === c);
    if (!list.length) continue;
    const charm = c === "charm";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "map weapon pic";
    b.innerHTML = `${charm ? CHARM_ICON : previewHtml(CLASS_COVER[c] ?? list[0].id)}<b>${esc(t(charm ? "w.cat.charm" : `w.class.${c}`))}</b><span>${esc(t(charm ? "w.ncharms" : "w.nweapons", { n: fmtNum(list.length) }))}</span>`;
    b.addEventListener("click", () => goView(c));
    tiles.appendChild(b);
  }
  box.appendChild(tiles);
  hideBrokenPreviews(box);
}
$("#lib-back").addEventListener("click", () => goView(""));
$("#season").addEventListener("change", () => { showAll = false; renderList(); });
$("#search").addEventListener("input", renderList);
$("#show-all").addEventListener("click", () => { showAll = !showAll; renderList(); if (!showAll) $("#weapons").scrollIntoView(); });

// ---------- 3D engine (three.js, loaded on first use) ----------
let E = null;

function disposeModel(root) {
  const geometries = new Set(), materials = new Set(), textures = new Set();
  root.traverse((o) => {
    if (!o.isMesh) return;
    geometries.add(o.geometry);
    for (const m of [o.material, o.userData.plain ?? []].flat(2)) {
      materials.add(m);
      for (const v of Object.values(m)) if (v && v.isTexture) textures.add(v);
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((tx) => { tx.dispose(); tx.source?.data?.close?.(); });
}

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
  controls.minDistance = 1.3; controls.maxDistance = 14; controls.maxPolarAngle = Math.PI * 0.94;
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
    controls.target.set(0, -0.05, 0);
    const d = Math.max(4.5, 3.7 / Math.max(0.48, camera.aspect)) * (32 / camera.fov);
    camera.position.set(d * 0.18, d * 0.15, d);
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
    // a panel that opens makes both halves narrower: the weapons stay as wide as before in them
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
    if (!split) return; // side by side: the touched weapon is the one to edit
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
async function loadGLB(url, signal, onBytes) {
  const buffer = await fetchBytes(url, signal, onBytes);
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError");
  const failed = [];
  const manager = new E.THREE.LoadingManager();
  manager.onError = (u) => failed.push(u);
  const gltf = await new E.Loader(manager).parseAsync(buffer, new URL(".", url).href);
  if (failed.length) { disposeModel(gltf.scene); throw new Error(`missing textures: ${failed.map((u) => u.split("/").pop()).join(", ")}`); }
  return gltf.scene;
}

// skins: materials and DDS textures are decoded in a worker, only the ones that are picked. The
// weapon's own skins come out of its skin pack (skin-cache.js), attachment skins are single files.
// Every skin is shown small (256 px) first, then its full size textures replace them (sharpen).
let skinPack = null;
function skinDecoder() {
  let worker = null, taskId = 0;
  const tasks = new Map();
  const stop = (err) => { worker?.terminate(); worker = null; tasks.forEach((task) => task.reject(err)); tasks.clear(); };
  return {
    decode(url, packed, hd) {
      if (!worker) {
        worker = new Worker(new URL("./vendor/skin-worker.js", import.meta.url), { type: "module" });
        worker.onmessage = ({ data }) => { const task = tasks.get(data.id); tasks.delete(data.id); if (data.error) task?.reject(new Error(data.error)); else task?.resolve(data.value); };
        worker.onerror = () => stop(new Error("skin textures could not be decoded"));
      }
      return new Promise((resolve, reject) => {
        const id = taskId++;
        tasks.set(id, { resolve, reject });
        worker.postMessage({ id, url: asset(url), root: ROOT.href, packed, hd }, packed?.files ? Object.values(packed.files).map((f) => f.buffer) : []);
      });
    },
    /** drops what is still loading, so nothing is decoded for a skin that is gone */
    cancel() { if (tasks.size) stop(new DOMException("Cancelled", "AbortError")); },
  };
}
const decoder = skinDecoder(); // full size textures have their own (side.hd), so they never hold up a swap
/** hd: the decoder for the full size textures, without it the small ones */
async function skinMaterial(url, signal, hd) {
  const { THREE } = E;
  let packed;
  if (hd) { const material = await skinPack?.material(url); packed = material && { material }; }
  else packed = await skinPack?.get(url);
  if (signal.aborted) throw new DOMException("Cancelled", "AbortError"); // another skin was picked meanwhile
  const value = await (hd || decoder).decode(url, packed, !!hd);
  const mat = new THREE.MeshStandardMaterial({ color: new THREE.Color(...value.color), metalness: value.metal, roughness: value.roughness, side: THREE.DoubleSide });
  for (const [kind, image] of Object.entries(value.images)) {
    const tx = new THREE.DataTexture(image.pixels, image.width, image.height, THREE.RGBAFormat);
    tx.colorSpace = kind === "albedo" ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    tx.flipY = false; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.generateMipmaps = true;
    tx.minFilter = THREE.LinearMipmapLinearFilter; tx.magFilter = THREE.LinearFilter; tx.anisotropy = 8; tx.needsUpdate = true;
    if (kind === "albedo") mat.map = tx;
    else if (kind === "normal") mat.normalMap = tx;
    else { mat.metalnessMap = tx; mat.roughnessMap = tx; mat.aoMap = tx; mat.aoMapIntensity = 0.7; }
  }
  return mat;
}
function disposeMaterial(m) { for (const v of Object.values(m)) if (v?.isTexture) v.dispose(); m.dispose(); }

/** paints the models with the chosen skins, or back to plain. The model's own materials are kept
 *  in userData.plain, so the skin of a model on screen can change without loading it again */
async function applySkins(roots, weapon, parts, signal, hd) {
  const meshes = [];
  for (const root of roots) root.traverse((mesh) => {
    if (!mesh.isMesh) return;
    mesh.userData.plain ??= mesh.material;
    let slot;
    for (let n = mesh; n && n !== root.parent; n = n.parent) if (n.userData.slot) { slot = n.userData.slot; break; }
    const skin = slot ? parts[slot] : weapon;
    const urls = [mesh.userData.plain].flat().map((m) => (!skin ? "" : (skin.materials.length === 1 ? skin.materials[0] : skin.materials[m.userData.sourceSurface || 0]) || ""));
    meshes.push({ mesh, urls });
  });
  const urls = [...new Set(meshes.flatMap((x) => x.urls).filter(Boolean))];
  const results = await Promise.allSettled(urls.map((u) => skinMaterial(u, signal, hd)));
  const failure = signal.aborted ? new DOMException("Cancelled", "AbortError") : results.find((r) => r.status === "rejected")?.reason;
  if (failure) { for (const r of results) if (r.status === "fulfilled") disposeMaterial(r.value); throw failure; }
  const loaded = new Map(urls.map((u, i) => [u, results[i].value]));
  const old = new Set();
  for (const { mesh, urls: u } of meshes) {
    const plain = [mesh.userData.plain].flat();
    for (const m of [mesh.material].flat()) if (!plain.includes(m)) old.add(m);
    const next = plain.map((m, i) => loaded.get(u[i]) ?? m);
    mesh.material = Array.isArray(mesh.userData.plain) ? next : next[0];
  }
  old.forEach(disposeMaterial);
}

/** swaps the small skin textures on screen for the full size ones (about 2.8 MB per skin) */
async function sharpen(models, cos, signal, hd) {
  if (!cos.weapon && !Object.keys(cos.parts).length || navigator.connection?.saveData) return;
  try {
    await applySkins(models, cos.weapon, cos.parts, signal, hd);
    setWire(E.group, !!values.wire);
  } catch (err) { if (!signal.aborted) console.warn("full size skin", err); } // the small one stays
}

// ---------- what is shown ----------
const bare = () => ({ att: {}, skin: { weaponId: "", parts: {}, charmId: "" } });
// One weapon, or the same one twice (side by side), each with its own design.
// shown: { key, models }, the files on screen, to tell whether only the skin changed
const newSide = () => ({ ...bare(), group: null, shown: null, job: 0, controller: null, busy: false, hd: skinDecoder() });
const sides = [newSide(), newSide()];
let split = false;
let active = 0; // the side the panels edit
let second = false; // the second side has a design of its own already (kept while side by side is off)
const shownSides = () => (split ? sides : sides.slice(0, 1));
/** the weapon in the viewer; stays loaded while minimized. att and skin are those of the edited side */
const cur = {
  entry: null, custom: null, customState: "", ready: false,
  get att() { return sides[active].att; }, set att(v) { sides[active].att = v; },
  get skin() { return sides[active].skin; }, set skin(v) { sides[active].skin = v; },
};
/** stops loading and takes the model off the screen; the design stays */
function clearSide(side) {
  side.job++;
  side.controller?.abort();
  side.hd.cancel();
  side.shown = null;
  if (side.group) { disposeModel(side.group); side.group.clear(); }
  spin(side, false);
}
/** the small note at the bottom, as long as one of the sides is loading */
function spin(side, on, text) {
  side.busy = on;
  $("#v-spin").hidden = !sides.some((s) => s.busy);
  if (text) $("#v-spin").textContent = text;
}

function cosmetics({ att, skin }) {
  const { custom } = cur;
  const weapon = custom?.weaponSkins.find((s) => s.id === skin.weaponId);
  const parts = {};
  if (custom) for (const [slot, id] of Object.entries({ ...custom.defaults, ...att })) {
    const avail = custom.attachmentSkins[id] || [];
    const explicit = avail.find((s) => s.id === skin.parts[slot]);
    const automatic = skin.parts[slot] !== "standard" && weapon?.family ? avail.find((s) => s.family === weapon.family) : undefined;
    const pick = explicit || automatic;
    if (pick) parts[slot] = pick;
  }
  const charm = charms.find((c) => c.id === skin.charmId);
  return { weapon, parts, charm };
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
  for (const side of shownSides()) if (cur.entry === e) await build(side);
}
/** (re)builds the model of a side; the old one stays on screen until the new one is ready */
async function build(side = sides[active]) {
  const id = ++side.job;
  updateAddress();
  side.controller?.abort();
  side.controller = new AbortController();
  side.hd.cancel();
  const signal = side.controller.signal;
  const a = cur.entry;
  const first = !cur.ready;
  $("#v-err").hidden = true;
  if (first) { $("#v-load").hidden = false; setLoad(0, t("load.webgl")); }
  else spin(side, true, t("load.model", { p: "…" }));
  try {
    await ensureEngine();
    if (id !== side.job) return;
    startLoop();
    const { THREE } = E, { group } = side;
    const chosen = (a.attachments || []).flatMap((slot) => {
      const o = slot.options.find((x) => x.id === side.att[slot.slot]);
      return o?.model && o.id !== slot.defaultId ? [{ slot: slot.slot, id: o.id, model: o.model }] : [];
    });
    const cos = cosmetics(side);
    const charm = a.type === "weapon" && a.charmMount && cos.charm?.charmBind ? cos.charm : undefined;
    const urls = [cos.weapon?.model || a.model, ...chosen.map((c) => c.model), ...(charm ? [charm.model] : [])].map(asset);
    const key = JSON.stringify([urls, cos.weapon?.attachmentTransform ?? null]);
    if (!first && side.shown?.key === key) {
      // same models, other skin: only the materials change
      $("#v-spin").textContent = t("load.skins");
      await applySkins(side.shown.models, cos.weapon, cos.parts, signal);
      setWire(E.group, !!values.wire);
      spin(side, false);
      sharpen(side.shown.models, cos, signal, side.hd);
      return;
    }
    let got = 0;
    const progress = () => {
      const p = `${fmtMB(got)} MB`;
      if (first) setLoad(Math.min(0.9, 0.1 + got / Math.max(a.bytes * 1.6, 1) * 0.8), t("load.model", { p }));
      else $("#v-spin").textContent = t("load.model", { p });
    };
    progress();
    const results = await Promise.allSettled(urls.map((u) => loadGLB(u, signal, (n) => { got += n; progress(); })));
    const failure = results.find((r) => r.status === "rejected");
    if (id !== side.job || failure) {
      for (const r of results) if (r.status === "fulfilled") disposeModel(r.value);
      if (failure && id === side.job) throw failure.reason;
      return;
    }
    const models = results.map((r) => r.value);
    const charmModel = charm ? models.pop() : undefined;
    const dropAll = () => { models.forEach(disposeModel); if (charmModel) disposeModel(charmModel); };
    try {
      if (cos.weapon || Object.keys(cos.parts).length) {
        if (first) setLoad(0.92, t("load.skins")); else $("#v-spin").textContent = t("load.skins");
        await applySkins(models, cos.weapon, cos.parts, signal);
      }
      if (id !== side.job) { dropAll(); return; }
    } catch (err) { dropAll(); throw err; }

    const model = new THREE.Group();
    model.add(models[0]);
    model.rotation.y = a.type === "weapon" ? -Math.PI / 2 : Math.PI / 2;
    model.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3());
    const max = Math.max(size.x, size.y, size.z);
    if (!Number.isFinite(max) || max <= 0) { dropAll(); throw new Error("empty model"); }
    const center = box.getCenter(new THREE.Vector3()), scale = (a.type === "weapon" ? 3 : 2) / max;
    // sized by the bare weapon, so a new muzzle or optic never moves it or resets the camera
    models[0].traverse((n) => { if (chosen.some((c) => c.slot === n.userData.slot)) n.visible = false; });
    const align = cos.weapon?.attachmentTransform ? new THREE.Matrix4().fromArray(cos.weapon.attachmentTransform) : new THREE.Matrix4();
    for (const att of models.slice(1)) { att.applyMatrix4(align); model.add(att); }
    if (charmModel && charm) {
      // exported charms already hang down the Y axis; their bind rotation belongs to the rig
      const rot = model.rotation.y;
      model.rotation.y = 0; model.updateMatrixWorld(true);
      const body = new THREE.Box3().setFromObject(models[0]);
      const cb = new THREE.Box3().setFromObject(charmModel);
      const anchor = new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().fromArray(a.charmMount)).applyMatrix4(align);
      // find the receiver surface at the socket, so the ring does not sit inside it
      const cs = cb.getSize(new THREE.Vector3());
      const ray = new THREE.Raycaster(); ray.ray.direction.set(1, 0, 0);
      const surfaces = [];
      for (const h of [0, 0.5, 1]) for (const w of [-0.5, 0, 0.5]) {
        ray.ray.origin.set(body.min.x - 0.1, anchor.y - cs.y * h, anchor.z + cs.z * w);
        const hit = ray.intersectObject(models[0], true).find((x) => x.object.visible);
        if (hit) surfaces.push(hit.point.x);
      }
      anchor.x = Math.min(anchor.x, (surfaces.length ? Math.min(...surfaces) : body.min.x) - 0.0015);
      charmModel.position.set(anchor.x - cb.max.x, anchor.y - cb.max.y, anchor.z - (cb.min.z + cb.max.z) / 2);
      model.rotation.y = rot;
      model.add(charmModel);
    }
    model.scale.setScalar(scale);
    model.position.copy(center).multiplyScalar(-scale);
    setWire(model, !!values.wire);
    disposeModel(group); group.clear(); group.add(model);
    if (first) E.fit();
    // a long suppressor can stick out of a pistol's frame: step back only as far as needed
    if (chosen.length || charm) E.keepInView();
    side.shown = { key, models };
    cur.ready = true;
    $("#v-load").hidden = true;
    spin(side, false);
    if (first) $("#v-hint").hidden = false;
    drawHud();
    sharpen(models, cos, signal, side.hd);
  } catch (err) {
    if (id !== side.job || err?.name === "AbortError") return;
    console.error("weapon load", err);
    spin(side, false);
    const msg = t("err.wload", { e: err?.message ?? String(err) });
    $("#v-load").hidden = true; // the error box (with "try again") must not be covered
    showError(msg);
  }
}

function setWire(root, on) {
  root.traverse((o) => { if (o.isMesh) for (const m of Array.isArray(o.material) ? o.material : [o.material]) m.wireframe = on; });
}

function drawHud() {
  const a = cur.entry;
  if (!a) return;
  $("#v-hud").innerHTML = `<b>${fmtNum(a.triangles)}</b> ${t("whud.tris")} &nbsp;·&nbsp; <b>${a.materials}</b> ${t("whud.mats")}
    &nbsp;·&nbsp; <b>${fmtMB(a.bytes)}</b> ${t("whud.size")} &nbsp;·&nbsp; <b>${fps.toFixed(0)}</b> ${t("hud.fps")}`;
}

// ---------- open, minimize, close ----------
function showViewer() {
  $("#viewer").hidden = false;
  $("#v-mini").hidden = true;
  document.body.style.overflow = "hidden";
  startLoop();
  E?.resize();
}

let skinsLate = false; // skins were chosen (history, link) before the skin list was there
/** push: opening from the list adds a step to the history, so "back" leads to the list */
async function open(e, push = true) {
  // from the list: the bare weapon, or as it was left; by an address: what the address says
  const setups = !push ? setupsFromHash(e) : e === cur.entry ? shownSides() : [bare()];
  if (push) history.pushState({ viewer: true }, "", setupsHash(e, setups));
  if (e === cur.entry) {
    showViewer();
    if (setupsHash(e, setups) !== setupsHash(e, shownSides())) {
      shownSides().forEach(remember);
      useSetups(setups);
      checkSkins();
      renderAttachments();
      renderSkins();
      skinsLate = cur.customState === "loading" && hasSkins();
      buildAll();
    }
    return;
  }
  shownSides().forEach(remember); // another weapon: the designs of the one before go to the history
  sides.forEach(clearSide);
  skinsLate = false;
  cur.entry = e;
  second = false;
  useSetups(setups);
  cur.custom = null;
  cur.customState = "";
  cur.ready = false;
  skinPack?.close();
  skinPack = null;
  skinQuery = ""; charmQuery = "";
  reportCtx.weapon = `${e.name} (${e.type}, ${e.id})`;
  reportCtx.error = "";
  $("#v-name").textContent = e.name;
  $("#v-ver").textContent = e.type === "charm" ? `${t("w.cat.charm")} · ${seasonLabel(e.season)}` : "";
  $("#load-name").textContent = e.name;
  $("#v-hint").hidden = true;
  const weapon = e.type === "weapon";
  $("#v-att-btn").hidden = !weapon;
  $("#v-skins-btn").hidden = !weapon;
  $("#v-split").hidden = !weapon;
  if (!weapon) closePanels(["v-att", "v-skins"]);
  showViewer();
  renderAttachments();
  renderSkins();
  const customization = weapon ? loadCustomization(e) : null;
  if (weapon && e.customization) skinPack = openSkinPack(e.id, asset, drawSkinCache);
  if (hasSkins()) { // a link with skins: they need the skin list first
    $("#v-load").hidden = false;
    setLoad(0, t("skin.loading"));
    await customization;
    if (cur.entry !== e) return; // closed, or another one opened
  }
  buildAll();
}

// ---------- side by side: the same weapon twice ----------
function useSetups(list) {
  Object.assign(sides[0], list[0]);
  if (list[1]) { Object.assign(sides[1], list[1]); second = true; }
  else clearSide(sides[1]);
  active = 0;
  setSplit(!!list[1]);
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
  renderAttachments();
  renderSkins();
  drawDesign();
}
$("#v-split").addEventListener("click", () => {
  if (cur.entry?.type !== "weapon") return;
  if (split) {
    // the edited one stays; the design of the other one comes back with the next side by side
    if (active === 1) sides.reverse();
    active = 0;
    clearSide(sides[1]);
    setSplit(false);
    updateAddress();
    return;
  }
  if (!second) { const { att, skin } = sides[0]; Object.assign(sides[1], { att: { ...att }, skin: { ...skin, parts: { ...skin.parts } } }); second = true; }
  active = 1;
  setSplit(true);
  renderAttachments();
  renderSkins();
  build();
});
document.querySelectorAll("#v-sides button").forEach((b, i) => b.addEventListener("click", () => setActive(i)));
const skinName = (side) => (!side.skin.weaponId ? t("skin.default") : cur.custom?.weaponSkins.find((s) => s.id === side.skin.weaponId)?.label || "…");
/** what depends on the designs: names of the sides, save buttons, history */
function drawDesign() {
  document.querySelectorAll("#v-sides button").forEach((b, i) => {
    b.setAttribute("aria-pressed", i === active);
    b.innerHTML = `<b>${"AB"[i]}</b> ${esc(skinName(sides[i]))}${i === active ? ` <small>${t("side.edit")}</small>` : ""}`;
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
function closeWeapon() {
  shownSides().forEach(remember);
  stopLoop();
  sides.forEach(clearSide);
  cur.entry = null;
  cur.ready = false;
  skinPack?.close();
  skinPack = null;
  $("#v-mini").hidden = true;
  drawDesign();
}
$("#v-close").addEventListener("click", minimizeViewer);
$("#mini-open").addEventListener("click", () => { if (cur.entry) open(cur.entry); });
$("#mini-close").addEventListener("click", closeWeapon);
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
function closePanels(ids = ["v-att", "v-skins", "v-history", "v-settings"]) {
  for (const id of ids) { $("#" + id).hidden = true; document.querySelector(`[data-panel="${id}"]`).classList.remove("on"); }
}
document.querySelectorAll("[data-panel]").forEach((b) => b.addEventListener("click", () => {
  const p = $("#" + b.dataset.panel);
  const show = p.hidden;
  closePanels();
  p.hidden = !show;
  b.classList.toggle("on", show);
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

// ---------- attachments ----------
function optLabel(l) {
  if (l === "Kein Aufsatz") return t("opt.none");
  if (l === "Fest verbaute Optik") return t("opt.fixed");
  if (l === "Kimme & Korn") return t("opt.iron");
  const m = /^(Laser|Mündung|Optik|Griff) (\d+)$/.exec(l);
  return m ? t("opt." + m[1], { n: m[2] }) : l;
}
const slotLabel = (g) => { const s = t("slot." + g.slot); return s === "slot." + g.slot ? g.label : s; };

function renderAttachments() {
  const a = cur.entry, list = $("#att-list");
  list.innerHTML = "";
  if (a?.type !== "weapon") return;
  const fixed = a.attachments?.find((s) => s.slot === "Sight")?.options[0]?.label === "Fest verbaute Optik";
  $("#att-note").textContent = t(fixed ? "att.fixed" : "att.text");
  for (const g of a.attachments || []) {
    const row = document.createElement("label");
    row.className = "row wide";
    const value = cur.att[g.slot] || g.defaultId;
    row.innerHTML = `<span>${esc(slotLabel(g))}</span><select${g.options.length < 2 ? " disabled" : ""}>${g.options.map((o) => `<option value="${esc(o.id)}"${o.id === value ? " selected" : ""}>${esc(optLabel(o.label))}</option>`).join("")}</select>`;
    row.querySelector("select").addEventListener("change", (ev) => {
      cur.att = { ...cur.att, [g.slot]: ev.target.value };
      renderSkins();
      build();
    });
    list.appendChild(row);
  }
  $("#att-reset").disabled = !(a.attachments || []).some((g) => (cur.att[g.slot] || g.defaultId) !== g.defaultId);
}
$("#att-reset").addEventListener("click", () => { cur.att = {}; renderAttachments(); renderSkins(); build(); });

// ---------- skins & charm ----------
let skinQuery = "", charmQuery = "";

const hasSkins = () => shownSides().some(({ skin }) => !!skin.weaponId || Object.values(skin.parts).some(Boolean));
/** drops skins out of a link that this weapon does not have (any more) */
function checkSkins() {
  if (!cur.custom) return;
  for (const { att, skin } of sides) {
    if (!cur.custom.weaponSkins.some((s) => s.id === skin.weaponId)) skin.weaponId = "";
    for (const [slot, id] of Object.entries(skin.parts)) {
      const part = att[slot] || cur.entry.attachments?.find((g) => g.slot === slot)?.defaultId || cur.custom.defaults?.[slot];
      if (id !== "standard" && !(cur.custom.attachmentSkins[part] || []).some((s) => s.id === id)) delete skin.parts[slot];
    }
  }
}

async function loadCustomization(e) {
  const again = cur.customState === "err";
  if (!e.customization) { cur.customState = "none"; for (const { skin } of sides) { skin.weaponId = ""; skin.parts = {}; } renderSkins(); return; }
  cur.customState = "loading";
  renderSkins();
  try {
    const r = await fetch(asset(e.customization), { credentials: "omit" });
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const data = await r.json();
    if (cur.entry !== e) return;
    cur.custom = data;
    cur.customState = "ok";
    checkSkins();
    if ((again || skinsLate) && hasSkins()) buildAll(); // the skins of a link, after "try again"
    skinsLate = false;
    drawDesign();
  } catch (err) {
    if (cur.entry !== e) return;
    console.error("skins", err);
    cur.customState = "err";
  }
  renderSkins();
}

function skinOptionsHtml() {
  const q = skinQuery.toLowerCase();
  const list = (cur.custom?.weaponSkins || []).filter((s) => s.id === cur.skin.weaponId || `${s.label} ${s.season}`.toLowerCase().includes(q));
  return `<option value="">${t("skin.default")}</option>` + list.map((s) => `<option value="${esc(s.id)}"${s.id === cur.skin.weaponId ? " selected" : ""}>${esc(s.label)}${s.season !== "Aktuell" ? ` · ${esc(s.season)}` : ""}</option>`).join("");
}
function charmOptionsHtml() {
  const q = charmQuery.toLowerCase();
  const list = charms.filter((c) => c.id === cur.skin.charmId || `${c.name} ${c.season}`.toLowerCase().includes(q));
  return `<option value="">${t("skin.nocharm")}</option>` + list.map((c) => `<option value="${esc(c.id)}"${c.id === cur.skin.charmId ? " selected" : ""}>${esc(c.name)}${c.season !== "Aktuell" ? ` · ${esc(c.season)}` : ""}</option>`).join("");
}

function renderSkins() {
  const body = $("#skin-body"), a = cur.entry;
  if (a?.type !== "weapon") { body.innerHTML = ""; return; }
  const st = cur.customState;
  if (st === "loading" || st === "") { body.innerHTML = `<p class="p-note">${t("skin.loading")}</p>`; return; }
  if (st === "none" || st === "err") {
    body.innerHTML = `<p class="p-note">${t(st === "none" ? "skin.none" : "skin.err")}</p>${st === "err" ? `<button class="btn" type="button">${t("skin.retry")}</button>` : ""}`;
    body.querySelector("button")?.addEventListener("click", () => loadCustomization(a));
    return;
  }
  const data = cur.custom;
  const mount = !!a.charmMount;
  body.innerHTML = `
    <label class="row wide"><span>${t("skin.weapon")} <small>${fmtNum(data.weaponSkins.length)}</small></span>
      <input type="search" id="skin-q" placeholder="${esc(t("skin.search"))}" value="${esc(skinQuery)}">
      <select id="skin-sel">${skinOptionsHtml()}</select>
      <small id="skin-cache" hidden></small></label>
    <label class="row wide"><span>${t("skin.charm")} <small>${fmtNum(charms.length)}</small></span>
      <input type="search" id="charm-q" placeholder="${esc(t("skin.search"))}" value="${esc(charmQuery)}"${mount ? "" : " disabled"}>
      <select id="charm-sel"${mount ? "" : " disabled"}>${charmOptionsHtml()}</select>
      ${mount ? "" : `<small>${t("skin.nomount")}</small>`}</label>
    <div id="part-list"></div>
    <div class="p-actions"><button id="skin-reset" class="btn" type="button">${t("skin.reset")}</button></div>`;
  const parts = body.querySelector("#part-list");
  for (const g of a.attachments || []) {
    const id = cur.att[g.slot] || g.defaultId, skins = data.attachmentSkins[id] || [];
    const chosen = cur.skin.parts[g.slot];
    const value = chosen === "standard" ? "standard" : skins.some((s) => s.id === chosen) ? chosen : "";
    const row = document.createElement("label");
    row.className = "row wide";
    row.innerHTML = `<span>${esc(t("skin.part", { s: slotLabel(g) }))}</span><select${skins.length ? "" : " disabled"}>
      <option value="">${t("skin.asweapon")}</option><option value="standard"${value === "standard" ? " selected" : ""}>${t("skin.default")}</option>
      ${skins.map((s) => `<option value="${esc(s.id)}"${s.id === value ? " selected" : ""}>${esc(s.label)}</option>`).join("")}</select>
      ${skins.length ? "" : `<small>${t("skin.pickfirst")}</small>`}`;
    row.querySelector("select").addEventListener("change", (ev) => { cur.skin.parts = { ...cur.skin.parts, [g.slot]: ev.target.value }; updateSkinReset(); build(); });
    parts.appendChild(row);
  }
  body.querySelector("#skin-q").addEventListener("input", (ev) => { skinQuery = ev.target.value; $("#skin-sel").innerHTML = skinOptionsHtml(); });
  body.querySelector("#charm-q").addEventListener("input", (ev) => { charmQuery = ev.target.value; $("#charm-sel").innerHTML = charmOptionsHtml(); });
  body.querySelector("#skin-sel").addEventListener("change", (ev) => { cur.skin.weaponId = ev.target.value; updateSkinReset(); build(); });
  body.querySelector("#charm-sel").addEventListener("change", (ev) => { cur.skin.charmId = ev.target.value; updateSkinReset(); build(); });
  body.querySelector("#skin-reset").addEventListener("click", () => {
    cur.skin = { weaponId: "", parts: {}, charmId: "" };
    skinQuery = ""; charmQuery = "";
    renderSkins();
    build();
  });
  updateSkinReset();
  drawSkinCache();
}
/** how many of the weapon's skins are loaded ahead */
function drawSkinCache() {
  const el = $("#skin-cache");
  if (!el) return;
  const p = skinPack?.progress() ?? 0;
  el.hidden = !p;
  el.textContent = p >= 1 ? t("skin.cached") : t("skin.caching", { p: Math.floor(p * 100) });
}
function updateSkinReset() {
  const b = $("#skin-reset");
  if (b) b.disabled = !cur.skin.weaponId && !cur.skin.charmId && !Object.values(cur.skin.parts).some(Boolean);
}

// ---------- history: designs saved by hand, or left behind for another weapon ----------
const HISTORY_MAX = 10;
let past = []; // newest first: { id, name: the weapon; label: its skin, "" = default; hash: the whole design }
function readHistory() {
  try {
    const list = JSON.parse(localStorage.getItem("weaponHistory") || "[]");
    past = (Array.isArray(list) ? list : []).filter((h) => h && typeof h.hash === "string" && h.hash[0] === "#" && h.name && typeof h.label === "string").slice(0, HISTORY_MAX);
  } catch { /* storage blocked: only for this visit */ }
}
function saveHistory() {
  try { localStorage.setItem("weaponHistory", JSON.stringify(past)); } catch { /* storage blocked */ }
  drawDesign();
}
/** not the bare weapon, and its skin is known */
const canSave = (side) => cur.entry?.type === "weapon" && setupHash(cur.entry, side) !== setupHash(cur.entry, bare())
  && (!side.skin.weaponId || !!cur.custom?.weaponSkins.some((s) => s.id === side.skin.weaponId));
/** puts a design on top of the history; one that is in it already moves up */
function remember(side) {
  if (!canSave(side)) return;
  const e = cur.entry, hash = setupHash(e, side);
  readHistory(); // another tab may have added some
  past = [{ id: e.id, name: e.name, label: side.skin.weaponId ? skinName(side) : "", hash }, ...past.filter((h) => h.hash !== hash)].slice(0, HISTORY_MAX);
  saveHistory();
}
document.querySelectorAll(".save-design").forEach((b) => b.addEventListener("click", () => remember(sides[active])));
/** "K1A · attachments: 2 · charm", so designs with the same skin can be told apart */
function historyInfo(h) {
  const e = entries.find((x) => x.id === h.id), s = e && setupsFromHash(e, h.hash)[0];
  const n = s ? Object.keys(s.att).length : 0;
  return [h.name, n && t("hist.att", { n }), s?.skin.charmId && t("skin.charm")].filter(Boolean).join(" · ");
}
function historyButtons(box) {
  box.innerHTML = "";
  for (const h of past) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "hist";
    if (cur.entry && setupHash(cur.entry, cur) === h.hash) b.setAttribute("aria-current", "true");
    b.innerHTML = `<b>${esc(h.label || t("skin.default"))}</b><span>${esc(historyInfo(h))}</span>`;
    b.addEventListener("click", () => openSetup(h.hash));
    box.appendChild(b);
  }
}
function renderHistory() {
  $("#hist-note").textContent = t(past.length ? "hist.text" : "hist.none", { n: HISTORY_MAX });
  $("#hist-clear").hidden = !past.length;
  historyButtons($("#hist-list"));
  // the same on the start of the list, so it is there without opening a weapon first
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
  { k: "exposure", min: 0.1, max: 2.5, step: 0.01, v: 0.32 },
  { k: "env", min: 0, max: 2, step: 0.05, v: 1 },
  { k: "fov", min: 20, max: 70, step: 1, v: 32 },
  { k: "res", min: 0.5, max: 1, step: 0.05, v: 1 },
];
const values = Object.fromEntries(SETTINGS.map((s) => [s.k, s.v]));
try { Object.assign(values, JSON.parse(localStorage.getItem("weaponView") || "{}")); } catch { /* storage blocked */ }
const saveSettings = () => {
  try { localStorage.setItem("weaponView", JSON.stringify(values)); } catch { /* storage blocked */ }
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
  renderAttachments();
  renderSkins();
  drawDesign();
  drawHud();
  refreshReport();
  if (cur.entry?.type === "charm") $("#v-ver").textContent = `${t("w.cat.charm")} · ${seasonLabel(cur.entry.season)}`;
});
applyLang();
applySettings();
loadCatalog();
setupReport({ t, context: () => ({ ...reportCtx }) });
