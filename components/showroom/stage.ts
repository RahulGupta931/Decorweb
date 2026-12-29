import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import gsap from 'gsap';
import { PIECES, type Cloth, type Look } from './pieces';

export type View = 'open' | 'front' | 'side' | 'back' | 'above' | 'near';
export type Frame = { cx: number; cy: number; w: number; h: number }; // where the piece sits, in fractions of the stage
const RAD = Math.PI / 180, url = (f: string) => `/showroom/${f}`;
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const secs = (s: number) => (calm() ? .001 : s);

// Colours stay true up to .72; only brighter highlights are rolled off.
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace('vec3 CustomToneMapping( vec3 color ) { return color; }',
  'vec3 CustomToneMapping( vec3 color ) { color *= toneMappingExposure; float p = max(color.r, max(color.g, color.b)); if (p < .72) return color; float q = 1. - .0784 / (p + .28 - .72); return mix(color * q / p, vec3(q), 1. - 1. / (.2 * (p - q) + 1.)); }');

/* ---------- materials: the models carry no UVs, so cloth is projected from three sides in the piece's own space ---------- */
type Uni = Record<string, THREE.IUniform>;
type Weave = { t: THREE.Texture; n: THREE.Texture };
const KIND: Record<Cloth, { map: string; k: [tile: number, relief: number, rough: number, sheen: number] }> = {
  velvet: { map: 'velvet', k: [6, .45, 1, .7] }, linen: { map: 'linen', k: [5, .9, 1, .12] },
  paint: { map: 'velvet', k: [6, 0, .52, 0] }, // powder coat: one flat colour, no weave
};
const PARS = /* glsl */ `
varying vec3 vP; varying vec3 vNo; varying float vAo;
uniform sampler2D tA, nA, tB, nB; uniform vec3 cA, cB; uniform vec4 kA, kB; uniform vec2 span; uniform float wipe; uniform mat3 normalMatrix;
vec3 gN; vec3 gT; float gSheen;
void project(sampler2D t, sampler2D n, float s, float relief, vec3 q, vec3 dx, vec3 dy, vec3 N, vec3 w) {
  q *= s; dx *= s; dy *= s;
  gT = textureGrad(t, q.zy, dx.zy, dy.zy).rgb * w.x + textureGrad(t, q.xz, dx.xz, dy.xz).rgb * w.y + textureGrad(t, q.xy, dx.xy, dy.xy).rgb * w.z;
  vec2 a = textureGrad(n, q.zy, dx.zy, dy.zy).xy * 2. - 1., b = textureGrad(n, q.xz, dx.xz, dy.xz).xy * 2. - 1., c = textureGrad(n, q.xy, dx.xy, dy.xy).xy * 2. - 1.;
  gN = normalize(N + relief * (w.x * vec3(0., a.y, a.x) + w.y * vec3(b.x, 0., b.y) + w.z * vec3(c, 0.)));
}`;
function patch(m: THREE.MeshPhysicalMaterial, u: Uni, colour: string, after = '') {
  m.customProgramCacheKey = () => colour;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao; varying vec3 vP; varying vec3 vNo; varying float vAo;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vNo = normal; vAo = .26 + .74 * ao;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PARS).replace('#include <map_fragment>', 'float rough = 1.;' + colour)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness * rough, .05, 1.);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normalMatrix * gN);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + after)
      .replace('#include <aomap_fragment>', /* glsl */ `float occ = vAo * mix(1., gT.b, .5);
        reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; reflectedLight.directDiffuse *= mix(.35, 1., smoothstep(.1, .75, vAo)); reflectedLight.directSpecular *= vAo;
        #ifdef USE_SHEEN
          sheenSpecularIndirect *= occ; sheenSpecularDirect *= vAo;
        #endif`);
  };
  return m;
}
function clothMaterial() {
  const u: Uni = { tA: { value: null }, nA: { value: null }, tB: { value: null }, nB: { value: null }, cA: { value: new THREE.Color() }, cB: { value: new THREE.Color() }, kA: { value: new THREE.Vector4() }, kB: { value: new THREE.Vector4() }, span: { value: new THREE.Vector2() }, wipe: { value: 2 } };
  const m = patch(new THREE.MeshPhysicalMaterial({ roughness: 1, sheen: 1, sheenRoughness: .42, sheenColor: new THREE.Color(1, 1, 1), specularIntensity: .55 }), u, /* glsl */ `
    vec3 N0 = normalize(vNo), dX = dFdx(vP), dY = dFdy(vP), bw = pow(abs(N0), vec3(5.)); bw /= bw.x + bw.y + bw.z;
    bool fresh = (vP.x + vP.y * .35 - span.x) / (span.y - span.x) < wipe; vec4 k = fresh ? kB : kA; vec3 cloth = fresh ? cB : cA;
    if (fresh) project(tB, nB, k.x, k.y, vP, dX, dY, N0, bw); else project(tA, nA, k.x, k.y, vP, dX, dY, N0, bw);
    diffuseColor.rgb = cloth; gSheen = k.w;
    if (k.w > .05) { diffuseColor.rgb *= mix(1., pow(gT.r, 2.2) / .5, .85); rough = gT.g * k.z; } else { rough = k.z; gT = vec3(1.); }
    if (k.w > .5) diffuseColor.rgb *= 1. + .12 * sin(dot(vP, vec3(14., 18., 10.)) + 2. * sin(vP.y * 22. + vP.x * 12.)) * sin(dot(vP, vec3(-18., 12., 22.)) + 1.5 * sin(vP.z * 26.));`,
    'material.sheenColor = gSheen * (diffuseColor.rgb * .9 + .07);');
  return { m, u };
}
/** Glossy fired surfaces: the green and ivory table tops and the blue glaze, each slightly uneven in tone. */
const glossy = (a: string, b: string, wave: number, ripple: number, clearcoat = 1) => patch(new THREE.MeshPhysicalMaterial({ roughness: .5, clearcoat, clearcoatRoughness: .05, specularIntensity: .6 }), {}, /* glsl */ `
    float q1 = sin(vP.x * ${wave.toFixed(1)} + sin(vP.z * ${(wave * 1.4).toFixed(1)}) * 1.7 + sin(vP.x * ${(wave * 2.3).toFixed(1)}) * .6), q2 = sin(vP.z * ${(wave * 1.7).toFixed(1)} + q1 * 1.3);
    gT = vec3(1.); gN = normalize(normalize(vNo) + ${ripple.toFixed(3)} * vec3(q2, 0., q1)); diffuseColor.rgb = mix(vec3(${a}), vec3(${b}), smoothstep(-1., 1., q1 * .6 + q2 * .4) * smoothstep(.2, .95, vAo));`);

/** A photographer's set: grey walls, a large softbox on the left, one overhead and a strip behind. */
function studio(r: THREE.WebGLRenderer) {
  const s = new THREE.Scene(), box = (w: number, h: number, at: [number, number, number], power: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfffaf4).multiplyScalar(power), side: THREE.DoubleSide })); m.position.set(...at); m.lookAt(0, .3, 0); s.add(m); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(.27, .262, .25), side: THREE.BackSide })));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(.44, .41, .37) })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1; s.add(floor);
  box(5, 4.5, [-6.5, 3.6, 2.4], 8); box(5, 5, [0, 7.5, 0], 2.6); box(1.2, 6, [6.5, 3, -3.5], 6); box(2.4, 4, [6, 2, 5], .9);
  const p = new THREE.PMREMGenerator(r), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}
const METAL = { gold: { c: new THREE.Color(.62, .42, .19), m: 1, r: .32 }, black: { c: new THREE.Color(.028, .027, .026), m: .2, r: .42 } };

export type Held = { group: THREE.Group; uni?: Uni; metal: THREE.MeshStandardMaterial; shades: THREE.ShaderMaterial[]; off: { x: number; turn: number; fade: number }; look?: Look };

export class Stage {
  protected r: THREE.WebGLRenderer;
  protected scene = new THREE.Scene();
  protected cam = new THREE.PerspectiveCamera(24, 1, .02, 40);
  protected loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  protected weaves = new Map<string, Promise<Weave>>();
  protected pieces = new Map<number, Promise<Held>>();
  protected live = new Map<number, Held>();
  protected tl?: gsap.core.Timeline;
  protected i = -1; protected ticket = 0; protected need = true;
  protected w = 1; protected h = 1; protected dpr = 1; protected slow = 0; protected seen = 0;
  protected spin = 0; protected held = false;
  protected aim = { x: 0, y: 0 }; protected drift = { x: 0, y: 0 };
  protected frame: Frame = { cx: .5, cy: .5, w: .6, h: .6 };
  protected c = { turn: -28, tilt: 10, far: 3, x: 0, y: .3, z: 0 }; // degrees and metres; x y z is the point looked at, in the piece's own space
  view: View = 'open';
  onTurn: (deg: number) => void = () => {};
  onDrift: (x: number, y: number) => void = () => {};

  constructor(el: HTMLCanvasElement, light = true) {
    this.r = new THREE.WebGLRenderer({ canvas: el, alpha: true, antialias: true, powerPreference: 'high-performance' });
    this.r.toneMapping = THREE.CustomToneMapping; this.r.setClearColor(0, 0);
    if (light) { this.scene.environment = studio(this.r); this.scene.environmentIntensity = .85; const key = new THREE.DirectionalLight(0xfff8ee, 1.7); key.position.set(-4, 4.2, 2.2); this.scene.add(key); }
    gsap.ticker.add(this.tick);
  }
  dispose() {
    this.ticket++; gsap.ticker.remove(this.tick); this.tl?.kill(); gsap.killTweensOf([this.c, this.frame]);
    this.scene.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
    for (const p of this.weaves.values()) p.then(w => { w.t.dispose(); w.n.dispose(); }).catch(() => {});
    this.scene.environment?.dispose(); this.r.dispose();
  }

  protected image(f: string) { return new THREE.TextureLoader().loadAsync(url(f)).then(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; }); }
  protected keep<K, V>(m: Map<K, Promise<V>>, k: K, f: () => Promise<V>) { let p = m.get(k); if (!p) { p = f(); m.set(k, p); p.catch(() => m.delete(k)); } return p; } // a failed download can be tried again
  protected weave(f: string) { return this.keep(this.weaves, f, async () => { const [t, n] = await Promise.all([this.image(`${f}.webp`), this.image(`${f}_n.webp`)]); return { t, n }; }); }
  protected piece(i: number) {
    return this.keep(this.pieces, i, async () => {
      const x = PIECES[i], file = x.id.replace('-', ''), [g, sh] = await Promise.all([this.loader.loadAsync(url(`${file}.glb`)), this.image(`${file}_shadow.webp`)]);
      const inner = new THREE.Group(), metal = new THREE.MeshStandardMaterial(); let uni: Uni | undefined, lo = 9, hi = -9;
      g.scene.updateMatrixWorld(true);
      g.scene.traverse(o => {
        const src = o as THREE.Mesh; if (!src.isMesh) return;
        const a = src.geometry.attributes, n = a.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), O = new Float32Array(n), v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(src.matrixWorld), kind = `${src.name} ${src.parent?.name}`;
        for (let k = 0; k < n; k++) {
          v.fromBufferAttribute(a.position, k).applyMatrix4(src.matrixWorld).toArray(P, k * 3); lo = Math.min(lo, v.x + v.y * .35); hi = Math.max(hi, v.x + v.y * .35);
          v.fromBufferAttribute(a.normal, k).applyMatrix3(nm).normalize().toArray(N, k * 3); O[k] = a.color ? a.color.getX(k) : 1;
        }
        const geo = new THREE.BufferGeometry(); geo.setIndex(src.geometry.index); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('ao', new THREE.BufferAttribute(O, 1));
        let mat: THREE.Material = metal;
        if (/cloth|paint/.test(kind)) { const c = clothMaterial(); mat = c.m; uni = c.u; }
        else if (/enamel/.test(kind)) mat = glossy('.004, .022, .015', '.028, .10, .068', 13, .02, .55);
        else if (/ivory/.test(kind)) mat = glossy('.66, .62, .53', '.84, .80, .71', 11, .01);
        else if (/glaze/.test(kind)) mat = glossy('.002, .010, .15', '.004, .026, .44', 9, 0);
        else if (/foot/.test(kind)) mat = new THREE.MeshStandardMaterial({ color: 0xe6e3db, roughness: .7 });
        inner.add(new THREE.Mesh(geo, mat));
      });
      uni?.span.value.set(lo - .01, hi + .01);
      const S = SPREAD[x.id], shades = [[1, .8, 0, 2.6], [1.2, .4, .06, 5]].map(([k, power, shift, blur]) => {
        const s = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: sh }, fade: { value: 1 }, power: { value: power }, blur: { value: blur } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader: 'varying vec2 vUv; uniform sampler2D t; uniform float fade, power, blur; void main(){ vec2 e = smoothstep(0., .12, vUv) * smoothstep(0., .12, 1. - vUv); gl_FragColor = vec4(.17, .11, .07, max(0., .96 - texture2D(t, vUv, blur).r) * power * fade * e.x * e.y); }' });
        const p = new THREE.Mesh(new THREE.PlaneGeometry(S * k, S * k), s); p.rotation.x = -Math.PI / 2; p.position.set(shift * S, .0005, -shift * S * .6); p.renderOrder = -1; inner.add(p); return s;
      });
      const group = new THREE.Group(); group.add(inner); group.visible = false; this.scene.add(group);
      const held: Held = { group, uni, metal, shades, off: { x: 0, turn: 0, fade: 1 } }; this.live.set(i, held); return held;
    });
  }
  protected async dress(p: Held, l: Look, sweep: boolean) {
    if (p.look === l) return; p.look = l; const first = !sweep || calm();
    if (l.metal) { const t = METAL[l.metal], d = first ? 0 : .8, onUpdate = () => { this.need = true; }; gsap.to(p.metal.color, { r: t.c.r, g: t.c.g, b: t.c.b, duration: d, onUpdate }); gsap.to(p.metal, { metalness: t.m, roughness: t.r, duration: d }); }
    const u = p.uni; if (!u || !l.cloth) return;
    const { map, k } = KIND[l.cloth], w = await this.weave(map); if (p.look !== l) return; // a later choice has overtaken this one
    gsap.killTweensOf(u.wipe);
    if (!first) { u.tA.value = u.tB.value ?? w.t; u.nA.value = u.nB.value ?? w.n; u.cA.value.copy(u.cB.value); u.kA.value.copy(u.kB.value); } else { u.tA.value = w.t; u.nA.value = w.n; }
    u.tB.value = w.t; u.nB.value = w.n; u.cB.value.set(l.colour); u.kB.value.set(...k);
    if (first) u.wipe.value = 2; else gsap.fromTo(u.wipe, { value: -.03 }, { value: 1.03, duration: .95, ease: 'power2.inOut', onUpdate: () => { this.need = true; } });
    this.need = true;
  }

  size(w: number, h: number) { this.w = w; this.h = h; this.dpr = Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.6); this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; }
  place(f: Frame) { this.frame = f; if (this.i >= 0 && !this.tl?.isActive()) this.c.far = this.pose(this.view).far; this.need = true; }
  protected fit(i: number) { const [w, h, d] = PIECES[i].size, t = 2 * Math.tan(12 * RAD); return Math.max(h * 1.08 / this.frame.h, (w * .9 + d * .35) / (this.frame.w * this.w / this.h)) / t + d * .35; }
  protected pose(v: View, i = this.i) {
    const x = PIECES[i], far = this.fit(i), y = x.size[1] * .47, turn = { open: x.turn, front: 0, side: -90, back: -180, above: x.turn, near: x.near.turn }[v];
    if (v === 'near') return { turn, tilt: x.near.tilt, far: x.near.far * Math.max(1, .9 * this.h / this.w), x: x.near.at[0], y: x.near.at[1], z: x.near.at[2] };
    return { turn, tilt: v === 'above' ? 52 : v === 'open' ? 14 : 7, far: far * (v === 'above' ? 1.08 : 1), x: 0, y, z: 0 };
  }

  async show(i: number, l: Look, dir: number) {
    const mine = ++this.ticket, p = await this.piece(i); await this.dress(p, l, false); if (mine !== this.ticket) return false;
    this.tl?.progress(1); const old = this.live.get(this.i), first = !old; this.i = i; this.view = 'open'; this.spin = 0;
    const to = this.pose('open'), span = Math.tan(12 * RAD) * to.far * this.w / this.h + .55;
    p.group.visible = true; p.off = { x: first ? 0 : dir * span, turn: first ? -70 : dir * 95, fade: first ? 0 : 1 };
    await this.r.compileAsync(this.scene, this.cam); if (mine !== this.ticket) return false;
    const T = secs(first ? 1.7 : 1.35), n = Math.round((this.c.turn - to.turn) / 360) * 360;
    this.tl = gsap.timeline({ onUpdate: () => { this.need = true; }, onComplete: () => { for (const [k, q] of this.live) q.group.visible = k === this.i; this.need = true; } })
      .to(this.c, { ...to, turn: to.turn + n, duration: T, ease: 'power3.inOut' }, 0).to(p.off, { x: 0, turn: 0, duration: T, ease: 'power3.out' }, first ? 0 : T * .16).to(p.off, { fade: 1, duration: T * .6 }, 0);
    if (old && old !== p) this.tl.to(old.off, { x: -dir * span * 1.6, turn: -dir * 80, duration: T * .82, ease: 'power3.in' }, 0);
    return true;
  }
  /** Fetch a neighbour while nothing is happening. */
  async warm(i: number, l: Look) { const p = await this.piece(i); if (i !== this.i) await this.dress(p, l, false); }
  look(l: Look) { const p = this.live.get(this.i); if (p) void this.dress(p, l, true); }
  go(v: View) {
    if (this.i < 0) return; this.tl?.progress(1); this.view = v; this.spin = 0; const p = this.pose(v), n = Math.round((this.c.turn - p.turn) / 360) * 360;
    gsap.to(this.c, { ...p, turn: p.turn + n, duration: secs(1.25), ease: 'power3.inOut', overwrite: true, onUpdate: () => { this.need = true; } });
  }
  turnTo(deg: number) { gsap.killTweensOf(this.c, 'turn'); this.spin = 0; this.c.turn = deg; this.need = true; }
  hold(on: boolean) { this.held = on; if (on) { gsap.killTweensOf(this.c, 'turn,tilt'); this.spin = 0; } }
  drag(dx: number, dy: number) { const k = this.view === 'near' ? .12 : .34; this.c.turn += dx * k; this.c.tilt = Math.min(62, Math.max(1, this.c.tilt + dy * .16)); this.spin = dx * k; this.need = true; }
  point(x: number, y: number) { if (!calm()) { this.aim.x = x; this.aim.y = y; } }

  protected draw() {
    const f = this.frame, c = this.c, turn = c.turn + this.drift.x * 3, a = turn * RAD, e = Math.max(1, c.tilt + this.drift.y * 1.6) * RAD, x = c.x * Math.cos(a) + c.z * Math.sin(a), z = -c.x * Math.sin(a) + c.z * Math.cos(a);
    this.cam.position.set(x, c.y + Math.sin(e) * c.far, z + Math.cos(e) * c.far); this.cam.lookAt(x, c.y, z);
    for (const p of this.live.values()) if (p.group.visible) { p.group.rotation.y = (turn + p.off.turn) * RAD; p.group.position.x = p.off.x; for (const s of p.shades) s.uniforms.fade.value = p.off.fade; }
    this.cam.setViewOffset(this.w, this.h, (.5 - f.cx) * this.w, (.5 - f.cy) * this.h, this.w, this.h);
    this.r.render(this.scene, this.cam); this.onTurn(((-c.turn % 360) + 360) % 360);
  }
  protected tick = (_: number, dt: number) => {
    const e = 1 - Math.exp(-dt / 160), dx = this.aim.x - this.drift.x, dy = this.aim.y - this.drift.y;
    if (Math.abs(dx) + Math.abs(dy) > .002) { this.drift.x += dx * e; this.drift.y += dy * e; this.onDrift(this.drift.x, this.drift.y); this.need = true; }
    if (!this.held && Math.abs(this.spin) > .02) { if (calm()) this.spin = 0; this.c.turn += this.spin; this.spin *= Math.exp(-dt / 260); this.need = true; }
    if (!this.need || this.i < 0) return;
    this.need = false; this.draw();
    // slower graphics: draw fewer pixels rather than fewer frames
    if (++this.seen > 20 && dt < 200) { this.slow = this.slow * .92 + dt * .08; if (this.slow > 21 && this.dpr > 1) { this.dpr = Math.max(1, this.dpr - .2); this.slow = 16; this.r.setPixelRatio(this.dpr); this.r.setSize(this.w, this.h, false); this.need = true; } }
  };
}
const SPREAD: Record<string, number> = { pouf: 1.5, stool: 1.6, 'c-table': 1.7, nesting: 1.9, vase: .75 }; // width of the baked floor shadow, in metres
