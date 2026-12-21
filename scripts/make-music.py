"""Composes the film's soundtrack from scratch (no samples) and writes public/film/calfit-film.m4a.
40 s at 120 bpm = 20 bars, so it loops with the film. Cue times match src/components/film.tsx.
Usage: npm run music   (needs numpy and ffmpeg)"""
import pathlib, subprocess, wave
import numpy as np

SR, LEN, BEAT = 44100, 40.0, 0.5
N = int(SR * LEN)
OUT = pathlib.Path(__file__).resolve().parent.parent / 'public' / 'film'
rng = np.random.default_rng(7)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
bus = {k: np.zeros((N, 2)) for k in ('drums', 'music', 'fx')}

def put(name, t, sig, gain=1.0, pan=0.0):
    """Adds a sound at time t. Tails wrap round to the start, which keeps the loop seamless."""
    idx = (int(t * SR) + np.arange(len(sig))) % N
    bus[name][idx, 0] += sig * gain * np.sqrt((1 - pan) / 2) * 1.414
    bus[name][idx, 1] += sig * gain * np.sqrt((1 + pan) / 2) * 1.414

def T(d): return np.arange(int(d * SR)) / SR
def soft(sig, a=0.003, r=0.01):
    n, m = int(a * SR), int(r * SR)
    sig = sig.copy(); sig[:n] *= np.linspace(0, 1, n); sig[-m:] *= np.linspace(1, 0, m)
    return sig
def band(sig, lo, hi):
    f = np.fft.rfftfreq(len(sig), 1 / SR); S = np.fft.rfft(sig)
    return np.fft.irfft(S / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4), len(sig))

# instruments
def kick():
    t = T(0.32); return soft(np.sin(2 * np.pi * (46 * t + 95 / 28 * (1 - np.exp(-28 * t)))) * np.exp(-9 * t), 0.001)
def clap():
    t = T(0.22); e = sum(np.where(t >= d, np.exp(-(t - d) * k), 0) for d, k in ((0, 160), (0.011, 160), (0.022, 24)))
    return soft(band(rng.standard_normal(len(t)), 900, 6500) * e, 0.001)
def hat(d=0.05):
    t = T(d); return soft(band(rng.standard_normal(len(t)), 7000, 15000) * np.exp(-t * 3 / d), 0.001)
def marimba(m, d=0.7):
    t = T(d); f = hz(m)
    return soft(np.sin(2 * np.pi * f * t) * np.exp(-6 * t) + 0.28 * np.sin(2 * np.pi * 3.93 * f * t) * np.exp(-22 * t) + 0.08 * np.sin(2 * np.pi * 9.5 * f * t) * np.exp(-50 * t), 0.002)
def keys(m, d):
    t = T(d + 0.25); f = hz(m); env = np.exp(-2.4 * t) * np.clip((d + 0.25 - t) / 0.25, 0, 1)
    return soft(np.sin(2 * np.pi * f * t + 1.1 * np.exp(-7 * t) * np.sin(2 * np.pi * 2 * f * t) + 0.2 * np.sin(2 * np.pi * f * t * 1.003)) * env, 0.004)
def bass(m, d):
    t = T(d); p = 2 * np.pi * hz(m) * t
    return soft(np.tanh(1.5 * (np.sin(p) + 0.35 * np.sin(2 * p) + 0.12 * np.sin(3 * p))) * np.exp(-1.6 * t), 0.004, 0.03)
def plop(m, d=0.2):
    t = T(d); return soft(np.sin(2 * np.pi * hz(m) * (t + 0.5 * (1 - np.exp(-30 * t)) / 30)) * np.exp(-16 * t), 0.002)
def whoosh(d=0.75):
    t = T(d); x = t / d; n = rng.standard_normal(len(t))
    return soft((band(n, 300, 1400) * (1 - x) + band(n, 1200, 6000) * x) * np.sin(np.pi * x) ** 2)

F, Dm, Bb, C = (41, [65, 69, 72, 76]), (38, [65, 69, 72, 76]), (46, [65, 69, 74, 77]), (48, [65, 70, 74, 79])
CHORDS = {4: F, 6: Dm, 8: Bb, 10: C, 12: F, 14: Dm, 16: Bb, 18: C, 20: F, 22: Dm, 24: Bb,
          26: (38, [65, 69, 72, 77]), 28: Bb, 30: C, 32: (38, [65, 69, 72, 77]), 36: (41, [65, 69, 72, 79])}
HOOK = [(0, 81), (0.75, 79), (1, 77), (1.75, 72), (2.5, 74), (3, 77)]  # beats, note
ANSWER = [(0, 84), (0.75, 81), (1.5, 79), (2, 77), (2.75, 79), (3.25, 81)]
QUIET = (26,)  # the bell gets a bar with a thinner groove

# groove
for bar, (root, notes) in CHORDS.items():
    for b in range(4):
        if bar in QUIET and b % 2: continue
        put('drums', bar + b * BEAT, kick(), 0.95)
        if b % 2: put('drums', bar + b * BEAT, clap(), 0.42)
        put('drums', bar + (b + 0.5) * BEAT, hat(0.09), 0.2, 0.2)
    for s in range(16): put('drums', bar + s * 0.125 + (0.012 if s % 2 else 0), hat(0.035), 0.07 + 0.04 * (s % 4 == 2), -0.3)
    for at_, d in ((0, 0.4), (0.75, 0.18), (1.5, 0.35), (2.5, 0.2), (3, 0.22), (3.5, 0.2)):
        put('music', bar + at_ * BEAT, bass(root + (12 if at_ == 3.5 else 0), d), 0.27)
    for at_, d in ((0, 0.3), (1.5, 0.22), (2.75, 0.2)):
        for i, m in enumerate(notes): put('music', bar + at_ * BEAT + i * 0.006, keys(m, d), 0.125, (i - 1.5) * 0.35)
for bar in (10, 12, 14, 18, 20, 22, 24, 28, 30, 32):
    for b, m in ANSWER if bar in (20, 24, 30) else HOOK: put('music', bar + b * BEAT, marimba(m), 0.2, 0.15)

# 0-4 s: one dot, then the room wakes up
for t, m, g in ((0.55, 65, 0.45), (0.95, 72, 0.32), (1.15, 77, 0.22)): put('fx', t, plop(m), g)
for i, m in enumerate((65, 69, 72, 76)): put('music', 1.5, keys(m, 1.6), 0.07, (i - 1.5) * 0.4)
for s in range(8): put('drums', 3 + s * 0.125, hat(0.04), 0.03 + s * 0.016)
for t in (3.0, 3.5): put('drums', t, kick(), 0.7)
for t in (3.5, 3.75, 3.875): put('drums', t, clap(), 0.2 + (t - 3.5) * 0.4)
# scene changes
for t in (2.5, 6.0, 10.0, 14.0, 18.0, 22.0, 26.0, 31.0): put('fx', t, whoosh(), 0.2)
# twelve streak days, the tap, the scan and the count, four sets
for i, m in enumerate((65, 67, 69, 72, 74, 77, 79, 81, 84, 86, 89, 93)): put('fx', 4 + i * 0.125, marimba(m, 0.5), 0.3, -0.6 + i * 0.11)
for i, m in enumerate((77, 81, 84, 89)):
    put('fx', 11.5 + i * 0.5, marimba(m), 0.36, 0.3); put('fx', 11.5 + i * 0.5, hat(0.02), 0.22, 0.3)
put('fx', 7.5, plop(72, 0.12), 0.45, 0.3); put('fx', 7.55, whoosh(0.4), 0.1, 0.3)
for t, m in ((8.5, 84), (8.625, 89), (9, 77), (9.125, 81), (9.25, 89)): put('fx', t, marimba(m), 0.32, 0.3)
# records: four steps up, then the stamp
for i, m in enumerate((72, 74, 77, 84)):
    put('fx', 15 + i * 0.5, marimba(m, 0.9), 0.36, 0.2); put('fx', 15 + i * 0.5, marimba(m + 12, 0.5), 0.12, 0.2)
put('drums', 17, clap(), 0.6); put('fx', 17, plop(53, 0.35), 0.6); put('fx', 17.125, marimba(89, 0.8), 0.25, 0.3)
# the board: one hop per person passed, then first place
for t, m in ((19.5, 72), (20, 77), (20.5, 81)): put('fx', t, plop(m - 12, 0.3), 0.42, 0.2); put('fx', t + 0.125, plop(m, 0.2), 0.25, 0.2)
for i, m in enumerate((77, 81, 84, 89)): put('fx', 21 + i * 0.0625, marimba(m, 0.9), 0.26, 0.2)
# friends: twelve likes, two cheers
for i in range(12): put('fx', 23.5 + i * 0.125, plop((77, 81, 84)[i % 3], 0.1), 0.16, 0.6 - i * 0.05)
for t, m in ((24, 69), (24.75, 74)): put('fx', t, plop(m, 0.3), 0.42, 0.3)
# notifications: a small bell for each that lands, then a switch
for i, m in enumerate((84, 86, 89, 93)):
    put('fx', 27 + i * 0.5, marimba(m, 0.9), 0.28, 0.3); put('fx', 27 + i * 0.5, plop(m - 24, 0.2), 0.3, 0.3)
put('fx', 29.5, hat(0.02), 0.5, 0.4); put('fx', 29.5, plop(60, 0.12), 0.45, 0.4); put('fx', 29.9, whoosh(0.6), 0.12, 0.4)
# nine people
for i, m in enumerate((72, 74, 77, 79, 81, 84, 86, 89, 91)): put('fx', 31.25 + i * 0.125, plop(m, 0.14), 0.22, np.cos(i) * 0.6)
# 34-36 s: drums drop out, the ring draws itself, the dot lands
for i in range(8): put('music', 34 + i * 0.125, marimba((70, 74, 77, 81)[i % 4] + 12 * (i // 4), 0.6), 0.14 + i * 0.012, -0.5 + i / 8)
for i, m in enumerate((58, 65, 69, 74)): put('music', 34, keys(m, 1), 0.1, (i - 1.5) * 0.4)
put('fx', 34.99, plop(65, 0.3), 0.6); put('drums', 35, kick(), 1.0)
for i, m in enumerate((60, 65, 70, 74, 79)): put('music', 35, keys(m, 0.9), 0.1, (i - 2) * 0.3)
for i, t in enumerate((35.5, 35.625, 35.75, 35.875)): put('drums', t, clap(), 0.16 + i * 0.07)
# 36 s: the name. Two notes, cal-fit, then let it ring
for t, m in ((36, 77), (36.25, 84), (38, 77), (38.25, 84)):
    put('fx', t, marimba(m, 1.4), 0.42); put('fx', t, marimba(m + 12, 1), 0.12)
put('drums', 38, kick(), 0.9); put('music', 38, bass(41, 1.2), 0.28)
for i, m in enumerate((53, 65, 69, 72, 79)): put('music', 38, keys(m, 1.7), 0.11, (i - 2) * 0.3)

# mix: duck the music under each kick, add a small room, limit gently
duck = np.ones(N)
for b in [x * BEAT for x in range(int(LEN / BEAT))]:
    if any(c <= b < c + 2 for c in CHORDS):
        i = int(b * SR); n = int(0.22 * SR); duck[i:i + n] = np.minimum(duck[i:i + n], 0.45 + 0.55 * np.linspace(0, 1, n) ** 0.7)
bus['music'] *= duck[:, None]
dry = bus['drums'] + bus['music'] + bus['fx']
send = 0.12 * bus['drums'] + 0.5 * bus['music'] + 0.8 * bus['fx']
t = T(1.1); wet = np.zeros_like(dry)
for c in (0, 1):
    ir = band(rng.standard_normal(len(t)), 250, 5500) * np.exp(-5.5 * t); ir /= np.sqrt((ir ** 2).sum())
    wet[:, c] = np.fft.irfft(np.fft.rfft(send[:, c]) * np.fft.rfft(ir, N), N)  # circular, so it loops too
mix = np.tanh((dry + 0.3 * wet) * 1.15)
mix *= 0.84 / np.abs(mix).max()

wav = OUT / 'music.wav'
with wave.open(str(wav), 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes())
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', wav, '-c:a', 'aac', '-b:a', '160k', OUT / 'calfit-film.m4a'], check=True)
wav.unlink()
print('Wrote public/film/calfit-film.m4a')
