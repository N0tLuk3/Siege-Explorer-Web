// Loads the part files of a map: all of them at once, each one unpacked in a web worker while it is
// still coming in. Phones and tablets: a few at a time, scene and geometry before the textures (the
// geometry tells how large each texture has to be), and never much waiting in memory.
import { wasmModule } from "./wasm.js";

/** scene first (it lists the textures), then geometry, then textures */
const rank = (f) => (f.startsWith("scene") ? 0 : f.startsWith("geo") ? 1 : 2);

/**
 * @param parts [{ file, bytes }] of map.json
 * @param files Map of file name → File, or { url }
 * @param viewer Promise of the Viewer, after begin_load
 * @param lite phone or tablet; etc: the graphics card needs converted textures
 * @param onProgress (bytes so far, bytes in all)
 * @returns { done: Promise, cancel() }
 */
export function loadParts({ parts, files, viewer, lite, etc, onProgress }) {
  const list = [...parts].sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file));
  const total = list.reduce((n, p) => n + p.bytes, 0);
  const got = list.map(() => 0);
  const cores = navigator.hardwareConcurrency || 4;
  const workers = Array.from({ length: Math.min(list.length, lite ? 2 : Math.min(Math.max(cores - 1, 2), 8)) },
    () => ({ w: new Worker(new URL("./load-worker.js", import.meta.url), { type: "module" }), busy: 0 }));
  const atOnce = lite ? 3 : Infinity;
  // bytes a worker may be ahead of the page, and bytes uploaded before waiting for the graphics card
  const limit = lite ? 3e6 : 64e6, batch = lite ? 12e6 : 256e6;
  let stop, stopped = false;
  const cancel = () => { stopped = true; workers.forEach(({ w }) => w.terminate()); stop(); };

  const done = new Promise((resolve, reject) => {
    stop = resolve;
    const fail = (e) => { reject(e); cancel(); };
    let next = 0, open = 0, plan = null, uploaded = 0;
    // the first part that must wait until scene and geometry are in
    const firstTex = lite ? list.findIndex((p) => rank(p.file) === 2) || -1 : -1;

    const start = () => {
      while (next < list.length && open < atOnce) {
        if (next === firstTex && !plan) return;
        const part = next++, f = files.get(list[part].file);
        const free = workers.reduce((a, b) => (b.busy < a.busy ? b : a));
        free.busy++;
        open++;
        free.w.postMessage({ part, name: list[part].file, ...(f.url ? { url: f.url } : { file: f }), plan });
      }
    };

    // entries are handed over one after the other
    let line = viewer;
    const take = (slot, m) => {
      line = line.then(async (v) => {
        if (stopped) return v; // the viewer may already hold another map
        v.add_entry(m.kind, m.id, m.out);
        uploaded += m.out.length;
        if (uploaded >= batch) { uploaded = 0; await v.gpu_idle(); }
        slot.w.postMessage({ taken: m.out.length });
        return v;
      });
      line.catch(fail);
    };
    const finished = (slot, part) => {
      got[part] = list[part].bytes;
      onProgress(got.reduce((a, b) => a + b), total);
      slot.busy--;
      line = line.then((v) => {
        if (stopped) return v;
        open--;
        if (next === firstTex && !plan && !open) plan = v.texture_plan();
        if (next === list.length && !open) { workers.forEach(({ w }) => w.terminate()); resolve(); } else start();
        return v;
      });
      line.catch(fail);
    };

    for (const slot of workers) {
      slot.w.onmessage = ({ data: m }) => {
        if (m.out) take(slot, m);
        else if (m.done !== undefined) finished(slot, m.done);
        else if (m.error) fail(Object.assign(new Error(`${m.error.name}: ${m.error.text}`), { status: m.error.status }));
        else { got[m.part] = Math.max(got[m.part], Math.min(m.got, list[m.part].bytes)); onProgress(got.reduce((a, b) => a + b), total); }
      };
      slot.w.onerror = (e) => { e.preventDefault(); fail(new Error(e.message || "load-worker.js could not be started")); };
    }
    line.catch(fail);
    wasmModule().then((module) => { for (const { w } of workers) w.postMessage({ module, etc, limit }); }).catch(fail);
    start();
  });
  return { done, cancel };
}
