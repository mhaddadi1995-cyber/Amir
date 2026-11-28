// 03 — Afterimage illusion: stare at the dot 15s on an inverted image, then the screen goes white and the viewer "sees" full color.
let NEG = null; const T_IMG = 2.4, T_WHITE = 17.4;
function scene(c) {
  let g = c.createLinearGradient(0, 0, 0, 1150); g.addColorStop(0, '#0a5bd6'); g.addColorStop(1, '#7fd0ff'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  g = c.createRadialGradient(540, 760, 40, 540, 760, 420); g.addColorStop(0, 'rgba(255,230,80,1)'); g.addColorStop(.35, 'rgba(255,170,0,.9)'); g.addColorStop(1, 'rgba(255,140,0,0)');
  c.fillStyle = g; c.fillRect(0, 300, W, 900); c.fillStyle = '#ffe23d'; c.beginPath(); c.arc(540, 760, 170, 0, 7); c.fill();
  const hill = (y, amp, f, ph, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, H); for (let x = 0; x <= W; x += 10) c.lineTo(x, y + Math.sin(x * f + ph) * amp + Math.sin(x * f * 2.7 + ph) * amp * .3); c.lineTo(W, H); c.fill(); };
  hill(1010, 90, .006, 1, '#2e7d32'); hill(1150, 70, .008, 3, '#43a047'); hill(1300, 50, .01, 5, '#7cb342');
  const R = rng(9); for (let i = 0; i < 70; i++) { const x = R() * W, y = 1380 + R() * 520, r = 14 + R() * 22;
    c.fillStyle = ['#e53935', '#d81b60', '#fdd835', '#fb8c00'][i % 4]; for (let p = 0; p < 5; p++) { c.beginPath(); c.arc(x + Math.cos(p * 1.256) * r * .6, y + Math.sin(p * 1.256) * r * .6, r * .5, 0, 7); c.fill(); } }
  // red balloon
  c.fillStyle = '#e53935'; c.beginPath(); c.ellipse(820, 430, 120, 150, 0, 0, 7); c.fill(); c.fillStyle = '#ffffff'; c.fillRect(805, 280, 30, 300);
  c.fillStyle = '#6d4c41'; c.fillRect(790, 620, 60, 50); c.strokeStyle = '#5d4037'; c.lineWidth = 4; c.beginPath(); c.moveTo(720, 520); c.lineTo(795, 620); c.moveTo(920, 520); c.lineTo(845, 620); c.stroke();
}
const V = { dur: 25, sfx: [{ t: 0, type: 'whoosh', d: .5 }, { t: T_IMG, type: 'snap' }, { t: T_IMG, type: 'hum', d: T_WHITE - T_IMG }, { t: T_WHITE, type: 'boom', g: .5 }, { t: T_WHITE, type: 'shimmer' }, { t: 22.8, type: 'pop' }],
  init() { const a = document.createElement('canvas'); a.width = W; a.height = H; scene(a.getContext('2d'));
    NEG = document.createElement('canvas'); NEG.width = W; NEG.height = H; const n = NEG.getContext('2d'); n.filter = 'invert(1)'; n.drawImage(a, 0, 0);
    for (let s = 0; s < 15; s++) V.sfx.push({ t: T_IMG + s + .5, type: 'heart', g: .9 }); },
  draw(c, t) {
    if (t < T_IMG) { c.fillStyle = '#000'; c.fillRect(0, 0, W, H);
      hook(c, [[['STARE'], ['AT'], ['THE'], ['RED', '#ff2a2a'], ['DOT']], [['FOR'], ['15'], ['SECONDS']]], t, .1, 820, 112);
      txt(c, "then look at the white screen 👁️", W / 2, 1110, { size: 50, fam: 'InterX', weight: 800, alpha: seg(t, .9, 1.3) });
      return; }
    if (t < T_WHITE) { c.drawImage(NEG, 0, 0); const left = Math.ceil(T_WHITE - t);
      c.fillStyle = '#ff1a1a'; c.beginPath(); c.arc(540, 960, 16, 0, 7); c.fill(); c.strokeStyle = '#000'; c.lineWidth = 4; c.stroke();
      txt(c, left, W / 2, 230, { size: 110, color: '#fff', stroke: '#000', sw: 14 });
      txt(c, "don't move your eyes", W / 2, 330, { size: 44, fam: 'InterX', weight: 900, color: '#fff', stroke: '#000', sw: 8 }); return; }
    c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, W, H); c.fillStyle = '#555'; c.beginPath(); c.arc(540, 960, 10, 0, 7); c.fill();
    if (t > 19.6) txt(c, 'now blink slowly...', W / 2, 260, { size: 46, fam: 'InterX', weight: 800, color: '#999', alpha: seg(t, 19.6, 20.3) });
    if (t > 22.8) { c.fillStyle = `rgba(0,0,0,${.85 * seg(t, 22.8, 23.1)})`; c.fillRect(0, 0, W, H);
      pop(c, W / 2, 960, seg(t, 22.8, 23.2), () => { txt(c, 'DID YOU SEE', W / 2, 900, { size: 120, stroke: '#000', sw: 14 }); txt(c, 'THE COLORS? 😳', W / 2, 1030, { size: 120, color: '#ffd600', stroke: '#000', sw: 14 }); }); }
  } };
