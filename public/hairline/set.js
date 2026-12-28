/**
 * The set: every figure a collection, a step or a contact line needs and that has no file of its own.
 * Each is drawn by one function from three springs: x and y lean towards the pointer (-1 to 1), n is how near
 * it is to acting (0 at rest, 1 under the pointer). Same engine and strokes as the other figures.
 * To add one: figure(name, what it shows, scale, [box corners], draw).
 */
const { Cam, fit, proj, facing, rings, rrect, prism, hull, poly, open, seg, clamp, spring, stepS, mk, register, pointer, disposer } = HL;

const D = Math.PI / 180, H = Math.SQRT1_2;
/** A point on a circle by its angle on screen: 0 right, 90 nearest, 180 left, 270 farthest. */
const on = (deg, r, z, ox = 0, oy = 0) => { const c = Math.cos(deg * D) * r, s = Math.sin(deg * D) * r; return [ox + (c + s) * H, oy + (s - c) * H, z]; };
const arc = (r, z, a0, a1, ox, oy) => { const n = Math.max(2, Math.ceil(Math.abs(a1 - a0) / 9)); return Array.from({ length: n + 1 }, (_, i) => on(a0 + ((a1 - a0) * i) / n, r, z, ox, oy)); };

function figure(name, means, S, box, draw) {
  function mount({ stage, svg, read }, value) {
    const bag = disposer(), C = Cam(45, 0.5, S), g = mk("g", {}, svg);
    let gain = value, k = 0;
    fit(C, box, 200, 160);
    const P0 = proj(C), front = facing(C), els = [];
    const sx = spring(0, { k: 60, c: 11 }), sy = spring(0, { k: 60, c: 11 }), sn = spring(0, { k: 90, c: 16 });
    const pen = {
      swing: null, // [lean x, lean y, pivot height]: everything drawn while it is set hangs from the pivot
      P: ([x, y, z]) => { const w = pen.swing; return w ? P0(x + w[0] * (w[2] - z), y + w[1] * (w[2] - z), z) : P0(x, y, z); },
      add(d, cls) { const e = (els[k] ??= mk("path", {}, g)); k++; e.setAttribute("d", d); if (e.getAttribute("class") !== cls) e.setAttribute("class", cls); },
      line(pts, cls = "nf") { pen.add(open(pts.map(pen.P)), cls); },
      shape(pts, cls = "nf lo") { pen.add(poly(pts.map(pen.P)), cls); },
      ring(r, z, cls = "nf lo", a0 = 0, a1 = 360, ox, oy) { pen.line(arc(r, z, a0, a1, ox, oy), cls); },
      /** A turned solid from its profile, bottom to top. mouth: it is open, so its far rim shows. */
      lathe(prof, { ox = 0, oy = 0, mouth = false, cls = "sil" } = {}) {
        const [r0, z0] = prof[0], [r1, z1] = prof[prof.length - 1];
        const side = (a) => prof.map(([r, z]) => on(a, r, z, ox, oy));
        pen.shape([...side(0).reverse(), ...arc(r0, z0, 0, 180, ox, oy), ...side(180), ...arc(r1, z1, 180, 360, ox, oy)], cls);
        if (mouth) pen.ring(r1 - 3, z1 - 1, "nf lo", 0, 360, ox, oy);
        pen.ring(r1, z1, "nf", 0, 180, ox, oy);
      },
      box(x0, y0, x1, y1, z0, z1, r = 5, b = 1.4) {
        const [o, i] = rings(x0, y0, x1, y1, r, b), w = pen.swing ?? [0, 0, 0], s = prism((x, y, z) => pen.P([x, y, z]), front, o, i, z0, z1);
        pen.add(s.sil, "sil"); pen.add(s.crease, "nf lo");
      },
      /** A plate standing up, its face towards the lower left: ring is [x, z] points, from depth y0 to its face y1. */
      slab(ring, y0, y1, cls = "sil") {
        pen.add(poly(hull([...ring.map(([x, z]) => pen.P([x, y0, z])), ...ring.map(([x, z]) => pen.P([x, y1, z]))])), cls);
        pen.shape(ring.map(([x, z]) => [x, y1, z]), "nf lo");
      },
      /** A round bar along points, r wide on screen; r may be a function of 0..1 along it. */
      tube(pts, r, cls = "sil") {
        const q = pts.map(pen.P), R = typeof r === "function" ? r : () => r, a = [], b = [];
        q.forEach((p, i) => {
          const m = q[Math.max(0, i - 1)], n = q[Math.min(q.length - 1, i + 1)], l = Math.hypot(n[0] - m[0], n[1] - m[1]) || 1, w = R(i / (q.length - 1));
          const u = [(n[0] - m[0]) / l, (n[1] - m[1]) / l], cap = i === 0 ? -w * .6 : i === q.length - 1 ? w * .6 : 0;
          a.push([p[0] - u[1] * w + u[0] * cap, p[1] + u[0] * w + u[1] * cap]); b.unshift([p[0] + u[1] * w + u[0] * cap, p[1] - u[0] * w + u[1] * cap]);
        });
        pen.add(poly([...a, ...b]), cls);
      },
      /** A ball, as a circle on screen. */
      ball(p, r, cls = "sil") { const [x, y] = pen.P(p); pen.add(poly(Array.from({ length: 40 }, (_, i) => [x + Math.cos(i * 9 * D) * r, y + Math.sin(i * 9 * D) * r])), cls); },
    };
    const paint = () => { k = 0; pen.swing = null; draw(pen, sx.x, sy.x, sn.x); };
    const B = register(stage, (dt) => { const a = stepS(sx, dt), b = stepS(sy, dt), c = stepS(sn, dt); paint(); return a || b || c; });
    bag.add(B.unregister);
    const aim = (x, y, n) => { sx.t = x * gain; sy.t = y * gain; sn.t = n * gain; read.textContent = n ? name : "rest"; B.wake(); };
    paint(); aim(0, 0, 0);
    bag.add(pointer(stage, { move: ([x, y]) => aim(clamp((x - 200) / 140, -1, 1), clamp((y - 160) / 120, -1, 1), 1), leave: () => aim(0, 0, 0) }));
    bag.add(() => svg.replaceChildren());
    return { set: (v) => { gain = v; }, destroy: bag.dispose };
  }
  hairline({ name, means, rules: [1, 4, 5, 9], range: [0.5, 1, 1.3], tour: [[120, 110], [270, 200], [200, 60], null], mount });
}

const rr = (x0, z0, x1, z1, r = 8) => rrect(x0, z0, x1, z1, r, 5).map((q) => [q.u, q.v]);
const disc = (cx, cz, r) => Array.from({ length: 36 }, (_, i) => [cx + Math.cos(i * 10 * D) * r, cz + Math.sin(i * 10 * D) * r]);
const face = (ring, y) => ring.map(([x, z]) => [x, y, z]);
/** A leaf from a root: rises, then bends towards (az), leaning with the pointer. */
const leaf = (p, ox, oy, z, az, reach, h, x, w = 6) => p.tube([0, .25, .5, .75, 1].map((t) => [ox + Math.cos(az) * reach * t * t + x * 14 * t, oy + Math.sin(az) * reach * t * t - x * 14 * t, z + h * t * (1.35 - .35 * t)]), (t) => w * Math.sin(Math.PI * (.12 + .86 * t)) + .3);

/* ---------- lighting ---------- */
figure("pendant", "A dome pendant on its cord; it swings towards the pointer.", 1.5, [[-52, -52, 40], [52, 52, 40], [52, -52, 60], [-52, 52, 60], [0, 0, 178]], (p, x, y) => {
  p.lathe([[15, 172], [15, 178]]);
  p.swing = [x * .16 - y * .1, -x * .16 - y * .1, 172];
  p.line([[0, 0, 172], [0, 0, 122]]);
  p.lathe([[7, 32], [14, 38], [16, 46], [16, 58]], { cls: "hi" });
  p.lathe([[54, 52], [52, 66], [43, 88], [27, 104], [9, 112]]);
  p.ring(52, 64, "nf lo", 0, 180); p.ring(43, 88, "nf lo", 4, 176);
  p.lathe([[8, 110], [6, 124]]);
});
figure("torchiere", "A bowl of alabaster on a tall stem; its light opens upwards as the pointer comes near.", 1.28, [[-46, -46, 0], [46, 46, 0], [46, -46, 140], [-46, 46, 140], [0, 0, 176]], (p, x, y, n) => {
  p.lathe([[28, 0], [28, 5], [12, 11], [4, 18]]);
  p.lathe([[3, 16], [4, 104]]);
  p.lathe([[8, 98], [8, 108]]);
  for (const a of [200, 235, 270, 305, 340]) p.line([on(a, 34, 150), on(a, 34 + 8 + n * 10, 162 + n * 22)], "nf dash");
  p.lathe([[9, 108], [28, 113], [42, 126], [48, 143]], { mouth: true });
  p.ring(41, 126, "nf lo", 6, 174);
  p.ring(48, 143, "nf hi", 0, 360);
});
figure("tripod", "A lamp on three wooden legs; the shade tips towards the pointer.", 1.36, [[-44, -44, 0], [44, 44, 0], [44, -44, 100], [-44, 44, 100], [0, 0, 152]], (p, x, y) => {
  for (const a of [270, 30, 150]) p.tube([on(a, 42, 0), on(a, 4, 84)], (t) => 2.4 + t * 2);
  p.ring(20, 42, "nf lo");
  p.lathe([[9, 80], [9, 88]]);
  p.line([[0, 0, 88], [0, 0, 100]]);
  p.swing = [x * .14, -x * .14 + y * .06, 96];
  p.lathe([[45, 96], [31, 148]], { mouth: true });
  p.ring(43.5, 101, "nf hi", 0, 180);
});
figure("lantern", "A lantern of bent ribs round a soft light; the ribs turn with the pointer.", 1.5, [[-54, -54, 0], [54, 54, 0], [54, -54, 60], [-54, 54, 60], [0, 0, 132]], (p, x) => {
  const R = (z) => 22 + 34 * Math.sin(Math.PI * Math.pow(z / 112, .8)) - 4 * (z / 112);
  const zs = Array.from({ length: 15 }, (_, i) => 6 + i * 8);
  p.lathe([[24, 0], [24, 6]]);
  p.lathe(zs.map((z) => [R(z - 6), z]), { mouth: true });
  p.lathe([[10, 34], [15, 48], [13, 74], [6, 82]], { cls: "nf hi" });
  for (let i = 0; i < 12; i++) { const a = ((i * 15 + x * 26) % 180 + 180) % 180; p.line(zs.map((z) => on(a, R(z - 6), z)), "nf lo"); }
  p.line([on(180, 16, 120), [0, 0, 134], on(0, 16, 120)]);
});
figure("shade", "A pleated lamp shade; its pleats turn with the pointer.", 1.6, [[-56, -56, 0], [56, 56, 0], [56, -56, 20], [-56, 56, 20], [0, 0, 88]], (p, x, y, n) => {
  p.swing = [0, 0, 0];
  p.lathe([[56, 6], [34, 84]], { mouth: true });
  for (const a of [40, 160, 280]) p.line([[0, 0, 80], on(a + x * 20, 31, 83)], "nf lo");
  p.ring(5, 81, "nf");
  for (let i = 0; i < 16; i++) { const a = ((i * 11.25 + x * 22) % 180 + 180) % 180; p.line([on(a, 54.6, 11), on(a, 35.4, 79)], "nf lo"); }
  p.ring(54.6, 11, "nf hi", 0, 180);
});

/* ---------- home ---------- */
figure("mug", "A cup on its saucer; the steam bends towards the pointer.", 1.62, [[-54, -54, 0], [54, 54, 0], [54, -54, 0], [-54, 54, 0], [0, 0, 124]], (p, x, y, n) => {
  p.lathe([[30, 0], [54, 9]], { mouth: true });
  const h = (r, z) => [r * H, -r * H, z];
  p.tube([h(33, 62), h(46, 66), h(56, 56), h(54, 40), h(42, 30), h(30, 28)], 3.6);
  p.lathe([[18, 5], [29, 16], [35, 40], [37, 74]], { mouth: true });
  p.ring(33, 68, "nf lo");
  p.ring(35, 44, "nf lo", 0, 180); p.ring(33, 32, "nf lo", 0, 180);
  for (const [o, w] of [[-11, "nf lo"], [2, "nf hi"], [15, "nf lo"]]) p.line(Array.from({ length: 12 }, (_, i) => { const t = i / 11, s = o + Math.sin(t * 6.3 + o) * 4 + x * 22 * t * t; return [s * H, -s * H, 80 + t * (30 + n * 14)]; }), w);
});
figure("mirror", "An arched mirror; the light on its glass slides with the pointer.", 1.42, [[-48, -16, 0], [48, 16, 0], [-48, 8, 150], [48, -8, 150]], (p, x) => {
  const arch = (r, z0) => [[-r, z0], [r, z0], ...Array.from({ length: 19 }, (_, i) => [Math.cos(i * 10 * D) * r, 96 + Math.sin(i * 10 * D) * r])];
  p.box(-50, -14, 50, 14, 0, 5);
  p.slab(arch(42, 5), -6, 2);
  p.shape(face(arch(35, 12), 2), "nf");
  for (const [o, c] of [[-6, "nf hi"], [5, "nf lo"], [11, "nf lo"]]) { const s = o + x * 16; p.line([[s - 16, 2, 42], [s + 12, 2, 96]], c); }
});
/** A drawer that slides out when the pointer comes near, with whatever pulls it. */
const drawer = (pull) => (p, x, y, n) => {
  const Y = 26 + n * 26;
  p.box(-62, -46, 62, 26, 0, 96, 6);
  p.shape(face(rr(-56, 6, 56, 44, 3), 26), "nf lo");
  if (n > .01) p.box(-52, 0, 52, Y, 54, 80, 2, .8);
  p.slab(rr(-56, 50, 56, 90, 4), Y - 2, Y + 4);
  p.shape(face(rr(-49, 56, 49, 84, 3), Y + 4), "nf lo");
  pull(p, Y + 4);
};
const cab = [[-62, -46, 0], [62, 40, 0], [-62, 40, 0], [62, -46, 96], [-62, -46, 96]];
figure("knob", "A drawer with a round knob; it slides out to the pointer.", 1.36, cab, drawer((p, y) => { p.slab(disc(0, 70, 5), y, y + 8); p.slab(disc(0, 70, 11), y + 8, y + 15, "hi"); }));
figure("handle", "A drawer with a bar handle; it slides out to the pointer.", 1.36, cab, drawer((p, y) => p.tube([[-26, y, 70], [-26, y + 9, 70], [-22, y + 13, 70], [22, y + 13, 70], [26, y + 9, 70], [26, y, 70]], 2.8, "hi")));

/* ---------- garden ---------- */
figure("rainchain", "A chain of copper cups; it sways and the drop runs down as the pointer comes near.", 1.42, [[-24, -24, 0], [24, 24, 0], [0, 0, 180]], (p, x, y, n) => {
  p.tube([on(180, 26, 176), on(0, 26, 176)], 3.4);
  p.swing = [x * .13, -x * .13, 174];
  p.line([[0, 0, 174], [0, 0, 160]]);
  for (let i = 3; i >= 0; i--) {
    const z = 10 + i * 38;
    p.line([[0, 0, z + 8], [0, 0, z + 38]]);
    p.lathe([[5, z], [9, z + 5], [19, z + 24]], { mouth: true });
    p.ring(14, z + 14, "nf lo", 0, 180);
    p.line([[0, 0, z + 23], [0, 0, z + 38]]);
  }
  p.ball([0, 0, 2 - n * 10], 4.4, "hi");
});
figure("birdbath", "A bird bath on its pedestal; the water ripples where the pointer is.", 1.4, [[-56, -56, 60], [56, 56, 60], [30, 30, 0], [-30, -30, 0], [-56, 56, 90], [56, -56, 90]], (p, x, y, n) => {
  p.lathe([[30, 0], [30, 7]]); p.lathe([[22, 7], [12, 16], [9, 36], [13, 56], [18, 66]]);
  p.ring(11, 24, "nf lo", 0, 180); p.ring(12, 54, "nf lo", 0, 180);
  p.lathe([[18, 64], [38, 70], [54, 82], [57, 92]], { mouth: true });
  p.ring(48, 86, "nf lo");
  const a = x * 18 + y * 18, b = y * 18 - x * 18;
  p.ring(7 + n * 4, 86, "nf hi", 0, 360, a, b); p.ring(15 + n * 9, 86, "nf lo", 0, 360, a, b);
});
figure("feeder", "A hanging bird feeder; it swings towards the pointer.", 1.36, [[-36, -36, 0], [36, 36, 0], [36, -36, 60], [-36, 36, 60], [0, 0, 172]], (p, x, y) => {
  p.swing = [x * .14, -x * .14, 170];
  p.line([[0, 0, 170], [0, 0, 138]]);
  p.lathe([[24, 6], [36, 14]], { mouth: true });
  p.lathe([[21, 12], [21, 104]]);
  p.ring(21, 76, "nf hi", 0, 180);
  for (const z of [30, 54]) { p.ring(21, z, "nf lo", 0, 180); p.tube([on(55, 20, z + 6), on(55, 34, z + 6)], 1.6); p.tube([on(140, 20, z + 6), on(140, 34, z + 6)], 1.6); }
  p.lathe([[38, 102], [34, 110], [8, 134], [4, 140]]);
});
figure("hook", "A wall hook; the ring on it swings to the pointer.", 1.5, [[-30, -10, 0], [30, 40, 0], [-30, -10, 136], [30, 30, 136]], (p, x) => {
  p.slab([[-20, 40], [-26, 62], [-20, 112], [0, 132], [20, 112], [26, 62], [20, 40], [0, 24]], -8, 0);
  for (const z of [112, 42]) p.slab(disc(0, z, 3.4), 0, 2);
  p.tube([[0, 0, 84], [0, 18, 80], [0, 32, 66], [0, 42, 66], [0, 50, 78], [0, 52, 94]], 4.2);
  p.ball([0, 52, 96], 7, "hi");
  p.shape(Array.from({ length: 36 }, (_, i) => { const a = i * 10 * D, c = Math.sin(a) * 19, z = Math.cos(a) * 19 - 19; return [c + x * -z * .5, 37, 63 + z]; }), "nf");
});
figure("switchplate", "A wall switch in a decorated plate; it flips with the pointer.", 1.5, [[-44, -8, 0], [44, 16, 0], [-44, -8, 132], [44, 8, 132]], (p, x, y) => {
  p.slab(rr(-42, 4, 42, 128, 10), -8, 0);
  p.shape(face(rr(-35, 11, 35, 121, 6), 0), "nf lo");
  for (const z of [104, 28]) { p.shape(face(disc(0, z, 4), 0), "nf"); p.line([[-2.4, 0, z - 2], [2.4, 0, z + 2]], "nf lo"); }
  for (const [cx, cz, s] of [[-24, 110, 1], [24, 22, -1]]) for (const a of [0, 45, 90]) p.line([[cx, 0, cz], [cx + s * Math.cos(a * D) * 12, 0, cz - s * Math.sin(a * D) * 12]], "nf lo");
  p.shape(face(rr(-10, 48, 10, 84, 3), 0), "nf");
  const t = y > .05 ? 1 : y < -.05 ? -1 : -.6;
  p.tube([[0, 0, 66], [0, 17, 66 - (Math.abs(y) < .05 ? t : t * Math.min(1, Math.abs(y) * 3)) * 13]], 5.4, "hi");
});
const sprout = (p, x, z, k) => { for (const [ox, oy, a, r, h] of [[-8, -8, 3.9, 34, 60], [8, -6, 5.4, 34, 52], [-6, 8, 2.4, 34, 50], [0, 0, .8, 8, 76], [8, 8, .2, 36, 46], [2, 10, 1.4, 32, 50]]) leaf(p, ox, oy, z, a, r * k, h * k, x); };
figure("troughplanter", "A metal planter on legs; the leaves lean to the pointer.", 1.42, [[-52, -30, 0], [52, 30, 0], [52, -30, 70], [-52, 30, 70], [0, 0, 144]], (p, x) => {
  for (const [a, b] of [[-46, -24], [46, -24], [-46, 24], [46, 24]]) p.tube([[a, b, 0], [a, b, 22]], 2);
  p.box(-52, -30, 52, 30, 18, 70, 4);
  p.shape(rr(-46, -24, 46, 24, 3).map(([a, b]) => [a, b, 68]), "nf lo");
  for (const z of [32, 44, 56]) p.line([[-49, 30, z], [49, 30, z]], "nf lo");
  sprout(p, x, 68, .95);
  p.line([[-50, 30, 70], [52, 30, 70], [52, -28, 70]], "nf hi");
});
figure("bowlplanter", "A glazed bowl with a plant; the leaves lean to the pointer.", 1.42, [[-50, -50, 10], [50, 50, 10], [50, -50, 50], [-50, 50, 50], [0, 0, 148]], (p, x) => {
  p.lathe([[36, 0], [40, 5]]);
  p.lathe([[24, 5], [42, 18], [50, 38], [46, 58], [38, 70]], { mouth: true });
  p.ring(31, 66, "nf lo");
  p.ring(49, 44, "nf lo", 0, 180);
  p.line(Array.from({ length: 21 }, (_, i) => on(i * 9, 48.5, 50 + (i % 2) * 5)), "nf hi");
  sprout(p, x, 66, .95);
});

/* ---------- buying: how it works, and how to reach us ---------- */
figure("list", "A list on its board; the bright row follows the pointer.", 1.5, [[-46, -8, 0], [46, 8, 0], [-46, -8, 136], [46, 8, 136]], (p, x, y) => {
  p.slab(rr(-44, 0, 44, 124, 7), -8, 0);
  p.shape(face(rr(-36, 8, 36, 112, 3), 0), "nf");
  p.slab(rr(-16, 116, 16, 132, 4), -4, 4);
  const row = clamp(Math.round(1 + y * 1.6), 0, 3);
  for (let i = 0; i < 4; i++) { const z = 94 - i * 22, c = i === row ? "nf hi" : "nf lo"; p.line([[-28, 0, z], [-24, 0, z - 5], [-16, 0, z + 6]], c); p.line([[-8, 0, z], [i % 2 ? 18 : 28, 0, z]], c); }
});
figure("video", "A phone showing a piece live; it leans to the pointer.", 1.5, [[-38, -10, 0], [38, 10, 0], [-38, -10, 140], [38, 10, 140]], (p, x) => {
  p.swing = [x * -.08, 0, 0];
  p.slab(rr(-35, 0, 35, 136, 12), -7, 0);
  p.shape(face(rr(-30, 8, 30, 128, 7), 0), "nf lo");
  p.shape(face(rr(6, 98, 24, 121, 3), 0), "nf");
  p.shape([[-10, 0, 52], [-10, 0, 82], [15, 0, 67]], "hi");
  p.shape(face(disc(0, 20, 6), 0), "nf");
});
figure("tag", "A price tag on its string; it swings to the pointer.", 1.55, [[-36, -6, 0], [36, 6, 0], [-36, 0, 150], [36, 0, 150]], (p, x) => {
  p.swing = [x * .2, 0, 150];
  p.line([[0, 0, 150], [-9, 0, 122], [0, 0, 102], [9, 0, 122], [0, 0, 150]], "nf");
  p.slab([[-34, 0], [34, 0], [34, 90], [16, 116], [-16, 116], [-34, 90]], -5, 0);
  p.shape(face(disc(0, 99, 6), 0), "hi");
  p.line([[-20, 0, 66], [20, 0, 66]]); p.line([[-20, 0, 50], [12, 0, 50]], "nf lo"); p.line([[-20, 0, 24], [20, 0, 24]], "nf lo");
});
figure("parcel", "A packed box; its lid lifts to the pointer.", 1.5, [[-50, -50, 0], [50, 50, 0], [50, -50, 0], [-50, 50, 0], [0, 0, 110]], (p, x, y, n) => {
  const z = 62 + n * 20;
  p.box(-48, -48, 48, 48, 0, 62);
  p.line([[-6, 48, 58], [-6, 48, 30], [6, 48, 30], [6, 48, 58]], "nf lo");
  for (const s of [24, 34]) p.line([[48, -s, 14], [48, -s, 34], [48, -s - 4, 28]], "nf lo");
  if (n > .01) p.ball([0, 0, 62 + n * 14], 13);
  p.box(-51, -51, 51, 51, z, z + 14);
  p.line([[-6, 51, z], [-6, 51, z + 14], [-6, -51, z + 14]], "nf hi"); p.line([[6, 51, z], [6, 51, z + 14], [6, -51, z + 14]], "nf hi");
});
figure("globe", "A globe on its stand; it turns with the pointer and one route stays bright.", 1.5, [[-46, -46, 0], [46, 46, 0], [0, 0, 150], [46, -46, 80], [-46, 46, 80]], (p, x) => {
  const R = 46, c = 88, at = (lat, lon) => on(lon, R * Math.cos(lat * D), c + R * Math.sin(lat * D));
  p.lathe([[30, 0], [30, 5], [12, 11], [4, 18]]); p.lathe([[3, 16], [3, 44]]);
  p.ball([0, 0, c], R * 1.5 * 1.0);
  const near = (pts) => pts.filter((q) => (q[0] + q[1]) * H * .866 + (q[2] - c) * .5 > 0);
  const T = x * 50;
  for (const l of [-40, 0, 40]) p.line(near(Array.from({ length: 61 }, (_, i) => at(l, 270 + i * 6)).filter(Boolean)), "nf lo");
  for (let i = 0; i < 6; i++) p.line(near(Array.from({ length: 25 }, (_, j) => at(-90 + j * 7.5, i * 60 + T))), "nf lo");
  const r = [at(8, 118 + T * .5), at(30, 100 + T * .5), at(38, 76 + T * .5), at(34, 52 + T * .5)];
  p.line(r, "nf hi"); p.ball(r[0], 3.4, "hi"); p.ball(r[3], 3.4, "hi");
});
figure("pin", "A pin on a map; it drops to the pointer.", 1.45, [[-60, -46, 0], [60, 46, 0], [60, -46, 0], [-60, 46, 0], [0, 0, 110]], (p, x, y, n) => {
  p.box(-60, -46, 60, 46, 0, 6);
  p.line([[-20, -46, 6], [-20, 46, 6]], "nf lo"); p.line([[20, -46, 6], [20, 46, 6]], "nf lo");
  p.line([[-60, 20, 6], [-20, 8, 6], [20, 26, 6], [60, 12, 6]], "nf lo"); p.line([[-60, -22, 6], [-20, -30, 6], [20, -14, 6], [60, -26, 6]], "nf lo");
  const a = x * 16 + y * 10, b = y * 10 - x * 16, z = 20 - n * 13;
  p.ring(12 + n * 6, 6, "nf hi", 0, 360, a, b);
  p.tube([[a, b, z], [a, b, z + 42]], (t) => .6 + t * 2.4); p.ball([a, b, z + 58], 24); p.ball([a, b, z + 58], 9, "nf lo");
});
figure("letter", "An envelope; the letter rises out of it to the pointer.", 1.55, [[-54, -10, 0], [54, 10, 0], [-54, -10, 112], [54, 10, 112]], (p, x, y, n) => {
  const z = 26 + n * 26;
  p.slab(rr(-52, 0, 52, 72, 5), -8, -4);
  p.slab(rr(-42, z - 20, 42, z + 62, 3), -5, -3);
  for (const o of [48, 38]) p.line([[-30, -3, z + o], [o === 48 ? 30 : 12, -3, z + o]], "nf lo");
  p.shape([[-52, 0, 70], [0, 0, 32], [52, 0, 70], [52, 0, 2], [-52, 0, 2]], "sil");
  p.line([[-52, 0, 2], [-10, 0, 39]], "nf lo"); p.line([[52, 0, 2], [10, 0, 39]], "nf lo");
  p.line([[-52, 0, 70], [0, 0, 32], [52, 0, 70]], "nf hi");
});
figure("clock", "A clock; its hand turns with the pointer.", 1.5, [[-54, -8, 0], [54, 8, 0], [-54, -8, 116], [54, 8, 116]], (p, x) => {
  p.box(-26, -14, 26, 10, 0, 6);
  p.slab(disc(0, 60, 52), -8, 0);
  p.shape(face(disc(0, 60, 45), 0), "nf");
  for (let i = 0; i < 12; i++) { const a = i * 30 * D, s = Math.sin(a), c = Math.cos(a); p.line([[s * 40, 0, 60 + c * 40], [s * 36, 0, 60 + c * 36]], "nf lo"); }
  p.line([[0, 0, 60], [-20, 0, 72]]);
  const a = x * 1.4; p.line([[0, 0, 60], [Math.sin(a) * 32, 0, 60 + Math.cos(a) * 32]], "nf hi");
});
