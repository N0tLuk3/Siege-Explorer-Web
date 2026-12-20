// Bundles the weapon viewer's libraries into web/vendor (committed, so the site needs no build
// step for them): three.js with the addons it uses, and the skin worker with its DDS decoder.
// Run after changing weapons-src/ or the versions in package.json: bun install && bun vendor.ts
const out = import.meta.dir + "/web/vendor";
for (const entry of ["three.js", "skin-worker.js"]) {
  const r = await Bun.build({ entrypoints: [import.meta.dir + "/weapons-src/" + entry], outdir: out, target: "browser", format: "esm", minify: true });
  if (!r.success) { console.error(r.logs); process.exit(1); }
}
console.log("web/vendor: three.js, skin-worker.js");
