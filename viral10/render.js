// node render.js <video> [fps=30] [workers=4] [--times=a,b]  -> frames/<video>/*.jpg + sfx.json
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const v = process.argv[2], fps = +process.argv[3] || 30, workers = +process.argv[4] || 4;
const timesArg = process.argv.find(a => a.startsWith('--times='));
const out = path.join(__dirname, timesArg ? 'stills' : 'frames', v); fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const url = 'file://' + path.join(__dirname, 'host.html') + '?v=' + v;
(async () => {
  const browser = await chromium.launch({ args: ['--force-color-profile=srgb'] });
  const open = async () => { const p = await browser.newPage({ viewport: { width: 540, height: 960 } });
    p.on('pageerror', e => console.error('PAGEERR', e.message)); await p.goto(url); await p.evaluate(() => window.ready); return p; };
  const probe = await open();
  const dur = await probe.evaluate(() => window.DURATION);
  fs.writeFileSync(path.join(out, 'sfx.json'), JSON.stringify({ dur, sfx: await probe.evaluate(() => window.SFX), music: await probe.evaluate(() => window.MUSIC) }));
  await probe.close();
  const jobs = timesArg ? timesArg.slice(8).split(',').map(t => ({ t: +t, f: `t_${t}.jpg` }))
    : Array.from({ length: Math.round(dur * fps) }, (_, n) => ({ t: n / fps, f: String(n).padStart(5, '0') + '.jpg' }));
  const t0 = Date.now();
  await Promise.all(Array.from({ length: workers }, async (_, w) => { const p = await open();
    for (let i = w; i < jobs.length; i += workers) {
      const d = await p.evaluate(t => { renderAt(t); return grab(0.93); }, jobs[i].t);
      fs.writeFileSync(path.join(out, jobs[i].f), Buffer.from(d.split(',')[1], 'base64'));
    } await p.close(); }));
  await browser.close(); console.log(v, 'dur', dur, 'frames', jobs.length, ((Date.now() - t0) / 1000).toFixed(1) + 's');
})();
