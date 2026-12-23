import * as THREE from 'three';
import { createSacredAudio } from './webAudio.js';

/* =========================================================================
 * The Birth of a King · nativity.js (Three.js WebGL · 7 chapters · 300s)
 * Self-hosted, zero external image/audio fetches, works on file:// & Vercel.
 * ========================================================================= */

const DURATION = 300;
const CANVAS_W = 720;
const CANVAS_H = 776;
const CROSSFADE = 3.6;
const ART = (typeof window !== 'undefined' && window.__NATIVITY_ART__) || {};
const CINEMA = (typeof window !== 'undefined' && window.__NATIVITY_CINEMA__) || {};

const ANGLE_PRESETS = [
  { id: 'wide', label: '🎥 Lien', short: 'Lien', zOff: 0.0, yOff: 0.0, lookYOff: 0.0, orbitAmp: 0.0, pitchAmp: 0.0 },
  { id: 'push', label: '🎥 Hnai', short: 'Hnai', zOff: -1.35, yOff: -0.05, lookYOff: 0.04, orbitAmp: 0.04, pitchAmp: 0.01 },
  { id: 'low', label: '🎥 Hnuoi', short: 'Hnuoi', zOff: -0.4, yOff: -0.68, lookYOff: 0.72, orbitAmp: 0.05, pitchAmp: 0.02 },
  { id: 'orbit', label: '🎥 Vêl', short: 'Vêl', zOff: -0.22, yOff: 0.08, lookYOff: 0.05, orbitAmp: 0.24, pitchAmp: 0.07 },
];

const FX_MODES = [
  { id: 'hybrid', label: '✦ Chawkpawl', short: 'Chawkpawl' },
  { id: 'stipple', label: '✦ Chiterek', short: 'Chiterek' },
  { id: 'qalam', label: '✦ Lekhatui', short: 'Lekhatui' },
  { id: 'edges', label: '✦ Sîr-rîn', short: 'Sîr-rîn' },
];

const CHAPTERS = [
  {
    id: 'annunciation',
    roman: 'I',
    label: 'BUNG I ▸ puongna',
    short: 'VÂNTIRKO',
    start: 0,
    end: 42,
    caption: 'Mari, ṭi naw rawh; Lal ding naupa nei i tih.',
    pov: 'Nazareth-a thurûka inthawka Bethlehem chunga ârasi var chen.',
    skyTop: '#030512',
    skyMid: '#0b1433',
    skyBot: '#1d1624',
    code: [
      ['cm', '// Bung I · Puongna · DAR -> INHER -> SÎR -> REM'],
      ['kw', 'const ', 'var', 'NOISE', 'op', ' = ', 'fn', 'sobelStipple', 'op', '(', 'num', '13500', 'op', ', ', 'str', '"gold"', 'op', ');'],
      ['kw', 'const ', 'var', 'SWIRL', 'op', ' = ', 'var', 'spin', 'op', ' * (', 'num', '0.6', 'op', ' + ', 'num', '185', 'op', ' / (', 'var', 'vr', 'op', ' + ', 'num', '55', 'op', '));'],
      ['kw', 'const ', 'var', 'EDGES', 'op', ' = ', 'fn', 'constellationLinks', 'op', '(', 'num', '180', 'op', ', ', 'str', '"#ffe8b0"', 'op', ');'],
      ['var', 'LOCK', 'op', '.', 'fn', 'crystallize', 'op', '(', 'var', 'PIXEL_SHIFT', 'op', ', ', 'var', 'uRipple', 'op', ');'],
      ['var', 'FX_MODE', 'op', ' = ', 'str', '"hybrid | stipple | qalam | edges"', 'op', ';'],
      ['var', 'beam', 'op', '.', 'fn', 'bless', 'op', '(', 'var', 'mary', 'op', ', ', 'var', 'uAudio', 'op', ');'],
      ['kw', 'return ', 'var', 'STIPPLES', 'op', '.', 'fn', 'twinkle', 'op', '(', 'num', '457', 'op', ');'],
    ],
  },
  {
    id: 'journey',
    roman: 'II',
    label: 'BUNG II ▸ inzinna',
    short: 'INZIN',
    start: 42,
    end: 86,
    caption: 'Thlapa hlui hnuoia lampui inngaitlâwm.',
    pov: 'Tangkaruo thlapa le khâwnvar pakhat var hnuoia Judai tlânghai chungah inzin.',
    skyTop: '#040614',
    skyMid: '#121830',
    skyBot: '#3a2218',
    code: [
      ['cm', '// Bung II · Bethlehem Tieng Inzinna'],
      ['kw', 'const ', 'var', 'dunes', 'op', ' = ', 'fn', 'sculptTerrain', 'op', '(', 'num', '3', 'op', ', ', 'str', '"judean"', 'op', ');'],
      ['kw', 'const ', 'var', 'moon', 'op', ' = ', 'fn', 'crescentGlow', 'op', '(', 'num', '0.82', 'op', ', ', 'str', '"#fff2cf"', 'op', ');'],
      ['var', 'lantern', 'op', '.', 'var', 'swing', 'op', ' = ', 'fn', 'sin', 'op', '(', 'var', 't', 'op', ' * ', 'num', '1.9', 'op', ') * ', 'num', '0.18', 'op', ';'],
      ['var', 'joseph', 'op', '.', 'fn', 'walkRidge', 'op', '(', 'var', 'dunes', 'op', ', ', 'var', 'lantern', 'op', ');'],
      ['var', 'mary', 'op', '.', 'fn', 'rideDonkey', 'op', '(', 'var', 'joseph', 'op', '.', 'var', 'path', 'op', ');'],
      ['var', 'camera', 'op', '.', 'fn', 'dollyTrack', 'op', '(', 'num', '0.08', 'op', ');'],
      ['var', 'bethlehem', 'op', '.', 'fn', 'sparkleHorizon', 'op', '(', 'num', '24', 'op', ');'],
    ],
  },
  {
    id: 'magi',
    roman: 'III',
    label: 'BUNG III ▸ mi varhai',
    short: 'MI VAR',
    start: 86,
    end: 130,
    caption: 'Saktiengah a ârasi chu kan hmu a nih.',
    pov: 'Thlalêr zânthimah sinsiena var êm êm zui lallukhum pathum.',
    skyTop: '#020512',
    skyMid: '#0a1638',
    skyBot: '#1c1828',
    code: [
      ['cm', '// Bung III · Ârasi le Mi Varhai'],
      ['kw', 'const ', 'var', 'star', 'op', ' = ', 'fn', 'bethlehemStar', 'op', '(', 'num', '8', 'op', ', ', 'str', '"#fff4cc"', 'op', ');'],
      ['var', 'astrolabe', 'op', '.', 'fn', 'rotateRings', 'op', '(', 'num', '3', 'op', ', ', 'var', 't', 'op', ' * ', 'num', '0.24', 'op', ');'],
      ['kw', 'const ', 'var', 'arc', 'op', ' = ', 'fn', 'stardustArc', 'op', '(', 'var', 'star', 'op', ', ', 'var', 'ridge', 'op', ');'],
      ['kw', 'const ', 'var', 'magi', 'op', ' = ', 'fn', 'caravan', 'op', '(', 'num', '3', 'op', ', ', 'str', '"crowned"', 'op', ');'],
      ['var', 'magi', 'op', '.', 'fn', 'follow', 'op', '(', 'var', 'arc', 'op', ', ', 'num', '0.06', 'op', ');'],
      ['var', 'gifts', 'op', ' = [', 'str', '"gold"', 'op', ', ', 'str', '"frankincense"', 'op', ', ', 'str', '"myrrh"', 'op', '];'],
      ['var', 'scene', 'op', '.', 'fn', 'bloom', 'op', '(', 'num', '1.35', 'op', ');'],
    ],
  },
  {
    id: 'stable',
    roman: 'IV',
    label: 'BUNG IV ▸ bâwng-in',
    short: 'BÂWNG-IN',
    start: 130,
    end: 172,
    caption: 'Khuolbûkah hmun a um nawh — bâwng-in le bupâwl chau a nih.',
    pov: 'Vûr le thingphêk hnuoia pâr huon bâwng-in lum le re tlawk tlawk.',
    skyTop: '#050712',
    skyMid: '#0f1628',
    skyBot: '#291a10',
    code: [
      ['cm', '// Bung IV · Bâwng-in Pâr Huon'],
      ['kw', 'const ', 'var', 'stable', 'op', ' = ', 'fn', 'timberShelter', 'op', '(', 'num', '6.8', 'op', ', ', 'num', '4.4', 'op', ');'],
      ['var', 'stable', 'op', '.', 'fn', 'addRafters', 'op', '(', 'str', '"cedar"', 'op', ');'],
      ['kw', 'const ', 'var', 'hearth', 'op', ' = ', 'fn', 'amberGlow', 'op', '(', 'str', '"#ffae42"', 'op', ', ', 'num', '2.1', 'op', ');'],
      ['var', 'lantern', 'op', '.', 'fn', 'pendulum', 'op', '(', 'var', 't', 'op', ' * ', 'num', '1.3', 'op', ');'],
      ['var', 'snow', 'op', ' = ', 'fn', 'driftFlakes', 'op', '(', 'num', '650', 'op', ', ', 'num', '0.28', 'op', ');'],
      ['var', 'camera', 'op', '.', 'fn', 'pushInside', 'op', '(', 'var', 'stable', 'op', ');'],
      ['var', 'dust', 'op', '.', 'fn', 'floatHay', 'op', '(', 'var', 'hearth', 'op', ');'],
    ],
  },
  {
    id: 'birth',
    roman: 'V',
    label: 'BUNG V ▸ piengna',
    short: 'PIENGNA',
    start: 172,
    end: 218,
    caption: 'Ei ta dingin naupa a hung pieng ta a.',
    pov: 'Ranthlêng kâwlah rângkachak-pâr var nêm a hung vul suok.',
    skyTop: '#090512',
    skyMid: '#241428',
    skyBot: '#382018',
    code: [
      ['cm', '// Bung V · Lal Piengna'],
      ['kw', 'const ', 'var', 'lotus', 'op', ' = ', 'fn', 'goldenRoseHalo', 'op', '(', 'num', '12', 'op', ', ', 'str', '"#f6b8a0"', 'op', ');'],
      ['var', 'lotus', 'op', '.', 'fn', 'bloomPetals', 'op', '(', 'var', 'progress', 'op', ');'],
      ['kw', 'const ', 'var', 'crib', 'op', ' = ', 'fn', 'mangerLight', 'op', '(', 'str', '"#fff1be"', 'op', ');'],
      ['var', 'child', 'op', '.', 'fn', 'pulse', 'op', '(', 'fn', 'sin', 'op', '(', 'var', 't', 'op', ' * ', 'num', '1.8', 'op', '));'],
      ['var', 'scene', 'op', '.', 'fn', 'gather', 'op', '(', 'var', 'mary', 'op', ', ', 'var', 'joseph', 'op', ');'],
      ['var', 'scene', 'op', '.', 'fn', 'restNearby', 'op', '(', 'var', 'ox', 'op', ', ', 'var', 'lamb', 'op', ');'],
      ['kw', 'return ', 'str', '"Immanuel — Pathien ei kuoma a um"', 'op', ';'],
    ],
  },
  {
    id: 'gloria',
    roman: 'VI',
    label: 'BUNG VI ▸ ropuina',
    short: 'ROPUINA',
    start: 218,
    end: 260,
    caption: 'Chungnungtakah Pathien ropui raw se.',
    pov: 'Berâmpuhai chungah hring-pâr le rângkachak var an zai.',
    skyTop: '#020810',
    skyMid: '#072226',
    skyBot: '#12261e',
    code: [
      ['cm', '// Bung VI · Ropuina Hla'],
      ['kw', 'const ', 'var', 'ribbons', 'op', ' = ', 'fn', 'auroraChoir', 'op', '(', 'num', '4', 'op', ', ', 'str', '"glsl"', 'op', ');'],
      ['var', 'ribbons', 'op', '.', 'fn', 'blend', 'op', '(', 'str', '"#4ef2c2"', 'op', ', ', 'str', '"#f6cf78"', 'op', ');'],
      ['kw', 'const ', 'var', 'galaxy', 'op', ' = ', 'fn', 'spiralStars', 'op', '(', 'num', '2600', 'op', ');'],
      ['var', 'galaxy', 'op', '.', 'fn', 'spin', 'op', '(', 'var', 't', 'op', ' * ', 'num', '0.16', 'op', ');'],
      ['var', 'shepherds', 'op', '.', 'fn', 'gazeUpward', 'op', '(', 'var', 'ribbons', 'op', ');'],
      ['var', 'flock', 'op', '.', 'fn', 'shimmer', 'op', '(', 'num', '7', 'op', ');'],
      ['kw', 'emit', 'op', '(', 'str', '"Chungnungtakah Pathien ropui raw se"', 'op', ');'],
    ],
  },
  {
    id: 'peace',
    roman: 'VII',
    label: 'BUNG VII ▸ inremna',
    short: 'INREMNA',
    start: 260,
    end: 300,
    caption: 'Hnuoiah inremna, mi tin kuoma ditsakna um raw se.',
    pov: 'Ârasi pakhat re tak le var hlun hnuoiah ârasi pilvut damte’n an tlum.',
    skyTop: '#03040c',
    skyMid: '#0a0f22',
    skyBot: '#1f1812',
    code: [
      ['cm', '// Bung VII · Hnuoiah Inremna'],
      ['kw', 'const ', 'var', 'cross', 'op', ' = ', 'fn', 'starBeamCross', 'op', '(', 'num', '0.18', 'op', ', ', 'num', '9.5', 'op', ');'],
      ['var', 'stardust', 'op', '.', 'fn', 'settleSlowly', 'op', '(', 'num', '0.09', 'op', ');'],
      ['var', 'city', 'op', '.', 'fn', 'glowQuietly', 'op', '(', 'str', '"bethlehem"', 'op', ');'],
      ['var', 'camera', 'op', '.', 'fn', 'pullBackGracefully', 'op', '();'],
      ['var', 'finale', 'op', '.', 'fn', 'reveal', 'op', '(', 'str', '"Hnuoiah Inremna"', 'op', ');'],
      ['var', 'music', 'op', '.', 'fn', 'fadeIntoStillness', 'op', '();'],
      ['kw', 'return ', 'str', '"Amen · kîrnâwk(300s)"', 'op', ';'],
    ],
  },
];

/* =========================================================================
 * Deterministic PRNG & Math helpers
 * ========================================================================= */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function clamp(v, lo, hi) { return v < lo ? lo : v > hi ? hi : v; }
function lerp(a, b, t) { return a + (b - a) * t; }
function smoothstep(a, b, x) {
  const t = clamp((x - a) / Math.max(1e-5, b - a), 0, 1);
  return t * t * (3 - 2 * t);
}

function chapterWeight(t, ch) {
  const inA = ch.start === 0 ? 1 : smoothstep(ch.start - CROSSFADE * 0.5, ch.start + CROSSFADE * 0.5, t);
  const outA = ch.end >= DURATION ? 1 : 1 - smoothstep(ch.end - CROSSFADE * 0.5, ch.end + CROSSFADE * 0.5, t);
  return inA * outA;
}

function activeChapterIndex(t) {
  const wrapped = ((t % DURATION) + DURATION) % DURATION;
  for (let i = CHAPTERS.length - 1; i >= 0; i--) {
    if (wrapped >= CHAPTERS[i].start) return i;
  }
  return 0;
}

function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
}

/* =========================================================================
 * Procedural Glow Texture (zero external image fetches)
 * ========================================================================= */
function makeGlowTexture(inner = 'rgba(255,250,235,1)', mid = 'rgba(245,204,116,0.45)', outer = 'rgba(245,180,80,0)') {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0.0, inner);
  g.addColorStop(0.22, mid);
  g.addColorStop(0.62, 'rgba(245,190,90,0.10)');
  g.addColorStop(1.0, outer);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function makeStarSpriteTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 58);
  g.addColorStop(0.0, 'rgba(255,255,248,1)');
  g.addColorStop(0.18, 'rgba(255,232,168,0.85)');
  g.addColorStop(0.55, 'rgba(245,198,104,0.16)');
  g.addColorStop(1.0, 'rgba(245,180,80,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);

  // Delicate cross flare spikes
  ctx.save();
  ctx.translate(64, 64);
  for (let i = 0; i < 4; i++) {
    ctx.rotate(Math.PI / 4);
    const len = i % 2 === 0 ? 60 : 38;
    const w = i % 2 === 0 ? 3.5 : 2.2;
    const lg = ctx.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0, 'rgba(255,245,210,0)');
    lg.addColorStop(0.5, 'rgba(255,250,235,0.92)');
    lg.addColorStop(1, 'rgba(255,245,210,0)');
    ctx.fillStyle = lg;
    ctx.fillRect(-len, -w * 0.5, len * 2, w);
  }
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/* =========================================================================
 * Python-Generated Art Plate Texture Helpers (zero fetch / file:// safe)
 * ========================================================================= */
function loadArtTexture(dataUri, isLinear = false) {
  if (!dataUri) return null;
  const img = new Image();
  const tex = new THREE.Texture(img);
  tex.colorSpace = isLinear ? THREE.NoColorSpace : THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  img.onload = () => {
    tex.needsUpdate = true;
  };
  img.src = dataUri;
  if (img.complete && img.naturalWidth > 0) tex.needsUpdate = true;
  return tex;
}

function makePetalTexture() {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 96;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 96, 96);
  ctx.save();
  ctx.translate(48, 48);
  ctx.rotate(-0.35);
  const g = ctx.createRadialGradient(-4, -8, 2, 0, 0, 36);
  g.addColorStop(0.0, 'rgba(255,252,244,0.98)');
  g.addColorStop(0.55, 'rgba(255,232,226,0.88)');
  g.addColorStop(1.0, 'rgba(246,192,188,0.0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, -34);
  ctx.bezierCurveTo(24, -18, 26, 16, 0, 34);
  ctx.bezierCurveTo(-24, 16, -22, -18, 0, -34);
  ctx.fill();
  ctx.restore();
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

/* =========================================================================
 * GLSL Depth-Based Pixel-Shifting Parallax + Pixelate Crystallize Plate
 * ========================================================================= */
function makeCinemaPlate(imgTex, depthTex, width, height, opts = {}) {
  const baseOpacity = opts.baseOpacity ?? 0.96;
  const strength = opts.parallaxStrength ?? 0.055;
  const candleAmt = opts.candleAmt ?? 0.06;
  const mat = tagBaseOpacity(
    new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        uImg: { value: imgTex },
        uDepth: { value: depthTex || glowTex },
        uHasDepth: { value: depthTex ? 1.0 : 0.0 },
        uParallax: { value: new THREE.Vector2(0, 0) },
        uParallaxStrength: { value: strength },
        uShift: { value: 0.0 },
        uTime: { value: 0.0 },
        uAlpha: { value: baseOpacity },
        uPointer: { value: new THREE.Vector2(0.5, 0.5) },
        uPointerAmt: { value: 0.16 },
        uCandle: { value: candleAmt },
        uZoom: { value: 1.08 },
        uPixelate: { value: 0.0 },
        uRipple: { value: 0.0 },
        uEdgeMix: { value: 0.0 },
        uQalam: { value: 0.0 },
        uAudio: { value: 0.0 },
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform sampler2D uImg;
        uniform sampler2D uDepth;
        uniform float uHasDepth;
        uniform vec2 uParallax;
        uniform float uParallaxStrength;
        uniform float uShift;
        uniform float uTime;
        uniform float uAlpha;
        uniform vec2 uPointer;
        uniform float uPointerAmt;
        uniform float uCandle;
        uniform float uZoom;
        uniform float uPixelate;
        uniform float uRipple;
        uniform float uEdgeMix;
        uniform float uQalam;
        uniform float uAudio;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          vec2 cUv = (vUv - 0.5) / uZoom + 0.5;
          // Radial shockwave ripple as stipples crystallize into painting
          vec2 dVec = vUv - 0.5;
          float rDist = length(dVec);
          if (uRipple > 0.001 && uRipple < 1.0) {
            float wave = exp(-pow((rDist - uRipple * 0.78) * 10.0, 2.0));
            cUv += normalize(dVec + 0.0001) * wave * 0.022 * (1.0 - uRipple);
          }

          float depth = uHasDepth > 0.5 ? texture2D(uDepth, clamp(cUv, 0.004, 0.996)).r : 0.5;
          vec2 pShift = uParallax * (depth - 0.45) * uParallaxStrength;
          vec2 uvBase = clamp(cUv + pShift, 0.004, 0.996);

          // Mosaic / pixel-grid dissolve -> crisp full resolution
          if (uPixelate > 0.004) {
            float cells = mix(360.0, 28.0, clamp(uPixelate, 0.0, 1.0));
            uvBase = floor(uvBase * cells) / cells + 0.5 / cells;
          }

          // Micro-chromatic pixel-shift bloom during crossfades & crystallize
          float chr = (uShift + uAudio * 0.14) * (0.003 + 0.013 * abs(depth - 0.35));
          vec3 col;
          col.r = texture2D(uImg, clamp(uvBase + vec2(chr, chr * 0.18), 0.004, 0.996)).r;
          col.g = texture2D(uImg, uvBase).g;
          col.b = texture2D(uImg, clamp(uvBase - vec2(chr, -chr * 0.14), 0.004, 0.996)).b;

          // Optional live GLSL Sobel edge-hologram blend
          if (uEdgeMix > 0.01) {
            vec2 px = vec2(1.0 / 360.0, 1.0 / 388.0);
            float lC = dot(col, vec3(0.299, 0.587, 0.114));
            float lL = dot(texture2D(uImg, clamp(uvBase - vec2(px.x, 0.0), 0.004, 0.996)).rgb, vec3(0.299, 0.587, 0.114));
            float lR = dot(texture2D(uImg, clamp(uvBase + vec2(px.x, 0.0), 0.004, 0.996)).rgb, vec3(0.299, 0.587, 0.114));
            float lU = dot(texture2D(uImg, clamp(uvBase + vec2(0.0, px.y), 0.004, 0.996)).rgb, vec3(0.299, 0.587, 0.114));
            float lD = dot(texture2D(uImg, clamp(uvBase - vec2(0.0, px.y), 0.004, 0.996)).rgb, vec3(0.299, 0.587, 0.114));
            float edge = clamp(length(vec2(lR - lL, lU - lD)) * 3.8, 0.0, 1.0);
            vec3 holo = mix(vec3(0.02, 0.04, 0.08), vec3(1.0, 0.85, 0.52), edge) + vec3(0.25, 0.95, 0.78) * pow(edge, 2.0) * 0.55 + vec3(lC * 0.04);
            col = mix(col, holo, uEdgeMix);
          }

          // Warm parchment Qalam ink tint option
          if (uQalam > 0.01) {
            float l = dot(col, vec3(0.299, 0.587, 0.114));
            vec3 paper = mix(vec3(0.11, 0.09, 0.07), vec3(0.95, 0.91, 0.82), smoothstep(0.12, 0.88, l));
            col = mix(col, paper, uQalam);
          }

          // Warm breathing candlelight / audio-reactive golden highlight shimmer
          float lum = dot(col, vec3(0.299, 0.587, 0.114));
          float flicker = 1.0 + (uCandle + uAudio * 0.12) * (0.55 * sin(uTime * 1.85) + 0.45 * sin(uTime * 3.1 + 1.4)) * smoothstep(0.28, 0.92, lum);
          col *= flicker;

          // Subtle holographic scanline shimmer during transition
          float scan = sin(vUv.y * 280.0 + uTime * 3.0) * 0.03 * (uPixelate + uEdgeMix * 0.4);
          col += vec3(0.95, 0.84, 0.58) * scan;

          // Interactive golden pointer spotlight
          float pDist = length((vUv - uPointer) * vec2(0.95, 1.0));
          float spot = exp(-pDist * pDist * 9.0) * (uPointerAmt + uAudio * 0.08);
          col += vec3(1.0, 0.86, 0.58) * spot * (0.35 + 0.65 * lum);

          // Subtle organic film grain
          float grain = (hash21(vUv * 512.0 + fract(uTime * 0.37)) - 0.5) * 0.022;
          col = clamp(col + grain, 0.0, 1.0);

          // Soft border fade seamlessly into #05060b midnight frame
          vec2 edge = abs(vUv - 0.5) * 2.0;
          float vig = smoothstep(1.04, 0.66, max(edge.x, edge.y * 0.98));
          vec3 voidCol = vec3(0.0196, 0.0235, 0.0431);
          col = mix(voidCol, col, vig);

          gl_FragColor = vec4(col, uAlpha);
        }
      `,
    }),
    baseOpacity
  );
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
}

/* =========================================================================
 * Stipple-Portrait-Web GPU Particle Engine (Sobel + CDF + Vortex + Constellations)
 * Samples 13,500 edge-first GPU dots directly from base64 data URIs (zero taint!)
 * ========================================================================= */
function buildChapterStippleRig(dataUri, depthUri, chIdx, glowSpreadX = 4.65, glowSpreadY = 5.0) {
  const group = new THREE.Group();
  if (!dataUri) return { group, ready: false, update() {} };

  const rig = {
    group,
    ready: false,
    points: null,
    lines: null,
    lineBaseOpacity: 0.42,
    count: 0,
    update(localT, alpha, globalT, state) {
      if (!rig.ready || !rig.points) {
        group.visible = false;
        return;
      }
      group.visible = alpha > 0.004;
      if (!group.visible) return;

      const u = rig.points.material.uniforms;
      u.uLocalT.value = localT;
      u.uTime.value = globalT;
      u.uAlpha.value = alpha * state.dotGain;
      u.uPointer.value.set((state.pointerX - 0.5) * 2.0 * glowSpreadX * 0.5, (state.pointerY - 0.5) * 2.0 * glowSpreadY * 0.5);
      u.uPointerActive.value = state.pointerActive;
      u.uAudio.value = state.audioLevel;
      u.uQalam.value = state.qalamMix;
      u.uEdgesOnly.value = state.edgesMix;
      u.uParallax.value.set(state.parX, state.parY);
      u.uScatter.value = state.scatter;

      if (rig.lines) {
        // Golden constellation filaments flash brightest during EDGES -> LOCK (4.8s - 10.5s)
        // and stay softly glowing in Edges FX mode.
        const cIn = smoothstep(4.0, 6.4, localT);
        const cOut = 1.0 - smoothstep(9.2, 13.8, localT);
        const baseEnv = Math.max(cIn * cOut, state.edgesMix * 0.85, state.stippleMix * 0.16);
        rig.lines.visible = baseEnv > 0.01;
        rig.lines.material.opacity = baseEnv * (0.42 + state.audioLevel * 0.28) * alpha;
      }
    },
  };

  const img = new Image();
  img.onload = () => {
    try {
      const SW = 220;
      const SH = 236;
      const oc = document.createElement('canvas');
      oc.width = SW;
      oc.height = SH;
      const ctx = oc.getContext('2d', { willReadFrequently: true });
      ctx.drawImage(img, 0, 0, SW, SH);
      const id = ctx.getImageData(0, 0, SW, SH).data;

      const N = SW * SH;
      const lum = new Float32Array(N);
      const colR = new Float32Array(N);
      const colG = new Float32Array(N);
      const colB = new Float32Array(N);
      for (let i = 0; i < N; i++) {
        const r = id[i * 4] / 255;
        const g = id[i * 4 + 1] / 255;
        const b = id[i * 4 + 2] / 255;
        colR[i] = r; colG[i] = g; colB[i] = b;
        lum[i] = 0.299 * r + 0.587 * g + 0.114 * b;
      }

      // Sobel gradient edge detection inside JS
      const edge = new Float32Array(N);
      let maxEdge = 1e-4;
      for (let y = 1; y < SH - 1; y++) {
        for (let x = 1; x < SW - 1; x++) {
          const idx = y * SW + x;
          const gx =
            -lum[idx - SW - 1] + lum[idx - SW + 1]
            - 2 * lum[idx - 1] + 2 * lum[idx + 1]
            - lum[idx + SW - 1] + lum[idx + SW + 1];
          const gy =
            -lum[idx - SW - 1] - 2 * lum[idx - SW] - lum[idx - SW + 1]
            + lum[idx + SW - 1] + 2 * lum[idx + SW] + lum[idx + SW + 1];
          const m = Math.hypot(gx, gy);
          edge[idx] = m;
          if (m > maxEdge) maxEdge = m;
        }
      }

      // Importance map CDF (luminance gamma + strong Sobel edge priority)
      const cdf = new Float64Array(N);
      let sum = 0;
      for (let i = 0; i < N; i++) {
        const en = edge[i] / maxEdge;
        const lm = Math.pow(clamp(lum[i], 0, 1), 0.78);
        const w = 0.08 + lm * 0.72 + Math.pow(en, 0.72) * 1.95;
        sum += w;
        cdf[i] = sum;
      }

      const COUNT = 13500;
      const rng = mulberry32(8100 + chIdx * 997);
      const targetPos = new Float32Array(COUNT * 3);
      const startPos = new Float32Array(COUNT * 3);
      const col = new Float32Array(COUNT * 3);
      const aMeta = new Float32Array(COUNT * 4); // x=tStart, y=edge, z=phase, w=size
      const aDepth = new Float32Array(COUNT);

      const heroEdges = [];
      for (let i = 0; i < COUNT; i++) {
        const rVal = rng() * sum;
        // Binary search CDF
        let lo = 0, hi = N - 1;
        while (lo < hi) {
          const mid = (lo + hi) >> 1;
          if (cdf[mid] < rVal) lo = mid + 1;
          else hi = mid;
        }
        const py = Math.floor(lo / SW);
        const px = lo - py * SW;
        const nx = (px / (SW - 1)) * 2 - 1;
        const ny = 1 - (py / (SH - 1)) * 2;
        const en = edge[lo] / maxEdge;
        const lm = lum[lo];
        const depth = clamp(0.2 + (1 - (py / SH)) * 0.45 + lm * 0.35, 0, 1);

        const tx = nx * glowSpreadX;
        const ty = ny * glowSpreadY;
        const tz = -1.9 + (depth - 0.45) * 1.45;
        targetPos[i * 3] = tx;
        targetPos[i * 3 + 1] = ty;
        targetPos[i * 3 + 2] = tz;

        // Dispersed cosmic snow start coordinates
        const ang0 = rng() * Math.PI * 2;
        const rad0 = 2.6 + rng() * 5.8;
        startPos[i * 3] = Math.cos(ang0) * rad0;
        startPos[i * 3 + 1] = (rng() - 0.5) * 9.5;
        startPos[i * 3 + 2] = -0.6 + (rng() - 0.5) * 4.5;

        // Crisp luminous RGB + warm gold bias on strong edges
        const boost = 1.05 + en * 0.38;
        col[i * 3] = clamp(colR[lo] * boost + en * 0.14, 0, 1);
        col[i * 3 + 1] = clamp(colG[lo] * boost + en * 0.10, 0, 1);
        col[i * 3 + 2] = clamp(colB[lo] * boost + en * 0.04, 0, 1);

        // Edge-first staggered lock-in time (stipple-portrait-web choreography!)
        const tStart = clamp(3.0 + (1.0 - en) * 2.9 + (1.0 - lm) * 0.9 + rng() * 1.6, 2.2, 8.6);
        const phase = rng() * Math.PI * 2;
        const size = 0.055 + en * 0.095 + lm * 0.055 + (i % 457 === 0 ? 0.14 : 0.0);
        aMeta[i * 4] = tStart;
        aMeta[i * 4 + 1] = en;
        aMeta[i * 4 + 2] = phase;
        aMeta[i * 4 + 3] = size;
        aDepth[i] = depth;

        if (en > 0.34 && heroEdges.length < 180 && (i % 7 === 0)) {
          heroEdges.push([tx, ty, tz + 0.08]);
        }
      }

      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(targetPos, 3));
      pGeo.setAttribute('aStart', new THREE.BufferAttribute(startPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      pGeo.setAttribute('aMeta', new THREE.BufferAttribute(aMeta, 4));
      pGeo.setAttribute('aDepth', new THREE.BufferAttribute(aDepth, 1));

      const pMat = new THREE.ShaderMaterial({
        uniforms: {
          uLocalT: { value: 0.0 },
          uTime: { value: 0.0 },
          uAlpha: { value: 1.0 },
          uScale: { value: CANVAS_H * 0.56 * Math.min(window.devicePixelRatio || 1, 2) },
          uPointer: { value: new THREE.Vector2(99, 99) },
          uPointerActive: { value: 0.0 },
          uAudio: { value: 0.0 },
          uQalam: { value: 0.0 },
          uEdgesOnly: { value: 0.0 },
          uParallax: { value: new THREE.Vector2(0, 0) },
          uScatter: { value: 0.0 },
        },
        vertexShader: `
          attribute vec3 aStart;
          attribute vec4 aMeta;
          attribute float aDepth;
          varying vec3 vColor;
          varying float vAlpha;
          varying float vTwinkle;
          uniform float uLocalT;
          uniform float uTime;
          uniform float uScale;
          uniform vec2 uPointer;
          uniform float uPointerActive;
          uniform float uAudio;
          uniform float uEdgesOnly;
          uniform vec2 uParallax;
          uniform float uScatter;

          void main() {
            float tStart = aMeta.x;
            float edge = aMeta.y;
            float phase = aMeta.z;
            float sz = aMeta.w;

            // Phase 1: curl drift noise (0-2.5s) -> Phase 2: differential vortex swirl -> Phase 3: edge-first lock!
            float prog = clamp((uLocalT - tStart) / 3.4, 0.0, 1.0);
            float inv = 1.0 - prog;
            float lock = 1.0 - inv * inv * inv * inv; // silky quartic ease-out
            float swirlFade = (1.0 - lock);

            // Differential angular-velocity vortex: spin * (0.6 + 185 / (vr + 55))
            float vr = length(position.xy) * 45.0;
            float angVel = 0.6 + 185.0 / (vr + 55.0);
            float spinAng = swirlFade * angVel * (1.25 + 0.55 * sin(phase)) * (uLocalT < 2.2 ? 0.35 : 1.0);
            float cs = cos(spinAng), sn = sin(spinAng);

            vec3 p = mix(aStart, position, lock);
            vec2 rotXY = vec2(p.x * cs - p.y * sn, p.x * sn + p.y * cs);
            p.xy = mix(p.xy, rotXY, swirlFade * 0.85);

            // Organic curl shimmer + depth parallax shift
            float jit = (0.015 + 0.14 * swirlFade + uScatter * 0.65);
            p.x += sin(uTime * 2.1 + phase * 3.0) * jit + uParallax.x * (aDepth - 0.45) * 0.48;
            p.y += cos(uTime * 1.9 + phase * 2.7) * jit + uParallax.y * (aDepth - 0.45) * 0.42;
            p.z += swirlFade * sin(phase + uTime * 1.3) * 0.45;

            // Interactive magnetic pointer vortex repulsion/swirl
            if (uPointerActive > 0.01) {
              vec2 toP = p.xy - uPointer;
              float d = length(toP);
              float push = exp(-d * d * 0.42) * uPointerActive * 0.85;
              vec2 perp = vec2(-toP.y, toP.x);
              p.xy += (normalize(toP + 0.001) * 0.62 + normalize(perp + 0.001) * 0.38) * push;
            }

            vec4 mv = modelViewMatrix * vec4(p, 1.0);
            gl_Position = projectionMatrix * mv;

            // Rare twinkling flashes (% 457 equivalent encoded in sz > 0.24)
            float flash = sz > 0.21 ? pow(max(0.0, sin(uTime * 5.2 + phase * 7.0)), 14.0) * 1.85 : 0.0;
            vTwinkle = 0.72 + 0.28 * sin(uTime * 2.6 + phase * 4.0) + flash + uAudio * 0.38;
            vColor = color;
            float edgeKeep = mix(1.0, smoothstep(0.14, 0.42, edge) * 1.45, uEdgesOnly);
            vAlpha = (0.58 + 0.42 * lock) * edgeKeep;
            gl_PointSize = clamp((sz + flash * 0.06 + uAudio * 0.025) * uScale / max(1.2, -mv.z), 1.4, 22.0);
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;
          varying float vTwinkle;
          uniform float uAlpha;
          uniform float uQalam;
          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            if (d > 0.5) discard;
            float core = smoothstep(0.5, 0.0, d);
            core = pow(core, 1.65);
            vec3 col = vColor;
            if (uQalam > 0.01) {
              float l = dot(col, vec3(0.299, 0.587, 0.114));
              vec3 ink = mix(vec3(0.95, 0.88, 0.74), vec3(0.99, 0.96, 0.88), l);
              col = mix(col, ink, uQalam);
            }
            gl_FragColor = vec4(col * (1.05 + 0.25 * vTwinkle), core * vAlpha * vTwinkle * uAlpha);
          }
        `,
        transparent: true,
        depthWrite: false,
        vertexColors: true,
        blending: THREE.AdditiveBlending,
      });

      const points = new THREE.Points(pGeo, pMat);
      points.renderOrder = 3;
      group.add(points);
      rig.points = points;
      rig.count = COUNT;

      // Golden Constellation Filaments connecting nearby hero edge dots
      const lineVerts = [];
      for (let i = 0; i < heroEdges.length; i++) {
        let links = 0;
        for (let j = i + 1; j < heroEdges.length && links < 2; j++) {
          const dx = heroEdges[i][0] - heroEdges[j][0];
          const dy = heroEdges[i][1] - heroEdges[j][1];
          const dist = Math.hypot(dx, dy);
          if (dist > 0.16 && dist < 1.15) {
            lineVerts.push(
              heroEdges[i][0], heroEdges[i][1], heroEdges[i][2],
              heroEdges[j][0], heroEdges[j][1], heroEdges[j][2]
            );
            links++;
          }
        }
      }
      if (lineVerts.length > 0) {
        const lGeo = new THREE.BufferGeometry();
        lGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVerts, 3));
        const lMat = new THREE.LineBasicMaterial({
          color: 0xf7d688,
          transparent: true,
          opacity: 0,
          blending: THREE.AdditiveBlending,
          depthWrite: false,
        });
        const lines = new THREE.LineSegments(lGeo, lMat);
        lines.renderOrder = 3;
        group.add(lines);
        rig.lines = lines;
      }

      rig.ready = true;
    } catch (_) {
      rig.ready = false;
    }
  };
  img.src = dataUri;
  return rig;
}

/* =========================================================================
 * Pixel-Shift Morph Spark Layer (sampled from cinema plate highlights)
 * ========================================================================= */
function makeMorphSparkLayer(pts, spreadX = 3.6, spreadY = 3.85, baseZ = -1.6) {
  if (!Array.isArray(pts) || pts.length === 0) return null;
  const n = pts.length;
  const basePos = new Float32Array(n * 3);
  const curPos = new Float32Array(n * 3);
  const dir = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const siz = new Float32Array(n);
  const rng = mulberry32(n * 37 + 19);

  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const bx = (Number(p[0]) || 0) * spreadX;
    const by = (Number(p[1]) || 0) * spreadY;
    const bz = baseZ + (rng() - 0.5) * 0.85;
    basePos[i * 3] = bx;
    basePos[i * 3 + 1] = by;
    basePos[i * 3 + 2] = bz;
    curPos[i * 3] = bx;
    curPos[i * 3 + 1] = by;
    curPos[i * 3 + 2] = bz;
    dir[i * 3] = (rng() - 0.5) * 1.9 + bx * 0.25;
    dir[i * 3 + 1] = (rng() - 0.5) * 1.5 + 0.35;
    dir[i * 3 + 2] = 0.6 + rng() * 1.8;
    // Schema: r, g, b are floats in [0, 1] (fallback safely if 0..255)
    const rawR = Number(p[2]);
    const rawG = Number(p[3]);
    const rawB = Number(p[4]);
    const isByte = rawR > 1.01 || rawG > 1.01 || rawB > 1.01;
    const cr = Number.isFinite(rawR) ? (isByte ? rawR / 255 : rawR) : 1.0;
    const cg = Number.isFinite(rawG) ? (isByte ? rawG / 255 : rawG) : 0.86;
    const cb = Number.isFinite(rawB) ? (isByte ? rawB / 255 : rawB) : 0.61;
    col[i * 3] = Math.min(1, cr * 1.12);
    col[i * 3 + 1] = Math.min(1, cg * 1.08);
    col[i * 3 + 2] = Math.min(1, cb * 1.05);
    siz[i] = 0.08 + rng() * 0.16;
  }

  const points = makeParticlePoints(curPos, col, siz, true);
  points.userData.basePos = basePos;
  points.userData.dir = dir;
  points.userData.count = n;
  return points;
}

function updateMorphSparks(points, alpha, globalT) {
  if (!points) return;
  const morph = 1.0 - smoothstep(0.62, 1.0, alpha);
  const posAttr = points.geometry.getAttribute('position');
  const arr = posAttr.array;
  const basePos = points.userData.basePos;
  const dir = points.userData.dir;
  const n = points.userData.count;
  const driftAmt = 0.08 + morph * 1.55;
  for (let i = 0; i < n; i++) {
    const i3 = i * 3;
    arr[i3] = basePos[i3] + dir[i3] * driftAmt * (0.55 + 0.45 * Math.sin(globalT * 0.7 + i * 0.11));
    arr[i3 + 1] = basePos[i3 + 1] + dir[i3 + 1] * driftAmt * (0.55 + 0.45 * Math.cos(globalT * 0.62 + i * 0.09));
    arr[i3 + 2] = basePos[i3 + 2] + dir[i3 + 2] * morph * 0.85;
  }
  posAttr.needsUpdate = true;
  points.material.uniforms.uTime.value = globalT;
  points.material.userData.baseOpacity = 0.24 + morph * 0.76;
}

/* =========================================================================
 * 3D Living Flower-Garden Overlay (floating petals + glowing fireflies)
 * ========================================================================= */
function createFlowerGardenLayer(petalTex) {
  const group = new THREE.Group();

  // Floating 3D botanical petals (ivory garden roses, blush rose, lily wisps)
  const petalCount = 190;
  const rng = mulberry32(9901);
  const pPos = new Float32Array(petalCount * 3);
  const pCol = new Float32Array(petalCount * 3);
  const pSiz = new Float32Array(petalCount);
  const pSpd = new Float32Array(petalCount);
  const pPhase = new Float32Array(petalCount);
  const petalPalette = [
    new THREE.Color('#fff5ea'), // ivory garden rose
    new THREE.Color('#f7c7c2'), // blush rose petal
    new THREE.Color('#ffe8c4'), // warm spider-lily cream
    new THREE.Color('#f0a9a3'), // deep rose blush
  ];
  for (let i = 0; i < petalCount; i++) {
    pPos[i * 3] = (rng() - 0.5) * 9.6;
    pPos[i * 3 + 1] = (rng() - 0.5) * 7.8;
    pPos[i * 3 + 2] = -1.2 + rng() * 4.0;
    const c = petalPalette[Math.floor(rng() * petalPalette.length)];
    pCol[i * 3] = c.r;
    pCol[i * 3 + 1] = c.g;
    pCol[i * 3 + 2] = c.b;
    pSiz[i] = 0.16 + rng() * 0.22;
    pSpd[i] = 0.08 + rng() * 0.18;
    pPhase[i] = rng() * Math.PI * 2;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
  pGeo.setAttribute('aSize', new THREE.BufferAttribute(pSiz, 1));
  pGeo.setAttribute('aPhase', new THREE.BufferAttribute(pPhase, 1));
  const pMat = tagBaseOpacity(new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: petalTex },
      uTime: { value: 0 },
      uAlpha: { value: 0.78 },
      uScale: { value: CANVAS_H * 0.58 * Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: `
      attribute float aSize;
      attribute float aPhase;
      varying vec3 vColor;
      varying float vRot;
      uniform float uTime;
      uniform float uScale;
      void main() {
        vColor = color;
        vRot = aPhase + uTime * (0.45 + 0.25 * sin(aPhase * 2.0));
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 4.0, 34.0);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vRot;
      uniform sampler2D uMap;
      uniform float uAlpha;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float c = cos(vRot), s = sin(vRot);
        uv = vec2(uv.x * c - uv.y * s, uv.x * s + uv.y * c) + 0.5;
        vec4 tex = texture2D(uMap, uv);
        if (tex.a < 0.04) discard;
        gl_FragColor = vec4(vColor * tex.rgb, tex.a * uAlpha);
      }
    `,
    transparent: true,
    depthWrite: false,
    vertexColors: true,
  }), 0.85);
  const petals = new THREE.Points(pGeo, pMat);
  group.add(petals);

  // Glowing emerald-gold garden fireflies
  const fCount = 140;
  const fPos = new Float32Array(fCount * 3);
  const fCol = new Float32Array(fCount * 3);
  const fSiz = new Float32Array(fCount);
  const fSpd = new Float32Array(fCount);
  const fGold = new THREE.Color('#ffd97a');
  const fEmer = new THREE.Color('#66f7c2');
  for (let i = 0; i < fCount; i++) {
    fPos[i * 3] = (rng() - 0.5) * 8.6;
    fPos[i * 3 + 1] = -3.0 + rng() * 6.0;
    fPos[i * 3 + 2] = -0.8 + rng() * 3.4;
    const c = rng() < 0.65 ? fGold : fEmer;
    fCol[i * 3] = c.r; fCol[i * 3 + 1] = c.g; fCol[i * 3 + 2] = c.b;
    fSiz[i] = 0.08 + rng() * 0.14;
    fSpd[i] = 0.12 + rng() * 0.25;
  }
  const fireflies = makeParticlePoints(fPos, fCol, fSiz, true);
  group.add(fireflies);

  return {
    group,
    update(wt, globalT) {
      // Peak lushness in CH IV (Garden Stable) & CH V (Birth in Garden Stable)
      const wGarden = Math.max(
        chapterWeight(wt, CHAPTERS[3]) * 0.95,
        chapterWeight(wt, CHAPTERS[4]) * 1.0,
        chapterWeight(wt, CHAPTERS[0]) * 0.32,
        chapterWeight(wt, CHAPTERS[5]) * 0.45,
        chapterWeight(wt, CHAPTERS[6]) * 0.22
      );
      group.visible = wGarden > 0.02;
      if (!group.visible) return;

      const pa = petals.geometry.getAttribute('position');
      for (let i = 0; i < petalCount; i++) {
        let y = pa.array[i * 3 + 1] - pSpd[i] * 0.011;
        let x = pa.array[i * 3] + Math.sin(globalT * 0.55 + pPhase[i]) * 0.0045;
        if (y < -4.0) { y = 4.0; x = ((i * 0.618) % 1 - 0.5) * 9.0; }
        pa.array[i * 3] = x;
        pa.array[i * 3 + 1] = y;
      }
      pa.needsUpdate = true;
      petals.material.uniforms.uTime.value = globalT;
      petals.material.uniforms.uAlpha.value = 0.85 * wGarden;

      const fa = fireflies.geometry.getAttribute('position');
      for (let i = 0; i < fCount; i++) {
        let y = fa.array[i * 3 + 1] + fSpd[i] * 0.008;
        let x = fa.array[i * 3] + Math.sin(globalT * 0.9 + i * 1.7) * 0.004;
        if (y > 3.2) y = -3.0;
        fa.array[i * 3] = x;
        fa.array[i * 3 + 1] = y;
      }
      fa.needsUpdate = true;
      fireflies.material.uniforms.uTime.value = globalT;
      fireflies.material.uniforms.uAlpha.value = 0.92 * wGarden;
    },
  };
}

function makeArtPlane(tex, width, height, baseOpacity = 1.0, additive = false) {
  const mat = tagBaseOpacity(
    new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity: baseOpacity,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    }),
    baseOpacity
  );
  return new THREE.Mesh(new THREE.PlaneGeometry(width, height), mat);
}

/* =========================================================================
 * Helper: Reusable Silhouette Builders
 * ========================================================================= */
function makeSilhouetteMesh(points, color = 0x090a12, depth = 0.08, rimColor = 0xf5cc74, rimOpacity = 0.35) {
  const shape = new THREE.Shape();
  points.forEach(([x, y], i) => {
    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  });
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false });
  geo.translate(0, 0, -depth * 0.5);
  const mat = tagBaseOpacity(new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 1 }), 1.0);
  const group = new THREE.Group();
  const body = new THREE.Mesh(geo, mat);
  group.add(body);

  // Subtle rim outline for instant readability against deep night sky
  const pts3 = points.map(([x, y]) => new THREE.Vector3(x, y, depth * 0.52));
  pts3.push(pts3[0].clone());
  const rimGeo = new THREE.BufferGeometry().setFromPoints(pts3);
  const rimMat = tagBaseOpacity(new THREE.LineBasicMaterial({
    color: rimColor,
    transparent: true,
    opacity: rimOpacity,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  }), rimOpacity);
  const rim = new THREE.Line(rimGeo, rimMat);
  group.add(rim);

  group.userData.mats = [mat];
  group.userData.rimMats = [rimMat];
  return group;
}

function setGroupAlpha(group, alpha) {
  group.traverse((obj) => {
    if (obj.material) {
      const m = obj.material;
      const base = (m.userData && m.userData.baseOpacity !== undefined) ? m.userData.baseOpacity : 1;
      if (m.uniforms && m.uniforms.uAlpha) {
        m.uniforms.uAlpha.value = alpha * base;
      } else if (m.userData && m.userData.baseOpacity !== undefined) {
        m.opacity = base * alpha;
      }
    }
  });
}

function tagBaseOpacity(mat, baseOpacity) {
  mat.userData = mat.userData || {};
  mat.userData.baseOpacity = baseOpacity;
  if (mat.uniforms && mat.uniforms.uAlpha) mat.uniforms.uAlpha.value = baseOpacity;
  else mat.opacity = baseOpacity;
  return mat;
}

function makeParticlePoints(positions, colors, sizes, additive = true) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.setAttribute('aSize', new THREE.BufferAttribute(sizes, 1));
  const phases = new Float32Array(sizes.length);
  const rng = mulberry32(sizes.length * 91 + 7);
  for (let i = 0; i < phases.length; i++) phases[i] = rng() * Math.PI * 2;
  geo.setAttribute('aPhase', new THREE.BufferAttribute(phases, 1));

  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uAlpha: { value: 1 },
      uScale: { value: CANVAS_H * 0.52 * Math.min(window.devicePixelRatio || 1, 2) },
    },
    vertexShader: `
      attribute float aSize;
      attribute float aPhase;
      varying vec3 vColor;
      varying float vTwinkle;
      uniform float uTime;
      uniform float uScale;
      void main() {
        vColor = color;
        vTwinkle = 0.65 + 0.35 * sin(uTime * 1.9 + aPhase * 3.1);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = clamp(aSize * uScale / max(1.0, -mv.z), 1.0, 28.0);
      }
    `,
    fragmentShader: `
      varying vec3 vColor;
      varying float vTwinkle;
      uniform float uAlpha;
      void main() {
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float a = smoothstep(0.5, 0.0, d);
        a = a * a * vTwinkle * uAlpha;
        gl_FragColor = vec4(vColor, a);
      }
    `,
    transparent: true,
    depthWrite: false,
    vertexColors: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
  });
  tagBaseOpacity(mat, 1);
  return new THREE.Points(geo, mat);
}

/* =========================================================================
 * Build Shared Sky Dome (blending Python Milky Way plate) & 2,200 Stars
 * ========================================================================= */
function createSkyAndStars(scene, artTex) {
  const skyGeo = new THREE.SphereGeometry(48, 32, 20);
  const hasNebula = !!(artTex && artTex.skyNebula);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uTop: { value: new THREE.Color('#030512') },
      uMid: { value: new THREE.Color('#0b1433') },
      uBot: { value: new THREE.Color('#1d1624') },
      uNebula: { value: hasNebula ? artTex.skyNebula : glowTex },
      uHasNebula: { value: hasNebula ? 1.0 : 0.0 },
      uTime: { value: 0.0 },
    },
    vertexShader: `
      varying vec3 vPos;
      varying vec2 vUv;
      void main() {
        vPos = normalize(position);
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      varying vec3 vPos;
      varying vec2 vUv;
      uniform vec3 uTop;
      uniform vec3 uMid;
      uniform vec3 uBot;
      uniform sampler2D uNebula;
      uniform float uHasNebula;
      uniform float uTime;
      void main() {
        float h = clamp(vPos.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uBot, uMid, smoothstep(0.28, 0.58, h));
        col = mix(col, uTop, smoothstep(0.56, 0.92, h));
        if (uHasNebula > 0.5) {
          vec2 nuv = vec2(fract(vUv.x * 2.0 + uTime * 0.0018), clamp(1.0 - vUv.y, 0.0, 1.0));
          vec3 neb = texture2D(uNebula, nuv).rgb;
          col = col * 0.78 + neb * (0.42 + 0.28 * smoothstep(0.35, 0.85, h));
        }
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  scene.add(sky);

  // 2,200 twinkling celestial stars
  const count = 2200;
  const rng = mulberry32(20261225);
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const siz = new Float32Array(count);
  const palette = [
    new THREE.Color('#fff9ec'),
    new THREE.Color('#ffe2a8'),
    new THREE.Color('#d9ecff'),
    new THREE.Color('#f7d08a'),
  ];
  for (let i = 0; i < count; i++) {
    const r = 18 + rng() * 24;
    const theta = rng() * Math.PI * 2;
    const phi = Math.acos(lerp(-0.18, 1.0, Math.pow(rng(), 0.72)));
    pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    pos[i * 3 + 1] = r * Math.cos(phi) - 1.5;
    pos[i * 3 + 2] = -Math.abs(r * Math.sin(phi) * Math.sin(theta)) - 2.0;
    const c = palette[Math.floor(rng() * palette.length)];
    const br = 0.45 + rng() * 0.55;
    col[i * 3] = c.r * br;
    col[i * 3 + 1] = c.g * br;
    col[i * 3 + 2] = c.b * br;
    siz[i] = 0.09 + Math.pow(rng(), 2.8) * 0.34;
  }
  const stars = makeParticlePoints(pos, col, siz, true);
  scene.add(stars);

  const tmpTop = new THREE.Color();
  const tmpMid = new THREE.Color();
  const tmpBot = new THREE.Color();
  const cTop = new THREE.Color();
  const cMid = new THREE.Color();
  const cBot = new THREE.Color();

  return {
    update(t) {
      tmpTop.setRGB(0, 0, 0);
      tmpMid.setRGB(0, 0, 0);
      tmpBot.setRGB(0, 0, 0);
      let wSum = 0;
      for (const ch of CHAPTERS) {
        const w = chapterWeight(t, ch);
        if (w <= 0.001) continue;
        cTop.set(ch.skyTop);
        cMid.set(ch.skyMid);
        cBot.set(ch.skyBot);
        tmpTop.r += cTop.r * w; tmpTop.g += cTop.g * w; tmpTop.b += cTop.b * w;
        tmpMid.r += cMid.r * w; tmpMid.g += cMid.g * w; tmpMid.b += cMid.b * w;
        tmpBot.r += cBot.r * w; tmpBot.g += cBot.g * w; tmpBot.b += cBot.b * w;
        wSum += w;
      }
      if (wSum > 0) {
        skyMat.uniforms.uTop.value.copy(tmpTop).multiplyScalar(1 / wSum);
        skyMat.uniforms.uMid.value.copy(tmpMid).multiplyScalar(1 / wSum);
        skyMat.uniforms.uBot.value.copy(tmpBot).multiplyScalar(1 / wSum);
      }
      skyMat.uniforms.uTime.value = t;
      stars.material.uniforms.uTime.value = t;
      stars.rotation.z = t * 0.004;
      stars.rotation.y = Math.sin(t * 0.015) * 0.06;
    },
  };
}

/* =========================================================================
 * CH I — Annunciation (4,500 Sobel-sampled angel dots + feathered plate + Mary)
 * ========================================================================= */
function createAnnunciation(glowTex, artTex, artData) {
  const group = new THREE.Group();
  const dots = Array.isArray(artData.angelDots) && artData.angelDots.length > 0 ? artData.angelDots : null;
  const count = dots ? dots.length : 3000;
  const rng = mulberry32(101);
  const startPos = new Float32Array(count * 3);
  const targetPos = new Float32Array(count * 3);
  const curPos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const siz = new Float32Array(count);

  const gold = new THREE.Color('#ffd87a');
  const ivory = new THREE.Color('#fff9e8');
  const amber = new THREE.Color('#f0a848');

  for (let i = 0; i < count; i++) {
    const r0 = 3.2 + rng() * 4.5;
    const a0 = rng() * Math.PI * 2;
    startPos[i * 3] = Math.cos(a0) * r0;
    startPos[i * 3 + 1] = (rng() - 0.5) * 7.5;
    startPos[i * 3 + 2] = (rng() - 0.5) * 3.0;

    let tx = 0, ty = 0, tz = 0, br = 0.8;
    if (dots) {
      const d = dots[i];
      tx = d[0] * 1.18;
      ty = d[1] * 1.18 + 0.05;
      tz = -0.15 + (rng() - 0.5) * 0.28 + Math.abs(d[0]) * -0.06;
      br = d[2] ?? 0.8;
    } else {
      const part = rng();
      if (part < 0.44) {
        const side = rng() < 0.5 ? -1 : 1;
        const u = Math.pow(rng(), 0.72);
        const v = rng();
        tx = side * (0.25 + u * 2.55);
        ty = 0.55 + Math.sin(u * Math.PI * 0.85) * 1.45 - Math.pow(u, 1.8) * 0.65 - v * (0.45 + u * 1.45);
        tz = -0.25 - u * 0.55 + (rng() - 0.5) * 0.14;
      } else if (part < 0.72) {
        const h = rng();
        const w = lerp(0.16, 0.78, Math.pow(h, 0.85));
        tx = (rng() - 0.5) * w * 1.8;
        ty = 1.05 - h * 2.55;
        tz = (rng() - 0.5) * 0.28;
      } else if (part < 0.88) {
        const a = rng() * Math.PI * 2;
        const rr = Math.sqrt(rng()) * 0.34;
        tx = Math.cos(a) * rr;
        ty = 1.38 + Math.sin(a) * rr * 1.12;
        tz = 0.08 + (rng() - 0.5) * 0.18;
      } else {
        tx = (rng() - 0.5) * 4.8;
        ty = (rng() - 0.5) * 5.2;
        tz = (rng() - 0.5) * 1.8;
      }
    }

    targetPos[i * 3] = tx;
    targetPos[i * 3 + 1] = ty;
    targetPos[i * 3 + 2] = tz;
    curPos[i * 3] = startPos[i * 3];
    curPos[i * 3 + 1] = startPos[i * 3 + 1];
    curPos[i * 3 + 2] = startPos[i * 3 + 2];

    const c = br > 0.82 ? ivory : rng() < 0.75 ? gold : amber;
    col[i * 3] = c.r * br;
    col[i * 3 + 1] = c.g * br;
    col[i * 3 + 2] = c.b * br;
    siz[i] = 0.065 + br * 0.115;
  }

  const angelPts = makeParticlePoints(curPos, col, siz, true);
  angelPts.position.set(0.0, 0.92, -0.78);
  group.add(angelPts);

  // Feathered PyCairo Archangel Gabriel plate fading softly behind the stipples
  let angelPlateMesh = null;
  if (artTex.angelPlate) {
    angelPlateMesh = makeArtPlane(artTex.angelPlate, 4.95, 4.95, 0.86, true);
    angelPlateMesh.position.set(0.0, 0.97, -0.96);
    angelPlateMesh.userData.plateBase = 0.86;
    group.add(angelPlateMesh);
  }

  // Soft radiant core behind angel
  const coreSprite = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffdf96,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.58)
  );
  coreSprite.position.set(0, 1.55, -1.2);
  coreSprite.scale.set(5.4, 5.4, 1);
  group.add(coreSprite);

  // Volumetric golden light cones streaming diagonally to kneeling Mary
  const cones = [];
  for (let i = 0; i < 3; i++) {
    const cg = new THREE.ConeGeometry(1.1 + i * 0.65, 7.6, 28, 1, true);
    const cm = tagBaseOpacity(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uColor: { value: new THREE.Color(i === 0 ? '#fff2c2' : '#f5c25f') },
        uAlpha: { value: 0.16 - i * 0.035 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vN;
        varying vec3 vV;
        void main() {
          vUv = uv;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          vN = normalize(normalMatrix * normal);
          vV = normalize(-mv.xyz);
          gl_Position = projectionMatrix * mv;
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        varying vec3 vN;
        varying vec3 vV;
        uniform vec3 uColor;
        uniform float uAlpha;
        void main() {
          float edge = pow(abs(dot(vN, vV)), 1.5);
          float vert = smoothstep(0.0, 0.35, vUv.y) * smoothstep(1.0, 0.45, vUv.y);
          gl_FragColor = vec4(uColor, edge * vert * uAlpha);
        }
      `,
    }), 0.22 - i * 0.05);
    const cone = new THREE.Mesh(cg, cm);
    cone.position.set(0, 0.2, -0.7);
    cone.rotation.z = -0.14 + (i - 1) * 0.06;
    group.add(cone);
    cones.push(cone);
  }

  // Halo ring mesh
  const haloMesh = new THREE.Mesh(
    new THREE.TorusGeometry(0.62, 0.025, 12, 48),
    tagBaseOpacity(new THREE.MeshBasicMaterial({
      color: 0xffeab3,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.85)
  );
  haloMesh.position.set(0, 2.75, -0.75);
  haloMesh.rotation.x = Math.PI * 0.42;
  group.add(haloMesh);

  // Subtle floor ground crescent & kneeling Mary silhouette
  const floorGlow = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xe6b458,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.36)
  );
  floorGlow.position.set(-0.25, -2.55, 0.2);
  floorGlow.scale.set(6.5, 1.8, 1);
  group.add(floorGlow);

  let mary;
  if (artTex.maryKneeling) {
    mary = makeArtPlane(artTex.maryKneeling, 2.35, 2.5, 1.0, false);
    mary.position.set(-0.88, -1.78, 0.65);
  } else {
    mary = makeSilhouetteMesh([
      [-0.92, -1.0], [-0.55, -0.95], [-0.35, -0.58], [-0.28, -0.15],
      [-0.14, 0.14], [0.02, 0.40], [0.16, 0.48], [0.24, 0.36],
      [0.20, 0.14], [0.34, -0.12], [0.46, -0.56], [0.58, -1.0],
    ], 0x090b18, 0.12, 0xf6d388, 0.55);
    mary.position.set(-0.22, -1.92, 0.75);
    mary.scale.setScalar(1.05);
  }
  group.add(mary);

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;

      const form = smoothstep(0.0, 8.2, localT);
      const posAttr = angelPts.geometry.getAttribute('position');
      const arr = posAttr.array;
      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const swirlAng = (1 - form) * 2.35 + Math.sin(globalT * 0.42 + i * 0.0025) * 0.05;
        const cs = Math.cos(swirlAng), sn = Math.sin(swirlAng);
        const sx = startPos[i3] * cs - startPos[i3 + 2] * sn;
        const sz = startPos[i3] * sn + startPos[i3 + 2] * cs;
        const wingBeat = Math.abs(targetPos[i3]) * 0.062 * Math.sin(globalT * 1.1 - Math.abs(targetPos[i3]) * 0.65);
        arr[i3] = lerp(sx, targetPos[i3], form);
        arr[i3 + 1] = lerp(startPos[i3 + 1], targetPos[i3 + 1] + wingBeat, form);
        arr[i3 + 2] = lerp(sz, targetPos[i3 + 2], form);
      }
      posAttr.needsUpdate = true;
      const hover = Math.sin(globalT * 0.68) * 0.12;
      angelPts.material.uniforms.uTime.value = globalT;
      angelPts.position.y = 0.92 + hover;
      if (angelPlateMesh) {
        const reveal = smoothstep(4.2, 12.5, localT) * (0.76 + 0.12 * Math.sin(globalT * 0.9));
        angelPlateMesh.material.userData.baseOpacity = reveal;
        angelPlateMesh.position.y = 0.97 + hover;
        const sc = 0.99 + Math.sin(globalT * 1.05) * 0.018;
        angelPlateMesh.scale.set(sc, 1.0 + Math.cos(globalT * 1.05) * 0.012, 1);
      }
      haloMesh.position.y = 2.72 + hover;
      haloMesh.rotation.z = globalT * 0.28;

      cones.forEach((c, idx) => {
        c.rotation.z = -0.14 + (idx - 1) * 0.06 + Math.sin(globalT * 0.5 + idx) * 0.025;
      });
      setGroupAlpha(group, alpha);
      cam.position.set(Math.sin(globalT * 0.15) * 0.48, 0.22 + smoothstep(0, 42, localT) * 0.28, 8.35 - smoothstep(0, 42, localT) * 0.85);
      cam.lookAt(0, 0.18, -0.4);
    },
  };
}

/* =========================================================================
 * CH II — Journey to Bethlehem (3D dunes, crescent moon, lantern travelers)
 * ========================================================================= */
function createJourney(glowTex, artTex) {
  const group = new THREE.Group();

  // Sculpted 3D Judean desert dunes
  const duneLayers = [
    { z: -4.2, y: -1.45, color: '#14172b', rim: '#f5b864', amp: 0.72, freq: 0.32, op: 0.95 },
    { z: -1.8, y: -2.05, color: '#1c1824', rim: '#f6c873', amp: 0.55, freq: 0.42, op: 1.0 },
    { z: 0.9, y: -2.72, color: '#0d0c14', rim: '#e0a24c', amp: 0.42, freq: 0.52, op: 1.0 },
  ];
  duneLayers.forEach((dl, idx) => {
    const geo = new THREE.PlaneGeometry(24, 5.2, 72, 16);
    const pos = geo.getAttribute('position');
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const ridge =
        Math.sin(x * dl.freq + idx * 1.4) * dl.amp +
        Math.sin(x * dl.freq * 2.1 - idx) * (dl.amp * 0.32);
      const depthCurve = Math.sin(((y + 2.6) / 5.2) * Math.PI);
      pos.setZ(i, (y + 2.6) * -0.45);
      pos.setY(i, y * 0.42 + ridge * depthCurve);
    }
    geo.computeVertexNormals();
    const mat = tagBaseOpacity(new THREE.ShaderMaterial({
      transparent: true,
      uniforms: {
        uBase: { value: new THREE.Color(dl.color) },
        uRim: { value: new THREE.Color(dl.rim) },
        uAlpha: { value: dl.op },
      },
      vertexShader: `
        varying vec3 vN;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vN = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vN;
        varying vec2 vUv;
        uniform vec3 uBase;
        uniform vec3 uRim;
        uniform float uAlpha;
        void main() {
          float rim = pow(clamp(vN.y * 0.65 + 0.35, 0.0, 1.0), 3.2) * smoothstep(0.55, 0.96, vUv.y);
          vec3 col = mix(uBase, uRim, rim * 0.48);
          gl_FragColor = vec4(col, uAlpha);
        }
      `,
    }), dl.op);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, dl.y, dl.z);
    group.add(mesh);
  });

  // Glowing crescent moon shader
  const moonMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, 3.2),
    tagBaseOpacity(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uAlpha: { value: 1 } },
      vertexShader: `
        varying vec2 vUv;
        void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uAlpha;
        void main() {
          vec2 p = vUv * 2.0 - 1.0;
          float d1 = length(p);
          float d2 = length(p - vec2(0.24, 0.12));
          float moon = smoothstep(0.46, 0.41, d1) * smoothstep(0.36, 0.42, d2);
          float halo = exp(-d1 * 2.6) * 0.58;
          vec3 col = mix(vec3(0.96, 0.80, 0.45), vec3(1.0, 0.97, 0.88), moon);
          gl_FragColor = vec4(col, (moon * 0.98 + halo) * uAlpha);
        }
      `,
    }), 1.0)
  );
  moonMesh.position.set(-2.1, 2.35, -6.5);
  group.add(moonMesh);

  // Distant Bethlehem hillside lights
  const cityRng = mulberry32(4242);
  const cCount = 28;
  const cPos = new Float32Array(cCount * 3);
  const cCol = new Float32Array(cCount * 3);
  const cSiz = new Float32Array(cCount);
  for (let i = 0; i < cCount; i++) {
    cPos[i * 3] = 1.6 + cityRng() * 3.8;
    cPos[i * 3 + 1] = -0.68 + cityRng() * 0.42;
    cPos[i * 3 + 2] = -3.8 + cityRng() * 0.25;
    cCol[i * 3] = 1.0; cCol[i * 3 + 1] = 0.82; cCol[i * 3 + 2] = 0.46;
    cSiz[i] = 0.08 + cityRng() * 0.16;
  }
  const cityLights = makeParticlePoints(cPos, cCol, cSiz, true);
  group.add(cityLights);

  // Caravan group: Python-sculpted Joseph + hanging lantern + Mary on donkey
  const travelers = new THREE.Group();
  const lanternGlow = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffc052,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.92)
  );
  if (artTex.journeyPair) {
    const jp = makeArtPlane(artTex.journeyPair, 4.15, 2.38, 1.0, false);
    jp.position.set(0, 1.05, 0);
    travelers.add(jp);
    // Align lantern flare directly on Joseph's hanging lantern (x≈0.83, y≈1-0.56)
    lanternGlow.position.set(1.37, 0.92, 0.18);
    lanternGlow.scale.set(1.75, 1.75, 1);
  } else {
    const joseph = makeSilhouetteMesh([
      [-0.24, 0], [-0.18, 0.85], [-0.14, 1.32], [-0.08, 1.54],
      [0.06, 1.56], [0.13, 1.38], [0.22, 0.86], [0.26, 0],
    ], 0x09080f, 0.1, 0xf6c970, 0.48);
    joseph.position.set(0.95, 0, 0);
    travelers.add(joseph);
    lanternGlow.position.set(1.28, 1.02, 0.18);
    lanternGlow.scale.set(1.9, 1.9, 1);
    const donkeyMary = makeSilhouetteMesh([
      [-0.86, 0], [-0.74, 0.45], [-0.62, 0.62], [-0.36, 0.66],
      [-0.26, 1.02], [-0.16, 1.34], [-0.02, 1.48], [0.12, 1.36],
      [0.18, 1.02], [0.28, 0.72], [0.54, 0.86], [0.74, 1.08],
      [0.88, 0.98], [0.68, 0.62], [0.56, 0], [0.40, 0],
      [0.36, 0.42], [-0.46, 0.42], [-0.52, 0], [-0.68, 0],
    ], 0x09080f, 0.12, 0xf6c970, 0.48);
    donkeyMary.position.set(-0.35, 0, 0.05);
    travelers.add(donkeyMary);
  }
  travelers.add(lanternGlow);
  group.add(travelers);

  // Blowing warm desert sand sparkles
  const sCount = 320;
  const sRng = mulberry32(888);
  const sPos = new Float32Array(sCount * 3);
  const sCol = new Float32Array(sCount * 3);
  const sSiz = new Float32Array(sCount);
  for (let i = 0; i < sCount; i++) {
    sPos[i * 3] = (sRng() - 0.5) * 14;
    sPos[i * 3 + 1] = -2.2 + sRng() * 4.2;
    sPos[i * 3 + 2] = -2.0 + sRng() * 3.5;
    sCol[i * 3] = 0.98; sCol[i * 3 + 1] = 0.78; sCol[i * 3 + 2] = 0.46;
    sSiz[i] = 0.04 + sRng() * 0.10;
  }
  const dust = makeParticlePoints(sPos, sCol, sSiz, true);
  group.add(dust);

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;
      const p = clamp(localT / 44, 0, 1);
      const tx = lerp(-2.3, 1.9, p);
      const ty = -1.78 + Math.sin(tx * 0.42 + 1.4) * 0.25 + Math.abs(Math.sin(globalT * 2.1)) * 0.04;
      travelers.position.set(tx, ty, -0.45);
      lanternGlow.position.set((artTex.journeyPair ? 1.37 : 1.28) + Math.sin(globalT * 1.9) * 0.05, (artTex.journeyPair ? 0.92 : 1.02) + Math.cos(globalT * 1.9) * 0.03, 0.18);
      lanternGlow.scale.setScalar(1.7 + Math.sin(globalT * 3.8) * 0.16);

      const dAttr = dust.geometry.getAttribute('position');
      for (let i = 0; i < sCount; i++) {
        let x = dAttr.array[i * 3] - 0.012;
        if (x < -7) x = 7;
        dAttr.array[i * 3] = x;
      }
      dAttr.needsUpdate = true;
      dust.material.uniforms.uTime.value = globalT;
      cityLights.material.uniforms.uTime.value = globalT;

      setGroupAlpha(group, alpha);
      cam.position.set(lerp(-0.9, 0.9, p), 0.15, 7.6);
      cam.lookAt(tx * 0.35, -0.25, -1.2);
    },
  };
}

/* =========================================================================
 * CH III — Star of Bethlehem & the Magi (8-pt star, astrolabe, 3 camels)
 * ========================================================================= */
function createMagi(glowTex, starTex, artTex) {
  const group = new THREE.Group();

  // Blazing 8-point Star of Bethlehem
  const starGroup = new THREE.Group();
  starGroup.position.set(1.25, 2.15, -2.5);
  const starCore = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: starTex,
      color: 0xfff5d4,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 1.0)
  );
  starCore.scale.set(4.6, 4.6, 1);
  starGroup.add(starCore);

  const halo = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xf5cc74,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.65)
  );
  halo.scale.set(5.8, 5.8, 1);
  starGroup.add(halo);

  // 3 counter-rotating golden astrolabe torus rings
  const rings = [];
  [1.05, 1.48, 1.92].forEach((radius, idx) => {
    const rMesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.018, 10, 64),
      tagBaseOpacity(new THREE.MeshBasicMaterial({
        color: idx % 2 === 0 ? 0xf6d380 : 0xfff0c4,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }), 0.68 - idx * 0.14)
    );
    // Tiny orbiting jewel on each ring
    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      tagBaseOpacity(new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        blending: THREE.AdditiveBlending,
      }), 0.95)
    );
    bead.position.set(radius, 0, 0);
    rMesh.add(bead);
    starGroup.add(rMesh);
    rings.push(rMesh);
  });
  group.add(starGroup);

  // Streaming stardust arc connecting Star -> ridge
  const arcCount = 520;
  const arcRng = mulberry32(333);
  const aPos = new Float32Array(arcCount * 3);
  const aCol = new Float32Array(arcCount * 3);
  const aSiz = new Float32Array(arcCount);
  const aT = new Float32Array(arcCount);
  for (let i = 0; i < arcCount; i++) {
    aT[i] = arcRng();
    aCol[i * 3] = 1.0; aCol[i * 3 + 1] = 0.87 + arcRng() * 0.1; aCol[i * 3 + 2] = 0.56 + arcRng() * 0.25;
    aSiz[i] = 0.06 + arcRng() * 0.14;
  }
  const arcPts = makeParticlePoints(aPos, aCol, aSiz, true);
  group.add(arcPts);

  // Desert ridge beneath caravan
  const ridge = makeSilhouetteMesh([
    [-12, -4.5], [-12, -1.7], [-6, -1.35], [-1.5, -1.65],
    [3.5, -1.2], [8.5, -1.55], [12, -1.8], [12, -4.5],
  ], 0x090b16, 0.2, 0xf5cc74, 0.42);
  ridge.position.set(0, -0.4, -0.6);
  group.add(ridge);

  // 3 crowned Wise Men on camel silhouettes (Python sculpted plate)
  const caravan = new THREE.Group();
  if (artTex.wiseMen) {
    const wm = makeArtPlane(artTex.wiseMen, 5.55, 1.90, 1.0, false);
    wm.position.set(0, 0.85, 0);
    caravan.add(wm);
  } else {
    const camelShape = [
      [-0.78, 0], [-0.66, 0.55], [-0.52, 0.72], [-0.28, 0.94],
      [-0.12, 1.38], [0.02, 1.48], [0.14, 1.36], [0.22, 0.92],
      [0.44, 0.86], [0.62, 1.18], [0.80, 1.08], [0.68, 0.74],
      [0.54, 0], [0.40, 0], [0.34, 0.48], [-0.36, 0.48],
      [-0.44, 0], [-0.58, 0],
    ];
    for (let i = 0; i < 3; i++) {
      const camel = makeSilhouetteMesh(camelShape, 0x080912, 0.1, 0xf8d27c, 0.62);
      camel.position.set(-i * 1.62, i * 0.06, i * 0.04);
      camel.scale.setScalar(0.92 - i * 0.05);
      caravan.add(camel);
    }
  }
  group.add(caravan);

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;
      const p = clamp(localT / 44, 0, 1);

      rings[0].rotation.set(0.9 + globalT * 0.24, globalT * 0.35, 0.2);
      rings[1].rotation.set(-0.6 - globalT * 0.18, globalT * 0.26, 0.8);
      rings[2].rotation.set(0.35 + globalT * 0.12, -globalT * 0.22, -0.5);
      starCore.scale.setScalar(4.4 + Math.sin(globalT * 2.2) * 0.35);

      // Update stardust ribbon flowing from star down toward caravan
      const arr = arcPts.geometry.getAttribute('position').array;
      for (let i = 0; i < arcCount; i++) {
        const u = (aT[i] + globalT * 0.08) % 1;
        const spread = Math.sin(u * Math.PI) * 0.22;
        arr[i * 3] = lerp(1.25, -2.5 + Math.sin(i * 1.7) * 0.5, u) + Math.sin(u * 6 + globalT) * spread;
        arr[i * 3 + 1] = lerp(2.15, -1.65, Math.pow(u, 0.72)) + Math.cos(u * 5 + i) * spread;
        arr[i * 3 + 2] = lerp(-2.5, -0.5, u);
      }
      arcPts.geometry.getAttribute('position').needsUpdate = true;
      arcPts.material.uniforms.uTime.value = globalT;

      caravan.position.set(lerp(-1.6, 0.85, p), -1.86 + Math.abs(Math.sin(globalT * 1.6)) * 0.03, -0.35);

      setGroupAlpha(group, alpha);
      cam.position.set(Math.sin(globalT * 0.12) * 0.55, 0.3, 8.0);
      cam.lookAt(0.2, 0.25, -1.2);
    },
  };
}

/* =========================================================================
 * CH IV — Humble Stable / Cow House (timber shelter, lantern, falling snow)
 * ========================================================================= */
function createStable(glowTex, artTex) {
  const group = new THREE.Group();

  // Snowy ground plane
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 12),
    tagBaseOpacity(new THREE.MeshBasicMaterial({ color: 0x161b29, transparent: true }), 1.0)
  );
  ground.rotation.x = -Math.PI * 0.48;
  ground.position.set(0, -1.95, -0.5);
  group.add(ground);

  const stable = new THREE.Group();
  stable.position.set(0, -0.25, -0.9);
  const darkWoodMat = tagBaseOpacity(new THREE.MeshStandardMaterial({
    color: 0x26160c,
    roughness: 0.95,
    transparent: true,
  }), 1.0);

  // Warm glowing hearth halo spilling from the stable doorway
  const hearth = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffa83e,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.82)
  );
  hearth.position.set(0, -0.35, -0.8);
  hearth.scale.set(6.2, 4.4, 1);
  stable.add(hearth);

  if (artTex.stableScene) {
    const sp = makeArtPlane(artTex.stableScene, 6.75, 3.58, 1.0, false);
    sp.position.set(0, -0.02, -0.1);
    stable.add(sp);
  } else {
    const woodMat = tagBaseOpacity(new THREE.MeshStandardMaterial({
      color: 0x3b2416,
      roughness: 0.92,
      metalness: 0.05,
      transparent: true,
    }), 1.0);
    const back = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.2, 0.18), darkWoodMat);
    back.position.set(0, -0.1, -1.8);
    stable.add(back);
    [[-2.65, 1.3], [2.65, 1.3], [-2.65, -1.55], [2.65, -1.55]].forEach(([x, z]) => {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.3, 0.24), woodMat);
      post.position.set(x, -0.1, z);
      stable.add(post);
    });
    const roofL = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.22, 3.85), darkWoodMat);
    roofL.position.set(-1.55, 2.02, -0.12);
    roofL.rotation.z = 0.44;
    stable.add(roofL);
    const roofR = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.22, 3.85), darkWoodMat);
    roofR.position.set(1.55, 2.02, -0.12);
    roofR.rotation.z = -0.44;
    stable.add(roofR);
  }

  // Flickering hanging oil lantern flare at roof doorway peak
  const lanternPivot = new THREE.Group();
  lanternPivot.position.set(0, 0.95, 0.18);
  const lGlow = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffd274,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.85)
  );
  lGlow.position.y = -0.92;
  lGlow.scale.set(2.4, 2.4, 1);
  lanternPivot.add(lGlow);
  stable.add(lanternPivot);

  const warmLight = new THREE.PointLight(0xffb44c, 2.8, 12);
  warmLight.position.set(0, 0.35, 0.5);
  stable.add(warmLight);

  group.add(stable);

  // Falling gentle snow (650 flakes)
  const snowCount = 650;
  const rng = mulberry32(4444);
  const sPos = new Float32Array(snowCount * 3);
  const sCol = new Float32Array(snowCount * 3);
  const sSiz = new Float32Array(snowCount);
  const sSpd = new Float32Array(snowCount);
  for (let i = 0; i < snowCount; i++) {
    sPos[i * 3] = (rng() - 0.5) * 14;
    sPos[i * 3 + 1] = (rng() - 0.5) * 9;
    sPos[i * 3 + 2] = -2.5 + rng() * 6.5;
    sCol[i * 3] = 0.94; sCol[i * 3 + 1] = 0.96; sCol[i * 3 + 2] = 1.0;
    sSiz[i] = 0.05 + rng() * 0.14;
    sSpd[i] = 0.25 + rng() * 0.45;
  }
  const snow = makeParticlePoints(sPos, sCol, sSiz, true);
  group.add(snow);

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;
      const p = clamp(localT / 42, 0, 1);

      lanternPivot.rotation.z = Math.sin(globalT * 1.3) * 0.16;
      warmLight.intensity = (2.8 + Math.sin(globalT * 4.5) * 0.35) * alpha;
      hearth.scale.setScalar(5.1 + Math.sin(globalT * 2.4) * 0.25);

      const arr = snow.geometry.getAttribute('position').array;
      for (let i = 0; i < snowCount; i++) {
        let y = arr[i * 3 + 1] - sSpd[i] * 0.014;
        if (y < -4.2) y = 4.6;
        arr[i * 3 + 1] = y;
        arr[i * 3] += Math.sin(globalT * 0.8 + i) * 0.0025;
      }
      snow.geometry.getAttribute('position').needsUpdate = true;
      snow.material.uniforms.uTime.value = globalT;

      setGroupAlpha(group, alpha);
      cam.position.set(Math.sin(globalT * 0.14) * 0.38, 0.08, lerp(8.9, 6.2, smoothstep(0, 1, p)));
      cam.lookAt(0, -0.1, -0.8);
    },
  };
}

/* =========================================================================
 * CH V — Birth (golden-rose lotus halo, glowing manger crib, Mary/Joseph/ox/lamb)
 * ========================================================================= */
function createBirth(glowTex, artTex) {
  const group = new THREE.Group();

  // Radiant 3D crystalline golden-rose lotus halo blooming in perspective
  const lotusGroup = new THREE.Group();
  lotusGroup.position.set(0, 0.15, -1.6);
  const petals = [];
  for (let ring = 0; ring < 2; ring++) {
    const n = ring === 0 ? 12 : 16;
    const rad = ring === 0 ? 1.55 : 2.35;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const pg = new THREE.RingGeometry(0.1, 0.62, 4, 1);
      pg.scale(0.55, 1.85, 1);
      const pm = tagBaseOpacity(new THREE.MeshBasicMaterial({
        color: ring === 0 ? 0xf6cf78 : 0xf4a89c,
        side: THREE.DoubleSide,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }), ring === 0 ? 0.42 : 0.28);
      const mesh = new THREE.Mesh(pg, pm);
      mesh.position.set(Math.cos(a) * rad * 0.62, Math.sin(a) * rad * 0.62, -ring * 0.2);
      mesh.rotation.z = a - Math.PI / 2;
      lotusGroup.add(mesh);
      petals.push({ mesh, baseA: a, ring });
    }
  }
  const lotusCore = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xffd6b0,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.85)
  );
  lotusCore.scale.set(4.8, 4.8, 1);
  lotusGroup.add(lotusCore);
  group.add(lotusGroup);

  // Radiant Nativity centerpiece plate (Mary, Joseph, Babe in manger, ox & lamb)
  const crib = new THREE.Group();
  crib.position.set(0, -1.02, 0.22);
  const childGlow = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: glowTex,
      color: 0xfff3c8,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.92)
  );
  if (artTex.mangerHoly) {
    const mp = makeArtPlane(artTex.mangerHoly, 5.75, 2.96, 1.0, false);
    mp.position.set(0, 0.12, 0);
    crib.add(mp);
    childGlow.position.set(0, -0.45, 0.14);
    childGlow.scale.set(2.35, 1.9, 1);
    crib.add(childGlow);
    group.add(crib);
  } else {
    const cribBox = new THREE.Mesh(
      new THREE.BoxGeometry(1.18, 0.42, 0.62),
      tagBaseOpacity(new THREE.MeshBasicMaterial({ color: 0x3b2314, transparent: true }), 1.0)
    );
    crib.add(cribBox);
    childGlow.position.set(0, 0.34, 0.1);
    childGlow.scale.set(2.4, 2.0, 1);
    crib.add(childGlow);
    group.add(crib);
    const mary = makeSilhouetteMesh([
      [-0.52, 0], [-0.36, 0.68], [-0.14, 1.18], [0.06, 1.24],
      [0.18, 1.02], [0.22, 0.62], [0.42, 0],
    ], 0x0b0916, 0.1, 0xf8c9a8, 0.68);
    mary.position.set(-1.18, -1.48, 0.35);
    group.add(mary);
    const joseph = makeSilhouetteMesh([
      [-0.45, 0], [-0.32, 0.85], [-0.18, 1.38], [0.04, 1.48],
      [0.20, 1.25], [0.28, 0.72], [0.46, 0],
    ], 0x0b0916, 0.1, 0xf5cc74, 0.62);
    joseph.position.set(1.2, -1.48, 0.32);
    group.add(joseph);
    const ox = makeSilhouetteMesh([
      [-0.85, 0], [-0.72, 0.56], [-0.4, 0.72], [0.35, 0.72],
      [0.64, 0.92], [0.85, 0.72], [0.76, 0.48], [0.65, 0],
    ], 0x090812, 0.12, 0xe8b26a, 0.42);
    ox.position.set(-2.55, -1.52, -0.35);
    ox.scale.setScalar(0.88);
    group.add(ox);
    const lamb = makeSilhouetteMesh([
      [-0.44, 0], [-0.38, 0.36], [-0.12, 0.48], [0.28, 0.46],
      [0.42, 0.30], [0.36, 0],
    ], 0x0e0c16, 0.1, 0xffe9c2, 0.55);
    lamb.position.set(2.25, -1.52, 0.4);
    group.add(lamb);
  }

  // Rising golden grace motes around the manger
  const mCount = 320;
  const mRng = mulberry32(5050);
  const mPos = new Float32Array(mCount * 3);
  const mCol = new Float32Array(mCount * 3);
  const mSiz = new Float32Array(mCount);
  const mSpd = new Float32Array(mCount);
  for (let i = 0; i < mCount; i++) {
    mPos[i * 3] = (mRng() - 0.5) * 6.2;
    mPos[i * 3 + 1] = -1.9 + mRng() * 4.8;
    mPos[i * 3 + 2] = -0.8 + mRng() * 2.2;
    mCol[i * 3] = 1.0; mCol[i * 3 + 1] = 0.85 + mRng() * 0.12; mCol[i * 3 + 2] = 0.58 + mRng() * 0.25;
    mSiz[i] = 0.05 + mRng() * 0.12;
    mSpd[i] = 0.14 + mRng() * 0.28;
  }
  const motes = makeParticlePoints(mPos, mCol, mSiz, true);
  group.add(motes);

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;
      const bloom = smoothstep(0, 10, localT);
      lotusGroup.rotation.z = globalT * 0.09;
      petals.forEach(({ mesh, ring }) => {
        mesh.scale.setScalar(0.65 + bloom * (ring === 0 ? 0.55 : 0.65) + Math.sin(globalT * 1.4 + ring) * 0.04);
      });
      childGlow.scale.setScalar(2.15 + Math.sin(globalT * 1.8) * 0.25);

      const mArr = motes.geometry.getAttribute('position').array;
      for (let i = 0; i < mCount; i++) {
        let y = mArr[i * 3 + 1] + mSpd[i] * 0.011;
        if (y > 3.2) y = -1.9;
        mArr[i * 3 + 1] = y;
        mArr[i * 3] += Math.sin(globalT * 0.7 + i) * 0.0018;
      }
      motes.geometry.getAttribute('position').needsUpdate = true;
      motes.material.uniforms.uTime.value = globalT;

      setGroupAlpha(group, alpha);
      cam.position.set(Math.sin(globalT * 0.13) * 0.62, 0.12, lerp(7.8, 6.2, smoothstep(0, 46, localT)));
      cam.lookAt(0, -0.25, -0.2);
    },
  };
}

/* =========================================================================
 * CH VI — Gloria (emerald/gold GLSL aurora ribbons + spiral galaxy + shepherds)
 * ========================================================================= */
function createGloria(artTex) {
  const group = new THREE.Group();

  // 4 sweeping GLSL aurora choir ribbons
  const ribbons = [];
  for (let i = 0; i < 4; i++) {
    const geo = new THREE.PlaneGeometry(14, 2.5, 64, 8);
    const mat = tagBaseOpacity(new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uAlpha: { value: 0.48 },
        uPhase: { value: i * 1.45 },
        uColA: { value: new THREE.Color(i % 2 === 0 ? '#4ef2c2' : '#f6cf78') },
        uColB: { value: new THREE.Color(i % 2 === 0 ? '#f6cf78' : '#fff6de') },
      },
      vertexShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uPhase;
        void main() {
          vUv = uv;
          vec3 p = position;
          p.y += sin(p.x * 0.48 + uTime * 0.8 + uPhase) * 0.65;
          p.z += cos(p.x * 0.36 - uTime * 0.6 + uPhase) * 0.9;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        }
      `,
      fragmentShader: `
        varying vec2 vUv;
        uniform float uTime;
        uniform float uAlpha;
        uniform float uPhase;
        uniform vec3 uColA;
        uniform vec3 uColB;
        void main() {
          float vert = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.15, vUv.y);
          float rays = 0.55 + 0.45 * sin(vUv.x * 28.0 + uTime * 1.5 + uPhase);
          float horiz = smoothstep(0.0, 0.14, vUv.x) * smoothstep(1.0, 0.86, vUv.x);
          vec3 col = mix(uColA, uColB, vUv.y);
          gl_FragColor = vec4(col, vert * horiz * rays * uAlpha);
        }
      `,
    }), 0.46 - i * 0.05);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(0, 1.35 + i * 0.42, -3.5 - i * 0.65);
    mesh.rotation.x = 0.22;
    group.add(mesh);
    ribbons.push(mesh);
  }

  // Rotating golden-emerald particle galaxy (2,600 stars)
  const gCount = 2600;
  const rng = mulberry32(6060);
  const gPos = new Float32Array(gCount * 3);
  const gCol = new Float32Array(gCount * 3);
  const gSiz = new Float32Array(gCount);
  const cGold = new THREE.Color('#f7d278');
  const cEm = new THREE.Color('#52f2c4');
  const cIv = new THREE.Color('#fff8e6');
  for (let i = 0; i < gCount; i++) {
    const arm = i % 3;
    const rad = Math.pow(rng(), 0.72) * 4.4;
    const ang = arm * ((Math.PI * 2) / 3) + rad * 0.92 + (rng() - 0.5) * 0.65;
    gPos[i * 3] = Math.cos(ang) * rad;
    gPos[i * 3 + 1] = Math.sin(ang) * rad * 0.42 + (rng() - 0.5) * 0.24;
    gPos[i * 3 + 2] = Math.sin(ang) * rad * 0.28;
    const c = rng() < 0.45 ? cEm : rng() < 0.85 ? cGold : cIv;
    gCol[i * 3] = c.r; gCol[i * 3 + 1] = c.g; gCol[i * 3 + 2] = c.b;
    gSiz[i] = 0.06 + rng() * 0.16;
  }
  const galaxy = makeParticlePoints(gPos, gCol, gSiz, true);
  galaxy.position.set(0, 1.55, -2.5);
  galaxy.rotation.x = 0.35;
  group.add(galaxy);

  // Hilltop + shepherd silhouettes
  const hill = makeSilhouetteMesh([
    [-10, -4.5], [-10, -1.85], [-4.5, -1.2], [0.5, -0.98],
    [5.2, -1.3], [10, -1.9], [10, -4.5],
  ], 0x070e10, 0.2, 0x5ef2c6, 0.48);
  hill.position.set(0, -0.65, 0.0);
  group.add(hill);

  if (artTex.shepherdsHill) {
    const shPlate = makeArtPlane(artTex.shepherdsHill, 4.95, 2.0, 1.0, false);
    shPlate.position.set(0, -0.78, 0.22);
    group.add(shPlate);
  } else {
    [-0.95, 0.35, 1.45].forEach((x, idx) => {
      const sh = makeSilhouetteMesh([
        [-0.22, 0], [-0.14, 0.85], [-0.10, 1.32], [0.06, 1.36],
        [0.14, 1.15], [0.22, 0],
      ], 0x060b0e, 0.08, 0xf6d27a, 0.52);
      sh.position.set(x, -1.66 + (idx === 1 ? 0.06 : 0), 0.15);
      sh.scale.setScalar(0.92 + idx * 0.06);
      group.add(sh);
    });
  }

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;
      ribbons.forEach((r) => { r.material.uniforms.uTime.value = globalT; });
      galaxy.rotation.z = globalT * 0.16;
      galaxy.material.uniforms.uTime.value = globalT;

      setGroupAlpha(group, alpha);
      cam.position.set(Math.sin(globalT * 0.11) * 0.5, 0.15, 7.9);
      cam.lookAt(0, 0.55, -2.0);
    },
  };
}

/* =========================================================================
 * CH VII — Peace on Earth (blazing star cross beam + settling stardust)
 * ========================================================================= */
function createPeace(glowTex, starTex) {
  const group = new THREE.Group();

  // High serene Star of Bethlehem casting golden cross beam
  const star = new THREE.Sprite(
    tagBaseOpacity(new THREE.SpriteMaterial({
      map: starTex,
      color: 0xfff6d8,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 1.0)
  );
  star.position.set(0, 2.05, -2.0);
  star.scale.set(4.8, 4.8, 1);
  group.add(star);

  const vBeam = new THREE.Mesh(
    new THREE.PlaneGeometry(0.42, 8.8),
    tagBaseOpacity(new THREE.MeshBasicMaterial({
      map: glowTex,
      color: 0xf7d27a,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.56)
  );
  vBeam.position.set(0, -0.35, -2.05);
  group.add(vBeam);

  const hBeam = new THREE.Mesh(
    new THREE.PlaneGeometry(7.2, 0.28),
    tagBaseOpacity(new THREE.MeshBasicMaterial({
      map: glowTex,
      color: 0xffe4a0,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }), 0.42)
  );
  hBeam.position.set(0, 2.05, -2.05);
  group.add(hBeam);

  // Calm settling golden stardust
  const dCount = 900;
  const rng = mulberry32(7777);
  const dPos = new Float32Array(dCount * 3);
  const dCol = new Float32Array(dCount * 3);
  const dSiz = new Float32Array(dCount);
  const dSpd = new Float32Array(dCount);
  for (let i = 0; i < dCount; i++) {
    dPos[i * 3] = (rng() - 0.5) * 12;
    dPos[i * 3 + 1] = (rng() - 0.5) * 8.5;
    dPos[i * 3 + 2] = -3 + rng() * 5.2;
    dCol[i * 3] = 1.0; dCol[i * 3 + 1] = 0.86 + rng() * 0.12; dCol[i * 3 + 2] = 0.55 + rng() * 0.3;
    dSiz[i] = 0.04 + rng() * 0.14;
    dSpd[i] = 0.08 + rng() * 0.18;
  }
  const dust = makeParticlePoints(dPos, dCol, dSiz, true);
  group.add(dust);

  // Quiet Bethlehem horizon ridge
  const ridge = makeSilhouetteMesh([
    [-12, -4.5], [-12, -2.2], [-6, -1.78], [0, -2.02],
    [5.5, -1.72], [12, -2.18], [12, -4.5],
  ], 0x06070f, 0.2, 0xf5cc74, 0.35);
  ridge.position.set(0, -0.5, -1.2);
  group.add(ridge);

  return {
    group,
    update(localT, alpha, globalT, cam) {
      group.visible = alpha > 0.004;
      if (!group.visible) return;
      const arr = dust.geometry.getAttribute('position').array;
      for (let i = 0; i < dCount; i++) {
        let y = arr[i * 3 + 1] - dSpd[i] * 0.012;
        if (y < -4.2) y = 4.4;
        arr[i * 3 + 1] = y;
      }
      dust.geometry.getAttribute('position').needsUpdate = true;
      dust.material.uniforms.uTime.value = globalT;
      star.scale.setScalar(4.6 + Math.sin(globalT * 1.4) * 0.22);

      setGroupAlpha(group, alpha);
      cam.position.set(0, 0.15, lerp(7.4, 8.8, smoothstep(0, 40, localT)));
      cam.lookAt(0, 0.2, -1.8);
    },
  };
}

/* =========================================================================
 * UI / Code Card / Responsive fitFrame / Audio Wiring
 * ========================================================================= */
const el = {
  reelShell: document.getElementById('reelShell'),
  designFrame: document.getElementById('designFrame'),
  stageWrap: document.getElementById('stageWrap'),
  stage: document.getElementById('stage'),
  hudTime: document.getElementById('hudTime'),
  hudPhase: document.getElementById('hudPhase'),
  hudPct: document.getElementById('hudPct'),
  stageCaption: document.getElementById('stageCaption'),
  povLine: document.getElementById('povLine'),
  finaleWrap: document.getElementById('finaleWrap'),
  soundHint: document.getElementById('soundHint'),
  timeline: document.getElementById('timeline'),
  timelineFill: document.getElementById('timelineFill'),
  timelineLabels: Array.from(document.querySelectorAll('#timelineLabels span')),
  codeBody: document.getElementById('codeBody'),
  codeStatus: document.getElementById('codeStatus'),
  btnPlay: document.getElementById('btnPlay'),
  btnReplay: document.getElementById('btnReplay'),
  btnNext: document.getElementById('btnNext'),
  btnAngle: document.getElementById('btnAngle'),
  btnFX: document.getElementById('btnFX'),
  btnAudio: document.getElementById('btnAudio'),
  btnFullscreen: document.getElementById('btnFullscreen'),
  fabAudio: document.getElementById('fabAudio'),
  fabAngle: document.getElementById('fabAngle'),
  fabFX: document.getElementById('fabFX'),
  fabFullscreen: document.getElementById('fabFullscreen'),
  fabMenu: document.getElementById('fabMenu'),
  controlsBar: document.getElementById('controlsBar'),
  bgAudio: document.getElementById('bgAudio'),
};

const isRenderMode = new URLSearchParams(window.location.search).has('render');
if (isRenderMode) document.body.classList.add('render-mode');

function fitFrame() {
  if (isRenderMode) {
    el.designFrame.style.transform = 'none';
    el.reelShell.style.width = '720px';
    el.reelShell.style.height = '1280px';
    if (typeof renderer !== 'undefined' && typeof camera !== 'undefined') {
      renderer.setSize(CANVAS_W, CANVAS_H, false);
      camera.aspect = CANVAS_W / CANVAS_H;
      camera.updateProjectionMatrix();
    }
    return;
  }
  el.reelShell.style.width = '';
  el.reelShell.style.height = '';
  el.designFrame.style.transform = '';
  const isFs = isFullscreenActive();
  const rect = !isFs && el.stageWrap ? el.stageWrap.getBoundingClientRect() : null;
  const sw = Math.max(1, Math.round(isFs ? window.innerWidth : (rect && rect.width) || window.innerWidth));
  const sh = Math.max(1, Math.round(isFs ? window.innerHeight : (rect && rect.height) || window.innerHeight));
  if (typeof renderer !== 'undefined' && typeof camera !== 'undefined') {
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(sw, sh, false);
    camera.aspect = sw / sh;
    camera.updateProjectionMatrix();
  }
}

window.addEventListener('resize', fitFrame);
window.addEventListener('orientationchange', () => setTimeout(fitFrame, 120));
if (typeof ResizeObserver !== 'undefined' && el.stageWrap && !isRenderMode) {
  new ResizeObserver(() => fitFrame()).observe(el.stageWrap);
}
fitFrame();

function renderCodeCard(chIdx, activeLine) {
  const ch = CHAPTERS[chIdx];
  const html = ch.code
    .map((toks, idx) => {
      let line = '';
      for (let i = 0; i < toks.length; i += 2) {
        const cls = toks[i];
        const txt = String(toks[i + 1] ?? '')
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
        line += `<span class="tok-${cls}">${txt}</span>`;
      }
      return `<div class="code-line${idx === activeLine ? ' active' : ''}"><span class="ln">${idx + 1}</span><span>${line}</span></div>`;
    })
    .join('');
  el.codeBody.innerHTML = html;
}

/* =========================================================================
 * Init Three.js WebGL Renderer & Scene
 * ========================================================================= */
const renderer = new THREE.WebGLRenderer({
  canvas: el.stage,
  antialias: true,
  powerPreference: 'high-performance',
  preserveDrawingBuffer: isRenderMode,
});
renderer.setSize(CANVAS_W, CANVAS_H, false);
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.12;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(42, CANVAS_W / CANVAS_H, 0.1, 120);
camera.position.set(0, 0.2, 8.2);

scene.add(new THREE.AmbientLight(0xffe6bd, 0.45));

const glowTex = makeGlowTexture();
const starTex = makeStarSpriteTexture();
const petalTex = makePetalTexture();
const artTex = {
  skyNebula: loadArtTexture(ART.skyNebula),
  angelPlate: loadArtTexture(ART.angelPlate),
  maryKneeling: loadArtTexture(ART.maryKneeling),
  journeyPair: loadArtTexture(ART.journeyPair),
  wiseMen: loadArtTexture(ART.wiseMen),
  stableScene: loadArtTexture(ART.stableScene),
  mangerHoly: loadArtTexture(ART.mangerHoly),
  shepherdsHill: loadArtTexture(ART.shepherdsHill),
};
const sky = createSkyAndStars(scene, artTex);

// Load all 7 Nano Banana cinema plates + parallax depth maps + 13,500-dot Sobel stipple rigs
const cinemaKeys = ['ch1', 'ch2', 'ch3', 'ch4', 'ch5', 'ch6', 'ch7'];
const cinemaGroup = new THREE.Group();
const cinemaSlots = cinemaKeys.map((key, idx) => {
  const entry = CINEMA[key];
  if (!entry || !entry.img) return null;
  const imgTex = loadArtTexture(entry.img, false);
  const depthTex = entry.depth ? loadArtTexture(entry.depth, true) : null;
  const plate = makeCinemaPlate(imgTex, depthTex, 9.6, 10.35, {
    baseOpacity: idx === 3 || idx === 4 ? 0.96 : idx === 6 ? 0.94 : 0.92,
    parallaxStrength: idx === 0 ? 0.052 : idx === 5 ? 0.058 : 0.062,
    candleAmt: idx === 3 || idx === 4 ? 0.085 : idx === 6 ? 0.045 : 0.055,
  });
  plate.position.set(0, 0.15, -3.45);
  plate.renderOrder = -2;
  cinemaGroup.add(plate);

  const stippleRig = buildChapterStippleRig(entry.img, entry.depth, idx, 4.65, 5.0);
  cinemaGroup.add(stippleRig.group);

  const sparks = entry.pts ? makeMorphSparkLayer(entry.pts, 4.45, 4.80, -1.9) : null;
  if (sparks) {
    sparks.renderOrder = 2;
    cinemaGroup.add(sparks);
  }
  return { plate, stippleRig, sparks, chIdx: idx };
});
scene.add(cinemaGroup);

const hasCinema = cinemaSlots.map((s) => !!s);

const chapterBuilders = [
  createAnnunciation(glowTex, artTex, ART),
  createJourney(glowTex, artTex),
  createMagi(glowTex, starTex, artTex),
  createStable(glowTex, artTex),
  createBirth(glowTex, artTex),
  createGloria(artTex),
  createPeace(glowTex, starTex),
];
chapterBuilders.forEach((b, i) => {
  // When a full Nano Banana hero plate backs chapter i, gently lower opaque backdrop clutter
  // so 3D foreground particles, god rays, snow, halos & flower petals float crisply in front.
  if (hasCinema[i]) {
    b.group.traverse((obj) => {
      if (obj.isMesh && obj.material && obj.material.blending === THREE.NormalBlending) {
        if (obj.material.userData && obj.material.userData.baseOpacity !== undefined) {
          obj.material.userData.baseOpacity *= (i === 0 ? 0.0 : i === 1 || i === 2 ? 0.22 : i === 5 || i === 6 ? 0.12 : 0.08);
        }
      }
      if (obj.isLine && obj.material && obj.material.userData && obj.material.userData.baseOpacity !== undefined) {
        obj.material.userData.baseOpacity *= 0.28;
      }
    });
  }
  scene.add(b.group);
});

// 3D Living Flower-Garden overlay (botanical petals + glowing fireflies)
const flowerGarden = createFlowerGardenLayer(petalTex);
flowerGarden.group.renderOrder = 4;
scene.add(flowerGarden.group);

/* =========================================================================
 * Playback & Mastered Cathedral MP3 Score (with Web Audio Fallback)
 * ========================================================================= */
const bgAudio = el.bgAudio;
let useFallbackSynth = false;
let audio = null;
try {
  audio = typeof createSacredAudio === 'function' ? createSacredAudio() : null;
} catch (_) {
  audio = null;
}

const isTouchMobile =
  typeof window !== 'undefined' &&
  (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') ||
    (navigator.maxTouchPoints > 1 && /Macintosh/i.test(navigator.userAgent || '')));

if (bgAudio) {
  bgAudio.loop = true;
  bgAudio.volume = 0.85;
  bgAudio.addEventListener('error', () => {
    useFallbackSynth = true;
    updateAudioButtons();
  });
  bgAudio.addEventListener('ended', () => {
    if (playing && soundEnabled && !useFallbackSynth) {
      try { bgAudio.currentTime = 0; } catch (_) {}
      bgAudio.play().then(() => updateAudioButtons()).catch(() => updateAudioButtons());
    }
  });
  ['play', 'playing', 'pause', 'ended', 'waiting', 'canplay'].forEach((evt) => {
    bgAudio.addEventListener(evt, () => updateAudioButtons());
  });
}

let soundEnabled = true;
let playing = true;
let currentTime = 0;
let lastPerf = performance.now();
let lastCodeKey = '';

function isAudioPlaying() {
  if (!useFallbackSynth && bgAudio) {
    if (audioCtx && audioCtx.state !== 'running') return false;
    return !bgAudio.paused && !bgAudio.muted;
  }
  return !!(audio && audio.isRunning && audio.isRunning());
}

function updateAudioButtons() {
  const on = soundEnabled;
  const audible = on && isAudioPlaying();
  el.btnAudio.textContent = audible ? '♪ Ri A Um' : on ? '♪ Ri Hawng' : '♪ Ri Tâwp';
  el.btnAudio.classList.toggle('active', on);
  el.fabAudio.textContent = audible ? '🔊' : on ? '🔈' : '🔇';
  el.fabAudio.classList.toggle('active', on);
  el.soundHint.classList.toggle('hidden', !on || audible || isRenderMode);
}

function restartAudio() {
  if (!useFallbackSynth && bgAudio) {
    try { bgAudio.currentTime = 0; } catch (_) {}
  } else if (audio && audio.reset) {
    try { audio.reset(); } catch (_) {}
  }
}

function tryUnlockAudio(fromUserGesture = false) {
  if (!soundEnabled || isRenderMode) return;
  if (!useFallbackSynth && bgAudio) {
    bgAudio.muted = false;
    // Never hijack <audio> into a suspended Web Audio context before a gesture or on mobile
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().then(() => updateAudioButtons()).catch(() => updateAudioButtons());
    } else if (fromUserGesture && !isTouchMobile) {
      attachAudioAnalyser();
    }
    if (bgAudio.readyState === 0) {
      try { bgAudio.load(); } catch (_) {}
    }
    if (playing) {
      const p = bgAudio.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          if (fromUserGesture && !isTouchMobile && audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume().catch(() => {});
          }
          updateAudioButtons();
        }).catch(() => updateAudioButtons());
      }
    }
    updateAudioButtons();
    return;
  }
  if (!audio) return;
  try {
    audio.ensure();
    audio.setEnabled(true);
    updateAudioButtons();
  } catch (_) {}
}

function onFirstGestureUnlock() {
  tryUnlockAudio(true);
}

['pointerup', 'touchend', 'click', 'keydown'].forEach((evt) => {
  window.addEventListener(evt, onFirstGestureUnlock, { passive: true });
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && soundEnabled && playing && !isRenderMode) {
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume().catch(() => {});
    if (!useFallbackSynth && bgAudio && bgAudio.paused) {
      bgAudio.play().then(() => updateAudioButtons()).catch(() => updateAudioButtons());
    }
  }
});

// Attempt immediate autoplay (safe: never creates AudioContext before user gesture)
if (!isRenderMode) {
  setTimeout(() => tryUnlockAudio(false), 120);
}

el.soundHint.addEventListener('click', (e) => {
  e.stopPropagation();
  soundEnabled = true;
  if (!playing) {
    playing = true;
    el.btnPlay.textContent = 'Châwl';
    el.btnPlay.classList.add('active');
    lastPerf = performance.now();
  }
  tryUnlockAudio(true);
});

function toggleSound(e) {
  if (e && e.stopPropagation) e.stopPropagation();
  // On mobile, if sound is enabled but blocked by autoplay policy, tapping audio unlocks & plays instead of muting!
  if (soundEnabled && playing && !isAudioPlaying()) {
    tryUnlockAudio(true);
    return;
  }
  soundEnabled = !soundEnabled;
  if (!useFallbackSynth && bgAudio) {
    bgAudio.muted = !soundEnabled;
    if (soundEnabled && playing) tryUnlockAudio(true);
    else if (!soundEnabled) bgAudio.pause();
  } else if (audio) {
    try {
      if (soundEnabled) audio.ensure();
      audio.setEnabled(soundEnabled);
    } catch (_) {}
  }
  updateAudioButtons();
}

el.btnAudio.addEventListener('click', toggleSound);
el.fabAudio.addEventListener('click', toggleSound);
el.fabMenu.addEventListener('click', () => el.controlsBar.classList.toggle('open'));

function isFullscreenActive() {
  return !!(document.fullscreenElement || document.webkitFullscreenElement || document.msFullscreenElement);
}

function updateFullscreenButtons() {
  const fs = isFullscreenActive();
  document.body.classList.toggle('is-fullscreen', fs);
  if (el.btnFullscreen) {
    el.btnFullscreen.textContent = fs ? '✕ Suok' : '⛶ Phar Kim';
    el.btnFullscreen.classList.toggle('active', fs);
  }
  if (el.fabFullscreen) {
    el.fabFullscreen.textContent = fs ? '✕' : '⛶';
    el.fabFullscreen.classList.toggle('active', fs);
    el.fabFullscreen.setAttribute('aria-label', fs ? 'Phar kim suok' : 'Phar kim lût');
  }
  fitFrame();
}

function toggleFullscreen() {
  try {
    if (isFullscreenActive()) {
      const exit = document.exitFullscreen || document.webkitExitFullscreen || document.msExitFullscreen;
      if (exit) exit.call(document);
    } else {
      const root = document.documentElement;
      const req = root.requestFullscreen || root.webkitRequestFullscreen || root.msRequestFullscreen;
      if (req) req.call(root);
    }
  } catch (_) {}
}

if (el.btnFullscreen) el.btnFullscreen.addEventListener('click', toggleFullscreen);
if (el.fabFullscreen) el.fabFullscreen.addEventListener('click', toggleFullscreen);
['fullscreenchange', 'webkitfullscreenchange', 'MSFullscreenChange'].forEach((evt) => {
  document.addEventListener(evt, updateFullscreenButtons);
});

/* =========================================================================
 * Interactive Camera Angle Presets, Orbit Drag, Wheel Zoom & Pointer Glow
 * ========================================================================= */
let audioCtx = null;
let audioAnalyser = null;
let audioFreqBuf = null;
let audioReactiveLevel = 0;

function attachAudioAnalyser() {
  if (audioAnalyser || !bgAudio || isRenderMode || isTouchMobile) return;
  try {
    const isFile = typeof location !== 'undefined' && location.protocol === 'file:';
    if (isFile) return; // Avoid MediaElementSource silence on file:// origin
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = audioCtx || new AC();
    audioCtx = ctx;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      return; // Only connect MediaElementSource once AudioContext is actually running
    }
    const src = ctx.createMediaElementSource(bgAudio);
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 128;
    analyser.smoothingTimeConstant = 0.82;
    src.connect(analyser);
    analyser.connect(ctx.destination);
    audioAnalyser = analyser;
    audioFreqBuf = new Uint8Array(analyser.frequencyBinCount);
  } catch (_) {
    audioAnalyser = null;
  }
}

function sampleAudioLevel(wt) {
  if (audioAnalyser && audioFreqBuf && !bgAudio.paused && !bgAudio.muted) {
    try {
      audioAnalyser.getByteFrequencyData(audioFreqBuf);
      let s = 0;
      const n = Math.min(20, audioFreqBuf.length);
      for (let i = 0; i < n; i++) s += audioFreqBuf[i];
      const target = clamp(s / (n * 210), 0, 1);
      audioReactiveLevel += (target - audioReactiveLevel) * 0.22;
      return audioReactiveLevel;
    } catch (_) {}
  }
  // Gentle harmonic breath when muted/file:// fallback
  return 0.14 + 0.10 * Math.sin(wt * 1.45) + 0.06 * Math.sin(wt * 2.9);
}

let fxModeIdx = 0;
let pointerActive = 0;
let anglePresetIdx = 0;
let userYaw = 0;
let userPitch = 0;
let userZoom = 0;
let targetYaw = 0;
let targetPitch = 0;
let targetZoom = 0;
let isDragging = false;
let dragLastX = 0;
let dragLastY = 0;
let lastInteractMs = 0;
let pointerUvX = 0.5;
let pointerUvY = 0.5;
let pointerSmoothX = 0.5;
let pointerSmoothY = 0.5;

function updateAngleButtons() {
  const preset = ANGLE_PRESETS[anglePresetIdx];
  if (el.btnAngle) {
    el.btnAngle.textContent = preset.label;
    el.btnAngle.classList.toggle('active', anglePresetIdx !== 0);
  }
  if (el.fabAngle) {
    el.fabAngle.classList.toggle('active', anglePresetIdx !== 0);
    el.fabAngle.setAttribute('aria-label', `Enna: ${preset.short}`);
  }
}

function cycleCameraAngle() {
  anglePresetIdx = (anglePresetIdx + 1) % ANGLE_PRESETS.length;
  updateAngleButtons();
  tryUnlockAudio();
}

if (el.btnAngle) el.btnAngle.addEventListener('click', cycleCameraAngle);
if (el.fabAngle) el.fabAngle.addEventListener('click', cycleCameraAngle);
updateAngleButtons();

function updateFXButtons() {
  const mode = FX_MODES[fxModeIdx];
  if (el.btnFX) {
    el.btnFX.textContent = mode.label;
    el.btnFX.classList.toggle('active', fxModeIdx !== 0);
  }
  if (el.fabFX) {
    el.fabFX.classList.toggle('active', fxModeIdx !== 0);
    el.fabFX.setAttribute('aria-label', `Hmel: ${mode.short}`);
  }
}

function cycleFXMode() {
  fxModeIdx = (fxModeIdx + 1) % FX_MODES.length;
  updateFXButtons();
  tryUnlockAudio();
}

if (el.btnFX) el.btnFX.addEventListener('click', cycleFXMode);
if (el.fabFX) el.fabFX.addEventListener('click', cycleFXMode);
updateFXButtons();

function resetUserCamera() {
  targetYaw = 0;
  targetPitch = 0;
  targetZoom = 0;
}

if (el.stage) {
  el.stage.addEventListener('pointerdown', (e) => {
    isDragging = true;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    lastInteractMs = performance.now();
    el.stage.classList.add('dragging');
    try { el.stage.setPointerCapture(e.pointerId); } catch (_) {}
  });

  el.stage.addEventListener('pointermove', (e) => {
    const rect = el.stage.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      pointerUvX = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      pointerUvY = clamp(1.0 - (e.clientY - rect.top) / rect.height, 0, 1);
      pointerActive = 1.0;
    }
    if (!isDragging) return;
    const dx = e.clientX - dragLastX;
    const dy = e.clientY - dragLastY;
    dragLastX = e.clientX;
    dragLastY = e.clientY;
    lastInteractMs = performance.now();
    targetYaw = clamp(targetYaw + dx * 0.0052, -0.52, 0.52);
    targetPitch = clamp(targetPitch + dy * 0.0038, -0.34, 0.34);
  });

  const endDrag = (e) => {
    if (!isDragging) return;
    isDragging = false;
    lastInteractMs = performance.now();
    el.stage.classList.remove('dragging');
    try { if (e && e.pointerId !== undefined) el.stage.releasePointerCapture(e.pointerId); } catch (_) {}
  };
  el.stage.addEventListener('pointerup', endDrag);
  el.stage.addEventListener('pointercancel', endDrag);
  el.stage.addEventListener('pointerleave', () => {
    if (!isDragging) {
      pointerUvX = 0.5;
      pointerUvY = 0.5;
    }
  });

  el.stage.addEventListener('wheel', (e) => {
    e.preventDefault();
    lastInteractMs = performance.now();
    targetZoom = clamp(targetZoom + Math.sign(e.deltaY) * 0.22, -1.6, 1.8);
  }, { passive: false });

  el.stage.addEventListener('dblclick', () => {
    resetUserCamera();
  });

  // Two-finger pinch-to-zoom for mobile & tablets
  let lastPinchDist = 0;
  el.stage.addEventListener('touchstart', (e) => {
    if (e.touches && e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastPinchDist = Math.hypot(dx, dy);
    }
  }, { passive: true });
  el.stage.addEventListener('touchmove', (e) => {
    if (e.touches && e.touches.length === 2 && lastPinchDist > 0) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const d = Math.hypot(dx, dy);
      const delta = lastPinchDist - d;
      lastPinchDist = d;
      lastInteractMs = performance.now();
      targetZoom = clamp(targetZoom + delta * 0.012, -1.6, 1.8);
    }
  }, { passive: true });
  el.stage.addEventListener('touchend', (e) => {
    if (!e.touches || e.touches.length < 2) lastPinchDist = 0;
  }, { passive: true });
}

window.addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'f' || e.key === 'F') {
    toggleFullscreen();
  } else if (e.key === 'c' || e.key === 'C') {
    cycleCameraAngle();
  } else if (e.key === 'x' || e.key === 'X') {
    cycleFXMode();
  }
});

el.btnPlay.addEventListener('click', () => {
  playing = !playing;
  el.btnPlay.textContent = playing ? 'Châwl' : 'Fepui';
  el.btnPlay.classList.toggle('active', playing);
  lastPerf = performance.now();
  if (!useFallbackSynth && bgAudio) {
    if (playing && soundEnabled) {
      tryUnlockAudio(true);
    } else {
      bgAudio.pause();
    }
  } else {
    tryUnlockAudio(true);
  }
  updateAudioButtons();
});

el.btnReplay.addEventListener('click', () => {
  currentTime = 0;
  playing = true;
  el.btnPlay.textContent = 'Châwl';
  el.btnPlay.classList.add('active');
  lastPerf = performance.now();
  restartAudio();
  tryUnlockAudio(true);
  renderAt(0);
});

el.btnNext.addEventListener('click', () => {
  const idx = activeChapterIndex(currentTime);
  const next = (idx + 1) % CHAPTERS.length;
  currentTime = CHAPTERS[next].start;
  // Keep background music looping continuously on chapter skip
  if (next === 0) restartAudio();
  tryUnlockAudio(true);
  renderAt(currentTime);
});

el.timelineLabels.forEach((span) => {
  span.addEventListener('click', (e) => {
    e.stopPropagation();
    const t = Number(span.dataset.t || 0);
    currentTime = clamp(t, 0, DURATION - 0.1);
    // Keep background music looping continuously on timeline jump
    tryUnlockAudio(true);
    renderAt(currentTime);
  });
});

el.timeline.addEventListener('click', (e) => {
  const rect = el.timeline.getBoundingClientRect();
  const frac = clamp((e.clientX - rect.left) / Math.max(1, rect.width), 0, 1);
  currentTime = frac * DURATION;
  // Keep background music looping continuously on timeline scrub
  tryUnlockAudio(true);
  renderAt(currentTime);
});

/* =========================================================================
 * Main Render Step & Smooth Cross-Chapter Camera Blending
 * ========================================================================= */
const _tmpCam = new THREE.PerspectiveCamera();
const _blendPos = new THREE.Vector3();
const _blendLook = new THREE.Vector3();
const _tmpDir = new THREE.Vector3();

function renderAt(t) {
  const wt = ((t % DURATION) + DURATION) % DURATION;
  const chIdx = activeChapterIndex(wt);
  const ch = CHAPTERS[chIdx];
  const localT = wt - ch.start;
  const chDur = Math.max(1, ch.end - ch.start);
  const pct = Math.round((wt / DURATION) * 100);

  sky.update(wt);

  // Smoothly blend camera position & look direction across crossfades
  _blendPos.set(0, 0, 0);
  _blendLook.set(0, 0, 0);
  let wSum = 0;
  chapterBuilders.forEach((b, i) => {
    const w = chapterWeight(wt, CHAPTERS[i]);
    _tmpCam.position.set(0, 0.2, 8.2);
    _tmpCam.rotation.set(0, 0, 0);
    b.update(wt - CHAPTERS[i].start, w, wt, _tmpCam);
    if (w > 0.004) {
      _blendPos.addScaledVector(_tmpCam.position, w);
      _tmpCam.getWorldDirection(_tmpDir);
      _blendLook.addScaledVector(_tmpDir, w);
      wSum += w;
    }
  });

  // Damped interactive orbit, spring-back after ~4s idle, and camera angle presets
  const nowMs = performance.now();
  if (!isRenderMode && !isDragging && nowMs - lastInteractMs > 4000) {
    targetYaw *= 0.985;
    targetPitch *= 0.985;
  }
  const damp = isRenderMode ? 1.0 : 0.085;
  userYaw += (targetYaw - userYaw) * damp;
  userPitch += (targetPitch - userPitch) * damp;
  userZoom += (targetZoom - userZoom) * damp;
  pointerSmoothX += (pointerUvX - pointerSmoothX) * 0.09;
  pointerSmoothY += (pointerUvY - pointerSmoothY) * 0.09;

  const preset = ANGLE_PRESETS[anglePresetIdx] || ANGLE_PRESETS[0];
  const presetYaw = preset.orbitAmp * Math.sin(wt * 0.28);
  const presetPitch = preset.pitchAmp * Math.sin(wt * 0.18);
  const totalYaw = userYaw + presetYaw;
  const totalPitch = userPitch + presetPitch;

  if (wSum > 0) {
    camera.position.copy(_blendPos).multiplyScalar(1 / wSum);
    _blendLook.multiplyScalar(1 / wSum).normalize();
    const lookX = camera.position.x + _blendLook.x * 8.0;
    const lookY = camera.position.y + _blendLook.y * 8.0 + preset.lookYOff;
    const lookZ = camera.position.z + _blendLook.z * 8.0;
    camera.position.x += Math.sin(totalYaw) * 1.95;
    camera.position.y += preset.yOff + Math.sin(totalPitch) * 1.25;
    camera.position.z = clamp(camera.position.z + preset.zOff + userZoom, 4.4, 11.4);
    camera.lookAt(lookX, lookY, lookZ);
  }

  // Update GLSL depth-parallax plates (ZERO static image at chapter start!)
  // + 13,500-dot stipple-portrait-web vortex/edge-first/constellation rigs
  const fxMode = FX_MODES[fxModeIdx].id;
  const audioLevel = sampleAudioLevel(wt);
  pointerActive = Math.max(0, pointerActive - (isDragging ? 0 : 0.025));

  // Widescreen cover-scaling compensation for ALL aspect ratios (tablet, desktop, ultrawide, fullscreen!)
  const stageAspect = camera.aspect || (CANVAS_W / CANVAS_H);
  const plateBaseAspect = 9.6 / 10.35;
  const coverScale = stageAspect > plateBaseAspect ? (stageAspect / plateBaseAspect) : 1.0;

  const parX = clamp((totalYaw * 1.45) + (pointerSmoothX - 0.5) * 0.45, -1.0, 1.0);
  const parY = clamp((totalPitch * 1.35) + (pointerSmoothY - 0.5) * 0.40, -1.0, 1.0);

  let revealStage = 'DAR';
  cinemaSlots.forEach((slot) => {
    if (!slot) return;
    const chObj = CHAPTERS[slot.chIdx];
    const w = chapterWeight(wt, chObj);
    const vis = w > 0.004;
    slot.plate.visible = vis;
    if (slot.sparks) slot.sparks.visible = vis;
    if (!vis) {
      slot.stippleRig.group.visible = false;
      return;
    }

    const localT = wt - chObj.start;
    const chDurL = Math.max(1, chObj.end - chObj.start);
    const chL = localT / chDurL;

    if (slot.chIdx === chIdx) {
      if (localT < 2.5) revealStage = 'DAR ▸ indar';
      else if (localT < 6.2) revealStage = 'INHER ▸ vir';
      else if (localT < 10.5) revealStage = 'SÎR ▸ rem';
      else revealStage = fxMode === 'hybrid' ? 'LIM ▸ hring' : `${FX_MODES[fxModeIdx].short.toUpperCase()} ▸ hring`;
    }

    // Stipple-first reveal: painting stays 0.0 until ~7.8s, then crystallizes from pixels!
    const crystallize = smoothstep(7.8, 13.4, localT);
    const pixelate = (1.0 - smoothstep(7.8, 12.6, localT)) * 0.85;
    const ripple = clamp((localT - 7.8) / 4.2, 0, 1);

    let plateTargetAlpha = 0.0;
    let dotGain = 1.0;
    let edgeMix = 0.0;
    let qalamMix = 0.0;
    let stippleMix = 0.0;

    if (fxMode === 'hybrid') {
      plateTargetAlpha = crystallize * (slot.plate.material.userData.baseOpacity ?? 0.94);
      dotGain = lerp(1.05, 0.34, crystallize);
    } else if (fxMode === 'stipple') {
      plateTargetAlpha = 0.0;
      dotGain = 1.25;
      stippleMix = 1.0;
    } else if (fxMode === 'qalam') {
      plateTargetAlpha = crystallize * 0.42;
      dotGain = 1.2;
      qalamMix = 1.0;
    } else if (fxMode === 'edges') {
      plateTargetAlpha = crystallize * 0.62;
      dotGain = 1.15;
      edgeMix = 1.0;
    }

    const u = slot.plate.material.uniforms;
    slot.plate.visible = vis && plateTargetAlpha > 0.004;
    u.uAlpha.value = w * plateTargetAlpha;
    u.uParallax.value.set(parX, parY);
    u.uShift.value = (1.0 - w) * 1.45 + (1.0 - crystallize) * 0.95;
    u.uTime.value = wt;
    u.uPointer.value.set(pointerSmoothX, pointerSmoothY);
    u.uZoom.value = (1.08 + chL * 0.065 + (anglePresetIdx === 1 ? 0.10 : 0.0));
    u.uPixelate.value = fxMode === 'hybrid' ? pixelate : pixelate * 0.5;
    u.uRipple.value = ripple;
    u.uEdgeMix.value = edgeMix;
    u.uQalam.value = qalamMix;
    u.uAudio.value = audioLevel;

    slot.plate.scale.setScalar(coverScale);
    slot.plate.position.x = -Math.sin(totalYaw) * 0.35;
    slot.plate.position.y = 0.15 - Math.sin(totalPitch) * 0.22;

    slot.stippleRig.group.scale.setScalar(coverScale);
    slot.stippleRig.group.position.x = -Math.sin(totalYaw) * 0.18;
    slot.stippleRig.group.position.y = 0.08 - Math.sin(totalPitch) * 0.12;
    slot.stippleRig.update(localT, w, wt, {
      dotGain,
      pointerX: pointerSmoothX,
      pointerY: pointerSmoothY,
      pointerActive,
      audioLevel,
      qalamMix,
      edgesMix: edgeMix,
      stippleMix,
      parX,
      parY,
      scatter: (1.0 - w) * 0.85,
    });

    if (slot.sparks) {
      updateMorphSparks(slot.sparks, w, wt);
      slot.sparks.material.uniforms.uAlpha.value = w * (slot.sparks.material.userData.baseOpacity ?? 0.5) * (fxMode === 'hybrid' ? 0.72 : 1.0);
    }
  });

  // Update 3D floating botanical petals & glowing garden fireflies
  flowerGarden.update(wt, wt);

  renderer.render(scene, camera);

  // Update HUD
  el.hudTime.textContent = formatClock(wt);
  el.hudPhase.textContent = ch.label;
  el.hudPct.innerHTML = `chanchin <strong>${pct}%</strong>`;
  el.timelineFill.style.width = `${(wt / DURATION) * 100}%`;
  el.timelineLabels.forEach((s, i) => s.classList.toggle('active', i === chIdx));

  // Caption fades cleanly in & out near chapter transitions
  const capFade = smoothstep(0.0, 2.2, localT) * (1 - smoothstep(chDur - 2.4, chDur, localT));
  el.stageCaption.textContent = ch.caption;
  el.stageCaption.style.opacity = chIdx === 6 && localT > 16 ? '0' : String(capFade.toFixed(3));
  el.stageCaption.style.transform = `translateY(${((1 - capFade) * 6).toFixed(1)}px)`;
  el.povLine.textContent = ch.pov;

  // Peace on Earth finale reveal
  const finAlpha = chIdx === 6 ? smoothstep(10.0, 18.0, localT) : 0;
  el.finaleWrap.style.opacity = finAlpha.toFixed(3);

  // Live highlighted code card
  const activeLine = Math.min(ch.code.length - 1, Math.floor((localT / chDur) * ch.code.length));
  const codeKey = `${chIdx}:${activeLine}`;
  if (codeKey !== lastCodeKey) {
    lastCodeKey = codeKey;
    renderCodeCard(chIdx, activeLine);
  }
  el.codeStatus.textContent = `${revealStage} · hmel:${FX_MODES[fxModeIdx].short.toLowerCase()} · bung ${ch.roman} · ${pct}%`;

  // Background MP3 loops independently via bgAudio.loop = true so skipping chapters
  // or timeline length mismatch (201.7s vs 300s) never stalls or silences audio.
  if (playing && soundEnabled && !isRenderMode && useFallbackSynth && audio) {
    try {
      audio.step(wt);
    } catch (_) {}
  }
}

window.__setFrameTime = (t) => {
  playing = false;
  userYaw = 0;
  userPitch = 0;
  userZoom = 0;
  targetYaw = 0;
  targetPitch = 0;
  targetZoom = 0;
  currentTime = clamp(Number(t) || 0, 0, DURATION);
  renderAt(currentTime);
};

function tick(now) {
  const dt = Math.min(0.1, (now - lastPerf) / 1000);
  lastPerf = now;
  if (playing && !isRenderMode) {
    const nextT = currentTime + dt;
    if (nextT >= DURATION) {
      currentTime = nextT % DURATION;
      restartAudio();
      if (soundEnabled) tryUnlockAudio(false);
    } else {
      currentTime = nextT;
    }
  }
  renderAt(currentTime);
  requestAnimationFrame(tick);
}

updateAudioButtons();
renderAt(0);
requestAnimationFrame(tick);
