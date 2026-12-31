# Siege Explorer

Unofficial, fan-made website for exploring Rainbow Six Siege in 3D. The start page (`index.html`)
leads to three viewers:

- **Map Viewer** (`maps.html`): maps with noclip, or on foot (button "Walk" / key G: floors, walls and
  gravity, Space jumps, C crouches; `Viewer::walk` in `src/viewer.rs`, rays through `GpuScene::ray` in
  `src/render.rs`). It is the public companion to the desktop R6 Map Viewer: the same renderer, compiled
  to WebAssembly and drawn with WebGPU on the visitor's own graphics card.
- **Weapon Viewer** (`weapons.html`): every weapon and charm, with attachments, weapon skins and
  charms, drawn with three.js (WebGL 2). Built from the Siege Vault website's viewer and laid out
  like the map page: a list, then a full-screen view that can be minimized.
- **Operator Viewer** (`operators.html`): every operator with uniforms, headgear and single parts. Works
  like the weapon viewer.

Live at [r6siege.net](https://r6siege.net/). The maps come from the GitHub repo
[Siege-Maps](https://github.com/N0tLuk3/Siege-Maps); the browser loads a map's files straight from
GitHub when it is opened.

Opening a local folder of maps saved by the desktop app (`map.json` + `*.r6p`, read in the browser,
never uploaded) still works in code but is hidden on the page for now: remove `hidden` from the
`#own` nav link and section in `web/index.html` to show it again.

Bugs and feature requests: [issues](https://github.com/N0tLuk3/Siege-Explorer-Web/issues), or the
form on the site (no GitHub account needed).

## Build and preview

```bash
./build.sh          # wasm into web/pkg, plus web/lizenzen.html and web/maps.json
                    # (needs rustup's wasm32 target, wasm-bindgen-cli 0.2.130 and bun)
bun serve.ts        # http://127.0.0.1:8080/ without PHP (WebGPU needs localhost or https)
```

### Loading a map

`web/load.js` fetches all part files of a map from GitHub at once; web workers (`web/load-worker.js`, up to 8)
unpack them while they come in, and the page only hands the result to the graphics card. The scene is built when
all parts are there. A dropped connection or a server error is tried again up to three times. Phones fetch three
parts at a time, scene and geometry before the textures.

### Phones and tablets

The map viewer also runs on touch devices with WebGPU (Chrome on Android 12+, Safari on iOS 26+):

- `web/touch.js`: stick, look by dragging, up/down, speed, tap for object info. `isTouch` also starts the
  viewer in `lite` mode.
- `src/etc.rs`: phones have no BC textures, so the workers convert them to ETC2/EAC while loading.
- `lite` in `src/render.rs`: a map takes about 150 to 180 MB of graphics memory instead of 0.3 to 1.5 GB.
  16 bytes per vertex instead of 28, no HDR picture (tone mapping in `scene.wgsl`, lines between `//#lite` and
  `//#end`), smaller 16 bit shadow maps, and a still picture is drawn only four times a second.
  The download is the same size as on a PC.
- `Loader::texture_plan`: cuts the textures down to a budget, so that all have about the same number of pixels
  per metre of surface. The budget is `TEX_MB` in `web/maps.js` (80 MB, estimated). When the device takes the
  graphics card away or the browser throws the page away, the next size down (48, 28 MB) is used from then on.
- When the browser takes the graphics card away (too little memory), the page says so and the map can be opened again.

```bash
# converter: round trip tests, and quality in dB on a real part file (PART)
PART=<map>/tex_00.r6p cargo test --release --target x86_64-pc-windows-msvc -- --include-ignored --nocapture
```

### Weapon Viewer

Like the maps, the weapon models live in their own GitHub repo
([Siege-Weapons](https://github.com/N0tLuk3/Siege-Weapons), set in `web/weapons-config.js`) and the
browser loads them from raw.githubusercontent.com. `weapons-list.ts` (run by `build.sh`) pins the
repo's current commit in `web/weapons.json`; without that file the page uses the main branch.

The repo is made from the Siege Website's `public/assets` by `weapons-export.ts`. The source is
only read. The repo has the skin textures twice: cut down to 256 px (`--skin-size`, no re-encoding) in
`skin-packs/` for quick swaps, and at full size (mostly 1024 px, 35.6 GB) in `skin-textures-hd/`. The
viewer shows a picked skin small at once and then loads its full size textures (about 2.8 MB).

The list shows weapon classes, then the weapons of a class as side views. The game data has no
class: new weapons have to be added to `web/weapons-classes.js`, else they appear under "Other".
`weapons-previews.ts` renders the side views with the local Chrome, and the charms into sheets of 48
(`previews/charms-<n>.webp`, `charms.json`). The weapon skins of each weapon
are packed into a few files (`skin-packs/`); the viewer loads them all when the weapon is opened and
keeps them in the browser's cache (`web/skin-cache.js`).
Designs that are saved, or open when another weapon is picked, go to the history (the last 10,
localStorage `weaponHistory`, as link addresses). "Side by side" shows the weapon twice with a design
each (`sides` in `web/weapons.js`): one canvas, one camera, `&vs=` in the link.

```bash
bun weapons-previews.ts                 # → weapons-previews/ (again only when weapons or charms were added)
bun weapons-export.ts --commit          # → ../Siege-Weapons/, committed in parts of ≤ 1.5 GB
cd ../Siege-Weapons                     # remote origin is already set
git fetch origin                        # fails on an empty repo: then use "main" instead of "origin/main..main"
for c in $(git rev-list --reverse origin/main..main); do git push origin $c:refs/heads/main; done
cd - && bun weapons-list.ts                # pin the new commit in web/weapons.json
```

Local preview without GitHub (skins cut down on the fly, as in the export):

```bash
WEAPON_ASSETS="D:/CraftAnything/Siege Website/public/assets" SKIN_SIZE=256 bun serve.ts
```

### Operator Viewer

Same idea as the weapons: the models live in [Siege-Operator](https://github.com/N0tLuk3/Siege-Operator)
(`web/operators-config.js`), pinned in `web/operators.json` by `weapons-list.ts`. The repo is made
from the installed game with the R6 asset viewer's catalog; asset viewer and game are only read.

```bash
# cd <asset viewer>/app/tools && python -B "<here>/operators-extra.py"   # uniforms its catalog leaves out
bun operators-convert.ts                # game → operators-cache/ (--reindex after a game update, see its header)
bun operators-faces.ts && bun operators-convert.ts   # faces for heads that have none in the game data
bun operators-export.ts                 # → ../Siege-Operator/
bun operators-previews.ts               # → operators-previews/, pictures for the list
bun operators-export.ts --commit        # copies the pictures, commits in parts of ≤ 1.5 GB
cd ../Siege-Operator                    # push commit by commit, as for the weapons above
cd - && bun weapons-list.ts
OPERATOR_ASSETS=../Siege-Operator bun serve.ts   # preview without GitHub
```

Textures are AVIF (`textures/`, up to 1024 px) instead of the game's DDS, with the colour masks baked in;
`packs/` has all textures of an operator at 256 px, loaded ahead through `web/skin-cache.js`. The game
data names no side: new operators have to be added to `web/operators-sides.js`, else they appear under "Other".
"Matching the uniform" picks the headgear with the same name and season. Links: `#<operator>&u=<uniform>&h=<headgear>&off=<parts>`.

three.js and the DDS decoder for skins are bundled into `web/vendor/` (committed). After changing
`weapons-src/` or the versions in `package.json`: `bun install && bun vendor.ts`.

## Hosting

Upload the contents of `web/` to a web space with PHP 8.1 and Apache (`.htaccess`), including the
hidden `.htaccess` files. After uploading, reload with Ctrl+F5.

- `web/api/maps.php`: list of online maps, renewed from GitHub every 30 minutes. Without PHP the page uses `web/maps.json`.
- `web/api/report.php`: posts the footer form as GitHub issues from a bot account, limited per connection and hour. Without a token the form opens GitHub.
- `web/api/config.php`: settings and the bot's token, a copy of `config.example.php`. Never commit it. `report_labels` lists the extra GitHub labels visitors may pick.
- `web/.htaccess`: wasm type, www → bare domain and `/index.html` → `/` redirects, the 404 page, security headers (HSTS, CSP, nosniff, referrer, frame and permissions policy). A new external source (another CDN or host) must be added to the CSP's `connect-src`, or the browser blocks it.
- `web/robots.txt`, `web/sitemap.xml`, `web/llms.txt`: for search engines and AI assistants; `web/og-image.png` (1200×630) is the link preview.

## Layout

- `src/render.rs`, `src/*.wgsl`: renderer from the desktop viewer, on a plain canvas; the loader takes part files one by one
- `src/viewer.rs`: wasm API (`Viewer`): loading, noclip camera, settings, object info
- `src/package.rs`: `.r6p` / `map.json` format (same as the desktop `package.rs`)
- `maps-list.ts`, `licenses.ts`: generators for `web/maps.json` and `web/lizenzen.html`
- `plan.ts`: draws the floor plans for the page header (`web/plans/`, `web/plans.js`) by cutting real maps at one height; the page shows a random one
- `rooms.ts`, `rooms-export/`: the location names and attacker spawns of the map viewer (`web/rooms/`, `web/rooms.js`, looked up by `web/room-at.js`), read from game installations. Build the reader first: `cd rooms-export && cargo build --release --target-dir ../target/rooms-export`; it uses the desktop viewer's `forge.rs` and `lzo.rs`. Run it again when maps are added or changed; a map without zones shows no name, one without spawns starts in front of the building
- `serve.ts`: local preview (static only: no PHP, no `.htaccess`)
- `web/`: the website: `index.html` + `home.js` (start page), `maps.html` + `maps.js` (map viewer), `weapons.html` + `weapons.js` (weapon viewer), `operators.html` + `operators.js` (operator viewer), `lang.js` + `i18n.js` (texts, EN/DE)
- `weapons-src/`, `vendor.ts`: sources of the bundles in `web/vendor/` (three.js, skin worker)
- `weapons-previews.ts`, `weapons-export.ts`, `weapons-list.ts`: render the side views, build the weapon repo, and pin both model repos in `web/weapons.json` and `web/operators.json`
- `operators-extra.py`, `operators-convert.ts`, `operators-export.ts`, `operators-previews.ts`: build the operator repo
