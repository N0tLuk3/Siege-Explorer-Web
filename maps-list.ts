// Writes web/maps.json: the list of online maps that is uploaded with the site. On the web space
// api/maps.php starts from it and keeps its own copy up to date; a host without PHP uses it as is.
const repo = process.env.MAPS_REPO ?? "N0tLuk3/Siege-Maps";
const out = import.meta.dir + "/web/maps.json";
const api = async (path: string, accept = "application/vnd.github+json") => {
  const r = await fetch(`https://api.github.com/repos/${repo}/${path}`, { headers: { Accept: accept, "User-Agent": "siege-explorer-web" } });
  if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${path}`);
  return r;
};
const commit = (await (await api("commits/HEAD", "application/vnd.github.sha")).text()).trim();
const tree = await (await api(`git/trees/${commit}?recursive=1`)).json() as { truncated: boolean; tree: { path: string; type: string; sha: string }[] };
if (tree.truncated) throw new Error("file list too long for one request");
const dirs = new Map<string, Record<string, string>>();
for (const e of tree.tree) {
  const i = e.path.lastIndexOf("/");
  if (e.type !== "blob" || i < 0) continue;
  const dir = e.path.slice(0, i);
  if (!dirs.has(dir)) dirs.set(dir, {});
  dirs.get(dir)![e.path.slice(i + 1)] = e.sha;
}
const base = `https://raw.githubusercontent.com/${repo}/${commit}/`;
const todo = [...dirs].filter(([, f]) => f["map.json"]);
const maps: unknown[] = [];
for (let i = 0; i < todo.length; i += 20) {
  maps.push(...await Promise.all(todo.slice(i, i + 20).map(async ([dir, files]) => {
    const r = await fetch(base + dir.split("/").map(encodeURIComponent).join("/") + "/map.json");
    if (!r.ok) throw new Error(`${dir}/map.json: ${r.status}`);
    const man = await r.json() as { version?: string };
    return { dir, sha: files["map.json"], version: man.version || /(?:^|\/)(Y\d+S\d+)\/[^/]+$/.exec(dir)?.[1] || "", man, files: Object.keys(files) };
  })));
}
await Bun.write(out, JSON.stringify({ repo, commit, base, maps }));
console.log(`web/maps.json: ${maps.length} maps at ${commit.slice(0, 8)}`);
