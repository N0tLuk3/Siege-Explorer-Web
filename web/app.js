// Siege Explorer page logic: map list, viewer input. Maps come from a folder the visitor picks
// (read with the File API, nothing is uploaded) or from the map repo on GitHub: the list is
// fetched from this site (api/maps.php), the map files straight from GitHub.
import { Viewer } from "./pkg/maps_online.js";
import { wasm } from "./wasm.js";
import { TEXT } from "./i18n.js";
import { setupReport, refreshReport, openReport } from "./report.js";
import { PLANS } from "./plans.js";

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
  return a ? "" : "err.adapter";
}
let gpuIssue = "";
gpuProblem().then((k) => { gpuIssue = k; if (k) warn(t(k)); });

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
  return { arrayBuffer: async () => (await get()).arrayBuffer(), text: async () => (await get()).text() };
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

async function ensureViewer() {
  if (viewer) return viewer;
  const problem = await gpuProblem();
  if (problem) throw new Error(t(problem));
  await wasm();
  sizeCanvas();
  viewer = await Viewer.create(canvas);
  if (!viewer.has_bc()) warn(t("err.bc"));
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

function showViewer() {
  $("#viewer").hidden = false;
  $("#v-mini").hidden = true;
  document.body.style.overflow = "hidden";
}

async function openMap(m) {
  if (m === shown) {
    // the minimized map: back to it, camera where it was
    showViewer();
    if (ready) { $("#v-hint").hidden = false; startLoop(); }
    return;
  }
  const id = ++loadId;
  shown = m;
  ready = false;
  running = false;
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
    const v = await ensureViewer();
    reportCtx.bc = v.has_bc();
    v.begin_load();
    // scene part first (it lists the textures), then geometry, then textures
    const rank = (f) => (f.startsWith("scene") ? 0 : f.startsWith("geo") ? 1 : 2);
    const parts = [...(m.man.parts || [])].sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file));
    for (const p of parts) if (!m.files.get(p.file)) throw new Error(t("err.part", { f: p.file }));
    // downloads run up to AHEAD parts in front of the one being unpacked, so the network and the
    // unpacking overlap (one part at a time was idle on one side most of the time)
    const AHEAD = 3;
    const pending = [];
    const fetchPart = (i) => { if (i < parts.length && !pending[i]) { pending[i] = m.files.get(parts[i].file).arrayBuffer(); pending[i].catch(() => {}); } };
    for (let i = 0; i < parts.length; i++) {
      for (let k = i; k <= i + AHEAD; k++) fetchPart(k);
      setLoad(i / (parts.length + 1), t("load.read", { f: parts[i].file, i: i + 1, n: parts.length }));
      const bytes = new Uint8Array(await pending[i]);
      pending[i] = null;
      if (id !== loadId) return; // another map was opened, or this one closed
      v.add_part(bytes);
      await new Promise((r) => setTimeout(r, 0)); // let the progress bar paint
    }
    setLoad(parts.length / (parts.length + 1), t("load.build"));
    await new Promise((r) => setTimeout(r, 30));
    const manifest = await m.files.get("map.json").text();
    if (id !== loadId) return;
    const info = JSON.parse(v.finish_load(manifest));
    if (info.name) $("#v-name").textContent = info.name;
    if (info.missing_textures > 0) console.info(t("err.textures", { n: info.missing_textures }));
    ready = true;
    $("#v-load").hidden = true;
    $("#v-hint").hidden = false;
    if (!$("#viewer").hidden) startLoop(); // minimized while loading: draws once opened again
  } catch (err) {
    if (id !== loadId) return;
    reportCtx.error = err?.message ?? String(err);
    setLoad(0, t("err.load", { e: reportCtx.error }));
  }
}

/** "← Maps": the map stays loaded, a bar at the bottom brings it back */
function minimizeViewer() {
  if (document.pointerLockElement) document.exitPointerLock();
  running = false;
  viewer?.clear_keys();
  $("#viewer").hidden = true;
  document.body.style.overflow = "";
  $("#mini-name").textContent = `${$("#v-name").textContent} ${shown?.version || ""}`.trim();
  $("#v-mini").hidden = !shown;
}
/** unloads the map and frees the graphics memory */
function closeMap() {
  loadId++;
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
$("#v-spawn").addEventListener("click", () => viewer?.go_spawn());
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
    &nbsp;·&nbsp; <b>${h.speed.toFixed(1)}</b> ${t("hud.speed")} &nbsp;·&nbsp; <b>${h.fps.toFixed(0)}</b> ${t("hud.fps")}
    &nbsp;·&nbsp; <b>${h.drawn}</b> ${t("hud.draws")} &nbsp;·&nbsp; <b>${(h.tris / 1e6).toFixed(1)}</b> ${t("hud.tris")}`;
}

// noclip: pointer lock while flying
canvas.addEventListener("click", () => { if (viewer && !document.pointerLockElement) canvas.requestPointerLock(); });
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
  if (rightMoved < 4 && viewer && !document.pointerLockElement) {
    const r = canvas.getBoundingClientRect();
    const k = canvas.width / r.width;
    showPick(viewer.pick((e.clientX - r.left) * k, (e.clientY - r.top) * k));
  }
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
});
window.addEventListener("keyup", (e) => { if (viewer && FLY_KEYS.has(e.code)) { e.preventDefault(); viewer.key(e.code, false); } });
window.addEventListener("blur", () => viewer?.clear_keys());

function showPick(json) {
  const box = $("#v-info");
  box.hidden = false;
  if (!json) { box.innerHTML = `<h3>${t("info.title")}</h3><p>${t("info.none")}</p>`; return; }
  const h = JSON.parse(json);
  const tex = h.textures.map((x) => `<tr><td>${x.slot}</td><td><code>${esc(x.uid)}</code></td><td>${x.w ?? "?"}×${x.h ?? "?"}</td></tr>`).join("");
  box.innerHTML = `<h3>${t("info.title")}</h3>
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
try { Object.assign(values, JSON.parse(localStorage.getItem("view") || "{}")); } catch { /* storage blocked */ }

function saveSettings() { try { localStorage.setItem("view", JSON.stringify(values)); } catch { /* storage blocked */ } }
function applySettings() { if (viewer) for (const [k, v] of Object.entries(values)) viewer.set_option(k, +v); sizeCanvas(); }

function buildSettings() {
  const list = $("#set-list");
  list.innerHTML = "";
  for (const s of SETTINGS) {
    const row = document.createElement("label");
    row.className = "row" + (s.check ? " check" : "");
    const name = `<span>${t("set." + s.k)}</span>`;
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
