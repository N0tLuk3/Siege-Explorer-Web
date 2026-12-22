//! The 3D viewer exported to the page: WebGPU canvas, noclip camera, map loading.
use crate::package::Manifest;
use crate::render::{Frame, Loader, Viewer3D};
use glam::{Mat4, Vec3};
use std::collections::HashSet;
use wasm_bindgen::prelude::*;


/// noclip values of the desktop viewer (its app.rs; estimated there)
const BASE_SPEED: f32 = 8.0;
const FAST_FACTOR: f32 = 4.0;
const SLOW_FACTOR: f32 = 0.25;
const MIN_SPEED: f32 = 0.5;
const MAX_SPEED: f32 = 120.0;
const WHEEL_STEP: f32 = 1.2;
const NEAR_PLANE: f32 = 0.05;
/// radians per mouse pixel: game defaults (sensitivity 51 × unit 0.002) × the desktop factor 0.005
const RAD_PER_PX: f32 = 51.0 * 0.002 * 0.005;

#[wasm_bindgen]
pub struct Viewer {
    device: wgpu::Device,
    queue: wgpu::Queue,
    surface: wgpu::Surface<'static>,
    config: wgpu::SurfaceConfiguration,
    v3d: Viewer3D,
    loader: Option<Loader>,
    manifest: Option<Manifest>,
    missing_textures: usize,
    bc: bool,
    lite: bool,
    /// graphics memory for the textures of one map on phones, in bytes
    tex_budget: u64,
    lost: std::sync::Arc<std::sync::atomic::AtomicBool>,
    // camera
    pos: Vec3,
    yaw: f32,
    pitch: f32,
    speed: f32,
    flying: bool,
    fov: f32,
    mouse_scale: f32,
    invert: bool,
    keys: HashSet<String>,
    /// touch controls: right, forward, up, each -1..1
    stick: Vec3,
    look: (f32, f32),
    wheel: f32,
    home: (Vec3, f32, f32),
    /// standing point in front of the building (computed when loading)
    spawn: Option<(Vec3, f32)>,
    /// view of the main building from above, used when no standing point was found
    building: Option<(Vec3, f32, f32)>,
    // look
    sun_az: f32,
    sun_el: f32,
    shadows: bool,
    sun_strength: f32,
    ambient: f32,
    exposure: f32,
    cam_light: f32,
    fog: f32,
    view_mode: u32,
    normal_strength: f32,
    show_helpers: bool,
    show_glass: bool,
    indoor: f32,
    detail_cull: f32,
    time: f32,
    fps: f32,
    /// phones: what the last picture showed and when; nothing is drawn again while it stays the same
    shown: Option<([f32; 5], f32)>,
}

/// start view: south of the map and above it, looking at its middle (desktop app.rs overview_pose)
fn overview_pose(b: (Vec3, Vec3)) -> (Vec3, f32, f32) {
    let (mn, mx) = b;
    let c = (mn + mx) * 0.5;
    let ext = (mx.x - mn.x).max(mx.y - mn.y).max(20.0);
    let pos = Vec3::new(c.x, mn.y - ext * 0.08, mx.z + ext * 0.12);
    let target = Vec3::new(c.x, c.y, mn.z.max(mx.z - 35.0));
    let d = target - pos;
    (pos, d.y.atan2(d.x), (d.z / d.truncate().length().max(1e-3)).atan())
}

fn js_err(e: impl std::fmt::Display) -> JsValue { JsValue::from_str(&e.to_string()) }

#[wasm_bindgen]
impl Viewer {
    /// Opens WebGPU on the canvas. Fails with a readable message when the browser has no WebGPU.
    /// `lite`: phones and tablets; less graphics memory, see render.rs. Always on without BC textures,
    /// which every desktop graphics card has. `tex_mb`: graphics memory for textures in lite mode.
    pub async fn create(canvas: web_sys::HtmlCanvasElement, lite: bool, tex_mb: u32) -> Result<Viewer, JsValue> {
        let (w, h) = (canvas.width().max(1), canvas.height().max(1));
        let mut desc = wgpu::InstanceDescriptor::new_without_display_handle();
        desc.backends = wgpu::Backends::BROWSER_WEBGPU;
        let instance = wgpu::Instance::new(desc);
        let surface = instance.create_surface(wgpu::SurfaceTarget::Canvas(canvas)).map_err(js_err)?;
        let adapter = instance.request_adapter(&wgpu::RequestAdapterOptions {
            power_preference: wgpu::PowerPreference::HighPerformance, compatible_surface: Some(&surface), force_fallback_adapter: false,
        }).await.map_err(|e| js_err(format!("no WebGPU adapter: {e}")))?;
        let bc = adapter.features().contains(wgpu::Features::TEXTURE_COMPRESSION_BC);
        let lite = lite || !bc;
        // the game's textures are BC; devices without it have ETC2, and the loader converts them
        let features = adapter.features() & if bc { wgpu::Features::TEXTURE_COMPRESSION_BC } else { wgpu::Features::TEXTURE_COMPRESSION_ETC2 };
        let (device, queue) = adapter.request_device(&wgpu::DeviceDescriptor {
            label: Some("maps-online"), required_features: features, required_limits: adapter.limits(), ..Default::default()
        }).await.map_err(js_err)?;
        let lost = std::sync::Arc::new(std::sync::atomic::AtomicBool::new(false));
        let flag = lost.clone();
        device.set_device_lost_callback(move |_, _| flag.store(true, std::sync::atomic::Ordering::Relaxed));
        let caps = surface.get_capabilities(&adapter);
        let format = caps.formats.iter().copied().find(|f| !f.is_srgb()).unwrap_or(caps.formats[0]);
        let config = wgpu::SurfaceConfiguration {
            usage: wgpu::TextureUsages::RENDER_ATTACHMENT, format, width: w, height: h, present_mode: wgpu::PresentMode::Fifo,
            desired_maximum_frame_latency: 2, alpha_mode: caps.alpha_modes[0], view_formats: vec![],
        };
        surface.configure(&device, &config);
        let v3d = Viewer3D::new(&device, &queue, format, lite);
        Ok(Viewer {
            device, queue, surface, config, v3d, loader: None, manifest: None, missing_textures: 0, bc, lite, tex_budget: (tex_mb as u64) << 20, lost,
            pos: Vec3::new(0.0, 0.0, 6.0), yaw: 0.0, pitch: -0.1, speed: BASE_SPEED, flying: false, fov: 87.0, mouse_scale: 1.0, invert: false,
            keys: HashSet::new(), stick: Vec3::ZERO, look: (0.0, 0.0), wheel: 0.0, home: (Vec3::new(0.0, 0.0, 6.0), 0.0, -0.1), spawn: None, building: None,
            sun_az: 38.0, sun_el: 48.0, shadows: true, sun_strength: 2.6, ambient: 0.9, exposure: 1.075, cam_light: 0.0, fog: 0.0006,
            view_mode: 0, normal_strength: 1.0, show_helpers: false, show_glass: true, indoor: 0.75, detail_cull: 0.0015, time: 0.0, fps: 0.0, shown: None,
        })
    }

    /// whether the GPU can show the game's compressed textures (BC) as they are; else they are converted
    pub fn has_bc(&self) -> bool { self.bc }

    /// the browser took the graphics card away (too little memory, page long in the background):
    /// nothing is drawn any more, a new Viewer is needed
    pub fn is_lost(&self) -> bool { self.lost.load(std::sync::atomic::Ordering::Relaxed) }

    pub fn resize(&mut self, w: u32, h: u32) {
        let (w, h) = (w.max(1).min(self.device.limits().max_texture_dimension_2d), h.max(1).min(self.device.limits().max_texture_dimension_2d));
        if w == self.config.width && h == self.config.height { return; }
        self.config.width = w;
        self.config.height = h;
        self.shown = None;
        self.surface.configure(&self.device, &self.config);
    }

    // ---------- loading ----------

    pub fn begin_load(&mut self) {
        self.v3d.scene = None;
        self.manifest = None;
        self.loader = Some(Loader::new(self.lite));
    }

    /// phones and tablets: scene and geometry first, then `texture_plan`, then the textures
    pub fn is_lite(&self) -> bool { self.lite }

    /// one unpacked entry of a part file (unpack_entry), in any order
    pub fn add_entry(&mut self, kind: u32, id: u32, bytes: &[u8]) -> Result<(), JsValue> {
        let l = self.loader.as_mut().ok_or_else(|| js_err("begin_load first"))?;
        l.add_entry(&self.device, &self.queue, kind, id as u64, bytes).map_err(js_err)
    }

    /// per texture: how many mip levels `unpack_entry` leaves out, 255 = the texture is not needed
    pub fn texture_plan(&mut self) -> Vec<u8> {
        // converted textures with holes take twice the space of BC1: about 15 % more in all
        let b = if self.bc { self.tex_budget } else { self.tex_budget * 85 / 100 };
        self.loader.as_mut().map_or(vec![], |l| l.texture_plan(b))
    }

    /// builds the scene; returns the manifest (with display name) as JSON
    pub fn finish_load(&mut self, manifest_json: &str) -> Result<String, JsValue> {
        let man: Manifest = serde_json::from_str(manifest_json).map_err(|e| js_err(format!("map.json: {e}")))?;
        let l = self.loader.take().ok_or_else(|| js_err("begin_load first"))?;
        let r = l.finish(&self.device, &self.queue, &self.v3d.layouts, man).map_err(js_err)?;
        self.v3d.cover_done = false;
        self.v3d.shadow_key = None;
        self.shown = None;
        let b = r.scene.bounds;
        self.v3d.scene = Some(r.scene);
        self.missing_textures = r.missing_textures;
        self.home = overview_pose(b);
        let building = self.v3d.scene.as_ref().and_then(|s| s.home);
        self.spawn = self.v3d.scene.as_ref().and_then(|s| s.find_spawn(Vec3::from(r.manifest.spawn)));
        self.building = building;
        let mut v = serde_json::to_value(&r.manifest).map_err(js_err)?;
        v["missing_textures"] = serde_json::json!(r.missing_textures);
        self.manifest = Some(r.manifest);
        // start on foot in front of the building; "Overview" still shows the whole map
        self.go_spawn();
        Ok(v.to_string())
    }

    pub fn unload(&mut self) { self.v3d.scene = None; self.manifest = None; self.loader = None; self.spawn = None; self.building = None; }

    // ---------- input ----------

    pub fn reset_view(&mut self) { (self.pos, self.yaw, self.pitch) = self.home; }

    /// jump to the standing point in front of the building; else the view of the building from above;
    /// map.json's own spawn (far out) only when neither was found
    pub fn go_spawn(&mut self) {
        if let Some((p, yaw)) = self.spawn {
            self.pos = p;
            self.yaw = yaw;
            self.pitch = -0.05;
        } else if let Some(h) = self.building {
            (self.pos, self.yaw, self.pitch) = h;
        } else if let Some(m) = &self.manifest {
            self.pos = Vec3::from(m.spawn) + Vec3::Z * 1.7;
            self.yaw = m.spawn_yaw;
            self.pitch = 0.0;
        }
    }

    pub fn set_flying(&mut self, on: bool) { self.flying = on; if !on { self.keys.clear(); } }

    /// KeyboardEvent.code
    pub fn key(&mut self, code: &str, down: bool) {
        if down { self.keys.insert(code.to_string()); } else { self.keys.remove(code); }
    }

    pub fn clear_keys(&mut self) { self.keys.clear(); self.stick = Vec3::ZERO; }

    /// touch controls, each -1..1: how far the stick is pushed sets the speed
    pub fn set_stick(&mut self, right: f32, forward: f32, up: f32) { self.stick = Vec3::new(right, forward, up); }

    /// mouse movement in CSS pixels (pointer lock movementX/Y); `drag` = right-button look outside noclip
    pub fn look(&mut self, dx: f32, dy: f32, drag: bool) {
        let k = if drag { 2.0 } else { 1.0 };
        self.look.0 += dx * k;
        self.look.1 += dy * k;
    }

    pub fn wheel(&mut self, dy: f32) { self.wheel += dy; }

    /// name: fov, mouse, invert, sun_az, sun_el, shadows, sun, ambient, exposure, cam_light, fog,
    /// view_mode, normals, helpers, glass, indoor, detail, speed
    pub fn set_option(&mut self, name: &str, v: f32) {
        self.shown = None;
        match name {
            "fov" => self.fov = v.clamp(30.0, 120.0),
            "mouse" => self.mouse_scale = v.clamp(0.05, 10.0),
            "invert" => self.invert = v != 0.0,
            "sun_az" => { self.sun_az = v; }
            "sun_el" => { self.sun_el = v; }
            "shadows" => self.shadows = v != 0.0,
            "sun" => self.sun_strength = v,
            "ambient" => self.ambient = v,
            "exposure" => self.exposure = v,
            "cam_light" => self.cam_light = v,
            "fog" => self.fog = v,
            "view_mode" => self.view_mode = v as u32,
            "normals" => self.normal_strength = v,
            "helpers" => self.show_helpers = v != 0.0,
            "glass" => self.show_glass = v != 0.0,
            "indoor" => self.indoor = v,
            "detail" => self.detail_cull = v,
            "speed" => self.speed = v.clamp(MIN_SPEED, MAX_SPEED),
            _ => {}
        }
    }

    fn forward(&self) -> Vec3 { Vec3::new(self.pitch.cos() * self.yaw.cos(), self.pitch.cos() * self.yaw.sin(), self.pitch.sin()) }

    fn step(&mut self, dt: f32) {
        let k = |c: &str| self.keys.contains(c);
        let mut mv = Vec3::ZERO;
        if k("KeyW") { mv.x += 1.0; }
        if k("KeyS") { mv.x -= 1.0; }
        if k("KeyA") { mv.y += 1.0; }
        if k("KeyD") { mv.y -= 1.0; }
        if k("Space") || k("KeyE") { mv.z += 1.0; }
        if k("KeyC") || k("KeyQ") || k("ControlLeft") || k("ControlRight") { mv.z -= 1.0; }
        let shift = k("ShiftLeft") || k("ShiftRight");
        let alt = k("AltLeft") || k("AltRight");
        if self.wheel != 0.0 {
            // wheel up (negative deltaY) = faster
            self.speed = (self.speed * WHEEL_STEP.powf(-self.wheel.signum())).clamp(MIN_SPEED, MAX_SPEED);
            self.wheel = 0.0;
        }
        let s = RAD_PER_PX * self.mouse_scale;
        let (dx, dy) = std::mem::take(&mut self.look);
        self.yaw -= dx * s;
        let dy = if self.invert { -dy } else { dy };
        self.pitch = (self.pitch - dy * s).clamp(-1.55, 1.55);
        if mv != Vec3::ZERO {
            let f = self.forward();
            let right = Vec3::new(self.yaw.sin(), -self.yaw.cos(), 0.0);
            let dir = f * mv.x - right * mv.y + Vec3::Z * mv.z;
            let sp = self.speed * if shift { FAST_FACTOR } else if alt { SLOW_FACTOR } else { 1.0 };
            self.pos += dir.normalize_or_zero() * sp * dt;
        }
        if self.stick != Vec3::ZERO {
            let right = Vec3::new(self.yaw.sin(), -self.yaw.cos(), 0.0);
            let dir = right * self.stick.x + self.forward() * self.stick.y + Vec3::Z * self.stick.z;
            self.pos += dir.clamp_length_max(1.0) * self.speed * dt;
        }
    }

    fn matrices(&self) -> (Mat4, Mat4) {
        let aspect = self.config.width as f32 / self.config.height as f32;
        let view = Mat4::look_to_rh(self.pos, self.forward(), Vec3::Z);
        let proj = Mat4::perspective_infinite_reverse_rh(self.fov.to_radians(), aspect, NEAR_PLANE);
        (view, proj)
    }

    // ---------- drawing ----------

    /// moves the camera by `dt` seconds and draws one picture
    pub fn frame(&mut self, dt: f32) -> Result<(), JsValue> {
        let dt = dt.clamp(0.0, 0.1);
        self.time += dt;
        if dt > 0.0 { self.fps = self.fps * 0.9 + (1.0 / dt) * 0.1; }
        self.step(dt);
        // phones: a still picture is drawn only four times a second (water moves), which saves battery
        let cam = [self.pos.x, self.pos.y, self.pos.z, self.yaw, self.pitch];
        if self.lite && self.shown.is_some_and(|(c, t)| c == cam && self.time - t < 0.25) { return Ok(()); }
        self.shown = Some((cam, self.time));
        let st = match self.surface.get_current_texture() {
            wgpu::CurrentSurfaceTexture::Success(t) => t,
            wgpu::CurrentSurfaceTexture::Suboptimal(t) => { self.surface.configure(&self.device, &self.config); t }
            _ => { self.surface.configure(&self.device, &self.config); self.shown = None; return Ok(()); }
        };
        let (view, proj) = self.matrices();
        let (az, el) = (self.sun_az.to_radians(), self.sun_el.to_radians());
        let f = Frame {
            size: [self.config.width, self.config.height], view, proj, eye: self.pos,
            sun_dir: Vec3::new(el.cos() * az.cos(), el.cos() * az.sin(), el.sin()), shadows: self.shadows,
            sun_strength: self.sun_strength, ambient: self.ambient, exposure: self.exposure, cam_light: self.cam_light, fog: self.fog,
            view_mode: self.view_mode, normal_strength: self.normal_strength, show_helpers: self.show_helpers, show_glass: self.show_glass,
            indoor: self.indoor, detail_cull: self.detail_cull, time: self.time,
        };
        let out = st.texture.create_view(&Default::default());
        let scene_cmd = self.v3d.record(&self.device, &self.queue, &f, &out);
        if self.lite {
            self.queue.submit([scene_cmd]);
            st.present();
            return Ok(());
        }
        let mut enc = self.device.create_command_encoder(&wgpu::CommandEncoderDescriptor { label: Some("present") });
        {
            let mut rp = enc.begin_render_pass(&wgpu::RenderPassDescriptor {
                label: Some("post"),
                color_attachments: &[Some(wgpu::RenderPassColorAttachment {
                    view: &out, depth_slice: None, resolve_target: None,
                    ops: wgpu::Operations { load: wgpu::LoadOp::Clear(wgpu::Color::BLACK), store: wgpu::StoreOp::Store },
                })],
                depth_stencil_attachment: None, timestamp_writes: None, occlusion_query_set: None, multiview_mask: None,
            });
            self.v3d.paint(&mut rp);
        }
        self.queue.submit([scene_cmd, enc.finish()]);
        st.present();
        Ok(())
    }

    /// resolves once the GPU has done all work handed to it so far (frame time measurements, and the
    /// loader on phones: uploads wait in memory until then)
    pub fn gpu_idle(&self) -> js_sys::Promise {
        let q = self.queue.clone();
        js_sys::Promise::new(&mut |resolve, _| { q.on_submitted_work_done(move || { let _ = resolve.call0(&JsValue::NULL); }); })
    }

    /// position, speed and draw numbers for the HUD (JSON)
    pub fn hud(&self) -> String {
        serde_json::json!({
            "x": self.pos.x, "y": self.pos.y, "z": self.pos.z, "speed": self.speed, "fps": self.fps,
            "drawn": self.v3d.stats.drawn, "tris": self.v3d.stats.tris, "flying": self.flying, "loaded": self.v3d.scene.is_some(),
        }).to_string()
    }

    /// object info at canvas position (x, y in device pixels; the middle when negative), JSON or ""
    pub fn pick(&self, x: f32, y: f32) -> String {
        let Some(sc) = &self.v3d.scene else { return String::new() };
        let (w, h) = (self.config.width as f32, self.config.height as f32);
        let (x, y) = if x < 0.0 { (w * 0.5, h * 0.5) } else { (x, y) };
        let (view, proj) = self.matrices();
        let inv = (proj * view).inverse();
        let ndc = glam::Vec2::new(x / w * 2.0 - 1.0, 1.0 - y / h * 2.0);
        // reverse depth: z = 1 is the near plane
        let a = inv.project_point3(Vec3::new(ndc.x, ndc.y, 1.0));
        let b = inv.project_point3(Vec3::new(ndc.x, ndc.y, 0.5));
        let dir = (b - a).normalize_or_zero();
        let Some(hit) = sc.pick(self.pos, dir, self.show_helpers) else { return String::new() };
        let info = &sc.info;
        let mesh = info.mesh_uids.get(hit.mesh as usize).cloned().unwrap_or_default();
        let mat = info.materials.get(hit.mat as usize);
        let tex: Vec<serde_json::Value> = mat.map(|m| m.slots.iter().map(|(s, t)| {
            let ti = info.textures.get(*t as usize);
            serde_json::json!({ "slot": s, "uid": ti.map(|x| x.uid.clone()).unwrap_or_default(), "w": ti.map(|x| x.w), "h": ti.map(|x| x.h) })
        }).collect()).unwrap_or_default();
        serde_json::json!({
            "dist": hit.dist, "point": [hit.point.x, hit.point.y, hit.point.z], "mesh": mesh,
            "material": mat.map(|m| if m.name.is_empty() { m.uid.clone() } else { m.name.clone() }).unwrap_or_default(),
            "opacity": mat.map(|m| m.opacity), "textures": tex,
        }).to_string()
    }
}
