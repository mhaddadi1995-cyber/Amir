# python3 synth.py <sfx.json> <out.wav> : synthesizes SFX events + optional music bed, mastered to ~-14 LUFS-ish
import json, sys, numpy as np, wave
SR = 48000
spec = json.load(open(sys.argv[1])); dur = spec['dur'] + 0.3
N = int(SR * dur); L = np.zeros(N); R = np.zeros(N)
rs = np.random.RandomState(7)
def env(n, a=0.003, d=0.2):
    t = np.arange(n) / SR; e = np.exp(-t / max(d, 1e-4)); na = int(a * SR)
    if na > 0: e[:na] *= np.linspace(0, 1, na)
    return e
def tone(f, d, decay, harm=((1, 1),), a=0.003):
    n = int(d * SR); t = np.arange(n) / SR
    f = np.broadcast_to(np.asarray(f, float), (n,)) if np.ndim(f) else np.full(n, f)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return sum(g * np.sin(h * ph) for h, g in harm) * env(n, a, decay)
def noise(d, decay, a=0.002): n = int(d * SR); return rs.randn(n) * env(n, a, decay)
def lp(x, k):  # one-pole lowpass, k in (0,1)
    y = np.zeros_like(x); s = 0.0
    for i in range(len(x)): s += k * (x[i] - s); y[i] = s
    return y
def hp(x, k): return x - lp(x, k)
def M(*xs):
    n = max(len(x) for x in xs); return sum(np.pad(x, (0, n - len(x))) for x in xs)
def D(x, sec): return np.pad(x, (int(sec * SR), 0))
def mk(e):
    ty = e['type']; f = e.get('f', 440); d = e.get('d', 0.5)
    if ty == 'tick': return M(hp(noise(.03, .006), .5) * .5, tone(2400, .03, .008) * .4)
    if ty == 'tock': return tone(1100, .06, .02) * .7
    if ty == 'pop': n = int(.09 * SR); return tone(np.linspace(900, 220, n), .09, .04) * .9
    if ty == 'note': return tone(f, max(d, .6), e.get('decay', .35), ((1, 1), (2, .35), (3, .12), (4.2, .08)), .002) * .55
    if ty == 'pluck': return tone(f, .5, .12, ((1, 1), (2, .5), (3, .25))) * .5
    if ty == 'ding': return M(tone(1318, 1.4, .45, ((1, 1), (2.01, .5), (3.0, .2))) * .5, tone(1975, 1.2, .35) * .25)
    if ty == 'win': return M(*[D(tone(fr, .7, .25, ((1, 1), (2, .3))), i * .09) for i, fr in enumerate([784, 988, 1175, 1568])]) * .35
    if ty == 'buzz': n = int(.45 * SR); t = np.arange(n) / SR; return np.sign(np.sin(2 * np.pi * 110 * t)) * env(n, .005, .3) * .25
    if ty == 'boom': n = int(1.0 * SR); return M(tone(np.linspace(90, 38, n), 1.0, .35), lp(noise(.5, .08), .08) * .6)
    if ty == 'snap': return M(hp(noise(.12, .03), .3) * .7, tone(180, .12, .04) * .5)
    if ty == 'whoosh':
        n = int(d * SR); x = rs.randn(n); s = np.sin(np.linspace(0, np.pi, n)) ** 2
        return lp(x, .12) * s * .7
    if ty == 'riser':
        n = int(d * SR); s = np.linspace(0, 1, n) ** 2
        return M(lp(rs.randn(n), .25) * .35, tone(np.linspace(200, 1400, n), d, 99, ((1, .5), (2.01, .2)))) * s * .5
    if ty == 'hum':
        n = int(d * SR); t = np.arange(n) / SR; fade = np.minimum(1, np.minimum(t / .8, (d - t) / .8))
        return (np.sin(2 * np.pi * 55 * t) * .5 + np.sin(2 * np.pi * 82.4 * t) * .3 + np.sin(2 * np.pi * 110.3 * t) * .15) * fade * .45
    if ty == 'heart': return M(tone(60, .3, .07), D(tone(55, .3, .07), .16) * .7)
    if ty == 'swish': n = int(.18 * SR); return hp(rs.randn(n), .4) * np.sin(np.linspace(0, np.pi, n)) * .35
    if ty == 'shimmer': return M(*[D(tone(fr, .5, .15), i * .05) for i, fr in enumerate([2093, 2637, 3136, 3951, 4186])]) * .15
    raise ValueError(ty)
def add(x, t, g=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    x = x[:N - i] * g; L[i:i + len(x)] += x * (1 - max(pan, 0)); R[i:i + len(x)] += x * (1 + min(pan, 0))
cache = {}
for e in spec['sfx']:
    key = json.dumps({k: v for k, v in e.items() if k not in ('t', 'g', 'pan')}, sort_keys=True)
    if key not in cache: cache[key] = mk(e)
    add(cache[key], e['t'], e.get('g', 1.0), e.get('pan', 0.0))
m = spec.get('music')
if m:  # simple beat bed: kick, hat, bass, optional pad
    bpm = m['bpm']; beat = 60 / bpm; t0 = m.get('t0', 0); t1 = m.get('t1', spec['dur']); vol = m.get('vol', .5)
    kick = tone(np.linspace(150, 45, int(.35 * SR)), .35, .12) * 1.1
    hat = hp(noise(.05, .012), .6) * .25
    roots = m.get('bass', [55, 55, 65.4, 49])
    k = 0; t = t0
    while t < t1:
        if m.get('style') != 'tense' or k % 2 == 0: add(kick, t, vol)
        add(hat, t + beat / 2, vol * .8)
        if m.get('style') == 'drive': add(hat, t + beat / 4, vol * .4); add(hat, t + 3 * beat / 4, vol * .4)
        r = roots[(k // 4) % len(roots)]
        add(tone(r, beat * .9, beat * .5, ((1, 1), (2, .4), (3, .15))) * .55, t + (beat / 2 if m.get('style') == 'drive' else 0), vol)
        k += 1; t += beat
mix = np.stack([L, R], 1)
mix = np.tanh(mix * 1.6) / 1.6            # soft clip
rms = np.sqrt(np.mean(mix ** 2) + 1e-9); mix *= 0.17 / rms   # ~ -15 dBFS RMS
mix = np.clip(mix, -.98, .98)
with wave.open(sys.argv[2], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
print('wav', sys.argv[2], round(dur, 2))
