// Renders every operator (standard uniform and headgear, waist up) for the operator list
// (operators-previews/<id>.webp, 360×440, transparent) with the viewer's own three.js in a headless
// Chrome. Run after operators-export.ts, then run the export again: it copies them into the repo.
//
//   bun operators-previews.ts [--src=../Siege-Operator] [--only=<id,id>] [--chrome=<path of chrome.exe>]
import { mkdirSync, mkdtempSync, rmSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const src = arg("src", import.meta.dir + "/../Siege-Operator").replaceAll("\\", "/") + "/";
const out = import.meta.dir.replaceAll("\\", "/") + "/operators-previews/";
const chrome = arg("chrome", "C:/Program Files/Google/Chrome/Application/chrome.exe");
const only = arg("only", "").split(",").filter(Boolean);
if (!existsSync(chrome)) throw new Error(`Chrome not found at ${chrome} (set --chrome=)`);

const page = `<!doctype html><script type="module">
import * as THREE from "/vendor/three.js";
const W = 360, H = 440, only = ${JSON.stringify(only)};
const json = async (p) => (await fetch("/assets/" + p)).json();
try {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setClearColor(0, 0); renderer.setPixelRatio(2); renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.85;
  const scene = new THREE.Scene(), pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;
  scene.add(new THREE.HemisphereLight(0xf0f4ff, 0x565b62, 0.8));
  for (const [c, i, p] of [[0xfff1dd, 2.2, [3, 5, 4]], [0xc6d9ff, 1.8, [-4, 2, -3]], [0xffffff, 0.8, [-3, 1, 4]]]) { const l = new THREE.DirectionalLight(c, i); l.position.set(...p); scene.add(l); }
  const small = new OffscreenCanvas(W, H), ctx = small.getContext("2d"); ctx.imageSmoothingQuality = "high";
  for (const e of (await json("catalog.json")).operators) {
    if (only.length && !only.includes(e.id)) continue;
    try {
      const data = await json("operators/" + e.id + ".json"), mats = (await json("packs/" + e.id + ".json")).materials;
      const root = new THREE.Group(), made = [];
      const add = async (item, holes) => { for (const p of item?.pieces ?? []) {
        if (p.hide) continue;
        const part = (await new THREE.GLTFLoader().loadAsync("/assets/models/" + p.m + ".glb")).scene, own = {};
        for (const uid of new Set(p.mats)) {
          const m = mats[uid], mat = (own[uid] = new THREE.MeshStandardMaterial({ side: THREE.DoubleSide, aoMapIntensity: 0.7, metalness: m.metal ? 0.9 : m.slots.o ? 1 : 0.1, roughness: m.metal ? 0.3 : m.glass ? 0.08 : m.slots.o ? 1 : 0.6 }));
          if (!m.slots.a) mat.color.setRGB(...(m.color || [0.62, 0.62, 0.64]), THREE.SRGBColorSpace);
          for (const [k, s] of Object.entries(m.slots)) {
            const r = await fetch("/assets/textures/" + s.f);
            if (!r.ok) throw new Error(s.f);
            const tx = new THREE.Texture(await createImageBitmap(await r.blob(), { premultiplyAlpha: "none", colorSpaceConversion: "none" }));
            tx.colorSpace = k === "a" ? THREE.SRGBColorSpace : THREE.NoColorSpace; tx.flipY = false; tx.wrapS = tx.wrapT = THREE.RepeatWrapping; tx.anisotropy = 8; tx.needsUpdate = true;
            if (k === "a") mat.map = tx; else if (k === "n") mat.normalMap = tx; else mat.roughnessMap = mat.metalnessMap = mat.aoMap = tx;
            made.push(tx);
          }
          mat.visible = !m.hide;
          if (holes && m.cut) mat.alphaTest = 0.4;
          if (m.glass) { mat.transparent = true; mat.depthWrite = false; mat.opacity = m.glass; }
          made.push(mat);
        }
        part.traverse((o) => { if (o.isMesh) { o.material = own[p.mats[o.geometry.userData.m]] ?? o.material; made.push(o.geometry); } });
        const at = new THREE.Group(); if (p.at) at.applyMatrix4(new THREE.Matrix4().fromArray(p.at)); at.add(part); root.add(at);
      } };
      await add(data.uniforms[0], false); await add(data.heads[0], true);
      root.rotation.y = Math.PI - 0.35; root.updateMatrixWorld(true);
      const top = new THREE.Box3().setFromObject(root, true).max.y, h = 0.98, w = (h * W) / H, mid = Math.min(top, 2.1) + 0.04 - h / 2;
      const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.01, 100);
      cam.position.set(0, mid + 0.4, 10); cam.lookAt(0, mid, 0);
      scene.add(root); renderer.render(scene, cam); scene.remove(root);
      ctx.clearRect(0, 0, W, H); ctx.drawImage(renderer.domElement, 0, 0, W, H);
      await fetch("/save/" + e.id, { method: "POST", body: await small.convertToBlob({ type: "image/webp", quality: 0.86 }) });
      for (const x of made) { x.dispose(); x.image?.close?.(); }
    } catch (err) { await fetch("/log", { method: "POST", body: e.name + " (" + e.id + "): " + err }); }
  }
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
      else if (/^\/save\/[0-9a-f]+$/.test(path)) { await Bun.write(out + path.slice(6) + ".webp", await req.arrayBuffer()); n++; }
      return new Response("ok");
    }
    if (path === "/") return new Response(page, { headers: { "Content-Type": "text/html" } });
    const file = path.startsWith("/assets/") ? Bun.file(src + path.slice(8)) : path === "/vendor/three.js" ? Bun.file(import.meta.dir + "/web/vendor/three.js") : null;
    return file && !path.includes("..") && (await file.exists()) ? new Response(file) : new Response("not found", { status: 404 });
  },
});
const profile = mkdtempSync(join(tmpdir(), "operator-previews-"));
const proc = Bun.spawn([chrome, "--headless=new", `--user-data-dir=${profile}`, "--no-first-run", "--enable-unsafe-swiftshader", `http://127.0.0.1:${server.port}/`], { stdout: "ignore", stderr: "ignore" });
const error = await Promise.race([promise, Bun.sleep(900_000).then(() => "timed out after 15 minutes"), proc.exited.then(() => "Chrome closed early")]);
proc.kill(); await proc.exited; server.stop(true);
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch { /* Chrome still lets go of it */ }
console.log(`${n} pictures in operators-previews/`);
if (error) console.error(error);
process.exit(error ? 1 : 0); // the timeout above would keep the script open
