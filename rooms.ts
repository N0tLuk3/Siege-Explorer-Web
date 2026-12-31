// Writes web/rooms/: the location names of the maps ("1F CEO Office") with the space each one covers, and the
// attacker spawns, read from game installations by rooms-export/. The map viewer shows the location the
// camera is in and starts at a spawn.
//   bun rooms.ts            all maps in web/maps.json
//   bun rooms.ts bank       only maps whose folder contains "bank" (the list stays complete)
// GAME=<current installation>, OLD_GAMES=<folder with Y1S4_RedCrow/, ...>. A season without an
// installation takes the zones of the nearest season that has the same map.
//
// web/rooms/<file>.json: { names, bodies: [[name number, then 4 numbers per side: normal x, y, z, distance]],
// spawns: [[name, x, y, z, yaw]] }; early versions only have the spawn area: then z is its top, a sixth number its height;
// a point is in a body when normal · point <= distance for every side. The smallest body comes first.
import { roomAt } from "./web/room-at.js";
import { existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";

const here = import.meta.dir, only = process.argv[2] ?? "";
const game = process.env.GAME ?? "Q:/steam/steamapps/common/Tom Clancy's Rainbow Six Siege";
const old = process.env.OLD_GAMES ?? "E:/OLDR6/Downloads";
const exe = here + "/target/rooms-export/release/rooms-export.exe", dir = here + "/web/rooms";
type V = [number, number, number];
type Zone = { name: string | null; matrix: number[]; lists: number[][][]; point: string | null; same: boolean };
type Point = { name: string; matrix: number[]; times: number };

const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const EPS = 0.02; // metres

/** sides of the convex hull of some points, and how far the deepest point is inside (0 for a convex body) */
function hull(edges: number[][]) {
  const pts: V[] = [];
  for (const e of edges) for (const p of [e.slice(0, 3), e.slice(3)] as V[]) if (!pts.some((q) => Math.hypot(...sub(p, q)) < 0.005)) pts.push(p);
  const sides: { n: V; d: number }[] = [];
  for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) for (let k = j + 1; k < pts.length; k++) {
    let n = cross(sub(pts[j], pts[i]), sub(pts[k], pts[i]));
    const l = Math.hypot(...n);
    if (l < 0.01) continue;
    n = n.map((v) => v / l) as V;
    const h = pts.map((p) => dot(n, sub(p, pts[i]))), up = Math.max(...h), down = Math.min(...h);
    if (up > EPS && down < -EPS || up <= EPS && down >= -EPS) continue;
    if (up > EPS) n = n.map((v) => -v) as V;
    if (!sides.some((s) => dot(s.n, n) > 0.9999)) sides.push({ n, d: Math.max(...pts.map((p) => dot(n, p))) });
  }
  const lo = [0, 1, 2].map((a) => Math.min(...pts.map((p) => p[a]))), hi = [0, 1, 2].map((a) => Math.max(...pts.map((p) => p[a])));
  const size = hi.map((h, a) => h - lo[a]);
  // the hull of a sliver can be open at an end and then reach across the map: its box closes it
  if (sides.length) for (const a of [0, 1, 2]) for (const dir of [1, -1]) {
    const n: V = [0, 0, 0];
    n[a] = dir;
    if (!sides.some((s) => dot(s.n, n) > 0.9999)) sides.push({ n, d: dir > 0 ? hi[a] : -lo[a] });
  }
  const deep = Math.max(...pts.map((p) => Math.min(...sides.map((s) => s.d - dot(s.n, p)))));
  return { sides, volume: size[0] * size[1] * size[2], deep };
}

const isPlanes = (l: number[][]) => l.every((r) => Math.abs(Math.hypot(r[0], r[1], r[2]) - 1) < 0.01);
/** the bodies of a zone: the edge lists */
const bodiesOf = (z: Zone) => z.lists.filter((l) => !isPlanes(l));
/** Y1 maps have the edges relative to the object, later ones in map coordinates: near their object, or near 0? */
function isLocal(zones: Zone[]) {
  let toObject = 0, toZero = 0;
  for (const z of zones) for (const e of bodiesOf(z).flat()) {
    toObject += Math.hypot(...sub(e as V, z.matrix.slice(12, 15) as V));
    toZero += Math.hypot(...(e.slice(0, 3)));
  }
  return toZero < toObject;
}
const place = (m: number[], p: number[]) => [0, 1, 2].map((a) => p[0] * m[a] + p[1] * m[4 + a] + p[2] * m[8 + a] + m[12 + a]);

// Early versions name spawns and objectives alike. A spawn is an EXT zone with a second name; without a second
// name or without a zone it has to be one of these
const OUTSIDE = new Set(["Alley Access", "APC Area", "Campfire", "Christmas Market", "Cliffside", "Construction Site", "Courtyard", "East Main Street",
  "East Vehicle Entrance", "Festival", "Floating Dock", "Gas Station", "Helipad", "Lakeside", "Main Gate", "Market", "Police Line", "Riot Barricade", "River Docks", "Rooftops",
  "Shipping Dock", "Side Entrance", "Snow Mobile", "Submarine", "Tower", "Ventilation Units", "Warehouse", "West Vehicle Exit", "Zodiac"]);
const plain = (s: string) => s.replace(/\s+/g, " ").replace(/^EXT\s*(- )?/, "").trim();
const round = (v: number[]) => v.map((x) => +x.toFixed(2));
/** the attacker spawns; `middle` is the middle of the building */
function spawnsOf(zones: Zone[], points: Point[], middle: number[]) {
  const out = new Map<string, (string | number)[]>();
  if (points.length) {
    // the spawns are in every round of the list, an objective only in some
    const most = Math.max(...points.map((p) => p.times));
    for (const { name, matrix: m, times } of points)
      if (times >= most * 0.9 && !/^(B|\d?B|[A-Z]*\d+F) |^\d+$/.test(name)) out.set(plain(name), [plain(name), ...round([m[12], m[13], m[14], Math.atan2(m[5], m[4])])]);
  } else {
    const at = zones.filter((z) => z.point && (!z.name || /^EXT/.test(z.name)) && (z.name && !z.same || OUTSIDE.has(plain(z.point).replace(/^\//, ""))));
    const local = isLocal(zones.filter((z) => z.name));
    const size = (z: Zone) => Math.max(0, ...bodiesOf(z).map((b) => hull(b).volume));
    // of several areas with one name the last stays: one with a second name, then the largest
    for (const z of at.sort((a, b) => +b.same - +a.same || size(a) - size(b))) {
      const [x, y, h] = z.matrix.slice(12, 15);
      const hs = bodiesOf(z).flat().flatMap((e) => [e.slice(0, 3), e.slice(3)]).map((p) => (local ? place(z.matrix, p) : p)[2]);
      const [top, low] = hs.length ? [Math.max(...hs), Math.min(...hs)] : [h + 4, h - 10]; // no zone: only the object's place
      const name = plain(z.point!).replace(/^\//, "");
      out.set(name, [name, ...round([x, y, top, Math.atan2(middle[1] - y, middle[0] - x), top - low + 1])]);
    }
  }
  return [...out.values()].sort((a, b) => (a[0] < b[0] ? -1 : 1));
}

let bodiesAll = 0, dented = 0;
function pack(all: Zone[], points: Point[]) {
  const zones = all.filter((z) => z.name && z.lists.length);
  const inside: number[][] = [];
  const names: string[] = [], bodies: { volume: number; row: number[] }[] = [];
  const local = isLocal(zones);
  for (const z of zones) {
    if (z.matrix[15] !== 1) throw new Error(`${z.name}: no matrix`);
    const name = z.name!.replace(/\s+/g, " ").trim();
    for (const body of bodiesOf(z)) {
      const l = local ? body.map((e) => [...place(z.matrix, e.slice(0, 3)), ...place(z.matrix, e.slice(3))]) : body;
      const h = hull(l);
      if (h.sides.length < 4) continue; // flat
      bodiesAll++;
      if (h.deep > 0.1) dented++;
      const mid = [0, 1, 2].map((a) => l.reduce((s, r) => s + r[a] + r[a + 3], 0) / l.length / 2);
      if (!/^EXT/.test(name)) inside.push(mid);
      if (!names.includes(name)) names.push(name);
      const row = [names.indexOf(name), ...h.sides.flatMap(({ n, d }) => [...n.map((v) => +v.toFixed(5)), +d.toFixed(2)])];
      if (roomAt({ names, bodies: [row] }, mid[0], mid[1], mid[2]) !== name) throw new Error(`${name}: its own middle is outside`);
      bodies.push({ volume: h.volume, row });
    }
  }
  const middle = [0, 1].map((a) => inside.reduce((s, p) => s + p[a], 0) / inside.length);
  return JSON.stringify({ names, bodies: bodies.sort((a, b) => a.volume - b.volume).map((b) => b.row), spawns: spawnsOf(all, points, middle) });
}

const maps: { dir: string; version: string }[] = JSON.parse(await Bun.file(here + "/web/maps.json").text()).maps;
const order = (v: string) => { const [, y, s] = /Y(\d+)S(\d+)/.exec(v) ?? []; return +y * 4 + +s; };
const games = new Map(readdirSync(old).filter((d) => /^Y\d+S\d+_/.test(d)).map((d) => [d.split("_")[0], `${old}/${d}`]));
games.set(maps.map((m) => m.version).sort((a, b) => order(b) - order(a))[0], game);
const keyOf = (m: { dir: string }) => m.dir.split("/")[1];
const packageIn = (season: string, key: string) => [key, ...["", "_mod", "_playgo"].map((e) => key.replace(/_(mod|playgo)$/, "") + e)]
  .find((k) => existsSync(`${games.get(season)}/datapc64_${k}.forge`));
/** installation to read a map from: its own season, else the nearest one that has the map */
const sourceOf = (m: { dir: string; version: string }) => [...games.keys()]
  .filter((v) => packageIn(v, keyOf(m)))
  .sort((a, b) => Math.abs(order(a) - order(m.version)) - Math.abs(order(b) - order(m.version)))[0];

mkdirSync(dir, { recursive: true });
const from = new Map(maps.map((m) => [m.dir, sourceOf(m)]));
const jobs = Map.groupBy(maps.filter((m) => from.get(m.dir) && m.dir.includes(only)), (m) => from.get(m.dir)!);
const texts = new Map<string, string>(); // "<season>/<map>" → contents
await Promise.all([...jobs].map(async ([season, ms]) => {
  const p = Bun.spawn([exe, games.get(season)!, game, ...new Set(ms.map((m) => packageIn(season, keyOf(m))!))], { stderr: "pipe" });
  const [out, err] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text()]);
  if (await p.exited) throw new Error(`${season}: ${err}`);
  for (const line of out.trim().split("\n")) { const j = JSON.parse(line); if (j.zones.length || j.points.length) texts.set(`${season}/${j.map}`, pack(j.zones, j.points)); }
  console.log(season, "read");
}));

const index: Record<string, string> = only ? (await import("./web/rooms.js")).ROOMS : {};

// The spawn areas of early versions are tall; the ground under them is where the newest version has the spawn of
// that name, so the search there starts a metre above it
type Spawn = [string, number, number, number, number, number?];
const number = (key: string) => key.split("_")[0]; // pvp08
const newest = [...games].find(([, dir]) => dir === game)![0], exact = new Map<string, Spawn[]>();
for (const m of maps.filter((m) => m.version === newest)) {
  const text = texts.get(`${newest}/${packageIn(newest, keyOf(m))}`) ?? (index[m.dir] && await Bun.file(`${dir}/${index[m.dir]}.json`).text());
  if (text) exact.set(number(keyOf(m)), JSON.parse(text).spawns);
}
for (const [key, text] of texts) {
  const j = JSON.parse(text);
  for (const s of j.spawns as Spawn[]) {
    const e = s[5] && exact.get(number(key.split("/")[1]))?.find((e) => e[0] === s[0] && Math.hypot(e[1] - s[1], e[2] - s[2]) < 35);
    if (e) [s[3], s[5]] = [+(e[3] + 1).toFixed(2), 7];
  }
  texts.set(key, JSON.stringify(j));
}

const files = new Map<string, string>(); // contents → file, so that seasons with the same zones share one
for (const m of maps) {
  if (!m.dir.includes(only)) continue;
  const season = from.get(m.dir), text = season && texts.get(`${season}/${packageIn(season, keyOf(m))}`);
  delete index[m.dir];
  if (!text) { console.log("no zones:", m.dir); continue; }
  if (!files.has(text)) { files.set(text, m.dir.toLowerCase().replace("/", "-")); await Bun.write(`${dir}/${files.get(text)}.json`, text); }
  index[m.dir] = files.get(text)!;
}
const used = new Set(Object.values(index));
for (const f of readdirSync(dir)) if (!used.has(f.replace(".json", ""))) rmSync(`${dir}/${f}`);
await Bun.write(here + "/web/rooms.js", `// made by rooms.ts: which file in rooms/ has the location names of a map\nexport const ROOMS = ${JSON.stringify(index, null, 1)};\n`);
console.log(`${Object.keys(index).length} of ${maps.length} maps, ${used.size} files, ${bodiesAll} bodies, ${dented} not convex`);
