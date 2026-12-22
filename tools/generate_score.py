#!/usr/bin/env python3
"""Synthesize a mastered 5-minute (300s) stereo sacred orchestral-ambient score
using NumPy + SciPy FFT cathedral convolution reverb + FFmpeg -14 LUFS MP3.
"""

from __future__ import annotations

import subprocess
import wave
from pathlib import Path

import numpy as np
from scipy.signal import fftconvolve

SR = 44100
DUR = 300.0
OUT_DIR = Path(__file__).resolve().parent.parent / "assets"


def _add_strings(l: np.ndarray, r: np.ndarray, start: float, dur: float, freqs: list[float], amp: float, warm: float) -> None:
    s = int(start * SR)
    n = int(dur * SR)
    if s >= len(l) or n <= 0:
        return
    end = min(len(l), s + n)
    m = end - s
    t = np.arange(m, dtype=np.float32) / SR
    att = min(m, int(2.4 * SR))
    rel = min(m - att, int(3.0 * SR))
    sus = max(0, m - att - rel)
    env = np.concatenate([
        np.linspace(0.0, 1.0, att, endpoint=False, dtype=np.float32) ** 1.35,
        np.ones(sus, dtype=np.float32),
        np.linspace(1.0, 0.0, rel, dtype=np.float32) ** 1.5,
    ])[:m]

    norm = 1.0 / max(1, len(freqs))
    for i, f in enumerate(freqs):
        det = 0.0042 if i % 2 == 0 else -0.0042
        vib = 0.0022 * np.sin(2 * np.pi * (4.6 + i * 0.25) * t)
        ph_l = 2 * np.pi * f * (1 - det) * t + vib
        ph_r = 2 * np.pi * f * (1 + det) * t - vib
        tl = np.sin(ph_l) + warm * 0.34 * np.sin(ph_l * 2.0) + warm * 0.14 * np.sin(ph_l * 0.5)
        tr = np.sin(ph_r) + warm * 0.34 * np.sin(ph_r * 2.0) + warm * 0.14 * np.sin(ph_r * 0.5)
        pan = 0.22 + 0.56 * (i / max(1, len(freqs) - 1))
        l[s:end] += tl * env * (amp * norm * (1.0 - pan * 0.45))
        r[s:end] += tr * env * (amp * norm * (0.55 + pan * 0.45))


def _add_choir_formant(l: np.ndarray, r: np.ndarray, start: float, dur: float, freqs: list[float], amp: float) -> None:
    """Lush ethereal 'aah/ooh' choir harmonic pad for Chapter VI (Gloria)."""
    s = int(start * SR)
    end = min(len(l), s + int(dur * SR))
    if end <= s:
        return
    m = end - s
    t = np.arange(m, dtype=np.float32) / SR
    env = np.maximum(0.0, np.sin(np.linspace(0.0, np.pi, m, dtype=np.float32))) ** 1.3
    for i, f in enumerate(freqs):
        det = 0.006 * (1 if i % 2 == 0 else -1)
        ph = 2 * np.pi * f * (1 + det) * t + 0.004 * np.sin(2 * np.pi * 5.1 * t)
        # Warm formant shaping: strong fundamental + 2nd + soft 3rd + airy 4th
        vox = 0.65 * np.sin(ph) + 0.38 * np.sin(2 * ph) + 0.18 * np.sin(3 * ph) + 0.08 * np.sin(4 * ph)
        pan = 0.2 + 0.6 * (i / max(1, len(freqs) - 1))
        l[s:end] += vox * env * amp * (1.0 - pan * 0.4) / len(freqs)
        r[s:end] += vox * env * amp * (0.6 + pan * 0.4) / len(freqs)


def _add_harp(l: np.ndarray, r: np.ndarray, start: float, freq: float, amp: float, pan: float) -> None:
    s = int(start * SR)
    n = min(len(l) - s, int(3.2 * SR))
    if n <= 0 or s < 0:
        return
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(1.0, t / 0.012) * np.exp(-t * 1.25)
    fm = np.sin(2 * np.pi * freq * 2.0 * t) * np.exp(-t * 3.8) * 0.32
    sig = np.sin(2 * np.pi * freq * t + fm) + 0.26 * np.sin(2 * np.pi * freq * 3.002 * t) * np.exp(-t * 5.4)
    l[s:s+n] += sig * env * amp * (1.0 - pan * 0.62)
    r[s:s+n] += sig * env * amp * (0.38 + pan * 0.62)


def _add_pulse(l: np.ndarray, r: np.ndarray, start: float, amp: float) -> None:
    s = int(start * SR)
    n = min(len(l) - s, int(0.55 * SR))
    if n <= 0 or s < 0:
        return
    t = np.arange(n, dtype=np.float32) / SR
    env = np.minimum(1.0, t / 0.018) * np.exp(-t * 5.8)
    pitch = 73.42 * (1.0 + 0.52 * np.exp(-t * 16.0))
    v = np.sin(2 * np.pi * pitch * t) * env * amp
    l[s:s+n] += v
    r[s:s+n] += v


def _cathedral_ir(rng: np.random.Generator, secs: float = 3.2) -> tuple[np.ndarray, np.ndarray]:
    n = int(secs * SR)
    t = np.arange(n, dtype=np.float32) / SR
    decay = np.exp(-t * 1.45) * np.minimum(1.0, t / 0.03)
    # Soft filtered stereo noise impulse response
    ir_l = rng.standard_normal(n).astype(np.float32) * decay
    ir_r = rng.standard_normal(n).astype(np.float32) * decay
    k = np.hanning(31).astype(np.float32)
    k /= k.sum()
    ir_l = np.convolve(ir_l, k, mode="same")
    ir_r = np.convolve(ir_r, k, mode="same")
    norm = np.sqrt(np.sum(ir_l ** 2)) + 1e-6
    return (ir_l / norm) * 0.85, (ir_r / norm) * 0.85


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    wav_path = OUT_DIR / "nativity_score_raw.wav"
    mp3_path = OUT_DIR / "nativity-score.mp3"

    rng = np.random.default_rng(1225)
    total = int(DUR * SR)
    left = np.zeros(total, dtype=np.float32)
    right = np.zeros(total, dtype=np.float32)

    # Gentle starry night wind bed
    wind = rng.standard_normal(total).astype(np.float32)
    k_w = np.hanning(401).astype(np.float32); k_w /= k_w.sum()
    wind = np.convolve(wind, k_w, mode="same") * 0.032
    t_all = np.arange(total, dtype=np.float32) / SR
    wind_env = 0.65 + 0.35 * np.sin(2 * np.pi * 0.03 * t_all)
    left += wind * wind_env
    right += np.roll(wind, 3600) * wind_env

    # 7-chapter harmonic progression
    chords = [
        (0.0, 22.0, [146.83, 220.0, 293.66, 369.99], 0.16, 0.55),
        (20.0, 24.0, [123.47, 185.0, 293.66, 369.99, 440.0], 0.18, 0.62),
        (42.0, 14.0, [123.47, 185.0, 246.94, 293.66], 0.17, 0.68),
        (54.0, 14.0, [98.0, 196.0, 246.94, 293.66], 0.18, 0.66),
        (66.0, 12.0, [146.83, 220.0, 293.66, 369.99], 0.19, 0.70),
        (76.0, 12.0, [110.0, 164.81, 220.0, 329.63], 0.18, 0.64),
        (86.0, 16.0, [146.83, 220.0, 329.63, 440.0], 0.20, 0.72),
        (100.0, 16.0, [110.0, 164.81, 246.94, 329.63, 440.0], 0.21, 0.72),
        (114.0, 18.0, [98.0, 146.83, 246.94, 369.99, 493.88], 0.21, 0.70),
        (130.0, 22.0, [123.47, 185.0, 246.94, 293.66], 0.14, 0.45),
        (150.0, 24.0, [98.0, 146.83, 196.0, 293.66], 0.15, 0.48),
        (172.0, 18.0, [146.83, 220.0, 293.66, 369.99, 440.0], 0.22, 0.78),
        (188.0, 18.0, [98.0, 196.0, 246.94, 329.63, 493.88], 0.24, 0.80),
        (204.0, 16.0, [110.0, 220.0, 293.66, 369.99, 440.0], 0.24, 0.82),
        (218.0, 16.0, [146.83, 220.0, 293.66, 369.99, 440.0, 587.33], 0.26, 0.88),
        (232.0, 16.0, [98.0, 196.0, 293.66, 369.99, 493.88, 587.33], 0.26, 0.90),
        (246.0, 16.0, [110.0, 220.0, 277.18, 329.63, 440.0, 659.25], 0.25, 0.86),
        (260.0, 22.0, [146.83, 220.0, 293.66, 369.99, 440.0], 0.20, 0.60),
        (280.0, 22.0, [146.83, 220.0, 293.66, 369.99], 0.14, 0.42),
    ]
    for st, dr, fr, amp, w in chords:
        _add_strings(left, right, st, dr, fr, amp, w)

    # Soaring angelic choir swell during Chapter VI (Gloria) & gentle echo in V
    _add_choir_formant(left, right, 184.0, 32.0, [293.66, 369.99, 440.0, 587.33], 0.11)
    _add_choir_formant(left, right, 217.0, 44.0, [293.66, 369.99, 440.0, 587.33, 739.99], 0.18)

    # Gentle caravan heartbeat pulse in Chapters II-III
    pt = 44.0
    while pt < 126.0:
        _add_pulse(left, right, pt, 0.09)
        _add_pulse(left, right, pt + 0.68, 0.052)
        pt += 1.9

    # Crystalline celesta/harp melody
    motif = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1318.51, 1479.98]
    pat = [0, 2, 3, 5, 4, 3, 2, 1, 0, 3, 5, 7, 6, 5, 3, 2]
    nt = 1.6
    step = 0
    while nt < DUR - 4.5:
        f = motif[pat[step % len(pat)]]
        in_gloria = 216.0 <= nt <= 262.0
        in_birth = 172.0 <= nt < 216.0
        in_stable = 130.0 <= nt < 172.0
        amp = 0.072 if in_gloria else 0.060 if in_birth else 0.036 if in_stable else 0.048
        pan = 0.18 + 0.64 * ((step % 5) / 4.0)
        _add_harp(left, right, nt, f, amp, pan)
        if in_gloria and step % 2 == 0:
            _add_harp(left, right, nt + 0.36, f * 0.5, amp * 0.55, 1.0 - pan)
        nt += 0.72 if in_gloria else 2.35 if in_stable else 1.25 if in_birth else 1.55
        step += 1

    # SciPy FFT cathedral convolution reverb!
    ir_l, ir_r = _cathedral_ir(rng, 3.2)
    wet_l = fftconvolve(left, ir_l, mode="full")[:total]
    wet_r = fftconvolve(right, ir_r, mode="full")[:total]
    out_l = left * 0.62 + wet_l * 0.58
    out_r = right * 0.62 + wet_r * 0.58

    # Smooth fade in/out + gentle saturation
    fi, fo = int(1.8 * SR), int(3.6 * SR)
    out_l[:fi] *= np.linspace(0.0, 1.0, fi)
    out_r[:fi] *= np.linspace(0.0, 1.0, fi)
    out_l[-fo:] *= np.linspace(1.0, 0.0, fo)
    out_r[-fo:] *= np.linspace(1.0, 0.0, fo)

    stereo = np.tanh(np.stack([out_l, out_r], axis=-1) * 1.45) * 0.88
    pcm = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
    with wave.open(str(wav_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())

    # Master to -14 LUFS stereo MP3 (128k -> ~4.6 MB for fast Vercel streaming)
    subprocess.run([
        "ffmpeg", "-y", "-i", str(wav_path),
        "-af", "loudnorm=I=-14:TP=-1.5:LRA=11",
        "-codec:a", "libmp3lame", "-b:a", "128k",
        str(mp3_path),
    ], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    wav_path.unlink(missing_ok=True)
    print(f"Mastered 300s cathedral score -> {mp3_path} ({mp3_path.stat().st_size/1024/1024:.2f} MB)")


if __name__ == "__main__":
    main()
