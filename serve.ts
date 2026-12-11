// Local static server for web/ (bun serve.ts), plus /api/repo/ for maps from a git repo (see
// repo.ts and .env.example). WebGPU needs localhost or https.
const here = import.meta.dir.replaceAll("\\", "/");

// .env next to this file (Bun only reads the one in the working directory by itself)
const envFile = Bun.file(here + "/.env");
if (await envFile.exists()) {
  for (const line of (await envFile.text()).split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/.exec(line);
    if (!m || line.trimStart().startsWith("#") || process.env[m[1]] !== undefined) continue;
    process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, "$2");
  }
}
const { handleRepo, warmRepo, repoStatus } = await import("./repo.ts");

const root = here + "/web/";
const port = Number(process.env.PORT ?? 8080);
Bun.serve({
  port,
  hostname: "127.0.0.1",
  idleTimeout: 255, // large part files are streamed from git and can take a while
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.includes("..")) return new Response("bad path", { status: 400 });
    const api = await handleRepo(path);
    if (api) return api;
    if (path.endsWith("/")) path += "index.html";
    const file = Bun.file(root + path.slice(1));
    if (!(await file.exists())) return new Response("not found", { status: 404 });
    const headers: Record<string, string> = { "Cache-Control": "no-cache" };
    if (path.endsWith(".wasm")) headers["Content-Type"] = "application/wasm";
    return new Response(file, { headers });
  },
});
warmRepo();
console.log(`Maps Online on http://127.0.0.1:${port}/` + (repoStatus().enabled ? " (maps repo on)" : ""));
