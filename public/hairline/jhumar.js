/**
 * Jhumar: a two-tier crystal chandelier hung on a chain. A canopy, a chain of
 * links, an upper dome fringed with short drops, and a wide lower dome with a
 * collar. Twelve strands hang from its rim, each threaded with two beads and a
 * long crystal, with bead swags draped between them. The strand under the
 * pointer drops, and its neighbours follow it down less and later, round the
 * rim. The slider is the stagger, in ms.
 */
const {
  Cam, fit, proj, unproj, facing, circ, hull, open, poly, ringAt, run, seg,
  tween, tset, tval, tdone, mk, register, pointer, disposer,
} = HL;

const N = 12, R = 62, ZR = 70, ZT = 116, RT = 18;
const ZU = 124, RU = 32, ZUT = 148, RUT = 8, ZS = 178, RC = 13, NU = 10;
const LEN = (i) => (i % 2 ? 28 : 42) + (i % 4 === 0 ? 8 : 0);

/** A tapered solid between two circles: its silhouette and the crease along its upper rim's near half. */
function taper(P, front, r0, z0, r1, z1) {
  const lo = circ(r0, 48), hi = circ(r1, 48), inner = circ(Math.max(r1 - 2, 1), 48);
  return {
    sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))),
    crease: open(ringAt(P, run(inner, front), z1)),
  };
}

/** A crystal: a diamond of half-width w and height h, hung with its top at screen point t. */
const gem = (P, x, y, z, w, h) => {
  const t = P(x, y, z), m = P(x, y, z - h * 0.4), b = P(x, y, z - h);
  return poly([t, [m[0] + w, m[1]], b, [m[0] - w, m[1]]]);
};

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let stag = value;

  const C = Cam(45, 0.5, 1.2);
  fit(C, [[-R, -R, ZR - 112], [R, R, ZR - 112], [R, -R, ZR], [-R, R, ZR], [0, 0, ZS + 6]], 200, 166);
  const P = proj(C), front = facing(C);
  const paint = (d, cls, parent = g) => mk("path", { d, class: cls }, parent);

  const ang = (i) => (i / N) * Math.PI * 2 + Math.PI / N;
  const strands = [];
  for (let i = 0; i < N; i++) {
    const a = ang(i), x = Math.cos(a) * R, y = Math.sin(a) * R;
    strands.push({ i, a, x, y, near: x + y > 0, len: tween(LEN(i)) });
  }
  // the short drops round the upper dome: these never move
  const drops = [];
  for (let k = 0; k < NU; k++) {
    const a = (k / NU) * Math.PI * 2, x = Math.cos(a) * RU, y = Math.sin(a) * RU;
    drops.push({ x, y, near: x + y > 0, d: seg(P(x, y, ZU), P(x, y, ZU - 9)) + gem(P, x, y, ZU - 9, 1.8, 7) });
  }
  /** A swag of beads draped from one strand's knot to the next, sagging below the rim. */
  const swag = (s, t) => {
    const pts = [];
    for (let k = 0; k <= 10; k++) {
      const f = k / 10, a = s.a + (((t.a - s.a + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * f;
      pts.push(P(Math.cos(a) * (R + 1), Math.sin(a) * (R + 1), ZR - 3 - 10 * Math.sin(Math.PI * f)));
    }
    return open(pts);
  };

  const g = mk("g", {}, svg);
  // canopy, then the chain: links turning a quarter each, from the canopy to the upper dome
  const can = taper(P, front, RC, ZS, RC - 4, ZS + 6);
  paint(can.sil, "sil");
  paint(can.crease, "nf lo");
  let chain = "";
  for (let z = ZS - 2, k = 0; z > ZUT + 2; z -= 6, k++) {
    const pts = [];
    for (let j = 0; j < 16; j++) {
      const t = (j / 16) * Math.PI * 2, u = Math.cos(t) * 2.4, w = z - 3.5 + Math.sin(t) * 3.8;
      pts.push(k % 2 ? P(u * 0.7, u * 0.7, w) : P(u * 0.7, -u * 0.7, w));
    }
    chain += poly(pts);
  }
  paint(chain, "nf");

  const sorted = (list, near) => list.filter((s) => s.near === near).sort((a, b) => a.x + a.y - (b.x + b.y));
  const strandEl = (s, parent) => {
    s.line = paint("", "nf", parent);
    s.beads = paint("", "sil", parent);
  };
  // far side: upper drops, then the lower strands and their swags, all behind the domes
  for (const d of sorted(drops, false)) paint(d.d, "nf lo");
  const far = mk("g", {}, g);
  sorted(strands, false).forEach((s) => strandEl(s, far));
  // every swag starts on the far side; the ones between two near strands move in front of the dome below
  strands.forEach((s, i) => { s.swag = paint(swag(s, strands[(i + 1) % N]), "nf lo", far); });

  // the finial, then the lower dome and its collar, then the upper tier on top
  paint(seg(P(0, 0, ZR), P(0, 0, ZR - 40)), "nf");
  paint(taper(P, front, 2, ZR - 66, 7, ZR - 40).sil, "sil");
  paint(taper(P, front, R + 3, ZR - 5, R + 3, ZR).sil, "sil");
  const dome = taper(P, front, R, ZR, RT, ZT);
  paint(dome.sil, "sil");
  paint(dome.crease, "nf lo");
  paint(open(ringAt(P, run(circ(R - 14, 48), front), ZR + 10)), "nf lo");
  paint(seg(P(0, 0, ZT), P(0, 0, ZU)), "nf");
  const up = taper(P, front, RU, ZU, RUT, ZUT);
  paint(up.sil, "sil");
  paint(up.crease, "nf lo");
  for (const d of sorted(drops, true)) paint(d.d, "nf lo");

  const nearG = mk("g", {}, g);
  strands.forEach((s, i) => { if (s.near && strands[(i + 1) % N].near) nearG.appendChild(s.swag); });
  sorted(strands, true).forEach((s) => strandEl(s, nearG));

  /** A strand: a thread with two small beads on it and a long crystal at its end. */
  function drawStrand(s, now) {
    const L = tval(s.len, now), z = ZR - L;
    s.line.setAttribute("d", seg(P(s.x, s.y, ZR), P(s.x, s.y, z)));
    s.beads.setAttribute("d", gem(P, s.x, s.y, ZR - L * 0.3, 1.6, 4) + gem(P, s.x, s.y, ZR - L * 0.62, 2, 5) + gem(P, s.x, s.y, z, 3.4, 13));
  }

  const B = register(stage, (_dt, now) => {
    let moving = false;
    for (const s of strands) { drawStrand(s, now); if (!tdone(s.len, now)) moving = true; }
    return moving;
  });
  bag.add(B.unregister);

  // hit test on the rim's resting plane: the angle of the pointer round the stem picks the strand
  function hit([x, y]) {
    const [wx, wy] = unproj(C, x, y, ZR - 30);
    const d = Math.hypot(wx, wy);
    if (d < 18 || d > R * 1.7) return -1;
    let a = Math.atan2(wy, wx) - Math.PI / N;
    a = ((a % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    return Math.round((a / (Math.PI * 2)) * N) % N;
  }

  const REST = 2; // the nearest long strand is bright at rest
  let act = null;
  function setActive(a) {
    if (a === act) return;
    const now = performance.now(), from = a >= 0 ? a : REST;
    act = a;
    for (const s of strands) {
      const k = Math.min(Math.abs(s.i - from), N - Math.abs(s.i - from));
      const pull = a < 0 ? 0 : Math.max(0, 1 - k / 4) * 48;
      tset(s.len, LEN(s.i) + pull, now, k * stag);
      const on = s.i === (a >= 0 ? a : REST);
      s.line.classList.toggle("hi", on); s.beads.classList.toggle("hi", on);
    }
    read.textContent = a < 0 ? "rest" : "strand " + String(a + 1).padStart(2, "0");
    B.wake();
  }
  setActive(-1);

  bag.add(pointer(stage, { move: (p) => setActive(hit(p)), leave: () => setActive(-1) }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { stag = v; }, destroy: bag.dispose };
}

hairline({
  name: "jhumar",
  means: "A crystal chandelier on a chain: the strand under the pointer drops, and its neighbours follow it down in turn.",
  rules: [1, 2, 6, 9],
  range: [0, 45, 90],
  tour: [[200, 240], [120, 210], [290, 200], null],
  mount,
});
