// 05 — Stroop test: "Say the COLOR, not the word" with escalating speed
const C = { RED: '#ff2d2d', BLUE: '#2f7bff', GREEN: '#22d65b', YELLOW: '#ffe100', PURPLE: '#b14dff', ORANGE: '#ff8a00', PINK: '#ff5fd2' };
const NAMES = Object.keys(C); const R = rng(77);
const LV = [{ n: 'LEVEL 1', per: 1.25, k: 6, col: '#22d65b' }, { n: 'LEVEL 2', per: .72, k: 8, col: '#ffb300' }, { n: 'LEVEL 3 · IMPOSSIBLE', per: .42, k: 12, col: '#ff2d2d' }];
let t = 2.2; const WORDS = []; const V = { dur: 0, sfx: [{ t: 0, type: 'whoosh', d: .4 }], music: { bpm: 120, style: 'drive', vol: .38, t0: 2.2, t1: 21 } };
LV.forEach((l, li) => { l.t0 = t; V.sfx.push({ t, type: 'snap' });
  for (let i = 0; i < l.k; i++) { let w, c; do { w = NAMES[Math.floor(R() * NAMES.length)]; c = NAMES[Math.floor(R() * NAMES.length)]; } while (w === c);
    WORDS.push({ t: t + .55 + i * l.per, w, c, l: li }); V.sfx.push({ t: t + .55 + i * l.per, type: 'pluck', f: [330, 392, 440, 523][i % 4] * (1 + li * .25), g: .7 }); }
  t += .55 + l.k * l.per + .35; l.t1 = t; });
const T_END = t; V.dur = +(T_END + 2.6).toFixed(2); V.sfx.push({ t: T_END, type: 'boom', g: .5 }, { t: T_END + .1, type: 'pop' });
V.draw = (c, t) => {
  c.fillStyle = '#0a0a0f'; c.fillRect(0, 0, W, H);
  if (t < 2.2) { hook(c, [[['SAY'], ['THE'], ['COLOR,', '#ffe100']], [['NOT'], ['THE'], ['WORD', '#ff2d2d']]], t, .05, 820, 150);
    txt(c, '(out loud 🗣️)', W / 2, 1100, { size: 62, fam: 'InterX', weight: 900, alpha: seg(t, .8, 1.1) }); return; }
  if (t >= T_END) { pop(c, W / 2, 960, seg(t, T_END + .05, T_END + .4), () => { txt(c, 'HOW FAR', W / 2, 870, { size: 150, stroke: '#000', sw: 16 }); txt(c, 'DID YOU GET? 👇', W / 2, 1030, { size: 130, color: '#ffe100', stroke: '#000', sw: 16 }); }); return; }
  const li = LV.findIndex(l => t < l.t1); const l = LV[li];
  pop(c, W / 2, 330, seg(t, l.t0, l.t0 + .35), () => { c.font = font(54, 'InterX', 900); const w = c.measureText(l.n).width + 80;
    rrect(c, W / 2 - w / 2, 290, w, 84, 42); c.fillStyle = l.col; c.fill(); txt(c, l.n, W / 2, 333, { size: 54, fam: 'InterX', weight: 900, color: '#0a0a0f' }); });
  txt(c, 'say the COLOR 🗣️', W / 2, 450, { size: 48, fam: 'InterX', weight: 800, color: 'rgba(255,255,255,.6)' });
  const cur = WORDS.filter(w => w.l === li && w.t <= t).pop();
  if (cur) { const k = seg(t, cur.t, cur.t + .12); c.save(); c.translate(W / 2, 960); const s = .7 + .3 * E.back(k); c.scale(s, s);
    txt(c, cur.w, 0, 0, { size: 230, color: C[cur.c] }); c.restore(); }
  const idx = WORDS.filter(w => w.l === li && w.t <= t).length; bar(c, idx / l.k, 1400, l.col, { h: 20 });
};
