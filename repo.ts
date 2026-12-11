// Maps from a git repo, for serve.ts. The repo holds one folder per map in its root (map.json +
// part files). The access token stays on the server: git gets it as an HTTP header on each call,
// it is never written to .git/config and never sent to the browser.
//
// The repo is kept as a partial clone without a checkout: trees only, file contents are fetched
// from the remote the first time a file is read and then served from git's object store.
//
// .env:  MAPS_REPO_URL     https URL of the repo (required to turn this on)
//        MAPS_REPO_TOKEN   access token (optional for a public repo)
//        MAPS_REPO_USER    user name sent with the token (default x-access-token; GitLab: oauth2)
//        MAPS_REPO_BRANCH  branch (default: the remote's default branch)
//        MAPS_REPO_REFRESH minutes between update checks (default 10, 0 = only at start)
//        MAPS_REPO_CACHE   clone folder (default .repo-cache next to this file)
import { existsSync, mkdirSync } from "node:fs";

const env = process.env;
const url = env.MAPS_REPO_URL?.trim() ?? "";
const token = env.MAPS_REPO_TOKEN?.trim() ?? "";
const user = env.MAPS_REPO_USER?.trim() || "x-access-token";
const branch = env.MAPS_REPO_BRANCH?.trim() ?? "";
const refreshMin = Number(env.MAPS_REPO_REFRESH ?? 10);
const cache = (env.MAPS_REPO_CACHE?.trim() || import.meta.dir + "/.repo-cache").replaceAll("\\", "/");

export const repoEnabled = url !== "";

type MapEntry = { dir: string; man: unknown; files: Record<string, string> }; // file name → blob id
let head = "";
let maps: MapEntry[] = [];
let lastCheck = 0;
let updating: Promise<void> | null = null;
let lastError = "";

function gitArgs(args: string[]) {
  const c = ["-c", "core.longpaths=true"];
  if (token) {
    const basic = Buffer.from(`${user}:${token}`).toString("base64");
    c.push("-c", `http.extraHeader=Authorization: Basic ${basic}`);
  }
  return ["git", ...c, ...args];
}
function hide(s: string) {
  if (!token) return s;
  return s.replaceAll(token, "***").replaceAll(Buffer.from(`${user}:${token}`).toString("base64"), "***");
}
async function git(args: string[], cwd = cache): Promise<string> {
  const p = Bun.spawn(gitArgs(args), { cwd, stdout: "pipe", stderr: "pipe", env: { ...env, GIT_TERMINAL_PROMPT: "0" } });
  const [out, err, code] = await Promise.all([new Response(p.stdout).text(), new Response(p.stderr).text(), p.exited]);
  if (code !== 0) throw new Error(hide(`git ${args[0]} failed: ${err.trim()}`));
  return out;
}

async function update() {
  if (!existsSync(cache + "/HEAD")) {
    mkdirSync(cache, { recursive: true });
    const b = branch ? ["--branch", branch] : [];
    await git(["clone", "--bare", "--filter=blob:none", "--depth", "1", "--single-branch", ...b, url, "."]);
  } else {
    const ref = branch || "HEAD";
    await git(["fetch", "--filter=blob:none", "--depth", "1", "--no-tags", "origin", `+${ref}:refs/maps/current`]);
  }
  const sha = (await git(["rev-parse", "--verify", "-q", "refs/maps/current^{commit}"]).catch(() => git(["rev-parse", "HEAD^{commit}"]))).trim();
  if (sha === head) return;

  // map folders: any folder with a map.json, at any depth (e.g. map/ or Y1S0/map/)
  const byDir = new Map<string, Record<string, string>>();
  for (const line of (await git(["ls-tree", "-r", "-z", sha])).split("\0")) {
    const m = /^\d+ blob ([0-9a-f]+)\t(.+)$/.exec(line);
    if (!m) continue;
    const i = m[2].lastIndexOf("/");
    if (i < 0) continue; // files in the repo root are not part of a map
    const dir = m[2].slice(0, i);
    if (!byDir.has(dir)) byDir.set(dir, {});
    byDir.get(dir)![m[2].slice(i + 1)] = m[1];
  }
  const dirs = [...byDir].filter(([, f]) => f["map.json"]);
  // fetch all map.json blobs in one go instead of one lazy fetch per file
  if (dirs.length) await git(["fetch", "--no-tags", "--no-write-fetch-head", "--filter=blob:none", "origin", ...dirs.map(([, f]) => f["map.json"])]).catch(() => {});
  const found: MapEntry[] = [];
  for (const [dir, files] of dirs) {
    try { found.push({ dir, man: JSON.parse(await git(["cat-file", "blob", files["map.json"]])), files }); }
    catch (e) { console.warn(`repo: ${dir}/map.json skipped: ${(e as Error).message}`); }
  }
  maps = found;
  head = sha;
  console.log(`repo: ${maps.length} maps at ${sha.slice(0, 8)}`);
}

async function ensureFresh(force = false) {
  const due = force || !head || (refreshMin > 0 && Date.now() - lastCheck > refreshMin * 60_000);
  if (!due) return;
  if (!updating) {
    lastCheck = Date.now();
    updating = update().then(() => { lastError = ""; }, (e) => { lastError = (e as Error).message; console.error("repo:", lastError); })
      .finally(() => { updating = null; });
  }
  if (!head) await updating; // first load waits; later refreshes run in the background
}

/** Handles /api/repo/...; returns null for other paths. */
export async function handleRepo(path: string): Promise<Response | null> {
  if (!path.startsWith("/api/repo/")) return null;
  if (!repoEnabled) return Response.json({ enabled: false }, { status: 404 });
  await ensureFresh();
  if (!head) return Response.json({ error: "repo not available" }, { status: 503 });

  if (path === "/api/repo/maps") {
    // version: the manifest's, else a season folder above the map (Y1S0/pvp01_house_v2)
    const version = (m: MapEntry) => (m.man as { version?: string })?.version || (/(?:^|\/)(Y\d+S\d+)\/[^/]+$/.exec(m.dir)?.[1] ?? "");
    return Response.json({ commit: head, maps: maps.map((m) => ({ dir: m.dir, version: version(m), man: m.man, files: Object.keys(m.files) })) },
      { headers: { "Cache-Control": "no-cache" } });
  }
  const m = /^\/api\/repo\/file\/(.+)\/([^/]+)$/.exec(path);
  if (m) {
    // only files of a listed map folder; blob ids come from our own listing, never from the request
    const blob = maps.find((x) => x.dir === m[1])?.files[m[2]];
    if (!blob) return new Response("not found", { status: 404 });
    return blobResponse(blob, m[2]);
  }
  return new Response("not found", { status: 404 });
}

async function blobResponse(blob: string, name: string): Promise<Response> {
  const size = Number((await git(["cat-file", "-s", blob])).trim()); // fetches the blob if it is not here yet
  const p = Bun.spawn(gitArgs(["cat-file", "blob", blob]), { cwd: cache, stdout: "pipe", stderr: "ignore", env: { ...env, GIT_TERMINAL_PROMPT: "0" } });
  let body: ReadableStream<Uint8Array> = p.stdout;
  let len: number | null = size;
  if (size < 1024) {
    // Git LFS pointer? then hand it to git-lfs, which downloads the real file
    const text = await new Response(p.stdout).text();
    if (text.startsWith("version https://git-lfs")) {
      const lfs = Bun.spawn(gitArgs(["lfs", "smudge", name]), { cwd: cache, stdin: new TextEncoder().encode(text), stdout: "pipe", stderr: "pipe", env: { ...env, GIT_TERMINAL_PROMPT: "0" } });
      body = lfs.stdout;
      len = Number(/^size (\d+)$/m.exec(text)?.[1] ?? NaN) || null;
    } else {
      body = new Response(text).body!;
    }
  }
  const headers: Record<string, string> = {
    "Content-Type": name.endsWith(".json") ? "application/json" : "application/octet-stream",
    // blob ids are content hashes: the same URL can change content after an update, so revalidate
    "Cache-Control": "no-cache",
    ETag: `"${blob}"`,
  };
  if (len !== null) headers["Content-Length"] = String(len);
  return new Response(body, { headers });
}

/** Starts the first clone/fetch at server start so the first visitor does not wait for it. */
export function warmRepo() {
  if (repoEnabled) ensureFresh(true);
}
export function repoStatus() { return { enabled: repoEnabled, commit: head, maps: maps.length, error: lastError }; }
