/**
 * Lamp: a table lamp on a rounded side table. A ginger-jar base with a collar,
 * a stem, a pleated drum shade with a finial, and a cord with its switch
 * running off the table's edge; two books and a small bowl keep it company.
 * Its light is a pool on the table top, drawn as a dashed ring: the pointer
 * drags the pool's edge out to where it is, on a spring, as far as the reach
 * the slider sets. The read-out says how far the light reaches.
 */
const {
  Cam, fit, proj, unproj, facing, circ, rings, prism, hull, open, poly, ringAt, run, seg, clamp,
  spring, stepS, mk, solid, put, register, pointer, disposer,
} = HL;

const T = 92, ZT = 12; // table half-size and top height
const ZB = ZT + 44, RS = 46, RST = 28, ZS0 = ZT + 98, ZS1 = ZT + 142, PLEATS = 22;
const REST = 38, MIN = 32;

/** A tapered round solid centred on (cx, cy): silhouette, and the crease along the near half of its top rim. */
function taper(P, front, r0, z0, r1, z1, cx = 0, cy = 0) {
  const sh = (r) => circ(r, 48).map((q) => ({ ...q, u: q.u + cx, v: q.v + cy }));
  return {
    sil: poly(hull(ringAt(P, sh(r0), z0).concat(ringAt(P, sh(r1), z1)))),
    crease: open(ringAt(P, run(sh(Math.max(r1 - 2, 1)), front), z1)),
  };
}

/** A turned body through [radius, height] rings, eased so the belly bulges instead of breaking. */
function turned(P, stack) {
  const pts = [];
  stack.forEach(([r1, h1], i) => {
    const [r0, h0] = stack[Math.max(i - 1, 0)];
    for (let k = i ? 1 : 6; k <= 6; k++) {
      const t = k / 6, e = r1 > r0 ? Math.sin((Math.PI * t) / 2) : 1 - Math.cos((Math.PI * t) / 2);
      pts.push(...ringAt(P, circ(r0 + (r1 - r0) * e, 40), h0 + (h1 - h0) * t));
    }
  });
  return poly(hull(pts));
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  const C = Cam(45, 0.5, 1.36);
  fit(C, [[-T, -T, 0], [T, T, 0], [T, -T, 0], [-T, T, 0], [0, 0, ZS1 + 12], [T, -40, -16]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const paint = (d, cls) => mk("path", { d, class: cls }, g);
  // the table: a rounded slab, with a dashed drop under its near corner
  const [ring, inner] = rings(-T, -T, T, T, 26, 2);
  paint(seg(P(T - 8, T - 8, 0), P(T - 8, T - 8, -18)), "nf dash");
  put(solid(g), prism(P, front, ring, inner, 0, ZT));

  // the cord: from the base across the top, over the right edge and down to a plug, with a switch on the way
  const along = (t) => [10 + (T - 10) * t, -10 - 46 * Math.sin((Math.PI * t) / 2) + 8 * Math.sin(Math.PI * t * 2)];
  const cord = [P(10, -10, ZT)];
  for (let k = 1; k <= 12; k++) cord.push(P(...along(k / 12), ZT));
  cord.push(P(T, -56, ZT - 2), P(T + 2, -56, -6));
  paint(open(cord), "nf");
  const [sx, sy] = along(0.55), [swr, swi] = rings(sx - 6, sy - 4, sx + 6, sy + 4, 3, 0.8);
  put(solid(g), prism(P, front, swr, swi, ZT, ZT + 4));
  const [plr, pli] = rings(T - 1, -60, T + 5, -52, 2, 0.6);
  put(solid(g), prism(P, front, plr, pli, -16, -6));

  // the pool of light on the table top, under everything that stands on it
  const pool = mk("path", { class: "nf dash hi" }, g);
  const glow = mk("path", { class: "nf lo" }, g);

  // left side: two books stacked a little askew, their page edges ruled
  for (const [x0, y0, x1, y1, z0, z1] of [[-82, 14, -40, 46, ZT, ZT + 8], [-78, 18, -46, 42, ZT + 8, ZT + 14]]) {
    const [br, bi] = rings(x0, y0, x1, y1, 2.5, 1);
    put(solid(g), prism(P, front, br, bi, z0, z1));
    paint([0.33, 0.66].map((f) => seg(P(x0 + 3, y1, z0 + (z1 - z0) * f), P(x1 - 3, y1, z0 + (z1 - z0) * f))).join(""), "nf lo");
  }
  // a small bowl at the back
  const bowl = taper(P, front, 8, ZT, 16, ZT + 10, 30, -66);
  paint(bowl.sil, "sil");
  paint(open(ringAt(P, run(circ(14, 40).map((q) => ({ ...q, u: q.u + 30, v: q.v - 66 })), (q) => !front(q)), ZT + 10)), "nf lo");

  // the lamp: ginger-jar base and collar, stem, pleated shade, finial
  paint(turned(P, [[14, ZT], [24, ZT + 16], [20, ZT + 34], [9, ZB]]), "sil");
  const collar = taper(P, front, 8, ZB, 8, ZB + 6);
  paint(collar.sil, "sil");
  paint(collar.crease, "nf lo");
  paint(seg(P(0, 0, ZB + 6), P(0, 0, ZS0 + 6)), "nf");
  paint(taper(P, front, 4, ZB + 30, 4, ZB + 36).sil, "sil");
  const shade = taper(P, front, RS, ZS0, RST, ZS1);
  paint(shade.sil, "sil");
  const lo = circ(RS, PLEATS), hi = circ(RST, PLEATS);
  paint(lo.map((q, k) => (front(q) && Math.abs(q.nu - q.nv) < 1.3 ? seg(P(q.u, q.v, ZS0 + 2), P(hi[k].u, hi[k].v, ZS1 - 2)) : "")).join(""), "nf lo");
  paint(shade.crease, "nf");
  paint(open(ringAt(P, run(circ(RS - 2, 48), front), ZS0 + 4)), "nf lo");
  paint(seg(P(0, 0, ZS1 - 6), P(0, 0, ZS1 + 4)), "nf");
  paint(taper(P, front, 1, ZS1 + 4, 4, ZS1 + 11).sil, "sil");

  const sp = spring(REST);
  const draw = () => {
    const r = sp.x;
    pool.setAttribute("d", poly(ringAt(P, circ(r, 64), ZT)));
    glow.setAttribute("d", poly(ringAt(P, circ(Math.max(MIN - 4, r * 0.62), 64), ZT)));
  };

  const B = register(stage, (dt) => { const m = stepS(sp, dt); draw(); return m; });
  bag.add(B.unregister);

  const name = (r) => (r < 44 ? "low" : r < 66 ? "warm" : "bright");
  function aim(r, atRest) {
    sp.t = r;
    read.textContent = atRest ? "rest" : name(r);
    B.wake();
  }
  read.textContent = "rest";

  bag.add(pointer(stage, {
    // the pool's edge goes to the pointer, read on the table's resting top
    move: ([x, y]) => {
      const [wx, wy] = unproj(C, x, y, ZT);
      aim(Math.round(clamp(Math.hypot(wx, wy), MIN, Math.min(reach, T - 6))));
    },
    leave: () => aim(REST, true),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { reach = v; }, destroy: bag.dispose };
}

hairline({
  name: "lamp",
  means: "A table lamp: its pool of light spreads across the table to meet the pointer.",
  rules: [1, 3, 8, 9],
  range: [60, 74, 86],
  tour: [[200, 250], [300, 200], [120, 170], null],
  mount,
});
