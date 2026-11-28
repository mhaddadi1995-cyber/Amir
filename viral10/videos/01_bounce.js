// 01 — "Every bounce, the ball gets bigger" (satisfying physics + rising notes)
const CX = 540, CY = 1010, RR = 410, HZ = 240;
const PENTA = [0, 2, 4, 7, 9]; const noteF = i => 220 * Math.pow(2, (PENTA[i % 5] + 12 * Math.floor(i / 5) % 36) / 12);
let S = [], BOUNCES = [], T_END = 0;
const V = { dur: 0, sfx: [], music: null,
  init() {
    let x = CX + 60, y = CY - 250, vx = 380, vy = 0, r = 34; const g = 2000, grow = 5.4; let n = 0;
    for (let i = 0; i < HZ * 60; i++) {
      const dt = 1 / HZ; vy += g * dt; x += vx * dt; y += vy * dt;
      const dx = x - CX, dy = y - CY, d = Math.hypot(dx, dy);
      if (d + r >= RR) {
        const nx = dx / d, ny = dy / d, dot = vx * nx + vy * ny;
        vx -= 2 * dot * nx; vy -= 2 * dot * ny;
        const sp = Math.hypot(vx, vy), want = Math.max(sp, 1500); vx *= want / sp; vy *= want / sp; // keep it lively
        r += grow; x = CX + nx * (RR - r - 0.5); y = CY + ny * (RR - r - 0.5);
        BOUNCES.push({ t: i / HZ, x: CX + nx * RR, y: CY + ny * RR, n: ++n });
        if (r >= RR - 6) { r = RR - 6; T_END = i / HZ; S.push({ x: CX, y: CY, r }); break; }
      }
      S.push({ x, y, r });
    }
    V.dur = +(T_END + 3.6).toFixed(2);
    BOUNCES.forEach((b, i) => V.sfx.push({ t: b.t, type: 'note', f: noteF(i), g: .8 + Math.min(.6, i / 80), pan: (b.x - CX) / RR * .6 }));
    V.sfx.push({ t: 0, type: 'whoosh', d: .5, g: .6 }, { t: T_END, type: 'boom', g: 1.2 }, { t: T_END, type: 'shimmer', g: 1.2 }, { t: T_END + 1.1, type: 'pop' });
  },
  draw(c, t) {
    c.fillStyle = '#05050b'; c.fillRect(0, 0, W, H);
    const i = Math.min(S.length - 1, Math.floor(t * HZ)); const s = S[i]; const done = t >= T_END;
    const nB = BOUNCES.filter(b => b.t <= t).length; const hue = (nB * 13) % 360;
    c.save(); shake(c, t, T_END, 26, .5);
    // ring glow
    c.save(); c.shadowColor = `hsl(${hue},100%,60%)`; c.shadowBlur = 40; c.lineWidth = 10; c.strokeStyle = '#fff';
    c.beginPath(); c.arc(CX, CY, RR + 5, 0, 7); c.stroke(); c.restore();
    // bounce ripples
    BOUNCES.forEach(b => { const k = (t - b.t) / .45; if (k > 0 && k < 1) { c.strokeStyle = `hsla(${(b.n * 13) % 360},100%,65%,${1 - k})`; c.lineWidth = 8 * (1 - k);
      c.beginPath(); c.arc(b.x, b.y, 20 + k * 90, 0, 7); c.stroke(); } });
    if (!done) {
      for (let k = 14; k >= 1; k--) { const p = S[Math.max(0, i - k * 4)]; c.fillStyle = `hsla(${hue},100%,60%,${.05 + .02 * (14 - k)})`; c.beginPath(); c.arc(p.x, p.y, p.r * (1 - k * .03), 0, 7); c.fill(); }
      const gr = c.createRadialGradient(s.x - s.r * .35, s.y - s.r * .35, s.r * .1, s.x, s.y, s.r);
      gr.addColorStop(0, '#fff'); gr.addColorStop(.25, `hsl(${hue},100%,70%)`); gr.addColorStop(1, `hsl(${(hue + 40) % 360},100%,42%)`);
      c.save(); c.shadowColor = `hsl(${hue},100%,60%)`; c.shadowBlur = 50; c.fillStyle = gr; c.beginPath(); c.arc(s.x, s.y, s.r, 0, 7); c.fill(); c.restore();
    } else {
      const k = t - T_END; const R = rng(3);
      for (let p = 0; p < 160; p++) { const a = R() * 6.283, sp = 300 + R() * 1500, x = CX + Math.cos(a) * sp * k, y = CY + Math.sin(a) * sp * k + 900 * k * k;
        c.fillStyle = `hsla(${(hue + p * 3) % 360},100%,65%,${clamp(1 - k / 2.2)})`; c.beginPath(); c.arc(x, y, 6 + R() * 16, 0, 7); c.fill(); }
      const sk = clamp(1 - k * 2.5); if (sk > 0) { c.fillStyle = `hsla(${hue},100%,70%,${sk})`; c.beginPath(); c.arc(CX, CY, RR * (1 + k * .8), 0, 7); c.fill(); }
    }
    c.restore(); flash(c, t, T_END, .4);
    // counter
    pop(c, CX, 1530, done ? 1 : 1, () => txt(c, String(nB), CX, 1520, { size: 150, fam: 'Anton', color: `hsl(${hue},100%,65%)`, stroke: '#000', sw: 14 }));
    txt(c, 'BOUNCES', CX, 1615, { size: 44, fam: 'InterX', weight: 900, color: 'rgba(255,255,255,.7)', ls: 8 });
    hook(c, [[['EVERY'], ['BOUNCE,']], [['IT'], ['GETS'], ['BIGGER', '#ffd600']]], t, .1, 250, 118);
    if (t < T_END) txt(c, 'wait for the end 😳', CX, 470, { size: 50, fam: 'InterX', weight: 800, alpha: clamp((t - .9) * 3) * (.7 + .3 * Math.sin(t * 6)) });
    if (done) pop(c, CX, CY, seg(t, T_END + 1.1, T_END + 1.5), () => {
      txt(c, `IT TOOK ${nB} BOUNCES`, CX, CY - 40, { size: 96, color: '#fff', stroke: '#000', sw: 16 });
      txt(c, 'guess the next one 👇', CX, CY + 70, { size: 58, fam: 'InterX', weight: 900, color: '#ffd600', stroke: '#000', sw: 10 }); });
  } };
