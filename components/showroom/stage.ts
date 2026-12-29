import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import gsap from 'gsap';
import { PIECES, type Cloth, type Look, type Piece } from './pieces';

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
  hide: { map: 'velvet', k: [6, 0, .5, .02] }, // leather look; the .02 is what the shader knows it by
};
const NOISE = /* glsl */ `
float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float vn(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1,0,0)), f.x), mix(h3(i + vec3(0,1,0)), h3(i + vec3(1,1,0)), f.x), f.y), mix(mix(h3(i + vec3(0,0,1)), h3(i + vec3(1,0,1)), f.x), mix(h3(i + vec3(0,1,1)), h3(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fb(vec3 p) { return vn(p) * .5 + vn(p * 2.03 + 7.) * .3 + vn(p * 4.1 + 3.) * .2; }
vec3 v3(vec3 p) { return vec3(vn(p), vn(p + 17.3), vn(p + 41.7)) - .5; }`;
const PARS = /* glsl */ `
varying vec3 vP; varying vec3 vNo; varying float vAo; varying vec3 vT;
uniform sampler2D tA, nA, tB, nB; uniform vec3 cA, cB; uniform vec4 kA, kB; uniform vec2 span; uniform vec4 shot; uniform float wipe; uniform mat3 normalMatrix;
vec3 gN; vec3 gT; float gSheen; float gAo = 0.; // gAo: the least shade on surfaces that light up or lie behind glass
${NOISE}
void project(sampler2D t, sampler2D n, float s, float relief, vec3 q, vec3 dx, vec3 dy, vec3 N, vec3 w) {
  q *= s; dx *= s; dy *= s;
  gT = textureGrad(t, q.zy, dx.zy, dy.zy).rgb * w.x + textureGrad(t, q.xz, dx.xz, dy.xz).rgb * w.y + textureGrad(t, q.xy, dx.xy, dy.xy).rgb * w.z;
  vec2 a = textureGrad(n, q.zy, dx.zy, dy.zy).xy * 2. - 1., b = textureGrad(n, q.xz, dx.xz, dy.xz).xy * 2. - 1., c = textureGrad(n, q.xy, dx.xy, dy.xy).xy * 2. - 1.;
  gN = normalize(N + relief * (w.x * vec3(0., a.y, a.x) + w.y * vec3(b.x, 0., b.y) + w.z * vec3(c, 0.)));
}`;
function patch(m: THREE.MeshPhysicalMaterial, u: Uni, colour: string, after = '') {
  m.customProgramCacheKey = () => colour + after;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float ao; attribute vec3 tint; varying vec3 vP; varying vec3 vNo; varying float vAo; varying vec3 vT;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvP = position; vNo = normal; vT = tint; vAo = .26 + .74 * ao;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + PARS).replace('#include <map_fragment>', 'float rough = 1.;' + colour)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(roughness * rough, .05, 1.);')
      .replace('#include <normal_fragment_maps>', 'normal = normalize(normalMatrix * gN);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n' + after)
      .replace('#include <aomap_fragment>', /* glsl */ `float sh = max(vAo, gAo), occ = sh * mix(1., gT.b, .5);
        reflectedLight.indirectDiffuse *= occ; reflectedLight.indirectSpecular *= occ; reflectedLight.directDiffuse *= mix(.35, 1., smoothstep(.1, .75, sh)); reflectedLight.directSpecular *= sh;
        #ifdef USE_CLEARCOAT
          clearcoatSpecularIndirect *= occ; clearcoatSpecularDirect *= sh;
        #endif
        #ifdef USE_SHEEN
          sheenSpecularIndirect *= occ; sheenSpecularDirect *= sh;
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
    if (k.w > .05) { diffuseColor.rgb *= mix(1., pow(gT.r, 2.2) / .5, .85); rough = gT.g * k.z; } else { rough = k.z; gT = vec3(1.); if (k.w > .01) { diffuseColor.rgb *= .7 + .6 * fb(vP * 16.); gN = normalize(N0 + v3(vP * 900.) * .16); } }
    if (k.w > .5) diffuseColor.rgb *= 1. + .12 * sin(dot(vP, vec3(14., 18., 10.)) + 2. * sin(vP.y * 22. + vP.x * 12.)) * sin(dot(vP, vec3(-18., 12., 22.)) + 1.5 * sin(vP.z * 26.));`,
    'material.sheenColor = gSheen * (diffuseColor.rgb * .9 + .07);');
  return { m, u };
}
/** Glossy fired surfaces: the green and ivory table tops and the blue glaze, each slightly uneven in tone. */
const glossy = (a: string, b: string, wave: number, ripple: number, clearcoat = 1) => patch(new THREE.MeshPhysicalMaterial({ roughness: .5, clearcoat, clearcoatRoughness: .05, specularIntensity: .6 }), {}, /* glsl */ `
    float q1 = sin(vP.x * ${wave.toFixed(1)} + sin(vP.z * ${(wave * 1.4).toFixed(1)}) * 1.7 + sin(vP.x * ${(wave * 2.3).toFixed(1)}) * .6), q2 = sin(vP.z * ${(wave * 1.7).toFixed(1)} + q1 * 1.3);
    gT = vec3(1.); gN = normalize(normalize(vNo) + ${ripple.toFixed(3)} * vec3(q2, 0., q1)); diffuseColor.rgb = mix(vec3(${a}), vec3(${b}), smoothstep(-1., 1., q1 * .6 + q2 * .4) * smoothstep(.2, .95, vAo));`);

/* The pieces made in studio/range.py: every point carries its painted colour, and the mesh name says what it is made of.
   Each recipe starts from c (the colour) and may change it, the roughness (rough) and the relief (dn); p is the place on the piece in metres. */
type Surf = { p: THREE.MeshPhysicalMaterialParameters; c: string; after?: string };
const grain = (q: string, low: number) => `vec3 q = ${q}; float w = fb(vec3(q.x * 16., q.y * 1.6, q.z * 16.) + 2.), l = fb(vec3(q.x * 420., q.y * 9., q.z * 420.)); c *= mix(${low.toFixed(2)}, 1.2, smoothstep(.25, .75, .5 + .5 * sin(w * 46.) * .7 + (l - .5) * .9)); rough = .8 + .4 * l; dn = v3(vec3(q.x * 420., q.y * 9., q.z * 420.)) * .1;`;
const lit = (k: number) => `totalEmissiveRadiance += diffuseColor.rgb * vec3(1., .86, .66) * ${k.toFixed(2)};`;
const SURF: Record<string, Surf> = {
  gloss: { p: { roughness: .45, clearcoat: 1, clearcoatRoughness: .05 }, c: 'c *= .94 + .12 * fb(p * 45.);' },
  flora: { p: { roughness: .45, clearcoat: 1, clearcoatRoughness: .05 }, c: `vec2 q = abs(vec2(p.x, p.y - .1)); float d = min(.039 - q.x, .061 - q.y), e = fwidth(d) + 1e-5, on = 1. - smoothstep(.0005, .0005 + e, abs(d - .0047));
    for (int i = 0; i < 3; i++) { vec3 f = i == 0 ? vec3(.0265, .0485, .0075) : i == 1 ? vec3(.0145, .0515, .0048) : vec3(.0305, .0355, .0048); vec2 k = q - f.xy; float r = length(k), a = atan(k.y, k.x); on = max(on, smoothstep(0., e, f.z * (.55 + .45 * abs(cos(a * 2.5))) - r) * smoothstep(0., e, r - f.z * .22)); }
    c = mix(c, vec3(.028, .085, .342), on * step(.5, vNo.z));` },
  satin: { p: { roughness: .5 }, c: 'c *= .95 + .1 * fb(p * 60.);' },
  speck: { p: { roughness: .4, clearcoat: .5, clearcoatRoughness: .2 }, c: 'c *= mix(1., .5, smoothstep(.8, .86, vn(p * 620.))) * mix(1., .72, smoothstep(.84, .9, vn(p * 1100. + 9.)));' },
  streak: { p: { roughness: .42, clearcoat: 1, clearcoatRoughness: .08 }, c: 'float s = fb(vec3(p.x * 1250., p.y * 380., p.z * 1250.)); c *= mix(.74, 1.36, smoothstep(.28, .72, s)) * (.9 + .24 * fb(p * 60.)); dn = v3(p * 160.) * .05;' },
  clay: { p: { roughness: .92 }, c: 'c *= .8 + .4 * fb(p * 22.) + .16 * (vn(p * 900.) - .5); dn = v3(p * 1100.) * .22;' },
  stone: { p: { roughness: .95 }, c: 'c *= .62 + .7 * fb(p * 15.); c *= mix(1., .55, smoothstep(.72, .85, vn(p * 210.))); dn = v3(p * 260.) * .4 + v3(p * 700.) * .2;' },
  granite: { p: { roughness: .3, clearcoat: .5, clearcoatRoughness: .15 }, c: 'float s = vn(p * 260.) * .6 + vn(p * 560. + 4.) * .4; c *= mix(.3, 1.3, smoothstep(.27, .5, s)); c = mix(c, vec3(.55, .43, .24), smoothstep(.72, .85, vn(p * 330. + 30.)) * .7);' },
  wood: { p: { roughness: .5 }, c: grain('p', .62) },
  woodx: { p: { roughness: .55 }, c: grain('p.yxz * 2.6 + vec3(0., 0., .3)', 1.02) },
  tin: { p: { roughness: .3, metalness: 1 }, c: 'rough = .8 + .5 * fb(p * 90.);' },
  coat: { p: { roughness: .45 }, c: 'dn = v3(p * 1400.) * .05;' },
  iron: { p: { roughness: .55, metalness: .5 }, c: 'c *= .8 + .5 * fb(p * 120.); dn = v3(p * 260.) * .35;' },
  leather: { p: { roughness: .5, sheen: .25, sheenRoughness: .5 }, c: 'c *= .72 + .5 * fb(p * 70.); dn = v3(p * 1500.) * .32;' },
  resin: { p: { roughness: .3, clearcoat: 1, clearcoatRoughness: .03 }, c: 'float s = fb(p * 60. + v3(p * 45.) * 3.2); c = mix(c, vec3(.82, .84, .8), smoothstep(.46, .6, s)); c = mix(c, vec3(.62, .42, .16), smoothstep(.035, .0, abs(s - .47)) * .9);' },
  water: { p: { roughness: .08, clearcoat: 1, clearcoatRoughness: .02, transparent: true, opacity: .72 }, c: 'dn = v3(p * 28.) * .05;' },
  glass: { p: { roughness: .05, clearcoat: 1, clearcoatRoughness: .02, transparent: true, opacity: .16, depthWrite: false }, c: '' },
  seed: { p: { roughness: .7 }, c: 'vec3 g = vec3(atan(p.z, p.x) * .034, p.y, length(p.xz)) * 210., i = floor(g + .5 * vec3(mod(floor(g.y), 2.), 0., 0.)), f = fract(g + .5 * vec3(mod(floor(g.y), 2.), 0., 0.)) - .5; float e = length(f.xy); c *= mix(1.25, .22, smoothstep(.22, .55, e)) * (.6 + .8 * h3(i + 3.)); gAo = .9;' },
  mirror: { p: { roughness: .04, metalness: .25 }, c: 'float d = p.x * .8 + p.y; c *= 1.3 * mix(vec3(.40, .43, .44), vec3(.78, .80, .79), smoothstep(.0, 1., p.y / shot.w)) + .13 * smoothstep(.0, .02, sin(d / shot.w * 7.8 + 1.2) - .55) * smoothstep(.2, .6, p.y / shot.w); gAo = 1.;' },
  glow: { p: { roughness: .9 }, c: 'float a = atan(p.z, p.x); c *= .9 + .2 * vn(vec3(a * 90., p.y * 60., 1.)) * vn(vec3(a * 8., p.y * 900., 5.)); gAo = .9;', after: lit(.55) },
  bulb: { p: { roughness: .3 }, c: '', after: lit(1.3) },
  alab: { p: { roughness: .35, clearcoat: .6, clearcoatRoughness: .12 }, c: 'float s = fb(p * 24. + v3(p * 16.) * 2.4); c *= mix(vec3(.84, .69, .5), vec3(1.05), smoothstep(.3, .56, s)); c = mix(c, vec3(.42, .24, .1), smoothstep(.02, .0, abs(s - .44)) * .4);', after: lit(.6) },
  weave: { p: { roughness: .85 }, c: 'float a = atan(p.z, p.x) * 26., y = p.y * 175., k = mod(floor(a) + floor(y), 2.), u = fract(a) - .5, v = fract(y) - .5; float hi = k > .5 ? cos(u * 3.1) * (1. - v * v * 1.6) : cos(v * 3.1) * (1. - u * u * 1.6); c *= (.42 + .72 * hi) * (.7 + .6 * vn(k > .5 ? vec3(a * .3, y * 7., 2.) : vec3(a * 7., y * .3, 5.))); dn = v3(vec3(a * 5., y * 5., 0.)) * .3; ', after: lit(.12) },
  marble: { p: { roughness: .3, clearcoat: .8, clearcoatRoughness: .06 }, c: `vec3 w = p.zxy * 4. + p * 3. + v3(p * 26.) * .22; float a = abs(vn(w) - .5), b = abs(vn(w * 2.3 + v3(p * 60.) * .16 + 11.) - .5), g = abs(vn(w * 3.1 + 23.) - .5), big = smoothstep(.07, .0, a) * smoothstep(.3, .62, vn(p * 11. + 5.)), thin = max(smoothstep(.016, .0, b), smoothstep(.014, .0, g) * .7);
    if (c.r > .4) c = mix(c, vec3(.42, .42, .44), big * .34 + thin * .16); else if (c.r > c.b * 1.8) { c *= .55 + .9 * fb(p * 15.); c = mix(c, vec3(.30, .13, .05), big * .85); c = mix(c, vec3(.62, .44, .30), thin * .65); } else c = mix(c, vec3(.66), max(thin, smoothstep(.02, .0, a)) * .75);` },
  mosaic: { p: { roughness: .35, clearcoat: .8, clearcoatRoughness: .08 }, c: `if (vNo.y > .5) { vec2 g = p.xz / .058, i = floor(g), f = fract(g); if (mod(i.x + i.y, 2.) > .5) f.x = 1. - f.x; float d = min(1. - length(f - vec2(1., 0.)), 1. - length(f - vec2(0., 1.))), e = fwidth(length(g)) + .01;
    vec3 t = f.x > f.y ? vec3(.028, .085, .30) : vec3(.20, .34, .66); c = mix(c, t * (.8 + .4 * vn(p * 140.)), smoothstep(.02, .02 + e, d)); }` },
  grass: { p: { roughness: .8 }, c: 'vec2 g = vec2(p.x / .0115, p.y / .0062); float k = mod(floor(g.x), 2.), u = fract(g.x) - .5, v = fract(g.y + k * .5 + u * (k > .5 ? .5 : -.5)) - .5; c *= (.3 + .95 * sqrt(max(0., 1. - 3.4 * u * u)) * sqrt(max(0., 1. - 3.4 * v * v))) * (.7 + .65 * vn(vec3(floor(g.x) * 3., g.y * .9, 1.))); dn = vec3(u * .8, v * .8, 0.);' },
  wool: { p: { roughness: 1 }, c: 'c *= .5 + .8 * fb(p * 330.) + .25 * vn(p * 40.); dn = v3(p * 800.) * .5;' },
  plate: { p: { roughness: .4, clearcoat: 1, clearcoatRoughness: .05 }, c: '' },
};
/** The painted plates: the photo laid on the model, which leans back by 10 degrees (tilt(80, ..) in studio/furniture.py). */
const PLATE = 'float ci = .17365, si = .98481; vec3 k = vec3(p.x, p.y - shot.w, p.z); vec2 at = vec2(k.x, k.y * si + -k.z * ci); float up = dot(normalize(vNo), vec3(0., ci, si)); if (up > -.2) c = texture2D(tA, shot.xy + at * shot.z).rgb; else c = vec3(.80, .74, .62);';
function surface(kind: string, x: Piece, photo?: THREE.Texture) {
  const s = SURF[kind] ?? SURF.satin;
  return patch(new THREE.MeshPhysicalMaterial({ side: kind === 'glass' ? THREE.DoubleSide : THREE.FrontSide, ...s.p }), { tA: { value: photo ?? null }, shot: { value: new THREE.Vector4(...(x.shot ?? [0, 0, 0, x.size[1]])) } }, /* glsl */ `
    vec3 c = vT * vT, p = vP, dn = vec3(0.); ${kind === 'plate' ? PLATE : s.c} diffuseColor.rgb = c; gT = vec3(1.); gN = normalize(normalize(vNo) + dn);`, s.after);
}

/** A photographer's set: grey walls, a large softbox on the left, one overhead and a strip behind. */
function studio(r: THREE.WebGLRenderer) {
  const s = new THREE.Scene(), box = (w: number, h: number, at: [number, number, number], power: number) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xfffaf4).multiplyScalar(power), side: THREE.DoubleSide })); m.position.set(...at); m.lookAt(0, .3, 0); s.add(m); };
  s.add(new THREE.Mesh(new THREE.SphereGeometry(12, 32, 16), new THREE.MeshBasicMaterial({ color: new THREE.Color(.27, .262, .25), side: THREE.BackSide })));
  const floor = new THREE.Mesh(new THREE.CircleGeometry(9, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(.44, .41, .37) })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1; s.add(floor);
  box(5, 4.5, [-6.5, 3.6, 2.4], 8); box(5, 5, [0, 7.5, 0], 2.6); box(1.2, 6, [6.5, 3, -3.5], 6); box(2.4, 4, [6, 2, 5], .9);
  const p = new THREE.PMREMGenerator(r), t = p.fromScene(s, .03).texture; p.dispose(); return t;
}
const METAL = { gold: { c: new THREE.Color(.62, .42, .19), m: 1, r: .32 }, black: { c: new THREE.Color(.028, .027, .026), m: .2, r: .42 } };
const TOUCH = { brushed: { m: 1, r: .3 }, coat: { m: 0, r: .46 } }; // metal in the colour of the finish

export type Held = { group: THREE.Group; uni?: Uni; metal: THREE.MeshStandardMaterial; shades: THREE.ShaderMaterial[]; maps: THREE.Texture[]; off: { x: number; turn: number; fade: number }; look?: Look };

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
  protected extra = 0;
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
      const inner = new THREE.Group(), metal = new THREE.MeshStandardMaterial(); const maps = [sh]; let uni: Uni | undefined, lo = 9, hi = -9;
      g.scene.updateMatrixWorld(true);
      const meshes: THREE.Mesh[] = []; g.scene.traverse(o => { if ((o as THREE.Mesh).isMesh) meshes.push(o as THREE.Mesh); });
      for (const src of meshes) {
        const a = src.geometry.attributes, n = a.position.count, P = new Float32Array(n * 3), N = new Float32Array(n * 3), O = new Float32Array(n), v = new THREE.Vector3(), nm = new THREE.Matrix3().getNormalMatrix(src.matrixWorld), kind = `${src.name} ${src.parent?.name}`, painted = a.color?.itemSize === 4, T = new Float32Array(painted ? n * 3 : 0);
        for (let k = 0; k < n; k++) {
          v.fromBufferAttribute(a.position, k).applyMatrix4(src.matrixWorld).toArray(P, k * 3); lo = Math.min(lo, v.x + v.y * .35); hi = Math.max(hi, v.x + v.y * .35);
          v.fromBufferAttribute(a.normal, k).applyMatrix3(nm).normalize().toArray(N, k * 3); O[k] = !a.color ? 1 : painted ? a.color.getW(k) : a.color.getX(k); if (painted) { T[k * 3] = a.color.getX(k); T[k * 3 + 1] = a.color.getY(k); T[k * 3 + 2] = a.color.getZ(k); }
        }
        const geo = new THREE.BufferGeometry(); geo.setIndex(src.geometry.index); geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(N, 3)); geo.setAttribute('ao', new THREE.BufferAttribute(O, 1)); if (painted) geo.setAttribute('tint', new THREE.BufferAttribute(T, 3));
        let mat: THREE.Material = metal; const made = kind.match(/\bs_([a-z]+)/)?.[1];
        if (made) mat = surface(made, x, made === 'plate' ? await this.image(x.id === 'plate' ? 'plate.webp' : `../images/${x.p!.slug}-1.webp`).then(t => { t.colorSpace = THREE.SRGBColorSpace; maps.push(t); return t; }) : undefined);
        else if (/cloth|paint/.test(kind)) { const c = clothMaterial(); mat = c.m; uni = c.u; }
        else if (/enamel/.test(kind)) mat = glossy('.004, .022, .015', '.028, .10, .068', 13, .02, .55);
        else if (/ivory/.test(kind)) mat = glossy('.66, .62, .53', '.84, .80, .71', 11, .01);
        else if (/glaze/.test(kind)) mat = glossy('.002, .010, .15', '.004, .026, .44', 9, 0);
        else if (/foot/.test(kind)) mat = new THREE.MeshStandardMaterial({ color: 0xe6e3db, roughness: .7 });
        inner.add(new THREE.Mesh(geo, mat));
      }
      uni?.span.value.set(lo - .01, hi + .01);
      const S = x.floor, shades = [[1, .8, 0, 2.6], [1.2, .4, .06, 5]].map(([k, power, shift, blur]) => {
        const s = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: sh }, fade: { value: 1 }, power: { value: power }, blur: { value: blur } }, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
          fragmentShader: 'varying vec2 vUv; uniform sampler2D t; uniform float fade, power, blur; void main(){ vec2 e = smoothstep(0., .12, vUv) * smoothstep(0., .12, 1. - vUv); gl_FragColor = vec4(.17, .11, .07, max(0., .96 - texture2D(t, vUv, blur).r) * power * fade * e.x * e.y); }' });
        const p = new THREE.Mesh(new THREE.PlaneGeometry(S * k, S * k), s); p.rotation.x = -Math.PI / 2; p.position.set(shift * S, .0005, -shift * S * .6); p.renderOrder = -1; inner.add(p); return s;
      });
      const group = new THREE.Group(); group.add(inner); group.visible = false; this.scene.add(group);
      const held: Held = { group, uni, metal, shades, maps, off: { x: 0, turn: 0, fade: 1 } }; this.live.set(i, held); return held;
    });
  }
  protected async dress(p: Held, l: Look, sweep: boolean) {
    if (p.look === l) return; p.look = l; const first = !sweep || calm();
    if (l.metal) { const t = l.metal in TOUCH ? { c: new THREE.Color(l.colour), ...TOUCH[l.metal as 'coat'] } : METAL[l.metal as 'gold'], d = first ? 0 : .8, onUpdate = () => { this.need = true; }; gsap.to(p.metal.color, { r: t.c.r, g: t.c.g, b: t.c.b, duration: d, onUpdate }); gsap.to(p.metal, { metalness: t.m, roughness: t.r, duration: d }); }
    const u = p.uni; if (!u || !l.cloth) return;
    const { map, k } = KIND[l.cloth], w = await this.weave(map); if (p.look !== l) return; // a later choice has overtaken this one
    gsap.killTweensOf(u.wipe);
    if (!first) { u.tA.value = u.tB.value ?? w.t; u.nA.value = u.nB.value ?? w.n; u.cA.value.copy(u.cB.value); u.kA.value.copy(u.kB.value); } else { u.tA.value = w.t; u.nA.value = w.n; }
    u.tB.value = w.t; u.nB.value = w.n; u.cB.value.set(l.colour); u.kB.value.set(...k);
    if (first) u.wipe.value = 2; else gsap.fromTo(u.wipe, { value: -.03 }, { value: 1.03, duration: .95, ease: 'power2.inOut', onUpdate: () => { this.need = true; } });
    this.need = true;
  }

  size(w: number, h: number) { this.w = w; this.h = h; this.dpr = Math.min(devicePixelRatio || 1, w < 700 ? 2 : 1.6); this.r.setPixelRatio(this.dpr); this.r.setSize(w, h, false); this.cam.aspect = w / h; }
  place(f: Frame) { this.frame = f; if (this.row.length) return this.slide(this.spot); if (this.i >= 0 && !this.tl?.isActive()) this.c.far = this.pose(this.view).far; this.need = true; }
  protected fit(i: number) { const [w, h, d] = PIECES[i].size, t = 2 * Math.tan(12 * RAD); return Math.max(h * 1.08 / this.frame.h, (w * .9 + d * .35) / (this.frame.w * this.w / this.h)) / t + d * .35; }
  protected pose(v: View, i = this.i) {
    const x = PIECES[i], far = this.fit(i), y = x.size[1] * .47, turn = { open: x.turn, front: 0, side: -90, back: -180, above: x.turn, near: x.near.turn }[v];
    if (v === 'near') return { turn, tilt: x.near.tilt, far: x.near.far * Math.max(1, .9 * this.h / this.w), x: x.near.at[0], y: x.near.at[1], z: x.near.at[2] };
    return { turn, tilt: v === 'above' ? 52 : v === 'open' ? 14 : 7, far: far * (v === 'above' ? 1.08 : 1), x: 0, y, z: 0 };
  }

  async show(i: number, l: Look, dir: number) {
    const mine = ++this.ticket, p = await this.piece(i); await this.dress(p, l, false); if (mine !== this.ticket) return false;
    this.tl?.progress(1); const old = this.live.get(this.i), first = !old; this.i = i; this.view = 'open'; this.spin = 0;
    const to = this.pose('open'), span = Math.tan(12 * RAD) * to.far * this.w / this.h + PIECES[i].size[0] * 1.1;
    p.group.visible = true; p.off = { x: first ? 0 : dir * span, turn: first ? -70 : dir * 95, fade: first ? 0 : 1 };
    await this.r.compileAsync(this.scene, this.cam); if (mine !== this.ticket) return false;
    const T = secs(first ? 1.7 : 1.35), n = Math.round((this.c.turn - to.turn) / 360) * 360;
    this.tl = gsap.timeline({ onUpdate: () => { this.need = true; }, onComplete: () => { for (const [k, q] of this.live) q.group.visible = k === this.i; this.trim(); this.need = true; } })
      .to(this.c, { ...to, turn: to.turn + n, duration: T, ease: 'power3.inOut' }, 0).to(p.off, { x: 0, turn: 0, duration: T, ease: 'power3.out' }, first ? 0 : T * .16).to(p.off, { fade: 1, duration: T * .6 }, 0);
    if (old && old !== p) this.tl.to(old.off, { x: -dir * span * 1.6, turn: -dir * 80, duration: T * .82, ease: 'power3.in' }, 0);
    return true;
  }
  /** Let go of the pieces seen longest ago, so that browsing them all does not fill the memory of a phone. */
  protected trim() {
    const now = this.live.get(this.i)!; this.live.delete(this.i); this.live.set(this.i, now);
    for (const [k, q] of this.live) {
      if (this.live.size <= 14) return;
      this.live.delete(k); this.pieces.delete(k); this.scene.remove(q.group); q.maps.forEach(t => t.dispose());
      q.group.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); } });
    }
  }
  /** Fetch a neighbour while nothing is happening. */
  async warm(i: number, l: Look) { const p = await this.piece(i); if (i !== this.i) await this.dress(p, l, false); }
  look(l: Look) { const p = this.live.get(this.i); if (p) void this.dress(p, l, true); }
  go(v: View) {
    if (this.i < 0) return; this.tl?.progress(1); this.view = v; this.spin = 0; const p = this.pose(v), n = Math.round((this.c.turn - p.turn) / 360) * 360;
    gsap.to(this.c, { ...p, turn: p.turn + n, duration: secs(1.25), ease: 'power3.inOut', overwrite: true, onUpdate: () => { this.need = true; } });
  }
  /* The home page: several pieces in a row, moved only by the scroll. Each stands at its own framed size, so a mug fills the stage as a table does. */
  protected row: { i: number; p: Held }[] = []; protected spot = .5;
  async reel(ix: number[], looks: Look[]) {
    const row = await Promise.all(ix.map(async (i, k) => { const p = await this.piece(i); await this.dress(p, looks[k], false); p.group.visible = true; return { i, p }; }));
    this.i = ix[0]; this.row = row; await this.r.compileAsync(this.scene, this.cam); this.slide(this.spot);
  }
  /** v: 0 to 1 is the first piece, 1 to 2 the second; around a whole number one leaves and the next comes in. deg turns whichever is there. */
  slide(v: number, deg = this.extra) {
    this.spot = v; this.extra = deg; const row = this.row; if (!row.length) return;
    const a = Math.min(row.length - 1, Math.max(0, Math.round(v) - 1)), b = Math.min(row.length - 1, a + 1), u = Math.min(1, Math.max(0, (v - a - 1 + .2) / .4)), t = a === b ? 0 : u * u * (3 - 2 * u);
    const at = row.map(x => this.pose('open', x.i)), F = at[0].far, y = row.map((_, k) => at[k].y * F / at[k].far), out = Math.tan(12 * RAD) * F * this.w / this.h * (1 + Math.abs(this.frame.cx - .5) * 2) + F * .22;
    this.i = row[t < .5 ? a : b].i; Object.assign(this.c, { turn: 0, tilt: 14, far: F, x: 0, z: 0, y: y[a] + (y[b] - y[a]) * t });
    row.forEach(({ p }, k) => { p.group.visible = k === a ? t < 1 : k === b && t > 0; p.group.scale.setScalar(F / at[k].far); p.off = { x: k === a ? -t * out : (1 - t) * out, turn: at[k].turn, fade: 1 }; });
    this.need = true;
  }
  turnTo(deg: number) { gsap.killTweensOf(this.c, 'turn'); this.spin = 0; this.c.turn = deg; this.need = true; }
  hold(on: boolean) { this.held = on; if (on) { gsap.killTweensOf(this.c, 'turn,tilt'); this.spin = 0; } }
  drag(dx: number, dy: number) { const k = this.view === 'near' ? .12 : .34; this.c.turn += dx * k; this.c.tilt = Math.min(62, Math.max(1, this.c.tilt + dy * .16)); this.spin = dx * k; this.need = true; }
  point(x: number, y: number) { if (!calm()) { this.aim.x = x; this.aim.y = y; } }

  protected draw() {
    const f = this.frame, c = this.c, turn = c.turn + this.extra + this.drift.x * 3, a = turn * RAD, e = Math.max(1, c.tilt + this.drift.y * 1.6) * RAD, x = c.x * Math.cos(a) + c.z * Math.sin(a), z = -c.x * Math.sin(a) + c.z * Math.cos(a);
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
