// Web worker of the map loader (load.js): downloads part files and unpacks them while they come in,
// several at a time. One entry after the other goes to the page, ready for the graphics card.
// Part file: "R6P1", then entries of u32 kind, u64 id, u32 unpacked size, u32 stored size, bytes.
import init, { unpack_entry } from "./pkg/maps_online.js";

const TEX = 3, NOT_NEEDED = 255;
const TRIES = 4;

let ready, etc, limit;
let waiting = 0; // bytes the page has not taken yet
let wake = [];

onmessage = ({ data: m }) => {
  if (m.module) { ready = init({ module_or_path: m.module }); ({ etc, limit } = m); return; }
  if (m.taken) { waiting -= m.taken; if (waiting < limit) { wake.forEach((f) => f()); wake = []; } return; }
  load(m).then(() => postMessage({ done: m.part }), (e) => postMessage({ error: { name: m.name, status: e.status, text: e?.message ?? String(e) } }));
};

/** reads a byte stream in pieces of any size */
function reader(stream, onBytes) {
  const r = stream.getReader();
  let buf = new Uint8Array(0), at = 0, got = 0;
  const more = async () => {
    const { done, value } = await r.read();
    if (done) return false;
    buf = value; at = 0;
    onBytes(got += value.length);
    return true;
  };
  return {
    /** the next n bytes; null at the end of the file */
    async take(n) {
      if (at === buf.length && n && !(await more())) return null;
      if (buf.length - at >= n) return buf.subarray(at, at += n);
      const out = new Uint8Array(n);
      for (let o = 0; o < n;) {
        if (at === buf.length && !(await more())) throw new Error("part file cut short");
        const k = Math.min(n - o, buf.length - at);
        out.set(buf.subarray(at, at += k), o);
        o += k;
      }
      return out;
    },
    async skip(n) {
      while (n > 0) {
        if (at === buf.length && !(await more())) throw new Error("part file cut short");
        const k = Math.min(n, buf.length - at);
        at += k; n -= k;
      }
    },
    cancel: () => r.cancel().catch(() => {}),
  };
}

async function load({ part, name, url, file, plan }) {
  let pos = 0; // everything before it has been handed over
  for (let n = 1; ; n++) {
    let src;
    try {
      let stream;
      if (file) stream = file.stream();
      else {
        const r = await fetch(url, { referrerPolicy: "no-referrer", credentials: "omit" });
        if (!r.ok) throw Object.assign(new Error(`HTTP ${r.status}`), { status: r.status });
        stream = r.body;
      }
      let told = 0;
      src = reader(stream, (got) => { if (got - told > 5e5) { told = got; postMessage({ part, got }); } });
      const head = new TextDecoder().decode(await src.take(4) ?? new Uint8Array(0));
      if (head !== "R6P1") throw Object.assign(new Error("not a map part file"), { fatal: true });
      if (pos) await src.skip(pos - 4); else pos = 4;
      for (;;) {
        const h = await src.take(20);
        if (!h) return;
        const d = new DataView(h.buffer, h.byteOffset, 20);
        const kind = d.getUint32(0, true), id = d.getUint32(4, true), raw = d.getUint32(12, true), stored = d.getUint32(16, true);
        const skip = kind === TEX && plan ? plan[id] ?? 0 : 0;
        if (skip === NOT_NEEDED) await src.skip(stored);
        else {
          const bytes = await src.take(stored);
          if (!bytes) throw new Error("part file cut short");
          await ready;
          let out;
          try { out = unpack_entry(kind, bytes, raw, skip, etc); } catch (e) { throw Object.assign(new Error(String(e)), { fatal: true }); }
          waiting += out.length;
          postMessage({ kind, id, out }, [out.buffer]);
          // the page is behind: stop reading, the browser then slows the download down
          while (waiting >= limit) await new Promise((f) => wake.push(f));
        }
        pos += 20 + stored;
      }
    } catch (e) {
      src?.cancel();
      // a dropped connection or a server error: again, from the last whole entry on
      if (file || e.fatal || (e.status && e.status < 500) || n >= TRIES) throw e;
      await new Promise((f) => setTimeout(f, 400 * 3 ** (n - 1)));
    }
  }
}
