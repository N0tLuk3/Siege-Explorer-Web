// Loads all skins of the open weapon ahead, so a picked skin is on the model at once. The skins of a
// weapon are a few pack files (skin-packs/, made by weapons-export.ts): an index with the materials
// and the place of every texture, and parts of about 2.5 MB. They stay in memory while the weapon
// is open, and in the browser's Cache Storage for the next visit (the last few weapons only).
// The operator viewer uses the same for the textures of an operator, with names of its own:
// prefix of the Cache Storage, localStorage key of the recent ones, folder of the packs in the repo.
const WEAPONS = { prefix: "weapon-skins-", recent: "weaponSkins", dir: "skin-packs" };
const KEEP = 8; // weapons kept in Cache Storage (about 25 MB each)
const PARALLEL = 3;
let store = null;

/** commit: what the weapon repo is pinned to. Its files never change, so they can be kept. Without
 *  a commit (main branch, local preview) nothing is kept beyond this page */
export async function initSkinCache(commit, { prefix } = WEAPONS) {
  store = null;
  try {
    if (!("caches" in self)) return;
    const name = prefix + commit;
    for (const k of await caches.keys()) if (k.startsWith(prefix) && (!commit || k !== name)) await caches.delete(k);
    if (commit) store = await caches.open(name);
  } catch { /* storage blocked: memory only */ }
}

async function load(url, signal, priority) {
  const hit = await store?.match(url).catch(() => null);
  if (hit) return hit.arrayBuffer();
  const get = () => fetch(url, { signal, priority, credentials: "omit", referrerPolicy: "no-referrer" });
  const r = await get().catch(async (err) => { // a dropped request: once more after a moment
    if (signal.aborted) throw err;
    await new Promise((done) => setTimeout(done, 1500));
    return get();
  });
  if (!r.ok) throw Object.assign(new Error(`skins: HTTP ${r.status}`), { status: r.status });
  const data = await r.arrayBuffer();
  store?.put(url, new Response(data)).catch(() => { /* disk full: memory only */ });
  return data;
}

/** drops the weapons that were not opened for the longest time */
async function tidy(id, { recent, dir }) {
  if (!store) return;
  let ids = [];
  try { ids = JSON.parse(localStorage.getItem(recent) || "[]"); } catch { /* storage blocked */ }
  ids = [id, ...(Array.isArray(ids) ? ids : []).filter((x) => x !== id)].slice(0, KEEP);
  try { localStorage.setItem(recent, JSON.stringify(ids)); } catch { /* storage blocked */ }
  for (const req of await store.keys()) {
    const m = new RegExp(`/${dir}/([0-9a-f]+)[-.]`).exec(req.url);
    if (m && !ids.includes(m[1])) await store.delete(req);
  }
}

/** asset: path in the weapon repo → address. onProgress is called after every loaded part */
export function openSkinPack(id, asset, onProgress, names = WEAPONS) {
  const abort = new AbortController();
  const parts = new Map(); // number → Promise<ArrayBuffer>
  let index = null, total = 0, got = 0;

  let indexLoad = null;
  const loadIndex = () => (indexLoad ??= load(asset(`${names.dir}/${id}.json`), abort.signal, "high").then((b) => {
    index = JSON.parse(new TextDecoder().decode(b));
    total = index.parts.reduce((n, p) => n + p.bytes, 0);
    return index;
  }).catch((err) => {
    if (err.status === 404) return null; // repo without packs: the worker fetches single files
    indexLoad = null; // try again with the next skin
    throw err;
  }));
  const part = (n, priority) => {
    if (!parts.has(n)) parts.set(n, load(asset(index.parts[n].file), abort.signal, priority).then((b) => {
      got += index.parts[n].bytes;
      if (!abort.signal.aborted) onProgress();
      return b;
    }, (err) => { parts.delete(n); throw err; }));
    return parts.get(n);
  };

  // ahead of time, unless the visitor asked for little traffic; picked skins still load then
  (async () => {
    await tidy(id, names).catch(() => { /* only housekeeping */ });
    if (navigator.connection?.saveData || !(await loadIndex())) return;
    let next = 0;
    const lane = async () => { while (next < index.parts.length) await part(next++, "low"); };
    // one failure (offline, GitHub's rate limit) stops all lanes
    await Promise.all(Array.from({ length: PARALLEL }, () => lane().catch((err) => { next = Infinity; throw err; })));
  })().catch((err) => { if (!abort.signal.aborted) console.warn("skins ahead", err); });

  return {
    /** a material and its textures as copies (they are handed to the worker), or undefined */
    async get(material) {
      await loadIndex();
      const m = index?.materials[material];
      if (!m) return undefined;
      const paths = [...new Set(Object.values(m.slots || {}).map((s) => s.f))];
      const files = await Promise.all(paths.map(async (f) => {
        const [n, offset, length] = index.files[f];
        return [f, new Uint8Array((await part(n, "high")).slice(offset, offset + length))];
      }));
      return { material: m, files: Object.fromEntries(files) };
    },
    /** only the material, without its textures */
    async material(material) { await loadIndex(); return index?.materials[material]; },
    /** 0 … 1 */
    progress: () => (total ? got / total : 0),
    close() { abort.abort(); parts.clear(); },
  };
}
