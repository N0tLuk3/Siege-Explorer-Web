// Step 1 of the operator repo: converts every uniform, headgear and face of the R6 asset viewer's
// catalog out of the installed game into operators-cache/ (meshes .r6m, textures .dds, materials
// .json, all gzip-packed). The asset viewer and the game folder are only read. Step 2 is
// operators-export.ts.
//
//   bun operators-convert.ts [--src=<asset viewer>/app] [--tex=1024] [--jobs=12] [--reindex]
//
// The converter (operators-cache/r6x.exe, built from operators-cache/r6x-src/, a copy of the viewer's
// tools/r6x) finds files through an index of the game's packages. The index only fits the game version
// it was made from: use --reindex after every game update. An update can also give the files new type
// ids: operators-cache/types.txt translates them (map.ts makes it out of "r6x.exe cat all.tsv
// <game>/datapc64.forge" and the viewer's index). The same goes for four byte tags inside materials and
// bone tables (r6x-src/src/assets.rs: d9549a3b, 21205a50 and dc1a32f8 in November 2026 are c749b62b,
// b311e2aa and 2a1c9bf2 in December). "0 of n meshes", or no normal maps, means that they changed again.
// Runs again incrementally; files that are there are skipped.
// Every job writes into a folder of its own (files/<n>): the converter reads textures back while it
// works, so two of them must not write the same file.
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { gunzipSync } from "node:zlib";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
export const SRC = arg("src", "D:/CraftAnything/tom-clancy-s-rainbow-six-siege/app").replaceAll("\\", "/");
export const CACHE = import.meta.dir.replaceAll("\\", "/") + "/operators-cache";
export const TEX = Number(arg("tex", "1024"));
const JOBS = Number(arg("jobs", "12"));

/** where each converted file is: name without .gz → full path */
export function findFiles() {
  const at = new Map<string, string>();
  if (!existsSync(`${CACHE}/files`)) return at;
  for (const d of readdirSync(`${CACHE}/files`)) for (const f of readdirSync(`${CACHE}/files/${d}`)) if (f.endsWith(".gz")) at.set(f.slice(0, -3), `${CACHE}/files/${d}/${f}`);
  return at;
}
export const readGz = async (path: string) => gunzipSync(await readFile(path));
export const readJson = async (path: string) => JSON.parse((await readGz(path)).toString("utf8"));

/** the asset viewer's catalog, with the uniforms it leaves out (operators-extra.py) and the heads as the
 *  game has them: its facefix.py put the face with the most vertices into half of all heads, and that is
 *  often a mask of a later event (Thermite got a dragon). Heads without any face still get one, but an
 *  ordinary one: operators-cache/faces.json, made by operators-faces.ts */
export async function loadOperators() {
  const { operators } = await Bun.file(`${SRC}/data/catalog.json`).json(), file = Bun.file(`${CACHE}/extra.json`);
  const extra = (await file.exists()) ? await file.json() : {}, facesFile = Bun.file(`${CACHE}/faces.json`);
  const faces = (await facesFile.exists()) ? await facesFile.json() : {};
  const before = new Map<string, any>((await Bun.file(`${SRC}/tools/work/catalog_before_facefix.json`).json()).operators.flatMap((o: any) => o.heads.map((h: any) => [h.id, h])));
  for (const o of operators) {
    const list = extra[o.id] ?? [], standard = o.uniforms.some((u: any) => !u.name) ? [] : list.filter((u: any) => !u.name).slice(0, 1);
    for (const h of o.heads) {
      const b = before.get(h.id);
      if (!b || (!h.face_replaced && !h.face_added)) continue;
      h.vis = [...b.vis];
      h.remap = { ...b.remap };
      const face = h.face_added && faces[o.id];
      if (face) { h.vis.push(face.vis); if (face.mat) h.remap.b07885621 ??= face.mat; }
    }
    o.uniforms = [...standard, ...o.uniforms, ...list.filter((u: any) => u.name)];
  }
  return operators;
}

async function run(jobs: string[][], label: string) {
  const t0 = Date.now();
  await Promise.all(jobs.map(async (list, n) => {
    if (!list.length) return;
    const dir = `${CACHE}/files/${n}`, file = `${CACHE}/job-${n}.txt`;
    mkdirSync(dir, { recursive: true });
    writeFileSync(file, list.join("\n"));
    const p = Bun.spawn([`${CACHE}/r6x.exe`, "batch", `${CACHE}/index`, dir, file], { stdout: "ignore", stderr: Bun.file(`${CACHE}/job-${n}.log`) });
    const code = await p.exited;
    console.log(`${label} job ${n}: ${list.length} files, exit ${code}, ${Math.round((Date.now() - t0) / 1000)} s`);
  }));
}

if (import.meta.main) {
  mkdirSync(`${CACHE}/index`, { recursive: true });
  if (!existsSync(`${CACHE}/r6x.exe`)) throw new Error("no operators-cache/r6x.exe: cargo build --release in operators-cache/r6x-src, then copy it");
  if (process.argv.includes("--reindex") || !existsSync(`${CACHE}/index/index.bin`)) {
    const p = Bun.spawnSync([`${CACHE}/r6x.exe`, "reindex", `${CACHE}/index`], { env: { ...process.env, ...(existsSync(`${CACHE}/types.txt`) ? { R6TYPES: `${CACHE}/types.txt` } : {}) }, stdout: "ignore", stderr: Bun.file(`${CACHE}/reindex.log`) });
    if (p.exitCode !== 0) throw new Error("reindex failed, see operators-cache/reindex.log");
  }
  const operators = await loadOperators();
  const only = arg("only", "").split(",").filter(Boolean);
  const list = only.length ? operators.filter((o: any) => only.includes(o.name)) : operators;
  // the biggest operators first, each to the job with the least work
  const spread = (groups: string[][]) => {
    const jobs: string[][] = Array.from({ length: JOBS }, () => []);
    for (const g of groups.sort((a, b) => b.length - a.length)) jobs.reduce((m, j) => (j.length < m.length ? j : m)).push(...g);
    return jobs;
  };
  let have = findFiles();
  const seen = new Set<string>();
  const items = (o: any) => [...o.uniforms, ...o.heads];
  await run(spread(list.map((o: any) => items(o).flatMap((i: any) => i.vis).filter((v: string) => !seen.has(v) && seen.add(v) && !have.has(`v3_${v}_0.json`)).map((v: string) => `vis ${v} ${TEX}`))), "meshes");
  have = findFiles();
  const uids = new Map<string, string[]>();
  for (const v of seen) { const p = have.get(`v3_${v}_0.json`); if (p) uids.set(v, (await readJson(p)).materials.map((m: any) => m.uid)); }
  console.log(`${uids.size} of ${seen.size} meshes`);
  seen.clear();
  await run(spread(list.map((o: any) => items(o).flatMap((i: any) => i.vis.flatMap((v: string) => (uids.get(v) ?? []).map((m) => i.remap?.[m] ?? m)))
    .filter((m: string) => !seen.has(m) && seen.add(m) && !have.has(`mt8_${m}_${TEX}.json`)).map((m: string) => `mat8 ${m} ${TEX}`))), "materials");
  have = findFiles();
  console.log(`${[...seen].filter((m) => have.has(`mt8_${m}_${TEX}.json`)).length} of ${seen.size} materials`);
}
