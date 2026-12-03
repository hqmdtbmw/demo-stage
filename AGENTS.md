# AGENTS.md — LvnRotate v3.0 Flagship Product Demo & 3D Motion Studio

Authoritative architecture, unified Light/Dark/System glass design system, Binary Media Vault, Deterministic Media Clock, Native Capture Engine, Pro Demo Layers, Auto-SFX Foley Engine, Cinema 3D, Brand Kits, Script Director, and Multi-Target Export reference for **LvnRotate**.

## 1. Unified Architecture
- **Stack**: React 19 + Vite 6 + Three.js (`^0.170.0`) + `mp4-muxer` + `fflate`, zero external CDNs, 100% self-hosted fonts & procedural studio assets.
- **System / Light / Dark Glass Studio**: Native OS `prefers-color-scheme` support (`System`, `Light`, `Dark`) + 1-click Sun/Moon header toggle + Reduce Transparency option.
- **Core Modules (`src/studio/`)**:
  - `storageEngine.js` + Vite `/api/media` — IndexedDB + local disk Binary Media Vault (`vault://...`).
  - `mediaClock.js` — Frame-accurate deterministic `<video>` seeking, trim, speed, and freeze-frame sync.
  - `easing.js` + `CurveGraphEditor.jsx` — 20 precision curves, damped harmonic Spring solver, and draggable Cubic-Bezier graph.
  - `captureEngine.js` + `CaptureOverlayBar.jsx` — Native Screen/Window/Tab + Independent Webcam PiP + Mic Voiceover capture with `Mark Zoom` beats.
  - `screenZoomEngine.js` — Smooth spring 2D zoom/pan inside device screen textures.
  - `demoLayersRenderer.js` — Crystal Magnifier Loupe, Feature Spotlight, Privacy PII Redaction, Keystroke HUD, Curved Callout Arrows, Kinetic Word-Synced Captions, Chapter Progress HUD, and Presenter Webcam PiP.
  - `soundEngine.js` — Synthesized Studio Foley SFX (`Auto-SFX`), Procedural Music Beds with auto-ducking, Waveform peaks, and OfflineAudioContext master mixer.
  - `threeEngine.js` — Sculpted 3D devices, physical glossy floor reflections (`sceneStyle: 'reflection'`), Screen-Space Smart Zoom, and custom `.glb/.gltf` 3D prop loading.
  - `brandKitStore.js` — Reusable Brand Kits + custom `.woff2/.ttf` font loader (`FontFace` API).
  - `directorEngine.js` + `StoryboardDirectorModal.jsx` — Script-to-Storyboard Director generating complete multi-slide launch films.
  - `exportEngine.js` — Deterministic Offline WebCodecs MP4 (H.264/AAC), Pure-JS Quantized GIF89a, Transparent PNG Sequence ZIP, Multi-Aspect Social Batch Auto-Reframe ZIP (`16:9`, `9:16`, `1:1`, `4:3`), and Standalone Interactive 3D HTML Hero Widget.

## 2. Local Commands
- `npm run dev` — Starts LvnRotate v3.0 Studio on `http://127.0.0.1:5199/` with local JSON & binary media persistence.
- `npm test` — Runs automated unit tests for physics, media clock, smart zoom, Auto-SFX, Director, Brand Kits, and Auto-Reframe.
- `npm run build` — Produces static production bundle in `dist/`.
