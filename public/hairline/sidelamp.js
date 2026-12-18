/**
 * Sidelamp: a bedside reading lamp on a nightstand. The nightstand stands on
 * four tapered legs under an overhanging top, with two drawers and their pulls
 * in front and a panel on its side; a book and a small clock sit at the back.
 * The lamp has a weighted base, a stem with a collar and an arm that swings
 * round it, carrying a vented dome. The arm turns to point the head at the
 * pointer, on a spring, and the spot of light it casts on the top follows.
 * The slider is the arm's reach.
 */
const {
  Cam, fit, proj, unproj, facing, circ, rings, prism, rrect, hull, open, poly, ringAt, run, seg, clamp,
  spring, stepS, mk, solid, put, register, pointer, disposer,
} = HL;

const W = 50, D = 40, ZL = 12, ZT = 60, ZP = ZT + 100, REST = 0.25, RREST = 36;

/** A tapered round solid centred on (cx, cy): silhouette and the crease along the near half of its top. */
function taper(P, front, cx, cy, r0, z0, r1, z1) {
  const sh = (ring) => ring.map((q) => ({ ...q, u: q.u + cx, v: q.v + cy }));
  const lo = sh(circ(r0, 40)), hi = sh(circ(r1, 40)), inner = sh(circ(Math.max(r1 - 1.6, 0.5), 40));
  return { sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  const C = Cam(45, 0.5, 1.36);
  fit(C, [[-W, -D, 0], [W, D, 0], [W, -D, 0], [-W, D, 0], [0, 0, ZP + 14], [-W, -D, ZP]], 200, 166);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const paint = (d, cls, parent = g) => mk("path", { d, class: cls }, parent);
  const box = (x0, y0, x1, y1, r, b, z0, z1) => { const [o, i] = rings(x0, y0, x1, y1, r, b); put(solid(g), prism(P, front, o, i, z0, z1)); };

  // legs, far ones first, then the carcase over their tops and the overhanging top board
  for (const [x, y] of [[-W + 7, -D + 7], [W - 7, -D + 7], [-W + 7, D - 7], [W - 7, D - 7]]) paint(taper(P, front, x, y, 2.4, 0, 3.6, ZL + 2).sil, "sil");
  box(-W, -D, W, D, 8, 2, ZL, ZT - 5);
  box(-W - 3, -D - 3, W + 3, D + 3, 11, 2, ZT - 5, ZT);

  // the front: two drawers, each with a pull; the side: a sunk panel
  const onFront = (r) => r.map((q) => P(q.u, D, q.v));
  const onSide = (r) => r.map((q) => P(W, q.u, q.v));
  for (const [z0, z1] of [[ZL + 4, ZL + 20], [ZL + 23, ZT - 9]]) {
    paint(poly(onFront(rrect(-W + 6, z0, W - 6, z1, 3, 5))), "nf lo");
    const m = (z0 + z1) / 2;
    paint(poly(onFront(rrect(-7, m - 1.6, 7, m + 1.6, 1.6, 4))), "nf");
  }
  paint(poly(onSide(rrect(-D + 7, ZL + 4, D - 7, ZT - 9, 4, 5))), "nf lo");

  // the spot of light, under everything that stands on the top
  const spot = mk("path", { class: "nf dash hi" }, g);

  // a book lying flat on the left, and a small clock at the back with its face to the front
  box(-W + 4, 4, -W + 24, D - 6, 2, 0.8, ZT, ZT + 5);
  paint(seg(P(-W + 6, D - 6, ZT + 2.5), P(-W + 22, D - 6, ZT + 2.5)), "nf lo");
  const cx = W - 16, cy = -D + 12, cz = ZT + 10;
  box(cx - 9, cy - 4, cx + 9, cy + 4, 4, 1, ZT, ZT + 19);
  const face = [];
  for (let k = 0; k < 32; k++) { const t = (k / 32) * Math.PI * 2; face.push(P(cx + Math.cos(t) * 6, cy + 4, cz + Math.sin(t) * 6)); }
  paint(poly(face), "nf");
  paint(seg(P(cx, cy + 4, cz), P(cx, cy + 4, cz + 4.5)) + seg(P(cx, cy + 4, cz), P(cx + 3.2, cy + 4, cz - 1)), "nf");

  // the lamp; the head is moved in front of the stem or behind it as the arm turns
  const behind = mk("g", {}, g);
  const base = taper(P, front, 0, 0, 18, ZT, 13, ZT + 7);
  paint(base.sil, "sil");
  paint(base.crease, "nf lo");
  paint(taper(P, front, 9, 6, 2.6, ZT + 6, 2.6, ZT + 9).sil, "sil");
  paint(seg(P(0, 0, ZT + 7), P(0, 0, ZP)), "nf");
  paint(taper(P, front, 0, 0, 3.4, ZT + 48, 3.4, ZT + 56).sil, "sil");
  const ahead = mk("g", {}, g);
  const head = mk("g", {}, behind);
  const arm = paint("", "nf", head);
  const knuckle = paint("", "sil", head);
  const dome = paint("", "sil", head);
  const vent = paint("", "nf lo", head);
  const mouth = paint("", "nf lo", head);

  const ang = spring(REST), rr = spring(RREST);
  const at = (r, x, y) => circ(r, 40).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
  function draw() {
    const a = ang.x, r = rr.x, hx = Math.cos(a) * r, hy = Math.sin(a) * r;
    (hx + hy > 0 ? ahead : behind).appendChild(head);
    arm.setAttribute("d", seg(P(0, 0, ZP), P(hx, hy, ZP)) + seg(P(0, 0, ZP), P(-hx * 0.18, -hy * 0.18, ZP)));
    knuckle.setAttribute("d", taper(P, front, 0, 0, 4, ZP - 3, 4, ZP + 3).sil);
    dome.setAttribute("d", taper(P, front, hx, hy, 19, ZP - 22, 6, ZP + 2).sil);
    vent.setAttribute("d", open(ringAt(P, run(at(11, hx, hy), front), ZP - 7)));
    mouth.setAttribute("d", open(ringAt(P, run(at(17.5, hx, hy), front), ZP - 17)));
    // the spot stays on the nightstand's top
    const sx = clamp(hx, -W + 18, W - 18), sy = clamp(hy, -D + 18, D - 18);
    spot.setAttribute("d", poly(ringAt(P, at(15, sx, sy), ZT)));
  }

  const B = register(stage, (dt) => { const m1 = stepS(ang, dt), m2 = stepS(rr, dt); draw(); return m1 || m2; });
  bag.add(B.unregister);

  const side = (a) => ["front", "left", "back", "right"][((Math.round((a - Math.PI / 4) / (Math.PI / 2)) % 4) + 4) % 4];
  function aim(a, r, atRest) {
    // turn the short way round
    let t = a; while (t - ang.x > Math.PI) t -= 2 * Math.PI; while (t - ang.x < -Math.PI) t += 2 * Math.PI;
    ang.t = t; rr.t = r;
    read.textContent = atRest ? "rest" : side(a);
    B.wake();
  }
  read.textContent = "rest";

  bag.add(pointer(stage, {
    move: ([x, y]) => {
      const [wx, wy] = unproj(C, x, y, ZT);
      aim(Math.atan2(wy, wx), clamp(Math.hypot(wx, wy), 22, reach), false);
    },
    leave: () => aim(REST, RREST, true),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { reach = v; }, destroy: bag.dispose };
}

hairline({
  name: "sidelamp",
  means: "A bedside reading lamp: its arm swings round to point the light at the pointer, and the spot follows on the nightstand.",
  rules: [1, 3, 6, 8],
  range: [32, 42, 50],
  tour: [[250, 200], [140, 170], [200, 130], null],
  mount,
});
