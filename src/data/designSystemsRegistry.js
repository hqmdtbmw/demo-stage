/**
 * LvnRotate v5.0 Procedural Design Systems Registry (7 Complete Visual & Motion Systems)
 * Drives per-project self-contained branding, flat-first surfaces, corner geometry,
 * hairline/brutalist strokes, global zero-shadow defaults, curated font pairings,
 * prioritized SVG packs, and strict workspace tailoring.
 */

export const CORNER_STYLES = [
  { id: 'sharp', label: 'Sharp (0px)', radius: 0 },
  { id: 'crisp', label: 'Crisp (6px)', radius: 6 },
  { id: 'rounded', label: 'Rounded (16px)', radius: 16 },
  { id: 'pill', label: 'Organic Pill', radius: 999 },
];

export const ANIMATION_STYLES = [
  { id: 'mask-slice', label: 'Minimal Mask Slice', kineticPreset: 'mask-slice-up', svgAnim: 'whiteboard-draw', desc: 'Crisp overflow-hidden baseline reveal' },
  { id: 'outline-draw', label: 'Crisp Outline Trace', kineticPreset: 'split-curtain', svgAnim: 'whiteboard-draw', desc: 'Clean vector contour tracing' },
  { id: 'ink-splash', label: 'Outline + Splash', kineticPreset: 'elastic-pop', svgAnim: 'outline-splash', desc: 'Contour draw + radial splash bursts' },
  { id: 'sharp-mechanical', label: 'Sharp-Edged Snap', kineticPreset: 'split-flap', svgAnim: 'sharp-mechanical', desc: 'Zero-blur brutalist mechanical snap' },
  { id: 'squash-pop', label: 'Playful Squash & Pop', kineticPreset: 'elastic-pop', svgAnim: 'squash-stretch-pop', desc: 'Volume-preserving Disney spring bounce' },
  { id: 'whiteboard-draw', label: 'Whiteboard Ink Draw', kineticPreset: 'highlighter-marker', svgAnim: 'whiteboard-draw', desc: 'Constant-speed pen tracing + line boil' },
  { id: 'mdtbmw-speed-ramp', label: 'MDTBMW Speed-Ramp', kineticPreset: 'mdtbmw-speed-ramp', svgAnim: 'outline-splash', desc: 'Whip-in elastic pop, ink draw-on & drop-out' },
];

export const MINIMAL_SURFACES = [
  { id: 'firstbank-navy', name: 'FirstBank Royal Navy', bg: '#03286A', ink: '#FFFFFF', line: 'rgba(120,175,255,0.06)', pattern: 'firstbank-navy', preview: 'radial-gradient(circle at 50% 42%, #093582 0%, #03286A 52%, #011338 100%)' },
  { id: 'firstbank-porcelain', name: 'FirstBank Ice Porcelain', bg: '#E9F1FC', ink: '#03286A', line: 'rgba(3,40,106,0.05)', pattern: 'firstbank-porcelain', preview: 'radial-gradient(circle at 50% 28%, #F6FAFF 0%, #E9F1FC 55%, #D6E4F6 100%)' },
  { id: 'mdtbmw-black', name: 'MDTBMW Pure Black', bg: '#000000', ink: '#FFFFFF', line: 'rgba(245,197,24,0.14)', pattern: 'solid', preview: '#000000' },
  { id: 'pure-white', name: 'Pure White', bg: '#FFFFFF', ink: '#09090B', line: 'rgba(9,9,11,0.06)', pattern: 'solid', preview: '#FFFFFF' },
  { id: 'warm-paper', name: 'Warm Paper', bg: '#F7F6F2', ink: '#141413', line: 'rgba(20,20,19,0.07)', pattern: 'solid', preview: '#F7F6F2' },
  { id: 'obsidian-flat', name: 'Flat Obsidian', bg: '#0A0A0B', ink: '#FAFAFA', line: 'rgba(255,255,255,0.07)', pattern: 'solid', preview: '#0A0A0B' },
  { id: 'swiss-grid', name: 'Swiss Grid', bg: '#FFFFFF', ink: '#09090B', line: 'rgba(9,9,11,0.08)', pattern: 'grid', preview: 'repeating-linear-gradient(0deg, #fff 0 11px, #e5e5e8 11px 12px), repeating-linear-gradient(90deg, transparent 0 11px, #e5e5e8 11px 12px)' },
  { id: 'micro-dots', name: 'Micro Dots', bg: '#FAFAFA', ink: '#09090B', line: 'rgba(9,9,11,0.16)', pattern: 'dots', preview: 'radial-gradient(#c4c4cc 1px, #fafafa 1px)' },
  { id: 'tech-blueprint', name: 'Dark Tech Grid', bg: '#090B10', ink: '#F4F4F6', line: 'rgba(148,163,184,0.12)', pattern: 'crossgrid', preview: 'repeating-linear-gradient(0deg, #090b10 0 11px, #1e293b 11px 12px)' },
  { id: 'brutalist-acid', name: 'Acid Poster', bg: '#F4F4F0', ink: '#09090B', line: 'rgba(9,9,11,0.12)', pattern: 'rules', preview: '#F4F4F0' },
  { id: 'whiteboard-dry', name: 'Whiteboard Dry-Erase', bg: '#FFFFFF', ink: '#111114', line: 'rgba(15,23,42,0.055)', pattern: 'whiteboard', preview: '#FFFFFF' },
  { id: 'editorial-split', name: 'Editorial Split', bg: '#F7F6F2', ink: '#09090B', line: '#ECE9DF', pattern: 'split', preview: 'linear-gradient(90deg, #F7F6F2 50%, #ECE9DF 50%)' },
];

export const MINIMAL_SURFACE_MAP = Object.fromEntries(MINIMAL_SURFACES.map((s) => [s.id, s]));

export const DESIGN_SYSTEMS = [
  {
    id: 'mdtbmw-style',
    name: 'MDTBMW Style',
    badge: 'Signature',
    tagline: 'Pure StyleBook Black (#000000), MDTBMW Primary Yellow (#F5C518), Flux Variable + hand-inked isometric rigs & speed-ramp physics.',
    previewBg: '#000000',
    previewInk: '#FFFFFF',
    previewAccent: '#F5C518',
    cornerStyle: 'sharp',
    animationStyle: 'mdtbmw-speed-ramp',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'mdtbmw-black' },
    palette: {
      canvasBg: '#000000',
      surfaceBg: '#111212',
      inkPrimary: '#FFFFFF',
      inkInverse: '#000000',
      accent: '#F5C518',
      accentAlt: '#FEEC80',
      strokeColor: '#F5C518',
    },
    strokeDefaults: { width: 3, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: false,
    typography: {
      headingFont: 'Flux Variable',
      bodyFont: 'Inter Display',
      monoFont: 'DM Mono',
      handFont: 'Just Me Again Down Here',
    },
    svgPrefixes: ['lucide', 'ph', 'tabler'],
    characterStyle: 'notionists',
  },
  {
    id: 'minimal-flat',
    name: 'Minimal Flat',
    badge: 'Default',
    tagline: 'Pure flat white/black canvas, 1px hairline strokes, zero shadows, razor-clean typography.',
    previewBg: '#FFFFFF',
    previewInk: '#09090B',
    previewAccent: '#09090B',
    cornerStyle: 'crisp',
    animationStyle: 'mask-slice',
    background: { type: 'color', color: '#FFFFFF', fade: false, surfaceId: 'pure-white' },
    palette: {
      canvasBg: '#FFFFFF',
      surfaceBg: '#F4F4F5',
      inkPrimary: '#09090B',
      inkInverse: '#FFFFFF',
      accent: '#09090B',
      accentAlt: '#2563EB',
      strokeColor: '#E4E4E7',
    },
    strokeDefaults: { width: 1, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: false,
    typography: { headingFont: 'Geist', bodyFont: 'Inter', monoFont: 'Geist Mono' },
    svgPrefixes: ['lucide', 'ph', 'tabler'],
    characterStyle: 'notionists',
  },
  {
    id: 'brutalist',
    name: 'Brutalist Sharp',
    badge: '0px Edge',
    tagline: 'Razor 0px sharp corners, bold 2.5px pure black ink borders, high-contrast poster typography.',
    previewBg: '#FAFF00',
    previewInk: '#09090B',
    previewAccent: '#FF3B00',
    cornerStyle: 'sharp',
    animationStyle: 'sharp-mechanical',
    background: { type: 'surface', color: '#F4F4F0', fade: false, surfaceId: 'brutalist-acid' },
    palette: {
      canvasBg: '#F4F4F0',
      surfaceBg: '#FAFF00',
      inkPrimary: '#09090B',
      inkInverse: '#FFFFFF',
      accent: '#FF3B00',
      accentAlt: '#FAFF00',
      strokeColor: '#09090B',
    },
    strokeDefaults: { width: 2.5, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: false,
    typography: { headingFont: 'Archivo', bodyFont: 'Geist', monoFont: 'Geist Mono' },
    svgPrefixes: ['pixelarticons', 'ph', 'lucide'],
    characterStyle: 'notionists',
  },
  {
    id: 'tech-graphics',
    name: 'Tech Graphics',
    badge: 'Dev / AI',
    tagline: 'Flat obsidian blueprint grid, crisp 1px architectural brackets, monospace telemetry & code.',
    previewBg: '#090B10',
    previewInk: '#F4F4F6',
    previewAccent: '#38BDF8',
    cornerStyle: 'sharp',
    animationStyle: 'outline-draw',
    background: { type: 'surface', color: '#090B10', fade: false, surfaceId: 'tech-blueprint' },
    palette: {
      canvasBg: '#090B10',
      surfaceBg: '#12151E',
      inkPrimary: '#F4F4F6',
      inkInverse: '#090B10',
      accent: '#38BDF8',
      accentAlt: '#22C55E',
      strokeColor: '#272B38',
    },
    strokeDefaults: { width: 1, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: false,
    typography: { headingFont: 'Geist', bodyFont: 'Geist Mono', monoFont: 'Geist Mono' },
    svgPrefixes: ['carbon', 'tabler', 'lucide'],
    characterStyle: 'bottts',
  },
  {
    id: 'swiss-editorial',
    name: 'Swiss Editorial',
    badge: 'Serif',
    tagline: 'Warm archival paper, hairline typographic rules, Instrument Serif italic contrast, zero clutter.',
    previewBg: '#F7F6F2',
    previewInk: '#141413',
    previewAccent: '#141413',
    cornerStyle: 'sharp',
    animationStyle: 'mask-slice',
    background: { type: 'surface', color: '#F7F6F2', fade: false, surfaceId: 'warm-paper' },
    palette: {
      canvasBg: '#F7F6F2',
      surfaceBg: '#ECE9DF',
      inkPrimary: '#141413',
      inkInverse: '#F7F6F2',
      accent: '#141413',
      accentAlt: '#B45309',
      strokeColor: '#D6D3C8',
    },
    strokeDefaults: { width: 1, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: false,
    typography: { headingFont: 'Instrument Serif', bodyFont: 'Inter', monoFont: 'Geist Mono' },
    svgPrefixes: ['ph', 'lucide', 'tabler'],
    characterStyle: 'lorelei',
  },
  {
    id: 'playful',
    name: 'Playful Kinetic',
    badge: 'Squash Pop',
    tagline: 'Warm cream canvas, expressive hand-drawn doodles, bouncy squash-and-stretch characters & splash.',
    previewBg: '#FFFDF7',
    previewInk: '#18181B',
    previewAccent: '#FF4D6D',
    cornerStyle: 'rounded',
    animationStyle: 'squash-pop',
    background: { type: 'color', color: '#FFFDF7', fade: false, surfaceId: 'warm-paper' },
    palette: {
      canvasBg: '#FFFDF7',
      surfaceBg: '#FEF3C7',
      inkPrimary: '#18181B',
      inkInverse: '#FFFFFF',
      accent: '#FF4D6D',
      accentAlt: '#7C3AED',
      strokeColor: '#18181B',
    },
    strokeDefaults: { width: 2, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: true,
    typography: { headingFont: 'Plus Jakarta Sans', bodyFont: 'Plus Jakarta Sans', monoFont: 'Geist Mono' },
    svgPrefixes: ['streamline-freehand-color', 'streamline-freehand', 'noto'],
    characterStyle: 'croodles',
  },
  {
    id: 'whiteboard',
    name: 'Whiteboard Studio',
    badge: 'Draw-On',
    tagline: 'Pure dry-erase canvas, stroke-by-stroke ink tracing, hand-drawn icons & animated characters.',
    previewBg: '#FFFFFF',
    previewInk: '#111114',
    previewAccent: '#2563EB',
    cornerStyle: 'rounded',
    animationStyle: 'whiteboard-draw',
    background: { type: 'surface', color: '#FFFFFF', fade: false, surfaceId: 'whiteboard-dry' },
    palette: {
      canvasBg: '#FFFFFF',
      surfaceBg: '#F8FAFC',
      inkPrimary: '#111114',
      inkInverse: '#FFFFFF',
      accent: '#2563EB',
      accentAlt: '#EF4444',
      strokeColor: '#111114',
    },
    strokeDefaults: { width: 2.4, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: true,
    typography: { headingFont: 'Plus Jakarta Sans', bodyFont: 'Inter', monoFont: 'Geist Mono' },
    svgPrefixes: ['streamline-freehand', 'lucide', 'ph'],
    characterStyle: 'open-peeps',
  },
  {
    id: 'gradient-cinema',
    name: 'Gradient & Cinema',
    badge: 'Opt-In',
    tagline: 'Full access to rich wallpapers, 8 GLSL live shaders, and dramatic optical cinema hooks.',
    previewBg: 'linear-gradient(135deg, #0f172a 0%, #4f46e5 55%, #ec4899 100%)',
    previewInk: '#FFFFFF',
    previewAccent: '#FF0065',
    cornerStyle: 'rounded',
    animationStyle: 'ink-splash',
    background: { type: 'shader', shaderId: 'shader-aurora-silk', color: '#090A12', fade: false },
    palette: {
      canvasBg: '#090A12',
      surfaceBg: '#161826',
      inkPrimary: '#FFFFFF',
      inkInverse: '#090A12',
      accent: '#FF0065',
      accentAlt: '#38BDF8',
      strokeColor: 'rgba(255,255,255,0.18)',
    },
    strokeDefaults: { width: 1, style: 'solid' },
    shadowsEnabled: false,
    roughifyDefault: false,
    typography: { headingFont: 'Geist', bodyFont: 'Inter', monoFont: 'Geist Mono' },
    svgPrefixes: ['ph', 'lucide', 'tabler'],
    characterStyle: 'lorelei',
  },
];

export const DESIGN_SYSTEM_MAP = Object.fromEntries(DESIGN_SYSTEMS.map((d) => [d.id, d]));

export function buildProjectDesignSystem(systemId = 'minimal-flat', overrides = {}) {
  const base = DESIGN_SYSTEM_MAP[systemId] || DESIGN_SYSTEM_MAP['minimal-flat'];
  const cornerSpec = CORNER_STYLES.find((c) => c.id === (overrides.cornerStyle || base.cornerStyle)) || CORNER_STYLES[1];
  return {
    brandKitId: overrides.brandKitId || null,
    brandName: overrides.brandName || 'My Project',
    websiteUrl: overrides.websiteUrl || 'product.studio',
    systemId: base.id,
    name: base.name,
    cornerStyle: cornerSpec.id,
    cornerRadius: cornerSpec.radius,
    strokeWidth: overrides.strokeWidth ?? overrides.strokeDefaults?.width ?? base.strokeDefaults.width,
    animationStyle: overrides.animationStyle || base.animationStyle,
    filterStrictMode: overrides.filterStrictMode !== false,
    shadowsEnabled: Boolean(overrides.shadowsEnabled), // STRICT DEFAULT: false
    roughifyDefault: overrides.roughifyDefault ?? base.roughifyDefault,
    palette: {
      ...base.palette,
      ...(overrides.palette || {}),
    },
    strokeDefaults: {
      ...base.strokeDefaults,
      ...(overrides.strokeDefaults || {}),
    },
    typography: {
      ...base.typography,
      ...(overrides.typography || {}),
    },
    background: {
      ...base.background,
      ...(overrides.background || {}),
    },
    svgPrefixes: base.svgPrefixes,
    characterStyle: overrides.characterStyle || base.characterStyle,
    logoUrl: overrides.logoUrl || null,
  };
}

export function getActiveDesignSystem(project) {
  if (project?.designSystem?.systemId) {
    return buildProjectDesignSystem(project.designSystem.systemId, project.designSystem);
  }
  return buildProjectDesignSystem('minimal-flat');
}

export function getCornerRadiusPx(cornerStyle = 'crisp') {
  const found = CORNER_STYLES.find((c) => c.id === cornerStyle);
  return found ? found.radius : 6;
}

export function filterItemsByDesignSystem(items = [], systemOrId = 'minimal-flat', showAll = false) {
  const systemId = typeof systemOrId === 'string' ? systemOrId : systemOrId?.systemId || 'minimal-flat';
  const strictMode = typeof systemOrId === 'object' && systemOrId !== null ? systemOrId.filterStrictMode !== false : true;
  if (showAll || !strictMode || systemId === 'gradient-cinema') return items;
  const exact = items.filter((it) => it.designStyle === systemId);
  if (exact.length > 0) return exact;
  return items.filter((it) => it.designStyle !== 'gradient-cinema');
}
