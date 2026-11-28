// 02 — "Find the odd one out" 3 levels with countdown (comment bait: "which level did you fail?")
const COLS = 8, ROWS = 8, CELL = 118, GX = (W - COLS * CELL) / 2, GY = 560;
const LV = [
  { name: 'LEVEL 1', tag: 'EASY', col: '#3ddc84', a: '🙂', b: '🙃', t0: .7, len: 6 },
  { name: 'LEVEL 2', tag: 'HARD', col: '#ffb300', a: '😀', b: '😃', t0: 8.4, len: 6 },
  { name: 'LEVEL 3', tag: 'GENIUS', col: '#ff3d57', a: 'B', b: '8', t0: 16.1, len: 5, text: true },
];
const R = rng(42); LV.forEach(l => { l.odd = Math.floor(R() * COLS * ROWS); l.rev = l.t0 + .3 + l.len; l.end = l.rev + 1.4; });
const V = { dur: 24, sfx: [], music: { bpm: 100, style: 'tense', vol: .35, t0: .7, t1: 22, bass: [49, 49, 46.2, 51.9] } };
LV.forEach(l => { V.sfx.push({ t: l.t0, type: 'whoosh', d: .35 }, { t: l.t0 + .05, type: 'pop' });
  for (let s = 0; s < l.len; s++) { V.sfx.push({ t: l.t0 + .3 + s, type: s >= l.len - 3 ? 'tock' : 'tick' }); if (s >= l.len - 3) V.sfx.push({ t: l.t0 + .8 + s, type: 'tick', g: .6 }); }
  V.sfx.push({ t: l.rev, type: 'ding' }, { t: l.rev, type: 'snap', g: .8 }); });
V.sfx.push({ t: 22.6, type: 'pop' }, { t: 0, type: 'whoosh', d: .4, g: .5 });
const cellXY = i => [GX + (i % COLS + .5) * CELL, GY + (Math.floor(i / COLS) + .5) * CELL];
V.draw = (c, t) => {
  bgGrad(c, '#14102a', '#05040c');
  const li = t < LV[1].t0 ? 0 : t < LV[2].t0 ? 1 : 2; const l = LV[li];
  hook(c, [[['FIND'], ['THE'], ['ODD'], ['ONE', '#ffd600']]], t, 0, 230, 110);
  if (t > 22.4) { pop(c, W / 2, 960, seg(t, 22.5, 22.9), () => { txt(c, 'WHICH LEVEL', W / 2, 880, { size: 120, stroke: '#000', sw: 16 });
      txt(c, 'DID YOU FAIL?', W / 2, 1010, { size: 120, color: '#ffd600', stroke: '#000', sw: 16 }); txt(c, 'be honest 👇', W / 2, 1140, { size: 60, fam: 'InterX', weight: 900 }); });
    return; }
  const ap = E.out(seg(t, l.t0, l.t0 + .4)), gone = seg(t, l.end - .25, l.end);
  c.save(); c.globalAlpha = 1 - gone;
  // level pill
  pop(c, W / 2, 400, seg(t, l.t0, l.t0 + .4), () => { c.font = font(52, 'InterX', 900); const s = `${l.name} · ${l.tag}`; const w = c.measureText(s).width + 70;
    rrect(c, W / 2 - w / 2, 362, w, 78, 39); c.fillStyle = l.col; c.fill(); txt(c, s, W / 2, 402, { size: 52, fam: 'InterX', weight: 900, color: '#0b0b12' }); });
  // timer
  const left = clamp(1 - (t - l.t0 - .3) / l.len); const urgent = left < .5 && t < l.rev;
  bar(c, left, 470, urgent ? (Math.floor(t * 6) % 2 ? '#ff3d57' : '#fff') : l.col, { h: 22 });
  const secs = Math.ceil(left * l.len); if (t < l.rev && t > l.t0 + .3) txt(c, secs + 's', W - 110, 481, { size: 40, fam: 'InterX', weight: 900, align: 'left', color: urgent ? '#ff3d57' : '#fff' });
  // grid
  rrect(c, GX - 16, GY - 16, COLS * CELL + 32, ROWS * CELL + 32, 36); c.fillStyle = 'rgba(255,255,255,.06)'; c.fill();
  for (let i = 0; i < COLS * ROWS; i++) { const [x, y] = cellXY(i); const k = E.back(seg(ap, (i % COLS + Math.floor(i / COLS)) / 22, (i % COLS + Math.floor(i / COLS)) / 22 + .35));
    if (k <= 0) continue; c.save(); c.translate(x, y); c.scale(k, k);
    txt(c, i === l.odd ? l.b : l.a, 0, 6, l.text ? { size: 92, fam: 'Anton', color: '#e8e6ff' } : { size: 84, fam: 'InterX' }); c.restore(); }
  // reveal
  const rk = seg(t, l.rev, l.rev + .35);
  if (rk > 0) { const [x, y] = cellXY(l.odd); c.save(); c.beginPath(); c.rect(0, GY - 30, W, ROWS * CELL + 60); c.moveTo(x + 70, y); c.arc(x, y, 70, 0, 7, true); c.fillStyle = `rgba(5,4,12,${.72 * rk})`; c.fill('evenodd'); c.restore();
    const s = 1 + .12 * Math.sin((t - l.rev) * 12) * (1 - rk * .5); c.save(); c.translate(x, y); c.scale(E.back(rk) * s, E.back(rk) * s);
    c.lineWidth = 12; c.strokeStyle = '#ffd600'; c.shadowColor = '#ffd600'; c.shadowBlur = 30; c.beginPath(); c.arc(0, 0, 70, 0, 7); c.stroke(); c.restore();
    pop(c, W / 2, 1530, rk, () => txt(c, li === 2 ? 'did you find it? 🤯' : 'found it? 👀', W / 2, 1530, { size: 62, fam: 'InterX', weight: 900, stroke: '#000', sw: 10 })); }
  c.restore();
};
