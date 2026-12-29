import * as THREE from 'three';
import { HDRLoader } from 'three/examples/jsm/loaders/HDRLoader.js';
import gsap from 'gsap';
import { Stage, calm } from './stage';
import { PIECES, type Look } from './pieces';

/* The home banner: a photographed room laid back onto its own floor and walls, so the camera can move in it, with one piece at a time standing in its sunlight.
   Photo, sun map and light come from one 360 photo (Lebombo, Greg Zaal, Poly Haven, CC0), mirrored. World: metres; the photo was taken at (0, EYE, 0) looking along -z. */
const EYE = 1.45, WALL = 2.707, SIDE = 2.021, LEFT = -2.75, SUN = new THREE.Vector3(-1.402, -1.188, -.677);
const HERE = new THREE.Vector3(.6, 0, -1.72), BLOCK = .2, GROW = 1.5; // where the piece stands, in the sun; the small vase is shown larger, on a plain block
const high = (i: number) => (PIECES[i].id === 'vase' ? BLOCK : 0);
/** The two pictures behind the canvas (hero-wide.webp, hero-tall.webp) were taken from exactly these cameras; ax and ay match their object-position.
    They are wider than nearly every screen, so only the sides are cropped and the piece and its name always fit. */
export const SHOTS = {
  wide: { ratio: 2.8, fov: 31, at: [.6, 1.02, .42], look: [.6, .47, -1.72], ax: .5, ay: 1 },
  tall: { ratio: 1.7, fov: 33, at: [.6, 1.02, .32], look: [.6, .47, -1.72], ax: .5, ay: 1 },
} as const;

const LIT = /* glsl */ `varying vec3 vW; uniform sampler2D sun; float lit() { return texture2D(sun, (vW.xz + vec2(${(SUN.x / -SUN.y).toFixed(4)}, ${(SUN.z / -SUN.y).toFixed(4)}) * vW.y - vec2(-2.5, -4.5)) / 5.).r; }`;
const WORLD = '#include <project_vertex>\nvW = (modelMatrix * vec4(transformed, 1.)).xyz;';
/** Sunlight reaches a material only where it came through the window in the photo. */
function sunlit(m: THREE.Material, sun: THREE.IUniform) {
  const before = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (s, r) => {
    before.call(m, s, r); s.uniforms.sun = sun;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', WORLD);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + LIT).replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
      { float day = lit(); reflectedLight.directDiffuse *= day; reflectedLight.directSpecular *= day;
      #ifdef USE_SHEEN
        sheenSpecularDirect *= day;
      #endif
      #ifdef USE_CLEARCOAT
        clearcoatSpecularDirect *= day;
      #endif
      }`);
  };
  m.customProgramCacheKey = () => key + 'sun'; m.needsUpdate = true;
}

export class Room extends Stage {
  private sun: THREE.IUniform = { value: null };
  private at: keyof typeof SHOTS = 'wide'; private sign?: THREE.Mesh;
  private turns = PIECES.map(x => ({ deg: x.turn }));
  private word = { t: { value: null as THREE.CanvasTexture | null }, tone: { value: new THREE.Color() }, up: { value: 0 } };
  private move?: gsap.core.Timeline; private font = 'sans-serif';
  private speed = 0;

  constructor(el: HTMLCanvasElement) {
    super(el, false);
    this.r.toneMappingExposure = .82; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFShadowMap;
    const l = new THREE.DirectionalLight(0xffe9cb, 3.4), at = new THREE.Vector3(.6, .2, -1.8), c = l.shadow.camera;
    l.target.position.copy(at); l.position.copy(at).addScaledVector(SUN.clone().normalize(), -4); l.castShadow = true; l.shadow.mapSize.set(2048, 2048); l.shadow.radius = 2.5; l.shadow.bias = -.0004; l.shadow.normalBias = .004;
    c.left = c.bottom = -1.5; c.right = c.top = 1.5; c.near = 1; c.far = 8; this.scene.add(l, l.target);
  }

  /** The room with its first piece: the picture behind the canvas already shows this, so nothing appears bit by bit. */
  async open(i: number, l: Look, small: boolean, font: string) {
    this.font = font;
    const [photo, sun, light] = await Promise.all([this.image(small ? 'room_s.webp' : 'room.webp'), new THREE.TextureLoader().loadAsync('/showroom/room_sun.webp'), new HDRLoader().loadAsync('/showroom/room.hdr'), document.fonts.load(`600 100px ${font}`), this.ready(i, l)]);
    sun.flipY = false; this.sun.value = sun; light.mapping = THREE.EquirectangularReflectionMapping; this.scene.environment = light; this.scene.environmentIntensity = .95;
    this.walls(photo); this.live.get(i)!.group.visible = true; this.paint(i, l);
    this.draw(); await this.r.compileAsync(this.scene, this.cam); this.i = i; this.need = true;
  }
  /** Fetch a piece and stand it in the room, unseen. */
  async ready(i: number, l: Look) {
    const p = await this.piece(i); if (p.group.userData.set) { if (i !== this.i) await this.dress(p, l, false); return p; }
    p.group.userData.set = true; p.group.position.copy(HERE).setY(high(i)); p.shades[1].uniforms.power.value = 0; // the room's own sun casts the long shadow
    if (high(i)) { p.shades[0].uniforms.power.value = 0; const b = new THREE.Mesh(new THREE.CylinderGeometry(.13, .13, BLOCK / GROW, 96), new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: .85 })); b.position.y = -BLOCK / GROW / 2 - .001; p.group.scale.setScalar(GROW); p.group.add(b); }
    p.group.traverse(o => { const m = o as THREE.Mesh; if (m.isMesh && !(m.material as THREE.ShaderMaterial).isShaderMaterial) { m.castShadow = m.receiveShadow = true; sunlit(m.material as THREE.Material, this.sun); } });
    await this.dress(p, l, false); return p;
  }
  /** The next piece slides in and the last one out: one side is the left of the room, the other is past the camera, as the window wall closes the right. */
  async bring(i: number, l: Look, dir: number) {
    const mine = ++this.ticket, p = await this.ready(i, l); if (mine !== this.ticket || i === this.i) return;
    this.move?.progress(1); const old = this.live.get(this.i)!, T = calm() ? .001 : 1.25, left = { x: -1.7, z: -1.9 }, front = { x: 2, z: .5 }, from = dir > 0 ? front : left, to = dir > 0 ? left : front, a = this.turns[this.i], b = this.turns[i];
    this.i = i; gsap.killTweensOf([a, b]); p.group.position.x = from.x; p.group.position.z = from.z; b.deg = PIECES[i].turn + dir * 150; p.group.visible = true;
    this.move = gsap.timeline({ onUpdate: () => { this.need = true; }, onComplete: () => { old.group.visible = false; this.need = true; } })
      .to(old.group.position, { ...to, duration: T * .8, ease: 'power3.in' }, 0).to(a, { deg: a.deg - dir * 90, duration: T * .8, ease: 'power3.in' }, 0).to(this.word.up, { value: -1, duration: T * .4, ease: 'power2.in' }, 0).add(() => this.paint(i, l), T * .42)
      .to(p.group.position, { x: HERE.x, z: HERE.z, duration: T, ease: 'power3.out' }, T * .35).to(b, { deg: PIECES[i].turn, duration: T * 1.1, ease: 'power3.out' }, T * .35).fromTo(this.word.up, { value: 1 }, { value: 0, duration: T * .8, ease: 'power3.out', immediateRender: false }, T * .45);
  }
  /** The piece's name, as large as the wall allows. */
  private paint(i: number, l: Look) {
    const e = document.createElement('canvas'), g = e.getContext('2d')!; e.width = 2048; e.height = 660; let px = 860; g.font = `600 ${px}px ${this.font}`; const text = PIECES[i].word.toUpperCase();
    px *= Math.min(1, 1980 / g.measureText(text).width); g.font = `600 ${px}px ${this.font}`; g.textAlign = 'center'; g.fillStyle = '#fff'; g.fillText(text, 1024, 640);
    this.word.t.value?.dispose(); const t = this.word.t.value = new THREE.CanvasTexture(e); t.anisotropy = 8; this.tint(l); this.need = true;
  }
  private tint(l: Look) { this.word.tone.value.set(l.colour).lerp(new THREE.Color('#8d7a5e'), .45); }

  private walls(photo: THREE.Texture) {
    const m = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: photo } }, vertexShader: 'varying vec3 vW; void main(){ vW = (modelMatrix * vec4(position, 1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `varying vec3 vW; uniform sampler2D t; void main(){ vec3 d = normalize(vW - vec3(0., ${EYE}, 0.)); gl_FragColor = vec4(texture2D(t, vec2((degrees(atan(d.x, -d.z)) + 78.) / 150., (degrees(asin(d.y)) + 72.) / 108.)).rgb, 1.); }` });
    this.lettering();
    const H = 2.75, near = 1, quad = (w: number, h: number, at: [number, number, number], turn: [number, number]) => { const q = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); q.position.set(...at); q.rotation.set(turn[0], turn[1], 0); this.scene.add(q); return q; }, W = SIDE - LEFT, D = WALL + near, x = (SIDE + LEFT) / 2, z = (near - WALL) / 2;
    const floor = quad(W, D, [x, 0, z], [-Math.PI / 2, 0]), back = quad(W, H, [x, H / 2, -WALL], [0, 0]); quad(W, D, [x, H, z], [Math.PI / 2, 0]); quad(D, H, [SIDE, H / 2, z], [0, -Math.PI / 2]); quad(D, H, [LEFT, H / 2, z], [0, Math.PI / 2]);
    for (const [q, shade] of [[floor, 0xbd9a74], [back, 0xbbb6ab]] as const) { // a piece in the sun puts the floor back to the colour it has out of the sun
      const s = new THREE.ShadowMaterial({ color: shade, opacity: .86, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      s.onBeforeCompile = v => { v.uniforms.sun = this.sun; v.vertexShader = v.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <project_vertex>', WORLD); v.fragmentShader = v.fragmentShader.replace('#include <common>', '#include <common>\n' + LIT).replace('( 1.0 - getShadowMask() )', '( 1.0 - getShadowMask() ) * lit()'); };
      const p = new THREE.Mesh(q.geometry, s); p.position.copy(q.position); p.rotation.copy(q.rotation); p.receiveShadow = true; p.renderOrder = -2; this.scene.add(p);
    }
  }

  /** Paint on the wall: it multiplies the photo, so the sunlight falls across the letters too. */
  private lettering() {
    const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.MultiplyBlending, premultipliedAlpha: true, uniforms: this.word, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 vUv; uniform sampler2D t; uniform vec3 tone; uniform float up; void main(){ vec2 q = vUv + vec2(0., up); float a = q.y < 0. || q.y > 1. ? 0. : texture2D(t, q).a; vec3 c = mix(vec3(1.), pow(tone, vec3(1. / 2.2)), a * .8); gl_FragColor = vec4(c, 1.); }' });
    const p = this.sign = new THREE.Mesh(new THREE.PlaneGeometry(2.35, 2.35 * 660 / 2048), m); p.renderOrder = -3; this.scene.add(p); this.frameOf(this.at);
  }

  frameOf(at: keyof typeof SHOTS) { this.at = at; const [k, y] = at === 'tall' ? [.62, .49] : [.9, .52]; this.sign?.scale.setScalar(k); this.sign?.position.set(HERE.x, y, -WALL + .004); this.need = true; }
  grab() { gsap.killTweensOf(this.turns[this.i]); this.speed = 0; }
  spinBy(dx: number) { this.speed = this.speed * .5 + dx * .22; this.turns[this.i].deg += dx * .45; this.need = true; }
  letGo() { if (Math.abs(this.speed) > .3) this.ease(this.turns[this.i].deg + this.speed * 16, 1.4); }
  /** One full turn, to show the piece from every side. */
  whirl() { this.ease(this.turns[this.i].deg + 360, 2.4, 'power2.inOut'); }
  private ease(deg: number, duration: number, ease = 'power3.out') { gsap.to(this.turns[this.i], { deg, duration: calm() ? .001 : duration, ease, overwrite: true, onUpdate: () => { this.need = true; } }); }

  protected draw() {
    const { ratio: k, fov, at, look, ax, ay } = SHOTS[this.at], W = Math.max(this.w, this.h * k), H = W / k, c = this.cam;
    c.fov = fov; c.aspect = k; c.position.set(at[0] + this.drift.x * .16, at[1] - this.drift.y * .07, at[2]); c.lookAt(look[0], look[1], look[2]);
    c.setViewOffset(W, H, (W - this.w) * ax, (H - this.h) * ay, this.w, this.h);
    for (const [i, p] of this.live) p.group.rotation.y = this.turns[i].deg * Math.PI / 180;
    this.r.render(this.scene, c);
  }
  dispose() { this.move?.kill(); gsap.killTweensOf(this.turns); this.word.t.value?.dispose(); super.dispose(); }
}
