/**
 * Live Web Audio API sacred orchestral-ambient soundtrack for the
 * 300-second (5-minute) 7-chapter Nativity 3D experience.
 *
 * Pure procedural synthesis — zero external MP3/WAV assets, works on
 * file:// and Vercel HTTPS alike.
 *
 * Chapters (300 s loop):
 *   0   - 42 s : I.   Annunciation     — D Lydian golden hush & airy harp sparks
 *   42  - 86 s : II.  Journey          — Judean desert minor, wind bed & low pulse
 *   86  - 130s : III. Star & Magi      — Crystalline astrolabe bells & noble rise
 *   130 - 172s : IV.  Humble Stable    — Warm hearth drone, snow air & lullaby notes
 *   172 - 218s : V.   Birth            — Blooming major-9th chords & rising chimes
 *   218 - 260s : VI.  Gloria           — Full choir formant swell & joyful bells
 *   260 - 300s : VII. Peace on Earth   — Serene tonic fade into stillness
 */

const TOTAL_DURATION = 300;
const MASTER_LEVEL = 0.72;
const TAU = Math.PI * 2;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(edge1 - edge0, 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
}

function midiToHz(m) {
  return 440 * Math.pow(2, (m - 69) / 12);
}

// 7 chapters mapped to MIDI note voicings (warm D major / B minor sacred harmony)
const CHAPTERS = [
  {
    id: 'annunciation',
    start: 0,
    end: 42,
    padGain: 0.24,
    padCut: 920,
    bassGain: 0.12,
    choirGain: 0.04,
    windGain: 0.045,
    windFreq: 1350,
    windQ: 1.4,
    pulseGain: 0.0,
    pulsePeriod: 0.92,
    chimeGain: 0.24,
    chimeInterval: 3.1,
    chimeMode: 'angel',
    chordPeriod: 10.5,
    chords: [
      { bass: 50, pad: [50, 57, 64, 66] }, // Dmaj9
      { bass: 50, pad: [50, 55, 59, 66] }, // Gmaj7/D
      { bass: 47, pad: [47, 54, 59, 64] }, // Bm11
      { bass: 50, pad: [50, 57, 62, 66] }, // Dadd
    ],
    melody: [74, 76, 78, 81, 83, 86, 81, 78], // D5 E5 F#5 A5 B5 D6
  },
  {
    id: 'journey',
    start: 42,
    end: 86,
    padGain: 0.28,
    padCut: 760,
    bassGain: 0.19,
    choirGain: 0.05,
    windGain: 0.088,
    windFreq: 460,
    windQ: 1.15,
    pulseGain: 0.24,
    pulsePeriod: 0.86,
    chimeGain: 0.14,
    chimeInterval: 4.4,
    chimeMode: 'harp',
    chordPeriod: 11.0,
    chords: [
      { bass: 47, pad: [47, 54, 57, 62] }, // Bm7
      { bass: 43, pad: [43, 50, 54, 59] }, // Gmaj7
      { bass: 40, pad: [40, 47, 54, 55] }, // Em9
      { bass: 45, pad: [45, 52, 57, 62] }, // Asus4
    ],
    melody: [66, 69, 71, 74, 64, 66, 69, 73], // F#4 A4 B4 D5 E4 ...
  },
  {
    id: 'magi',
    start: 86,
    end: 130,
    padGain: 0.30,
    padCut: 1180,
    bassGain: 0.17,
    choirGain: 0.09,
    windGain: 0.062,
    windFreq: 780,
    windQ: 1.6,
    pulseGain: 0.19,
    pulsePeriod: 0.90,
    chimeGain: 0.28,
    chimeInterval: 2.35,
    chimeMode: 'star',
    chordPeriod: 11.0,
    chords: [
      { bass: 43, pad: [43, 50, 54, 57] }, // Gmaj9
      { bass: 43, pad: [43, 52, 57, 61] }, // A/G
      { bass: 42, pad: [42, 50, 57, 62] }, // D/F#
      { bass: 47, pad: [47, 54, 57, 61] }, // Bm9
    ],
    melody: [74, 78, 81, 85, 88, 86, 81, 78], // D5 F#5 A5 C#6 E6
  },
  {
    id: 'stable',
    start: 130,
    end: 172,
    padGain: 0.22,
    padCut: 520,
    bassGain: 0.16,
    choirGain: 0.06,
    windGain: 0.042,
    windFreq: 1650,
    windQ: 1.9,
    pulseGain: 0.0,
    pulsePeriod: 1.1,
    chimeGain: 0.16,
    chimeInterval: 4.1,
    chimeMode: 'lullaby',
    chordPeriod: 10.5,
    chords: [
      { bass: 38, pad: [50, 57, 64, 66] }, // Dadd9 (warm hearth)
      { bass: 47, pad: [47, 54, 57, 62] }, // Bm7
      { bass: 43, pad: [43, 50, 55, 59] }, // G
      { bass: 38, pad: [50, 57, 62, 66] }, // D
    ],
    melody: [66, 64, 62, 59, 57, 62, 64, 66], // F#4 E4 D4 B3 A3 D4
  },
  {
    id: 'birth',
    start: 172,
    end: 218,
    padGain: 0.34,
    padCut: 1620,
    bassGain: 0.18,
    choirGain: 0.19,
    windGain: 0.040,
    windFreq: 1200,
    windQ: 1.5,
    pulseGain: 0.0,
    pulsePeriod: 0.95,
    chimeGain: 0.29,
    chimeInterval: 2.05,
    chimeMode: 'angel',
    chordPeriod: 11.5,
    chords: [
      { bass: 43, pad: [43, 50, 54, 59] }, // Gmaj9
      { bass: 50, pad: [50, 57, 64, 66] }, // Dmaj9
      { bass: 40, pad: [40, 47, 55, 66] }, // Em9
      { bass: 45, pad: [45, 52, 55, 62] }, // A11
    ],
    melody: [69, 74, 76, 78, 81, 83, 86, 90], // A4..F#6 ascending
  },
  {
    id: 'gloria',
    start: 218,
    end: 260,
    padGain: 0.40,
    padCut: 2350,
    bassGain: 0.22,
    choirGain: 0.36,
    windGain: 0.052,
    windFreq: 1850,
    windQ: 1.2,
    pulseGain: 0.0,
    pulsePeriod: 0.85,
    chimeGain: 0.31,
    chimeInterval: 1.65,
    chimeMode: 'star',
    chordPeriod: 10.5,
    chords: [
      { bass: 50, pad: [50, 57, 66, 64] }, // Dmaj9 radiant
      { bass: 47, pad: [47, 54, 57, 64] }, // Bm11
      { bass: 43, pad: [43, 50, 59, 66] }, // Gmaj7 open
      { bass: 45, pad: [45, 52, 54, 61] }, // A6/9
    ],
    melody: [74, 78, 81, 83, 86, 88, 90, 86], // D5 F#5 A5 B5 D6 E6 F#6
  },
  {
    id: 'peace',
    start: 260,
    end: 300,
    padGain: 0.25,
    padCut: 860,
    bassGain: 0.14,
    choirGain: 0.11,
    windGain: 0.036,
    windFreq: 1450,
    windQ: 1.8,
    pulseGain: 0.0,
    pulsePeriod: 1.1,
    chimeGain: 0.19,
    chimeInterval: 3.9,
    chimeMode: 'star',
    chordPeriod: 10.0,
    chords: [
      { bass: 43, pad: [43, 50, 59, 66] }, // Gmaj7
      { bass: 50, pad: [50, 57, 64, 66] }, // Dadd9
      { bass: 50, pad: [50, 57, 61, 66] }, // Dmaj7
      { bass: 38, pad: [50, 57, 62, 69] }, // D open serene
    ],
    melody: [86, 81, 78, 76, 74, 81, 78, 74], // D6 descending into peace
  },
];

function findChapterIndex(t) {
  for (let i = 0; i < CHAPTERS.length; i++) {
    if (t < CHAPTERS[i].end) return i;
  }
  return CHAPTERS.length - 1;
}

function createNoiseBuffer(ctx, seconds = 4) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    // Gentle pink-ish noise (3-pole Paul Kellet approximation)
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.950 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.018) * 1.8;
    }
  }
  return buf;
}

function createReverbImpulse(ctx, duration = 2.9) {
  const len = Math.floor(ctx.sampleRate * duration);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  const sr = ctx.sampleRate;
  for (let ch = 0; ch < 2; ch++) {
    const data = buf.getChannelData(ch);
    let lp = 0;
    for (let i = 0; i < len; i++) {
      const t = i / sr;
      // Smooth pre-bloom onset so reverb never clicks or sounds metallic
      const onset = 1 - Math.exp(-t / 0.035);
      const decay = Math.exp(-t / 0.88);
      const raw = (Math.random() * 2 - 1) * onset * decay;
      // Gentle one-pole damping (warmer tail over time)
      const alpha = 0.18 + 0.14 * Math.exp(-t / 0.7);
      lp += alpha * (raw - lp);
      data[i] = lp * 1.65;
    }
  }
  return buf;
}

export function createSacredAudio() {
  let ctx = null;
  let enabled = true;
  let initialized = false;
  let lastT = null;
  let lastChimeT = -10;
  let lastPulseT = -10;
  let melodyCursor = 0;
  let pulseStep = 0;

  // Persistent graph references
  let masterGain = null;
  let padFilter = null;
  let padGain = null;
  let bassGain = null;
  let bassOsc = null;
  let bassSubOsc = null;
  let choirGain = null;
  let choirF1 = null;
  let choirF2 = null;
  let windFilter = null;
  let windGain = null;
  let chimeBus = null;
  let reverbSend = null;
  let pulseBus = null;
  let padVoices = [];   // [{ oscA, oscB, pan }]
  let choirVoices = []; // [{ oscA, oscB }]

  function buildGraph() {
    if (initialized || !ctx) return;
    initialized = true;

    const now = ctx.currentTime;

    // Master chain: gentle glue compressor -> anti-click masterGain -> destination
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-16, now);
    compressor.knee.setValueAtTime(18, now);
    compressor.ratio.setValueAtTime(3.2, now);
    compressor.attack.setValueAtTime(0.02, now);
    compressor.release.setValueAtTime(0.28, now);

    masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    // Reverb send & return (lush cathedral-hall convolution)
    reverbSend = ctx.createGain();
    reverbSend.gain.setValueAtTime(1.0, now);

    const convolver = ctx.createConvolver();
    convolver.buffer = createReverbImpulse(ctx, 2.9);

    const reverbLP = ctx.createBiquadFilter();
    reverbLP.type = 'lowpass';
    reverbLP.frequency.setValueAtTime(4200, now);

    const reverbReturn = ctx.createGain();
    reverbReturn.gain.setValueAtTime(0.52, now);

    reverbSend.connect(convolver);
    convolver.connect(reverbLP);
    reverbLP.connect(reverbReturn);
    reverbReturn.connect(compressor);

    // String pad bus (4 lush detuned sine/triangle voice pairs)
    padFilter = ctx.createBiquadFilter();
    padFilter.type = 'lowpass';
    padFilter.frequency.setValueAtTime(860, now);
    padFilter.Q.setValueAtTime(0.75, now);

    padGain = ctx.createGain();
    padGain.gain.setValueAtTime(0.0001, now);

    const padReverbTap = ctx.createGain();
    padReverbTap.gain.setValueAtTime(0.72, now);

    padFilter.connect(padGain);
    padGain.connect(compressor);
    padGain.connect(padReverbTap);
    padReverbTap.connect(reverbSend);

    const initialChord = CHAPTERS[0].chords[0];
    const pans = [-0.45, 0.35, -0.22, 0.48];
    padVoices = initialChord.pad.map((midi, i) => {
      const freq = midiToHz(midi);
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      oscA.type = 'sine';
      oscB.type = 'triangle';
      oscA.frequency.setValueAtTime(freq, now);
      oscB.frequency.setValueAtTime(freq, now);
      oscA.detune.setValueAtTime(-5.5 - i * 0.8, now);
      oscB.detune.setValueAtTime(6.0 + i * 0.9, now);

      const gA = ctx.createGain();
      const gB = ctx.createGain();
      gA.gain.setValueAtTime(0.28, now);
      gB.gain.setValueAtTime(0.11, now);

      oscA.connect(gA);
      oscB.connect(gB);

      if (typeof ctx.createStereoPanner === 'function') {
        const panner = ctx.createStereoPanner();
        panner.pan.setValueAtTime(pans[i], now);
        gA.connect(panner);
        gB.connect(panner);
        panner.connect(padFilter);
      } else {
        gA.connect(padFilter);
        gB.connect(padFilter);
      }

      oscA.start(now);
      oscB.start(now);
      return { oscA, oscB };
    });

    // Warm low drone / bass support
    bassGain = ctx.createGain();
    bassGain.gain.setValueAtTime(0.0001, now);
    const bassLP = ctx.createBiquadFilter();
    bassLP.type = 'lowpass';
    bassLP.frequency.setValueAtTime(240, now);

    bassOsc = ctx.createOscillator();
    bassOsc.type = 'triangle';
    bassOsc.frequency.setValueAtTime(midiToHz(initialChord.bass), now);

    bassSubOsc = ctx.createOscillator();
    bassSubOsc.type = 'sine';
    bassSubOsc.frequency.setValueAtTime(midiToHz(initialChord.bass - 12), now);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.45, now);

    bassOsc.connect(bassLP);
    bassSubOsc.connect(subGain);
    subGain.connect(bassLP);
    bassLP.connect(bassGain);
    bassGain.connect(compressor);

    bassOsc.start(now);
    bassSubOsc.start(now);

    // Choir formant pad ("ooh" <-> "aah" resonant dual bandpass for Gloria swell)
    choirGain = ctx.createGain();
    choirGain.gain.setValueAtTime(0.0001, now);

    const choirMix = ctx.createGain();
    choirMix.gain.setValueAtTime(1.0, now);

    choirF1 = ctx.createBiquadFilter();
    choirF1.type = 'bandpass';
    choirF1.frequency.setValueAtTime(520, now);
    choirF1.Q.setValueAtTime(4.2, now);

    choirF2 = ctx.createBiquadFilter();
    choirF2.type = 'bandpass';
    choirF2.frequency.setValueAtTime(1060, now);
    choirF2.Q.setValueAtTime(5.0, now);

    const f1Gain = ctx.createGain();
    f1Gain.gain.setValueAtTime(0.95, now);
    const f2Gain = ctx.createGain();
    f2Gain.gain.setValueAtTime(0.55, now);

    const choirReverbTap = ctx.createGain();
    choirReverbTap.gain.setValueAtTime(0.95, now);

    choirMix.connect(choirF1);
    choirMix.connect(choirF2);
    choirF1.connect(f1Gain);
    choirF2.connect(f2Gain);
    f1Gain.connect(choirGain);
    f2Gain.connect(choirGain);
    choirGain.connect(compressor);
    choirGain.connect(choirReverbTap);
    choirReverbTap.connect(reverbSend);

    const choirBase = [50, 57, 62, 66];
    choirVoices = choirBase.map((midi, i) => {
      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      oscA.type = 'sawtooth';
      oscB.type = 'triangle';
      const f = midiToHz(midi);
      oscA.frequency.setValueAtTime(f, now);
      oscB.frequency.setValueAtTime(f * 2, now);
      oscA.detune.setValueAtTime(-7 + i * 2.5, now);
      oscB.detune.setValueAtTime(8 - i * 1.8, now);
      const vGainA = ctx.createGain();
      const vGainB = ctx.createGain();
      vGainA.gain.setValueAtTime(0.11, now);
      vGainB.gain.setValueAtTime(0.08, now);
      oscA.connect(vGainA);
      oscB.connect(vGainB);
      vGainA.connect(choirMix);
      vGainB.connect(choirMix);
      oscA.start(now);
      oscB.start(now);
      return { oscA, oscB };
    });

    // Subtle wind / snow / desert air bed (looped pink-ish noise)
    const windSrc = ctx.createBufferSource();
    windSrc.buffer = createNoiseBuffer(ctx, 4.0);
    windSrc.loop = true;

    windFilter = ctx.createBiquadFilter();
    windFilter.type = 'bandpass';
    windFilter.frequency.setValueAtTime(1100, now);
    windFilter.Q.setValueAtTime(1.4, now);

    windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.0001, now);

    const windReverbTap = ctx.createGain();
    windReverbTap.gain.setValueAtTime(0.55, now);

    windSrc.connect(windFilter);
    windFilter.connect(windGain);
    windGain.connect(compressor);
    windGain.connect(windReverbTap);
    windReverbTap.connect(reverbSend);
    windSrc.start(now);

    // Chime & journey pulse buses
    chimeBus = ctx.createGain();
    chimeBus.gain.setValueAtTime(0.75, now);
    const chimeReverbTap = ctx.createGain();
    chimeReverbTap.gain.setValueAtTime(0.95, now);
    chimeBus.connect(compressor);
    chimeBus.connect(chimeReverbTap);
    chimeReverbTap.connect(reverbSend);

    pulseBus = ctx.createGain();
    pulseBus.gain.setValueAtTime(0.9, now);
    const pulseReverbTap = ctx.createGain();
    pulseReverbTap.gain.setValueAtTime(0.22, now);
    pulseBus.connect(compressor);
    pulseBus.connect(pulseReverbTap);
    pulseReverbTap.connect(reverbSend);
  }

  function triggerChime(midi, gain, mode, pan) {
    if (!ctx || !chimeBus) return;
    const now = ctx.currentTime;
    const freq = midiToHz(midi);

    const decay =
      mode === 'star' ? 3.8 :
      mode === 'lullaby' ? 2.6 :
      mode === 'harp' ? 2.2 : 3.2;

    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gain, now + (mode === 'harp' ? 0.014 : 0.022));
    env.gain.exponentialRampToValueAtTime(0.0001, now + decay);

    const osc1 = ctx.createOscillator();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    const osc2 = ctx.createOscillator();
    osc2.type = mode === 'star' ? 'sine' : 'triangle';
    const overtoneRatio = mode === 'star' ? 2.0 : mode === 'lullaby' ? 2.0 : 2.0;
    osc2.frequency.setValueAtTime(freq * overtoneRatio, now);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(mode === 'star' ? 0.24 : 0.14, now);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.45);

    const osc3 = ctx.createOscillator();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * (mode === 'star' ? 3.002 : 3.0), now);
    const g3 = ctx.createGain();
    g3.gain.setValueAtTime(mode === 'star' ? 0.09 : 0.04, now);
    g3.gain.exponentialRampToValueAtTime(0.0001, now + decay * 0.26);

    osc1.connect(env);
    osc2.connect(g2);
    g2.connect(env);
    osc3.connect(g3);
    g3.connect(env);

    let tail = env;
    if (typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(clamp(pan, -0.82, 0.82), now);
      env.connect(panner);
      tail = panner;
    }
    tail.connect(chimeBus);

    const stopAt = now + decay + 0.08;
    osc1.start(now);
    osc2.start(now);
    osc3.start(now);
    osc1.stop(stopAt);
    osc2.stop(stopAt);
    osc3.stop(stopAt);
    osc1.onended = () => {
      try {
        osc1.disconnect();
        osc2.disconnect();
        osc3.disconnect();
        g2.disconnect();
        g3.disconnect();
        env.disconnect();
        if (tail !== env) tail.disconnect();
      } catch (_) {}
    };
  }

  function triggerJourneyPulse(level, accent) {
    if (!ctx || !pulseBus || level <= 0.005) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    const fStart = accent ? 94 : 80;
    const fEnd = accent ? 44 : 40;
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + 0.22);

    const env = ctx.createGain();
    const amp = level * (accent ? 1.0 : 0.56);
    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(amp, now + 0.018);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.52);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(accent ? 210 : 165, now);

    osc.connect(lp);
    lp.connect(env);
    env.connect(pulseBus);

    osc.start(now);
    osc.stop(now + 0.58);
    osc.onended = () => {
      try {
        osc.disconnect();
        lp.disconnect();
        env.disconnect();
      } catch (_) {}
    };
  }

  function applyMasterGain() {
    if (!ctx || !masterGain) return;
    const now = ctx.currentTime;
    const target = enabled ? MASTER_LEVEL : 0.0001;
    masterGain.gain.cancelScheduledValues(now);
    masterGain.gain.setTargetAtTime(target, now, 0.14);
  }

  function ensure() {
    if (typeof window === 'undefined') return false;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;
    try {
      if (!ctx) {
        ctx = new AudioCtx();
        buildGraph();
      }
      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        const p = ctx.resume();
        if (p && typeof p.catch === 'function') p.catch(() => {});
      }
      applyMasterGain();
      return true;
    } catch (_) {
      return false;
    }
  }

  function setEnabled(on) {
    enabled = !!on;
    if (enabled) ensure();
    applyMasterGain();
  }

  function reset() {
    lastT = null;
    lastChimeT = -10;
    lastPulseT = -10;
    melodyCursor = 0;
    pulseStep = 0;
    if (ctx && initialized) {
      const now = ctx.currentTime;
      const ch = CHAPTERS[0];
      const chord = ch.chords[0];
      for (let i = 0; i < padVoices.length; i++) {
        const hz = midiToHz(chord.pad[i]);
        padVoices[i].oscA.frequency.setTargetAtTime(hz, now, 0.35);
        padVoices[i].oscB.frequency.setTargetAtTime(hz, now, 0.35);
      }
      if (bassOsc && bassSubOsc) {
        bassOsc.frequency.setTargetAtTime(midiToHz(chord.bass), now, 0.35);
        bassSubOsc.frequency.setTargetAtTime(midiToHz(chord.bass - 12), now, 0.35);
      }
      applyMasterGain();
    }
  }

  function step(rawTime) {
    if (!ctx || !initialized || !enabled || ctx.state !== 'running') {
      return;
    }
    const t = ((Number(rawTime) || 0) % TOTAL_DURATION + TOTAL_DURATION) % TOTAL_DURATION;
    const now = ctx.currentTime;

    // Detect seeks / timeline jumps / loop wraps cleanly (no burst of missed notes)
    if (lastT === null || Math.abs(t - lastT) > 1.8) {
      lastChimeT = t - 0.6;
      lastPulseT = t - 0.2;
      pulseStep = 0;
    }
    lastT = t;

    const idx = findChapterIndex(t);
    const ch = CHAPTERS[idx];
    const nextCh = CHAPTERS[(idx + 1) % CHAPTERS.length];

    // Smooth 4.0s crossfade blend into the next chapter
    const fadeWindow = 4.0;
    const distToEnd = ch.end - t;
    const blend = distToEnd < fadeWindow ? smoothstep(fadeWindow, 0.0, distToEnd) : 0.0;

    // Final serene fade-out over the last 16 s & gentle 2.5 s entrance from 0 s
    const startEnv = smoothstep(0.0, 2.5, t);
    const endEnv = t > 282 ? 1.0 - smoothstep(282, 299.6, t) : 1.0;
    const arcEnv = Math.max(0.001, startEnv * endEnv);

    // Interpolate continuous parameters smoothly
    const targetPadGain = lerp(ch.padGain, nextCh.padGain, blend) * arcEnv;
    const targetPadCut = lerp(ch.padCut, nextCh.padCut, blend) * (0.72 + 0.28 * arcEnv);
    const targetBassGain = lerp(ch.bassGain, nextCh.bassGain, blend) * arcEnv;
    const targetChoirGain = lerp(ch.choirGain, nextCh.choirGain, blend) * arcEnv;
    const targetWindGain = lerp(ch.windGain, nextCh.windGain, blend) * (0.35 + 0.65 * arcEnv);
    const targetWindFreq = lerp(ch.windFreq, nextCh.windFreq, blend) + Math.sin(t * 0.23) * 140;
    const targetWindQ = lerp(ch.windQ, nextCh.windQ, blend);
    const targetPulseGain = lerp(ch.pulseGain, nextCh.pulseGain, blend) * arcEnv;

    // Subtle organic breathing on pad filter and choir vowel formants ("ooh" <-> "aah")
    const breath = 1.0 + 0.14 * Math.sin(t * 0.31);
    const vowelMorph = 0.5 + 0.5 * Math.sin(t * 0.21);
    const f1Target = lerp(410, 660, vowelMorph);
    const f2Target = lerp(890, 1290, vowelMorph);

    padGain.gain.setTargetAtTime(Math.max(0.0001, targetPadGain), now, 0.38);
    padFilter.frequency.setTargetAtTime(clamp(targetPadCut * breath, 220, 4200), now, 0.45);
    bassGain.gain.setTargetAtTime(Math.max(0.0001, targetBassGain), now, 0.42);
    choirGain.gain.setTargetAtTime(Math.max(0.0001, targetChoirGain), now, 0.55);
    choirF1.frequency.setTargetAtTime(f1Target, now, 0.55);
    choirF2.frequency.setTargetAtTime(f2Target, now, 0.55);
    windGain.gain.setTargetAtTime(Math.max(0.0001, targetWindGain), now, 0.45);
    windFilter.frequency.setTargetAtTime(clamp(targetWindFreq, 180, 3200), now, 0.50);
    windFilter.Q.setTargetAtTime(targetWindQ, now, 0.50);

    // Chord progression inside current chapter
    const localT = Math.max(0, t - ch.start);
    const chordIdx = Math.floor(localT / ch.chordPeriod) % ch.chords.length;
    const chord = ch.chords[chordIdx];

    for (let i = 0; i < padVoices.length; i++) {
      const hz = midiToHz(chord.pad[i % chord.pad.length]);
      padVoices[i].oscA.frequency.setTargetAtTime(hz, now, 0.85);
      padVoices[i].oscB.frequency.setTargetAtTime(hz, now, 0.85);
    }
    for (let i = 0; i < choirVoices.length; i++) {
      const hz = midiToHz(chord.pad[i % chord.pad.length]);
      choirVoices[i].oscA.frequency.setTargetAtTime(hz, now, 0.90);
      choirVoices[i].oscB.frequency.setTargetAtTime(hz * 2, now, 0.90);
    }
    if (bassOsc && bassSubOsc) {
      bassOsc.frequency.setTargetAtTime(midiToHz(chord.bass), now, 0.72);
      bassSubOsc.frequency.setTargetAtTime(midiToHz(chord.bass - 12), now, 0.72);
    }

    // Gentle low Journey Pulse during Ch II - III
    const pulsePeriod = lerp(ch.pulsePeriod, nextCh.pulsePeriod, blend);
    if (targetPulseGain > 0.01 && t - lastPulseT >= pulsePeriod) {
      lastPulseT = t;
      const isAccent = pulseStep % 2 === 0;
      triggerJourneyPulse(targetPulseGain, isAccent);
      pulseStep++;
    }

    // Sparse poetic celesta / harp / star / lullaby chimes
    const chimeInterval = lerp(ch.chimeInterval, nextCh.chimeInterval, blend);
    const targetChimeGain = lerp(ch.chimeGain, nextCh.chimeGain, blend) * arcEnv;
    if (targetChimeGain > 0.015 && t - lastChimeT >= chimeInterval) {
      lastChimeT = t;
      const note = ch.melody[melodyCursor % ch.melody.length];
      melodyCursor++;
      const pan = Math.sin(melodyCursor * 1.73 + t * 0.1) * 0.62;
      const vel = targetChimeGain * (0.82 + 0.18 * Math.sin(melodyCursor * 2.1));
      triggerChime(note, vel, ch.chimeMode, pan);

      // Occasional delicate harmonic shimmer fifth/octave during Birth & Gloria
      if ((ch.id === 'birth' || ch.id === 'gloria') && melodyCursor % 3 === 0) {
        triggerChime(note + 7, vel * 0.42, 'star', -pan * 0.8);
      }
    }
  }

  function isRunning() {
    return !!(enabled && ctx && ctx.state === 'running');
  }

  return {
    ensure,
    setEnabled,
    step,
    reset,
    isRunning,
  };
}
