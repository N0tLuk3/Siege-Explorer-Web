// Step 2 of the operator repo (like Siege-Weapons for the weapons): builds ../Siege-Operator from the
// files that operators-convert.ts took out of the game. The operator viewer loads them from
// raw.githubusercontent.com.
//
//   bun operators-export.ts [--out=../Siege-Operator] [--jobs=14] [--commit]
//
//   catalog.json           the operators, for the list
//   operators/<id>.json    uniforms and headgear of an operator: pieces (model + materials) per entry
//   models/<piece>.glb     geometry, quantized, one mesh per material; no textures inside
//   packs/<id>-<n>.bin     all textures of an operator at 256 px, loaded ahead for quick swaps;
//   packs/<id>.json        the materials, and where each texture is in the packs (as skin-cache.js reads it)
//   textures/<a|n|o>/…     the same textures at full size (1024 px), loaded for what is picked
//   previews/<id>.webp     pictures for the list, made by operators-previews.ts
//
// Textures are AVIF: a = colour with the material's tints baked in (linear space, as the asset viewer's
// shader does it), n = normals, o = occlusion/roughness/metal as three.js reads them.
// --only=<name,name>: a trial with a few operators; give it an --out of its own, the list then has only these.
// Run it again after changes: only what is missing is made.
// --commit: as in weapons-export.ts, in parts of at most 1.5 GB.
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync, copyFileSync, renameSync, unlinkSync } from "node:fs";
import { createHash } from "node:crypto";
import { join, dirname } from "node:path";
import * as THREE from "three";
import { SRC, CACHE, TEX, findFiles, loadOperators, readGz, readJson } from "./operators-convert.ts";
import { SIDE, NAMES } from "./web/operators-sides.js";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const out = arg("out", import.meta.dir + "/../Siege-Operator").replaceAll("\\", "/");
const JOBS = Number(arg("jobs", "14")), SMALL = 256, PART = 2.5e6;
const small = `${CACHE}/small`;
type Image = { file: string; kind: "a" | "n" | "o"; tex: string; mask?: string; tint?: number[]; colors?: number[][]; alpha?: boolean };

// ---------- textures (child processes: bun operators-export.ts --encode=<list>) ----------
const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toSrgb = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

async function encodeList(list: Image[]) {
  const sharp = (await import("sharp")).default, decoder: any = await import("tex-decoder");
  sharp.concurrency(1);
  const byte = Float64Array.from({ length: 256 }, (_, i) => toLinear(i / 255));
  const back = Uint8Array.from({ length: 65536 }, (_, i) => Math.round(toSrgb(i / 65535) * 255));
  const texture = async (path: string) => {
    const b = new Uint8Array(await readGz(path)), v = new DataView(b.buffer, b.byteOffset, b.byteLength);
    const h = v.getUint32(12, true), w = v.getUint32(16, true), f = v.getUint32(128, true), body = b.subarray(148);
    const fn = { 71: decoder.decodeBC1, 77: decoder.decodeBC3, 80: decoder.decodeBC4, 83: decoder.decodeBC5, 98: decoder.decodeBC7 }[f as 71];
    let p: Uint8Array;
    if (fn) p = new Uint8Array(fn(body, w, h));
    else if (f === 28) p = body.slice(0, w * h * 4);
    else if (f === 61) { p = new Uint8Array(w * h * 4).fill(255); for (let i = 0; i < w * h; i++) p[i * 4] = p[i * 4 + 1] = p[i * 4 + 2] = body[i]; }
    else throw new Error(`texture format ${f}`);
    if (p.length !== w * h * 4) throw new Error("incomplete texture");
    // tex-decoder stores the first component of BC4/BC5 in byte 2
    if (f === 80 || f === 83) for (let i = 0; i < p.length; i += 4) { p[i] = p[i + 2]; if (f === 80) p[i + 1] = p[i]; else p[i + 2] = 0; }
    return { p, w, h };
  };
  for (const job of list) {
    const full = join(out, "textures", job.file), little = join(small, job.file);
    if (existsSync(full) && existsSync(little)) continue;
    try {
      const { p, w, h } = await texture(job.tex);
      if (job.kind === "a") {
        const mask = job.mask ? await texture(job.mask) : null, tint = (job.tint ?? [1, 1, 1]).map(toLinear);
        const colors = (job.colors ?? []).slice(0, 3).map((c) => c.map(toLinear));
        const plain = !mask && tint.every((v) => v === 1);
        if (!plain) for (let y = 0, i = 0; y < h; y++) {
          const my = mask ? Math.floor((y * mask.h) / h) * mask.w : 0;
          for (let x = 0; x < w; x++, i += 4) {
            const m = mask ? (my + Math.floor((x * mask.w) / w)) * 4 : 0;
            for (let c = 0; c < 3; c++) {
              let mult = tint[c];
              if (mask) { let k = 1; for (let n = 0; n < colors.length; n++) { const a = mask.p[m + n] / 255; k = k * (1 - a) + colors[n][c] * a; } mult *= k; }
              p[i + c] = back[Math.min(65535, Math.round(byte[p[i + c]] * mult * 65535))];
            }
          }
        }
      } else if (job.kind === "n") {
        for (let i = 0; i < p.length; i += 4) { const x = p[i] / 127.5 - 1, y = p[i + 1] / 127.5 - 1; p[i + 2] = Math.round((Math.sqrt(Math.max(0, 1 - x * x - y * y)) * 0.5 + 0.5) * 255); }
      } else {
        for (let i = 0; i < p.length; i += 4) { const metal = p[i]; p[i] = p[i + 2]; p[i + 1] = Math.max(10, 255 - p[i + 1]); p[i + 2] = metal; }
      }
      const image = (max: number, quality: number) => {
        let s = sharp(Buffer.from(p.buffer, p.byteOffset, p.length), { raw: { width: w, height: h, channels: 4 } });
        if (!job.alpha) s = s.removeAlpha();
        if (Math.max(w, h) > max) s = s.resize(max, max, { fit: "inside", kernel: "mitchell" });
        return s.avif({ quality, effort: 1, chromaSubsampling: "4:4:4" }).toBuffer();
      };
      for (const [to, data] of [[full, await image(TEX, 70)], [little, await image(SMALL, 60)]] as const) {
        mkdirSync(dirname(to), { recursive: true });
        writeFileSync(`${to}.${process.pid}`, data);
        renameSync(`${to}.${process.pid}`, to); // never half a file, also when two jobs make the same one
      }
    } catch (err) { console.error(`${job.file} (${job.tex}): ${err}`); }
  }
}
if (process.argv.some((a) => a.startsWith("--encode="))) {
  await encodeList(JSON.parse(readFileSync(arg("encode", ""), "utf8")));
  process.exit(0);
}

// ---------- geometry ----------
type Surface = { material: number; n: number; pos: Float32Array; nor: Float32Array; uv: Float32Array; idx: Uint32Array };
/** the converter's mesh format: packed Godot arrays, each with its length in front */
function parseMesh(b: Buffer): Surface[] {
  const magic = b.toString("ascii", 0, 4);
  if (magic !== "R6M1" && magic !== "R6M2") throw new Error("no mesh");
  let o = 12;
  const blob = () => { const n = b.readUInt32LE(o), d = b.subarray(o + 12, o + 4 + n); o += 4 + n; return d.buffer.slice(d.byteOffset, d.byteOffset + d.length) as ArrayBuffer; };
  const skinned = b.readUInt32LE(8), list: Surface[] = [];
  for (let s = b.readUInt32LE(4); s > 0; s--) {
    const material = b.readUInt32LE(o), n = b.readUInt32LE(o + 4);
    o += 12;
    const pos = new Float32Array(blob()), nor = new Float32Array(blob());
    blob();
    const uv = new Float32Array(blob()), idx = new Uint32Array(blob());
    if (skinned) { blob(); blob(); }
    if (magic === "R6M2") blob();
    if (n && idx.length) list.push({ material, n, pos, nor, uv, idx });
  }
  return list;
}
/** GLB with 16 bit positions and 8 bit normals (KHR_mesh_quantization); "m" in a primitive's extras is its material */
function writeGLB(surfaces: Surface[]) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const s of surfaces) for (let i = 0; i < s.pos.length; i++) { const c = i % 3; min[c] = Math.min(min[c], s.pos[i]); max[c] = Math.max(max[c], s.pos[i]); }
  const mid = min.map((v, c) => (v + max[c]) / 2), scale = Math.max(...min.map((v, c) => (max[c] - v) / 2), 1e-6);
  const chunks: Buffer[] = [], views: any[] = [], accessors: any[] = [], primitives: any[] = [];
  let off = 0;
  const add = (data: ArrayBufferView, stride: number, target: number, acc: any) => {
    const buf = Buffer.from(data.buffer, data.byteOffset, data.byteLength), pad = (4 - (buf.length % 4)) % 4;
    views.push({ buffer: 0, byteOffset: off, byteLength: buf.length, ...(stride ? { byteStride: stride } : {}), target });
    chunks.push(buf, Buffer.alloc(pad)); off += buf.length + pad;
    accessors.push({ bufferView: views.length - 1, ...acc });
    return accessors.length - 1;
  };
  for (const s of surfaces) {
    const p = new Int16Array(s.n * 4), n = new Int8Array(s.n * 4), lo = [32767, 32767, 32767], hi = [-32767, -32767, -32767];
    for (let i = 0; i < s.n; i++) for (let c = 0; c < 3; c++) {
      const v = (p[i * 4 + c] = Math.round(((s.pos[i * 3 + c] - mid[c]) / scale) * 32767));
      lo[c] = Math.min(lo[c], v); hi[c] = Math.max(hi[c], v);
      n[i * 4 + c] = Math.round(Math.max(-1, Math.min(1, s.nor[i * 3 + c])) * 127);
    }
    const idx = s.n < 65535 ? Uint16Array.from(s.idx) : s.idx;
    primitives.push({
      attributes: {
        POSITION: add(p, 8, 34962, { componentType: 5122, normalized: true, count: s.n, type: "VEC3", min: lo, max: hi }),
        NORMAL: add(n, 4, 34962, { componentType: 5120, normalized: true, count: s.n, type: "VEC3" }),
        TEXCOORD_0: add(s.uv, 8, 34962, { componentType: 5126, count: s.n, type: "VEC2" }),
      },
      indices: add(idx, 0, 34963, { componentType: s.n < 65535 ? 5123 : 5125, count: idx.length, type: "SCALAR" }),
      extras: { m: s.material },
    });
  }
  const json = Buffer.from(JSON.stringify({
    asset: { version: "2.0", generator: "operators-export.ts" }, extensionsUsed: ["KHR_mesh_quantization"], extensionsRequired: ["KHR_mesh_quantization"],
    scene: 0, scenes: [{ nodes: [0] }], nodes: [{ mesh: 0, translation: mid, scale: [scale, scale, scale] }],
    meshes: [{ primitives }], buffers: [{ byteLength: off }], bufferViews: views, accessors,
  }));
  const js = Buffer.concat([json, Buffer.alloc((4 - (json.length % 4)) % 4, 32)]), head = Buffer.alloc(20), bin = Buffer.alloc(8);
  head.write("glTF", 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(28 + js.length + off, 8); head.writeUInt32LE(js.length, 12); head.write("JSON", 16);
  bin.writeUInt32LE(off, 0); bin.write("BIN\0", 4);
  return Buffer.concat([head, js, bin, ...chunks]);
}

// ---------- where pieces sit (as _align_by_bones and _fix_pieces in the asset viewer) ----------
const AXES = new THREE.Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1), AXES_INV = AXES.clone().invert();
const UP = new THREE.Matrix4().makeRotationX(Math.PI / 2);
const ALIGN_MIN = 0.2;
type Vis = { json: any; box: THREE.Box3; bones: Map<string, THREE.Matrix4>; tris: number };
const meets = (a: THREE.Box3, b: THREE.Box3) => a.min.x < b.max.x && a.max.x > b.min.x && a.min.y < b.max.y && a.max.y > b.min.y && a.min.z < b.max.z && a.max.z > b.min.z;
/** per piece: "" as it is, "-" hidden, or a matrix. body and head: visuals in order */
function place(body: Vis[], head: Vis[]) {
  const at: (THREE.Matrix4 | null)[] = [...body, ...head].map(() => null), hidden = at.map(() => false);
  let ref: Vis | null = null;
  for (const v of body) if (v.bones.size && (!ref || v.json.verts > ref.json.verts)) ref = v;
  if (ref) head.forEach((v, i) => {
    const common = [...v.bones.keys()].find((k) => ref!.bones.has(k));
    if (!common) return;
    const t = ref!.bones.get(common)!.clone().invert().multiply(v.bones.get(common)!);
    if (new THREE.Vector3().setFromMatrixPosition(t).length() > ALIGN_MIN) at[body.length + i] = t;
  });
  const size = (b: THREE.Box3) => b.getSize(new THREE.Vector3());
  let main: THREE.Box3 | null = null, tallest = 0;
  for (const v of body) if (size(v.box).y > tallest) { tallest = size(v.box).y; main = v.box; }
  if (tallest >= 0.5) {
    const near = main!.clone().expandByScalar(0.05), all = [...body, ...head];
    all.forEach((v, i) => {
      if (meets(v.box, near)) return;
      // an aligned piece was measured from its own origin: only look at it where it is now
      if (at[i] && meets(v.box.clone().applyMatrix4(at[i]!), near)) return;
      if (meets(v.box.clone().applyMatrix4(UP), near)) at[i] = UP;
      else if (size(v.box).length() < 0.4) hidden[i] = true;
    });
    all.forEach((v, i) => {
      const b = at[i] ? v.box.clone().applyMatrix4(at[i]!) : v.box, c = b.getCenter(new THREE.Vector3());
      if (size(b).length() < 0.4 && c.y < 0.2 && Math.abs(c.x) < 0.15) hidden[i] = true;
    });
  }
  return at.map((m, i) => (hidden[i] ? "-" : m ? m.elements.map((v) => +v.toFixed(6)) : ""));
}

// ---------- build ----------
const files = findFiles(), old = `${SRC}/data/cache2`;
/** a converted file; what this game version no longer has comes out of the asset viewer's own cache */
const find = (...names: string[]) => { for (const n of names) { const p = files.get(n) ?? (existsSync(`${old}/${n}.gz`) ? `${old}/${n}.gz` : ""); if (p) return p; } return ""; };
const beside = (json: string, tex: string) => join(dirname(json), `${tex}.gz`);
const put = (rel: string, data: Uint8Array | string) => { const to = join(out, rel); mkdirSync(dirname(to), { recursive: true }); const b = Buffer.from(data as any); if (existsSync(to) && statSync(to).size === b.length && readFileSync(to).equals(b)) return; writeFileSync(to, b); };

const operators = await loadOperators();
const info = await Bun.file(`${SRC}/data/iteminfo.json`).json();
const only = arg("only", "").split(",").filter(Boolean);
const missing = { pieces: new Set<string>(), entries: 0, textures: 0 };

const visuals = new Map<string, Vis | null>();
async function visual(uid: string): Promise<Vis | null> {
  if (visuals.has(uid)) return visuals.get(uid)!;
  let r: Vis | null = null;
  const path = find(`v3_${uid}_0.json`);
  if (path) {
    const json = await readJson(path), mesh = beside(path, json.mesh);
    if (existsSync(mesh)) {
      const surfaces = parseMesh(await readGz(mesh));
      if (surfaces.length) {
        put(`models/${uid}.glb`, writeGLB(surfaces));
        const bones = new Map<string, THREE.Matrix4>();
        for (const [k, ...m] of json.bones ?? []) bones.set(String(k), AXES.clone().multiply(new THREE.Matrix4().fromArray(m)).multiply(AXES_INV));
        r = { json, bones, box: new THREE.Box3(new THREE.Vector3(...json.aabb[0]), new THREE.Vector3(...json.aabb[1])), tris: surfaces.reduce((n, s) => n + s.idx.length / 3, 0) };
        for (const s of surfaces) for (let i = 0; i < s.n; i++) r.box.expandByPoint(new THREE.Vector3(s.pos[i * 3], s.pos[i * 3 + 1], s.pos[i * 3 + 2]));
      }
    }
  }
  if (!r) missing.pieces.add(uid);
  visuals.set(uid, r);
  return r;
}

// The alpha channel of the game's colour textures is see-through only on hair and nets. On faces it is
// the wetness of the skin, on most headgear a mask for paint, often empty: cut out by it, Ash had no
// mouth and Dokkaebi no hair. So: never on faces, on hair unless it is empty, elsewhere only when it is
// full of small holes (share of 4×4 blocks with both clear and opaque pixels; nets and fringes are
// above 0.2, paint masks below 0.1).
const FACE = "b07885621", HAIR = ["a4722ed5d", "d8cc688e9", "1134cb4e0"]; // material templates
function seeThrough(b: Buffer, template: string) {
  if (template === FACE || b.length < 164 || b.readUInt32LE(128) !== 77) return false;
  const n = (b.readUInt32LE(12) >> 2) * (b.readUInt32LE(16) >> 2);
  let on = 0, mixed = 0;
  for (let k = 0; k < n; k++) { const x = b[148 + k * 16], y = b[149 + k * 16], hi = Math.max(x, y); if (hi > 40) on++; if (hi > 170 && Math.min(x, y) < 70) mixed++; }
  return on >= n * 0.02 && (HAIR.includes(template) || mixed / on >= 0.12);
}
/** (nearly) without colour? Only such textures are tinted with the slot-3 colour (Castle's navy uniform) */
function isGrey(b: Buffer) {
  const f = b.readUInt32LE(128), bs = f === 71 ? 8 : f === 77 ? 16 : 0, co = f === 71 ? 0 : 8;
  if (!bs) return true;
  const n = Math.floor((b.length - 148) / bs), step = Math.max(1, Math.floor(n / 512));
  let spread = 0, count = 0;
  for (let k = 0; k < n; k += step) for (const e of [0, 2]) {
    const c = b.readUInt16LE(148 + k * bs + co + e), rgb = [(c >> 11) / 31, ((c >> 5) & 63) / 63, (c & 31) / 31];
    spread += Math.max(...rgb) - Math.min(...rgb); count++;
  }
  return !count || spread / count < 0.08;
}

const empty = new Set<string>(); // materials this installation has no data for
const images = new Map<string, Image>(), materials = new Map<string, any>();
async function material(uid: string, template: string) {
  if (materials.has(uid)) return materials.get(uid);
  const path = find(`mt8_${uid}_${TEX}.json`, `mt8_${uid}_2048.json`);
  const j = path ? await readJson(path) : {}, slots = j.slots ?? {};
  // pink is the artists' placeholder, left in the base colour of a few materials (a Grim uniform, a Hibana one): no tint
  if (j.base && String(j.base) === "1,0.0706,0.8") delete j.base;
  const tex = (n: number) => { const f = slots[n]?.f; if (!f) return ""; const p = beside(path, f); if (existsSync(p)) return p; missing.textures++; return ""; };
  const id = (p: string) => /t_([0-9a-f]+)_\d+\.dds\.gz$/.exec(p)![1];
  const m: any = { slots: {} };
  if (!Object.keys(slots).length && !j.base && !j.colors?.length) { if (j.opacity === 0) m.hide = 1; else empty.add(uid); }
  const use = (kind: Image["kind"], file: string, image: Omit<Image, "kind" | "file">) => { const f = `${kind}/${file}.avif`; images.set(f, { kind, file: f, ...image }); m.slots[kind] = { f }; };
  const a = tex(0), n = tex(1), o = tex(2), mask = tex(7);
  if (a) {
    const raw = await readGz(a);
    let tint: number[] = j.base?.length >= 3 ? j.base.slice(0, 3) : [1, 1, 1];
    if (j.tint?.length >= 3 && !slots[7] && isGrey(raw)) tint = tint.map((v, c) => toSrgb(toLinear(v) * toLinear(j.tint[c])));
    const colors = mask ? (j.colors ?? []).slice(0, 3) : [];
    const alpha = !slots[10] && !!(slots[0].cut || slots[0].strands) && seeThrough(raw, template);
    if (alpha) m.cut = 1; // used on headgear only
    const plain = !mask && tint.every((v) => v === 1);
    const key = createHash("sha1").update(JSON.stringify([id(a), mask && id(mask), tint, colors, alpha])).digest("hex").slice(0, 12);
    use("a", plain ? id(a) + (alpha ? "a" : "") : key, { tex: a, ...(mask ? { mask, colors } : {}), tint, alpha });
  } else if (j.base?.length >= 3) m.color = j.base.slice(0, 3);
  if (n) use("n", id(n), { tex: n });
  if (o) use("o", id(o), { tex: o });
  if (!Object.keys(slots).length && j.base?.length >= 3) { if (j.opacity > 0 && j.opacity < 0.98) m.glass = j.opacity; else m.metal = 1; } // only a colour, no texture: glass or plain metal
  materials.set(uid, m);
  return m;
}

mkdirSync(out, { recursive: true });
const t0 = Date.now(), log = (s: string) => console.log(`[${Math.round((Date.now() - t0) / 1000)} s] ${s}`);
const seasonOrder = (s?: string) => { const m = /^Y(\d+)S(\d+)$/.exec(s ?? ""); return m ? +m[1] * 100 + +m[2] : 0; };
const tidy = (s: string) => { const r = s.replace(/[\s_]+/g, " ").trim(); return r === r.toLowerCase() ? r.replace(/(^|\s)\S/g, (c) => c.toUpperCase()) : r; };
const built: any[] = [];
for (const o of only.length ? operators.filter((x: any) => only.includes(x.name)) : operators) {
  const name = NAMES[o.name] ?? o.name;
  const raw: Record<string, { entry: any; vis: Vis[] }[]> = { uniforms: [], heads: [] };
  for (const kind of ["uniforms", "heads"]) for (const e of o[kind]) {
    const vis: Vis[] = [], pieces: any[] = [];
    for (const uid of e.vis) {
      const v = await visual(uid);
      if (!v) continue;
      vis.push(v);
      const mats = v.json.materials.map((m: any) => e.remap?.[m.uid] ?? m.uid);
      for (const [i, m] of mats.entries()) await material(m, v.json.materials[i].uid);
      pieces.push({ m: uid, mats });
    }
    const all = pieces.flatMap((p) => p.mats);
    if (!pieces.length || all.filter((m: string) => empty.has(m)).length > all.length / 2) { missing.entries++; console.log(`\nleft out, no model or no materials: ${name}, ${kind}, ${e.name ?? "standard"}`); continue; }
    const i = info[e.id] ?? {}, label = e.name ? tidy(e.name) : "";
    raw[kind].push({ vis, entry: { id: e.id, name: label, ...(i.season ? { season: i.season } : {}), ...(i.rarity_key ? { rarity: i.rarity_key } : {}), ...(!label || label.toUpperCase() === "DEFAULT" ? { std: 1 } : {}), pieces } });
  }
  if (!raw.uniforms.length) { console.warn(`${name}: no uniform`); continue; }
  for (const kind of ["uniforms", "heads"]) raw[kind].sort((a, b) => (b.entry.std ?? 0) - (a.entry.std ?? 0) || seasonOrder(b.entry.season) - seasonOrder(a.entry.season) || a.entry.name.localeCompare(b.entry.name, "en", { numeric: true }));
  // several with the same name: numbered, so they can be told apart (and each finds its headgear)
  for (const kind of ["uniforms", "heads"]) {
    const seen = new Map<string, number>();
    for (const { entry: e } of raw[kind]) { const k = e.std ? "" : `${e.name}|${e.season}`, c = (seen.get(k) ?? 0) + 1; seen.set(k, c); if (c > 1) e.no = c; }
  }
  // the pieces of a head are placed against the standard uniform: every uniform of an operator has the same rig
  const set = (e: any, at: any[]) => e.pieces.forEach((p: any, i: number) => { if (at[i] === "-") p.hide = 1; else if (at[i]) p.at = at[i]; });
  for (const u of raw.uniforms) set(u.entry, place(u.vis, []));
  for (const h of raw.heads) set(h.entry, place(raw.uniforms[0].vis, h.vis).slice(raw.uniforms[0].vis.length));
  built.push({ id: o.id, name, uniforms: raw.uniforms.map((x) => x.entry), heads: raw.heads.map((x) => x.entry) });
  process.stdout.write(`\r${built.length} / ${operators.length} operators, ${images.size} textures   `);
}
console.log();
log(`${visuals.size} models (${missing.pieces.size} not found), ${materials.size} materials, ${images.size} textures; ${missing.entries} entries left out, ${missing.textures} texture files missing`);

// textures: spread over child processes
const todo = [...images.values()].filter((i) => !existsSync(join(out, "textures", i.file)) || !existsSync(join(small, i.file)));
await Promise.all(Array.from({ length: JOBS }, async (_, n) => {
  const list = todo.filter((_, i) => i % JOBS === n);
  if (!list.length) return;
  const file = join(CACHE, `encode-${n}.json`);
  writeFileSync(file, JSON.stringify(list));
  const p = Bun.spawn([process.execPath, import.meta.path, `--encode=${file}`, `--out=${out}`], { stdout: "inherit", stderr: "inherit" });
  if ((await p.exited) !== 0) throw new Error(`texture job ${n} failed`);
}));
log(`${todo.length} textures made`);

// packs and JSON per operator
const list: any[] = [];
for (const o of built) {
  const used: Record<string, any> = {}, at: Record<string, [number, number, number]> = {}, parts: Buffer[] = [];
  let chunks: Buffer[] = [], size = 0;
  const flush = () => { if (size) parts.push(Buffer.concat(chunks)); chunks = []; size = 0; };
  for (const e of [...o.uniforms, ...o.heads]) for (const p of e.pieces) for (const uid of p.mats) {
    if (used[uid]) continue;
    const m = (used[uid] = structuredClone(materials.get(uid)));
    for (const [k, s] of Object.entries<any>(m.slots)) {
      if (at[s.f]) continue;
      const file = join(small, s.f);
      if (!existsSync(file)) { delete m.slots[k]; continue; } // could not be decoded: without it
      const data = readFileSync(file);
      at[s.f] = [parts.length, size, data.length]; chunks.push(data); size += data.length;
      if (size >= PART) flush();
    }
  }
  flush();
  put(`packs/${o.id}.json`, JSON.stringify({ parts: parts.map((p, i) => ({ file: `packs/${o.id}-${i}.bin`, bytes: p.length })), materials: used, files: at }));
  parts.forEach((p, i) => put(`packs/${o.id}-${i}.bin`, p));
  put(`operators/${o.id}.json`, JSON.stringify({ id: o.id, name: o.name, uniforms: o.uniforms, heads: o.heads }));
  const first = [...o.uniforms[0].pieces, ...(o.heads[0]?.pieces ?? [])].filter((p: any) => !p.hide);
  list.push({
    id: o.id, name: o.name, side: SIDE[o.name] ?? "other", uniforms: o.uniforms.length, heads: o.heads.length,
    triangles: first.reduce((n: number, p: any) => n + visuals.get(p.m)!.tris, 0), bytes: first.reduce((n: number, p: any) => n + statSync(join(out, `models/${p.m}.glb`)).size, 0),
    pack: parts.reduce((n, p) => n + p.length, 0),
  });
}
put("catalog.json", JSON.stringify({ operators: list.sort((a, b) => a.name.localeCompare(b.name, "en")) }));
// files of an earlier run that nothing uses any more
if (!only.length) {
  const used = new Set([...[...images.keys()].map((f) => `textures/${f}`), ...built.flatMap((o) => [...o.uniforms, ...o.heads].flatMap((e: any) => e.pieces.map((p: any) => `models/${p.m}.glb`)))]);
  let gone = 0;
  for (const d of ["models", "textures/a", "textures/n", "textures/o"]) for (const f of readdirSync(join(out, d))) if (!used.has(`${d}/${f}`)) { unlinkSync(join(out, d, f)); gone++; }
  log(`${gone} unused files removed`);
}
const previews = import.meta.dir + "/operators-previews";
if (existsSync(previews)) for (const f of readdirSync(previews)) put(`previews/${f}`, readFileSync(join(previews, f)));
put(".gitattributes", "# keep every file byte for byte (JSON included)\n* -text\n");
copyFileSync(import.meta.dir + "/weapons-LICENSE", join(out, "LICENSE"));
put("README.md", `# Siege Operator

Operator models for the operator viewer of [Siege Explorer](https://r6siege.net/operators.html):
\`catalog.json\`, list pictures (\`previews/\`), the uniforms and headgear of each operator (\`operators/\`),
models (\`models/*.glb\`, geometry only), all textures of an operator at ${SMALL} px in a few files (\`packs/\`)
and the same textures at up to ${TEX} px (\`textures/\`, AVIF: \`a\` colour, \`n\` normals, \`o\` occlusion, roughness, metal).
The browser loads the files from here when an operator is opened.

Unofficial fan project, not affiliated with Ubisoft. All game content belongs to Ubisoft
Entertainment or the respective rights holders, see [LICENSE](LICENSE).

Made by \`operators-convert.ts\` and \`operators-export.ts\` in the website repo. Do not edit by hand.
`);
log(`${list.length} operators, ${list.reduce((n, o) => n + o.uniforms, 0)} uniforms, ${list.reduce((n, o) => n + o.heads, 0)} headgears; packs ${(list.reduce((n, o) => n + o.pack, 0) / 1e6).toFixed(0)} MB`);

if (process.argv.includes("--commit")) {
  const git = (...a: string[]) => { const p = Bun.spawnSync(["git", ...a], { cwd: out, stdout: "pipe", stderr: "inherit" }); if (p.exitCode !== 0) throw new Error(`git ${a.join(" ")} failed`); return p.stdout.toString(); };
  if (!existsSync(join(out, ".git"))) { git("init", "-b", "main"); git("config", "core.autocrlf", "false"); }
  git("config", "core.compression", "1"); git("config", "pack.window", "0"); git("config", "gc.auto", "0"); // images are compressed already
  const open = git("status", "--porcelain", "-z", "-uall", "--no-renames").split("\0").filter(Boolean).map((l) => l.slice(3));
  // the list last, so the repo never names files that are not there yet
  const order = [...open.filter((p) => p !== "catalog.json"), ...open.filter((p) => p === "catalog.json")].map((path) => ({ path, size: existsSync(join(out, path)) ? statSync(join(out, path)).size : 0 }));
  let part: string[] = [], size = 0, n = 0;
  const flush = () => {
    if (!part.length) return;
    const add = Bun.spawnSync(["git", "--literal-pathspecs", "add", "--pathspec-from-file=-", "--pathspec-file-nul"], { cwd: out, stdin: new TextEncoder().encode(part.join("\0")), stderr: "inherit" });
    if (add.exitCode !== 0) throw new Error("git add failed");
    git("commit", "-q", "-m", `operator assets, part ${++n}`);
    console.log(`commit ${n}: ${part.length} files, ${(size / 1e9).toFixed(2)} GB`);
    part = []; size = 0;
  };
  for (const f of order) { if (size + f.size > 1.5e9) flush(); part.push(f.path); size += f.size; }
  flush();
}
