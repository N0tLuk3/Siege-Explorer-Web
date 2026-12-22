// Local preview of web/ (bun serve.ts). The web space runs the PHP files in web/api; here they do
// not run: the page then uses maps.json, and the report form opens GitHub.
// For a preview with PHP: php -S 127.0.0.1:8080 -t web
// Weapon viewer: WEAPON_ASSETS=<folder with catalog.json> serves that folder under /assets/ instead
// of the GitHub repo: the weapon repo made by weapons-export.ts, or the Siege Website's public/assets
// (then with SKIN_SIZE=512 the skin textures are cut down on the fly, as the export does).
// Operator viewer: OPERATOR_ASSETS=<the operator repo made by operators-export.ts>, served under /operator-assets/.
// What only the export makes (skin-packs/, previews/) is then made or looked up here.
import { trimDDS, buildSkinPack } from "./weapons-export.ts";

const root = import.meta.dir.replaceAll("\\", "/") + "/web/";
const weaponAssets = process.env.WEAPON_ASSETS?.replaceAll("\\", "/").replace(/\/?$/, "/");
const operatorAssets = process.env.OPERATOR_ASSETS?.replaceAll("\\", "/").replace(/\/?$/, "/");
const skinSize = Number(process.env.SKIN_SIZE ?? 0);
const port = Number(process.env.PORT ?? 8080);
const types: Record<string, string> = { ".glb": "model/gltf-binary", ".dds": "application/octet-stream" };
type Pack = Awaited<ReturnType<typeof buildSkinPack>>;
const packs = new Map<string, Promise<Pack>>(); // the last two weapons
async function packFile(path: string) {
  const m = /^\/assets\/skin-packs\/([0-9a-f]+)(?:-(\d+)\.bin|\.json)$/.exec(path);
  if (!m) return null;
  const custom = Bun.file(`${weaponAssets}customization/${m[1]}.json`);
  if (!(await custom.exists())) return null;
  if (!packs.has(m[1])) {
    packs.set(m[1], custom.json().then((c) => buildSkinPack(weaponAssets!, m[1], c, skinSize)));
    if (packs.size > 2) packs.delete(packs.keys().next().value!);
  }
  const pack = await packs.get(m[1])!;
  return m[2] === undefined ? Response.json(pack.index) : pack.parts[+m[2]] ? new Response(pack.parts[+m[2]]) : null;
}
Bun.serve({
  port,
  hostname: "127.0.0.1",
  development: false,
  async fetch(req) {
    let path = decodeURIComponent(new URL(req.url).pathname);
    if (path.includes("..") || path.includes("/.") || path.startsWith("/api/")) return new Response("not found", { status: 404 });
    if (path.endsWith("/")) path += "index.html";
    if (operatorAssets && path === "/operators.json") return Response.json({ base: "operator-assets/" });
    if (operatorAssets && path.startsWith("/operator-assets/")) {
      const file = Bun.file(operatorAssets + path.slice(17));
      return (await file.exists()) ? new Response(file, { headers: { "Cache-Control": "no-cache" } }) : new Response("not found", { status: 404 });
    }
    if (weaponAssets && path === "/weapons.json") return Response.json({ base: "assets/" });
    // the full size skins of the weapon repo are the Siege Website's own files
    const hd = !!weaponAssets && path.startsWith("/assets/skin-textures-hd/");
    if (hd && !(await Bun.file(weaponAssets + path.slice(8)).exists())) path = path.replace("skin-textures-hd/", "skin-textures/");
    const file = weaponAssets && path.startsWith("/assets/") ? Bun.file(weaponAssets + path.slice(8)) : Bun.file(root + path.slice(1));
    if (!(await file.exists())) {
      if (weaponAssets && path.startsWith("/assets/previews/")) {
        const preview = Bun.file(`${import.meta.dir}/weapons-previews/${path.slice(17)}`);
        if (await preview.exists()) return new Response(preview);
      }
      return (weaponAssets && (await packFile(path))) || new Response("not found", { status: 404 });
    }
    const ext = path.slice(path.lastIndexOf("."));
    const headers = { "Cache-Control": "no-cache", ...(types[ext] ? { "Content-Type": types[ext] } : {}) };
    if (skinSize > 0 && ext === ".dds" && !hd) {
      const raw = new Uint8Array(await file.arrayBuffer());
      return new Response(trimDDS(raw, skinSize) ?? raw, { headers });
    }
    return new Response(file, { headers });
  },
});
console.log(`Siege Explorer on http://127.0.0.1:${port}/${weaponAssets ? ` (weapon assets from ${weaponAssets}${skinSize ? `, skins ≤ ${skinSize} px` : ""})` : ""}`);
