# Maps Online

Unofficial, fan-made website for exploring Rainbow Six Siege maps in 3D with noclip. It is the
public companion to the desktop R6 Map Viewer: the same renderer, compiled to WebAssembly and
drawn with WebGPU on the visitor's own graphics card.

Maps come from one of two sources:

1. **Own files**: a folder of maps saved by the desktop app (`map.json` + `*.r6p`), read locally
   in the browser and never uploaded.
2. **Online maps**: maps from the site's git repo, served by `serve.ts` (see below).

## Build and run

```bash
./build.sh          # release wasm into web/pkg (needs rustup's wasm32 target + wasm-bindgen-cli 0.2.130)
bun serve.ts        # http://127.0.0.1:8080/  (WebGPU needs localhost or https)
```

`web/` is the whole static site after the build. A plain static host serves it too, with own files only.

**Maps from a git repo** (needs `serve.ts`): copy `.env.example` to `.env` and set `MAPS_REPO_URL` and
`MAPS_REPO_TOKEN`. The repo holds one folder per map in its root (`map.json` + part files). The server
keeps a partial clone in `.repo-cache/` (file trees only), fetches a file's contents the first time someone opens it,
and serves maps under `/api/repo/`; the token never reaches the browser. Without `.env` the page offers own files only.

**Bug reports** (footer form): with `REPORT_GITHUB_TOKEN` set (token of a bot account), `serve.ts`
posts reports as GitHub issues itself, so visitors need no account. Limits per IP and hour, a honeypot
field and a minimum fill time keep bots out; @mentions are defused. Without the token the form opens the
prefilled GitHub issue page instead. Settings in `.env.example`.

## Layout

- `src/render.rs`, `src/*.wgsl`: renderer from the desktop viewer, on a plain canvas; the loader takes part files one by one
- `src/viewer.rs`: wasm API (`Viewer`): loading, noclip camera, settings, object info
- `src/package.rs`: `.r6p` / `map.json` format (same as the desktop `package.rs`)
- `serve.ts`, `repo.ts`: static server and the map repo API
- `web/`: page, styling, EN/DE texts, folder picking and input
