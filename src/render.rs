//! 3D view of a map with wgpu on a browser canvas (WebGPU), ported from the desktop R6 Map Viewer. The scene is drawn into an own
//! HDR picture (4× MSAA, reverse depth), then tone-mapped into the window in egui's pass.
use crate::package::*;

use glam::{Mat4, Vec3, Vec4};
use std::sync::Arc;
use wgpu::util::DeviceExt;

pub const MSAA: u32 = 4;
pub const HDR: wgpu::TextureFormat = wgpu::TextureFormat::Rgba16Float;
pub const DEPTH: wgpu::TextureFormat = wgpu::TextureFormat::Depth32Float;
pub const SHADOW_SIZE: u32 = 4096;
/// strength of the darkening toward the corners
const VIGNETTE: f32 = 0.35;
/// top-down height map that tells covered (indoor) from open places
pub const COVER_SIZE: u32 = 2048;

#[repr(C)]
#[derive(Clone, Copy, bytemuck::Pod, bytemuck::Zeroable)]
pub struct Globals {
    pub view_proj: [[f32; 4]; 4],
    pub inv_view_proj: [[f32; 4]; 4],
    pub shadow_mat: [[f32; 4]; 4],
    pub cover_mat: [[f32; 4]; 4],
    pub eye: [f32; 4],
    pub sun_dir: [f32; 4],
    pub sun_col: [f32; 4],
    pub sky_top: [f32; 4],
    pub sky_hor: [f32; 4],
    pub ground: [f32; 4],
    pub opts: [f32; 4],
    pub indoor: [f32; 4],
    pub screen: [f32; 4],
}

#[repr(C)]
#[derive(Clone, Copy, bytemuck::Pod, bytemuck::Zeroable)]
struct MatU { base: [f32; 4], flags: [u32; 4], c0: [f32; 4], c1: [f32; 4], c2: [f32; 4], tile: [f32; 4], blend: [f32; 4] }

#[repr(C)]
#[derive(Clone, Copy, bytemuck::Pod, bytemuck::Zeroable)]
struct Inst { r0: [f32; 4], r1: [f32; 4], r2: [f32; 4], tint: [f32; 4] }

/// 1 + a colour with 8 bits per channel (at most 2^24, exact in an f32); scene.wgsl tint2 undoes it
fn pack_tint(c: [f32; 3]) -> f32 {
    let q = |v: f32| (v.clamp(0.0, 1.0) * 255.0).round();
    1.0 + q(c[0]) + q(c[1]) * 256.0 + q(c[2]) * 65536.0
}

impl Inst {
    /// the same placement for positions stored as (p - off) / scale
    fn boxed(&self, off: Vec3, scale: f32) -> Inst {
        let f = |r: [f32; 4]| [r[0] * scale, r[1] * scale, r[2] * scale, r[0] * off.x + r[1] * off.y + r[2] * off.z + r[3]];
        Inst { r0: f(self.r0), r1: f(self.r1), r2: f(self.r2), tint: self.tint }
    }
}

/// positions and triangles of one surface, kept for picking: 16 bits per axis inside its box
struct CpuSurf { lo: Vec3, hi: Vec3, scale: f32, pos: Vec<[u16; 3]>, idx: Vec<u16> }

impl CpuSurf {
    fn at(&self, i: u16) -> Vec3 { let p = self.pos[i as usize]; self.lo + Vec3::new(p[0] as f32, p[1] as f32, p[2] as f32) * (self.scale / 65535.0) }
}

#[derive(Clone, Copy, PartialEq, Eq, PartialOrd, Ord, Debug)]
pub enum Kind { Opaque = 0, Cutout = 1, Blend = 2, Helper = 3 }

pub struct DrawItem {
    arena: u32,
    first_index: u32,
    index_count: u32,
    base_vertex: i32,
    inst_first: u32,
    inst_count: u32,
    mat: u32,
    pub kind: Kind,
    min: Vec3,
    max: Vec3,
    mesh: u32,
    surf: u32,
    cover: bool,
}

/// what a click hit: the object and its parts (Objekt-Info)
#[derive(Clone, Debug)]
pub struct Hit { pub dist: f32, pub point: Vec3, pub mesh: u32, pub surf: u32, pub mat: u32, pub inst: u32 }

/// Textures and buffers of one map. In the browser a dropped handle keeps its graphics memory until
/// the garbage collector runs, which is too late on a phone that opens a second map: freed at once here.
#[derive(Default)]
struct GpuMem { textures: Vec<wgpu::Texture>, buffers: Vec<wgpu::Buffer> }

impl Drop for GpuMem {
    fn drop(&mut self) {
        for t in &self.textures { t.destroy(); }
        for b in &self.buffers { b.destroy(); }
    }
}

pub struct GpuScene {
    _mem: GpuMem,
    arenas: Vec<(wgpu::Buffer, wgpu::Buffer)>,
    inst: wgpu::Buffer,
    mats: Vec<wgpu::BindGroup>,
    pub items: Vec<DrawItem>,
    pub bounds: (Vec3, Vec3),
    /// camera next to the main building (densest cluster of placed objects), above the roof
    pub home: Option<(Vec3, f32, f32)>,
    pub gpu_bytes: u64,
    /// positions and triangles of every surface, kept for picking
    cpu: Vec<Vec<CpuSurf>>,
    cpu_inst: Vec<Inst>,
    pub info: Scene,
    /// opaque and cut-out surfaces recorded once as render bundles (made at the first frame)
    chunks: Option<Vec<Chunk>>,
    /// lookup for walking (made the first time someone walks; see Collider)
    coll: std::cell::OnceCell<Collider>,
}

/// One placed surface for walking: its world box and the inverse of its placement.
struct CollEnt { item: u32, min: Vec3, max: Vec3, mi: Mat4, wall: bool }

/// The surfaces walking can bump into, sorted into 4 m columns of the map, so a short ray only looks
/// at the few placed surfaces near it instead of all ~20 000 (as `pick` does). Opaque surfaces are
/// floors and walls; cut-out ones (fences, grates, foliage) are only floors, so leaves at head height
/// do not stop the walker. Glass and helpers are left out.
pub struct Collider { min: glam::Vec2, nx: usize, ny: usize, cells: Vec<Vec<u32>>, ents: Vec<CollEnt> }

const COLL_CELL: f32 = 4.0;

/// what a walking ray hit: distance along the ray and the surface normal (facing the ray)
#[derive(Clone, Copy, Debug)]
pub struct RayHit { pub dist: f32, pub normal: Vec3 }

/// The opaque and cut-out surfaces of one 32 m cell and one size class, recorded once as a render
/// bundle: a frame then hands the browser a few hundred bundles instead of ~20 000 draw calls (each
/// call crosses from wasm to JavaScript; that was most of the frame time).
struct Chunk { bundle: wgpu::RenderBundle, min: Vec3, max: Vec3, radius: f32, draws: u32, tris: u64 }

const CHUNK_CELL: f32 = 32.0;

/// size classes of a chunk, by item radius: the detail slider can then leave out whole bundles of
/// small things far away
fn size_class(r: f32) -> u8 { if r < 0.25 { 0 } else if r < 1.0 { 1 } else if r < 4.0 { 2 } else if r < 16.0 { 3 } else { 4 } }

fn build_chunks(device: &wgpu::Device, colour: wgpu::TextureFormat, sc: &GpuScene, globals_bg: &wgpu::BindGroup, p_opaque: &wgpu::RenderPipeline, p_cutout: &wgpu::RenderPipeline) -> Vec<Chunk> {
    let mut groups: std::collections::BTreeMap<(i32, i32, u8), Vec<usize>> = Default::default();
    for (i, it) in sc.items.iter().enumerate() {
        if it.kind != Kind::Opaque && it.kind != Kind::Cutout { continue; }
        let c = (it.min + it.max) * 0.5;
        let r = (it.max - it.min).length() * 0.5;
        groups.entry(((c.x / CHUNK_CELL).floor() as i32, (c.y / CHUNK_CELL).floor() as i32, size_class(r))).or_default().push(i);
    }
    let desc = wgpu::RenderBundleEncoderDescriptor {
        label: Some("chunk"), color_formats: &[Some(colour)],
        depth_stencil: Some(wgpu::RenderBundleDepthStencil { format: DEPTH, depth_read_only: false, stencil_read_only: true }),
        sample_count: MSAA, multiview: None,
    };
    groups.into_values().map(|list| {
        let mut enc = device.create_render_bundle_encoder(&desc);
        enc.set_bind_group(0, globals_bg, &[]);
        enc.set_vertex_buffer(1, sc.inst.slice(..));
        let (mut min, mut max, mut radius, mut tris) = (Vec3::splat(f32::MAX), Vec3::splat(f32::MIN), 0f32, 0u64);
        let (mut cur_arena, mut cur_mat, mut cur_kind) = (u32::MAX, u32::MAX, None);
        // the items are sorted by kind, material and arena: few state changes inside a bundle
        for &i in &list {
            let it = &sc.items[i];
            min = min.min(it.min);
            max = max.max(it.max);
            radius = radius.max((it.max - it.min).length() * 0.5);
            if cur_kind != Some(it.kind) { enc.set_pipeline(if it.kind == Kind::Cutout { p_cutout } else { p_opaque }); cur_kind = Some(it.kind); }
            if it.arena != cur_arena {
                cur_arena = it.arena;
                let (vb, ib) = &sc.arenas[it.arena as usize];
                enc.set_vertex_buffer(0, vb.slice(..));
                enc.set_index_buffer(ib.slice(..), wgpu::IndexFormat::Uint16);
            }
            if it.mat != cur_mat { enc.set_bind_group(1, &sc.mats[it.mat as usize], &[]); cur_mat = it.mat; }
            enc.draw_indexed(it.first_index..it.first_index + it.index_count, it.base_vertex, it.inst_first..it.inst_first + it.inst_count);
            tris += it.index_count as u64 / 3 * it.inst_count as u64;
        }
        Chunk { bundle: enc.finish(&wgpu::RenderBundleDescriptor { label: Some("chunk") }), min, max, radius, draws: list.len() as u32, tris }
    }).collect()
}

/// start camera close to the main building: the 40 m window holding the most placed objects is
/// taken as the building; the camera stands south of it, a little above the roof, looking at it
fn building_pose(pts: &[Vec3]) -> Option<(Vec3, f32, f32)> {
    if pts.len() < 50 { return None; }
    const CELL: f32 = 8.0;
    let mut grid: std::collections::HashMap<(i32, i32), u32> = Default::default();
    for p in pts { *grid.entry(((p.x / CELL).floor() as i32, (p.y / CELL).floor() as i32)).or_default() += 1; }
    let mut best = (0u32, (0, 0));
    for &(cx, cy) in grid.keys() {
        let mut n = 0;
        for dx in -2..=2 { for dy in -2..=2 { n += grid.get(&(cx + dx, cy + dy)).copied().unwrap_or(0); } }
        if n > best.0 { best = (n, (cx, cy)); }
    }
    let c0 = Vec3::new((best.1 .0 as f32 + 0.5) * CELL, (best.1 .1 as f32 + 0.5) * CELL, 0.0);
    let pct = |v: &mut Vec<f32>, q: f32| { v.sort_by(|a, b| a.partial_cmp(b).unwrap()); v[((v.len() - 1) as f32 * q) as usize] };
    let near: Vec<&Vec3> = pts.iter().filter(|p| (p.truncate() - c0.truncate()).length() < 30.0).collect();
    if near.len() < 10 { return None; }
    let cx = pct(&mut near.iter().map(|p| p.x).collect(), 0.5);
    let cy = pct(&mut near.iter().map(|p| p.y).collect(), 0.5);
    let ground = pct(&mut near.iter().map(|p| p.z).collect(), 0.15);
    let top = pct(&mut near.iter().map(|p| p.z).collect(), 0.95).max(ground + 3.0);
    let c = glam::Vec2::new(cx, cy);
    let mut dist: Vec<f32> = pts.iter().map(|p| (p.truncate() - c).length()).filter(|d| *d < 45.0).collect();
    let r = pct(&mut dist, 0.85);
    let pos = Vec3::new(cx, cy - (r + 12.0).clamp(18.0, 55.0), top + ((top - ground) * 0.3 + 4.0).clamp(4.0, 15.0));
    let target = Vec3::new(cx, cy, ground + (top - ground) * 0.4);
    let d = target - pos;
    Some((pos, d.y.atan2(d.x), (d.z / d.truncate().length().max(1e-3)).atan()))
}

impl GpuScene {
    /// Eye point on open ground near `p`, the top of the middle of a spawn area `depth` high: not on a
    /// car or a tree, not in a wall, with a few metres of free view in direction `yaw`
    pub fn stand_near(&self, p: Vec3, depth: f32, yaw: f32) -> Option<Vec3> {
        let turn = |k: i32| { let a = yaw + k as f32 * std::f32::consts::FRAC_PI_4; Vec3::new(a.cos(), a.sin(), 0.0) };
        // per spot, the nearest first: eye points above every surface with room to stand on, from the top
        let mut spots: Vec<Vec<Vec3>> = Vec::new();
        for r in [0.0f32, 1.5, 3.0, 4.5, 6.0, 8.0] {
            for k in 0..if r == 0.0 { 1 } else { 8 } {
                let q = p + turn(k) * r;
                let (mut from, mut eyes) = (q, Vec::new());
                while let Some(h) = self.ray(from, -Vec3::Z, from.z - (p.z - depth), false) {
                    if h.dist > 1.9 || eyes.is_empty() { eyes.push(from - Vec3::Z * (h.dist - 1.7)); }
                    from.z -= h.dist + 0.05;
                }
                if !eyes.is_empty() { spots.push(eyes); }
            }
        }
        // the ground is the highest level that many spots share: treetops differ, layers under it are lower
        let at = |z: f32| spots.iter().filter_map(move |s| s.iter().find(|e| (e.z - z).abs() < 0.7).copied());
        let mut levels: Vec<f32> = spots.iter().flatten().map(|e| e.z).collect();
        levels.sort_by(|a, b| b.total_cmp(a));
        let level = levels.iter().copied().find(|z| at(*z).count() * 5 >= spots.len() * 3)
            .or_else(|| levels.iter().rev().copied().max_by_key(|z| at(*z).count()))?;
        // the search met the upper edge of that level first; its middle lies up to 0.7 m lower
        let level = levels.iter().copied().filter(|z| (z - level).abs() < 0.7).max_by_key(|z| at(*z).count())?;
        let eyes: Vec<Vec3> = at(level).collect();
        let free = |e: Vec3, k: i32, d: f32| self.ray(e, turn(k), d, false).is_none();
        let good = eyes.iter().find(|e| free(**e, 0, 4.0) && (1..8).all(|k| free(**e, k, 0.6)));
        good.or(eyes.first()).copied()
    }

    /// A standing point in front of the playable building, facing it. The building is where the most
    /// small objects (walls, props, furniture) stand; from its core the search walks toward `hint`
    /// (the package's spawn, which lies far out and high up) until the objects thin out, then puts the
    /// eye 1.7 m above the ground there. None when the scene has no small objects.
    pub fn find_spawn(&self, hint: Vec3) -> Option<(Vec3, f32)> {
        const CELL: f32 = 4.0;
        let (mn, mx) = self.bounds;
        let (nx, ny) = (((mx.x - mn.x) / CELL).ceil().max(1.0) as usize, ((mx.y - mn.y) / CELL).ceil().max(1.0) as usize);
        let mut grid = vec![0f32; nx * ny];
        for it in &self.items {
            if it.kind == Kind::Helper || it.kind == Kind::Blend { continue; }
            let Some((lo, hi)) = self.cpu.get(it.mesh as usize).and_then(|m| m.get(it.surf as usize)).map(|s| (s.lo, s.hi)) else { continue };
            if lo.x > hi.x { continue; }
            for k in it.inst_first..it.inst_first + it.inst_count {
                let x = &self.cpu_inst[k as usize];
                let tp = |v: Vec3| Vec3::new(x.r0[0] * v.x + x.r0[1] * v.y + x.r0[2] * v.z + x.r0[3], x.r1[0] * v.x + x.r1[1] * v.y + x.r1[2] * v.z + x.r1[3], x.r2[0] * v.x + x.r2[1] * v.y + x.r2[2] * v.z + x.r2[3]);
                let (a, b) = (tp(lo), tp(hi));
                let size = (a - b).abs();
                // terrain, sky and big shells would only blur the picture
                if size.x > 30.0 || size.y > 30.0 || size.x.max(size.y).max(size.z) < 0.05 { continue; }
                let c = (a + b) * 0.5;
                let (i, j) = (((c.x - mn.x) / CELL) as isize, ((c.y - mn.y) / CELL) as isize);
                if i < 0 || j < 0 || i as usize >= nx || j as usize >= ny { continue; }
                grid[j as usize * nx + i as usize] += 1.0;
            }
        }
        // density around a point: sum over a square of (2r+1)² cells
        let dens = |p: glam::Vec2, r: isize| -> f32 {
            let (ci, cj) = (((p.x - mn.x) / CELL) as isize, ((p.y - mn.y) / CELL) as isize);
            let mut s = 0.0;
            for j in cj - r..=cj + r { for i in ci - r..=ci + r {
                if i >= 0 && j >= 0 && (i as usize) < nx && (j as usize) < ny { s += grid[j as usize * nx + i as usize]; }
            } }
            s
        };
        let cell_mid = |i: usize, j: usize| glam::Vec2::new(mn.x + (i as f32 + 0.5) * CELL, mn.y + (j as f32 + 0.5) * CELL);
        let mut core = None;
        let mut best = 0.0;
        for j in 0..ny { for i in 0..nx {
            let d = dens(cell_mid(i, j), 3);
            if d > best { best = d; core = Some(cell_mid(i, j)); }
        } }
        let core = core?;
        let peak = dens(core, 1);
        // walk out toward the hint until two steps in a row are nearly empty
        let mut dir = hint.truncate() - core;
        if dir.length() < 1.0 { dir = glam::Vec2::new(0.0, -1.0); }
        let dir = dir.normalize();
        let mut p = core;
        let mut quiet = 0;
        for _ in 0..60 {
            p += dir * 2.0;
            if dens(p, 1) < peak * 0.12 { quiet += 1; if quiet >= 2 { break; } } else { quiet = 0; }
        }
        // candidates past that edge, a little to the sides too: the pick stands on open ground
        // (not on a car or a roof) and sees the building, not a fence one metre ahead
        let top = mx.z + 20.0;
        let down = Vec3::new(0.0, 0.0, -1.0);
        let side = glam::Vec2::new(-dir.y, dir.x);
        let mut cands: Vec<(glam::Vec2, f32, f32)> = Vec::new(); // point, ground, cost
        for (n, d) in [2.0f32, 5.0, 8.0, 11.0, 14.0, 18.0, 22.0].into_iter().enumerate() {
            for l in [0.0f32, -5.0, 5.0, -10.0, 10.0] {
                let q = p + dir * d + side * l;
                let Some(h) = self.pick(Vec3::new(q.x, q.y, top), down, false) else { continue };
                // something under the first hit within 2.5 m: standing on an object
                let under = self.pick(h.point - Vec3::Z * 0.05, down, false).map_or(false, |u| u.dist < 2.5);
                if under { continue; }
                cands.push((q, h.point.z, n as f32 + l.abs() * 0.15));
            }
        }
        if cands.is_empty() {
            let look = core - p;
            let g = self.pick(Vec3::new(p.x, p.y, top), down, false).map_or(mn.z + 15.0, |h| h.point.z);
            return Some((Vec3::new(p.x, p.y, g + 1.7), look.y.atan2(look.x)));
        }
        // the ground level of the area: low quarter of the candidates (roofs and decks sit higher)
        let mut zs: Vec<f32> = cands.iter().map(|c| c.1).collect();
        zs.sort_by(|a, b| a.total_cmp(b));
        let ground = zs[zs.len() / 4];
        let mut best: Option<(f32, Vec3, f32)> = None;
        for (q, z, cost) in cands {
            if z > ground + 1.0 { continue; }
            let eye = Vec3::new(q.x, q.y, z + 1.7);
            let to = core - q;
            let view = self.pick(eye, Vec3::new(to.x, to.y, 0.0).normalize_or_zero(), false).map_or(to.length(), |h| h.dist);
            let score = cost + if view < 6.0 { 20.0 } else { 0.0 };
            if best.as_ref().map_or(true, |b| score < b.0) { best = Some((score, eye, to.y.atan2(to.x))); }
        }
        best.map(|(_, e, y)| (e, y))
    }

    fn inst_mat(&self, k: u32) -> Mat4 {
        let x = &self.cpu_inst[k as usize];
        Mat4::from_cols(Vec4::new(x.r0[0], x.r1[0], x.r2[0], 0.0), Vec4::new(x.r0[1], x.r1[1], x.r2[1], 0.0), Vec4::new(x.r0[2], x.r1[2], x.r2[2], 0.0), Vec4::new(x.r0[3], x.r1[3], x.r2[3], 1.0))
    }

    /// the walking lookup, made on first use (a few hundred ms on a big map)
    pub fn collider(&self) -> &Collider {
        self.coll.get_or_init(|| {
            let (mn, mx) = self.bounds;
            let min = mn.truncate();
            let nx = ((mx.x - mn.x) / COLL_CELL).ceil().max(1.0) as usize;
            let ny = ((mx.y - mn.y) / COLL_CELL).ceil().max(1.0) as usize;
            let mut cells = vec![Vec::new(); nx * ny];
            let mut ents = Vec::new();
            for (ii, it) in self.items.iter().enumerate() {
                let wall = match it.kind { Kind::Opaque => true, Kind::Cutout => false, _ => continue };
                let Some(su) = self.cpu.get(it.mesh as usize).and_then(|m| m.get(it.surf as usize)) else { continue };
                if su.lo.x > su.hi.x || su.idx.len() < 3 { continue; }
                for k in it.inst_first..it.inst_first + it.inst_count {
                    let m = self.inst_mat(k);
                    let (mut a, mut b) = (Vec3::splat(f32::MAX), Vec3::splat(f32::MIN));
                    for c in 0..8 {
                        let p = Vec3::new(if c & 1 == 0 { su.lo.x } else { su.hi.x }, if c & 2 == 0 { su.lo.y } else { su.hi.y }, if c & 4 == 0 { su.lo.z } else { su.hi.z });
                        let w = m.transform_point3(p);
                        a = a.min(w);
                        b = b.max(w);
                    }
                    if !a.is_finite() || !b.is_finite() { continue; }
                    let e = ents.len() as u32;
                    ents.push(CollEnt { item: ii as u32, min: a, max: b, mi: m.inverse(), wall });
                    let i0 = (((a.x - min.x) / COLL_CELL).floor().max(0.0) as usize).min(nx - 1);
                    let i1 = (((b.x - min.x) / COLL_CELL).floor().max(0.0) as usize).min(nx - 1);
                    let j0 = (((a.y - min.y) / COLL_CELL).floor().max(0.0) as usize).min(ny - 1);
                    let j1 = (((b.y - min.y) / COLL_CELL).floor().max(0.0) as usize).min(ny - 1);
                    for j in j0..=j1 { for i in i0..=i1 { cells[j * nx + i].push(e); } }
                }
            }
            Collider { min, nx, ny, cells, ents }
        })
    }

    /// Nearest surface along a short ray (`d` of length 1, at most `max_dist`), for walking.
    /// `walls`: only surfaces that block sideways (opaque); else also cut-out floors.
    pub fn ray(&self, o: Vec3, d: Vec3, max_dist: f32, walls: bool) -> Option<RayHit> {
        let c = self.collider();
        let e = o + d * max_dist;
        let (lo, hi) = (o.min(e), o.max(e));
        // outside the map's columns: nothing to hit
        if hi.x < c.min.x || lo.x > c.min.x + c.nx as f32 * COLL_CELL || hi.y < c.min.y || lo.y > c.min.y + c.ny as f32 * COLL_CELL { return None; }
        let clampi = |v: f32, m: f32, n: usize| (((v - m) / COLL_CELL).floor().max(0.0) as usize).min(n - 1);
        let (i0, i1, j0, j1) = (clampi(lo.x, c.min.x, c.nx), clampi(hi.x, c.min.x, c.nx), clampi(lo.y, c.min.y, c.ny), clampi(hi.y, c.min.y, c.ny));
        let inv = Vec3::new(1.0 / d.x, 1.0 / d.y, 1.0 / d.z);
        let mut best: Option<RayHit> = None;
        let mut seen: Vec<u32> = Vec::new();
        for j in j0..=j1 { for i in i0..=i1 { for &ei in &c.cells[j * c.nx + i] {
            if (i1 > i0 || j1 > j0) && seen.contains(&ei) { continue; }
            if i1 > i0 || j1 > j0 { seen.push(ei); }
            let en = &c.ents[ei as usize];
            if walls && !en.wall { continue; }
            // ray against the surface's world box (slightly widened: flat boxes)
            let t1 = (en.min - Vec3::splat(0.01) - o) * inv;
            let t2 = (en.max + Vec3::splat(0.01) - o) * inv;
            let tmin = t1.min(t2).max_element();
            let tmax = t1.max(t2).min_element();
            let lim = best.map_or(max_dist, |b| b.dist);
            if tmax < tmin.max(0.0) || tmin > lim { continue; }
            let it = &self.items[en.item as usize];
            let Some(su) = self.cpu.get(it.mesh as usize).and_then(|m| m.get(it.surf as usize)) else { continue };
            // in the surface's own space; the placement is affine, so the ray parameter stays the
            // world distance
            let lo = en.mi.transform_point3(o);
            let ld = en.mi.transform_vector3(d);
            for t in su.idx.chunks_exact(3) {
                let (a, b, cc) = (su.at(t[0]), su.at(t[1]), su.at(t[2]));
                let (e1, e2) = (b - a, cc - a);
                let p = ld.cross(e2);
                let det = e1.dot(p);
                if det.abs() < 1e-12 { continue; }
                let id = 1.0 / det;
                let s = lo - a;
                let u = s.dot(p) * id;
                if !(0.0..=1.0).contains(&u) { continue; }
                let q = s.cross(e1);
                let v = ld.dot(q) * id;
                if v < 0.0 || u + v > 1.0 { continue; }
                let tt = e2.dot(q) * id;
                if tt <= 0.0 || tt > best.map_or(max_dist, |b| b.dist) { continue; }
                // normal to world space (inverse transpose), turned to face the ray
                let n = en.mi.transpose().transform_vector3(e1.cross(e2)).normalize_or_zero();
                let n = if n.dot(d) > 0.0 { -n } else { n };
                best = Some(RayHit { dist: tt, normal: n });
            }
        } } }
        best
    }

    /// nearest surface along a ray (all visible kinds; helpers only when shown)
    pub fn pick(&self, o: Vec3, d: Vec3, helpers: bool) -> Option<Hit> {
        let mut best: Option<Hit> = None;
        let inv = Vec3::new(1.0 / d.x, 1.0 / d.y, 1.0 / d.z);
        for it in &self.items {
            if it.kind == Kind::Helper && !helpers { continue; }
            // ray against the item box
            let t1 = (it.min - o) * inv;
            let t2 = (it.max - o) * inv;
            let tmin = t1.min(t2).max_element();
            let tmax = t1.max(t2).min_element();
            if tmax < tmin.max(0.0) || best.as_ref().map_or(false, |b| tmin > b.dist) { continue; }
            let Some(su) = self.cpu.get(it.mesh as usize).and_then(|m| m.get(it.surf as usize)) else { continue };
            for k in it.inst_first..it.inst_first + it.inst_count {
                let x = &self.cpu_inst[k as usize];
                let m = Mat4::from_cols(Vec4::new(x.r0[0], x.r1[0], x.r2[0], 0.0), Vec4::new(x.r0[1], x.r1[1], x.r2[1], 0.0), Vec4::new(x.r0[2], x.r1[2], x.r2[2], 0.0), Vec4::new(x.r0[3], x.r1[3], x.r2[3], 1.0));
                let mi = m.inverse();
                let lo = mi.transform_point3(o);
                let ld = mi.transform_vector3(d);
                for t in su.idx.chunks_exact(3) {
                    let (a, b, c) = (su.at(t[0]), su.at(t[1]), su.at(t[2]));
                    let (e1, e2) = (b - a, c - a);
                    let p = ld.cross(e2);
                    let det = e1.dot(p);
                    if det.abs() < 1e-12 { continue; }
                    let id = 1.0 / det;
                    let s = lo - a;
                    let u = s.dot(p) * id;
                    if !(0.0..=1.0).contains(&u) { continue; }
                    let q = s.cross(e1);
                    let v = ld.dot(q) * id;
                    if v < 0.0 || u + v > 1.0 { continue; }
                    let tt = e2.dot(q) * id;
                    if tt <= 0.0 { continue; }
                    let wp = m.transform_point3(lo + ld * tt);
                    let dist = (wp - o).length();
                    if best.as_ref().map_or(true, |b| dist < b.dist) { best = Some(Hit { dist, point: wp, mesh: it.mesh, surf: it.surf, mat: it.mat, inst: k }); }
                }
            }
        }
        best
    }
}

/// what the view needs each frame (made by the UI)
#[derive(Clone)]
pub struct Frame {
    pub size: [u32; 2],
    pub view: Mat4,
    pub proj: Mat4,
    pub eye: Vec3,
    pub sun_dir: Vec3,
    pub shadows: bool,
    pub sun_strength: f32,
    pub ambient: f32,
    pub exposure: f32,
    pub cam_light: f32,
    pub fog: f32,
    pub view_mode: u32,
    pub normal_strength: f32,
    pub show_helpers: bool,
    pub show_glass: bool,
    pub indoor: f32,
    pub detail_cull: f32,
    pub time: f32,
}

#[derive(Default, Clone, Copy)]
pub struct Stats { pub drawn: u32, pub items: u32, pub tris: u64 }

pub struct Layouts {
    pub globals: wgpu::BindGroupLayout,
    pub mat: wgpu::BindGroupLayout,
    pub sampler: wgpu::Sampler,
    pub dummy_white: wgpu::TextureView,
    pub dummy_normal: wgpu::TextureView,
    pub dummy_black: wgpu::TextureView,
}

/// `hdr`: the resolved HDR picture and its bind group; phones draw straight into the page's picture
struct Targets { size: [u32; 2], _mem: GpuMem, msaa: wgpu::TextureView, depth: wgpu::TextureView, hdr: Option<(wgpu::TextureView, wgpu::BindGroup)> }

pub struct Viewer3D {
    pub layouts: Arc<Layouts>,
    globals_buf: wgpu::Buffer,
    globals_bg: wgpu::BindGroup,
    shadow_globals_buf: wgpu::Buffer,
    shadow_globals_bg: wgpu::BindGroup,
    shadow_view: wgpu::TextureView,
    cover_view: wgpu::TextureView,
    cover_globals_buf: wgpu::Buffer,
    cover_globals_bg: wgpu::BindGroup,
    pub cover_done: bool,
    p_opaque: wgpu::RenderPipeline,
    p_cutout: wgpu::RenderPipeline,
    p_blend: wgpu::RenderPipeline,
    p_helper: wgpu::RenderPipeline,
    p_sky: wgpu::RenderPipeline,
    p_shadow: wgpu::RenderPipeline,
    p_shadow_cut: wgpu::RenderPipeline,
    p_post: wgpu::RenderPipeline,
    post_layout: wgpu::BindGroupLayout,
    post_buf: wgpu::Buffer,
    post_sampler: wgpu::Sampler,
    targets: Option<Targets>,
    pub scene: Option<GpuScene>,
    pub shadow_key: Option<[i32; 3]>,
    shadow_size: u32,
    /// what the scene is drawn into: HDR, on phones the format of the page's picture
    colour: wgpu::TextureFormat,
    lite: bool,
    pub stats: Stats,
    encode_srgb: bool,
}

fn tex_entry(b: u32) -> wgpu::BindGroupLayoutEntry {
    wgpu::BindGroupLayoutEntry {
        binding: b,
        visibility: wgpu::ShaderStages::FRAGMENT,
        ty: wgpu::BindingType::Texture { sample_type: wgpu::TextureSampleType::Float { filterable: true }, view_dimension: wgpu::TextureViewDimension::D2, multisampled: false },
        count: None,
    }
}

fn uniform_entry(b: u32, vis: wgpu::ShaderStages) -> wgpu::BindGroupLayoutEntry {
    wgpu::BindGroupLayoutEntry { binding: b, visibility: vis, ty: wgpu::BindingType::Buffer { ty: wgpu::BufferBindingType::Uniform, has_dynamic_offset: false, min_binding_size: None }, count: None }
}

fn one_pixel(device: &wgpu::Device, queue: &wgpu::Queue, rgba: [u8; 4], srgb: bool) -> wgpu::TextureView {
    let t = device.create_texture(&wgpu::TextureDescriptor {
        label: Some("pixel"), size: wgpu::Extent3d { width: 1, height: 1, depth_or_array_layers: 1 }, mip_level_count: 1, sample_count: 1,
        dimension: wgpu::TextureDimension::D2, format: if srgb { wgpu::TextureFormat::Rgba8UnormSrgb } else { wgpu::TextureFormat::Rgba8Unorm },
        usage: wgpu::TextureUsages::TEXTURE_BINDING | wgpu::TextureUsages::COPY_DST, view_formats: &[],
    });
    queue.write_texture(
        wgpu::TexelCopyTextureInfo { texture: &t, mip_level: 0, origin: wgpu::Origin3d::ZERO, aspect: wgpu::TextureAspect::All },
        &rgba, wgpu::TexelCopyBufferLayout { offset: 0, bytes_per_row: Some(4), rows_per_image: Some(1) },
        wgpu::Extent3d { width: 1, height: 1, depth_or_array_layers: 1 },
    );
    t.create_view(&Default::default())
}

/// scene.wgsl without the lines of the other kind of device
fn scene_source(lite: bool) -> String {
    let mut s = include_str!("tone.wgsl").to_string();
    let mut on = true;
    for l in include_str!("scene.wgsl").lines() {
        match l.trim() {
            "//#lite" => on = lite,
            "//#full" => on = !lite,
            "//#end" => on = true,
            _ => if on { s.push_str(l); s.push('\n'); }
        }
    }
    s
}

/// bytes per vertex on phones (pack_vertex)
const LITE_VERTEX_BYTES: usize = 16;

fn vertex_layouts(lite: bool) -> [wgpu::VertexBufferLayout<'static>; 2] {
    const L: [wgpu::VertexAttribute; 3] = wgpu::vertex_attr_array![0 => Unorm16x4, 1 => Snorm8x4, 3 => Float16x2];
    const V: [wgpu::VertexAttribute; 5] = wgpu::vertex_attr_array![0 => Float32x3, 1 => Snorm8x4, 2 => Snorm8x4, 3 => Float16x2, 4 => Unorm8x4];
    const I: [wgpu::VertexAttribute; 4] = wgpu::vertex_attr_array![5 => Float32x4, 6 => Float32x4, 7 => Float32x4, 8 => Float32x4];
    [
        wgpu::VertexBufferLayout {
            array_stride: if lite { LITE_VERTEX_BYTES } else { crate::package::VERTEX_BYTES } as u64,
            step_mode: wgpu::VertexStepMode::Vertex, attributes: if lite { &L } else { &V },
        },
        wgpu::VertexBufferLayout { array_stride: 64, step_mode: wgpu::VertexStepMode::Instance, attributes: &I },
    ]
}

impl Viewer3D {
    /// `lite`: phones and tablets (no HDR picture, smaller shadow maps with 16 bits, small vertices,
    /// fewer shadow samples, cheaper texture filter)
    pub fn new(device: &wgpu::Device, queue: &wgpu::Queue, target: wgpu::TextureFormat, lite: bool) -> Viewer3D {
        let (shadow_size, cover_size) = if lite { (SHADOW_SIZE / 2, COVER_SIZE / 2) } else { (SHADOW_SIZE, COVER_SIZE) };
        let shadow_fmt = if lite { wgpu::TextureFormat::Depth16Unorm } else { DEPTH };
        let colour = if lite { target } else { HDR };
        let shader = device.create_shader_module(wgpu::ShaderModuleDescriptor { label: Some("scene"), source: wgpu::ShaderSource::Wgsl(scene_source(lite).into()) });
        let post = device.create_shader_module(wgpu::ShaderModuleDescriptor { label: Some("post"), source: wgpu::ShaderSource::Wgsl(concat!(include_str!("tone.wgsl"), include_str!("post.wgsl")).into()) });
        let vf = wgpu::ShaderStages::VERTEX | wgpu::ShaderStages::FRAGMENT;
        let globals = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
            label: Some("globals"),
            entries: &[
                uniform_entry(0, vf),
                wgpu::BindGroupLayoutEntry { binding: 1, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Texture { sample_type: wgpu::TextureSampleType::Depth, view_dimension: wgpu::TextureViewDimension::D2, multisampled: false }, count: None },
                wgpu::BindGroupLayoutEntry { binding: 2, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Sampler(wgpu::SamplerBindingType::Comparison), count: None },
                wgpu::BindGroupLayoutEntry { binding: 3, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Texture { sample_type: wgpu::TextureSampleType::Depth, view_dimension: wgpu::TextureViewDimension::D2, multisampled: false }, count: None },
            ],
        });
        let mut me = vec![uniform_entry(0, vf)];
        for b in 1..=9 { me.push(tex_entry(b)); }
        me.push(wgpu::BindGroupLayoutEntry { binding: 10, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Sampler(wgpu::SamplerBindingType::Filtering), count: None });
        let mat = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor { label: Some("material"), entries: &me });
        let sampler = device.create_sampler(&wgpu::SamplerDescriptor {
            label: Some("tex"), address_mode_u: wgpu::AddressMode::Repeat, address_mode_v: wgpu::AddressMode::Repeat, address_mode_w: wgpu::AddressMode::Repeat,
            mag_filter: wgpu::FilterMode::Linear, min_filter: wgpu::FilterMode::Linear, mipmap_filter: wgpu::MipmapFilterMode::Linear, anisotropy_clamp: if lite { 4 } else { 16 }, ..Default::default()
        });
        let layouts = Arc::new(Layouts {
            dummy_white: one_pixel(device, queue, [255, 255, 255, 255], true),
            dummy_normal: one_pixel(device, queue, [128, 128, 255, 255], false),
            dummy_black: one_pixel(device, queue, [0, 0, 0, 0], false),
            globals, mat, sampler,
        });
        let shadow_tex = device.create_texture(&wgpu::TextureDescriptor {
            label: Some("shadow"), size: wgpu::Extent3d { width: shadow_size, height: shadow_size, depth_or_array_layers: 1 }, mip_level_count: 1, sample_count: 1,
            dimension: wgpu::TextureDimension::D2, format: shadow_fmt, usage: wgpu::TextureUsages::RENDER_ATTACHMENT | wgpu::TextureUsages::TEXTURE_BINDING, view_formats: &[],
        });
        let shadow_view = shadow_tex.create_view(&Default::default());
        let cover_view = device.create_texture(&wgpu::TextureDescriptor {
            label: Some("cover"), size: wgpu::Extent3d { width: cover_size, height: cover_size, depth_or_array_layers: 1 }, mip_level_count: 1, sample_count: 1,
            dimension: wgpu::TextureDimension::D2, format: shadow_fmt, usage: wgpu::TextureUsages::RENDER_ATTACHMENT | wgpu::TextureUsages::TEXTURE_BINDING, view_formats: &[],
        }).create_view(&Default::default());
        let dummy_depth = device.create_texture(&wgpu::TextureDescriptor {
            label: Some("dummy depth"), size: wgpu::Extent3d { width: 1, height: 1, depth_or_array_layers: 1 }, mip_level_count: 1, sample_count: 1,
            dimension: wgpu::TextureDimension::D2, format: DEPTH, usage: wgpu::TextureUsages::TEXTURE_BINDING, view_formats: &[],
        }).create_view(&Default::default());
        let cmp = device.create_sampler(&wgpu::SamplerDescriptor {
            label: Some("shadow cmp"), mag_filter: wgpu::FilterMode::Linear, min_filter: wgpu::FilterMode::Linear, compare: Some(wgpu::CompareFunction::LessEqual), ..Default::default()
        });
        let gsize = std::mem::size_of::<Globals>() as u64;
        let globals_buf = device.create_buffer(&wgpu::BufferDescriptor { label: Some("globals"), size: gsize, usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST, mapped_at_creation: false });
        let shadow_globals_buf = device.create_buffer(&wgpu::BufferDescriptor { label: Some("shadow globals"), size: gsize, usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST, mapped_at_creation: false });
        let cover_globals_buf = device.create_buffer(&wgpu::BufferDescriptor { label: Some("cover globals"), size: gsize, usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST, mapped_at_creation: false });
        let mk_bg = |buf: &wgpu::Buffer, view: &wgpu::TextureView, cview: &wgpu::TextureView| device.create_bind_group(&wgpu::BindGroupDescriptor {
            label: Some("globals"), layout: &layouts.globals,
            entries: &[
                wgpu::BindGroupEntry { binding: 0, resource: buf.as_entire_binding() },
                wgpu::BindGroupEntry { binding: 1, resource: wgpu::BindingResource::TextureView(view) },
                wgpu::BindGroupEntry { binding: 2, resource: wgpu::BindingResource::Sampler(&cmp) },
                wgpu::BindGroupEntry { binding: 3, resource: wgpu::BindingResource::TextureView(cview) },
            ],
        });
        let globals_bg = mk_bg(&globals_buf, &shadow_view, &cover_view);
        let shadow_globals_bg = mk_bg(&shadow_globals_buf, &dummy_depth, &dummy_depth);
        let cover_globals_bg = mk_bg(&cover_globals_buf, &dummy_depth, &dummy_depth);
        let layout = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor { label: Some("scene"), bind_group_layouts: &[Some(&layouts.globals), Some(&layouts.mat)], immediate_size: 0 });
        let vl = vertex_layouts(lite);
        // the page's picture stays opaque
        let write_mask = if lite { wgpu::ColorWrites::COLOR } else { wgpu::ColorWrites::ALL };
        let depth_state = |write: bool| Some(wgpu::DepthStencilState {
            format: DEPTH, depth_write_enabled: Some(write), depth_compare: Some(wgpu::CompareFunction::GreaterEqual), stencil: Default::default(), bias: Default::default(),
        });
        let prim = wgpu::PrimitiveState { cull_mode: None, ..Default::default() };
        let pipe = |fs: &str, blend: Option<wgpu::BlendState>, write: bool, a2c: bool| device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some(fs), layout: Some(&layout),
            vertex: wgpu::VertexState { module: &shader, entry_point: Some("vs_main"), compilation_options: Default::default(), buffers: &vl },
            primitive: prim, depth_stencil: depth_state(write),
            multisample: wgpu::MultisampleState { count: MSAA, mask: !0, alpha_to_coverage_enabled: a2c },
            fragment: Some(wgpu::FragmentState { module: &shader, entry_point: Some(fs), compilation_options: Default::default(), targets: &[Some(wgpu::ColorTargetState { format: colour, blend, write_mask })] }),
            multiview_mask: None, cache: None,
        });
        let p_opaque = pipe("fs_opaque", None, true, false);
        let p_cutout = pipe("fs_cutout", None, true, true);
        let p_blend = pipe("fs_blend", Some(wgpu::BlendState::ALPHA_BLENDING), false, false);
        let p_helper = pipe("fs_helper", Some(wgpu::BlendState::ALPHA_BLENDING), false, false);
        let sky_layout = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor { label: Some("sky"), bind_group_layouts: &[Some(&layouts.globals)], immediate_size: 0 });
        let p_sky = device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some("sky"), layout: Some(&sky_layout),
            vertex: wgpu::VertexState { module: &shader, entry_point: Some("vs_sky"), compilation_options: Default::default(), buffers: &[] },
            primitive: Default::default(),
            depth_stencil: Some(wgpu::DepthStencilState { format: DEPTH, depth_write_enabled: Some(false), depth_compare: Some(wgpu::CompareFunction::Always), stencil: Default::default(), bias: Default::default() }),
            multisample: wgpu::MultisampleState { count: MSAA, mask: !0, alpha_to_coverage_enabled: false },
            fragment: Some(wgpu::FragmentState { module: &shader, entry_point: Some("fs_sky"), compilation_options: Default::default(), targets: &[Some(wgpu::ColorTargetState { format: colour, blend: None, write_mask })] }),
            multiview_mask: None, cache: None,
        });
        let shadow_pipe = |fs: Option<&str>| device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some("shadow"), layout: Some(&layout),
            vertex: wgpu::VertexState { module: &shader, entry_point: Some("vs_shadow"), compilation_options: Default::default(), buffers: &vl },
            primitive: prim,
            depth_stencil: Some(wgpu::DepthStencilState {
                format: shadow_fmt, depth_write_enabled: Some(true), depth_compare: Some(wgpu::CompareFunction::LessEqual), stencil: Default::default(),
                bias: wgpu::DepthBiasState { constant: 2, slope_scale: 2.0, clamp: 0.0 },
            }),
            multisample: Default::default(),
            fragment: fs.map(|f| wgpu::FragmentState { module: &shader, entry_point: Some(f), compilation_options: Default::default(), targets: &[] }),
            multiview_mask: None, cache: None,
        });
        let p_shadow = shadow_pipe(None);
        let p_shadow_cut = shadow_pipe(Some("fs_shadow_cut"));
        let post_layout = device.create_bind_group_layout(&wgpu::BindGroupLayoutDescriptor {
            label: Some("post"),
            entries: &[tex_entry(0), wgpu::BindGroupLayoutEntry { binding: 1, visibility: wgpu::ShaderStages::FRAGMENT, ty: wgpu::BindingType::Sampler(wgpu::SamplerBindingType::Filtering), count: None }, uniform_entry(2, wgpu::ShaderStages::FRAGMENT)],
        });
        let pl = device.create_pipeline_layout(&wgpu::PipelineLayoutDescriptor { label: Some("post"), bind_group_layouts: &[Some(&post_layout)], immediate_size: 0 });
        let p_post = device.create_render_pipeline(&wgpu::RenderPipelineDescriptor {
            label: Some("post"), layout: Some(&pl),
            vertex: wgpu::VertexState { module: &post, entry_point: Some("vs"), compilation_options: Default::default(), buffers: &[] },
            primitive: Default::default(), depth_stencil: None, multisample: Default::default(),
            fragment: Some(wgpu::FragmentState { module: &post, entry_point: Some("fs"), compilation_options: Default::default(), targets: &[Some(wgpu::ColorTargetState { format: target, blend: None, write_mask: wgpu::ColorWrites::ALL })] }),
            multiview_mask: None, cache: None,
        });
        let post_buf = device.create_buffer(&wgpu::BufferDescriptor { label: Some("post"), size: 16, usage: wgpu::BufferUsages::UNIFORM | wgpu::BufferUsages::COPY_DST, mapped_at_creation: false });
        let post_sampler = device.create_sampler(&wgpu::SamplerDescriptor { mag_filter: wgpu::FilterMode::Linear, min_filter: wgpu::FilterMode::Linear, ..Default::default() });
        Viewer3D {
            layouts, globals_buf, globals_bg, shadow_globals_buf, shadow_globals_bg, shadow_view, cover_view, cover_globals_buf, cover_globals_bg, cover_done: false,
            p_opaque, p_cutout, p_blend, p_helper, p_sky, p_shadow, p_shadow_cut, p_post, post_layout, post_buf, post_sampler,
            targets: None, scene: None, shadow_key: None, shadow_size, colour, lite, stats: Stats::default(), encode_srgb: !target.is_srgb(),
        }
    }

    fn ensure_targets(&mut self, device: &wgpu::Device, size: [u32; 2]) {
        if self.targets.as_ref().map(|t| t.size) == Some(size) { return; }
        self.targets = None; // frees the old size first
        let ext = wgpu::Extent3d { width: size[0].max(1), height: size[1].max(1), depth_or_array_layers: 1 };
        let mut mem = GpuMem::default();
        let mut mk = |fmt, samples, usage| {
            let t = device.create_texture(&wgpu::TextureDescriptor { label: Some("target"), size: ext, mip_level_count: 1, sample_count: samples, dimension: wgpu::TextureDimension::D2, format: fmt, usage, view_formats: &[] });
            mem.textures.push(t.clone());
            t.create_view(&Default::default())
        };
        let msaa = mk(self.colour, MSAA, wgpu::TextureUsages::RENDER_ATTACHMENT);
        let depth = mk(DEPTH, MSAA, wgpu::TextureUsages::RENDER_ATTACHMENT);
        let hdr = (!self.lite).then(|| {
            let resolved = mk(HDR, 1, wgpu::TextureUsages::RENDER_ATTACHMENT | wgpu::TextureUsages::TEXTURE_BINDING);
            let bg = device.create_bind_group(&wgpu::BindGroupDescriptor {
                label: Some("post"), layout: &self.post_layout,
                entries: &[
                    wgpu::BindGroupEntry { binding: 0, resource: wgpu::BindingResource::TextureView(&resolved) },
                    wgpu::BindGroupEntry { binding: 1, resource: wgpu::BindingResource::Sampler(&self.post_sampler) },
                    wgpu::BindGroupEntry { binding: 2, resource: self.post_buf.as_entire_binding() },
                ],
            });
            (resolved, bg)
        });
        self.targets = Some(Targets { size, _mem: mem, msaa, depth, hdr });
    }

    fn shadow_matrix(&self, sun: Vec3) -> Mat4 {
        let (mn, mx) = self.scene.as_ref().map(|s| s.bounds).unwrap_or((Vec3::splat(-50.0), Vec3::splat(50.0)));
        let c = (mn + mx) * 0.5;
        let r = ((mx - mn).length() * 0.5).max(10.0) + 5.0;
        let up = if sun.z.abs() > 0.95 { Vec3::Y } else { Vec3::Z };
        let view = Mat4::look_at_rh(c + sun * (r * 2.0), c, up);
        let proj = Mat4::orthographic_rh(-r, r, -r, r, 0.1, r * 4.0);
        proj * view
    }

    /// straight down over the whole map: depth = height of the top-most surface
    fn cover_matrix(&self) -> Mat4 {
        let (mn, mx) = self.scene.as_ref().map(|s| s.bounds).unwrap_or((Vec3::splat(-50.0), Vec3::splat(50.0)));
        let c = (mn + mx) * 0.5;
        let r = ((mx.x - mn.x).max(mx.y - mn.y) * 0.5).max(10.0) + 2.0;
        let top = mx.z + 30.0;
        let view = Mat4::look_at_rh(Vec3::new(c.x, c.y, top), Vec3::new(c.x, c.y, mn.z), Vec3::Y);
        let proj = Mat4::orthographic_rh(-r, r, -r, r, 0.1, top - mn.z + 60.0);
        proj * view
    }

    /// records the shadow and scene passes; returns the command buffer. `out`: the page's picture,
    /// drawn here on phones, by `paint` on all others
    pub fn record(&mut self, device: &wgpu::Device, queue: &wgpu::Queue, f: &Frame, out: &wgpu::TextureView) -> wgpu::CommandBuffer {
        self.ensure_targets(device, f.size);
        let sun = f.sun_dir.normalize();
        let shadow_mat = self.shadow_matrix(sun);
        let vp = f.proj * f.view;
        let elev = sun.z.clamp(-1.0, 1.0);
        let day = elev.max(0.0).powf(0.4);
        let sun_col = Vec3::new(1.0, 0.93, 0.82).lerp(Vec3::new(1.0, 0.62, 0.38), (1.0 - elev * 3.0).clamp(0.0, 1.0)) * f.sun_strength * day.max(0.05);
        let sky_top = Vec3::new(0.11, 0.27, 0.66) * (0.25 + 0.75 * day);
        let sky_hor = Vec3::new(0.52, 0.64, 0.80) * (0.25 + 0.75 * day);
        let g = Globals {
            view_proj: vp.to_cols_array_2d(),
            inv_view_proj: vp.inverse().to_cols_array_2d(),
            shadow_mat: shadow_mat.to_cols_array_2d(),
            cover_mat: self.cover_matrix().to_cols_array_2d(),
            eye: [f.eye.x, f.eye.y, f.eye.z, f.time],
            sun_dir: [sun.x, sun.y, sun.z, if f.shadows { 1.0 } else { 0.0 }],
            sun_col: [sun_col.x, sun_col.y, sun_col.z, f.exposure],
            sky_top: [sky_top.x, sky_top.y, sky_top.z, f.cam_light],
            sky_hor: [sky_hor.x, sky_hor.y, sky_hor.z, f.ambient],
            ground: [0.32, 0.30, 0.27, f.fog],
            opts: [f.view_mode as f32, f.normal_strength, if f.show_helpers { 1.0 } else { 0.0 }, 1.0 / self.shadow_size as f32],
            indoor: [0.58, 0.53, 0.47, f.indoor],
            screen: [f.size[0] as f32, f.size[1] as f32, VIGNETTE, if self.encode_srgb { 1.0 } else { 0.0 }],
        };
        queue.write_buffer(&self.globals_buf, 0, bytemuck::bytes_of(&g));
        let mut gs = g;
        gs.shadow_mat = shadow_mat.to_cols_array_2d();
        queue.write_buffer(&self.shadow_globals_buf, 0, bytemuck::bytes_of(&gs));
        let mut gc = g;
        gc.shadow_mat = gc.cover_mat;
        queue.write_buffer(&self.cover_globals_buf, 0, bytemuck::bytes_of(&gc));
        let post = [f.exposure, if self.encode_srgb { 1.0 } else { 0.0 }, VIGNETTE, 0.0f32];
        queue.write_buffer(&self.post_buf, 0, bytemuck::cast_slice(&post));
        let mut enc = device.create_command_encoder(&wgpu::CommandEncoderDescriptor { label: Some("map") });

        // shadow map: only when the sun moved or a new map came in (the map does not change)
        let key = [(sun.x * 2000.0) as i32, (sun.y * 2000.0) as i32, (sun.z * 2000.0) as i32];
        if f.shadows && self.scene.is_some() && self.shadow_key != Some(key) {
            self.shadow_key = Some(key);
            let mut rp = enc.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("shadow"), color_attachments: &[],
                depth_stencil_attachment: Some(wgpu::RenderPassDepthStencilAttachment { view: &self.shadow_view, depth_ops: Some(wgpu::Operations { load: wgpu::LoadOp::Clear(1.0), store: wgpu::StoreOp::Store }), stencil_ops: None }),
                timestamp_writes: None, occlusion_query_set: None, multiview_mask: None,
            });
            let sc = self.scene.as_ref().unwrap();
            rp.set_bind_group(0, &self.shadow_globals_bg, &[]);
            rp.set_vertex_buffer(1, sc.inst.slice(..));
            let mut cur_arena = u32::MAX;
            let mut cur_pipe = 9u8;
            for it in &sc.items {
                if it.kind == Kind::Helper || it.kind == Kind::Blend { continue; }
                let pk = if it.kind == Kind::Cutout { 1 } else { 0 };
                if pk != cur_pipe { rp.set_pipeline(if pk == 1 { &self.p_shadow_cut } else { &self.p_shadow }); cur_pipe = pk; }
                if it.arena != cur_arena {
                    cur_arena = it.arena;
                    let (vb, ib) = &sc.arenas[it.arena as usize];
                    rp.set_vertex_buffer(0, vb.slice(..));
                    rp.set_index_buffer(ib.slice(..), wgpu::IndexFormat::Uint16);
                }
                rp.set_bind_group(1, &sc.mats[it.mat as usize], &[]);
                rp.draw_indexed(it.first_index..it.first_index + it.index_count, it.base_vertex, it.inst_first..it.inst_first + it.inst_count);
            }
        }
        // cover map: once per map
        if self.scene.is_some() && !self.cover_done {
            self.cover_done = true;
            let mut rp = enc.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("cover"), color_attachments: &[],
                depth_stencil_attachment: Some(wgpu::RenderPassDepthStencilAttachment { view: &self.cover_view, depth_ops: Some(wgpu::Operations { load: wgpu::LoadOp::Clear(1.0), store: wgpu::StoreOp::Store }), stencil_ops: None }),
                timestamp_writes: None, occlusion_query_set: None, multiview_mask: None,
            });
            let sc = self.scene.as_ref().unwrap();
            rp.set_bind_group(0, &self.cover_globals_bg, &[]);
            rp.set_vertex_buffer(1, sc.inst.slice(..));
            rp.set_pipeline(&self.p_shadow);
            let mut cur_arena = u32::MAX;
            for it in &sc.items {
                if !it.cover { continue; }
                if it.arena != cur_arena {
                    cur_arena = it.arena;
                    let (vb, ib) = &sc.arenas[it.arena as usize];
                    rp.set_vertex_buffer(0, vb.slice(..));
                    rp.set_index_buffer(ib.slice(..), wgpu::IndexFormat::Uint16);
                }
                rp.set_bind_group(1, &sc.mats[it.mat as usize], &[]);
                rp.draw_indexed(it.first_index..it.first_index + it.index_count, it.base_vertex, it.inst_first..it.inst_first + it.inst_count);
            }
        }
        if self.scene.is_none() { self.shadow_key = None; self.cover_done = false; }

        if let Some(sc) = self.scene.as_mut() {
            if sc.chunks.is_none() { sc.chunks = Some(build_chunks(device, self.colour, sc, &self.globals_bg, &self.p_opaque, &self.p_cutout)); }
        }
        let t = self.targets.as_ref().unwrap();
        {
            let mut rp = enc.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("scene"),
                color_attachments: &[Some(wgpu::RenderPassColorAttachment {
                    view: &t.msaa, depth_slice: None, resolve_target: Some(t.hdr.as_ref().map_or(out, |h| &h.0)),
                    ops: wgpu::Operations { load: wgpu::LoadOp::Clear(wgpu::Color::BLACK), store: wgpu::StoreOp::Discard },
                })],
                depth_stencil_attachment: Some(wgpu::RenderPassDepthStencilAttachment { view: &t.depth, depth_ops: Some(wgpu::Operations { load: wgpu::LoadOp::Clear(0.0), store: wgpu::StoreOp::Discard }), stencil_ops: None }),
                timestamp_writes: None, occlusion_query_set: None, multiview_mask: None,
            });
            rp.set_bind_group(0, &self.globals_bg, &[]);
            rp.set_pipeline(&self.p_sky);
            rp.draw(0..3, 0..1);
            let mut stats = Stats::default();
            if let Some(sc) = &self.scene {
                stats.items = sc.items.len() as u32;
                let planes = frustum(&vp);
                let visible = |it: &DrawItem| -> bool {
                    if !aabb_in(&planes, it.min, it.max) { return false; }
                    // very small things far away are left out (detail slider)
                    if f.detail_cull > 0.0 {
                        let r = (it.max - it.min).length() * 0.5;
                        let c = (it.min + it.max) * 0.5;
                        let d = (c - f.eye).length();
                        if d > 1.0 && r / d < f.detail_cull { return false; }
                    }
                    true
                };
                // opaque and cut-out: the visible chunks, near ones first (the depth test then skips
                // hidden pixels before they are shaded)
                let chunks = sc.chunks.as_deref().unwrap_or(&[]);
                let mut vis: Vec<(f32, usize)> = vec![];
                for (ci, c) in chunks.iter().enumerate() {
                    if !aabb_in(&planes, c.min, c.max) { continue; }
                    let d = (f.eye.clamp(c.min, c.max) - f.eye).length();
                    if f.detail_cull > 0.0 && d > 1.0 && c.radius / d < f.detail_cull { continue; }
                    vis.push((d, ci));
                    stats.drawn += c.draws;
                    stats.tris += c.tris;
                }
                vis.sort_by(|a, b| a.0.total_cmp(&b.0));
                rp.execute_bundles(vis.iter().map(|&(_, ci)| &chunks[ci].bundle));
                // a bundle leaves the pass without pipeline, bind groups and buffers
                rp.set_bind_group(0, &self.globals_bg, &[]);
                rp.set_vertex_buffer(1, sc.inst.slice(..));
                let mut blend: Vec<(f32, usize)> = vec![];
                let mut cur_arena = u32::MAX;
                for (ii, it) in sc.items.iter().enumerate() {
                    match it.kind {
                        Kind::Blend => if f.show_glass && visible(it) { blend.push(((((it.min + it.max) * 0.5) - f.eye).length_squared(), ii)); },
                        Kind::Helper => if f.show_helpers && visible(it) { blend.push((f32::MAX, ii)); },
                        _ => {}
                    }
                }
                // see-through things last, far to near
                blend.sort_by(|a, b| b.0.partial_cmp(&a.0).unwrap_or(std::cmp::Ordering::Equal));
                let mut cur_kind = None;
                for (_, ii) in blend {
                    let it = &sc.items[ii];
                    if cur_kind != Some(it.kind) { rp.set_pipeline(if it.kind == Kind::Helper { &self.p_helper } else { &self.p_blend }); cur_kind = Some(it.kind); }
                    if it.arena != cur_arena {
                        cur_arena = it.arena;
                        let (vb, ib) = &sc.arenas[it.arena as usize];
                        rp.set_vertex_buffer(0, vb.slice(..));
                        rp.set_index_buffer(ib.slice(..), wgpu::IndexFormat::Uint16);
                    }
                    rp.set_bind_group(1, &sc.mats[it.mat as usize], &[]);
                    rp.draw_indexed(it.first_index..it.first_index + it.index_count, it.base_vertex, it.inst_first..it.inst_first + it.inst_count);
                    stats.drawn += 1;
                    stats.tris += it.index_count as u64 / 3 * it.inst_count as u64;
                }
            }
            self.stats = stats;
        }
        enc.finish()
    }

    pub fn paint(&self, rp: &mut wgpu::RenderPass<'_>) {
        if let Some((_, bg)) = self.targets.as_ref().and_then(|t| t.hdr.as_ref()) {
            rp.set_pipeline(&self.p_post);
            rp.set_bind_group(0, bg, &[]);
            rp.draw(0..3, 0..1);
        }
    }
}

fn frustum(vp: &Mat4) -> [Vec4; 5] {
    let r = |i: usize| vp.row(i);
    // reverse depth with infinite far plane: near is z = w, far plane left out
    [r(3) + r(0), r(3) - r(0), r(3) + r(1), r(3) - r(1), r(3) - r(2)]
}
fn aabb_in(pl: &[Vec4; 5], mn: Vec3, mx: Vec3) -> bool {
    for p in pl {
        let v = Vec3::new(if p.x >= 0.0 { mx.x } else { mn.x }, if p.y >= 0.0 { mx.y } else { mn.y }, if p.z >= 0.0 { mx.z } else { mn.z });
        if p.x * v.x + p.y * v.y + p.z * v.z + p.w < 0.0 { return false; }
    }
    true
}

// ---------- building a scene from a package (runs on a loader thread) ----------

pub fn wgpu_format(pf: u32, srgb: bool) -> wgpu::TextureFormat {
    use wgpu::TextureFormat as F;
    match pf {
        0 => if srgb { F::Rgba8UnormSrgb } else { F::Rgba8Unorm },
        2 | 3 => if srgb { F::Bc1RgbaUnormSrgb } else { F::Bc1RgbaUnorm },
        6 => F::Bc5RgUnorm,
        7 => F::R8Unorm,
        14 => F::Bc4RUnorm,
        15 => F::Bc6hRgbUfloat,
        16 => if srgb { F::Bc7RgbaUnormSrgb } else { F::Bc7RgbaUnorm },
        _ => if srgb { F::Bc3RgbaUnormSrgb } else { F::Bc3RgbaUnorm },
    }
}

fn etc_format(e: crate::etc::Etc, srgb: bool) -> wgpu::TextureFormat {
    use crate::etc::Etc;
    use wgpu::TextureFormat as F;
    match e {
        Etc::Rgb => if srgb { F::Etc2Rgb8UnormSrgb } else { F::Etc2Rgb8Unorm },
        Etc::Rgba => if srgb { F::Etc2Rgba8UnormSrgb } else { F::Etc2Rgba8Unorm },
        Etc::R => F::EacR11Unorm,
        Etc::Rg => F::EacRg11Unorm,
    }
}

/// one surface of a mesh: where it lies in the geometry buffers, and its shape for picking
struct Surf {
    slot: u32, arena: u32, first_index: u32, base_vertex: i32, min: Vec3, max: Vec3, cpu: CpuSurf,
    /// triangle area in m², and metres per repeat of the texture (0: not known)
    area: f32, repeat: f32,
}

fn f16(h: u16) -> f32 {
    let (s, e, m) = ((h >> 15) as u32, (h >> 10 & 31) as u32, (h & 1023) as u32);
    if e == 0 { return (m as f32 / 16_777_216.0) * if s == 1 { -1.0 } else { 1.0 }; }
    f32::from_bits(s << 31 | (if e == 31 { 255 } else { e + 112 }) << 23 | m << 13)
}

/// unit vector in two bytes: folded onto an octahedron
fn oct(v: [u8; 4]) -> [u8; 2] {
    let v = Vec3::new(v[0] as i8 as f32, v[1] as i8 as f32, v[2] as i8 as f32);
    let n = v / (v.x.abs() + v.y.abs() + v.z.abs()).max(1e-6);
    let sign = |a: f32| if a >= 0.0 { 1.0 } else { -1.0 };
    let (x, y) = if n.z < 0.0 { ((1.0 - n.y.abs()) * sign(n.x), (1.0 - n.x.abs()) * sign(n.y)) } else { (n.x, n.y) };
    [(x * 127.0).round() as i8 as u8, (y * 127.0).round() as i8 as u8]
}

/// a vertex of the package (28 bytes) as scene.wgsl reads it on phones; of the colour only alpha is used
fn pack_vertex(v: &[u8], pos: [u16; 3], out: &mut Vec<u8>) {
    let w = (v[27] as u32 * 32767 / 255) as u16 | if (v[19] as i8) < 0 { 0x8000 } else { 0 };
    for p in [pos[0], pos[1], pos[2], w] { out.extend(p.to_le_bytes()); }
    out.extend(oct(v[12..16].try_into().unwrap()));
    out.extend(oct(v[16..20].try_into().unwrap()));
    out.extend(&v[20..24]);
}

pub struct LoadResult { pub scene: GpuScene, pub manifest: Manifest, pub missing_textures: usize }

/// texture slots the shader reads
const DRAWN_SLOTS: [u32; 9] = [0, 1, 2, 5, 6, 7, 10, 11, 12];
/// `texture_plan`: this texture is not needed at all
const NOT_NEEDED: u8 = 255;

/// Builds a scene entry by entry, in any order, as the web workers hand them over. Textures and
/// geometry go to the GPU as they arrive (keeps wasm memory low).
pub struct Loader {
    scene: Option<Scene>,
    /// per mesh id
    meshes: Vec<Vec<Surf>>,
    xf: Vec<(u64, Vec<u8>)>,
    early_tex: Vec<(u64, Vec<u8>)>,
    lite: bool,
    /// per texture: whether a material reads it
    used: Vec<bool>,
    mem: GpuMem,
    arenas: Vec<(wgpu::Buffer, wgpu::Buffer)>,
    vb: Vec<u8>,
    ib: Vec<u16>,
    views: Vec<Option<wgpu::TextureView>>,
    gpu_bytes: u64,
    missing: usize,
}

/// how many of the largest mip levels to leave out, so that the longer side still has about `need`
/// pixels. Block formats need sides that divide by 4, so a level that does not is never the first.
fn levels_to_skip(t: &crate::package::TexInfo, need: f32) -> u32 {
    let side = |k: u32| (t.w >> k).max(t.h >> k);
    let fits = |k: u32| k < t.mips && side(k) >= 32 && (t.w >> k) % 4 == 0 && (t.h >> k) % 4 == 0 && (t.w >> k).min(t.h >> k) > 0;
    let mut k = 0;
    while fits(k + 1) && side(k + 1) as f32 >= need * 0.75 { k += 1; }
    k
}

impl Loader {
    pub fn new(lite: bool) -> Loader {
        Loader { scene: None, meshes: vec![], xf: vec![], early_tex: vec![], lite, used: vec![], mem: GpuMem::default(), arenas: vec![], vb: vec![], ib: vec![], views: vec![], gpu_bytes: 0, missing: 0 }
    }

    /// one entry of a part file, unpacked by a worker (unpack.rs)
    pub fn add_entry(&mut self, device: &wgpu::Device, queue: &wgpu::Queue, kind: u32, id: u64, d: &[u8]) -> Result<(), String> {
        match kind {
            E_SCENE => {
                let s: Scene = serde_json::from_slice(d).map_err(|e| format!("scene: {e}"))?;
                self.views = (0..s.textures.len()).map(|_| None).collect();
                self.used = vec![false; s.textures.len()];
                // phones do without the fine second normal map
                let drawn = |slot: &u32| DRAWN_SLOTS.contains(slot) && !(self.lite && *slot == 5);
                for (slot, t) in s.materials.iter().flat_map(|m| &m.slots) {
                    if drawn(slot) { if let Some(u) = self.used.get_mut(*t as usize) { *u = true; } }
                }
                self.scene = Some(s);
                for (id, d) in std::mem::take(&mut self.early_tex) { self.upload_tex(device, queue, id, &d); }
            }
            E_MESH => self.add_mesh(device, queue, id as usize, d),
            E_TEX => if self.scene.is_some() { self.upload_tex(device, queue, id, d) } else { self.early_tex.push((id, d.to_vec())) },
            E_XFORM => self.xf.push((id, d.to_vec())),
            _ => {}
        }
        Ok(())
    }

    /// 12 numbers per placed object
    fn placements(&mut self) -> Vec<f32> {
        self.xf.sort_by_key(|x| x.0);
        let mut left: Vec<u8> = vec![]; // a number may be split between two entries
        let mut out = Vec::with_capacity(self.xf.iter().map(|x| x.1.len()).sum::<usize>() / 4);
        for (_, b) in &self.xf {
            left.extend_from_slice(b);
            let n = left.len() / 4 * 4;
            out.extend(left[..n].chunks_exact(4).map(|c| f32::from_le_bytes([c[0], c[1], c[2], c[3]])));
            left.drain(..n);
        }
        out
    }

    fn add_mesh(&mut self, device: &wgpu::Device, queue: &wgpu::Queue, id: usize, b: &[u8]) {
        use crate::package::VERTEX_BYTES;
        if b.len() < 4 || id > 1 << 20 { return; }
        let rd = |o: usize| u32::from_le_bytes(b[o..o + 4].try_into().unwrap());
        let rf = |o: usize| f32::from_le_bytes(b[o..o + 4].try_into().unwrap());
        // smaller buffers on phones: each one waits in memory until it is full
        let arena_max = if self.lite { 8 << 20 } else { 192 << 20 };
        let stride = if self.lite { LITE_VERTEX_BYTES } else { VERTEX_BYTES };
        let mut out = vec![];
        let mut p = 4;
        for _ in 0..rd(0) {
            if p + 36 > b.len() { break; }
            let (slot, nv, ni) = (rd(p), rd(p + 4) as usize, rd(p + 8) as usize);
            let min = Vec3::new(rf(p + 12), rf(p + 16), rf(p + 20));
            let max = Vec3::new(rf(p + 24), rf(p + 28), rf(p + 32));
            p += 36;
            let vl = nv * VERTEX_BYTES;
            if p + vl + ni * 2 > b.len() { break; }
            let verts = &b[p..p + vl];
            p += vl;
            let idx: Vec<u16> = b[p..p + ni * 2].chunks_exact(2).map(|c| u16::from_le_bytes([c[0], c[1]])).collect();
            p += ni * 2;
            if ni % 2 == 1 { p += 2; }

            let at = |i: usize| { let o = i * VERTEX_BYTES; let f = |k: usize| f32::from_le_bytes(verts[o + k..o + k + 4].try_into().unwrap()); Vec3::new(f(0), f(4), f(8)) };
            let (lo, hi) = (0..nv).fold((Vec3::splat(f32::MAX), Vec3::splat(f32::MIN)), |(a, b), i| (a.min(at(i)), b.max(at(i))));
            let scale = if nv > 0 { (hi - lo).max_element().max(1e-6) } else { 1.0 };
            let pos: Vec<[u16; 3]> = (0..nv).map(|i| { let q = (at(i) - lo) * (65535.0 / scale) + 0.5; [q.x as u16, q.y as u16, q.z as u16] }).collect();

            // how large the texture lies on the surface
            let (mut area, mut uv_area) = (0f32, 0f32);
            if self.lite {
                let uv = |i: usize| { let v = &verts[i * VERTEX_BYTES + 20..]; glam::Vec2::new(f16(u16::from_le_bytes([v[0], v[1]])), f16(u16::from_le_bytes([v[2], v[3]]))) };
                for t in idx.chunks_exact(3) {
                    let [a, b, c] = [t[0] as usize, t[1] as usize, t[2] as usize];
                    if a.max(b).max(c) >= nv { continue; }
                    area += (at(b) - at(a)).cross(at(c) - at(a)).length() * 0.5;
                    uv_area += (uv(b) - uv(a)).perp_dot(uv(c) - uv(a)).abs() * 0.5;
                }
            }
            let repeat = if uv_area > 1e-5 && uv_area.is_finite() { (area / uv_area).sqrt() } else { 0.0 };

            if self.vb.len() + nv * stride > arena_max { self.flush_geo(device, queue); }
            out.push(Surf {
                slot, arena: self.arenas.len() as u32, first_index: self.ib.len() as u32, base_vertex: (self.vb.len() / stride) as i32, min, max, area, repeat,
                cpu: CpuSurf { lo, hi, scale, pos, idx },
            });
            let cpu = &out.last().unwrap().cpu;
            if self.lite { for (v, q) in verts.chunks_exact(VERTEX_BYTES).zip(&cpu.pos) { pack_vertex(v, *q, &mut self.vb); } } else { self.vb.extend_from_slice(verts); }
            self.ib.extend_from_slice(&cpu.idx);
        }
        if self.meshes.len() <= id { self.meshes.resize_with(id + 1, Vec::new); }
        self.meshes[id] = out;
    }

    /// the collected geometry becomes one pair of buffers on the graphics card
    fn flush_geo(&mut self, device: &wgpu::Device, queue: &wgpu::Queue) {
        if self.vb.is_empty() || self.ib.is_empty() { return; }
        if self.ib.len() % 2 == 1 { self.ib.push(0); }
        let mk = |label, bytes: &[u8], usage| {
            let b = device.create_buffer(&wgpu::BufferDescriptor { label: Some(label), size: bytes.len() as u64, usage: usage | wgpu::BufferUsages::COPY_DST, mapped_at_creation: false });
            queue.write_buffer(&b, 0, bytes);
            b
        };
        let v = mk("vertices", &self.vb, wgpu::BufferUsages::VERTEX);
        let i = mk("indices", bytemuck::cast_slice(&self.ib), wgpu::BufferUsages::INDEX);
        self.gpu_bytes += self.vb.len() as u64 + self.ib.len() as u64 * 2;
        self.mem.buffers.extend([v.clone(), i.clone()]);
        self.arenas.push((v, i));
        self.vb.clear();
        self.ib.clear();
    }

    /// Phones and tablets, once scene and geometry are in: per texture how many of its largest mip
    /// levels to leave out (NOT_NEEDED: all of it), so that the textures together stay below `budget`
    /// bytes. All textures get about the same number of pixels per metre of surface: a picture on a
    /// mug shrinks a lot, one stretched over a wall keeps its size.
    pub fn texture_plan(&mut self, budget: u64) -> Vec<u8> {
        let xfs = self.placements();
        let Some(s) = &self.scene else { return vec![] };
        // metres per repeat for every texture, averaged over the surfaces it lies on
        let mut sum = vec![(0f64, 0f64); s.textures.len()];
        for g in &s.groups {
            let Some(ms) = self.meshes.get(g.mesh as usize) else { continue };
            // placed copies: their areas grow with scale², area × metres per repeat with scale³
            let (mut s2, mut s3) = (0f32, 0f32);
            for x in xfs.chunks_exact(12).skip(g.first as usize).take(g.count as usize) {
                let det = Vec3::new(x[0], x[1], x[2]).dot(Vec3::new(x[3], x[4], x[5]).cross(Vec3::new(x[6], x[7], x[8]))).abs();
                s2 += det.cbrt().powi(2);
                s3 += det;
            }
            for su in ms {
                let Some(mi) = g.mats.get(su.slot as usize).and_then(|m| s.materials.get(*m as usize)) else { continue };
                if su.repeat <= 0.0 { continue; }
                for (slot, t) in &mi.slots {
                    if let Some(e) = sum.get_mut(*t as usize) {
                        // normals and surface values are seen less than colours
                        let w = if matches!(slot, 0 | 10) { 1.0 } else { 0.5 };
                        let tile = mi.tile[(*slot >= 10) as usize];
                        e.0 += (su.area * s3 * su.repeat * tile[0].max(tile[1])) as f64 * w;
                        e.1 += (su.area * s2) as f64;
                    }
                }
            }
        }
        let plan = |px_per_m: f32| -> Vec<u32> { s.textures.iter().zip(&sum).map(|(t, e)| levels_to_skip(t, if e.1 > 0.0 { (e.0 / e.1) as f32 * px_per_m } else { 0.0 })).collect() };
        // the smaller mip levels add a third
        let bytes = |p: &[u32]| s.textures.iter().zip(p).zip(&self.used).filter(|x| *x.1).map(|((t, k), _)| crate::package::mip_bytes(t.w >> k, t.h >> k, t.pf) as u64 * 4 / 3).sum::<u64>();
        // the most pixels per metre that fit
        let (mut lo, mut hi) = (1f32, 8192f32);
        for _ in 0..20 {
            let mid = (lo * hi).sqrt();
            if bytes(&plan(mid)) <= budget { lo = mid } else { hi = mid }
        }
        plan(lo).into_iter().zip(&self.used).map(|(k, u)| if *u { k as u8 } else { NOT_NEEDED }).collect()
    }

    fn upload_tex(&mut self, device: &wgpu::Device, queue: &wgpu::Queue, id: u64, d: &[u8]) {
        let Some(ti) = self.scene.as_ref().and_then(|s| s.textures.get(id as usize)) else { return };
        if d.len() < 16 || !self.used[id as usize] { return; }
        let rd = |o: usize| u32::from_le_bytes(d[o..o + 4].try_into().unwrap());
        let (pf, w, h, mips) = (rd(0) & 255, rd(4), rd(8), rd(12));
        // converted by the worker, else as in the package
        let (fmt, block) = match crate::etc::Etc::from_code(rd(0) >> 8) {
            Some(e) => (etc_format(e, ti.srgb), e.block_bytes()),
            None => (wgpu_format(pf, ti.srgb), crate::package::pf_sizes(pf).0),
        };
        let d = &d[16..];
        let (bw, bh) = fmt.block_dimensions();
        if w % bw != 0 || h % bh != 0 || d.is_empty() || !device.features().contains(fmt.required_features()) { self.missing += 1; return; }
        let t = device.create_texture(&wgpu::TextureDescriptor {
            label: None, size: wgpu::Extent3d { width: w, height: h, depth_or_array_layers: 1 }, mip_level_count: mips, sample_count: 1,
            dimension: wgpu::TextureDimension::D2, format: fmt, usage: wgpu::TextureUsages::TEXTURE_BINDING | wgpu::TextureUsages::COPY_DST, view_formats: &[],
        });
        let mut off = 0usize;
        for lv in 0..mips {
            let (lw, lh) = ((w >> lv).max(1), (h >> lv).max(1));
            let sz = if block > 0 { lw.div_ceil(4) as usize * lh.div_ceil(4) as usize * block } else { crate::package::mip_bytes(lw, lh, pf) };
            if off + sz > d.len() { break; }
            let (bx, by) = (lw.div_ceil(bw), lh.div_ceil(bh));
            let bpr = (sz as u32) / by;
            queue.write_texture(
                wgpu::TexelCopyTextureInfo { texture: &t, mip_level: lv, origin: wgpu::Origin3d::ZERO, aspect: wgpu::TextureAspect::All },
                &d[off..off + sz], wgpu::TexelCopyBufferLayout { offset: 0, bytes_per_row: Some(bpr), rows_per_image: Some(by) },
                wgpu::Extent3d { width: bx * bw, height: by * bh, depth_or_array_layers: 1 },
            );
            off += sz;
        }
        self.gpu_bytes += d.len() as u64;
        self.views[id as usize] = Some(t.create_view(&Default::default()));
        self.mem.textures.push(t);
    }

    /// materials and draw items, once every part was added
    pub fn finish(mut self, device: &wgpu::Device, queue: &wgpu::Queue, lay: &Layouts, mut man: Manifest) -> Result<LoadResult, String> {
        man.name = crate::names::map_name(&man.key);
        if man.version.is_empty() { man.version = "Y11S3".into(); }
        self.flush_geo(device, queue);
        let xfs = self.placements();
        let Loader { scene, meshes, arenas, views, mut gpu_bytes, missing, mut mem, lite, .. } = self;
        let scene = scene.ok_or("scene part missing (scene_00.r6p)")?;
    
        // materials
        // wave textures of water materials (normal map only); other materials with the same normal map
        // are water too (shore water with a foam layer)
        let has_slot = |mi: &MatInfo, s: u32| mi.slots.iter().any(|x| x.0 == s && views[x.1 as usize].is_some());
        let wave: std::collections::HashSet<u32> = scene.materials.iter().filter(|mi| has_slot(mi, 1) && !has_slot(mi, 0) && !mi.two_layer)
            .filter_map(|mi| mi.slots.iter().find(|x| x.0 == 1).map(|x| x.1)).collect();
        let mats: Vec<(wgpu::BindGroup, Kind, bool)> = scene.materials.iter().map(|mi| {
            let slot = |s: u32| mi.slots.iter().find(|x| x.0 == s).and_then(|x| views[x.1 as usize].as_ref());
            let order: [(u32, u32, &wgpu::TextureView); 9] = [
                (0, 1, &lay.dummy_white), (1, 2, &lay.dummy_normal), (2, 4, &lay.dummy_white), (5, 8, &lay.dummy_normal), (6, 16, &lay.dummy_white),
                (7, 32, &lay.dummy_black), (10, 64, &lay.dummy_white), (11, 128, &lay.dummy_normal), (12, 256, &lay.dummy_white),
            ];
            let mut bits = 0u32;
            let mut tv: Vec<&wgpu::TextureView> = vec![];
            for (s, bit, dummy) in order.iter() {
                match slot(*s) { Some(v) => { bits |= bit; tv.push(v); } None => tv.push(dummy) }
            }
            // early versions keep readable material names: they decide glass and helper surfaces
            // (MECHANICS.md "Materialnamen der alten Versionen")
            let lname = mi.name.to_ascii_lowercase();
            let named = !lname.is_empty();
            let helper_name = named && ["block", "nodraw", "collision", "volume", "occlu", "portal", "trigger", "invisible", "editor", "shadow", "proxy", "lightcone", "lightshaft", "fog", "vfx", "godray", "castercam", "obsolete"].iter().any(|k| lname.contains(k));
            let fake_glass = lname.contains("glass_fake");
            let glass = if named { (["glass", "water", "lake", "ocean"].iter().any(|k| lname.contains(k)) && !fake_glass && !mi.two_layer && mi.opacity < 0.98) || (mi.glass && !lname.contains("marble")) } else { mi.glass };
            let mut base = mi.base;
            // base colour 0/0/0 with a colour texture: light panels and signs, whose picture is the
            // light itself (Bank ceiling light coves 5378c54b3/5378e11b8, 32×256 RGBA gradient)
            let emissive = base.iter().all(|v| *v < 0.01) && mi.slots.iter().any(|x| x.0 == 0);
            if emissive { base = [1.0; 3]; }
            // opaque "fake" window glass: dark mirror (texture × 0.12, estimated)
            if fake_glass { base = [base[0] * 0.12, base[1] * 0.13, base[2] * 0.14]; }
            let mut kb = 0u32;
            if mi.cutout { kb |= 1; }
            if glass { kb |= 2; }
            if mi.soft { kb |= 4; }
            if mi.two_layer { kb |= 8; }
            if emissive { kb |= 32; }
            // only normal maps, no colour: water surfaces (the game colours them in its water shader)
            let water = (bits & 2 != 0 && bits & 1 == 0 && !mi.two_layer) || (mi.glass && mi.slots.iter().any(|x| x.0 == 1 && wave.contains(&x.1)));
            if water { kb |= 16; }
            let c = |i: usize| { let v = mi.colors.get(i).copied().unwrap_or([1.0; 3]); [v[0], v[1], v[2], 1.0] };
            let bl = mi.blend.unwrap_or([0.0; 3]);
            let u = MatU { tile: [mi.tile[0][0], mi.tile[0][1], mi.tile[1][0], mi.tile[1][1]], blend: [bl[0], bl[1], bl[2], mi.blend.is_some() as u32 as f32], base: [base[0], base[1], base[2], mi.opacity], flags: [bits, kb, 0, 0], c0: c(0), c1: c(1), c2: c(2) };
            let ub = device.create_buffer_init(&wgpu::util::BufferInitDescriptor { label: None, contents: bytemuck::bytes_of(&u), usage: wgpu::BufferUsages::UNIFORM });
            let mut entries = vec![wgpu::BindGroupEntry { binding: 0, resource: ub.as_entire_binding() }];
            for (i, v) in tv.iter().enumerate() { entries.push(wgpu::BindGroupEntry { binding: 1 + i as u32, resource: wgpu::BindingResource::TextureView(v) }); }
            entries.push(wgpu::BindGroupEntry { binding: 10, resource: wgpu::BindingResource::Sampler(&lay.sampler) });
            let bg = device.create_bind_group(&wgpu::BindGroupDescriptor { label: None, layout: &lay.mat, entries: &entries });
            // no texture at all: helper volumes and blockers (hidden unless asked for)
            // named surfaces without texture (lamps, signs, plain props of the early versions) are drawn
            // in their colour; nameless or helper-named ones stay hidden
            let kind = if helper_name { Kind::Helper } else if emissive { Kind::Blend }
                else if water && !glass { Kind::Opaque } else if water { Kind::Blend }
                else if bits & 1 == 0 && bits & 2 == 0 { if named && !glass { Kind::Opaque } else if glass { Kind::Blend } else { Kind::Helper } }
                else if glass || mi.soft { Kind::Blend } else if mi.cutout { Kind::Cutout } else { Kind::Opaque };
            (bg, kind, water)
        }).collect();
    
        // draw items: every surface of every group, instances split into 32 m cells so the view can
        // leave out what is off screen
        let mut insts: Vec<Inst> = vec![];
        let mut boxed: Vec<Inst> = vec![]; // what the graphics card gets on phones
        let mut items: Vec<DrawItem> = vec![];
        let mut bmin = Vec3::splat(f32::MAX);
        let mut bmax = Vec3::splat(f32::MIN);
        let mut solid = vec![false; xfs.len() / 12];
        for gr in &scene.groups {
            let Some(ms) = meshes.get(gr.mesh as usize) else { continue };
            let mut cells: std::collections::BTreeMap<(i32, i32, i32), Vec<usize>> = Default::default();
            for k in 0..gr.count as usize {
                let o = (gr.first as usize + k) * 12;
                if o + 12 > xfs.len() { break; }
                let p = Vec3::new(xfs[o + 9], xfs[o + 10], xfs[o + 11]);
                cells.entry(((p.x / 32.0).floor() as i32, (p.y / 32.0).floor() as i32, (p.z / 32.0).floor() as i32)).or_default().push(o);
            }
            for (si, s) in ms.iter().enumerate() {
                let mi = gr.mats.get(s.slot as usize).copied().unwrap_or(u32::MAX);
                if mi == u32::MAX || mi as usize >= mats.len() { continue; }
                let tint = gr.tints.get(s.slot as usize).copied().flatten().map(|c| (c, gr.tints2.get(s.slot as usize).copied().flatten().unwrap_or(c)));
                let corners: Vec<Vec3> = (0..8).map(|c| Vec3::new(if c & 1 == 0 { s.min.x } else { s.max.x }, if c & 2 == 0 { s.min.y } else { s.max.y }, if c & 4 == 0 { s.min.z } else { s.max.z })).collect();
                for offs in cells.values() {
                    let inst_first = insts.len() as u32;
                    let mut mn = Vec3::splat(f32::MAX);
                    let mut mx = Vec3::splat(f32::MIN);
                    for &o in offs {
                        let x = &xfs[o..o + 12];
                        // rows: x axis, y axis, z axis, position (game row-major) -> shader rows
                        let r0 = [x[0], x[3], x[6], x[9]];
                        let r1 = [x[1], x[4], x[7], x[10]];
                        let r2 = [x[2], x[5], x[8], x[11]];
                        for c in &corners {
                            let w = Vec3::new(r0[0] * c.x + r0[1] * c.y + r0[2] * c.z + r0[3], r1[0] * c.x + r1[1] * c.y + r1[2] * c.z + r1[3], r2[0] * c.x + r2[1] * c.y + r2[2] * c.z + r2[3]);
                            mn = mn.min(w);
                            mx = mx.max(w);
                        }
                        let t = match tint { Some((c, c2)) => [c[0], c[1], c[2], pack_tint(c2)], None => [1.0, 1.0, 1.0, 0.0] };
                        let i = Inst { r0, r1, r2, tint: t };
                        if lite { boxed.push(i.boxed(s.cpu.lo, s.cpu.scale)); }
                        insts.push(i);
                    }
                    let kind = mats[mi as usize].1;
                    if kind != Kind::Helper { bmin = bmin.min(mn); bmax = bmax.max(mx); }
                    if kind == Kind::Opaque { for &o in offs { solid[o / 12] = true; } }
                    items.push(DrawItem { arena: s.arena, first_index: s.first_index, index_count: s.cpu.idx.len() as u32, base_vertex: s.base_vertex, inst_first, inst_count: offs.len() as u32, mat: mi, kind, min: mn, max: mx, mesh: gr.mesh, surf: si as u32, cover: kind == Kind::Opaque && !mats[mi as usize].2 });
                }
            }
        }
        items.sort_by_key(|it| (it.kind, it.mat, it.arena));
        let cpu: Vec<Vec<CpuSurf>> = meshes.into_iter().map(|ms| ms.into_iter().map(|s| s.cpu).collect()).collect();
        let inst = device.create_buffer_init(&wgpu::util::BufferInitDescriptor { label: Some("instances"), contents: bytemuck::cast_slice(if lite { &boxed } else { &insts }), usage: wgpu::BufferUsages::VERTEX });
        gpu_bytes += insts.len() as u64 * 64;
        mem.buffers.push(inst.clone());
        // the map's own extent for the shadow map: manifest bounds (1 %..99 % of the objects) widened
        let mb = (Vec3::from(man.bounds[0]), Vec3::from(man.bounds[1]));
        let bounds = (mb.0.max(bmin) - Vec3::splat(15.0), mb.1.min(bmax) + Vec3::splat(15.0));
        let pts: Vec<Vec3> = solid.iter().enumerate().filter(|(_, s)| **s).map(|(i, _)| Vec3::new(xfs[i * 12 + 9], xfs[i * 12 + 10], xfs[i * 12 + 11])).collect();
        let home = building_pose(&pts);
        Ok(LoadResult { scene: GpuScene { _mem: mem, arenas, inst, mats: mats.into_iter().map(|m| m.0).collect(), items, bounds, home, gpu_bytes, cpu, cpu_inst: insts, info: scene, chunks: None, coll: Default::default() }, manifest: man, missing_textures: missing })
    }
}
