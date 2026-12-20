// Builds the weapon repo (like Siege-Maps for the maps) from the Siege Website's public/assets:
// catalog.json, customization/, models/, textures/, skin-packs/, and for attachment skins
// skin-materials/ and skin-textures/. The source is only read. The weapon viewer then loads these
// files from raw.githubusercontent.com. previews/ comes from weapons-previews.ts (run that first).
//
// skin-packs/: all weapon skins of one weapon in a few files. A weapon has about 400 skin textures;
// one request each would run into GitHub's rate limit when the viewer loads them ahead.
//
//   bun weapons-export.ts [--src=<public/assets>] [--out=../Siege-Weapons] [--skin-size=256] [--commit]
//
// --skin-size: the small skin textures, loaded ahead for quick swaps. The game's DDS files have mipmaps;
//   larger levels are cut off, nothing is re-encoded: 512 → 10.7 GB, 256 (default) → 2.7 GB.
// skin-textures-hd/: the same textures untouched (mostly 1024 px, 35.6 GB, about 2.8 MB per skin). The
//   viewer loads them one skin at a time, after the small version is on screen. --no-hd leaves them out.
// --commit: git init in --out (if needed) and commit everything not committed yet in parts of at most
//   1.5 GB, because GitHub refuses pushes over 2 GB. Push them one by one (see README.md of this project).
// LICENSE is weapons-LICENSE, the same text as in the Siege-Maps repo.
// Runs again incrementally: files that are already there with the same size are skipped.
import { mkdirSync, readdirSync, statSync, existsSync, writeFileSync, copyFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join, dirname } from "node:path";

const arg = (k: string, d: string) => process.argv.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3) ?? d;
const src = arg("src", "D:/CraftAnything/Siege Website/public/assets").replaceAll("\\", "/");
const out = arg("out", import.meta.dir + "/../Siege-Weapons").replaceAll("\\", "/");
const skinSize = Number(arg("skin-size", "256"));
const commit = process.argv.includes("--commit");
const hd = !process.argv.includes("--no-hd");
// bytes per 4×4 block (block formats) or per pixel (others), by DXGI format number
const BLOCK: Record<number, number> = { 71: 8, 72: 8, 80: 8, 74: 16, 77: 16, 78: 16, 83: 16, 98: 16, 99: 16 };
const PIXEL: Record<number, number> = { 28: 4, 29: 4, 61: 1 };
const levelSize = (fmt: number, w: number, h: number) =>
  BLOCK[fmt] ? Math.max(1, Math.ceil(w / 4)) * Math.max(1, Math.ceil(h / 4)) * BLOCK[fmt] : w * h * PIXEL[fmt];

/** drops the mip levels larger than max; returns null when nothing changes or the file is unknown */
export function trimDDS(b: Uint8Array, max: number): Uint8Array | null {
  const v = new DataView(b.buffer, b.byteOffset, b.byteLength);
  if (b.length < 148 || v.getUint32(0, true) !== 0x20534444 || v.getUint32(84, true) !== 0x30315844) return null; // "DDS ", DX10 header
  let h = v.getUint32(12, true), w = v.getUint32(16, true);
  const mips = Math.max(1, v.getUint32(28, true)), fmt = v.getUint32(128, true);
  if (v.getUint32(140, true) !== 1 || (!BLOCK[fmt] && !PIXEL[fmt])) return null; // arrays/cubes, unknown formats: as they are
  let off = 148, skip = 0;
  while (skip < mips - 1 && Math.max(w, h) > max) {
    off += levelSize(fmt, w, h);
    w = Math.max(1, w >> 1); h = Math.max(1, h >> 1); skip++;
  }
  if (!skip || off >= b.length) return null;
  const r = new Uint8Array(148 + b.length - off);
  r.set(b.subarray(0, 148));
  r.set(b.subarray(off), 148);
  const o = new DataView(r.buffer);
  o.setUint32(12, h, true); o.setUint32(16, w, true);
  o.setUint32(20, levelSize(fmt, w, h), true); // pitch / linear size of the new top level
  o.setUint32(28, mips - skip, true);
  return r;
}

const PART = 2.5e6; // bytes per pack file: small enough that a picked skin is there quickly
const local = (p: string) => p.replace(/^\/?assets\//, "");
const slotFiles = (m: any): string[] => Object.values(m.slots ?? {}).map((s: any) => s.f);

/** all weapon skins of one weapon: the materials as JSON, the textures back to back in parts.
 *  files: texture path → [part, offset, length]; paths as in the materials */
export async function buildSkinPack(src: string, id: string, customization: any, skinSize: number) {
  const materials: Record<string, any> = {}, files: Record<string, [number, number, number]> = {};
  const parts: Uint8Array[] = [];
  let chunks: Uint8Array[] = [], size = 0;
  const flush = () => { if (size) parts.push(new Uint8Array(Buffer.concat(chunks))); chunks = []; size = 0; };
  for (const skin of customization.weaponSkins) {
    for (const path of skin.materials) {
      if (!path || materials[path]) continue;
      const m = (materials[path] = JSON.parse(await readFile(join(src, local(path)), "utf8")));
      const fresh = [...new Set(slotFiles(m))].filter((f) => !files[f]);
      const data = await Promise.all(fresh.map(async (f) => {
        const raw = new Uint8Array(await readFile(join(src, local(f))));
        return (skinSize > 0 && trimDDS(raw, skinSize)) || raw;
      }));
      fresh.forEach((f, i) => { files[f] = [parts.length, size, data[i].length]; chunks.push(data[i]); size += data[i].length; });
      if (size >= PART) flush();
    }
  }
  flush();
  return { index: { parts: parts.map((p, i) => ({ file: `skin-packs/${id}-${i}.bin`, bytes: p.length })), materials, files }, parts };
}

if (import.meta.main) {
  if (!existsSync(join(src, "catalog.json"))) throw new Error(`no catalog.json in ${src}`);
  const previews = import.meta.dir + "/weapons-previews";
  if (!existsSync(previews)) throw new Error("no weapons-previews/: run bun weapons-previews.ts first");
  const dirs = ["customization", "models", "textures"];
  const written: { path: string; size: number }[] = [];
  let seen = 0, bytes = 0;
  async function copy(rel: string, source = rel) {
    const from = join(src, source), to = join(out, rel);
    let data: Uint8Array | null = null;
    if (skinSize > 0 && rel.startsWith("skin-textures/") && rel.endsWith(".dds")) {
      const raw = new Uint8Array(await Bun.file(from).arrayBuffer());
      data = trimDDS(raw, skinSize) ?? raw;
    }
    const size = data ? data.length : statSync(from).size;
    seen++; bytes += size;
    if (existsSync(to) && statSync(to).size === size) return;
    mkdirSync(dirname(to), { recursive: true });
    await Bun.write(to, data ?? Bun.file(from));
    written.push({ path: rel, size });
  }
  /** writes a made file, unless the same bytes are already there */
  async function put(rel: string, data: Uint8Array) {
    const to = join(out, rel);
    seen++; bytes += data.length;
    if (existsSync(to) && statSync(to).size === data.length && Buffer.from(data).equals(await readFile(to))) return;
    mkdirSync(dirname(to), { recursive: true });
    await Bun.write(to, data);
    written.push({ path: rel, size: data.length });
  }
  mkdirSync(out, { recursive: true });
  await copy("catalog.json");
  for (const f of readdirSync(previews).filter((f) => f.endsWith(".webp") || f === "charms.json")) await put(`previews/${f}`, new Uint8Array(await readFile(join(previews, f))));
  for (const d of dirs) {
    const files = readdirSync(join(src, d), { recursive: true, withFileTypes: true }).filter((e) => e.isFile())
      .map((e) => `${d}/${join(e.parentPath ?? (e as any).path, e.name).replaceAll("\\", "/").slice(join(src, d).replaceAll("\\", "/").length + 1)}`);
    for (let i = 0; i < files.length; i += 64) {
      await Promise.all(files.slice(i, i + 64).map((f) => copy(f)));
      process.stdout.write(`\r${d}: ${Math.min(i + 64, files.length)} / ${files.length}   `);
    }
    process.stdout.write("\n");
  }
  // weapon skins go into packs; attachment skins (a few per weapon) stay single files
  const single = new Set<string>(), textures = new Set<string>();
  const withSkins = JSON.parse(await readFile(join(src, "catalog.json"), "utf8")).entries.filter((e: any) => e.customization);
  for (const [i, e] of withSkins.entries()) {
    const custom = JSON.parse(await readFile(join(src, local(e.customization)), "utf8"));
    const pack = await buildSkinPack(src, e.id, custom, skinSize);
    for (const f of Object.keys(pack.index.files)) textures.add(local(f));
    await put(`skin-packs/${e.id}.json`, new TextEncoder().encode(JSON.stringify(pack.index)));
    for (const [n, p] of pack.parts.entries()) await put(pack.index.parts[n].file, p);
    for (const s of Object.values(custom.attachmentSkins ?? {}).flat() as any[]) for (const m of s.materials) if (m) single.add(local(m));
    process.stdout.write(`\rskin-packs: ${i + 1} / ${withSkins.length}   `);
  }
  for (const m of [...single]) for (const f of slotFiles(JSON.parse(await readFile(join(src, m), "utf8")))) single.add(local(f));
  const rest = [...single];
  for (let i = 0; i < rest.length; i += 64) await Promise.all(rest.slice(i, i + 64).map((f) => copy(f)));
  console.log(`\nattachment skins: ${rest.length} files`);
  if (hd) {
    for (const f of rest) if (f.startsWith("skin-textures/")) textures.add(f);
    const full = [...textures];
    for (let i = 0; i < full.length; i += 64) await Promise.all(full.slice(i, i + 64).map((f) => copy(f.replace("skin-textures/", "skin-textures-hd/"), f)));
    console.log(`full size skin textures: ${full.length} files`);
  }
  writeFileSync(join(out, ".gitattributes"), "# keep every file byte for byte (JSON included)\n* -text\n");
  copyFileSync(import.meta.dir + "/weapons-LICENSE", join(out, "LICENSE"));
  writeFileSync(join(out, "README.md"), `# Siege Weapons

Weapon and charm models for the weapon viewer of [Siege Explorer](https://r6siege.net/weapons.html):
\`catalog.json\`, side views (\`previews/\`), models (\`models/*.glb\`, \`textures/\`), weapon skins
(\`customization/\`, \`skin-packs/\`) and attachment skins (\`skin-materials/\`, \`skin-textures/\`).
\`skin-textures-hd/\` has every skin texture at full size. The browser loads the files from here when a weapon is opened.

Unofficial fan project, not affiliated with Ubisoft. All game content belongs to Ubisoft
Entertainment or the respective rights holders, see [LICENSE](LICENSE).

Made by \`weapons-export.ts\` in the website repo${skinSize > 0 ? `; skin textures at most ${skinSize} px, except in skin-textures-hd/` : ""}.
Do not edit by hand.
`);
  console.log(`${seen} files, ${(bytes / 1e9).toFixed(2)} GB in ${out}; ${written.length} new or changed`);

  if (commit) {
    const git = (...a: string[]) => {
      const p = Bun.spawnSync(["git", ...a], { cwd: out, stdout: "pipe", stderr: "inherit" });
      if (p.exitCode !== 0) throw new Error(`git ${a.join(" ")} failed`);
      return p.stdout.toString();
    };
    if (!existsSync(join(out, ".git"))) { git("init", "-b", "main"); git("config", "core.autocrlf", "false"); }
    // textures are compressed already: no time spent on better zlib levels or deltas
    git("config", "core.compression", "1"); git("config", "pack.window", "0"); git("config", "gc.auto", "0");
    // ask git, not this run's list: an earlier run may have written files without committing them
    const open = git("status", "--porcelain", "-z", "-uall", "--no-renames").split("\0").filter(Boolean).map((l) => l.slice(3));
    const first = [".gitattributes", "LICENSE", "README.md", "catalog.json"]; // so the repo is never half described
    const todo = [...first.filter((p) => open.includes(p)), ...open.filter((p) => !first.includes(p))]
      .map((path) => ({ path, size: existsSync(join(out, path)) ? statSync(join(out, path)).size : 0 }));
    const LIMIT = 1.5e9;
    let part: string[] = [], size = 0, n = 0;
    const flush = () => {
      if (!part.length) return;
      const add = Bun.spawnSync(["git", "--literal-pathspecs", "add", "--pathspec-from-file=-", "--pathspec-file-nul"], { cwd: out, stdin: new TextEncoder().encode(part.join("\0")), stderr: "inherit" });
      if (add.exitCode !== 0) throw new Error("git add failed");
      git("commit", "-q", "-m", `weapon assets, part ${++n}`);
      console.log(`commit ${n}: ${part.length} files, ${(size / 1e9).toFixed(2)} GB`);
      part = []; size = 0;
    };
    for (const f of todo) {
      if (size + f.size > LIMIT) flush();
      part.push(f.path); size += f.size;
    }
    flush();
    console.log(n ? `${n} commits. Next: create the GitHub repo, git remote add origin …, then push one by one, see README.md` : "nothing to commit");
  }
}
