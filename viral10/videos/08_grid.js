// 08 — Scintillating grid illusion: "Count the black dots" (answer: zero)
const SP = 112, LW = 15, DR = 12; const T_ANS = 9.6;
const V = { dur: 15, sfx: [{ t: 0, type: 'whoosh', d: .4 }, { t: 1.8, type: 'snap' }, { t: T_ANS, type: 'boom' }, { t: T_ANS, type: 'shimmer' }, { t: 13, type: 'pop' }], music: { bpm: 90, style: 'tense', vol: .4, t0: 1.8, t1: T_ANS, bass: [41.2, 41.2, 43.6, 38.9] } };
for (let s = 0; s < 7; s++) V.sfx.push({ t: 2.3 + s, type: 'heart', g: .8 });
function grid(c, z, hi) { c.save(); c.translate(W / 2, 1010); c.scale(z, z); c.translate(-W / 2, -1010);
  c.fillStyle = '#000'; c.fillRect(-400, 0, W + 800, H); const n = 14, o = W / 2 - SP * 7, oy = 1010 - SP * 9;
  c.fillStyle = '#7d7d7d'; for (let i = -4; i <= n + 4; i++) { c.fillRect(o + i * SP - LW / 2, 0, LW, H); } for (let j = -2; j <= 20; j++) c.fillRect(-400, oy + j * SP - LW / 2, W + 800, LW);
  for (let i = -4; i <= n + 4; i++) for (let j = -2; j <= 20; j++) { c.fillStyle = hi ? `hsl(${(i * 37 + j * 23) % 360},100%,60%)` : '#fff'; c.beginPath(); c.arc(o + i * SP, oy + j * SP, DR, 0, 7); c.fill(); }
  c.restore(); }
V.draw = (c, t) => {
  const z = t < T_ANS ? 1 + .05 * seg(t, 1.8, T_ANS) : 1.05 - .05 * E.io(seg(t, T_ANS, T_ANS + 1));
  grid(c, z, t > T_ANS + .2 && t < 13 && Math.floor(t * 4) % 2 === 0);
  c.fillStyle = '#000'; c.fillRect(0, 0, W, 520);
  if (t < T_ANS) { hook(c, [[['COUNT'], ['THE']], [['BLACK', '#fff'], ['DOTS ⚫']]], t, .05, 250, 130);
    if (t > 1.8) { bar(c, 1 - seg(t, 2, T_ANS - .2), 470, '#ffd600', { h: 18 }); } }
  else { pop(c, W / 2, 300, seg(t, T_ANS, T_ANS + .35), () => { txt(c, 'THERE ARE ZERO.', W / 2, 250, { size: 120, color: '#ffd600', stroke: '#000', sw: 12 }); txt(c, 'your brain invented them 🤯', W / 2, 390, { size: 58, fam: 'InterX', weight: 900 }); }); }
  if (t > 13) { c.fillStyle = `rgba(0,0,0,${.85 * seg(t, 13, 13.3)})`; c.fillRect(0, 0, W, H);
    pop(c, W / 2, 960, seg(t, 13, 13.4), () => { txt(c, 'HOW MANY', W / 2, 890, { size: 130, stroke: '#000', sw: 14 }); txt(c, 'DID YOU COUNT? 👇', W / 2, 1030, { size: 110, color: '#ffd600', stroke: '#000', sw: 14 }); }); }
};
