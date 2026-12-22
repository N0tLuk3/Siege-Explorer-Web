// Final picture: exposure, filmic tone curve (ACES fit), optional sRGB encoding for the window.
struct Post { exposure: f32, encode_srgb: f32, vignette: f32, pad: f32 };
@group(0) @binding(0) var hdr: texture_2d<f32>;
@group(0) @binding(1) var smp: sampler;
@group(0) @binding(2) var<uniform> p: Post;

struct VOut { @builtin(position) clip: vec4<f32>, @location(0) uv: vec2<f32> };

@vertex
fn vs(@builtin(vertex_index) vi: u32) -> VOut {
    let x = f32((vi << 1u) & 2u);
    let y = f32(vi & 2u);
    var o: VOut;
    o.clip = vec4<f32>(x * 2.0 - 1.0, 1.0 - y * 2.0, 0.0, 1.0);
    o.uv = vec2<f32>(x, y);
    return o;
}

@fragment
fn fs(i: VOut) -> @location(0) vec4<f32> {
    var c = textureSampleLevel(hdr, smp, i.uv, 0.0).rgb * p.exposure;
    c = aces(c);
    let d = i.uv - 0.5;
    c = c * (1.0 - dot(d, d) * p.vignette);
    if (p.encode_srgb > 0.5) { c = to_srgb(c); }
    return vec4<f32>(c, 1.0);
}
