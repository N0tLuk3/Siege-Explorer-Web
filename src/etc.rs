//! Turns the game's block-compressed textures (BC, desktop graphics cards) into ETC2/EAC, which
//! phones and tablets have: WebGPU promises one of the two on every device. Both store 4×4 blocks of
//! 8 or 16 bytes, so a texture needs about as much graphics memory as before.
//! The encoder goes for speed (a map has over 1000 textures): per half block the mean colour and the
//! brightness table that fits best, without ETC2's extra modes.

/// what a texture becomes
#[derive(Clone, Copy, PartialEq, Debug)]
pub enum Etc { Rgb = 1, Rgba, R, Rg }

impl Etc {
    /// from the number the worker writes into the texture's header (unpack.rs)
    pub fn from_code(c: u32) -> Option<Etc> { [Etc::Rgb, Etc::Rgba, Etc::R, Etc::Rg].into_iter().find(|e| *e as u32 == c) }
    pub fn block_bytes(self) -> usize { match self { Etc::Rgb | Etc::R => 8, Etc::Rgba | Etc::Rg => 16 } }
}

type Px = [[u8; 4]; 16];

/// target for a BC texture whose used mip levels are `data`; None for formats that are not BC
pub fn target(pf: u32, data: &[u8]) -> Option<Etc> {
    match pf {
        0 | 7 => None,
        6 => Some(Etc::Rg),
        14 => Some(Etc::R),
        15 => Some(Etc::Rgb),
        // BC1: see-through pixels exist only in blocks with c0 <= c1, as index 3
        2 | 3 => {
            let holes = data.chunks_exact(8).any(|b| {
                let i = u32::from_le_bytes([b[4], b[5], b[6], b[7]]);
                u16::from_le_bytes([b[0], b[1]]) <= u16::from_le_bytes([b[2], b[3]]) && (i & (i >> 1) & 0x5555_5555) != 0
            });
            Some(if holes { Etc::Rgba } else { Etc::Rgb })
        }
        _ => {
            let solid = data.chunks_exact(16).all(|b| { let mut px = [[0u8; 4]; 16]; decode(pf, b, &mut px); px.iter().all(|p| p[3] == 255) });
            Some(if solid { Etc::Rgb } else { Etc::Rgba })
        }
    }
}

/// one mip level (or several behind each other): BC blocks in, ETC2/EAC blocks out
pub fn transcode(pf: u32, to: Etc, src: &[u8], out: &mut Vec<u8>) {
    let bb = crate::package::pf_sizes(pf).0;
    let mut px: Px = [[0; 4]; 16];
    out.reserve(src.len() / bb * to.block_bytes());
    for b in src.chunks_exact(bb) {
        decode(pf, b, &mut px);
        match to {
            Etc::Rgb => out.extend(colour(&px)),
            Etc::Rgba => { out.extend(eac(&px, 3, false)); out.extend(colour(&px)); }
            Etc::R => out.extend(eac(&px, 0, true)),
            Etc::Rg => { out.extend(eac(&px, 0, true)); out.extend(eac(&px, 1, true)); }
        }
    }
}

// ---------- BC blocks to pixels (row by row) ----------

fn decode(pf: u32, b: &[u8], px: &mut Px) {
    match pf {
        2 | 3 => bc1(b, px, false),
        6 => { bc4(b, px, 0); bc4(&b[8..], px, 1); }
        14 => bc4(b, px, 0),
        15 | 16 => {
            let mut o = [0u32; 16];
            if pf == 15 { texture2ddecoder::decode_bc6_block_unsigned(b, &mut o); } else { texture2ddecoder::decode_bc7_block(b, &mut o); }
            for (p, v) in px.iter_mut().zip(o) { let [b, g, r, a] = v.to_le_bytes(); *p = [r, g, b, a]; }
        }
        _ => { bc1(&b[8..], px, true); bc4(b, px, 3); }
    }
}

/// `four`: always four colours (the colour half of BC3)
fn bc1(b: &[u8], px: &mut Px, four: bool) {
    let (q0, q1) = (u16::from_le_bytes([b[0], b[1]]), u16::from_le_bytes([b[2], b[3]]));
    let rgb = |q: u16| {
        let (r, g, b) = ((q >> 11) as u32, (q >> 5 & 63) as u32, (q & 31) as u32);
        [r << 3 | r >> 2, g << 2 | g >> 4, b << 3 | b >> 2]
    };
    let (c0, c1) = (rgb(q0), rgb(q1));
    let mix = |a: u32, b: u32, d: u32| { let f = |i: usize| ((c0[i] * a + c1[i] * b + d / 2) / d) as u8; [f(0), f(1), f(2), 255] };
    let pal = if four || q0 > q1 { [mix(1, 0, 1), mix(0, 1, 1), mix(2, 1, 3), mix(1, 2, 3)] } else { [mix(1, 0, 1), mix(0, 1, 1), mix(1, 1, 2), [0; 4]] };
    let mut i = u32::from_le_bytes([b[4], b[5], b[6], b[7]]);
    for p in px.iter_mut() { *p = pal[(i & 3) as usize]; i >>= 2; }
}

fn bc4(b: &[u8], px: &mut Px, ch: usize) {
    let (a, c) = (b[0] as u32, b[1] as u32);
    let mut pal = [a as u8, c as u8, 0, 0, 0, 0, 0, 255];
    if a > c { for k in 1..7 { pal[k as usize + 1] = ((a * (7 - k) + c * k + 3) / 7) as u8; } }
    else { for k in 1..5 { pal[k as usize + 1] = ((a * (5 - k) + c * k + 2) / 5) as u8; } }
    let mut i = u64::from_le_bytes(b[..8].try_into().unwrap()) >> 16;
    for p in px.iter_mut() { p[ch] = pal[(i & 7) as usize]; i >>= 3; }
}

// ---------- pixels to ETC2/EAC blocks ----------

const TABLES: [[i32; 2]; 8] = [[2, 8], [5, 17], [9, 29], [13, 42], [18, 60], [24, 80], [33, 106], [47, 183]];

/// the pixels of both halves: side by side, and one above the other
const HALVES: [[[usize; 8]; 2]; 2] = [
    [[0, 1, 4, 5, 8, 9, 12, 13], [2, 3, 6, 7, 10, 11, 14, 15]],
    [[0, 1, 2, 3, 4, 5, 6, 7], [8, 9, 10, 11, 12, 13, 14, 15]],
];

/// best brightness table for a half block with base colour `base`: (error × 3, table)
fn fit(px: &Px, half: &[usize; 8], base: [i32; 3]) -> (i32, usize) {
    // a table moves all three channels together, so only the summed difference of a pixel counts
    let mut s = [0i32; 8];
    let mut rest = 0;
    for (s, &i) in s.iter_mut().zip(half) {
        let d = [px[i][0] as i32 - base[0], px[i][1] as i32 - base[1], px[i][2] as i32 - base[2]];
        let sum = d[0] + d[1] + d[2];
        rest += 3 * (d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) - sum * sum;
        *s = sum.abs();
    }
    let mut best = (i32::MAX, 0);
    for (t, m) in TABLES.iter().enumerate() {
        let e: i32 = s.iter().map(|&s| { let (a, b) = (s - 3 * m[0], s - 3 * m[1]); (a * a).min(b * b) }).sum();
        if e < best.0 { best = (e, t); }
    }
    (best.0 + rest, best.1)
}

fn colour(px: &Px) -> [u8; 8] {
    let mut best = (i32::MAX, 0u32, 0usize, [[0i32; 3]; 2], [0usize; 2]);
    for (flip, halves) in HALVES.iter().enumerate() {
        let sum = halves.map(|h| { let mut s = [0i32; 3]; for i in h { for c in 0..3 { s[c] += px[i][c] as i32; } } s });
        // 5 bits per channel when the halves are close to each other, else 4 bits
        let q5 = sum.map(|s| s.map(|v| (v * 31 + 1020) / 2040));
        let near = (0..3).all(|c| (-4..=3).contains(&(q5[1][c] - q5[0][c])));
        let (head, base) = if near {
            let h = (0..3).fold(0u32, |h, c| h | ((q5[0][c] as u32) << 3 | ((q5[1][c] - q5[0][c]) as u32 & 7)) << (24 - 8 * c));
            (h | 2, q5.map(|q| q.map(|v| v << 3 | v >> 2)))
        } else {
            let q4 = sum.map(|s| s.map(|v| (v * 15 + 1020) / 2040));
            let h = (0..3).fold(0u32, |h, c| h | ((q4[0][c] as u32) << 4 | q4[1][c] as u32) << (24 - 8 * c));
            (h, q4.map(|q| q.map(|v| v * 17)))
        };
        let (a, b) = (fit(px, &halves[0], base[0]), fit(px, &halves[1], base[1]));
        if a.0 + b.0 < best.0 { best = (a.0 + b.0, head | (a.1 as u32) << 5 | (b.1 as u32) << 2 | flip as u32, flip, base, [a.1, b.1]); }
    }
    let (_, head, flip, base, table) = best;
    let mut bits = 0u32;
    for h in 0..2 {
        let m = TABLES[table[h]];
        for &i in &HALVES[flip][h] {
            let s: i32 = (0..3).map(|c| px[i][c] as i32 - base[h][c]).sum();
            let n = (i % 4) * 4 + i / 4; // column by column
            if s < 0 { bits |= 1 << (n + 16); }
            if 2 * s.abs() > 3 * (m[0] + m[1]) { bits |= 1 << n; }
        }
    }
    let (h, b) = (head.to_be_bytes(), bits.to_be_bytes());
    [h[0], h[1], h[2], h[3], b[0], b[1], b[2], b[3]]
}

/// tables with even steps (wide and narrow); index order as in the format
const EAC: [(u8, [i32; 8]); 2] = [(15, [-3, -5, -7, -9, 2, 4, 6, 8]), (13, [-1, -2, -3, -10, 0, 1, 2, 9])];

/// one channel; `wide`: the 11 bit formats (R, RG), whose steps can be an eighth as small
fn eac(px: &Px, ch: usize, wide: bool) -> [u8; 8] {
    let v = px.map(|p| p[ch] as i32);
    let (lo, hi) = (*v.iter().min().unwrap(), *v.iter().max().unwrap());
    let mut best = (i32::MAX, 0u64);
    if lo == hi {
        // flat: the plain format keeps the value exactly with multiplier 0 or table 13's step of 0; the
        // 11 bit one adds half a step to the base, which table 13 at multiplier 0 hardly changes
        let idx = (0..16).fold(0u64, |b, _| b << 3 | 4);
        best.1 = (lo as u64) << 56 | (if wide { 0 } else { 1u64 }) << 52 | 13 << 48 | idx;
    } else {
        for (n, t) in &EAC {
            let (tmin, tmax) = (t[3], t[7]);
            let need = (hi - lo + tmax - tmin - 1) / (tmax - tmin);
            for mul in [need - 1, need] {
                if !(1..=15).contains(&mul) { continue; }
                let base = ((lo + hi - (tmin + tmax) * mul + 1) / 2).clamp(0, 255);
                let pal = t.map(|m| (base + m * mul).clamp(0, 255));
                let (mut err, mut idx) = (0, [0u64; 16]);
                for i in 0..16 {
                    let (mut e, mut k) = (i32::MAX, 0);
                    for (j, p) in pal.iter().enumerate() { let d = (v[i] - p) * (v[i] - p); if d < e { e = d; k = j; } }
                    err += e;
                    idx[(i % 4) * 4 + i / 4] = k as u64;
                }
                if err < best.0 { best = (err, (base as u64) << 56 | (mul as u64) << 52 | (*n as u64) << 48 | idx.iter().fold(0, |b, k| b << 3 | k)); }
            }
        }
    }
    best.1.to_be_bytes()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::package::{for_each_entry, E_TEX};

    fn eac11(b: &[u8]) -> [u8; 16] {
        let v = u64::from_be_bytes(b[..8].try_into().unwrap());
        let (base, mul, n) = ((v >> 56) as i32, (v >> 52 & 15) as i32, (v >> 48 & 15) as u8);
        let t = EAC.iter().find(|t| t.0 == n).unwrap().1;
        std::array::from_fn(|i| {
            let m = t[(v >> (45 - 3 * ((i % 4) * 4 + i / 4)) & 7) as usize];
            let x = (base * 8 + 4 + if mul == 0 { m } else { m * mul * 8 }).clamp(0, 2047);
            (x * 255 / 2047) as u8
        })
    }

    fn unpack(to: Etc, b: &[u8]) -> Px {
        let mut o = [0u32; 16];
        match to {
            Etc::Rgb => texture2ddecoder::decode_etc2_rgb_block(b, &mut o),
            Etc::Rgba => texture2ddecoder::decode_etc2_rgba8_block(b, &mut o),
            // the library reads these two in the wrong byte order: decoded here as the format says
            Etc::R => { let r = eac11(b); return std::array::from_fn(|i| [r[i], 0, 0, 255]); }
            Etc::Rg => { let (r, g) = (eac11(b), eac11(&b[8..])); return std::array::from_fn(|i| [r[i], g[i], 0, 255]); }
        }
        o.map(|v| { let [b, g, r, a] = v.to_le_bytes(); [r, g, b, a] })
    }

    #[test]
    fn flat_blocks_keep_their_value() {
        for v in 0..=255u8 {
            let px = [[v, v, v, v]; 16];
            let mut b = eac(&px, 3, false).to_vec();
            b.extend(colour(&px));
            for p in unpack(Etc::Rgba, &b) { assert_eq!(p[3], v); assert!((p[0] as i32 - v as i32).abs() <= 4, "{v} {p:?}"); }
            for p in unpack(Etc::R, &eac(&px, 0, true)) { assert!((p[0] as i32 - v as i32).abs() <= 1, "{v} {p:?}"); }
        }
    }

    #[test]
    fn own_bc_decoders_match_the_library() {
        let mut x = 1u64;
        for _ in 0..20000 {
            let mut b = [0u8; 16];
            for v in &mut b { x = x.wrapping_mul(6364136223846793005).wrapping_add(1442695040888963407); *v = (x >> 33) as u8; }
            let mut o = [0u32; 16];
            texture2ddecoder::decode_bc5_block(&b, &mut o);
            let mut px = [[0u8; 4]; 16];
            decode(6, &b, &mut px);
            for (p, o) in px.iter().zip(o) { let q = o.to_le_bytes(); assert!(p[0].abs_diff(q[2]) <= 1 && p[1].abs_diff(q[1]) <= 1); }
            texture2ddecoder::decode_bc1a_block(&b, &mut o);
            decode(2, &b, &mut px);
            for (p, o) in px.iter().zip(o) { let q = o.to_le_bytes(); assert!(p[0].abs_diff(q[2]) <= 1 && p[1].abs_diff(q[1]) <= 1 && p[2].abs_diff(q[0]) <= 1 && p[3] == q[3]); }
        }
    }

    /// quality on real textures: PART=<a tex_NN.r6p> cargo test --release -- --ignored --nocapture
    #[test]
    #[ignore]
    fn quality_on_a_part_file() {
        let bytes = std::fs::read(std::env::var("PART").unwrap()).unwrap();
        let mut sum: std::collections::BTreeMap<String, (f64, f64, f64)> = Default::default();
        for_each_entry(&bytes, |kind, _, d| {
            if kind != E_TEX { return; }
            let rd = |o: usize| u32::from_le_bytes(d[o..o + 4].try_into().unwrap());
            let (pf, w, h) = (rd(0), rd(4), rd(8));
            let src = &d[16..16 + crate::package::mip_bytes(w, h, pf)];
            let Some(to) = target(pf, src) else { return };
            let t = std::time::Instant::now();
            let mut out = vec![];
            transcode(pf, to, src, &mut out);
            let secs = t.elapsed().as_secs_f64();
            let ch: &[usize] = match to { Etc::Rgb => &[0, 1, 2], Etc::Rgba => &[0, 1, 2, 3], Etc::R => &[0], Etc::Rg => &[0, 1] };
            let mut err = 0f64;
            for (a, b) in src.chunks_exact(crate::package::pf_sizes(pf).0).zip(out.chunks_exact(to.block_bytes())) {
                let mut px = [[0u8; 4]; 16];
                decode(pf, a, &mut px);
                for (p, q) in px.iter().zip(unpack(to, b)) { for &c in ch { err += (p[c] as f64 - q[c] as f64).powi(2); } }
            }
            let e = sum.entry(format!("pf{pf} {to:?}")).or_default();
            e.0 += err / ch.len() as f64;
            e.1 += (w * h) as f64;
            e.2 += secs;
        }).unwrap();
        for (k, (err, n, s)) in sum { println!("{k}: {:.1} dB, {:.1} Mpx, {:.0} Mpx/s", 10.0 * (255.0f64 * 255.0 * n / err).log10(), n / 1e6, n / 1e6 / s); }
    }
}
