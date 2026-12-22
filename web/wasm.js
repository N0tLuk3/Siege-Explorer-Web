// One shared start of the WebAssembly module for the page; the workers of load.js get the compiled
// module, so it is downloaded and compiled once.
import init from "./pkg/maps_online.js";

let m = null, p = null;
export const wasmModule = () => (m ??= fetch(new URL("./pkg/maps_online_bg.wasm", import.meta.url)).then(async (r) => {
  if (!r.ok) throw new Error(`maps_online_bg.wasm: HTTP ${r.status}`);
  // compileStreaming needs the type application/wasm, which not every web space sends
  return (r.headers.get("Content-Type") || "").startsWith("application/wasm") ? WebAssembly.compileStreaming(r) : WebAssembly.compile(await r.arrayBuffer());
}).catch((e) => { m = null; throw e; }));
export const wasm = () => (p ??= wasmModule().then((module_or_path) => init({ module_or_path })).catch((e) => { p = null; throw e; }));
