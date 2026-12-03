/**
 * DemoPage v2 Unified Presets & Styles Catalog
 * Seamlessly unifies Instant Mockup, Glass/Browser Frames, VFX, Magic Typography, Layouts & 3D Motion Studio.
 * Zero external URLs — 100% local procedural rendering.
 */

export const SCREENSHOT_STYLES = [
  { id: 'default', label: 'Default', frameBg: 'transparent', border: 'none', pad: 0, rim: 0 },
  { id: 'glass-light', label: 'Glass Light', frameBg: 'rgba(255,255,255,0.28)', border: 'rgba(255,255,255,0.52)', pad: 0.24, rim: 0.35 },
  { id: 'glass-dark', label: 'Glass Dark', frameBg: 'rgba(12,12,16,0.48)', border: 'rgba(255,255,255,0.22)', pad: 0.24, rim: 0.25 },
  { id: 'liquid-glass', label: 'Liquid Glass', frameBg: 'rgba(255,255,255,0.18)', border: 'rgba(255,255,255,0.68)', pad: 0.3, rim: 0.55, liquid: true },
  { id: 'inset-light', label: 'Inset Light', frameBg: '#f4f4f6', border: '#ffffff', pad: 0.28, rim: 0.1 },
  { id: 'inset-dark', label: 'Inset Dark', frameBg: '#141417', border: '#2c2c34', pad: 0.28, rim: 0.1 },
  { id: 'metal-liquid', label: 'Metal Liquid', frameBg: '#b8bec8', border: '#f8fafc', pad: 0.22, rim: 0.85, metallic: true },
  { id: 'bezel', label: 'Bezel', frameBg: '#09090b', border: '#383842', pad: 0.2, rim: 0.25 },
  { id: 'outline-glass', label: 'Outline Glass', frameBg: 'rgba(255,255,255,0.06)', border: 'rgba(255,255,255,0.45)', pad: 0.14, rim: 0.35 },
  { id: 'border', label: 'Border', frameBg: '#ffffff', border: '#e4e4e7', pad: 0.12, rim: 0.05 },
];

export const BROWSER_STYLES = [
  { id: 'safari-light', label: 'Safari Light', chrome: 'safari', dark: false },
  { id: 'chrome-light', label: 'Chrome Light', chrome: 'chrome', dark: false },
  { id: 'arc-light', label: 'Arc Light', chrome: 'arc', dark: false },
  { id: 'safari-dark', label: 'Safari Dark', chrome: 'safari', dark: true },
  { id: 'chrome-dark', label: 'Chrome Dark', chrome: 'chrome', dark: true },
  { id: 'arc-dark', label: 'Arc Dark', chrome: 'arc', dark: true },
];

export const VFX_PRESETS = [
  { id: 'none', label: 'None' },
  { id: 'y2k-flash', label: 'Y2K Flash' },
  { id: 'chromatic-impact', label: 'Chromatic RGB' },
  { id: 'velocity-smear', label: 'Velocity Smear' },
  { id: 'film-halation', label: 'Film Halation' },
  { id: 'anamorphic-flare', label: 'Anamorphic Flare' },
  { id: 'tv', label: 'TV' },
  { id: 'vhs', label: 'VHS' },
  { id: 'vhs-glitch', label: 'VHS Glitch' },
  { id: 'noise', label: 'Noise' },
  { id: 'light-leak', label: 'Light Leak' },
  { id: 'tech-glitch', label: 'Tech Glitch' },
  { id: 'particles', label: 'Particles' },
  { id: 'glitter', label: 'Glitter' },
];

export const MAGIC_TEXT_FILLS = [
  { id: 'solid', label: 'Solid', stops: null },
  { id: 'siri', label: 'Siri', stops: ['#38bdf8', '#a855f7', '#ec4899', '#fb923c'] },
  { id: 'aurora', label: 'Aurora', stops: ['#34d399', '#22d3ee', '#818cf8', '#c084fc'] },
  { id: 'neon', label: 'Neon', stops: ['#fde047', '#4ade80', '#22d3ee'] },
  { id: 'ember', label: 'Ember', stops: ['#fef08a', '#fb923c', '#ef4444', '#db2777'] },
  { id: 'liquid-chrome', label: 'Liquid Chrome', stops: ['#ffffff', '#94a3b8', '#f8fafc', '#475569', '#e2e8f0'] },
  { id: 'chrome', label: 'Chrome', stops: ['#ffffff', '#cbd5e1', '#f8fafc', '#64748b'] },
  { id: 'silver', label: 'Titanium', stops: ['#ffffff', '#e4e4e7', '#a1a1aa', '#f4f4f5'] },
  { id: 'gold', label: '24K Gold', stops: ['#fef3c7', '#fbbf24', '#d97706', '#fde68a'] },
  { id: 'liquid-magic', label: 'Liquid Magic', stops: ['#ff6432', '#ff0065', '#7b2eff', '#00d2ff'] },
];

export const TEXT_ENTER_ANIMATIONS = [
  { id: 'none', label: 'None' },
  { id: 'fade', label: 'Fade' },
  { id: 'fadeUp', label: 'Fade Up' },
  { id: 'fadeDown', label: 'Fade Down' },
  { id: 'reveal', label: 'Reveal' },
  { id: 'blurIn', label: 'Focus' },
  { id: 'pop', label: 'Pop' },
  { id: 'cascade', label: 'Cascade' },
  { id: 'typewriter', label: 'Typewriter' },
  { id: 'slide', label: 'Slide Left' },
  { id: 'slideRight', label: 'Slide Right' },
  { id: 'shrinkIn', label: 'Zoom Out' },
  { id: 'zoomIn', label: 'Zoom In' },
  { id: 'rise', label: 'Letters Rise' },
];

export const TEXT_EMPHASIS_ANIMATIONS = [
  { id: 'none', label: 'None' },
  { id: 'wave', label: 'Wave' },
  { id: 'shimmer', label: 'Shimmer' },
  { id: 'twinkle', label: 'Twinkle' },
  { id: 'pulse', label: 'Pulse' },
  { id: 'grow', label: 'Grow' },
  { id: 'shrink', label: 'Shrink' },
];

export const TEXT_STYLE_PRESETS = [
  // Page 1 — Minimalist Flat-First (100% Zero Shadow + Automatic WCAG Contrast!)
  {
    id: 'tp-minimal-display',
    name: 'Minimal Display',
    group: 'flat',
    sample: 'Launch',
    patch: { fontFamily: 'Geist', fontSize: 108, fontWeight: 700, letterSpacing: -2, fillPreset: 'solid', bgOpacity: 0, behind: false, shadow: false, autoContrast: true },
  },
  {
    id: 'tp-editorial',
    name: 'Editorial Serif',
    group: 'flat',
    sample: 'Crafted',
    patch: { fontFamily: 'Instrument Serif', fontSize: 112, fontWeight: 400, letterSpacing: -1, fillPreset: 'solid', bgOpacity: 0, behind: false, shadow: false, autoContrast: true },
  },
  {
    id: 'tp-brutalist',
    name: 'Brutalist Heavy',
    group: 'flat',
    sample: 'SHIP FAST',
    patch: { fontFamily: 'Space Grotesk', fontSize: 104, fontWeight: 700, letterSpacing: -2, fillPreset: 'solid', bgOpacity: 0, behind: false, shadow: false, autoContrast: true },
  },
  {
    id: 'tp-mono',
    name: 'Tech Mono',
    group: 'flat',
    sample: 'v5.0.0',
    patch: { fontFamily: 'Geist Mono', fontSize: 58, fontWeight: 600, letterSpacing: -0.5, fillPreset: 'solid', bgOpacity: 0, behind: false, shadow: false, autoContrast: true },
  },
  {
    id: 'tp-clean-pill',
    name: 'Clean Flat Pill',
    group: 'flat',
    sample: 'NEW RELEASE',
    patch: { fontFamily: 'Geist Mono', fontSize: 28, fontWeight: 700, color: '#ffffff', fillPreset: 'solid', bgColor: '#09090b', bgOpacity: 100, behind: false, shadow: false, autoContrast: false },
  },
  // Page 2 — Accent Fills & Behind 3D (Still ZERO Shadow by Default!)
  {
    id: 'tp-behind-giant',
    name: 'Behind 3D Giant',
    group: 'fx',
    sample: 'PRO',
    patch: { fontFamily: 'Archivo', fontSize: 168, fontWeight: 900, colorOpacity: 92, fillPreset: 'solid', bgOpacity: 0, behind: true, shadow: false, autoContrast: true },
  },
  {
    id: 'tp-siri',
    name: 'Siri Spectrum',
    group: 'fx',
    sample: 'Magic',
    patch: { fontFamily: 'Geist', fontSize: 112, fontWeight: 800, fillPreset: 'siri', bgOpacity: 0, behind: false, shadow: false, autoContrast: false },
  },
  {
    id: 'tp-aurora',
    name: 'Aurora Fill',
    group: 'fx',
    sample: 'Studio',
    patch: { fontFamily: 'Plus Jakarta Sans', fontSize: 112, fontWeight: 800, fillPreset: 'aurora', bgOpacity: 0, behind: false, shadow: false, autoContrast: false },
  },
  {
    id: 'tp-chrome',
    name: 'Chrome Metal',
    group: 'fx',
    sample: 'Chrome',
    patch: { fontFamily: 'Archivo', fontSize: 118, fontWeight: 900, fillPreset: 'liquid-chrome', bgOpacity: 0, behind: false, shadow: false, autoContrast: false },
  },
  {
    id: 'tp-accent-pill',
    name: 'Accent Badge Pill',
    group: 'fx',
    sample: 'FEATURED',
    patch: { fontFamily: 'Geist', fontSize: 30, fontWeight: 700, color: '#ffffff', fillPreset: 'solid', bgColor: '#2563eb', bgOpacity: 100, behind: false, shadow: false, autoContrast: false },
  },
];

export const UNIFIED_BACKGROUNDS = [
  // Gradients (Shots 2.0 Signature Vibrant Gradients)
  { id: 'shots-coral-violet', category: 'Gradient', name: 'Sunset Pulse', stops: ['#ff6b35', '#ff006e', '#8338ec', '#4f46e5'], accent: '#ff4d94', pattern: 'mesh' },
  { id: 'shots-electric-violet', category: 'Gradient', name: 'Electric Iris', stops: ['#1e1b4b', '#6d28d9', '#c026d3', '#3b82f6'], accent: '#e879f9', pattern: 'mesh' },
  { id: 'shots-peach-rose', category: 'Gradient', name: 'Soft Peach', stops: ['#ffecd2', '#fcb69f', '#f472b6', '#a78bfa'], accent: '#fbcfe8', pattern: 'bloom' },
  { id: 'shots-ocean-mint', category: 'Gradient', name: 'Mint Lagoon', stops: ['#064e3b', '#0d9488', '#0ea5e9', '#38bdf8'], accent: '#6ee7b7', pattern: 'mesh' },
  { id: 'shots-amber-gold', category: 'Gradient', name: 'Solar Flare', stops: ['#fef08a', '#f59e0b', '#ea580c', '#be123c'], accent: '#fde047', pattern: 'bloom' },
  { id: 'shots-midnight-blue', category: 'Gradient', name: 'Royal Cobalt', stops: ['#020617', '#1e3a8a', '#2563eb', '#06b6d4'], accent: '#60a5fa', pattern: 'mesh' },

  // Cosmic
  { id: 'cobalt-petals', category: 'Cosmic', name: 'Cobalt Lattice', stops: ['#020617', '#1e3a8a', '#38bdf8', '#0f172a'], accent: '#7dd3fc', pattern: 'petals' },
  { id: 'violet-petals', category: 'Cosmic', name: 'Amethyst Prism', stops: ['#0c021c', '#6b21a8', '#e879f9', '#1e1b4b'], accent: '#f0abfc', pattern: 'petals' },
  { id: 'cosmic-nebula', category: 'Cosmic', name: 'Deep Nebula', stops: ['#050214', '#312e81', '#db2777', '#020617'], accent: '#38bdf8', pattern: 'bloom' },
  { id: 'cosmic-eclipse', category: 'Cosmic', name: 'Solar Eclipse', stops: ['#09090b', '#18181b', '#f97316', '#09090b'], accent: '#fdba74', pattern: 'glow' },

  // Mystic
  { id: 'arctic-mist', category: 'Mystic', name: 'Arctic Mist', stops: ['#e0f2fe', '#f0fdfa', '#fae8ff', '#dbeafe'], accent: '#93c5fd', pattern: 'bloom' },
  { id: 'coral-glass', category: 'Mystic', name: 'Coral Glass', stops: ['#fff1f2', '#fda4af', '#fb7185', '#fef3c7'], accent: '#f43f5e', pattern: 'bloom' },
  { id: 'monterey-dusk', category: 'Mystic', name: 'Velvet Dusk', stops: ['#1a0633', '#581c87', '#db2777', '#312e81'], accent: '#c084fc', pattern: 'ribbon' },
  { id: 'mystic-lavender', category: 'Mystic', name: 'Silk Lavender', stops: ['#f5f3ff', '#ddd6fe', '#fbcfe8', '#e0f2fe'], accent: '#c4b5fd', pattern: 'ribbon' },

  // Radiant
  { id: 'ventura-bloom', category: 'Radiant', name: 'Amber Bloom', stops: ['#0284c7', '#f59e0b', '#fb923c', '#ea580c'], accent: '#fef08a', pattern: 'bloom' },
  { id: 'sunset-dunes', category: 'Radiant', name: 'Sunset Dunes', stops: ['#1e1b4b', '#be185d', '#f97316', '#fde047'], accent: '#fb7185', pattern: 'hills' },
  { id: 'copper-cinema', category: 'Radiant', name: 'Copper Glow', stops: ['#1c1917', '#7c2d12', '#d97706', '#292524'], accent: '#fbbf24', pattern: 'glow' },
  { id: 'sonoma-horizon', category: 'Radiant', name: 'Horizon Meadow', stops: ['#ec4899', '#8b5cf6', '#22c55e', '#15803d'], accent: '#fde047', pattern: 'hills' },

  // Studio / Desktop
  { id: 'nordic-wave-light', category: 'Studio', name: 'Studio Wave Light', stops: ['#0ea5e9', '#38bdf8', '#e0f2fe', '#0284c7'], accent: '#bae6fd', pattern: 'ribbon' },
  { id: 'midnight-wave', category: 'Studio', name: 'Midnight Silk', stops: ['#090d24', '#1d4ed8', '#4338ca', '#0f172a'], accent: '#60a5fa', pattern: 'ribbon' },
  { id: 'emerald-aurora', category: 'Studio', name: 'Emerald Studio', stops: ['#022c22', '#065f46', '#10b981', '#064e3b'], accent: '#6ee7b7', pattern: 'ribbon' },
  { id: 'obsidian-mesh', category: 'Studio', name: 'Obsidian Matte', stops: ['#09090b', '#18181b', '#27272a', '#09090b'], accent: '#52525b', pattern: 'glow' },
  { id: 'alabaster-soft', category: 'Studio', name: 'Alabaster Light', stops: ['#fafafa', '#f4f4f5', '#e4e4e7', '#ffffff'], accent: '#d4d4d8', pattern: 'glow' },
  { id: 'cyber-grid', category: 'Studio', name: 'Studio Noir Grid', stops: ['#030712', '#111827', '#0f172a', '#020617'], accent: '#129e69', pattern: 'grid' },
  { id: 'ocean-twilight', category: 'Studio', name: 'Ocean Twilight', stops: ['#042f2e', '#0e7490', '#1d4ed8', '#020617'], accent: '#22d3ee', pattern: 'hills' },
];

export const MOCKUP_LAYOUTS_DESIGN_ASPECT = 16 / 9;
// MOCKUP_LAYOUTS are framed for a 16:9 canvas (the default aspect). When a
// layout is applied to a narrower canvas its posZ must scale by
// (16/9 / projectAspect) or the device is cropped off-frame — see
// ShotsRightPanel (layoutPosZScale) and the §1.1 audit item.
export const MOCKUP_LAYOUTS = [
  // Page 1
  { id: 'lay-center', page: 1, name: 'Center Clean', cam: { posX: 0, posY: 0, posZ: 9.4, rotX: 0, rotY: 0, rotZ: 0 } },
  { id: 'lay-tilt-l', page: 1, name: 'Tilted Left', cam: { posX: 0, posY: 0, posZ: 9.2, rotX: 12, rotY: -24, rotZ: -5 } },
  { id: 'lay-tilt-r', page: 1, name: 'Tilted Right', cam: { posX: 0, posY: 0, posZ: 9.2, rotX: 12, rotY: 24, rotZ: 5 } },
  { id: 'lay-bottom-peek', page: 1, name: 'Bottom Peek', cam: { posX: 0, posY: 1.05, posZ: 8.1, rotX: 8, rotY: 0, rotZ: 0 } },
  // Page 2
  { id: 'lay-iso-hero', page: 2, name: 'Isometric Hero', cam: { posX: 0, posY: 0.1, posZ: 9.6, rotX: 20, rotY: -34, rotZ: -6 } },
  { id: 'lay-low-power', page: 2, name: 'Low-Angle Power', cam: { posX: 0, posY: -0.35, posZ: 8.4, rotX: -20, rotY: -22, rotZ: 3 } },
  { id: 'lay-flat-lay', page: 2, name: 'Flat Lay Top', cam: { posX: 0, posY: 0, posZ: 10.6, rotX: 48, rotY: -6, rotZ: -16 } },
  { id: 'lay-macro', page: 2, name: 'Macro Close-Up', cam: { posX: -0.4, posY: 0.45, posZ: 6.2, rotX: 10, rotY: -18, rotZ: -3 } },
  // Page 3
  { id: 'lay-stage-right', page: 3, name: 'Mockup Right', cam: { posX: -1.4, posY: 0, posZ: 9.4, rotX: 6, rotY: -18, rotZ: 0 } },
  { id: 'lay-stage-left', page: 3, name: 'Mockup Left', cam: { posX: 1.4, posY: 0, posZ: 9.4, rotX: 6, rotY: 18, rotZ: 0 } },
  { id: 'lay-rear-180', page: 3, name: 'Rear 180°', cam: { posX: 0, posY: 0, posZ: 9.4, rotX: 6, rotY: 164, rotZ: 0 } },
  { id: 'lay-wide-air', page: 3, name: 'Wide Gallery', cam: { posX: 0, posY: 0, posZ: 12.2, rotX: 4, rotY: -10, rotZ: 0 } },
];

export const MULTI_DEVICE_PRESETS = [
  {
    id: 'combo-browser-phone',
    name: 'Browser and Phone',
    count: '2 devices',
    devices: [
      { deviceId: 'browser', pos: { x: -1.0, y: 0, z: -0.4 }, rot: { x: 0, y: 8, z: 0 }, scale: 0.92, screen: 'saas-dash' },
      { deviceId: 'iphone-18-pro', pos: { x: 2.65, y: -0.15, z: 0.7 }, rot: { x: 0, y: -16, z: 0 }, scale: 0.86, screen: 'fintech' },
    ],
  },
  {
    id: 'combo-laptop-phone',
    name: 'Laptop and Phone',
    count: '2 devices',
    devices: [
      { deviceId: 'macbook-pro-14', pos: { x: -1.15, y: -0.25, z: -0.35 }, rot: { x: 0, y: 12, z: 0 }, scale: 0.92, screen: 'saas-dash' },
      { deviceId: 'iphone-18-pro', pos: { x: 2.8, y: -0.1, z: 0.65 }, rot: { x: 0, y: -18, z: 0 }, scale: 0.85, screen: 'fintech' },
    ],
  },
  {
    id: 'combo-dual-phones',
    name: 'Dual iPhone Showcase',
    count: '2 devices',
    devices: [
      { deviceId: 'iphone-18-pro', pos: { x: -1.55, y: 0.1, z: 0.15 }, rot: { x: 0, y: 18, z: 4 }, scale: 0.96, screen: 'fintech' },
      { deviceId: 'iphone-air', pos: { x: 1.55, y: -0.1, z: -0.15 }, rot: { x: 0, y: -18, z: -4 }, scale: 0.96, screen: 'ai-studio' },
    ],
  },
  {
    id: 'combo-phone-watch',
    name: 'Phone and Watch',
    count: '2 devices',
    devices: [
      { deviceId: 'iphone-18-pro', pos: { x: -1.1, y: 0, z: 0 }, rot: { x: 0, y: 12, z: 0 }, scale: 0.96, screen: 'fintech' },
      { deviceId: 'watch-ultra-3', pos: { x: 1.75, y: -0.35, z: 0.65 }, rot: { x: 0, y: -18, z: 0 }, scale: 0.85, screen: 'ai-studio' },
    ],
  },
  {
    id: 'combo-tablet-phone',
    name: 'Tablet and Phone',
    count: '2 devices',
    devices: [
      { deviceId: 'ipad-pro-m1', pos: { x: -1.1, y: 0, z: -0.3 }, rot: { x: 0, y: 10, z: 0 }, scale: 0.92, screen: 'commerce' },
      { deviceId: 'iphone-18-pro', pos: { x: 2.45, y: -0.15, z: 0.65 }, rot: { x: 0, y: -16, z: 0 }, scale: 0.86, screen: 'fintech' },
    ],
  },
  {
    id: 'combo-ecosystem-3',
    name: 'Laptop, Tablet and Phone',
    count: '3 devices',
    devices: [
      { deviceId: 'macbook-pro-14', pos: { x: -1.8, y: -0.25, z: -0.6 }, rot: { x: 0, y: 14, z: 0 }, scale: 0.84, screen: 'saas-dash' },
      { deviceId: 'ipad-pro-11', pos: { x: 1.55, y: -0.1, z: 0.1 }, rot: { x: 0, y: -12, z: 0 }, scale: 0.78, screen: 'commerce' },
      { deviceId: 'iphone-18-pro', pos: { x: 3.45, y: -0.2, z: 0.85 }, rot: { x: 0, y: -22, z: 0 }, scale: 0.76, screen: 'fintech' },
    ],
  },
  {
    id: 'combo-desktop-laptop',
    name: 'Desktop and Laptop',
    count: '2 devices',
    devices: [
      { deviceId: 'studio-display', pos: { x: -1.1, y: 0.25, z: -0.65 }, rot: { x: 0, y: 10, z: 0 }, scale: 0.88, screen: 'saas-dash' },
      { deviceId: 'macbook-air-13', pos: { x: 2.35, y: -0.45, z: 0.65 }, rot: { x: 0, y: -16, z: 0 }, scale: 0.78, screen: 'ai-studio' },
    ],
  },
];

export const FRAME_LOOKS = [
  // v5.0 Flat-First Minimalist Studio Looks (Default Tab!)
  {
    id: 'look-flat-pure-white',
    group: 'flat',
    name: 'Pure White Flat',
    preview: '#FFFFFF',
    flatCard: true,
    patch: {
      background: { type: 'color', color: '#FFFFFF', fade: false, customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.0, rotation: 15 },
      vfx: { type: 'none', intensity: 0 },
    },
  },
  {
    id: 'look-flat-obsidian',
    group: 'flat',
    name: 'Obsidian Matte',
    preview: '#0A0A0B',
    flatCard: true,
    patch: {
      background: { type: 'color', color: '#0A0A0B', fade: false, customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.05, rotation: 20 },
      vfx: { type: 'none', intensity: 0 },
    },
  },
  {
    id: 'look-flat-swiss-grid',
    group: 'flat',
    name: 'Swiss Editorial Grid',
    preview: '#F7F6F2',
    flatCard: true,
    patch: {
      background: { type: 'surface', surfaceId: 'swiss-grid', color: '#F7F6F2', fade: false, customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.0, rotation: 15 },
      vfx: { type: 'none', intensity: 0 },
    },
  },
  {
    id: 'look-flat-brutalist',
    group: 'flat',
    name: 'Brutalist Acid Paper',
    preview: '#FAFF00',
    flatCard: true,
    patch: {
      background: { type: 'surface', surfaceId: 'brutalist-paper', color: '#FAFF00', fade: false, customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.0, rotation: 10 },
      vfx: { type: 'none', intensity: 0 },
    },
  },
  {
    id: 'look-flat-tech-hud',
    group: 'flat',
    name: 'Tech Blueprint HUD',
    preview: '#090B10',
    flatCard: true,
    patch: {
      background: { type: 'surface', surfaceId: 'tech-blueprint', color: '#090B10', fade: false, customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'night', intensity: 1.1, rotation: 25 },
      vfx: { type: 'none', intensity: 0 },
    },
  },
  {
    id: 'look-flat-whiteboard',
    group: 'flat',
    name: 'Whiteboard Studio',
    preview: '#FCFCFA',
    flatCard: true,
    patch: {
      background: { type: 'surface', surfaceId: 'whiteboard-clean', color: '#FFFFFF', fade: false, customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.0, rotation: 10 },
      vfx: { type: 'none', intensity: 0 },
    },
  },
  // Cinema & Gradient Looks (Cleanly Separated Opt-In Tab!)
  {
    id: 'look-shots-vibrant',
    group: 'cinema',
    name: 'Sunset Vibrant',
    preview: 'linear-gradient(135deg, #ff6b35, #ff006e, #8338ec)',
    patch: {
      background: { type: 'image', wallpaperId: 'shots-coral-violet', customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'sunset', intensity: 1.15, rotation: 25 },
      vfx: { type: 'none', intensity: 40 },
    },
  },
  {
    id: 'look-liquid-noir',
    group: 'cinema',
    name: 'Noir Studio',
    preview: 'linear-gradient(135deg, #09090b, #27272a, #129e69)',
    patch: {
      background: { type: 'image', wallpaperId: 'cyber-grid', customImageUrl: null, noiseType: 'fine', noiseIntensity: 18 },
      environment: { mode: 'screens', presetId: 'night', intensity: 1.25, rotation: 35 },
      vfx: { type: 'particles', intensity: 45 },
    },
  },
  {
    id: 'look-cosmic-prism',
    group: 'cinema',
    name: 'Amethyst Prism',
    preview: 'linear-gradient(135deg, #0c021c, #6b21a8, #e879f9)',
    patch: {
      background: { type: 'image', wallpaperId: 'violet-petals', customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'night', intensity: 1.2, rotation: 20 },
      vfx: { type: 'glitter', intensity: 42 },
    },
  },
  {
    id: 'look-retro-vhs',
    group: 'cinema',
    name: 'Analog Film',
    preview: 'linear-gradient(135deg, #1c1917, #d97706, #fb7185)',
    patch: {
      background: { type: 'image', wallpaperId: 'copper-cinema', customImageUrl: null, noiseType: 'grain', noiseIntensity: 32 },
      environment: { mode: 'preset', presetId: 'sunset', intensity: 1.15, rotation: 40 },
      vfx: { type: 'light-leak', intensity: 52 },
    },
  },
  {
    id: 'look-arctic-clean',
    group: 'cinema',
    name: 'Arctic Editorial',
    preview: 'linear-gradient(135deg, #e0f2fe, #fae8ff, #ffffff)',
    patch: {
      background: { type: 'image', wallpaperId: 'arctic-mist', customImageUrl: null, noiseType: 'none', noiseIntensity: 0 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.05, rotation: 10 },
      vfx: { type: 'none', intensity: 30 },
    },
  },
  {
    id: 'look-emerald-pro',
    group: 'cinema',
    name: 'Emerald Launch',
    preview: 'linear-gradient(135deg, #022c22, #10b981, #064e3b)',
    patch: {
      background: { type: 'image', wallpaperId: 'emerald-aurora', customImageUrl: null, noiseType: 'fine', noiseIntensity: 12 },
      environment: { mode: 'preset', presetId: 'studio', intensity: 1.2, rotation: 20 },
      vfx: { type: 'none', intensity: 35 },
    },
  },
];

export const SLIDE_TRANSITIONS = [
  { id: 'none', label: 'Cut' },
  { id: 'crossfade', label: 'Crossfade' },
  { id: 'zoomMorph', label: 'Zoom Morph' },
  { id: 'slideLeft', label: 'Slide Left' },
  { id: 'slideUp', label: 'Slide Up' },
  { id: 'whipBlur', label: 'Whip Blur' },
];

export const CALLOUT_PRESETS = [
  { id: 'co-arr', name: 'Revenue Pulse', title: 'Monthly ARR', value: '+148%', badge: 'LIVE', accentColor: '#129e69', tone: 'dark' },
  { id: 'co-speed', name: 'Latency Metric', title: 'Render Speed', value: '0.14s', badge: '60 FPS', accentColor: '#38bdf8', tone: 'dark' },
  { id: 'co-teams', name: 'Growth Counter', title: 'Active Teams', value: '42,800+', badge: 'PRO', accentColor: '#a855f7', tone: 'dark' },
  { id: 'co-launch', name: 'Release Toast', title: 'Zero-Downtime', value: 'v3.0 Live', badge: 'NEW', accentColor: '#ff0065', tone: 'light' },
  { id: 'co-rating', name: 'Store Rating', title: 'Customer Score', value: '4.98 ★', badge: 'TOP 1%', accentColor: '#f59e0b', tone: 'light' },
];

export const KEYSTROKE_PRESETS = [
  { id: 'ks-cmdk', name: 'Command Menu', keys: '⌘ + K', accentColor: '#ff0065', tone: 'dark' },
  { id: 'ks-shiftp', name: 'Action Palette', keys: '⌘ + Shift + P', accentColor: '#38bdf8', tone: 'dark' },
  { id: 'ks-export', name: 'Quick Export', keys: '⌘ + E', accentColor: '#129e69', tone: 'dark' },
  { id: 'ks-enter', name: 'Deploy Now', keys: 'Shift + Enter', accentColor: '#a855f7', tone: 'light' },
];

export const CAPTION_STYLES = [
  { id: 'pill', label: 'Highlight Pill', desc: 'Vibrant active-word pill' },
  { id: 'keynote', label: 'Keynote Clean', desc: 'Crisp two-tone focus' },
  { id: 'karaoke', label: 'Karaoke Glow', desc: 'Illuminated word sweep' },
  { id: 'glass', label: 'Glass Bar', desc: 'Frosted subtitle strip' },
];

export const SOCIAL_BATCH_TARGETS = [
  { id: 'youtube-16-9', label: 'YouTube (16:9)', aspectRatio: 'youtube', width: 1920, height: 1080 },
  { id: 'reels-9-16', label: 'Reels / TikTok (9:16)', aspectRatio: 'stories', width: 1080, height: 1920 },
  { id: 'social-1-1', label: 'X / LinkedIn (1:1)', aspectRatio: 'square', width: 1080, height: 1080 },
  { id: 'producthunt-4-3', label: 'Product Hunt (4:3)', aspectRatio: 'screen-4-3', width: 1600, height: 1200 },
];
