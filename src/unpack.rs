//! Work done in web workers (web/load-worker.js), several at once: one entry of a part file is
//! inflated, and on phones its texture cut down and converted. The page's main thread then only
//! hands the result to the graphics card.
use crate::package::{mip_bytes, pf_sizes, E_TEX};

/// bytes of one entry after raw deflate; `raw` is their number
pub fn inflate(stored: &[u8], raw: usize) -> Result<Vec<u8>, String> {
    if stored.len() >= raw { return Ok(stored.to_vec()); }
    let mut out = vec![0u8; raw];
    let n = miniz_oxide::inflate::decompress_slice_iter_to_slice(&mut out, std::iter::once(stored), false, true).map_err(|e| format!("inflate: {e:?}"))?;
    out.truncate(n);
    Ok(out)
}

/// Entry of a part file → what `Viewer::add_entry` takes. Textures (header pf, w, h, mips, then the
/// mip levels) lose their `skip` largest levels; with `etc` BC blocks become ETC2/EAC and the target
/// stands in the second byte of pf.
pub fn unpack(kind: u32, stored: &[u8], raw: usize, skip: u32, etc: bool) -> Result<Vec<u8>, String> {
    let d = inflate(stored, raw)?;
    if kind != E_TEX || d.len() < 16 || (skip == 0 && !etc) { return Ok(d); }
    let rd = |o: usize| u32::from_le_bytes(d[o..o + 4].try_into().unwrap());
    let (pf, w, h, mips) = (rd(0), rd(4), rd(8), rd(12));
    let skip = skip.min(mips.saturating_sub(1));
    let off = 16 + (0..skip).map(|l| mip_bytes(w >> l, h >> l, pf)).sum::<usize>();
    let data = d.get(off..).ok_or("texture cut short")?;
    let to = if etc && pf_sizes(pf).0 > 0 { crate::etc::target(pf, data) } else { None };
    let mut out = Vec::with_capacity(16 + data.len());
    for v in [pf | to.map_or(0, |t| t as u32) << 8, (w >> skip).max(1), (h >> skip).max(1), mips - skip] { out.extend(v.to_le_bytes()); }
    match to { Some(t) => crate::etc::transcode(pf, t, data, &mut out), None => out.extend_from_slice(data) }
    Ok(out)
}
