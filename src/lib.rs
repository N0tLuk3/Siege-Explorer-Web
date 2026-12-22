//! Maps Online: the R6 Map Viewer renderer running in the browser (WebAssembly + WebGPU).
//! Rendering runs on the visitor's own computer; map packages come from a folder the visitor picks
//! or from the site's map repo.
// used by the renderer, which exists only in the browser build
#[cfg_attr(not(target_arch = "wasm32"), allow(dead_code))]
mod etc;
mod names;
mod package;
#[cfg(target_arch = "wasm32")]
mod render;
mod unpack;
#[cfg(target_arch = "wasm32")]
mod viewer;

use wasm_bindgen::prelude::*;

thread_local! { static PANIC: std::cell::RefCell<String> = const { std::cell::RefCell::new(String::new()) }; }

#[wasm_bindgen(start)]
pub fn start() {
    // keep the panic text, so the page can show it instead of the bare "unreachable" trap
    std::panic::set_hook(Box::new(|info| {
        PANIC.with(|p| *p.borrow_mut() = info.to_string());
        console_error_panic_hook::hook(info);
    }));
}

/// for the web workers: one entry of a part file, ready for `Viewer.add_entry` (see unpack.rs)
#[wasm_bindgen]
pub fn unpack_entry(kind: u32, stored: &[u8], raw: u32, skip: u32, etc: bool) -> Result<Vec<u8>, JsValue> {
    unpack::unpack(kind, stored, raw as usize, skip, etc).map_err(|e| JsValue::from_str(&e))
}

/// message of the last Rust panic in this instance ("" if none)
#[wasm_bindgen]
pub fn last_panic() -> String { PANIC.with(|p| p.borrow().clone()) }
