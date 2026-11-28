// 06 — "How long is a billion seconds?" scale infographic (share magnet)
const fmt = n => Math.round(n).toLocaleString('en-US');
const ST = [{ t0: 2.3, n: 1e6, lab: '1 MILLION SECONDS', ans: '11.6 DAYS', col: '#00e5ff' },
  { t0: 7.3, n: 1e9, lab: '1 BILLION SECONDS', ans: '31.7 YEARS', col: '#ffd600' },
  { t0: 12.6, n: 1e12, lab: '1 TRILLION SECONDS', ans: '31,700 YEARS', col: '#ff3d57' }];
const V = { dur: 21.5, sfx: [{ t: 0, type: 'whoosh', d: .4 }], music: { bpm: 96, style: 'pulse', vol: .4, t0: 2.3, t1: 18.8, bass: [55, 49, 43.6, 49] } };
ST.forEach(s => { s.rev = s.t0 + 1.9; V.sfx.push({ t: s.t0, type: 'snap' }, { t: s.t0 + .2, type: 'riser', d: 1.7 }, { t: s.rev, type: 'boom', g: .8 }, { t: s.rev, type: 'ding', g: .6 }); });
V.sfx.push({ t: 18.8, type: 'whoosh', d: .5 }, { t: 19, type: 'pop' });
V.draw = (c, t) => {
  bgGrad(c, '#0b1026', '#020308');
  if (t < 2.3) { hook(c, [[['HOW'], ['LONG'], ['IS']], [['A'], ['BILLION', '#ffd600']], [['SECONDS?']]], t, .05, 760, 150); txt(c, 'guess before the end 🤔', W / 2, 1180, { size: 54, fam: 'InterX', weight: 900, alpha: seg(t, .9, 1.2) }); return; }
  if (t >= 18.8) { pop(c, W / 2, 960, seg(t, 18.9, 19.3), () => { txt(c, 'NOW IMAGINE', W / 2, 820, { size: 120, stroke: '#000', sw: 14 }); txt(c, 'HAVING $1 BILLION', W / 2, 950, { size: 120, color: '#ffd600', stroke: '#000', sw: 14, maxW: 960 }); txt(c, 'send this to a friend 🤯', W / 2, 1090, { size: 58, fam: 'InterX', weight: 900 }); }); return; }
  const si = t < ST[1].t0 ? 0 : t < ST[2].t0 ? 1 : 2; const s = ST[si];
  c.save(); shake(c, t, s.rev, 16, .3);
  pop(c, W / 2, 330, seg(t, s.t0, s.t0 + .35), () => txt(c, s.lab, W / 2, 330, { size: 92, color: s.col, stroke: '#000', sw: 12, maxW: 960 }));
  const k = E.io(seg(t, s.t0 + .2, s.rev)); txt(c, fmt(s.n * k), W / 2, 470, { size: 64, fam: 'InterX', weight: 900, color: 'rgba(255,255,255,.75)' });
  const rk = seg(t, s.rev, s.rev + .4);
  if (rk > 0) { pop(c, W / 2, 650, rk, () => { txt(c, '=', W / 2, 575, { size: 80, color: '#fff' }); txt(c, s.ans, W / 2, 735, { size: 170, color: '#fff', stroke: s.col, sw: 6, shadow: s.col, blur: 40 }); }); }
  const vk = seg(t, s.rev + .2, s.rev + 2.2);
  if (si === 0) { // calendar of 12 days filling
    for (let d = 0; d < 12; d++) { const x = 170 + (d % 4) * 190, y = 900 + Math.floor(d / 4) * 190; const f = clamp(vk * 12 - d);
      rrect(c, x, y, 160, 160, 22); c.fillStyle = 'rgba(255,255,255,.08)'; c.fill(); if (f > 0) { c.save(); c.globalAlpha = f; rrect(c, x, y, 160 * (d === 11 ? .6 : 1), 160, 22); c.fillStyle = s.col; c.fill(); c.restore(); }
      txt(c, 'DAY ' + (d + 1), x + 80, y + 80, { size: 38, fam: 'InterX', weight: 900, color: f > .5 ? '#021' : 'rgba(255,255,255,.5)' }); } }
  if (si === 1) { // life bar
    const x = 120, w = 840, y = 1050; rrect(c, x, y, w, 70, 35); c.fillStyle = 'rgba(255,255,255,.1)'; c.fill(); rrect(c, x, y, Math.max(70, w * vk), 70, 35); c.fillStyle = s.col; c.fill();
    txt(c, '👶', x + 10, y - 90, { size: 110, fam: 'InterX', align: 'left' }); txt(c, vk > .95 ? '🧔' : '🧒', x + Math.max(70, w * vk) - 60, y + 160, { size: 110, fam: 'InterX' });
    txt(c, 'born today → ' + (vk > .95 ? 'pushing 32 when it ends' : '...'), W / 2, 1360, { size: 50, fam: 'InterX', weight: 800, alpha: seg(t, s.rev + .4, s.rev + .8) }); }
  if (si === 2) { // timeline into the past
    const y = 1080, x0 = 960, x1 = 120; c.strokeStyle = 'rgba(255,255,255,.4)'; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, y); c.lineTo(lerp(x0, x1, vk), y); c.stroke();
    const mk = (yrs, e, l1, up, al) => { const p = yrs / 31700; if (vk < p) return; const x = lerp(x0, x1, p); c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill();
      txt(c, e, x, y + (up ? -100 : 110), { size: 100, fam: 'InterX' }); txt(c, l1, x + (al === 'right' ? 40 : al === 'left' ? -40 : 0), y + (up ? -200 : 200), { size: 36, fam: 'InterX', weight: 900, align: al || 'center' }); };
    mk(0, '📱', 'TODAY', true, 'right'); mk(4500, '🏛️', 'PYRAMIDS · 4,500 yrs ago', false, 'right'); mk(31700, '🦣', 'MAMMOTHS & CAVE ART', true, 'left');
    txt(c, 'it started before the pyramids... by 27,000 years', W / 2, 1420, { size: 42, fam: 'InterX', weight: 800, alpha: seg(t, s.rev + 1.2, s.rev + 1.6), maxW: 960 }); }
  c.restore(); flash(c, t, s.rev, .25);
};
