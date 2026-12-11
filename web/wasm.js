// One shared start of the WebAssembly module for the page.
import init from "./pkg/maps_online.js";
let p = null;
export const wasm = () => (p ??= init());
