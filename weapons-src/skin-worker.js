// Web worker for weapon skins (bundled into web/vendor/skin-worker.js by vendor.ts): loads a skin
// material (JSON + the game's compressed DDS textures), decodes the BC blocks, bakes the colour
// masks in linear space and turns the PBR channels into what three.js expects.
// Adapted from the Siege Vault viewer (app/skin-worker.ts).
import * as decoder from "tex-decoder";

const srgbToLinear = (v) => (v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const linearToSrgb = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * Math.pow(v, 1 / 2.4) - 0.055);
// lookup tables: textures have millions of pixels
const srgbByteToLinear = Float64Array.from({ length: 256 }, (_, i) => srgbToLinear(i / 255));
const encoded = Uint8Array.from({ length: 65536 }, (_, i) => Math.round(linearToSrgb(i / 65535) * 255));
const linearToByte = (v) => encoded[Math.round(Math.max(0, Math.min(1, v)) * 65535)];
const materialColor = (json) => (json.base?.length >= 3 ? json.base.slice(0, 3) : [1, 1, 1]).map(srgbToLinear);

// "/assets/skin-textures/x.dds" in the data → a file under the page's asset root
const resolve = (path, root) => new URL(path.replace(/^\/?assets\//, ""), root).href;

async function load(url) {
  const get = () => fetch(url, { credentials: "omit", referrerPolicy: "no-referrer" });
  const response = await get().catch(() => new Promise((done) => setTimeout(done, 1500)).then(get)); // a dropped request: once more
  if (!response.ok) throw Error(`texture: HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

function texture(bytes) {
  const header = new DataView(bytes.buffer);
  if (bytes.length < 148 || header.getUint32(0, true) !== 0x20534444) throw Error("invalid DDS texture");
  const width = header.getUint32(16, true), height = header.getUint32(12, true), format = header.getUint32(128, true);
  if (!width || !height || width * height > 16777216) throw Error("invalid texture size");
  const fn = { 71: decoder.decodeBC1, 72: decoder.decodeBC1, 74: decoder.decodeBC2, 77: decoder.decodeBC3, 78: decoder.decodeBC3, 80: decoder.decodeBC4, 83: decoder.decodeBC5, 98: decoder.decodeBC7, 99: decoder.decodeBC7 }[format];
  let pixels;
  if (fn) pixels = new Uint8Array(fn(bytes.subarray(148), width, height));
  else if (format === 28 || format === 29) pixels = bytes.slice(148, 148 + width * height * 4);
  else if (format === 61) { pixels = new Uint8Array(width * height * 4).fill(255); for (let i = 0; i < width * height; i++) pixels[i * 4] = pixels[i * 4 + 1] = pixels[i * 4 + 2] = bytes[148 + i]; }
  else throw Error(`unknown texture format ${format}`);
  if (pixels.length !== width * height * 4) throw Error("incomplete texture");
  // tex-decoder 2 stores BC4/BC5's first component in byte 2 (BGR order)
  if (format === 80 || format === 83) for (let i = 0; i < pixels.length; i += 4) { pixels[i] = pixels[i + 2]; pixels[i + 2] = format === 80 ? pixels[i] : 0; if (format === 80) pixels[i + 1] = pixels[i]; }
  return { pixels, width, height };
}

/** packed: { material, files: { path: bytes } } out of a skin pack; what is not in it is fetched.
 *  hd: fetch the full size textures (skin-textures-hd/) */
async function decode(url, root, packed, hd) {
  const address = (f) => resolve(hd ? f.replace("skin-textures/", "skin-textures-hd/") : f, root);
  let json = packed?.material;
  if (!json) {
    const response = await fetch(url, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) throw Error(`material: HTTP ${response.status}`);
    json = await response.json();
  }
  const images = {};
  const entries = await Promise.all(Object.entries(json.slots || {}).map(async ([slot, value]) => [slot, texture(packed?.files?.[value.f]?.slice() ?? await load(address(value.f)))]));
  const slots = Object.fromEntries(entries), albedo = slots["0"], mask = slots["7"];
  if (albedo) {
    // json.tint is not used: it is the game's default for an unset parameter (mostly 0.15 grey, also on
    // "Platinum") and turned Black Ice and others nearly black. The texture has the skin's real colours.
    const tint = materialColor(json);
    const colors = (json.colors || []).slice(0, 3).map((c) => c.slice(0, 3).map(srgbToLinear));
    for (let i = 0; i < albedo.pixels.length; i += 4) {
      const x = (i / 4) % albedo.width, y = Math.floor(i / 4 / albedo.width);
      const mi = mask ? (Math.min(mask.height - 1, Math.floor((y * mask.height) / albedo.height)) * mask.width + Math.min(mask.width - 1, Math.floor((x * mask.width) / albedo.width))) * 4 : 0;
      for (let ch = 0; ch < 3; ch++) {
        let mult = 1;
        if (mask) for (let c = 0; c < colors.length; c++) { const a = mask.pixels[mi + c] / 255; mult = mult * (1 - a) + colors[c][ch] * a; }
        albedo.pixels[i + ch] = linearToByte(srgbByteToLinear[albedo.pixels[i + ch]] * tint[ch] * mult);
      }
      albedo.pixels[i + 3] = 255;
    }
    images.albedo = albedo;
  }
  if (slots["1"]) {
    const image = slots["1"];
    for (let i = 0; i < image.pixels.length; i += 4) { const x = image.pixels[i] / 127.5 - 1, y = image.pixels[i + 1] / 127.5 - 1; image.pixels[i + 2] = Math.round((Math.sqrt(Math.max(0, 1 - x * x - y * y)) * 0.5 + 0.5) * 255); image.pixels[i + 3] = 255; }
    images.normal = image;
  }
  if (slots["2"]) {
    const image = slots["2"];
    for (let i = 0; i < image.pixels.length; i += 4) { const metal = image.pixels[i], gloss = image.pixels[i + 1], ao = image.pixels[i + 2]; image.pixels[i] = ao; image.pixels[i + 1] = Math.max(10, 255 - gloss); image.pixels[i + 2] = metal; image.pixels[i + 3] = 255; }
    images.orm = image;
  }
  const plain = !Object.keys(json.slots || {}).length && Boolean(json.base?.length);
  return { images, color: plain ? materialColor(json) : images.albedo ? [1, 1, 1] : [0.62, 0.62, 0.64].map(srgbToLinear), metal: plain ? 0.9 : images.orm ? 1 : 0.1, roughness: plain ? 0.3 : images.orm ? 1 : 0.6 };
}

self.onmessage = async (event) => {
  const { id, url, root, packed, hd } = event.data;
  try {
    const value = await decode(url, root, packed, hd);
    self.postMessage({ id, value }, { transfer: Object.values(value.images).map((i) => i.pixels.buffer) });
  } catch (error) {
    self.postMessage({ id, error: error instanceof Error ? error.message : String(error) });
  }
};
