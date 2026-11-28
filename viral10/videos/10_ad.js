// 10 — Client showcase: product ad for a fictional energy drink "VOLT", beat-synced. Ends with the DM call-to-action.
const BPM = 128, B = 60 / BPM; const b = n => 1.7 + n * B;   // beat n time
const WORDS = [['TIRED?', '#ffe600', '#111'], ['SLOW?', '#111', '#ffe600'], ['DRAINED?', '#ffe600', '#111'], ['NOT TODAY.', '#2962ff', '#fff']];
const CHIPS = ['ZERO SUGAR', '200MG FOCUS', '100% CHARGE'];
const V = { dur: 15.8, sfx: [{ t: 0, type: 'whoosh', d: .5 }], music: { bpm: BPM, style: 'drive', vol: .55, t0: b(0), t1: b(24), bass: [41.2, 41.2, 49, 36.7] } };
WORDS.forEach((w, i) => V.sfx.push({ t: b(i), type: 'snap' }));
V.sfx.push({ t: b(4), type: 'boom' }, { t: b(4), type: 'shimmer' }, { t: b(10) - .5, type: 'riser', d: .5 });
CHIPS.forEach((w, i) => V.sfx.push({ t: b(12 + i * 2), type: 'pop' })); V.sfx.push({ t: b(18), type: 'boom' }, { t: b(24), type: 'whoosh', d: .4 }, { t: b(24) + .1, type: 'ding' });
function bolt(c, x, y, s, col) { c.save(); c.translate(x, y); c.scale(s, s); c.beginPath(); c.moveTo(10, -60); c.lineTo(-30, 8); c.lineTo(-2, 8); c.lineTo(-14, 60); c.lineTo(30, -10); c.lineTo(2, -10); c.closePath(); c.fillStyle = col; c.fill(); c.restore(); }
function can(c, cx, cy, s, t) {
  c.save(); c.translate(cx, cy); c.rotate(Math.sin(t * 1.6) * .06); c.scale(s, s);
  const w = 300, h = 700, x = -w / 2, y = -h / 2;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0, h / 2 + 60, w * .7, 34, 0, 0, 7); c.fill();
  let g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#0a1a66'); g.addColorStop(.3, '#2962ff'); g.addColorStop(.45, '#8fb0ff'); g.addColorStop(.6, '#2962ff'); g.addColorStop(1, '#06103d');
  c.fillStyle = g; c.beginPath(); c.moveTo(x, y + 40); c.lineTo(x, y + h - 30); c.ellipse(0, y + h - 30, w / 2, 30, 0, Math.PI, 0, true); c.lineTo(x + w, y + 40); c.ellipse(0, y + 40, w / 2, 30, 0, 0, Math.PI, true); c.fill();
  g = c.createLinearGradient(x, 0, x + w, 0); g.addColorStop(0, '#777'); g.addColorStop(.45, '#eee'); g.addColorStop(1, '#666');
  c.fillStyle = g; c.beginPath(); c.ellipse(0, y + 40, w / 2, 30, 0, 0, 7); c.fill(); c.fillStyle = '#999'; c.beginPath(); c.ellipse(0, y + 40, w / 2 - 22, 20, 0, 0, 7); c.fill();
  c.save(); c.beginPath(); c.rect(x, y + 70, w, h - 120); c.clip();
  c.save(); c.translate(10, 30); c.rotate(-Math.PI / 2); txt(c, 'VOLT', 0, 0, { size: 230, color: '#ffe600', ls: 6 }); c.restore();
  bolt(c, 0, y + 150, 1.1, '#ffe600');
  const sx = ((t * .6) % 1.6 - .3) * w * 2 - w; g = c.createLinearGradient(sx, 0, sx + 120, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(.5, 'rgba(255,255,255,.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
  c.restore();
}
function arcs(c, t, cx, cy, n, r0) { const R = rng(Math.floor(t * 15) + 5); c.save(); c.strokeStyle = '#b3e5ff'; c.shadowColor = '#40c4ff'; c.shadowBlur = 25; c.lineWidth = 4;
  for (let k = 0; k < n; k++) { let a = R() * 6.28, r = r0; c.beginPath(); c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.6);
    for (let s = 0; s < 7; s++) { a += (R() - .5) * .4; r += 22 + R() * 30; c.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.6); } c.stroke(); } c.restore(); }
V.draw = (c, t) => {
  if (t < b(0)) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); hook(c, [[['WE'], ['MADE'], ['THIS'], ['AD']], [['WITHOUT'], ['A'], ['CAMERA', '#ffe600']]], t, 0, 880, 110); return; }
  if (t < b(4)) { const i = Math.floor((t - b(0)) / B); const [w, bg, fg] = WORDS[i]; c.fillStyle = bg; c.fillRect(0, 0, W, H);
    const k = seg(t, b(i), b(i) + .12); c.save(); c.translate(W / 2, 960); const s = 1.25 - .25 * E.out(k); c.scale(s, s); txt(c, w, 0, 0, { size: 210, color: fg, maxW: 900 }); c.restore(); return; }
  if (t < b(24)) {
    const g = c.createRadialGradient(540, 960, 50, 540, 960, 1100); g.addColorStop(0, '#1b2b8f'); g.addColorStop(1, '#03040f'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.globalAlpha = .1; for (let i = 0; i < 16; i++) { c.fillStyle = '#ffe600'; c.beginPath(); c.moveTo(540, 960); c.arc(540, 960, 1500, i * .3927 + t * .2, i * .3927 + .12 + t * .2); c.fill(); } c.restore();
    c.save(); shake(c, t, b(4), 24, .35); shake(c, t, b(18), 20, .3);
    const beatK = 1 - ((t - b(0)) % B) / B; const s = E.back(seg(t, b(4), b(4) + .5)) * (1 + .025 * beatK) * (t > b(18) ? 1 - .12 * E.io(seg(t, b(18), b(19))) : 1);
    const cy = t > b(18) ? 960 - 140 * E.io(seg(t, b(18), b(19))) : 960;
    if (Math.floor(t * 30) % 4 !== 0 || t > b(18)) arcs(c, t, 540, cy, 7, 220);
    can(c, 540, cy, s, t);
    CHIPS.forEach((w, i) => { const t0 = b(12 + i * 2); if (t < t0 || t > b(18)) return; const k = seg(t, t0, t0 + .25); const side = i % 2 ? 1 : -1; const y = 520 + i * 470;
      c.save(); c.translate(540 + side * 280 + side * (1 - E.out(k)) * 600, y); c.rotate(side * -.06); c.font = font(64, 'Anton'); const ww = c.measureText(w).width + 70;
      rrect(c, -ww / 2, -55, ww, 110, 55); c.fillStyle = '#ffe600'; c.fill(); txt(c, w, 0, 4, { size: 64, color: '#0a1a66' }); c.restore(); });
    if (t > b(18)) pop(c, W / 2, 1420, seg(t, b(18), b(18) + .35), () => { txt(c, 'VOLT.', W / 2, 1390, { size: 160, color: '#ffe600', stroke: '#000', sw: 10 }); txt(c, 'WAKE UP LOUDER.', W / 2, 1520, { size: 76, color: '#fff', stroke: '#000', sw: 10 }); });
    c.restore(); flash(c, t, b(4), .25); flash(c, t, b(18), .2, '255,230,0'); return; }
  c.fillStyle = '#ffe600'; c.fillRect(0, 0, W, H);
  pop(c, W / 2, 960, seg(t, b(24), b(24) + .35), () => { txt(c, 'WANT AN AD', W / 2, 800, { size: 140, color: '#111' }); txt(c, 'LIKE THIS?', W / 2, 950, { size: 140, color: '#111' });
    rrect(c, 190, 1080, 700, 140, 70); c.fillStyle = '#111'; c.fill(); txt(c, "DM 'VIDEO' 📩", W / 2, 1152, { size: 76, color: '#ffe600' });
    txt(c, 'fictional brand · made 100% with code + AI', W / 2, 1300, { size: 36, fam: 'InterX', weight: 800, color: 'rgba(0,0,0,.55)' }); });
};
