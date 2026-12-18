/**
 * Tables: an extending dining table. A thick top with a bevelled edge sits on
 * a carved apron and four turned legs; a runner, two candles and a bowl of
 * fruit stand down its middle, and a place setting (mat, plate, rim) waits at
 * every seat. The pointer pulls the table: the further out along its length it
 * goes, the longer the top runs, leaves showing as seams, and the settings
 * spread to seat 4, 6 or 8. The slider is how far out you must reach.
 */
const {
  Cam, fit, proj, unproj, facing, circ, rings, prism, rrect, hull, open, poly, ringAt, run, seg,
  tween, tset, tval, tdone, mk, solid, put, register, pointer, disposer,
} = HL;

const D = 34, ZT = 58, SEATS = { 4: 46, 6: 64, 8: 82 }, REST = 6;

/** A turned round piece centred on (cx, cy), from r0 at z0 to r1 at z1: its silhouette, and the near half of its top. */
function taper(P, front, cx, cy, r0, z0, r1, z1) {
  const sh = (ring) => ring.map((q) => ({ ...q, u: q.u + cx, v: q.v + cy }));
  const lo = sh(circ(r0, 32)), hi = sh(circ(r1, 32)), inner = sh(circ(Math.max(r1 - 1.2, 0.4), 32));
  return { sil: poly(hull(ringAt(P, lo, z0).concat(ringAt(P, hi, z1)))), crease: open(ringAt(P, run(inner, front), z1)) };
}

function mount({ stage, svg, read }, value) {
  const bag = disposer();
  let reach = value;

  const C = Cam(45, 0.5, 1.62);
  fit(C, [[-SEATS[8], -D, 0], [SEATS[8], D, 0], [SEATS[8], -D, 0], [-SEATS[8], D, 0], [0, 0, ZT + 26]], 200, 168);
  const P = proj(C), front = facing(C);

  const g = mk("g", {}, svg);
  const path = (cls) => mk("path", { class: cls }, g);

  // legs, far to near, each a foot, a shaft, a bead and a block; then the apron and the top over them
  const LEG = [[0, 3, 3, 3], [2, 3, 3, ZT - 22], [3.6, ZT - 22, 3.6, ZT - 19], [3.2, ZT - 19, 3.2, ZT - 12]];
  const legs = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([sx, sy]) => ({ sx, sy, parts: LEG.map(() => path("sil")), bead: path("nf lo") }));
  const apron = solid(g), apronPanel = path("nf lo"), top = solid(g), bevel = path("nf lo"), seams = path("nf");

  // the runner and the place settings lie on the top, under what stands on it
  const runner = path("nf lo dash");
  const settings = Array.from({ length: 8 }, () => ({ mat: path("nf lo"), plate: path("nf"), rim: path("nf lo") }));

  // the centrepiece: two candles and a fruit bowl, fixed at the middle
  const stand = [];
  for (const x of [-22, 22]) {
    const holder = taper(P, front, x, 0, 4, ZT, 2.6, ZT + 3), candle = taper(P, front, x, 0, 1.6, ZT + 3, 1.6, ZT + 18);
    stand.push([holder.sil, "sil"], [holder.crease, "nf lo"], [candle.sil, "sil"], [seg(P(x, 0, ZT + 18), P(x, 0, ZT + 22)), "nf"]);
  }
  const bowl = taper(P, front, 0, 0, 5, ZT, 11, ZT + 7);
  stand.push([bowl.sil, "sil"]);
  for (const [x, y, r] of [[-4, -3, 4.2], [3, -2, 4], [0, 3, 4.4], [-5, 3, 3.4], [5, 3, 3.6]]) {
    const f = [];
    for (let k = 0; k < 20; k++) { const t = (k / 20) * Math.PI * 2; f.push(P(x + Math.cos(t) * r * 0.62, y - Math.cos(t) * r * 0.62, ZT + 8 + r * 0.5 + Math.sin(t) * r * 0.75)); }
    stand.push([poly(f), "sil"]);
  }
  stand.push([bowl.crease, "nf lo"]);
  for (const [d, cls] of stand) mk("path", { d, class: cls }, g);

  const L = tween(SEATS[REST]);
  let seats = REST;

  function draw(now) {
    const l = tval(L, now);
    legs.forEach(({ sx, sy, parts, bead }) => {
      const x = sx * (l - 8), y = sy * (D - 7);
      LEG.forEach(([r0, z0, r1, z1], i) => parts[i].setAttribute("d", taper(P, front, x, y, r0 || 2.6, i ? z0 : 0, r1, z1).sil));
      bead.setAttribute("d", taper(P, front, x, y, 3.6, ZT - 22, 3.6, ZT - 19).crease);
    });
    const [ao, ai] = rings(-l + 4, -D + 4, l - 4, D - 4, 4, 1.4);
    put(apron, prism(P, front, ao, ai, ZT - 12, ZT - 4));
    const onFront = (r) => r.map((q) => P(q.u, D - 4, q.v)), onEnd = (r) => r.map((q) => P(l - 4, q.u, q.v));
    apronPanel.setAttribute("d", poly(onFront(rrect(-l + 12, ZT - 10, l - 12, ZT - 6, 2, 3))) + poly(onEnd(rrect(-D + 12, ZT - 10, D - 12, ZT - 6, 2, 3))));
    const [to, ti] = rings(-l, -D, l, D, 7, 2);
    put(top, prism(P, front, to, ti, ZT - 4, ZT));
    bevel.setAttribute("d", open(ringAt(P, run(to, front), ZT - 2)));
    // a leaf goes in at the middle for every two seats past four
    const xs = l > SEATS[4] + 1 ? (l > SEATS[6] + 1 ? [-(l - SEATS[4]) / 2 - 9, 0, (l - SEATS[4]) / 2 + 9] : [-(l - SEATS[4]), l - SEATS[4]]) : [];
    seams.setAttribute("d", xs.map((x) => seg(P(x, -D + 1, ZT), P(x, D - 1, ZT))).join(""));
    runner.setAttribute("d", poly(ringAt(P, rrect(-l + 18, -7, l - 18, 7, 2, 3), ZT)));
    // the settings spread along the current length: n a side
    const n = seats / 2, span = l - 22;
    settings.forEach((s, i) => {
      const side = i < 4 ? -1 : 1, k = i % 4;
      if (k >= n) { s.mat.setAttribute("d", ""); s.plate.setAttribute("d", ""); s.rim.setAttribute("d", ""); return; }
      const x = n === 1 ? 0 : -span + (2 * span * k) / (n - 1), y = side * (D - 12);
      s.mat.setAttribute("d", poly(ringAt(P, rrect(x - 10, y - 8, x + 10, y + 8, 2, 3), ZT)));
      const at = (r) => circ(r, 28).map((q) => ({ ...q, u: q.u + x, v: q.v + y }));
      s.plate.setAttribute("d", poly(ringAt(P, at(6.4), ZT)));
      s.rim.setAttribute("d", poly(ringAt(P, at(4.2), ZT)));
    });
    seams.classList.toggle("hi", seats > 4);
  }

  const B = register(stage, (_dt, now) => { draw(now); return !tdone(L, now); });
  bag.add(B.unregister);

  function pull(n, atRest) {
    seats = n;
    tset(L, SEATS[n], performance.now(), 0);
    read.textContent = atRest ? "rest" : n + " seats";
    B.wake();
  }
  pull(REST, true);

  // how far along the table's length the pointer is, read on its top
  bag.add(pointer(stage, {
    move: ([x, y]) => {
      const a = Math.abs(unproj(C, x, y, ZT)[0]);
      pull(a < reach * 0.55 ? 4 : a < reach ? 6 : 8, false);
    },
    leave: () => pull(REST, true),
  }));
  bag.add(() => svg.replaceChildren());

  return { set: (v) => { reach = v; }, destroy: bag.dispose };
}

hairline({
  name: "tables",
  means: "An extending dining table: pull the pointer out along it and the top runs longer, to seat four, six or eight.",
  rules: [1, 5, 6, 8],
  range: [50, 62, 76],
  tour: [[200, 165], [262, 196], [312, 222], null],
  mount,
});
