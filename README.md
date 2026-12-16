# Siege Explorer

Unofficial, fan-made website for exploring Rainbow Six Siege maps in 3D with noclip. It is the
public companion to the desktop R6 Map Viewer: the same renderer, compiled to WebAssembly and
drawn with WebGPU on the visitor's own graphics card.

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
- `serve.ts`: local preview (static only: no PHP, no `.htaccess`)
- `web/`: the website
