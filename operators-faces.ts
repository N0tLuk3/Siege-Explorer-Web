// Picks the face for heads that have none in the game data (Mute, Smoke, Thatcher: the headgear covers
// it): the one most heads of the operator use, if it is a whole face and not a mask with a lot of
// detail. Writes operators-cache/faces.json, read by loadOperators(). Run after operators-convert.ts, then
// run that once more.
import { CACHE, SRC, findFiles, loadOperators, readJson } from "./operators-convert.ts";

const FACE = "b07885621"; // material template that every face has
const at = findFiles(), out: Record<string, any> = {};
const before = (await Bun.file(`${SRC}/tools/work/catalog_before_facefix.json`).json()).operators;
for (const o of await loadOperators()) {
  const need = o.heads.filter((h: any) => h.face_added).length;
  if (!need) continue;
  const count = new Map<string, { n: number; verts: number; mat: string }>();
  for (const h of before.find((x: any) => x.heads.some((y: any) => y.id === o.heads[0].id)).heads) for (const v of h.vis) {
    const p = at.get(`v3_${v}_0.json`);
    if (!p) continue;
    const j = await readJson(p);
    if (!j.materials.some((m: any) => m.uid === FACE)) continue;
    const c = count.get(v) ?? { n: 0, verts: j.verts, mat: h.remap?.[FACE] ?? "" };
    c.n++; count.set(v, c);
  }
  const best = [...count].filter(([, c]) => c.verts >= 2000 && c.verts <= 6000).sort((a, b) => b[1].n - a[1].n || a[1].verts - b[1].verts)[0];
  if (best) out[o.id] = { vis: best[0], mat: best[1].mat };
  console.log(`${o.name}: ${need} heads without a face → ${best ? `${best[0]} (${best[1].verts} vertices, used ${best[1].n}×)` : "none, left as they are: " + [...count].map(([k, c]) => `${k} ${c.verts}`).join(", ")}`);
}
await Bun.write(`${CACHE}/faces.json`, JSON.stringify(out));
