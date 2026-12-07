"""Generate a generic SFX kit (synthesized, so no licensing issues).

Usage: python3 scripts/make-sfx.py   -> writes public/sfx/*.wav
Only needs numpy.
"""
import math
import os
import wave

import numpy as np

SR = 44100
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(7)


def t(dur):
    return np.arange(int(SR * dur)) / SR


def env(n, attack, release, curve=3.0):
    a = int(SR * attack)
    e = np.ones(n)
    if a > 0:
        e[:a] = np.linspace(0, 1, a)
    rel = np.linspace(1, 0, n - a) ** curve
    e[a:] = rel
    return e


def biquad(x, kind, f, q=0.7):
    """RBJ biquad; f may be a scalar or an array (time-varying sweep)."""
    f = np.broadcast_to(np.asarray(f, dtype=float), x.shape)
    y = np.zeros_like(x)
    x1 = x2 = y1 = y2 = 0.0
    for i in range(len(x)):
        w0 = 2 * math.pi * min(f[i], SR * 0.45) / SR
        cw, sw = math.cos(w0), math.sin(w0)
        alpha = sw / (2 * q)
        if kind == "lp":
            b0, b1, b2 = (1 - cw) / 2, 1 - cw, (1 - cw) / 2
        elif kind == "hp":
            b0, b1, b2 = (1 + cw) / 2, -(1 + cw), (1 + cw) / 2
        else:  # band-pass
            b0, b1, b2 = alpha, 0.0, -alpha
        a0, a1, a2 = 1 + alpha, -2 * cw, 1 - alpha
        yi = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0
        x2, x1, y2, y1 = x1, x[i], y1, yi
        y[i] = yi
    return y


def sweep_sine(f0, f1, dur, curve="exp"):
    n = int(SR * dur)
    if curve == "exp":
        f = f0 * (f1 / f0) ** np.linspace(0, 1, n)
    else:
        f = np.linspace(f0, f1, n)
    return np.sin(2 * math.pi * np.cumsum(f) / SR)


def noise(dur):
    return rng.uniform(-1, 1, int(SR * dur))


def pad(x, dur):
    out = np.zeros(int(SR * dur))
    out[: len(x)] += x[: len(out)]
    return out


def save(name, x, peak_db=-3.0):
    x = x - np.mean(x)
    x = x / (np.max(np.abs(x)) + 1e-9) * (10 ** (peak_db / 20))
    fade = int(SR * 0.004)
    x[-fade:] *= np.linspace(1, 0, fade)
    os.makedirs(OUT, exist_ok=True)
    with wave.open(os.path.join(OUT, f"{name}.wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes((x * 32767).astype(np.int16).tobytes())
    print(f"{name:10s} {len(x) / SR:.2f}s")


# --- whoosh: band-passed noise sweeping up then down (transitions, route draw)
d = 0.5
n = noise(d)
f = 300 + 3200 * np.sin(np.linspace(0, math.pi, len(n))) ** 2
save("whoosh", biquad(n, "bp", f, q=1.2) * env(len(n), 0.22, 0.28, 2))

# --- pop: quick pitched blip (chip / text appears)
d = 0.09
x = sweep_sine(900, 380, d) * env(int(SR * d), 0.002, 0.087, 2.5)
save("pop", pad(x, 0.12))

# --- tick: tiny click (timer, count-up)
d = 0.03
x = biquad(noise(d), "hp", 3000) * env(int(SR * d), 0.0005, 0.03, 4) + 0.4 * sweep_sine(2400, 2000, d) * env(int(SR * d), 0.0005, 0.03, 6)
save("tick", pad(x, 0.05))

# --- kick: ball strike thump (pass)
d = 0.16
body = sweep_sine(160, 55, d) * env(int(SR * d), 0.001, 0.16, 2.5)
snap = biquad(noise(0.02), "hp", 1500) * env(int(SR * 0.02), 0.0005, 0.02, 3)
save("kick", pad(body + 0.5 * pad(snap, d), 0.2))

# --- shot: harder strike, more low end + longer tail
d = 0.25
body = sweep_sine(200, 45, d) * env(int(SR * d), 0.001, 0.25, 2)
snap = biquad(noise(0.035), "hp", 1200) * env(int(SR * 0.035), 0.0005, 0.035, 2)
save("shot", pad(body + 0.8 * pad(snap, d), 0.3))

# --- net: ball hits the net (soft swish + rustle)
d = 0.55
n = noise(d)
save("net", biquad(n, "bp", np.linspace(2500, 900, len(n)), q=0.8) * env(len(n), 0.01, 0.54, 2.2))

# --- whistle: referee "fweet" with trill
d = 0.7
tt = t(d)
trill = 0.55 + 0.45 * (np.sin(2 * math.pi * 28 * tt) > 0)
tone = np.sin(2 * math.pi * (2900 + 40 * np.sin(2 * math.pi * 6 * tt)) * tt)
breath = biquad(noise(d), "bp", 2900, q=4) * 0.25
e = env(len(tt), 0.03, 0.12, 1)
e[: int(SR * 0.58)] = np.minimum(1, np.linspace(0, 20, int(SR * 0.58)))
save("whistle", (tone + breath) * trill * e)

# --- impact: low boom for hook slams
d = 0.8
boom = sweep_sine(90, 35, d) * env(int(SR * d), 0.002, 0.8, 3)
crack = biquad(noise(0.06), "lp", 4000) * env(int(SR * 0.06), 0.001, 0.06, 2)
save("impact", boom + 0.6 * pad(crack, d))

# --- freeze: tape-stop (pitch dives) for freeze-frame moments
d = 0.6
x = sweep_sine(520, 30, d)
x = np.sign(x) * np.abs(x) ** 0.6
x = biquad(x, "lp", np.linspace(5000, 300, len(x)))
save("freeze", x * env(len(x), 0.002, 0.6, 1.2))

# --- riser: tension build before a reveal
d = 1.0
n = biquad(noise(d), "bp", np.geomspace(400, 6000, int(SR * d)), q=1.5)
tone = sweep_sine(220, 880, d) * 0.3
e = np.linspace(0, 1, int(SR * d)) ** 2
save("riser", (n + tone) * e)

# --- ding: correct-answer chime (two notes)
d = 0.7
a = np.sin(2 * math.pi * 1046.5 * t(d)) * env(int(SR * d), 0.003, 0.7, 3)
b = np.sin(2 * math.pi * 1568 * t(d)) * env(int(SR * d), 0.003, 0.7, 3)
save("ding", a + np.concatenate([np.zeros(int(SR * 0.09)), b])[: len(a)])

# --- crowd: stadium cheer swell
d = 2.4
n = noise(d)
layers = sum(biquad(n * (0.8 + 0.2 * np.sin(2 * math.pi * r * t(d))), "bp", fc, q=0.9) for fc, r in [(500, 3.1), (1100, 4.7), (2200, 6.3)])
swell = np.minimum(1, np.linspace(0, 3, len(n))) * np.linspace(1, 0.15, len(n)) ** 0.8
save("crowd", layers * swell, peak_db=-6)
