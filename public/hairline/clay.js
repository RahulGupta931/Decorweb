/**
 * Clay: a pot on a potter's wheel. The wheel head sits on a rounded bench,
 * and on it a pot thrown from wet clay. The pointer is the potter's hand: the
 * height it rests at is where the wall swells, each ring of the pot easing out
 * or in on its own spring, so the belly slides up or down. The slider is how far it swells.
 */
const {
  Cam, fit, proj, facing, circ, rings, prism, hull, open, poly, ringAt, run, clamp,
  spring, stepS, mk, solid, put, register, pointer, disposer,
} = HL;

const ZW = 22, ZP = ZW + 6, H = 92, K = 13, R0 = 15, RIM = 15, SIG = 26, REST = 30;
const T = 78;

const at0 = (ring, cx, cy) => ring.map((q) => ({ ...q, u: q.u + cx, v: q.v + cy }));
function taper(P, front, r0, z0, r1, z1, cx = 0, cy = 0) {
  const lo = at0(circ(r0, 48), cx, cy), hi = at0(circ(r1, 48), cx, cy), inner = at0(circ(Math.max(r1 - 2, 1), 48), cx, cy);
  return { sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let swell = value;

  const C = Cam(45, 0.5, 1.6);
  fit(C, [[-T, -T, 0], [T, T, 0], [T, -T, 0], [-T, T, 0], [0, 0, ZP + H + 4], [-44, -44, ZP + 60], [44, 44, ZP + 60]], 200, 160);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  // the bench, the wheel head with its throwing rings, and a splash pan round it
  const [br, bi] = rings(-T, -T, T, T, 22, 2);
  put(solid(g), prism(P, front, br, bi, 0, 12));
  const pan = taper(P, front, 56, 12, 58, ZW - 2);
  mk("path", { d: pan.sil, class: "sil" }, g);
  mk("path", { d: open(ringAt(P, run(circ(55, 48), (q) => !front(q)), ZW - 2)), class: "nf lo" }, g);
  const head = taper(P, front, 44, ZW - 4, 46, ZP);
  mk("path", { d: head.sil, class: "sil" }, g);
  mk("path", { d: poly(ringAt(P, circ(30, 48), ZP)), class: "nf lo" }, g);
  mk("path", { d: poly(ringAt(P, circ(18, 48), ZP)), class: "nf lo" }, g);
  mk("path", { d: pan.crease, class: "nf" }, g);
  // two bat pins on the head
  [[34, -12], [-34, 12]].forEach(([x, y]) => mk("path", { d: poly(ringAt(P, at0(circ(2, 12), x, y), ZP)), class: "nf" }, g));

  // the pot: K rings up its height, each with its own spring for radius
  const sil = mk("path", { class: "sil" }, g);
  const mouth = mk("path", { class: "nf lo" }, g);
  const lip = mk("path", { class: "nf hi" }, g);
  const band = mk("path", { class: "nf hi" }, g);
  const throwing = mk("path", { class: "nf lo" }, g);
  let at = -1;
  const hz = (k) => (k / (K - 1)) * H;
  const shape = (hand, s) => {
    const out = [];
    for (let k = 0; k < K; k++) {
      const z = hz(k), base = R0 + (RIM - R0) * (z / H) + 7 * Math.sin(Math.PI * z / H);
      out.push(base + s * Math.exp(-((z - hand) ** 2) / (2 * SIG * SIG)));
    }
    return out;
  };
  const sp = shape(REST, swell).map((r) => spring(r, { k: 80, c: 15 }));

  function draw() {
    const pts = [];
    sp.forEach((s, k) => pts.push(...ringAt(P, circ(s.x, 40), ZP + hz(k))));
    sil.setAttribute("d", poly(hull(pts)));
    const rt = sp[K - 1].x;
    mouth.setAttribute("d", open(ringAt(P, run(circ(rt - 2, 40), (q) => !front(q)), ZP + H)));
    lip.setAttribute("d", open(ringAt(P, run(circ(rt - 1.2, 40), front), ZP + H)));
    // the throwing rings the fingers leave, on the near wall
    throwing.setAttribute("d", [2, 4, 6, 8, 10].map((k) => open(ringAt(P, run(circ(sp[k].x, 40), front), ZP + hz(k)))).join(""));
    // where the hand presses: a throwing line on the near wall
    if (at < 0) { band.setAttribute("d", ""); return; }
    const f = (at / H) * (K - 1), k = Math.min(Math.floor(f), K - 2), r = sp[k].x + (sp[k + 1].x - sp[k].x) * (f - k);
    band.setAttribute("d", open(ringAt(P, run(circ(r, 40), front), ZP + at)));
  }

  // the potter's tools on the bench: a water bowl, a wire cutter, a rib with its finger hole
  const bowl = taper(P, front, 8, 12, 12, 22, 60, 60);
  mk("path", { d: bowl.sil, class: "sil" }, g);
  mk("path", { d: poly(ringAt(P, at0(circ(9.6, 32), 60, 60), 19)), class: "nf lo" }, g);
  mk("path", { d: bowl.crease, class: "nf" }, g);
  const A = [-68, 68], Bw = [-46, 46], wire = [];
  for (let i = 0; i <= 12; i++) { const t = i / 12, o = 7 * Math.sin(Math.PI * t); wire.push(P(A[0] + (Bw[0] - A[0]) * t + o * 0.7, A[1] + (Bw[1] - A[1]) * t + o * 0.7, 12)); }
  mk("path", { d: open(wire), class: "nf" }, g);
  [A, Bw].forEach(([x, y]) => { const tg = taper(P, front, 2.4, 12, 2.4, 19, x, y); mk("path", { d: tg.sil, class: "sil" }, g); mk("path", { d: tg.crease, class: "nf" }, g); });
  const kid = (r, s) => circ(1, 28).map((q) => ({ ...q, u: 58 + (q.nu * 13 - q.nv * 6 * s) * 0.707 * r, v: -58 + (-q.nu * 13 - q.nv * 6 * s) * 0.707 * r }));
  mk("path", { d: poly(hull(ringAt(P, kid(1, 1), 12).concat(ringAt(P, kid(1, 1), 14)))), class: "sil" }, g);
  mk("path", { d: poly(ringAt(P, at0(circ(2.6, 14), 58, -58), 14)), class: "nf lo" }, g);

  const B = register(stage, (dt) => { let m = false; for (const s of sp) if (stepS(s, dt)) m = true; draw(); return m; });
  bag.add(B.unregister);

  const name = (h) => (h < H * 0.36 ? "low belly" : h < H * 0.64 ? "round" : "high belly");
  function hand(h, atRest) {
    shape(h, swell).forEach((r, k) => { sp[k].t = r; });
    at = atRest ? -1 : h;
    lip.classList.toggle("hi", atRest);
    read.textContent = atRest ? "rest" : name(h);
    B.wake();
  }
  hand(REST, true);

  // the hand's height, read along the pot's resting axis on screen
  const y0 = P(0, 0, ZP)[1], y1 = P(0, 0, ZP + H)[1], xc = P(0, 0, ZP)[0];
  bag.add(pointer(stage, {
    move: ([x, y]) => {
      if (Math.abs(x - xc) > 120) return hand(REST, true);
      hand(clamp(((y0 - y) / (y0 - y1)) * H, 6, H - 6), false);
    },
    leave: () => hand(REST, true),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { swell = v; }, destroy: bag.dispose };
}

hairline({
  name: "clay",
  means: "A pot on a potter's wheel: the height of the pointer is where the clay swells, so the belly rises or sinks with the hand.",
  rules: [1, 3, 8, 9],
  range: [8, 16, 24],
  tour: [[200, 100], [200, 190], [200, 140], null],
  mount,
});
