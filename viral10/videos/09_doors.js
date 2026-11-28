// 09 — Monty Hall: "Stay or switch?" (debate bait — the comment section argues for you)
const DW = 270, DH = 460, DY = 720, DX = [95, 405, 715];
const T = { pick: 2.4, open: 4.8, ask: 7.4, ans: 11.2, ex: 13.2, end: 20.6 };
const V = { dur: 23, sfx: [{ t: 0, type: 'whoosh', d: .4 }, { t: T.pick, type: 'pop' }, { t: T.open, type: 'whoosh', d: .5 }, { t: T.open + .4, type: 'buzz', g: .7 }, { t: T.ask, type: 'snap' },
  { t: T.ans, type: 'boom' }, { t: T.ans, type: 'win' }, { t: T.ex, type: 'whoosh', d: .4 }, { t: T.end, type: 'pop' }], music: { bpm: 100, style: 'tense', vol: .38, t0: 2.2, t1: T.ans, bass: [55, 51.9, 49, 46.2] } };
for (let s = 0; s < 3; s++) V.sfx.push({ t: T.ask + .8 + s, type: 'tock' });
[0, 1, 2].forEach(r => V.sfx.push({ t: T.ex + .6 + r * 1.7, type: r === 0 ? 'buzz' : 'ding', g: .6 }));
function door(c, x, y, w, h, n, open, inside, hl) {
  rrect(c, x - 10, y - 10, w + 20, h + 20, 18); c.fillStyle = '#3b2a1e'; c.fill();
  c.fillStyle = '#120c08'; c.fillRect(x, y, w, h); if (open > 0) txt(c, inside, x + w / 2, y + h * .62, { size: w * .52, fam: 'InterX', alpha: open });
  const pw = w * (1 - .85 * E.io(open)); const g = c.createLinearGradient(x, 0, x + pw, 0); g.addColorStop(0, '#c0392b'); g.addColorStop(1, '#8e1f16');
  c.fillStyle = g; c.fillRect(x, y, pw, h); c.strokeStyle = 'rgba(0,0,0,.25)'; c.lineWidth = 6; c.strokeRect(x + pw * .12, y + h * .08, pw * .76, h * .36); c.strokeRect(x + pw * .12, y + h * .52, pw * .76, h * .38);
  if (open < .5) { txt(c, n, x + pw / 2, y + h * .26, { size: w * .3, color: '#ffd600', stroke: '#000', sw: 8 }); c.fillStyle = '#ffd600'; c.beginPath(); c.arc(x + pw * .86, y + h * .55, w * .03, 0, 7); c.fill(); }
  if (hl > 0) { c.save(); c.globalAlpha = hl; c.strokeStyle = '#ffd600'; c.lineWidth = 12; c.shadowColor = '#ffd600'; c.shadowBlur = 30; c.strokeRect(x - 22, y - 22, w + 44, h + 44); c.restore(); }
}
V.draw = (c, t) => {
  bgGrad(c, '#1b1530', '#07060d');
  if (t < T.ex) {
    if (t < T.pick) hook(c, [[['ONE'], ['DOOR'], ['HAS'], ['A'], ['CAR', '#ffd600'], ['🚗']], [['TWO'], ['HAVE'], ['GOATS', '#ff8a80'], ['🐐']]], t, .05, 360, 100);
    else if (t < T.open) txt(c, 'You pick DOOR 1', W / 2, 400, { size: 96, stroke: '#000', sw: 12, alpha: seg(t, T.pick, T.pick + .3) });
    else if (t < T.ask) txt(c, 'The host opens DOOR 3...', W / 2, 400, { size: 84, stroke: '#000', sw: 12, maxW: 980, alpha: seg(t, T.open, T.open + .3) });
    else if (t < T.ans) { pop(c, W / 2, 380, seg(t, T.ask, T.ask + .35), () => { txt(c, 'STAY OR SWITCH?', W / 2, 360, { size: 120, color: '#ffd600', stroke: '#000', sw: 14 });
      txt(c, 'pause & comment your answer 👇', W / 2, 490, { size: 52, fam: 'InterX', weight: 900 }); }); }
    else pop(c, W / 2, 380, seg(t, T.ans, T.ans + .35), () => { txt(c, 'ALWAYS SWITCH.', W / 2, 360, { size: 130, color: '#3ddc84', stroke: '#000', sw: 14 }); txt(c, "here's why 👇", W / 2, 490, { size: 56, fam: 'InterX', weight: 900 }); });
    const op3 = seg(t, T.open, T.open + .6), opAll = seg(t, T.ans, T.ans + .6);
    DX.forEach((x, i) => door(c, x, DY, DW, DH, i + 1, i === 2 ? op3 : opAll, i === 1 ? '🚗' : '🐐', i === 0 ? seg(t, T.pick, T.pick + .3) * (t < T.ans ? 1 : 0) : (i === 1 ? seg(t, T.ans, T.ans + .3) : 0)));
    if (t > T.ask && t < T.ans) { const s = Math.ceil(3 - (t - T.ask - .8)); if (s > 0 && s <= 3) txt(c, s, W / 2, 1400, { size: 140, color: '#fff', stroke: '#000', sw: 12 }); }
    return; }
  if (t < T.end) {
    txt(c, 'EVERY POSSIBLE GAME', W / 2, 300, { size: 84, stroke: '#000', sw: 12, alpha: seg(t, T.ex, T.ex + .3) });
    txt(c, 'you pick door 1', W / 2, 400, { size: 46, fam: 'InterX', weight: 800, color: 'rgba(255,255,255,.7)' });
    [0, 1, 2].forEach(r => { const k = seg(t, T.ex + .3 + r * 1.7, T.ex + .7 + r * 1.7); if (k <= 0) return; const y = 520 + r * 300; c.save(); c.globalAlpha = k;
      [0, 1, 2].forEach(i => door(c, 70 + i * 170, y, 140, 230, i + 1, 1, i === r ? '🚗' : '🐐', 0));
      txt(c, r === 0 ? 'STAY wins' : 'SWITCH wins', 840, y + 90, { size: 70, color: r === 0 ? '#ff8a80' : '#3ddc84', stroke: '#000', sw: 10 });
      txt(c, r === 0 ? '❌ switch loses' : '❌ stay loses', 840, y + 170, { size: 36, fam: 'InterX', weight: 800, color: 'rgba(255,255,255,.6)' }); c.restore(); });
    pop(c, W / 2, 1470, seg(t, T.ex + 5.4, T.ex + 5.8), () => txt(c, 'SWITCH WINS 2 OUT OF 3 🤯', W / 2, 1470, { size: 84, color: '#ffd600', stroke: '#000', sw: 12, maxW: 980 }));
    return; }
  pop(c, W / 2, 960, seg(t, T.end, T.end + .35), () => { txt(c, 'STILL', W / 2, 860, { size: 140, stroke: '#000', sw: 14 }); txt(c, "DON'T BELIEVE IT?", W / 2, 1000, { size: 110, color: '#ffd600', stroke: '#000', sw: 14 }); txt(c, 'argue in the comments 👇', W / 2, 1130, { size: 56, fam: 'InterX', weight: 900 }); });
};
