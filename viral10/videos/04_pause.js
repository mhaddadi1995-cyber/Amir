// 04 — "Pause the video to get your superpower" (comment magnet; every frame is a different result)
const POW = [['🌀', 'TELEPORTATION'], ['👻', 'INVISIBILITY'], ['🧠', 'READ MINDS'], ['⚡', 'SUPER SPEED'], ['💸', 'UNLIMITED MONEY'], ['🐶', 'TALK TO ANIMALS'],
  ['♾️', 'IMMORTALITY'], ['🍀', 'INFINITE LUCK'], ['📚', 'PERFECT MEMORY'], ['🗣️', 'SPEAK EVERY LANGUAGE'], ['🕊️', 'FLYING'], ['⏪', 'UNDO ANY MISTAKE'],
  ['🐠', 'BREATHE UNDERWATER'], ['⛈️', 'CONTROL WEATHER'], ['🦎', 'SHAPE-SHIFTING'], ['🥲', 'NOTHING. SORRY.'], ['⏸️', 'FREEZE TIME'], ['💚', 'INSTANT HEALING'],
  ['😴', 'NEVER NEED SLEEP'], ['🔁', 'PAUSE AGAIN 😂']];
const COLS = ['#ff3d57', '#7c4dff', '#00b0ff', '#00c853', '#ffab00', '#ff6d00', '#d500f9', '#1de9b6'];
const T0 = 1.7, T1 = 10.7, STEP = 3 / 30;
const V = { dur: 12.4, sfx: [{ t: 0, type: 'whoosh', d: .4 }, { t: T0, type: 'snap' }, { t: T1, type: 'boom', g: .6 }, { t: T1 + .1, type: 'pop' }], music: { bpm: 128, style: 'drive', vol: .45, t0: T0, t1: T1 } };
for (let t = T0; t < T1; t += STEP * 2) V.sfx.push({ t, type: 'tick', g: .5 });
V.draw = (c, t) => {
  if (t < T0 || t >= T1) { bgGrad(c, '#1a0f3a', '#060310');
    if (t < T0) { hook(c, [[['PAUSE'], ['THE'], ['VIDEO', '#ffd600']], [['TO'], ['GET'], ['YOUR']], [['SUPERPOWER', '#00e5ff']]], t, .05, 800, 132);
      txt(c, '⏸️', W / 2, 520, { size: 170, fam: 'InterX', alpha: seg(t, .6, .9) }); }
    else pop(c, W / 2, 960, seg(t, T1 + .05, T1 + .4), () => { txt(c, 'WHAT DID', W / 2, 860, { size: 140, stroke: '#000', sw: 16 }); txt(c, 'YOU GET? 👇', W / 2, 1010, { size: 140, color: '#ffd600', stroke: '#000', sw: 16 }); });
    return; }
  const n = Math.floor((t - T0) / STEP); const R = rng(n * 7 + 1); const p = POW[Math.floor(R() * POW.length)]; const col = COLS[n % COLS.length];
  c.fillStyle = col; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = .12; for (let i = 0; i < 14; i++) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(540, 960); c.arc(540, 960, 1600, i * .449 + n * .05, i * .449 + .22 + n * .05); c.fill(); } c.restore();
  txt(c, 'YOUR 2027 SUPERPOWER', W / 2, 300, { size: 64, fam: 'InterX', weight: 900, color: '#fff', stroke: 'rgba(0,0,0,.6)', sw: 10 });
  rrect(c, 110, 520, 860, 860, 60); c.fillStyle = '#fff'; c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 50; c.fill(); c.shadowColor = 'transparent';
  txt(c, p[0], W / 2, 830, { size: 300, fam: 'InterX' });
  txt(c, p[1], W / 2, 1180, { size: 104, color: '#111', maxW: 780 });
  txt(c, 'comment what you got 👇', W / 2, 1490, { size: 52, fam: 'InterX', weight: 900, color: '#fff', stroke: 'rgba(0,0,0,.6)', sw: 10 });
};
