// Writes web/weapons.json: where the weapon viewer loads its models from, pinned to the weapon
// repo's current commit (raw.githubusercontent.com caches a commit forever, a branch only briefly).
// Run by build.sh, and again after pushing new weapon data.
import { readFileSync } from "node:fs";

const config = readFileSync(import.meta.dir + "/web/weapons-config.js", "utf8");
const repo = process.env.WEAPONS_REPO ?? /WEAPONS_REPO = "([^"]+)"/.exec(config)?.[1];
if (!repo) throw new Error("no WEAPONS_REPO in web/weapons-config.js");
const r = await fetch(`https://api.github.com/repos/${repo}/commits/HEAD`, { headers: { Accept: "application/vnd.github.sha", "User-Agent": "siege-explorer-web" } });
if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${repo} (does the repo exist and is it public?)`);
const commit = (await r.text()).trim();
const base = `https://raw.githubusercontent.com/${repo}/${commit}/`;
await Bun.write(import.meta.dir + "/web/weapons.json", JSON.stringify({ repo, commit, base }));
console.log(`web/weapons.json: ${repo} at ${commit.slice(0, 8)}`);
