// Renders the side view of every weapon for the weapon list (weapons-previews/<id>.webp, 560×280,
// transparent) with the viewer's own three.js in a headless Chrome. weapons-export.ts copies them
// into the weapon repo (previews/). Run again when weapons or charms were added, before the export.
// There are over 2000 charms: they go into sheets of 48 (charms-<n>.webp) in the order of the list, so
// a visitor needs a few files and not one per charm. charms.json says which charm is in which cell.
//
//   bun weapons-previews.ts [--src=<public/assets>] [--chrome=<path of chrome.exe>]
//                           [--only=<id,id>] (these weapons, no charms) [--charms] (only the charms)
import { mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const src = arg("src", "D:/CraftAnything/Siege Website/public/assets").replaceAll("\\", "/") + "/";
const out = import.meta.dir.replaceAll("\\", "/") + "/weapons-previews/";
const chrome = arg("chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe");
const only = arg("only", "").split(",").filter(Boolean);
const charmsOnly = process.argv.includes("--charms");
if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome} (set --chrome=)`);

const page = `<!doctype html><script type="module">
import * as THREE from "/vendor/three.js";
const W = 560, H = 280;
try {
  const only = ${JSON.stringify(only)};
  const entries = (await (await fetch("/assets/catalog.json")).json()).entries;
  const list = ${charmsOnly} ? [] : entries.filter((e) => e.type === "weapon" && (!only.length || only.includes(e.id)));
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(2); renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.35;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight(0xf0f4ff, 0x565b62, 1));
  for (const [c, i, p] of [[0xfff1dd, 2.4, [2, 5, 5]], [0xc6d9ff, 1.6, [-4, 3, -3]], [0xffffff, 1, [-3, 1, 5]]]) { const l = new THREE.DirectionalLight(c, i); l.position.set(...p); scene.add(l); }
  const small = new OffscreenCanvas(W, H), ctx = small.getContext("2d"); ctx.imageSmoothingQuality = "high";
  const drop = (root) => root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const m of [o.material].flat()) { for (const v of Object.values(m)) if (v?.isTexture) { v.dispose(); v.source?.data?.close?.(); } m.dispose(); } } });
  for (const e of list) {
    const root = (await new THREE.GLTFLoader().loadAsync(e.model)).scene;
    root.rotation.y = -Math.PI / 2; root.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(root), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
    const half = Math.max(s.x / 2, s.y / 2 * (W / H)) * 1.04, hh = half * H / W;
    const cam = new THREE.OrthographicCamera(-half, half, hh, -hh, 0.01, 100);
    cam.position.set(c.x, c.y, c.z + 10); cam.lookAt(c);
    scene.add(root); renderer.render(scene, cam); scene.remove(root);
    ctx.clearRect(0, 0, W, H); ctx.drawImage(renderer.domElement, 0, 0, W, H);
    await fetch("/save/" + e.id, { method: "POST", body: await small.convertToBlob({ type: "image/webp", quality: 0.86 }) });
    drop(root);
  }
  // charms: newest season first, then by name, like the list
  const season = (s) => { const m = /^Y(\\d+)S(\\d+)$/.exec(s || ""); return m ? +m[1] * 100 + +m[2] : 1e6; };
  const charms = only.length ? [] : entries.filter((e) => e.type === "charm").sort((a, b) => season(b.season) - season(a.season) || a.name.localeCompare(b.name, "en", { numeric: true }));
  const C = 240, COLS = 8, ROWS = 6, PER = COLS * ROWS, ids = [];
  renderer.setSize(C, C, false); renderer.toneMappingExposure = 0.95; // many charms are white
  const sheet = new OffscreenCanvas(C * COLS, C * ROWS), sx = sheet.getContext("2d"); sx.imageSmoothingQuality = "high";
  for (let i = 0; i < charms.length; i++) {
    const cell = i % PER;
    if (!cell) sx.clearRect(0, 0, sheet.width, sheet.height);
    try {
      const root = (await new THREE.GLTFLoader().loadAsync(charms[i].model)).scene;
      root.rotation.y = Math.PI / 2 - 0.35; root.updateMatrixWorld(true); // as in the viewer, turned a little
      const box = new THREE.Box3().setFromObject(root, true), s = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
      const half = Math.max(s.x, s.y) / 2 * 1.06;
      if (!(half > 0)) throw new Error("empty model");
      const cam = new THREE.OrthographicCamera(-half, half, half, -half, 0.001, 100);
      cam.position.set(c.x, c.y + 1.5, c.z + 10); cam.lookAt(c);
      scene.add(root); renderer.render(scene, cam); scene.remove(root);
      sx.drawImage(renderer.domElement, (cell % COLS) * C, Math.floor(cell / COLS) * C, C, C);
      drop(root); ids.push(charms[i].id);
    } catch (err) { ids.push(""); await fetch("/log", { method: "POST", body: charms[i].name + " (" + charms[i].id + "): " + err }); }
    if (cell === PER - 1 || i === charms.length - 1) await fetch("/save/charms-" + Math.floor(i / PER), { method: "POST", body: await sheet.convertToBlob({ type: "image/webp", quality: 0.84 }) });
  }
  if (ids.length) await fetch("/save/charms.json", { method: "POST", body: JSON.stringify({ cols: COLS, rows: ROWS, ids }) });
  await fetch("/done", { method: "POST" });
} catch (err) { await fetch("/done", { method: "POST", body: String(err?.stack || err) }); }
</script>`;

mkdirSync(out, { recursive: true });
let n = 0;
const { promise, resolve } = Promise.withResolvers<string>();
const server = Bun.serve({
  port: 0, hostname: "127.0.0.1",
  async fetch(req) {
    const path = decodeURIComponent(new URL(req.url).pathname);
    if (req.method === "POST") {
      if (path === "/done") resolve(await req.text());
      else if (path === "/log") console.error("no preview:", await req.text());
      else if (path === "/save/charms.json") await Bun.write(out + "charms.json", await req.arrayBuffer());
      else if (/^\/save\/([0-9a-f]+|charms-\d+)$/.test(path)) { await Bun.write(out + path.slice(6) + ".webp", await req.arrayBuffer()); n++; }
      return new Response("ok");
    }
    if (path === "/") return new Response(page, { headers: { "Content-Type": "text/html" } });
    const file = path.startsWith("/assets/") ? Bun.file(src + path.slice(8)) : path === "/vendor/three.js" ? Bun.file(import.meta.dir + "/web/vendor/three.js") : null;
    return file && !path.includes("..") && (await file.exists()) ? new Response(file) : new Response("not found", { status: 404 });
  },
});
const profile = mkdtempSync(join(tmpdir(), "weapon-previews-"));
const proc = Bun.spawn([chrome, "--headless=new", `--user-data-dir=${profile}`, "--no-first-run", "--enable-unsafe-swiftshader", `http://127.0.0.1:${server.port}/`], { stdout: "ignore", stderr: "ignore" });
const error = await Promise.race([promise, Bun.sleep(900_000).then(() => "timed out after 15 minutes"), proc.exited.then(() => "Chrome closed early")]);
proc.kill(); await proc.exited; server.stop(true);
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* Chrome still lets go of it */ }
console.log(`${n} pictures in weapons-previews/`);
if (error) console.error(error);
process.exit(error ? 1 : 0); // the timeout above would keep the script open
