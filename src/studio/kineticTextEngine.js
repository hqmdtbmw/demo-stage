/**
 * DemoPage v4.0 Per-Glyph & Per-Word Kinetic Typography Engine
 * Replaces flat block text with 26 award-winning kinetic typography styles,
 * separate In / Loop / Out composable motion stacks, granular char/word/line stagger,
 * LRU glyph-width caching, and low-end GPU blur-skipping support.
 */

import { evalEasing, evalSpring } from './easing';
import { MAGIC_TEXT_FILLS } from '../data/shotsPresets';
import { FONT_OPTIONS } from '../design-system/tokens';
import { computeContrastRatio, isLightHex, resolveSmartContrastColor } from './contrastEngine';
import { applyStrokeDash } from './shapesAndClippingEngine';
import { drawBalloonText, resolveBalloonParams } from './balloonText';

const FONT_STACK_MAP = Object.fromEntries(FONT_OPTIONS.map((f) => [f.id, f.stack]));
const FILL_PRESET_MAP = Object.fromEntries(MAGIC_TEXT_FILLS.map((f) => [f.id, f]));

/**
 * Flux Variable contains exactly 68 safe glyphs (A-Z, a-z, 0-9, space, comma, hyphen, period, @).
 * Any character outside this set (', !, ?, (, ), :, &, +, %, /) must render in Inter Display 700
 * so Chromium never falls back to Arial/Segoe.
 */
export const FLUX_SAFE_CHARS = new Set(
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 ,-.@'.split('')
);

export function splitFluxSafeRuns(text = '') {
  const runs = [];
  let curText = '';
  let curSafe = null;
  for (const ch of String(text || '')) {
    const safe = FLUX_SAFE_CHARS.has(ch);
    if (curSafe === null || curSafe === safe) {
      curText += ch;
      curSafe = safe;
    } else {
      runs.push({ text: curText, safe: curSafe });
      curText = ch;
      curSafe = safe;
    }
  }
  if (curText) runs.push({ text: curText, safe: Boolean(curSafe) });
  return runs;
}

function drawFluxSafeGlyphs(ctx, text, x, y, isFluxFont, fontSize, isStroke = false) {
  if (!isFluxFont) {
    if (isStroke) ctx.strokeText(text, x, y);
    else ctx.fillText(text, x, y);
    return;
  }
  const runs = splitFluxSafeRuns(text);
  if (runs.length <= 1 && (!runs[0] || runs[0].safe)) {
    if (isStroke) ctx.strokeText(text, x, y);
    else ctx.fillText(text, x, y);
    return;
  }
  const origFont = ctx.font;
  const punctFont = `700 ${Math.round(fontSize * 0.92)}px 'Inter Display', 'Inter', sans-serif`;
  let cursorX = x;
  for (const run of runs) {
    ctx.font = run.safe ? origFont : punctFont;
    const dy = run.safe ? 0 : -fontSize * 0.03;
    if (isStroke) ctx.strokeText(run.text, cursorX, y + dy);
    else ctx.fillText(run.text, cursorX, y + dy);
    cursorX += ctx.measureText(run.text).width;
  }
  ctx.font = origFont;
}

// Bounded LRU cache for glyph measurements to prevent layout churn at 60fps
const glyphMeasureCache = new Map();
const MAX_MEASURE_CACHE = 4000;

export function measureTextCached(ctx, text, fontKey) {
  const key = `${fontKey}::${text}`;
  const hit = glyphMeasureCache.get(key);
  if (hit !== undefined) return hit;
  const w = ctx.measureText(text).width;
  if (glyphMeasureCache.size >= MAX_MEASURE_CACHE) {
    glyphMeasureCache.clear();
  }
  glyphMeasureCache.set(key, w);
  return w;
}

export const KINETIC_STAGGER_ORDERS = [
  { id: 'forward', label: 'Left → Right' },
  { id: 'reverse', label: 'Right → Left' },
  { id: 'center', label: 'Center Out' },
  { id: 'edges', label: 'Edges In' },
  { id: 'random', label: 'Random Seed' },
];

export const KINETIC_GRANULARITIES = [
  { id: 'char', label: 'Character' },
  { id: 'word', label: 'Word' },
  { id: 'line', label: 'Line' },
];

export const KINETIC_LOOP_MODES = [
  { id: 'none', label: 'None' },
  { id: 'wave', label: 'Glyph Wave' },
  { id: 'shimmer', label: 'Specular Sweep' },
  { id: 'breathe', label: 'Tracking Breathe' },
  { id: 'pulse', label: 'Beat Pulse' },
  { id: 'tremor', label: 'Micro Tremor' },
  { id: 'float', label: 'Liquid Float' },
];

export const KINETIC_OUT_MODES = [
  { id: 'none', label: 'Hold' },
  { id: 'fade', label: 'Fade Out' },
  { id: 'slice-down', label: 'Mask Drop' },
  { id: 'blur-out', label: 'Blur Dissolve' },
  { id: 'scale-down', label: 'Snap Shrink' },
  { id: 'whip-left', label: 'Whip Left' },
  { id: 'speed-ramp-drop', label: 'Speed-Ramp Drop' },
];

export const KINETIC_TEXT_PRESETS = [
  { id: 'mdtbmw-speed-ramp', label: 'MDTBMW Speed-Ramp', category: 'Kinetic', granularity: 'word', stagger: 0.055, badge: 'MDTBMW' },
  { id: 'none', label: 'Classic Flat', category: 'Classic', granularity: 'line', stagger: 0.04, badge: 'Flat' },
  { id: 'mask-slice-up', label: 'Mask Slice Up', category: 'Editorial', granularity: 'word', stagger: 0.055, badge: 'Hero' },
  { id: 'mask-slice-down', label: 'Mask Slice Down', category: 'Editorial', granularity: 'word', stagger: 0.055, badge: 'Clean' },
  { id: 'elastic-pop', label: 'Elastic Squash', category: 'Kinetic', granularity: 'char', stagger: 0.028, badge: 'Spring' },
  { id: 'slot-odometer', label: 'Slot Odometer', category: 'Data', granularity: 'char', stagger: 0.032, badge: 'Drum' },
  { id: 'split-flap', label: 'Split-Flap Board', category: 'Mechanical', granularity: 'char', stagger: 0.034, badge: 'Flip' },
  { id: '3d-flip-x', label: '3D Flip Pitch', category: '3D Type', granularity: 'char', stagger: 0.03, badge: '3D' },
  { id: '3d-flip-y', label: '3D Flip Swivel', category: '3D Type', granularity: 'char', stagger: 0.03, badge: '3D' },
  { id: 'glitch-scramble', label: 'Cipher Scramble', category: 'Tech', granularity: 'char', stagger: 0.024, badge: 'Decode' },
  { id: 'chromatic-punch', label: 'Chromatic Punch', category: 'Viral', granularity: 'word', stagger: 0.06, badge: 'RGB' },
  { id: 'blur-focus-sweep', label: 'Blur Focus Wave', category: 'Editorial', granularity: 'char', stagger: 0.025, badge: 'Optics' },
  { id: 'word-swapper-pill', label: 'Word Swapper Pill', category: 'SaaS', granularity: 'word', stagger: 0.04, badge: 'Morph' },
  { id: 'stomp-beat', label: 'Stomp Beat Flash', category: 'Viral', granularity: 'word', stagger: 0.0, badge: 'Hype' },
  { id: 'kinetic-marquee', label: 'Infinite Marquee', category: 'Kinetic', granularity: 'line', stagger: 0.0, badge: 'Ticker' },
  { id: 'variable-weight-wave', label: 'Tracking Breath', category: 'Editorial', granularity: 'char', stagger: 0.035, badge: 'Fluid' },
  { id: 'spotlight-sweep', label: 'Metallic Sweep', category: 'Editorial', granularity: 'line', stagger: 0.05, badge: 'Gloss' },
  { id: 'echo-trail', label: 'Echo Ghost Trail', category: 'Viral', granularity: 'line', stagger: 0.05, badge: 'Stack' },
  { id: 'code-terminal', label: 'Live Code Block', category: 'Tech', granularity: 'char', stagger: 0.02, badge: 'Code' },
  { id: 'highlighter-marker', label: 'Neon Marker', category: 'SaaS', granularity: 'word', stagger: 0.05, badge: 'Swipe' },
  { id: 'chat-bubble-cascade', label: 'Chat Bubbles', category: 'UI Motion', granularity: 'line', stagger: 0.14, badge: 'UI' },
  { id: 'kpi-counter-surge', label: 'KPI Counter Surge', category: 'Data', granularity: 'word', stagger: 0.04, badge: 'Metric' },
  { id: 'split-curtain', label: 'Center Curtain', category: 'Editorial', granularity: 'line', stagger: 0.05, badge: 'Beam' },
  { id: 'gravity-drop', label: 'Gravity Bounce', category: 'Kinetic', granularity: 'char', stagger: 0.032, badge: 'Phys' },
  { id: 'whip-smear', label: 'Whip Smear Snap', category: 'Viral', granularity: 'word', stagger: 0.045, badge: 'Fast' },
  { id: 'arc-orbit', label: 'Curved Arc Orbit', category: '3D Type', granularity: 'char', stagger: 0.025, badge: 'Arc' },
  { id: 'lower-third-broadcast', label: 'Broadcast Chyron', category: 'UI Motion', granularity: 'line', stagger: 0.08, badge: 'TV' },
  { id: 'quote-editorial', label: 'Editorial Quote', category: 'Editorial', granularity: 'word', stagger: 0.045, badge: 'Quote' },
];

export const KINETIC_PRESET_MAP = Object.fromEntries(KINETIC_TEXT_PRESETS.map((p) => [p.id, p]));

// Unknown kinetic presets must NEVER silently become a different animation
// (they used to fall back to Mask Slice Up). Resolve them to 'none' — plain
// fade, no kinetic effect — and warn once per unknown name so a typo or a
// stale preset id is visible instead of silently animating the wrong way.
// Warn-once (module-level set) because this runs per glyph per frame.
const warnedUnknownKineticPresets = new Set();
export function resolveKnownKineticPreset(preset) {
  if (KINETIC_PRESET_MAP[preset]) return preset;
  if (!warnedUnknownKineticPresets.has(preset)) {
    warnedUnknownKineticPresets.add(preset);
    console.warn(
      `[kineticText] Unknown kinetic preset "${preset}" — rendering with no kinetic effect (plain fade).`
    );
  }
  return 'none';
}

const SCRAMBLE_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+<>';

function seededUnit(idx) {
  const x = Math.sin((idx + 1) * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

/**
 * Computes deterministic stagger rank in [0, 1] for unit index `i` out of `total`.
 */
export function computeStaggerRank(i, total, order = 'forward') {
  if (total <= 1) return 0;
  const maxIdx = total - 1;
  if (order === 'reverse') return (maxIdx - i) / maxIdx;
  if (order === 'center') {
    const mid = maxIdx / 2;
    return Math.abs(i - mid) / Math.max(0.5, mid);
  }
  if (order === 'edges') {
    const mid = maxIdx / 2;
    return 1 - Math.abs(i - mid) / Math.max(0.5, mid);
  }
  if (order === 'random') {
    return seededUnit(i * 7 + 3);
  }
  return i / maxIdx;
}

/**
 * Pure deterministic evaluator for a single kinetic unit (glyph, word, or line)
 * at local overlay time `localT` (seconds), returning finite transform metrics.
 * Exported directly for unit tests & Lottie keyframe generation.
 */
export function evaluateKineticUnitState({
  preset = 'mask-slice-up',
  index = 0,
  total = 1,
  localT = 0,
  duration = 3.5,
  inDuration = 0.55,
  stagger = 0.04,
  staggerOrder = 'forward',
  loopMode = 'none',
  outMode = 'none',
  outDuration = 0.35,
  fontSize = 64,
  isTimeline = true,
}) {
  if (!isTimeline) {
    return {
      dx: 0,
      dy: 0,
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      skewX: 0,
      alpha: 1,
      blur: 0,
      clipBottom: 0,
      clipTop: 0,
      chromaticSplit: 0,
      progress: 1,
    };
  }

  const rank = computeStaggerRank(index, total, staggerOrder);
  const maxSpread = Math.min(Math.max(0.12, duration * 0.48), Math.max(0, (total - 1) * stagger));
  const unitStart = rank * maxSpread;
  const unitDur = Math.max(0.14, inDuration);
  const rawIn = Math.max(0, Math.min(1, (localT - unitStart) / unitDur));

  // Unknown preset -> plain fade (see resolveKnownKineticPreset): the generic
  // else branch below is that fade, never another named animation.
  preset = resolveKnownKineticPreset(preset);

  let dx = 0;
  let dy = 0;
  let scaleX = 1;
  let scaleY = 1;
  let rotation = 0;
  let skewX = 0;
  let alpha = 1;
  let blur = 0;
  let clipBottom = 0;
  let clipTop = 0;
  let chromaticSplit = 0;

  if (preset === 'mask-slice-up') {
    const p = evalEasing('outExpo', rawIn);
    dy = (1 - p) * fontSize * 1.15;
    alpha = Math.min(1, rawIn * 3.5);
    clipBottom = 1;
  } else if (preset === 'mask-slice-down') {
    const p = evalEasing('outExpo', rawIn);
    dy = -(1 - p) * fontSize * 1.15;
    alpha = Math.min(1, rawIn * 3.5);
    clipTop = 1;
  } else if (preset === 'elastic-pop') {
    const sp = evalSpring(rawIn, { stiffness: 320, damping: 14, mass: 1 });
    const squash = Math.sin(rawIn * Math.PI) * 0.24 * (1 - rawIn);
    scaleX = Math.max(0.05, sp + squash);
    scaleY = Math.max(0.05, sp - squash * 0.8);
    dy = (1 - sp) * fontSize * 0.45;
    alpha = Math.min(1, rawIn * 4);
  } else if (preset === 'slot-odometer') {
    const p = evalEasing('outQuart', rawIn);
    const loops = 2 + (index % 3);
    const spinRem = (1 - p) * loops;
    dy = -((spinRem % 1) * fontSize * 1.25);
    alpha = Math.min(1, rawIn * 3);
    clipBottom = 1;
  } else if (preset === 'split-flap') {
    const p = evalEasing('outCubic', rawIn);
    scaleY = Math.max(0.08, Math.abs(Math.cos((1 - p) * Math.PI * 0.5)));
    alpha = rawIn > 0.02 ? 1 : 0;
  } else if (preset === '3d-flip-x') {
    const p = evalSpring(rawIn, { stiffness: 220, damping: 18, mass: 1 });
    scaleY = Math.max(0.04, Math.cos((1 - Math.min(1.15, p)) * Math.PI * 0.52));
    dy = (1 - p) * fontSize * 0.35;
    alpha = Math.min(1, rawIn * 3.2);
  } else if (preset === '3d-flip-y') {
    const p = evalSpring(rawIn, { stiffness: 220, damping: 18, mass: 1 });
    scaleX = Math.max(0.04, Math.cos((1 - Math.min(1.15, p)) * Math.PI * 0.52));
    skewX = (1 - p) * -0.22;
    alpha = Math.min(1, rawIn * 3.2);
  } else if (preset === 'glitch-scramble') {
    const p = evalEasing('outCubic', rawIn);
    alpha = rawIn > 0.01 ? Math.min(1, 0.35 + p * 0.65) : 0;
    dx = rawIn > 0.02 && rawIn < 0.85 ? (seededUnit(Math.floor(localT * 30) + index) - 0.5) * fontSize * 0.14 : 0;
    chromaticSplit = rawIn > 0.05 && rawIn < 0.8 ? (1 - p) * fontSize * 0.1 : 0;
  } else if (preset === 'chromatic-punch') {
    const p = evalSpring(rawIn, { stiffness: 380, damping: 18, mass: 0.9 });
    const s = 1.48 - 0.48 * p;
    scaleX = s;
    scaleY = s;
    chromaticSplit = Math.max(0, (1 - rawIn) * fontSize * 0.22);
    alpha = Math.min(1, rawIn * 5);
  } else if (preset === 'blur-focus-sweep') {
    const p = evalEasing('outCubic', rawIn);
    blur = (1 - p) * fontSize * 0.24;
    dy = (1 - p) * fontSize * 0.22;
    scaleX = 1.12 - 0.12 * p;
    scaleY = 1.12 - 0.12 * p;
    alpha = p;
  } else if (preset === 'variable-weight-wave') {
    const p = evalEasing('outCubic', rawIn);
    const wave = Math.sin(localT * 3.4 - index * 0.42);
    scaleX = (0.85 + 0.15 * p) * (1 + wave * 0.08);
    scaleY = (0.85 + 0.15 * p) * (1 - wave * 0.04);
    dy = Math.cos(localT * 3.4 - index * 0.42) * fontSize * 0.06;
    alpha = p;
  } else if (preset === 'gravity-drop') {
    const p = rawIn;
    // Bouncing gravity curve
    let h = 0;
    if (p < 0.52) {
      const u = p / 0.52;
      h = 1 - u * u;
    } else if (p < 0.78) {
      const u = (p - 0.52) / 0.26;
      h = 0.28 * (1 - Math.pow(2 * u - 1, 2));
    } else if (p < 0.94) {
      const u = (p - 0.78) / 0.16;
      h = 0.08 * (1 - Math.pow(2 * u - 1, 2));
    }
    dy = -h * fontSize * 1.45;
    const impact = Math.abs(p - 0.52) < 0.07 ? 1 - Math.abs(p - 0.52) / 0.07 : 0;
    scaleX = 1 + impact * 0.26;
    scaleY = 1 - impact * 0.22;
    alpha = Math.min(1, rawIn * 5);
  } else if (preset === 'mdtbmw-speed-ramp') {
    const p = evalEasing('outBack', rawIn);
    dy = (1 - p) * fontSize * 0.82;
    const sc = 0.84 + 0.16 * p;
    scaleX = sc;
    scaleY = sc;
    rotation = (1 - evalEasing('outExpo', rawIn)) * (index % 2 === 0 ? -0.045 : 0.045);
    alpha = Math.min(1, rawIn * 4.5);
  } else if (preset === 'whip-smear') {
    const p = evalEasing('outExpo', rawIn);
    dx = -(1 - p) * fontSize * 3.2;
    skewX = (1 - p) * 0.42;
    scaleX = 1 + (1 - p) * 0.48;
    chromaticSplit = (1 - p) * fontSize * 0.16;
    alpha = Math.min(1, rawIn * 4);
  } else if (preset === 'highlighter-marker' || preset === 'quote-editorial') {
    const p = evalEasing('outQuart', rawIn);
    dy = (1 - p) * fontSize * 0.32;
    alpha = p;
  } else {
    const p = evalEasing('outCubic', rawIn);
    alpha = p;
    dy = (1 - p) * fontSize * 0.25;
  }

  // Composable Loop / Emphasis Layer
  if (rawIn > 0.45 && loopMode && loopMode !== 'none') {
    const loopBlend = Math.min(1, (rawIn - 0.45) / 0.55);
    const phase = localT * Math.PI * 2;
    if (loopMode === 'wave') {
      dy += Math.sin(phase * 0.85 - index * 0.45) * fontSize * 0.1 * loopBlend;
    } else if (loopMode === 'breathe') {
      const b = Math.sin(phase * 0.55 - index * 0.28) * 0.07 * loopBlend;
      scaleX *= 1 + b;
      scaleY *= 1 + b * 0.6;
    } else if (loopMode === 'pulse') {
      const s = 1 + Math.sin(phase * 1.25) * 0.055 * loopBlend;
      scaleX *= s;
      scaleY *= s;
    } else if (loopMode === 'tremor') {
      const tick = Math.floor(localT * 14);
      dx += (seededUnit(tick * 13 + index) - 0.5) * fontSize * 0.06 * loopBlend;
      dy += (seededUnit(tick * 29 + index) - 0.5) * fontSize * 0.06 * loopBlend;
    } else if (loopMode === 'float') {
      dy += Math.sin(phase * 0.45 + index * 0.3) * fontSize * 0.08 * loopBlend;
      rotation += Math.cos(phase * 0.35 + index * 0.2) * 0.03 * loopBlend;
    }
  }

  // Composable Exit / Out Stack
  const remain = duration - localT;
  if (outMode && outMode !== 'none' && remain < outDuration) {
    const outP = Math.max(0, Math.min(1, 1 - remain / Math.max(0.08, outDuration)));
    const oe = evalEasing('inCubic', outP);
    if (outMode === 'fade') {
      alpha *= 1 - oe;
    } else if (outMode === 'slice-down') {
      dy += oe * fontSize * 1.1;
      alpha *= 1 - oe;
      clipBottom = 1;
    } else if (outMode === 'blur-out') {
      blur += oe * fontSize * 0.26;
      alpha *= 1 - oe;
    } else if (outMode === 'scale-down') {
      const s = 1 - oe * 0.45;
      scaleX *= s;
      scaleY *= s;
      alpha *= 1 - oe;
    } else if (outMode === 'whip-left') {
      dx -= oe * fontSize * 3.0;
      skewX -= oe * 0.35;
      alpha *= 1 - oe;
    } else if (outMode === 'speed-ramp-drop') {
      const backDrop = (2.8 * outP * outP * outP) - (1.8 * outP * outP);
      dy += backDrop * fontSize * 2.2;
      scaleY *= 1 + Math.max(0, backDrop) * 0.18;
      scaleX *= 1 - Math.max(0, backDrop) * 0.06;
      alpha *= 1 - evalEasing('inExpo', Math.max(0, (outP - 0.3) / 0.7));
    }
  }

  return {
    dx,
    dy,
    scaleX,
    scaleY,
    rotation,
    skewX,
    alpha: Math.max(0, Math.min(1, alpha)),
    blur: Math.max(0, blur),
    clipBottom,
    clipTop,
    chromaticSplit,
    progress: rawIn,
  };
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

const LIGHT_CANVAS_FILL_OVERRIDES = {
  'liquid-chrome': ['#09090b', '#52525b', '#18181b', '#71717a', '#09090b'],
  chrome: ['#09090b', '#52525b', '#27272a', '#71717a'],
  silver: ['#18181b', '#52525b', '#71717a', '#27272a'],
  neon: ['#ca8a04', '#16a34a', '#0284c7'],
  gold: ['#78350f', '#d97706', '#b45309', '#92400e'],
};

export function resolveMagicFillStops(fillPresetId, slideBgHex = '#09090B') {
  const fillSpec = FILL_PRESET_MAP[fillPresetId || 'solid'];
  if (!fillSpec || !fillSpec.stops || fillSpec.stops.length < 2) return null;
  if (isLightHex(slideBgHex) && LIGHT_CANVAS_FILL_OVERRIDES[fillSpec.id]) {
    return LIGHT_CANVAS_FILL_OVERRIDES[fillSpec.id];
  }
  return fillSpec.stops;
}

export function resolveSafeSolidInk(ov, slideBgHex = '#FFFFFF') {
  const baseColor = ov.color || '#09090B';
  if (ov.autoContrast !== false && !(ov.bgOpacity > 25)) {
    const cr = computeContrastRatio(baseColor, slideBgHex);
    if (cr < 2.2) {
      return resolveSmartContrastColor(slideBgHex).color;
    }
  }
  return baseColor;
}

export function buildTextFill(ctx, ov, boxW, boxH, { slideBgHex = '#09090B', offsetX = 0, offsetY = 0 } = {}) {
  const stops = resolveMagicFillStops(ov.fillPreset || 'solid', slideBgHex);
  const alphaFrac = Math.max(0.05, Math.min(1, (ov.colorOpacity ?? 100) / 100));
  if (stops && stops.length >= 2) {
    const halfW = Math.max(24, boxW * 0.5);
    const halfH = Math.max(16, boxH * 0.5);
    const g = ctx.createLinearGradient(-offsetX - halfW, -offsetY - halfH, -offsetX + halfW, -offsetY + halfH);
    stops.forEach((st, idx) => {
      g.addColorStop(idx / Math.max(1, stops.length - 1), alphaFrac < 0.99 ? hexToRgba(st, alphaFrac) : st);
    });
    return g;
  }
  const solidHex = resolveSafeSolidInk(ov, slideBgHex);
  return alphaFrac < 0.99 ? hexToRgba(solidHex, alphaFrac) : solidHex;
}

function hexToRgba(hex, alpha = 1) {
  const clean = (hex || '#ffffff').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha))})`;
}

/**
 * Parses Word-Swapper syntax: "Ship [Faster|Smarter|Locally] Today"
 * Fallback: splits last word into rotating showcase synonyms if no brackets present.
 */
export function parseWordSwapperSpec(rawText = '') {
  const txt = String(rawText || 'Ship [Faster|Smarter|Locally]');
  const m = txt.match(/^(.*?)\[([^\]]+)\](.*)$/s);
  if (m) {
    const words = m[2]
      .split(/[|,/]/)
      .map((w) => w.trim())
      .filter(Boolean);
    return {
      prefix: m[1].trim(),
      words: words.length > 0 ? words : ['Faster', 'Smarter', 'Locally'],
      suffix: m[3].trim(),
    };
  }
  const parts = txt.trim().split(/\s+/);
  if (parts.length >= 2) {
    const last = parts.pop();
    return { prefix: parts.join(' '), words: [last, '10x Faster', 'Effortless'], suffix: '' };
  }
  return { prefix: 'Build', words: [txt || 'Faster', 'Smarter', 'Locally'], suffix: '' };
}

/**
 * Animates numeric values inside KPI Counter Surge copy (e.g. "$1.4M ARR", "99.9% Uptime", "10x Speed")
 */
export function formatKpiSurgeText(rawText, progress) {
  const p = evalEasing('outExpo', Math.max(0, Math.min(1, progress)));
  return String(rawText || '99.9% Faster').replace(/(\d[\d,]*\.?\d*)/g, (match) => {
    const hasComma = match.includes(',');
    const decPart = match.split('.')[1];
    const decimals = decPart ? decPart.length : 0;
    const target = parseFloat(match.replace(/,/g, ''));
    if (!Number.isFinite(target)) return match;
    const cur = target * p;
    const formatted = decimals > 0 ? cur.toFixed(decimals) : String(Math.round(cur));
    if (!hasComma) return formatted;
    const [intPart, frac] = formatted.split('.');
    const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return frac !== undefined ? `${withCommas}.${frac}` : withCommas;
  });
}

function tokenizeCodeLine(line) {
  const tokens = [];
  const regex = /(\/\/.*$|'(?:\\.|[^'])*'|"(?:\\.|[^"])*"|\b(?:const|let|var|return|async|await|export|import|from|function|if|else|true|false|new)\b|\b\d+(?:\.\d+)?\b|[{}()[\].,:;=<>+-]+)/g;
  let lastIdx = 0;
  let m;
  while ((m = regex.exec(line)) !== null) {
    if (m.index > lastIdx) {
      tokens.push({ text: line.slice(lastIdx, m.index), color: '#e4e4ec' });
    }
    const tok = m[0];
    let color = '#e4e4ec';
    if (tok.startsWith('//')) color = '#71717a';
    else if (tok.startsWith("'") || tok.startsWith('"')) color = '#4ade80';
    else if (/^\d/.test(tok)) color = '#fbbf24';
    else if (/^(const|let|var|return|async|await|export|import|from|function|if|else|true|false|new)$/.test(tok)) {
      color = '#c084fc';
    } else {
      color = '#38bdf8';
    }
    tokens.push({ text: tok, color });
    lastIdx = regex.lastIndex;
  }
  if (lastIdx < line.length) {
    tokens.push({ text: line.slice(lastIdx), color: '#e4e4ec' });
  }
  return tokens;
}

/**
 * Main Kinetic Typography Canvas Renderer.
 * Called cleanly from compositor.js whenever a text overlay has `kineticPreset` set (non-'none').
 * Returns `{ x, y, w, h }` bounding box for direct canvas click/drag selection!
 */
export function renderKineticTextOverlay({
  ctx,
  ov,
  time,
  w,
  h,
  scaleUnit,
  cx,
  cy,
  isTimeline,
  isExport = false,
  isPlaying = false,
  selectedOverlayId = null,
  slideBgHex = '#FFFFFF',
  perfSkipBlur = false,
  // Dogfood B: keyframed pose values from the compositor's evaluated
  // clip track (keyPose). The kinetic renderer used to read only the
  // static ov.scale/ov.opacity and never ov.blur, so scale/opacity/blur
  // keyframes recorded on the default kinetic text silently did nothing
  // at render time (position keyframes worked — cx/cy already carry
  // keyPose.x/y). keyScale is a FACTOR on ov.scale (same contract as the
  // non-kinetic branch); keyOpacity/keyBlur are absolute, falling back
  // to the static values when no clip keys them.
  // S1 (a): keyRotation is ABSOLUTE degrees (falls back to ov.rotation);
  // keyScaleX/keyScaleY are FACTORS (incl. the static ov.scaleX/Y),
  // applied non-uniformly on top of the uniform baseScale.
  keyScale = null,
  keyOpacity = null,
  keyBlur = null,
  keyRotation = null,
  keyScaleX = null,
  keyScaleY = null,
}) {
  // Unknown preset -> NO kinetic effect (plain fade), with a console warning
  // — never silently substitute a different animation (used to be Mask Slice Up).
  const preset = resolveKnownKineticPreset(ov.kineticPreset || 'mask-slice-up');
  const presetMeta = KINETIC_PRESET_MAP[preset] || KINETIC_PRESET_MAP['none'];
  const start = ov.startTime ?? 0;
  const dur = Math.max(0.25, ov.duration ?? 4);
  const rawLocalT = isTimeline ? Math.max(0, time - start) : dur * 0.55;
  // Prevent newly added / paused-at-startTime text from vanishing into an invisible frame-0 box!
  const pausedAtEntry = isTimeline && !isPlaying && !isExport && rawLocalT < 0.08;
  const effectiveIsTimeline = isTimeline && !pausedAtEntry;
  const localT = effectiveIsTimeline ? rawLocalT : dur * 0.55;
  const inDur = Math.max(0.18, ov.speed ?? 0.55);
  const stagger = ov.kineticStagger ?? presetMeta.stagger ?? 0.04;
  const staggerOrder = ov.kineticOrder || 'forward';
  const granularity = ov.kineticGranularity || presetMeta.granularity || 'char';
  const loopMode = ov.kineticLoop || (ov.emphasis && ov.emphasis !== 'none' ? ov.emphasis : 'none');
  const outMode = ov.kineticOut || (ov.animateOut ? 'fade' : 'none');

  const baseScale = (ov.scale ?? 1) * (keyScale ?? 1);
  const baseAlpha = keyOpacity ?? (ov.opacity ?? 1);
  // Keyframed blur (ov.blur units, same conversion as the non-kinetic
  // branch: blurPx = blur * scaleUnit * 4) adds to the per-character
  // entrance/exit blur below. Falls back to the static ov.blur, which
  // the kinetic renderer previously ignored entirely.
  const keyBlurPx = (keyBlur != null ? keyBlur : (ov.blur || 0)) * scaleUnit * 4;
  // S1 (c): font floor 14 -> 1 canvas px — same fix as the plain
  // compositor branch (see compositor.js): the floor inflated every
  // small kinetic text to 14px and doubled its line height. 1px only
  // guards against a zero/negative size.
  const fontSize = Math.max(1, (ov.fontSize || 74) * scaleUnit);
  const fontWeight = ov.fontWeight || 800;
  const fontStyle = ov.italic ? 'italic' : 'normal';
  const fontStack = FONT_STACK_MAP[ov.fontFamily] || (ov.fontFamily ? `'${ov.fontFamily}', Inter, sans-serif` : FONT_STACK_MAP.Inter);
  const fontStr = `${fontStyle} ${fontWeight} ${fontSize.toFixed(1)}px ${fontStack}`;
  const trackingPx = ((ov.letterSpacing || 0) / 100) * fontSize;
  const lineH = fontSize * (ov.lineHeight || 1.12);
  const accent = ov.accentColor || '#ff0065';

  ctx.save();
  ctx.translate(cx, cy);
  const effRotation = keyRotation ?? ov.rotation ?? 0;
  if (effRotation) ctx.rotate((effRotation * Math.PI) / 180);
  ctx.scale(baseScale * (keyScaleX ?? 1), baseScale * (keyScaleY ?? 1));
  ctx.globalAlpha = Math.max(0, Math.min(1, baseAlpha));
  ctx.font = fontStr;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  // --- SPECIALIZED HIGH-CRAFT KINETIC MODES ---

  // A. STOMP BEAT FLASH (Full-impact rhythmic single-word-at-a-time choreography!)
  if (preset === 'stomp-beat') {
    const words = String(ov.text || 'DESIGN. ANIMATE. SHIP.').trim().split(/\s+/).filter(Boolean);
    const count = Math.max(1, words.length);
    const beatDur = Math.max(0.24, Math.min(0.68, dur / count));
    const idx = isTimeline ? Math.min(count - 1, Math.floor(localT / beatDur)) : 0;
    const beatLocal = isTimeline ? (localT - idx * beatDur) / beatDur : 0.45;
    const punch = evalSpring(Math.min(1, beatLocal * 2.4), { stiffness: 420, damping: 18, mass: 0.85 });
    const s = 1.42 - 0.42 * punch;
    const word = words[idx] || 'SHIP';
    const mw = measureTextCached(ctx, word, fontStr);

    ctx.save();
    ctx.scale(s, s);
    ctx.textAlign = 'center';
    // Subtle chromatic punch on impact frame
    if (beatLocal < 0.22 && isTimeline) {
      const split = (1 - beatLocal / 0.22) * fontSize * 0.14;
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = 'rgba(255, 24, 108, 0.72)';
      ctx.fillText(word, -split, 0);
      ctx.fillStyle = 'rgba(0, 224, 255, 0.72)';
      ctx.fillText(word, split, 0);
      ctx.globalCompositeOperation = 'source-over';
    }
    if (ov.shadow === true) {
      ctx.shadowColor = 'rgba(0,0,0,0.34)';
      ctx.shadowBlur = 18 * scaleUnit;
    }
    ctx.fillStyle = buildTextFill(ctx, ov, mw, fontSize, { slideBgHex });
    ctx.fillText(word, 0, 0);
    ctx.restore();

    ctx.restore();
    const bw = (mw + 40 * scaleUnit) * baseScale;
    const bh = (fontSize * 1.4) * baseScale;
    return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
  }

  // B. WORD SWAPPER MORPHING PILL ("Ship [Faster|Smarter|Locally]")
  if (preset === 'word-swapper-pill') {
    const spec = parseWordSwapperSpec(ov.text);
    const slotDur = Math.max(0.7, dur / Math.max(2, spec.words.length));
    const slotIdx = isTimeline ? Math.floor(localT / slotDur) % spec.words.length : 0;
    const prevIdx = (slotIdx - 1 + spec.words.length) % spec.words.length;
    const slotFrac = isTimeline ? (localT % slotDur) / slotDur : 0.65;
    const transP = evalSpring(Math.min(1, slotFrac / 0.38), { stiffness: 260, damping: 20, mass: 1 });

    const curWord = spec.words[slotIdx];
    const prevWord = spec.words[prevIdx];
    const curW = measureTextCached(ctx, curWord, fontStr);
    const prevW = measureTextCached(ctx, prevWord, fontStr);
    const morphW = prevW + (curW - prevW) * Math.max(0, Math.min(1.15, transP));

    const padX = fontSize * 0.42;
    const padY = fontSize * 0.24;
    const pillW = morphW + padX * 2;
    const pillH = fontSize + padY * 2;
    const gap = fontSize * 0.34;
    const prefW = spec.prefix ? measureTextCached(ctx, spec.prefix, fontStr) : 0;
    const suffW = spec.suffix ? measureTextCached(ctx, spec.suffix, fontStr) : 0;
    const totalW = (prefW ? prefW + gap : 0) + pillW + (suffW ? gap + suffW : 0);

    let xCursor = -totalW / 2;
    ctx.fillStyle = buildTextFill(ctx, ov, totalW, pillH);
    if (spec.prefix) {
      ctx.fillText(spec.prefix, xCursor, 0);
      xCursor += prefW + gap;
    }

    // Glowing spring-morphing pill container
    ctx.save();
    ctx.shadowColor = hexToRgba(accent, 0.45);
    ctx.shadowBlur = 22 * scaleUnit;
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, xCursor, -pillH / 2, pillW, pillH, pillH * 0.32);
    ctx.fill();
    ctx.restore();

    // Clipped vertical word transition inside pill
    ctx.save();
    drawRoundedRect(ctx, xCursor, -pillH / 2, pillW, pillH, pillH * 0.32);
    ctx.clip();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    if (slotFrac < 0.38 && isTimeline && spec.words.length > 1) {
      ctx.globalAlpha = baseAlpha * Math.max(0, 1 - transP * 1.4);
      ctx.fillText(prevWord, xCursor + pillW / 2, -transP * pillH * 0.85);
      ctx.globalAlpha = baseAlpha * Math.min(1, transP * 1.3);
      ctx.fillText(curWord, xCursor + pillW / 2, (1 - transP) * pillH * 0.85);
    } else {
      ctx.fillText(curWord, xCursor + pillW / 2, 0);
    }
    ctx.restore();

    xCursor += pillW + gap;
    if (spec.suffix) {
      ctx.fillStyle = buildTextFill(ctx, ov, totalW, pillH);
      ctx.fillText(spec.suffix, xCursor, 0);
    }

    ctx.restore();
    return {
      x: cx - (totalW / 2) * baseScale,
      y: cy - (pillH / 2) * baseScale,
      w: totalW * baseScale,
      h: pillH * baseScale,
    };
  }

  // C. INFINITE KINETIC MARQUEE RIBBON
  if (preset === 'kinetic-marquee') {
    const phrase = `${String(ov.text || 'LVNROTATE STUDIO').trim()}   ✦   `;
    const phraseW = Math.max(60, measureTextCached(ctx, phrase, fontStr));
    const bandW = w * 1.15;
    const bandH = fontSize * 1.65;
    const speedPx = fontSize * 2.4;
    const offset = isTimeline ? (localT * speedPx) % phraseW : 0;

    ctx.save();
    if (ov.bgOpacity > 0) {
      ctx.fillStyle = hexToRgba(ov.bgColor || '#09090d', (ov.bgOpacity ?? 82) / 100);
      ctx.fillRect(-bandW / 2, -bandH / 2, bandW, bandH);
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = Math.max(1, 1.5 * scaleUnit);
      ctx.beginPath();
      ctx.moveTo(-bandW / 2, -bandH / 2);
      ctx.lineTo(bandW / 2, -bandH / 2);
      ctx.moveTo(-bandW / 2, bandH / 2);
      ctx.lineTo(bandW / 2, bandH / 2);
      ctx.stroke();
    }
    ctx.fillStyle = buildTextFill(ctx, ov, bandW, bandH);
    for (let x = -bandW / 2 - offset - phraseW; x < bandW / 2 + phraseW; x += phraseW) {
      ctx.fillText(phrase, x, 0);
    }
    ctx.restore();

    ctx.restore();
    return {
      x: cx - (w * 0.45) * baseScale,
      y: cy - (bandH / 2) * baseScale,
      w: w * 0.9 * baseScale,
      h: bandH * baseScale,
    };
  }

  // D. LIVE SYNTAX-HIGHLIGHTED CODE TERMINAL BLOCK
  if (preset === 'code-terminal') {
    const codeLines = String(
      ov.text || "const demo = await studio.render({\n  preset: 'kinetic-launch',\n  fps: 60,\n  export: '4K-MP4'\n});"
    ).split('\n');
    const codeSize = Math.max(12, fontSize * 0.42);
    const codeFont = `500 ${codeSize.toFixed(1)}px 'JetBrains Mono', ui-monospace, monospace`;
    ctx.font = codeFont;
    const cLineH = codeSize * 1.55;
    const maxLineW = Math.max(260 * scaleUnit, ...codeLines.map((l) => measureTextCached(ctx, l, codeFont)));
    const padX = 28 * scaleUnit;
    const headerH = 38 * scaleUnit;
    const boxW = maxLineW + padX * 2 + 44 * scaleUnit;
    const boxH = headerH + codeLines.length * cLineH + 30 * scaleUnit;

    const totalChars = codeLines.reduce((acc, l) => acc + l.length + 1, 0);
    const typeProgress = isTimeline ? Math.min(1, localT / Math.max(0.6, dur * 0.72)) : 1;
    let charsBudget = Math.floor(totalChars * evalEasing('outSine', typeProgress));

    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.52)';
    ctx.shadowBlur = 32 * scaleUnit;
    ctx.shadowOffsetY = 14 * scaleUnit;
    ctx.fillStyle = 'rgba(13, 14, 20, 0.94)';
    drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 16 * scaleUnit);
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = Math.max(1, 1.5 * scaleUnit);
    ctx.stroke();

    // Traffic lights bar
    ['#ff5f57', '#febc2e', '#28c840'].forEach((col, i) => {
      ctx.beginPath();
      ctx.arc(-boxW / 2 + 22 * scaleUnit + i * 18 * scaleUnit, -boxH / 2 + headerH / 2, 5.5 * scaleUnit, 0, Math.PI * 2);
      ctx.fillStyle = col;
      ctx.fill();
    });
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.font = `600 ${Math.max(10, 12 * scaleUnit)}px Inter, sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('motion.config.ts', 0, -boxH / 2 + headerH / 2);

    ctx.font = codeFont;
    ctx.textAlign = 'left';
    let caretX = -boxW / 2 + padX + 28 * scaleUnit;
    let caretY = -boxH / 2 + headerH + 16 * scaleUnit;

    codeLines.forEach((line, li) => {
      const ly = -boxH / 2 + headerH + 16 * scaleUnit + li * cLineH;
      // Line number
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      ctx.fillText(String(li + 1).padStart(2, ' '), -boxW / 2 + 16 * scaleUnit, ly);

      if (charsBudget <= 0) return;
      const visibleLine = line.slice(0, charsBudget);
      charsBudget -= line.length + 1;

      const tokens = tokenizeCodeLine(visibleLine);
      let lx = -boxW / 2 + padX + 28 * scaleUnit;
      for (const tok of tokens) {
        ctx.fillStyle = tok.color;
        ctx.fillText(tok.text, lx, ly);
        lx += measureTextCached(ctx, tok.text, codeFont);
      }
      caretX = lx;
      caretY = ly;
    });

    // Blinking terminal caret
    if (!isTimeline || Math.floor(localT * 3.2) % 2 === 0) {
      ctx.fillStyle = accent;
      ctx.fillRect(caretX + 2 * scaleUnit, caretY - codeSize * 0.55, Math.max(2, 3 * scaleUnit), codeSize * 1.15);
    }

    ctx.restore();
    ctx.restore();
    return {
      x: cx - (boxW / 2) * baseScale,
      y: cy - (boxH / 2) * baseScale,
      w: boxW * baseScale,
      h: boxH * baseScale,
    };
  }

  // E. CHAT BUBBLE UI CASCADE (Line-by-line interactive messaging showcase)
  if (preset === 'chat-bubble-cascade') {
    const msgs = String(ov.text || 'Ready to ship the v4 launch?\nDone — exported 4K in 6 seconds!').split('\n').filter(Boolean);
    const bFontSize = Math.max(14, fontSize * 0.44);
    const bFont = `600 ${bFontSize.toFixed(1)}px ${fontStack}`;
    ctx.font = bFont;
    const maxBubbleW = Math.min(w * 0.56, Math.max(240 * scaleUnit, ...msgs.map((m) => measureTextCached(ctx, m, bFont) + 46 * scaleUnit)));
    const bubbleH = bFontSize * 2.15;
    const gapY = 14 * scaleUnit;
    const totalH = msgs.length * bubbleH + (msgs.length - 1) * gapY;

    msgs.forEach((msg, i) => {
      const mStart = i * 0.42;
      const mp = isTimeline ? evalSpring(Math.max(0, Math.min(1, (localT - mStart) / 0.45)), { stiffness: 310, damping: 18 }) : 1;
      if (mp <= 0.01) return;
      const isRight = i % 2 === 1;
      const mw = Math.min(maxBubbleW, measureTextCached(ctx, msg, bFont) + 42 * scaleUnit);
      const bx = isRight ? maxBubbleW / 2 - mw : -maxBubbleW / 2;
      const by = -totalH / 2 + i * (bubbleH + gapY);

      ctx.save();
      ctx.translate(bx + mw / 2, by + bubbleH / 2 + (1 - mp) * 26 * scaleUnit);
      ctx.scale(0.65 + 0.35 * mp, 0.65 + 0.35 * mp);
      ctx.globalAlpha = baseAlpha * Math.min(1, mp * 2.4);
      ctx.fillStyle = isRight ? accent : 'rgba(28, 30, 38, 0.92)';
      drawRoundedRect(ctx, -mw / 2, -bubbleH / 2, mw, bubbleH, bubbleH * 0.44);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.16)';
      ctx.lineWidth = Math.max(1, 1.3 * scaleUnit);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.fillText(msg, 0, 1);
      ctx.restore();
    });

    ctx.restore();
    return {
      x: cx - (maxBubbleW / 2) * baseScale,
      y: cy - (totalH / 2) * baseScale,
      w: maxBubbleW * baseScale,
      h: totalH * baseScale,
    };
  }

  // F. BROADCAST LOWER THIRD CHYRON
  if (preset === 'lower-third-broadcast') {
    const rawLines = String(ov.text || 'LVNROTATE STUDIO\nCinema Motion Engine v4.0').split('\n');
    const title = rawLines[0] || 'LVNROTATE STUDIO';
    const sub = rawLines[1] || 'Cinema Motion Engine';
    const tSize = fontSize * 0.68;
    const sSize = fontSize * 0.38;
    const tFont = `800 ${tSize.toFixed(1)}px ${fontStack}`;
    const sFont = `500 ${sSize.toFixed(1)}px ${fontStack}`;
    ctx.font = tFont;
    const tw = measureTextCached(ctx, title, tFont);
    ctx.font = sFont;
    const sw = measureTextCached(ctx, sub, sFont);

    const pBar = isTimeline ? evalEasing('outExpo', Math.min(1, localT / 0.34)) : 1;
    const pText = isTimeline ? evalEasing('outExpo', Math.max(0, Math.min(1, (localT - 0.14) / 0.46))) : 1;
    const padX = 24 * scaleUnit;
    const boxW = Math.max(tw, sw) + padX * 2 + 16 * scaleUnit;
    const boxH = tSize + sSize + 36 * scaleUnit;

    ctx.save();
    ctx.fillStyle = 'rgba(10, 11, 16, 0.84)';
    drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW * pBar, boxH, 12 * scaleUnit);
    ctx.fill();

    // Accent vertical bar
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, -boxW / 2, -boxH / 2, 6 * scaleUnit, boxH * pBar, 3 * scaleUnit);
    ctx.fill();

    // Clipped sliding copy
    ctx.save();
    ctx.beginPath();
    ctx.rect(-boxW / 2 + 10 * scaleUnit, -boxH / 2, boxW, boxH);
    ctx.clip();
    ctx.globalAlpha = baseAlpha * pText;
    const slideX = -(1 - pText) * 56 * scaleUnit;
    ctx.font = tFont;
    ctx.fillStyle = ov.color || '#ffffff';
    ctx.fillText(title, -boxW / 2 + padX + slideX, -sSize * 0.55);
    ctx.font = sFont;
    ctx.fillStyle = 'rgba(255,255,255,0.72)';
    ctx.fillText(sub, -boxW / 2 + padX + slideX * 1.25, tSize * 0.52);
    ctx.restore();
    ctx.restore();

    ctx.restore();
    return {
      x: cx - (boxW / 2) * baseScale,
      y: cy - (boxH / 2) * baseScale,
      w: boxW * baseScale,
      h: boxH * baseScale,
    };
  }

  // G. CURVED ARC ORBIT TYPOGRAPHY
  if (preset === 'arc-orbit') {
    const chars = Array.from(String(ov.text || 'DESIGNED IN LVNROTATE • '));
    const radius = Math.max(fontSize * 1.8, (ov.arcRadius ?? 180) * scaleUnit);
    const totalAngle = Math.min(Math.PI * 1.85, chars.length * (fontSize * 0.68) / radius);
    const spin = isTimeline ? localT * 0.65 : 0;
    const inP = isTimeline ? evalSpring(Math.min(1, localT / inDur), { stiffness: 220, damping: 20 }) : 1;

    ctx.save();
    ctx.scale(0.65 + 0.35 * inP, 0.65 + 0.35 * inP);
    ctx.globalAlpha = baseAlpha * Math.min(1, inP * 2);
    ctx.textAlign = 'center';
    ctx.fillStyle = buildTextFill(ctx, ov, radius * 2, radius * 2);
    chars.forEach((ch, idx) => {
      const a = -totalAngle / 2 + (idx / Math.max(1, chars.length - 1)) * totalAngle - Math.PI / 2 + spin;
      ctx.save();
      ctx.rotate(a + Math.PI / 2);
      ctx.translate(0, -radius);
      ctx.fillText(ch, 0, 0);
      ctx.restore();
    });
    ctx.restore();

    ctx.restore();
    const box = (radius * 2 + fontSize) * baseScale;
    return { x: cx - box / 2, y: cy - box / 2, w: box, h: box };
  }

  // --- GENERAL PER-GLYPH / PER-WORD / PER-LINE KINETIC ENGINE ---
  const displayRaw = preset === 'kpi-counter-surge'
    ? formatKpiSurgeText(ov.text, isTimeline ? localT / Math.max(0.45, inDur * 1.6) : 1)
    : String(ov.text || 'Kinetic Motion');

  const maxWrapPx = ov.maxWidth ? Math.max(80, ov.maxWidth * scaleUnit) : 0;
  const rawParagraphs = displayRaw.split('\n');
  const lines = [];
  for (const para of rawParagraphs) {
    if (!maxWrapPx) {
      lines.push(para);
      continue;
    }
    const words = para.split(/\s+/);
    let cur = '';
    for (const wd of words) {
      const testLine = cur ? `${cur} ${wd}` : wd;
      if (cur && measureTextCached(ctx, testLine, fontStr) > maxWrapPx) {
        lines.push(cur);
        cur = wd;
      } else {
        cur = testLine;
      }
    }
    lines.push(cur);
  }
  const lineLayouts = lines.map((line) => {
    let units = [];
    if (granularity === 'line') {
      units = [{ text: line, isSpace: false }];
    } else if (granularity === 'word') {
      const parts = line.split(/(\s+)/).filter((p) => p.length > 0);
      units = parts.map((p) => ({ text: p, isSpace: /^\s+$/.test(p) }));
    } else {
      units = Array.from(line).map((ch) => ({ text: ch, isSpace: ch === ' ' }));
    }
    let totalW = 0;
    const measured = units.map((u) => {
      const uw = measureTextCached(ctx, u.text, fontStr) + (u.isSpace ? 0 : trackingPx);
      const item = { ...u, x: totalW, w: uw };
      totalW += uw;
      return item;
    });
    return { line, units: measured, width: Math.max(1, totalW) };
  });

  const maxBlockW = Math.max(60, ...lineLayouts.map((l) => l.width));
  const totalBlockH = lines.length * lineH;
  const padX = fontSize * 0.42;
  const padY = fontSize * 0.28;
  const boxW = maxBlockW + padX * 2;
  const boxH = totalBlockH + padY * 2;

  // Optional pill/card background behind kinetic text
  if ((ov.bgOpacity || 0) > 0) {
    const bgIn = isTimeline ? evalEasing('outExpo', Math.min(1, localT / Math.max(0.18, inDur * 0.7))) : 1;
    ctx.save();
    ctx.globalAlpha = baseAlpha * ((ov.bgOpacity || 0) / 100) * bgIn;
    ctx.fillStyle = ov.bgColor || '#09090d';
    drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, Math.min(28 * scaleUnit, boxH * 0.35));
    ctx.fill();
    ctx.restore();
  }

  // Editorial Quote accent bar / Center Split Curtain divider / Neon Marker Highlight swipe
  if (preset === 'quote-editorial') {
    const barP = isTimeline ? evalEasing('outExpo', Math.min(1, localT / 0.42)) : 1;
    ctx.fillStyle = accent;
    drawRoundedRect(ctx, -maxBlockW / 2 - 22 * scaleUnit, -totalBlockH / 2, 6 * scaleUnit, totalBlockH * barP, 3 * scaleUnit);
    ctx.fill();
  } else if (preset === 'highlighter-marker') {
    const swipeP = isTimeline ? evalEasing('outExpo', Math.max(0, Math.min(1, (localT - 0.1) / 0.55))) : 1;
    ctx.save();
    ctx.fillStyle = hexToRgba(accent, 0.36);
    lines.forEach((_, li) => {
      const ly = -totalBlockH / 2 + li * lineH + lineH * 0.14;
      const lw = lineLayouts[li].width + 18 * scaleUnit;
      drawRoundedRect(ctx, -lw / 2, ly, lw * swipeP, fontSize * 0.86, 8 * scaleUnit);
      ctx.fill();
    });
    ctx.restore();
  } else if (preset === 'split-curtain') {
    const curP = isTimeline ? evalEasing('outExpo', Math.min(1, localT / Math.max(0.28, inDur))) : 1;
    const beamAlpha = isTimeline ? Math.max(0, 1 - curP * 1.15) : 0;
    if (beamAlpha > 0.02) {
      ctx.save();
      ctx.fillStyle = hexToRgba(accent, beamAlpha);
      ctx.shadowColor = accent;
      ctx.shadowBlur = 18 * scaleUnit;
      ctx.fillRect(-2 * scaleUnit, -totalBlockH * 0.65, 4 * scaleUnit, totalBlockH * 1.3);
      ctx.restore();
    }
    ctx.beginPath();
    ctx.rect((-boxW / 2) * curP, -boxH, boxW * curP, boxH * 2);
    ctx.clip();
  }

  // Echo Trail ghost layer rendered behind crisp foreground text
  if (preset === 'echo-trail') {
    const inP = isTimeline ? evalEasing('outExpo', Math.min(1, localT / Math.max(0.32, inDur))) : 1;
    const spread = (1 - inP * 0.65) * fontSize * 0.65;
    for (let e = 3; e >= 1; e--) {
      ctx.save();
      ctx.globalAlpha = baseAlpha * (0.28 / e);
      ctx.strokeStyle = e === 1 ? accent : (ov.color || '#ffffff');
      ctx.lineWidth = Math.max(1.2, 2.2 * scaleUnit);
      lineLayouts.forEach((ll, li) => {
        const ly = -totalBlockH / 2 + (li + 0.5) * lineH;
        const startX = ov.align === 'left' ? -maxBlockW / 2 : ov.align === 'right' ? maxBlockW / 2 - ll.width : -ll.width / 2;
        ctx.strokeText(ll.line, startX, ly + e * spread * 0.42);
      });
      ctx.restore();
    }
  }

  const allAnimUnits = [];
  lineLayouts.forEach((ll) => ll.units.forEach((u) => { if (!u.isSpace) allAnimUnits.push(u); }));
  const totalAnimCount = Math.max(1, allAnimUnits.length);

  let animIndex = 0;
  lineLayouts.forEach((ll, li) => {
    const lineCenterY = -totalBlockH / 2 + (li + 0.5) * lineH;
    const align = ov.align || 'center';
    const startX =
      align === 'left'
        ? -maxBlockW / 2
        : align === 'right'
          ? maxBlockW / 2 - ll.width
          : -ll.width / 2;

    ll.units.forEach((unit) => {
      if (unit.isSpace) return;
      const myIdx = animIndex++;
      const st = evaluateKineticUnitState({
        preset,
        index: myIdx,
        total: totalAnimCount,
        localT,
        duration: dur,
        inDuration: inDur,
        stagger,
        staggerOrder,
        loopMode,
        outMode,
        fontSize,
        isTimeline: effectiveIsTimeline,
      });

      const isSelectedPaused = !isExport && !isPlaying && selectedOverlayId === ov.id;
      const effAlpha = isSelectedPaused ? Math.max(0.38, st.alpha) : st.alpha;
      if (effAlpha <= 0.004) return;
      const ux = startX + unit.x + unit.w / 2;
      const uy = lineCenterY;

      // Determine visible glyph text (for Cipher Scramble)
      let drawStr = unit.text;
      if (preset === 'glitch-scramble' && effectiveIsTimeline && st.progress < 0.92) {
        const tick = Math.floor(localT * 24);
        drawStr = Array.from(unit.text)
          .map((ch, ci) => {
            if (ch === ' ') return ' ';
            const pick = Math.floor(seededUnit(tick * 17 + myIdx * 11 + ci * 7) * SCRAMBLE_ALPHABET.length);
            return SCRAMBLE_ALPHABET[pick];
          })
          .join('');
      }

      ctx.save();
      // Line-level mask clip for slice & odometer reveals (bypass clip when paused at entry)
      if ((st.clipBottom || st.clipTop) && effectiveIsTimeline) {
        ctx.beginPath();
        ctx.rect(ux - unit.w * 0.72, uy - lineH * 0.56, unit.w * 1.44, lineH * 1.12);
        ctx.clip();
      }

      ctx.translate(ux + st.dx, uy + st.dy);
      if (st.rotation) ctx.rotate(st.rotation);
      if (st.skewX) ctx.transform(1, 0, st.skewX, 1, 0, 0);
      ctx.scale(st.scaleX, st.scaleY);
      ctx.globalAlpha = baseAlpha * effAlpha;
      const totalBlurPx = st.blur + keyBlurPx;
      if (totalBlurPx > 0.45 && !perfSkipBlur) {
        ctx.filter = `blur(${Math.min(18, totalBlurPx).toFixed(1)}px)`;
      }

      // Split-Flap mechanical tile card behind each character
      if (preset === 'split-flap') {
        const fw = Math.max(unit.w + fontSize * 0.22, fontSize * 0.72);
        const fh = fontSize * 1.18;
        ctx.fillStyle = '#15161d';
        drawRoundedRect(ctx, -fw / 2, -fh / 2, fw, fh, 8 * scaleUnit);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.14)';
        ctx.lineWidth = Math.max(1, 1.2 * scaleUnit);
        ctx.stroke();
        // Mechanical center split seam
        ctx.fillStyle = 'rgba(0,0,0,0.68)';
        ctx.fillRect(-fw / 2, -1 * scaleUnit, fw, 2 * scaleUnit);
      }

      // Optional drop shadow (STRICT ZERO-SHADOW DEFAULT: only when ov.shadow === true!)
      if (ov.shadow === true && preset !== 'split-flap') {
        ctx.shadowColor = 'rgba(0,0,0,0.32)';
        ctx.shadowBlur = 16 * scaleUnit;
        ctx.shadowOffsetY = 5 * scaleUnit;
      }

      // Chromatic RGB impact split pass
      if (st.chromaticSplit > 0.6) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.fillStyle = 'rgba(255, 24, 108, 0.75)';
        ctx.fillText(drawStr, -unit.w / 2 - st.chromaticSplit, 0);
        ctx.fillStyle = 'rgba(0, 224, 255, 0.75)';
        ctx.fillText(drawStr, -unit.w / 2 + st.chromaticSplit, 0);
        ctx.restore();
      }

      // Main crisp glyph fill & optional outline (glyph-compensated Magic Text Fill!)
      // S1 (b): dashed-outline text mode — hollowText skips the fill
      // (outline only); outlineStyle dashes the stroke via the shared
      // helper. The dash restarts per glyph (each glyph is its own
      // strokeText call), which is the dashed-letter look.
      // S1 (g): inflated balloon letters — the same parametric
      // primitive as the plain path, per glyph unit (each letter is
      // its own balloon). Body colour is the resolved solid ink;
      // magic gradient fills stay on flat text. Hollow/dashed modes
      // do not combine with balloon.
      const isFlux = (ov.fontFamily || '') === 'Flux Variable';
      if (resolveBalloonParams(ov).enabled) {
        const bp = resolveBalloonParams(ov);
        drawBalloonText(ctx, drawStr, -unit.w / 2, 0, {
          fontSize,
          color: resolveSafeSolidInk(ov, slideBgHex),
          edgeColor: (ov.strokeWidth || 0) > 0 ? ov.strokeColor || '#000000' : undefined,
          inflation: bp.inflation,
          depth: bp.depth,
          shading: bp.shading,
        });
        ctx.restore();
        return;
      }
      ctx.fillStyle = buildTextFill(ctx, ov, maxBlockW, totalBlockH, {
        slideBgHex,
        offsetX: ux,
        offsetY: uy,
      });
      if (!ov.hollowText) drawFluxSafeGlyphs(ctx, drawStr, -unit.w / 2, 0, isFlux, fontSize, false);

      if ((ov.strokeWidth || 0) > 0) {
        ctx.shadowBlur = 0;
        ctx.strokeStyle = ov.strokeColor || '#000000';
        ctx.lineWidth = (ov.strokeWidth || 1) * scaleUnit;
        applyStrokeDash(ctx, ov.outlineStyle || 'solid', ov.strokeWidth || 1, scaleUnit);
        drawFluxSafeGlyphs(ctx, drawStr, -unit.w / 2, 0, isFlux, fontSize, true);
        ctx.setLineDash([]);
      }

      ctx.restore();
    });
  });

  // Metallic Spotlight Specular Sweep Overlay
  if ((preset === 'spotlight-sweep' || loopMode === 'shimmer') && (isTimeline || isExport)) {
    const sweepPos = ((localT * 0.72) % 1.8) - 0.4;
    const sx = -maxBlockW * 0.65 + sweepPos * maxBlockW * 1.4;
    ctx.save();
    ctx.globalCompositeOperation = 'source-atop';
    const sg = ctx.createLinearGradient(sx - fontSize, -totalBlockH / 2, sx + fontSize, totalBlockH / 2);
    sg.addColorStop(0, 'rgba(255,255,255,0)');
    sg.addColorStop(0.5, 'rgba(255,255,255,0.48)');
    sg.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(-boxW / 2, -boxH / 2, boxW, boxH);
    ctx.restore();
  }

  ctx.restore();
  return {
    x: cx - (boxW / 2) * baseScale * (keyScaleX ?? 1),
    y: cy - (boxH / 2) * baseScale * (keyScaleY ?? 1),
    w: boxW * baseScale * (keyScaleX ?? 1),
    h: boxH * baseScale * (keyScaleY ?? 1),
  };
}
