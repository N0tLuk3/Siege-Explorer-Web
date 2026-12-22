#!/usr/bin/env bash
# Builds the WebAssembly viewer into web/pkg. Uses rustup's toolchain (a standalone Rust in
# Program Files may sit earlier on PATH and has no wasm32 target).
set -euo pipefail
cd "$(dirname "$0")"
export PATH="$HOME/.cargo/bin:$PATH"
profile="${1:-release}"
if [ "$profile" = "dev" ]; then
  cargo build --target wasm32-unknown-unknown
  dir=debug
else
  cargo build --release --target wasm32-unknown-unknown
  dir=release
fi
wasm-bindgen --target web --no-typescript --out-dir web/pkg "target/wasm32-unknown-unknown/$dir/maps_online.wasm"
ls -la web/pkg

# third-party licence page (web/lizenzen.html)
bun licenses.ts

# list of the online maps (web/maps.json)
bun maps-list.ts

# weapon and operator repo pinned to their current commits (web/weapons.json, web/operators.json); the
# pages fall back to the main branch, so a missing repo does not stop the build
bun weapons-list.ts || echo "not every repo could be pinned"
