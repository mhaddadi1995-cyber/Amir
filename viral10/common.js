// Shared helpers for all 10 reels. Canvas 1080x1920, draw(ctx,t) must be a pure function of t.
const W = 1080, H = 1920;
const HANDLE = '@yourpage';           // <- change to your page handle
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, k) => a + (b - a) * k;
const seg = (t, a, b) => clamp((t - a) / (b - a));
const E = {
  out: k => 1 - Math.pow(1 - k, 3), in: k => k * k * k,
  io: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  back: k => { const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); },
  elastic: k => k === 0 || k === 1 ? k : Math.pow(2, -10 * k) * Math.sin((k * 10 - .75) * 2.0944) + 1,
};
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function font(size, fam = 'Anton', weight = '') { return `${weight} ${size}px ${fam}, "Noto Color Emoji"`.trim(); }
// Text with optional stroke/shadow; returns width.
function txt(c, s, x, y, o = {}) {
  c.save();
  c.font = font(o.size || 80, o.fam || 'Anton', o.weight || '');
  c.textAlign = o.align || 'center'; c.textBaseline = o.base || 'middle';
  if (o.ls) c.letterSpacing = o.ls + 'px';
  let w = c.measureText(s).width;
  if (o.maxW && w > o.maxW) { const k = o.maxW / w; c.translate(x, y); c.scale(k, k); x = 0; y = 0; w = o.maxW; }
  c.globalAlpha *= (o.alpha == null ? 1 : o.alpha);
  if (o.shadow) { c.shadowColor = o.shadow; c.shadowBlur = o.blur || 30; c.shadowOffsetY = o.sy || 0; }
  if (o.stroke) { c.lineJoin = 'round'; c.lineWidth = o.sw || 14; c.strokeStyle = o.stroke; c.strokeText(s, x, y); c.shadowColor = 'transparent'; }
  c.fillStyle = o.color || '#fff'; c.fillText(s, x, y);
  c.restore(); return w;
}
function rrect(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }
// Pop-in transform helper
function pop(c, cx, cy, k, f) { const s = E.back(clamp(k)); c.save(); c.translate(cx, cy); c.scale(s, s); c.translate(-cx, -cy); c.globalAlpha *= clamp(k * 3); f(); c.restore(); }
// Hook block: array of lines, each line array of [text, color]. Pops in word by word starting at t0.
function hook(c, lines, t, t0 = 0, y = 330, size = 104, o = {}) {
  let i = 0; const lh = size * 1.08;
  lines.forEach((line, li) => {
    c.save(); c.font = font(size, o.fam || 'Anton');
    const words = line.map(([s, col]) => ({ s, col, w: c.measureText(s).width }));
    const gap = size * .22; const total = words.reduce((a, b) => a + b.w, 0) + gap * (words.length - 1);
    const sc = Math.min(1, (o.maxW || 980) / total); let x = W / 2 - total * sc / 2;
    c.restore();
    words.forEach(wd => {
      const k = seg(t, t0 + i * .09, t0 + i * .09 + .35); i++;
      const cx = x + wd.w * sc / 2, cy = y + li * lh * sc;
      if (k > 0) pop(c, cx, cy, k, () => {
        if (wd.col && wd.col[0] === '#' && o.box) { }
        txt(c, wd.s, cx, cy, { size: size * sc, color: wd.col || '#fff', stroke: o.stroke || '#000', sw: size * sc * .16, fam: o.fam });
      });
      x += (wd.w + gap) * sc;
    });
  });
}
function bar(c, frac, y = 1500, col = '#ffd600', o = {}) {
  const x = 140, w = W - 280, h = o.h || 26;
  rrect(c, x, y, w, h, h / 2); c.fillStyle = 'rgba(255,255,255,.18)'; c.fill();
  rrect(c, x, y, Math.max(h, w * clamp(frac)), h, h / 2); c.fillStyle = col; c.fill();
}
function drawWatermark(c) { txt(c, HANDLE, W / 2, 1700, { size: 34, fam: 'InterX', weight: 800, color: 'rgba(255,255,255,.55)', stroke: 'rgba(0,0,0,.35)', sw: 6 }); }
function bgGrad(c, a, b) { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function vignette(c, k = .55) { const g = c.createRadialGradient(W / 2, H / 2, H * .25, W / 2, H / 2, H * .75); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${k})`); c.fillStyle = g; c.fillRect(0, 0, W, H); }
function shake(c, t, t0, amt = 18, d = .25) { const k = 1 - seg(t, t0, t0 + d); if (k > 0 && k < 1) c.translate(Math.sin(t * 90) * amt * k, Math.cos(t * 70) * amt * k); }
function flash(c, t, t0, d = .18, col = '255,255,255') { const k = 1 - seg(t, t0, t0 + d); if (k > 0 && k < 1) { c.fillStyle = `rgba(${col},${k * .8})`; c.fillRect(0, 0, W, H); } }
