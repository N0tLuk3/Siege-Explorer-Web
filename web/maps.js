// Siege Explorer page logic: map list, viewer input. Maps come from a folder the visitor picks
// (read with the File API, nothing is uploaded) or from the map repo on GitHub: the list is
// fetched from this site (api/maps.php), the map files straight from GitHub.
import { Viewer } from "./pkg/maps_online.js";
import { wasm, wasmModule } from "./wasm.js";
import { loadParts } from "./load.js";
import { TEXT } from "./i18n.js";
import { setupReport, refreshReport, openReport } from "./report.js";
import { PLANS } from "./plans.js";
import { ROOMS } from "./rooms.js";
import { roomAt } from "./room-at.js";
import { isTouch, setupTouch } from "./touch.js";

// for the bug report's system info
const reportCtx = { map: "", error: "", bc: undefined };

const $ = (s) => document.querySelector(s);
let lang = "en";
try { lang = localStorage.getItem("lang") || (navigator.language || "en").slice(0, 2); } catch { /* storage blocked */ }
if (!TEXT[lang]) lang = "en";

function t(key, vars = {}) {
  let s = (TEXT[lang] && TEXT[lang][key]) ?? TEXT.en[key] ?? key;
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v);
  return s;
}

// a random floor plan in the page header on every visit: first the season, so each one comes up
// equally often, then one of its maps
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const planSeason = pick([...new Set(PLANS.map((p) => p[3]))]);
const [planFile, planMap, planFloor] = pick(PLANS.filter((p) => p[3] === planSeason));
$("#plan").src = `plans/${planFile}.svg`;
function showPlanName() {
  const name = `${planMap}, ${t("floor." + planFloor)} (${`${planSeason} ${seasonName(planSeason)}`.trim()})`;
  $("#plan-name").textContent = name;
  $("#plan").alt = t("intro.planalt", { p: name });
}

function applyLang() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  // legal pages hold both languages: link straight to the matching part
  document.querySelectorAll('a[href*="impressum.html"], a[href*="datenschutz.html"], a[href*="lizenzen.html"]').forEach((a) => { a.hash = lang === "de" ? "" : "en"; });
  if (maps.length) renderLibrary();
  buildSettings();
  showPlanName();
  showRepoState();
  refreshReport();
  if (gpuIssue) warn(t(gpuIssue));
}
document.querySelectorAll(".lang button").forEach((b) => b.addEventListener("click", () => {
  lang = b.dataset.lang;
  try { localStorage.setItem("lang", lang); } catch { /* storage blocked */ }
  applyLang();
}));

// ---------- WebGPU support ----------
const gpuWarn = $("#gpu-warn");
function warn(msg) { gpuWarn.hidden = false; gpuWarn.textContent = msg; }
/** "" when a map can be drawn, else the text key of the reason */
async function gpuProblem() {
  if (!("gpu" in navigator)) return "err.webgpu";
  // the browser knows WebGPU but may hand out no graphics card (hardware acceleration off, blocked driver)
  const a = await navigator.gpu.requestAdapter({ powerPreference: "high-performance" }).catch(() => null);
  if (a) hasBC = a.features.has("texture-compression-bc");
  return a ? "" : "err.adapter";
}
let hasBC = true; // the graphics card reads the game's own texture format
let gpuIssue = "";
const gpuChecked = gpuProblem().then((k) => { gpuIssue = k; if (k) warn(t(k)); else wasmModule().catch(() => {}); });

// Phones and tablets: graphics memory for the textures of a map, in MB (estimated, no browser tells
// its limit). Once a map was too much for the device, the next size down is used from then on.
const TEX_MB = [80, 48, 28];
const store = (area, k, v) => { try { const s = window[area]; if (v === undefined) return s.getItem(k); if (v === null) s.removeItem(k); else s.setItem(k, v); } catch { /* storage blocked */ } return null; };
let texTier = Math.min(+(store("localStorage", "tex-tier") ?? ((navigator.deviceMemory ?? 8) <= 3 ? 1 : 0)) || 0, TEX_MB.length - 1);
/** @returns the text key of what to tell the visitor */
function lessTextures() {
  if (!isTouch || texTier >= TEX_MB.length - 1) return "err.gpulost";
  store("localStorage", "tex-tier", ++texTier);
  return "err.gpulost.touch";
}
// a browser that runs out of memory throws the page away without a word and loads it anew: the mark
// of an open map is then still there
const markOpen = (on) => { if (isTouch) store("sessionStorage", "map-open", on ? "1" : null); };
if (store("sessionStorage", "map-open")) { markOpen(false); lessTextures(); }
window.addEventListener("pagehide", () => markOpen(false));

// ---------- folder → map list ----------
/** @type {{dir:string, man:any, files:Map<string,File>, version:string, missing:string[]}[]} */
let maps = [];
let folderMaps = [];
let repoMaps = [];
let repoState = "loading"; // loading | ok | off
function mergeMaps() {
  // own maps on top, then newest season first (Y, then S, as numbers; maps without a season last), then the folder
  // order of the repo (pvp01_…, pvp02_…)
  maps = [...folderMaps, ...repoMaps].sort((a, b) => (a.repo ? 1 : 0) - (b.repo ? 1 : 0) || seasonDesc(a.version, b.version)
    || a.dir.localeCompare(b.dir, "en", { numeric: true }));
}
function showRepoState() {
  const el = $("#repo-state");
  el.hidden = repoState === "ok";
  el.textContent = t(repoState === "off" ? "card.repo.off" : "card.repo.loading");
}

// online maps: a file is fetched from GitHub when a map is opened
function repoFile(url, name) {
  const get = async () => {
    const r = await fetch(url, { referrerPolicy: "no-referrer", credentials: "omit" });
    if (!r.ok) throw new Error(r.status === 429 ? t("err.busy") : `${name}: HTTP ${r.status}`);
    return r;
  };
  return { url, text: async () => (await get()).text() };
}
async function mapList() {
  // maps.json is the list from the last upload, for when PHP is missing or GitHub is down
  for (const url of ["api/maps.php", "maps.json"]) {
    try {
      const r = await fetch(url);
      if (r.ok) { const j = await r.json(); if (Array.isArray(j.maps)) return j; }
    } catch { /* try the next one */ }
  }
  throw new Error("no map list");
}
async function loadRepo() {
  try {
    const { base, maps: list } = await mapList();
    repoMaps = list.map(({ dir, version, man, files }) => {
      const at = base + dir.split("/").map(encodeURIComponent).join("/") + "/";
      const fm = new Map(files.map((f) => [f, repoFile(at + encodeURIComponent(f), f)]));
      const missing = (man.parts || []).map((p) => p.file).filter((f) => !fm.has(f));
      return { dir, man, files: fm, version: version || man.version || "", missing, repo: true };
    });
    repoState = "ok";
  } catch { repoState = "off"; }
  showRepoState();
  mergeMaps();
  if (maps.length) renderLibrary();
}

$("#pick-folder").addEventListener("change", async (e) => {
  const files = [...e.target.files];
  const byDir = new Map();
  for (const f of files) {
    const p = f.webkitRelativePath || f.name;
    const i = p.lastIndexOf("/");
    const dir = i < 0 ? "" : p.slice(0, i);
    if (!byDir.has(dir)) byDir.set(dir, new Map());
    byDir.get(dir).set(f.name, f);
  }
  const found = [];
  for (const [dir, fm] of byDir) {
    const mj = fm.get("map.json");
    if (!mj) continue;
    try {
      const man = JSON.parse(await mj.text());
      const parent = dir.split("/").slice(-2, -1)[0] || "";
      const version = man.version || (/^Y\d+S\d+$/.test(parent) ? parent : "");
      const missing = (man.parts || []).map((p) => p.file).filter((f) => !fm.has(f));
      found.push({ dir, man, files: fm, version, missing });
    } catch { /* not a map.json of ours */ }
  }
  folderMaps = found;
  mergeMaps();
  if (!found.length) alert(t("lib.none"));
  renderLibrary();
  $("#maps").scrollIntoView();
  e.target.value = "";
});

function verOrder(v) { const m = /^Y(\d+)S(\d+)$/.exec(v || ""); return m ? +m[1] * 100 + +m[2] : 1e6; }
function seasonDesc(a, b) {
  const x = verOrder(a), y = verOrder(b);
  if (x === 1e6 || y === 1e6) return x - y; // no season: last
  return y - x;
}
function fmtBytes(n) { return n > 1e9 ? (n / 1e9).toFixed(2) + " GB" : (n / 1e6).toFixed(0) + " MB"; }
function fmtNum(n) { return new Intl.NumberFormat(lang).format(n); }

// the game's own names for its seasons
const SEASONS = {
  Y1S1: "Black Ice", Y1S2: "Dust Line", Y1S3: "Skull Rain", Y1S4: "Red Crow", Y2S1: "Velvet Shell", Y2S2: "Health", Y2S3: "Blood Orchid", Y2S4: "White Noise",
  Y3S1: "Chimera", Y3S2: "Para Bellum", Y3S3: "Grim Sky", Y3S4: "Wind Bastion", Y4S1: "Burnt Horizon", Y4S2: "Phantom Sight", Y4S3: "Ember Rise", Y4S4: "Shifting Tides",
  Y5S1: "Void Edge", Y5S2: "Steel Wave", Y5S3: "Shadow Legacy", Y5S4: "Neon Dawn", Y6S1: "Crimson Heist", Y6S2: "North Star", Y6S3: "Crystal Guard", Y6S4: "High Calibre",
  Y7S1: "Demon Veil", Y7S2: "Vector Glare", Y7S3: "Brutal Swarm", Y7S4: "Solar Raid", Y8S1: "Commanding Force", Y8S2: "Dread Factor", Y8S3: "Heavy Mettle", Y8S4: "Deep Freeze",
  Y9S1: "Deadly Omen", Y9S2: "New Blood", Y9S3: "Twin Shells", Y9S4: "Collision Point",
  Y11S4: "Vital Signal",
};
const seasonName = (v) => (v === "Y1S0" ? t("lib.launch") : SEASONS[v] || "");

let showAll = false;
$("#show-all").addEventListener("click", () => {
  showAll = !showAll;
  renderLibrary();
  if (!showAll) $("#maps").scrollIntoView();
});

function renderLibrary() {
  const sel = $("#ver-filter");
  const cur = sel.value;
  const vers = [...new Set(maps.map((m) => m.version).filter(Boolean))].sort(seasonDesc);
  sel.innerHTML = `<option value="">${t("lib.all")}</option>` + vers.map((v) => `<option value="${esc(v)}"${v === cur ? " selected" : ""}>${esc(`${v} ${seasonName(v)}`.trim())}</option>`).join("");
  const q = $("#search").value.trim().toLowerCase();
  let list = maps.filter((m) => (!sel.value || m.version === sel.value) && (!q || `${m.man.name} ${m.man.key} ${m.version} ${seasonName(m.version)}`.toLowerCase().includes(q)));
  // without a season filter or search: own maps and the newest online season, until "show older"
  const more = $("#show-all");
  const newest = repoMaps.map((m) => m.version).filter(Boolean).sort(seasonDesc)[0];
  const older = list.filter((m) => m.repo && m.version && m.version !== newest);
  more.hidden = !!(sel.value || q || !older.length);
  if (!more.hidden) {
    if (!showAll) list = list.filter((m) => !older.includes(m));
    more.textContent = showAll ? t("lib.showlatest") : t("lib.showall", { n: older.length });
  }
  const box = $("#map-grid");
  box.innerHTML = list.length || !maps.length ? "" : `<p class="empty">${t("lib.nomatch")}</p>`;
  // one block per season, as the folders in the repo
  let group = null, tiles = null;
  for (const m of list) {
    const g = m.repo ? m.version : "own";
    if (g !== group) {
      group = g;
      const sec = document.createElement("section");
      sec.className = "season";
      const title = m.repo ? (m.version ? `${esc(seasonName(m.version) || m.version)} <small>${esc(m.version)}</small>` : t("lib.noseason")) : t("lib.own");
      sec.innerHTML = `<h3>${title}</h3><div class="tiles"></div>`;
      tiles = sec.lastElementChild;
      box.appendChild(sec);
    }
    const b = document.createElement("button");
    b.type = "button";
    b.className = "map" + (m.missing.length ? " bad" : "");
    const info = [m.repo ? "" : m.version, fmtBytes(m.man.total_bytes || 0), m.missing.length ? `${t("lib.missing")}: ${m.missing.length}` : ""].filter(Boolean).join(", ");
    b.innerHTML = `<b>${esc(m.man.name || m.man.key)}</b><span>${esc(info)}</span>`;
    b.addEventListener("click", () => openMap(m));
    tiles.appendChild(b);
  }
}
$("#ver-filter").addEventListener("change", renderLibrary);
$("#search").addEventListener("input", renderLibrary);
function esc(s) { return String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }

// ---------- viewer ----------
const canvas = $("#gpu");
let viewer = null;
let running = false;
let last = 0;
let rightDown = false;
let rightMoved = 0;

function sizeCanvas() {
  // "Render resolution" below 100 % draws fewer pixels (weaker graphics cards); the page scales the picture up
  const dpr = Math.min(window.devicePixelRatio || 1, 2) * Math.min(Math.max(+values.res || 1, 0.25), 1);
  const w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
  if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
  if (viewer) viewer.resize(w, h);
}
window.addEventListener("resize", sizeCanvas);

/** the browser took the graphics memory back (phones do that): the next map starts a new viewer */
function dropViewer() {
  const v = viewer;
  viewer = null;
  running = false;
  try { v.unload(); v.free(); } catch { /* already gone */ }
}

let creating = null;
function ensureViewer() {
  if (viewer?.is_lost()) dropViewer();
  if (viewer) return Promise.resolve(viewer);
  // a second map clicked meanwhile waits for the same viewer
  return (creating ??= createViewer().finally(() => { creating = null; }));
}
async function createViewer() {
  const problem = await gpuProblem();
  if (problem) throw new Error(t(problem));
  await wasm();
  sizeCanvas();
  viewer = await Viewer.create(canvas, isTouch, TEX_MB[texTier]);
  touch.speed(JSON.parse(viewer.hud()).speed);
  applySettings();
  return viewer;
}

function setLoad(frac, text) {
  $("#load-bar").style.width = `${Math.round(frac * 100)}%`;
  $("#load-text").textContent = text;
}

// the map in the viewer stays loaded when the viewer is minimized, so it opens again at once
let shown = null; // the map in the viewer
let ready = false; // ... and it has finished loading
let loadId = 0; // a newer load or "close map" stops an older load
let job = null; // the running download
let rooms = null; // location names and spawns of the map in the viewer, when there are any
let spawnAt = 0; // which of the spawns

async function loadRooms(m) {
  rooms = null;
  $("#v-spawn-name").textContent = "";
  $("#v-room").hidden = true;
  if (!ROOMS[m.dir]) return;
  try {
    const r = await fetch(`rooms/${ROOMS[m.dir]}.json`);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const j = await r.json();
    if (shown === m) rooms = j;
  } catch (e) { console.warn("location names:", e); } // the map works without them
}

/** jumps to an attacker spawn of the game, or in front of the building on a map without known ones */
function goSpawn(n) {
  const spawns = rooms?.spawns ?? [];
  if (spawns.length) {
    spawnAt = n % spawns.length;
    const [name, x, y, z, yaw, depth = 0] = spawns[spawnAt];
    viewer.set_spawn(x, y, z, yaw, depth);
    $("#v-spawn-name").textContent = `: ${name}`;
  }
  viewer.go_spawn();
}

function showViewer() {
  $("#viewer").hidden = false;
  $("#v-mini").hidden = true;
  document.body.style.overflow = "hidden";
}

async function openMap(m) {
  if (m === shown) {
    // the minimized map: back to it, camera where it was
    showViewer();
    markOpen(true);
    if (ready) { $("#v-hint").hidden = false; startLoop(); }
    return;
  }
  const id = ++loadId;
  job?.cancel();
  markOpen(true);
  shown = m;
  ready = false;
  running = false;
  const located = loadRooms(m);
  showViewer();
  $("#v-name").textContent = m.man.name || m.man.key;
  $("#v-ver").textContent = m.version;
  $("#load-name").textContent = m.man.name || m.man.key;
  $("#v-load").hidden = false;
  $("#v-info").hidden = true;
  setLoad(0, t("load.gpu"));
  reportCtx.map = `${m.man.name || m.man.key} (${m.version || "no season"}, ${m.repo ? `online: ${m.dir}` : "own files"})`;
  reportCtx.error = "";
  try {
    for (const p of m.man.parts || []) if (!m.files.get(p.file)) throw new Error(t("err.part", { f: p.file }));
    await gpuChecked;
    // the download starts while the graphics card is being set up
    const opened = ensureViewer().then((v) => { if (id === loadId) v.begin_load(); return v; });
    const parts = m.man.parts || [];
    job = loadParts({
      parts, files: m.files, viewer: opened, lite: isTouch || !hasBC, etc: !hasBC,
      onProgress: (a, b) => { if (id === loadId) setLoad(a / b * 0.97, t("load.get", { n: parts.length, a: (a / 1e6).toFixed(0), b: (b / 1e6).toFixed(0) })); },
    });
    const manifestText = m.files.get("map.json").text();
    manifestText.catch(() => {});
    await job.done;
    if (id !== loadId) return; // another map was opened, or this one closed
    const v = await opened;
    reportCtx.bc = v.has_bc();
    if (v.is_lost()) throw new Error("device lost"); // told below
    setLoad(0.98, t("load.build"));
    await new Promise((r) => setTimeout(r, 20));
    const manifest = await manifestText;
    await located;
    if (id !== loadId) return;
    const info = JSON.parse(v.finish_load(manifest));
    if (info.name) $("#v-name").textContent = info.name;
    if (info.missing_textures > 0) console.info(t("err.textures", { n: info.missing_textures }));
    ready = true;
    $("#v-load").hidden = true;
    $("#v-hint").hidden = false;
    goSpawn(0);
    if (walking) setWalk(true); // chosen before
    if (!$("#viewer").hidden) startLoop(); // minimized while loading: draws once opened again
  } catch (err) {
    if (id !== loadId) return;
    job?.cancel();
    const lost = viewer?.is_lost() ? lessTextures() : "";
    markOpen(false);
    reportCtx.error = lost ? t(lost) : err?.status === 429 ? t("err.busy") : err?.message ?? String(err);
    // free what was loaded so far; opening the map again tries once more
    shown = null;
    viewer?.unload();
    setLoad(0, t("err.load", { e: reportCtx.error }));
  }
}

/** "← Maps": the map stays loaded, a bar at the bottom brings it back */
function minimizeViewer() {
  if (document.pointerLockElement) document.exitPointerLock();
  running = false;
  markOpen(false);
  viewer?.clear_keys();
  touch.reset();
  $("#viewer").hidden = true;
  document.body.style.overflow = "";
  $("#mini-name").textContent = `${$("#v-name").textContent} ${shown?.version || ""}`.trim();
  $("#v-mini").hidden = !shown;
}
/** unloads the map and frees the graphics memory */
function closeMap() {
  loadId++;
  job?.cancel();
  markOpen(false);
  running = false;
  shown = null;
  ready = false;
  viewer?.unload();
  $("#v-mini").hidden = true;
}
$("#v-close").addEventListener("click", minimizeViewer);
$("#mini-open").addEventListener("click", () => { if (shown) openMap(shown); });
$("#mini-close").addEventListener("click", closeMap);
$("#v-report").addEventListener("click", () => {
  if (document.pointerLockElement) document.exitPointerLock();
  viewer?.clear_keys();
  openReport();
});
/** where the camera is, for bug reports from the 3D view */
function cameraPosition() {
  if (!viewer || !ready) return "";
  const h = JSON.parse(viewer.hud());
  return `x ${h.x.toFixed(1)}, y ${h.y.toFixed(1)}, z ${h.z.toFixed(1)}`;
}
$("#v-home").addEventListener("click", () => viewer?.reset_view());
$("#v-spawn").addEventListener("click", () => { if (viewer && ready) goSpawn(spawnAt + 1); }); // the next one

// walking (floors, walls, gravity) or noclip; kept between visits
let walking = store("localStorage", "walk") === "1";
/** switches walking on or off; before a map is ready only the wish is kept */
function setWalk(on) {
  walking = viewer && ready ? viewer.set_walking(on) : on;
  store("localStorage", "walk", walking ? "1" : null);
  showWalk();
}
function showWalk() {
  const b = $("#v-walk"), h = $("#v-hint-title");
  b.dataset.i18n = walking ? "v.fly" : "v.walk";
  b.textContent = t(b.dataset.i18n);
  b.classList.toggle("on", walking);
  h.dataset.i18n = walking ? "v.hint.walk" : "v.hint.title";
  h.textContent = t(h.dataset.i18n);
}
$("#v-walk").addEventListener("click", () => setWalk(!walking));
showWalk();
$("#v-settings-btn").addEventListener("click", () => {
  const p = $("#v-settings");
  p.hidden = !p.hidden;
  $("#v-settings-btn").classList.toggle("on", !p.hidden);
});

function startLoop() {
  if (running) return;
  running = true;
  last = performance.now();
  let hudT = 0;
  const tick = (now) => {
    if (!running) return;
    const dt = (now - last) / 1000;
    last = now;
    if (viewer.is_lost()) {
      // taken away in the background is normal on phones; while flying the map was too much
      const why = document.hidden ? "err.gpulost" : lessTextures();
      markOpen(false);
      dropViewer();
      shown = null;
      ready = false;
      reportCtx.error = t(why);
      setLoad(0, reportCtx.error);
      $("#v-load").hidden = false;
      return;
    }
    sizeCanvas();
    try { viewer.frame(dt); } catch (e) { console.error(e); }
    hudT += dt;
    if (hudT > 0.25) { hudT = 0; drawHud(); }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function drawHud() {
  const h = JSON.parse(viewer.hud());
  $("#v-hud").innerHTML = `x <b>${h.x.toFixed(1)}</b> &nbsp;y <b>${h.y.toFixed(1)}</b> &nbsp;z <b>${h.z.toFixed(1)}</b>
    &nbsp;·&nbsp; ${h.walking ? `<b>${t("hud.walk")}</b>` : `<b>${h.speed.toFixed(1)}</b> ${t("hud.speed")}`} &nbsp;·&nbsp; <b>${h.fps.toFixed(0)}</b> ${t("hud.fps")}
    &nbsp;·&nbsp; <b>${h.drawn}</b> ${t("hud.draws")} &nbsp;·&nbsp; <b>${(h.tris / 1e6).toFixed(1)}</b> ${t("hud.tris")}`;
  const room = rooms ? roomAt(rooms, h.x, h.y, h.z) : "";
  $("#v-room").hidden = !room;
  $("#v-room").textContent = room;
}

// noclip: pointer lock while flying
canvas.addEventListener("click", () => { if (viewer && !document.pointerLockElement && !touch.justTouched()) canvas.requestPointerLock?.(); });
document.addEventListener("pointerlockchange", () => {
  const on = document.pointerLockElement === canvas;
  viewer?.set_flying(on);
  $("#v-hint").hidden = on;
  $("#v-cross").hidden = !on;
});
canvas.addEventListener("mousedown", (e) => { if (e.button === 2) { rightDown = true; rightMoved = 0; } });
window.addEventListener("mouseup", (e) => {
  if (e.button !== 2 || !rightDown) return;
  rightDown = false;
  // a right click without dragging: object info at that spot
  if (rightMoved < 4 && viewer && !document.pointerLockElement) pickAt(e.clientX, e.clientY);
});
canvas.addEventListener("contextmenu", (e) => e.preventDefault());
window.addEventListener("mousemove", (e) => {
  if (!viewer || $("#viewer").hidden) return;
  if (document.pointerLockElement === canvas) viewer.look(e.movementX, e.movementY, false);
  else if (rightDown) { rightMoved += Math.abs(e.movementX) + Math.abs(e.movementY); viewer.look(e.movementX, e.movementY, true); }
});
canvas.addEventListener("wheel", (e) => { e.preventDefault(); viewer?.wheel(e.deltaY); }, { passive: false });

// keys go to the viewer while it is open (Ctrl is left out: Ctrl+W would close the tab)
const FLY_KEYS = new Set(["KeyW", "KeyA", "KeyS", "KeyD", "KeyE", "KeyQ", "KeyC", "Space", "ShiftLeft", "ShiftRight", "AltLeft", "AltRight"]);
window.addEventListener("keydown", (e) => {
  // not while typing, e.g. a bug report opened from the 3D view
  if (!viewer || $("#viewer").hidden || $("#report").open || e.target.closest?.("input, select, textarea")) return;
  if (FLY_KEYS.has(e.code)) { e.preventDefault(); viewer.key(e.code, true); }
  if (e.code === "KeyF" && document.pointerLockElement === canvas) showPick(viewer.pick(-1, -1));
  if (e.code === "KeyG" && ready && !e.repeat) setWalk(!walking);
});
window.addEventListener("keyup", (e) => { if (viewer && FLY_KEYS.has(e.code)) { e.preventDefault(); viewer.key(e.code, false); } });
window.addEventListener("blur", () => viewer?.clear_keys());

/** object info at a spot of the page */
function pickAt(x, y) {
  const r = canvas.getBoundingClientRect();
  const k = canvas.width / r.width;
  showPick(viewer.pick((x - r.left) * k, (y - r.top) * k));
}
const touch = setupTouch({
  canvas,
  get: () => viewer,
  onStart: () => { const h = $("#v-hint"), was = !h.hidden; h.hidden = true; return was; },
  onTap: (x, y) => { if (viewer && ready) pickAt(x, y); },
});
$("#v-info").addEventListener("click", (e) => { if (e.target.closest(".v-x")) $("#v-info").hidden = true; });

function showPick(json) {
  const box = $("#v-info");
  box.hidden = false;
  const head = `<button type="button" class="v-x" aria-label="${t("rep.done.close")}">×</button><h3>${t("info.title")}</h3>`;
  if (!json) { box.innerHTML = `${head}<p>${t("info.none")}</p>`; return; }
  const h = JSON.parse(json);
  const tex = h.textures.map((x) => `<tr><td>${x.slot}</td><td><code>${esc(x.uid)}</code></td><td>${x.w ?? "?"}×${x.h ?? "?"}</td></tr>`).join("");
  box.innerHTML = `${head}
    <p>${t("info.dist")}: <b>${h.dist.toFixed(1)} m</b></p>
    <p>${t("info.mesh")}: <code>${esc(h.mesh)}</code></p>
    <p>${t("info.mat")}: <code>${esc(h.material)}</code> · ${t("info.opacity")} ${h.opacity?.toFixed(2) ?? "?"}</p>
    ${tex ? `<p>${t("info.tex")}</p><table>${tex}</table>` : ""}`;
}

// ---------- view settings ----------
const SETTINGS = [
  { k: "sun_el", min: -5, max: 89, step: 1, v: 48 },
  { k: "sun_az", min: 0, max: 360, step: 1, v: 38 },
  { k: "sun", min: 0, max: 8, step: 0.1, v: 2.6 },
  { k: "shadows", check: true, v: 1 },
  { k: "ambient", min: 0, max: 3, step: 0.05, v: 0.9 },
  { k: "indoor", min: 0, max: 3, step: 0.05, v: 0.75 },
  { k: "cam_light", min: 0, max: 20, step: 0.5, v: 0 },
  { k: "exposure", min: 0.2, max: 4, step: 0.05, v: 1.075 },
  { k: "fog", min: 0, max: 0.02, step: 0.0002, v: 0.0006 },
  { k: "normals", min: 0, max: 2, step: 0.05, v: 1 },
  { k: "detail", min: 0, max: 0.01, step: 0.0005, v: 0.0015 },
  { k: "res", min: 0.5, max: 1, step: 0.05, v: 1 },
  { k: "fov", min: 40, max: 110, step: 1, v: 87 },
  { k: "mouse", min: 0.2, max: 4, step: 0.05, v: 1 },
  { k: "glass", check: true, v: 1 },
  { k: "helpers", check: true, v: 0 },
  { k: "invert", check: true, v: 0 },
  { k: "view_mode", select: 5, v: 0 },
];
const values = Object.fromEntries(SETTINGS.map((s) => [s.k, s.v]));
// phones start with fewer pixels and fewer small objects; both can be changed under "View"
if (isTouch) Object.assign(values, { res: 0.75, detail: 0.003 });
try { Object.assign(values, JSON.parse(localStorage.getItem("view") || "{}")); } catch { /* storage blocked */ }

function saveSettings() { try { localStorage.setItem("view", JSON.stringify(values)); } catch { /* storage blocked */ } }
function applySettings() { if (viewer) for (const [k, v] of Object.entries(values)) viewer.set_option(k, +v); sizeCanvas(); }

function buildSettings() {
  const list = $("#set-list");
  list.innerHTML = "";
  for (const s of SETTINGS) {
    const row = document.createElement("label");
    row.className = "row" + (s.check ? " check" : "");
    const name = `<span>${t("set." + s.k + (isTouch && (s.k === "mouse" || s.k === "invert") ? ".touch" : ""))}</span>`;
    if (s.check) {
      row.innerHTML = `${name}<input type="checkbox"${values[s.k] ? " checked" : ""}>`;
      row.querySelector("input").addEventListener("change", (e) => { values[s.k] = e.target.checked ? 1 : 0; viewer?.set_option(s.k, values[s.k]); saveSettings(); });
    } else if (s.select) {
      const opts = [...Array(s.select).keys()].map((i) => `<option value="${i}"${+values[s.k] === i ? " selected" : ""}>${t("set.vm" + i)}</option>`).join("");
      row.innerHTML = `${name}<select>${opts}</select>`;
      row.querySelector("select").addEventListener("change", (e) => { values[s.k] = +e.target.value; viewer?.set_option(s.k, values[s.k]); saveSettings(); });
    } else {
      row.innerHTML = `${name}<input type="range" min="${s.min}" max="${s.max}" step="${s.step}" value="${values[s.k]}"><output>${fmt(values[s.k], s.step)}</output>`;
      const out = row.querySelector("output");
      row.querySelector("input").addEventListener("input", (e) => { values[s.k] = +e.target.value; out.textContent = fmt(values[s.k], s.step); viewer?.set_option(s.k, values[s.k]); if (s.k === "res") sizeCanvas(); saveSettings(); });
    }
    list.appendChild(row);
  }
}
function fmt(v, step) { const d = step < 0.001 ? 4 : step < 0.01 ? 3 : step < 1 ? 2 : 0; return (+v).toFixed(d); }

applyLang();
loadRepo();
setupReport({ t, context: () => ({ ...reportCtx, pos: cameraPosition() }) });
