// Writes web/weapons.json and web/operators.json: where the weapon and the operator viewer load their
// models from, pinned to the repo's current commit (raw.githubusercontent.com caches a commit forever,
// a branch only briefly). Run by build.sh, and again after pushing new weapon or operator data.
import { readFileSync } from "node:fs";

let failed = false;
for (const [name, key] of [["weapons", "WEAPONS_REPO"], ["operators", "OPERATORS_REPO"]]) {
  try {
    const repo = process.env[key] ?? new RegExp(`${key} = "([^"]+)"`).exec(readFileSync(`${import.meta.dir}/web/${name}-config.js`, "utf8"))?.[1];
    if (!repo) throw new Error(`no ${key} in web/${name}-config.js`);
    const r = await fetch(`https://api.github.com/repos/${repo}/commits/HEAD`, { headers: { Accept: "application/vnd.github.sha", "User-Agent": "siege-explorer-web" } });
    if (!r.ok) throw new Error(`GitHub answered ${r.status} for ${repo} (does the repo exist and is it public?)`);
    const commit = (await r.text()).trim();
    await Bun.write(`${import.meta.dir}/web/${name}.json`, JSON.stringify({ repo, commit, base: `https://raw.githubusercontent.com/${repo}/${commit}/` }));
    console.log(`web/${name}.json: ${repo} at ${commit.slice(0, 8)}`);
  } catch (err) { console.error(`${name}.json not updated: ${err instanceof Error ? err.message : err}`); failed = true; }
}
process.exit(failed ? 1 : 0);
