//! Maps Online: the R6 Map Viewer renderer running in the browser (WebAssembly + WebGPU).
//! Rendering runs on the visitor's own computer; map packages come from a folder the visitor picks
//! or from the site's map repo.
mod names;
mod package;
#[cfg(target_arch = "wasm32")]
mod render;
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

/// message of the last Rust panic in this instance ("" if none)
#[wasm_bindgen]
pub fn last_panic() -> String { PANIC.with(|p| p.borrow().clone()) }
