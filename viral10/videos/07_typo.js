// 07 — "Your brain shouldn't be able to read this" (typoglycemia + leetspeak)
const P1 = "It deosn't mttaer in waht oredr the ltteers in a wrod are. The olny iprmoatnt tihng is taht the frist and lsat ltteer are in the rghit pclae. Yuor brian deos the rset.".split(' ');
const P2 = '7H15 M3554G3 PR0V35 H0W 0UR M1ND5 C4N D0 4M4Z1NG 7H1NG5! 1MPR3551V3, R1GH7?'.split(' ');
const A = { t0: 2.2, per: .2 }, B = { t0: 9.6, per: .3 };
const V = { dur: 18.4, sfx: [{ t: 0, type: 'whoosh', d: .4 }, { t: 9.2, type: 'whoosh', d: .4 }, { t: 15.8, type: 'win' }], music: { bpm: 104, style: 'pulse', vol: .35, t0: 2.2, t1: 15.8, bass: [55, 61.7, 49, 46.2] } };
P1.forEach((w, i) => V.sfx.push({ t: A.t0 + i * A.per, type: 'tick', g: .45 })); P2.forEach((w, i) => V.sfx.push({ t: B.t0 + i * B.per, type: 'tick', g: .5 }));
function para(c, words, t, s, size, fam, col) {
  c.font = font(size, fam, fam === 'InterX' ? 900 : ''); const lines = []; let cur = []; let cw = 0; const maxW = 900, gap = size * .3;
  words.forEach(w => { const ww = c.measureText(w).width; if (cw + ww > maxW && cur.length) { lines.push(cur); cur = []; cw = 0; } cur.push([w, ww]); cw += ww + gap; }); lines.push(cur);
  const lh = size * 1.32, y0 = 1000 - lines.length * lh / 2; let i = 0;
  lines.forEach((ln, li) => { const tw = ln.reduce((a, b) => a + b[1] + gap, -gap); let x = W / 2 - tw / 2;
    ln.forEach(([w, ww]) => { const k = seg(t, s.t0 + i * s.per, s.t0 + i * s.per + .25); i++;
      if (k > 0) { c.save(); c.globalAlpha = k; c.translate(0, (1 - E.out(k)) * 30); txt(c, w, x, y0 + li * lh, { size, fam, weight: 900, align: 'left', color: col }); c.restore(); }
      x += ww + gap; }); });
}
V.draw = (c, t) => {
  bgGrad(c, '#f6f1e7', '#e8dfcc');
  if (t < 2.2) { hook(c, [[['YOUR'], ['BRAIN', '#ff3d57']], [['SHOULDN\'T'], ['READ'], ['THIS']]], t, .05, 840, 140, { stroke: '#111' }); return; }
  if (t < 9.2) { txt(c, 'read it fast 👇', W / 2, 330, { size: 56, fam: 'InterX', weight: 900, color: '#111' }); para(c, P1, t, A, 66, 'InterX', '#151515'); return; }
  if (t < 15.8) { pop(c, W / 2, 340, seg(t, 9.2, 9.55), () => txt(c, 'OK... NOW THIS ONE 👀', W / 2, 340, { size: 84, color: '#ff3d57', stroke: '#111', sw: 4 })); para(c, P2, t, B, 92, 'Anton', '#151515'); return; }
  c.fillStyle = '#111'; c.fillRect(0, 0, W, H);
  pop(c, W / 2, 960, seg(t, 15.85, 16.2), () => { txt(c, 'READ BOTH?', W / 2, 870, { size: 140, stroke: '#000', sw: 12 }); txt(c, 'YOUR BRAIN IS WILD 🧠', W / 2, 1010, { size: 100, color: '#ffd600', stroke: '#000', sw: 12, maxW: 980 });
    txt(c, "comment 'EASY' if it was", W / 2, 1140, { size: 56, fam: 'InterX', weight: 900 }); });
};
