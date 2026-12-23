# Lal Piengna (`nativity-threejs-web`)

5-minute interactive 3D Nativity web experience in **Hmar** — from the Annunciation in Nazareth to Peace on Earth in Bethlehem — built with **Three.js**, **GLSL shaders**, **Python (NumPy/SciPy/PyCairo)**, and **Nano Banana** painterly plates.

Runs directly from `index.html` (`file://`, zero local server required) **and** deploys cleanly to **Vercel**.

## Chapters (7 × 5:00)
1. **Bung I (`puongna`)** — Mari, ṭi naw rawh; Lal ding naupa nei i tih.
2. **Bung II (`inzinna`)** — Thlapa hlui hnuoia lampui inngaitlâwm.
3. **Bung III (`mi varhai`)** — Saktiengah a ârasi chu kan hmu a nih.
4. **Bung IV (`bâwng-in`)** — Khuolbûkah hmun a um nawh — bâwng-in le bupâwl chau a nih. *(Flower-garden stable)*
5. **Bung V (`piengna`)** — Ei ta dingin naupa a hung pieng ta a. *(Birth inside the garden stable)*
6. **Bung VI (`ropuina`)** — Chungnungtakah Pathien ropui raw se.
7. **Bung VII (`inremna`)** — Hnuoiah inremna, mi tin kuoma ditsakna um raw se.

## Highlights
- **Stipple-First Chapter Reveals (`stipple-portrait-web` style):** Each chapter emerges from 13,500 GPU dots (`DAR ▸ indar` → `INHER ▸ vir` → `SÎR ▸ rem` + golden constellation links → GLSL mosaic/ripple crystallization).
- **4 Live Visual FX Modes (`X`):** `Chawkpawl` (Hybrid) · `Chiterek` (Stipple) · `Lekhatui` (Ink) · `Sîr-rîn` (Sobel Edges).
- **4 Camera Angle Presets (`C`) + Interactive Orbit:** Drag to orbit, scroll to zoom, double-click to reset (`Lien` / `Hnai` / `Hnuoi` / `Vêl`).
- **Full-Landscape Fullscreen (`F`):** Hides the code card and expands the 3D stage to full `100vw × 100dvh` with minimal floating controls.
- **Background Score:** `assets/nativity-score.mp3` — *Carol of the Bells (Christmas Piano Cover)* (`201.7s` looped, intro silence trimmed at `4.94s`, `-17.8 dB` mean / `-1.3 dB` peak, with Web Audio fallback).
- **Zero-CORS Classic Bundle:** Separate `index.html`, `styles.css`, `assets/art-data.js`, `assets/cinema-data.js`, and minified IIFE `app.bundle.js` (no `type="module"`, `importmap`, or `fetch()`).
