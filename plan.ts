// Draws the floor plans for the page header from real maps: reads the geometry of a map from the
// map repo, cuts it at one height and writes web/plans/<id>.svg, plus web/plans.js with the list.
// The page shows a random one on every visit.
//   bun plan.ts            all plans
//   bun plan.ts bank       only maps whose folder contains "bank" (the list stays complete)
// Every map gets one plan for each season in web/maps.json; the floors take turns. The geometry of
// all seasons is about 5 GB: MAPS_DIR=<folder with Y1S0/, Y1S1/, ...> reads it from disk instead.
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { inflateRawSync } from "node:zlib";

// map folder (without the part after pvpNN_ where that changed), short id, plans: [floor, height of the cut, left, bottom, right, top], all
// in metres and map coordinates. Floors: b basement, g ground, u upper, t second upper (top),
// lo/hi lower/upper level, d1..d4 decks, c cargo hold, m main deck. Their names are in i18n.js.
type Cut = [string, number, number, number, number, number];
const PLANS: [string, string, Cut[]][] = [
  ["pvp01_house_v2", "house", [["b", 1.5, 1.8, 3.6, 36.5, 27.9], ["g", 4.6, 4.3, 3.6, 36.2, 27.7], ["u", 8.25, 4, 3.6, 36.3, 28]]],
  ["pvp02_oregon", "oregon", [["g", 1.65, -49.5, -50.8, 11, -8], ["u", 5.05, -50, -50.8, 11, -8]]],
  ["pvp03_hereford_playgo", "hereford", [["b", -2.55, 87.5, 93, 115.5, 121], ["g", 1.65, 81, 90, 113, 118.5], ["u", 5.25, 87.5, 90, 113, 118.5], ["t", 8.65, 89, 92.5, 113, 113.5]]],
  ["pvp04_clubhouse", "clubhouse", [["b", -3.15, -82.5, 64.5, -52.5, 108], ["g", 1.65, -108, 60.5, -43, 110.5], ["u", 5.65, -87.5, 60.5, -47, 108]]],
  ["pvp05_plane", "plane", [["c", 1.85, -9, -90, 6.5, 11], ["m", 5.25, -8, -90, 7, 29]]],
  ["pvp06_yacht", "yacht", [["d1", 3.45, 6.5, 67, 28.9, 137], ["d2", 6.85, 6.5, 68, 28.7, 147.5], ["d3", 10.25, 4, 88, 31, 144], ["d4", 13.65, 6, 85, 29, 142.5]]],
  ["pvp07_consulate", "consulate", [["b", 1.25, -20, 0.2, 30, 27], ["g", 4.65, -20.5, -4.5, 32, 27], ["u", 9.05, -20.5, -1.5, 32, 27]]],
  ["pvp08_bank", "bank", [["b", -2.55, -83, -8, -39.5, 23.5], ["g", 1.25, -96, -10.4, -34.5, 37], ["u", 5.25, -96, -10.4, -35, 37]]],
  ["pvp09_kanal", "kanal", [["b", 0.85, -76, -132.5, -19, -97.5], ["g", 5.25, -76.5, -132.5, -17, -98], ["u", 8.65, -46.5, -127, -20, -101]]],
  ["pvp10_chalet", "chalet", [["g", 1.25, -18.5, -28, 20, 23.5], ["u", 5.65, -17.5, -28, 19.5, 24.5]]],
  ["pvp11_", "university", [["g", 1.25, -22, -7, 34, 31.5], ["u", 5.65, -22, -6.7, 34, 21]]],
  ["pvp12_russiancafe", "kafe", [["g", 1.25, -35, -21.5, 9, 12.5], ["u", 5.65, -26.5, -18.5, 9, 12.5], ["t", 10.05, -26.5, -18.5, 9, 12.5]]],
  ["pvp13_border", "border", [["g", 1.05, 71, -95.5, 115.5, -62.5], ["u", 5.45, 73, -95.5, 115, -60]]],
  ["pvp14_favela", "favela", [["lo", 3.65, 89.5, 28, 116, 62], ["hi", 7.05, 89, 28, 119, 62]]],
  ["pvp16_ibiza", "coastline", [["g", 4.25, 14.5, 26.5, 66.5, 67.8], ["u", 7.65, 23, 28, 66.5, 65.5]]],
  ["pvp17_themepark", "themepark", [["g", 1.25, -18.5, -35.5, 44.5, 3.5], ["u", 5.65, -18.5, -35.5, 47, 4]]],
  ["pvp19_tower", "tower", [["lo", -0.95, -42, -34, 42, 34], ["hi", 3.45, -42, -34, 42, 34]]],
  ["pvp15_temple", "skyscraper", [["lo", 2.25, 53.5, -42, 103, -9], ["hi", 7.05, 53, -42, 103, -9]]],
];
const W = 650, HT = 490, PAD = 5; // every picture has the same size

const mapsDir = process.env.MAPS_DIR;
const here = import.meta.dir, cacheDir = here + "/target/plan-cache";
const list = JSON.parse(await Bun.file(here + "/web/maps.json").text());
mkdirSync(here + "/web/plans", { recursive: true });
mkdirSync(cacheDir, { recursive: true });

type P = [number, number];
type Surf = { slot: number; v: Float32Array; ix: Uint16Array; box: number[] };
type Map3D = { scene: any; meshes: Map<number, Surf[]>; m: Float32Array; draw: boolean[] };
// helper surfaces and plants are left out, as far as the materials tell
const hidden = /block|nodraw|collision|volume|occlu|portal|trigger|invisible|editor|shadow|proxy|light(cone|shaft)|fog|vfx|godray|obsolete/i;

function readMesh(d: Buffer) {
  const out: Surf[] = [];
  let q = 4;
  for (let i = d.readUInt32LE(0); i > 0 && q + 36 <= d.length; i--) {
    const slot = d.readUInt32LE(q), nv = d.readUInt32LE(q + 4), ni = d.readUInt32LE(q + 8);
    const box = [12, 16, 20, 24, 28, 32].map((o) => d.readFloatLE(q + o));
    const v = new Float32Array(nv * 3), ix = new Uint16Array(ni);
    q += 36;
    for (let k = 0; k < nv; k++) for (let a = 0; a < 3; a++) v[k * 3 + a] = d.readFloatLE(q + k * 28 + a * 4);
    q += nv * 28;
    for (let k = 0; k < ni; k++) ix[k] = d.readUInt16LE(q + k * 2);
    q += ni * 2 + (ni % 2 ? 2 : 0);
    out.push({ slot, v, ix, box });
  }
  return out;
}
async function loadMap(map: any): Promise<Map3D> {
  let scene: any;
  const xf: [number, Buffer][] = [], meshes = new Map<number, Surf[]>();
  for (const f of map.files.filter((f: string) => /^(scene|geo)_/.test(f))) {
    const disk = `${mapsDir}/${map.dir}/${f}`;
    const local = mapsDir && existsSync(disk) ? disk : `${cacheDir}/${map.dir.replaceAll("/", "_")}_${f}`;
    if (!existsSync(local)) {
      const r = await fetch(`${list.base}${map.dir}/${f}`);
      if (!r.ok) throw new Error(`${map.dir}/${f}: HTTP ${r.status}`);
      await Bun.write(local, await r.arrayBuffer());
    }
    const b = Buffer.from(await Bun.file(local).arrayBuffer());
    for (let p = 4; p + 20 <= b.length;) {
      const kind = b.readUInt32LE(p), id = Number(b.readBigUInt64LE(p + 4)), raw = b.readUInt32LE(p + 12), stored = b.readUInt32LE(p + 16);
      p += 20;
      const s = b.subarray(p, p += stored), d = stored < raw ? inflateRawSync(s) : s;
      if (kind === 1) scene = JSON.parse(d.toString());
      else if (kind === 2) meshes.set(id, readMesh(d));
      else if (kind === 4) xf.push([id, d]);
    }
  }
  const xb = Buffer.concat(xf.sort((a, b) => a[0] - b[0]).map((x) => x[1]));
  const m = new Float32Array(xb.length >> 2);
  for (let i = 0; i < m.length; i++) m[i] = xb.readFloatLE(i * 4);
  const draw = scene.materials.map((x: any) => !hidden.test(x.name ?? "") && !x.cutout && !x.soft && !!(x.glass || x.name || x.slots.some((s: number[]) => s[0] < 2)));
  return { scene, meshes, m, draw };
}

/** every object that the cut meets: its lines, and whether it is tall enough to be a wall */
function cut({ scene, meshes, m, draw }: Map3D, [, H, x0, y0, x1, y1]: Cut) {
  const lines: { pts: P[]; wall: boolean }[] = [];
  for (const g of scene.groups) {
    const ms = meshes.get(g.mesh)?.filter((s) => draw[g.mats[s.slot]]);
    if (!ms?.length) continue;
    for (let k = 0; k < g.count; k++) {
      const o = (g.first + k) * 12;
      if (o + 12 > m.length) break;
      const at = (x: number, y: number, z: number) => [0, 1, 2].map((r) => m[o + r] * x + m[o + 3 + r] * y + m[o + 6 + r] * z + m[o + 9 + r]);
      const mn = [1e9, 1e9, 1e9], mx = [-1e9, -1e9, -1e9];
      for (const { box } of ms) for (let c = 0; c < 8; c++) at(box[c & 1 ? 3 : 0], box[c & 2 ? 4 : 1], box[c & 4 ? 5 : 2]).forEach((v, a) => { mn[a] = Math.min(mn[a], v); mx[a] = Math.max(mx[a], v); });
      if (mn[2] > H || mx[2] < H || mx[0] < x0 || mn[0] > x1 || mx[1] < y0 || mn[1] > y1) continue;
      if (mx[0] - mn[0] > 40 || mx[1] - mn[1] > 40) continue; // backdrops and cables
      const segs: [P, P][] = [];
      for (const s of ms) {
        const w: number[][] = [];
        for (let i = 0; i < s.v.length; i += 3) w.push(at(s.v[i], s.v[i + 1], s.v[i + 2]));
        for (let i = 0; i + 2 < s.ix.length; i += 3) {
          const t = [w[s.ix[i]], w[s.ix[i + 1]], w[s.ix[i + 2]]], hit: P[] = [];
          for (let e = 0; e < 3; e++) {
            const a = t[e], b = t[(e + 1) % 3];
            if ((a[2] - H) * (b[2] - H) < 0) { const f = (H - a[2]) / (b[2] - a[2]); hit.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); }
          }
          if (hit.length === 2) segs.push([hit[0], hit[1]]);
        }
      }
      for (const pts of join(segs)) {
        const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
        const size = Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys));
        if (size < 0.25 || Math.min(...xs) < x0 || Math.max(...xs) > x1 || Math.min(...ys) < y0 || Math.max(...ys) > y1) continue;
        lines.push({ pts, wall: mx[2] - mn[2] > 2.2 && size > 0.35 });
      }
    }
  }
  return lines;
}

/** joins line pieces that share an end into long lines */
function join(segs: [P, P][]) {
  const key = (p: P) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`;
  const at = new Map<string, number[]>(), used = new Set<number>(), seen = new Set<string>(), out: P[][] = [];
  segs = segs.filter(([a, b]) => { const k = [key(a), key(b)].sort().join("|"); if (key(a) === key(b) || seen.has(k)) return false; seen.add(k); return true; });
  segs.forEach((s, i) => s.forEach((p) => at.set(key(p), [...(at.get(key(p)) ?? []), i])));
  for (let i = 0; i < segs.length; i++) {
    if (used.has(i)) continue;
    used.add(i);
    const line: P[] = [...segs[i]];
    for (const front of [false, true]) for (;;) {
      const end = front ? line[0] : line[line.length - 1];
      const n = (at.get(key(end)) ?? []).find((j) => !used.has(j));
      if (n === undefined) break;
      used.add(n);
      const next = key(segs[n][0]) === key(end) ? segs[n][1] : segs[n][0];
      front ? line.unshift(next) : line.push(next);
    }
    out.push(simplify(line, 0.025));
  }
  return out;
}
function simplify(p: P[], eps: number): P[] {
  if (p.length < 3) return p;
  const [a, b] = [p[0], p[p.length - 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let far = 0, at = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = l < 1e-6 ? Math.hypot(p[i][0] - a[0], p[i][1] - a[1]) : Math.abs((b[0] - a[0]) * (a[1] - p[i][1]) - (a[0] - p[i][0]) * (b[1] - a[1])) / l;
    if (d > far) { far = d; at = i; }
  }
  return far > eps ? [...simplify(p.slice(0, at + 1), eps).slice(0, -1), ...simplify(p.slice(at), eps)] : [a, b];
}

/** north up; buildings much taller than wide are turned a quarter */
function toSvg(lines: { pts: P[]; wall: boolean }[], note: string) {
  const box = () => { const a = [1e9, 1e9, -1e9, -1e9]; for (const l of lines) for (const [x, y] of l.pts) { a[0] = Math.min(a[0], x); a[1] = Math.min(a[1], y); a[2] = Math.max(a[2], x); a[3] = Math.max(a[3], y); } return a; };
  let b = box();
  if (b[3] - b[1] > (b[2] - b[0]) * 1.25) { lines = lines.map((l) => ({ ...l, pts: l.pts.map(([x, y]): P => [y, -x]) })); b = box(); }
  const s = Math.min((W - 2 * PAD) / (b[2] - b[0]), (HT - 2 * PAD) / (b[3] - b[1]));
  const ox = (W - (b[2] - b[0]) * s) / 2, oy = (HT - (b[3] - b[1]) * s) / 2;
  const path = { wall: "", rest: "" }, seen = new Set<string>();
  for (const { pts, wall } of lines) {
    const d = "M" + pts.map(([x, y]) => `${+(ox + (x - b[0]) * s).toFixed(1)} ${+(oy + (b[3] - y) * s).toFixed(1)}`).join("L");
    if (seen.has(d)) continue;
    seen.add(d);
    path[wall ? "wall" : "rest"] += d;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${HT}" width="${W}" height="${HT}" fill="none" stroke-linejoin="round" stroke-linecap="round">
<!-- ${note} Game content (c) Ubisoft Entertainment -->
<path stroke="#f3b9ad" stroke-width=".9" d="${path.rest}"/>
<path stroke="#fff" stroke-width="2" d="${path.wall}"/>
</svg>
`;
}

const only = process.argv[2];
const seasons = [...new Set(list.maps.map((m: { version: string }) => m.version))].filter(Boolean).sort() as string[];
const index: string[] = [];
let total = 0;
if (!only) for (const f of readdirSync(here + "/web/plans")) if (f.endsWith(".svg")) rmSync(`${here}/web/plans/${f}`);
for (const [n, season] of seasons.entries()) {
  for (const [p, [folder, id, cuts]] of PLANS.entries()) {
    const map = list.maps.find((x: { dir: string }) => x.dir.startsWith(`${season}/${folder}`));
    if (!map) continue; // the map did not exist yet, or was out of rotation
    const c = cuts[(n + p) % cuts.length], file = `${season.toLowerCase()}-${id}-${c[0]}`;
    index.push(`  ["${file}", ${JSON.stringify(map.man.name)}, "${c[0]}", "${season}"],`);
    if (only && !folder.includes(only)) continue;
    const svg = toSvg(cut(await loadMap(map), c), `cut from ${map.man.name}, ${season}, at ${c[1]} m, by plan.ts.`);
    await Bun.write(`${here}/web/plans/${file}.svg`, svg);
    total += svg.length;
  }
  console.log(season, "done");
}
await Bun.write(here + "/web/plans.js", `// made by plan.ts: floor plans for the page header [file in plans/, map, floor, season]\nexport const PLANS = [\n${index.join("\n")}\n];\n`);
console.log(`${index.length} plans listed, ${(total / 1024 / 1024).toFixed(1)} MB written`);
