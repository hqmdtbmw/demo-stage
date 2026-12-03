/**
 * LvnRotate v6.1 WCAG 2.1 Local Pixel Auto-Contrast & Smart Brand Ink Solver
 * Samples the actual backdrop color/pixels beneath any newly placed Text, Shape,
 * SVG, or Card and automatically chooses the highest-contrast Project Brand color
 * (guaranteeing CR >= 4.5:1) so elements NEVER disappear against bad-contrast backgrounds.
 */

import { MINIMAL_SURFACE_MAP } from '../data/designSystemsRegistry';

export function isLightHex(hex = '#FFFFFF') {
  return computeRelativeLuminance(parseCssColorToRgb(hex)) > 0.48;
}

export function parseCssColorToRgb(input) {
  if (!input || typeof input !== 'string') return { r: 255, g: 255, b: 255 };
  const s = input.trim();

  if (s.startsWith('#')) {
    const clean = s.slice(1);
    const full =
      clean.length === 3
        ? clean
            .split('')
            .map((c) => c + c)
            .join('')
        : clean.slice(0, 6).padEnd(6, '0');
    const n = parseInt(full, 16);
    if (!Number.isFinite(n)) return { r: 255, g: 255, b: 255 };
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
  }

  const m = s.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
  if (m) {
    return {
      r: Math.max(0, Math.min(255, Number(m[1]) || 0)),
      g: Math.max(0, Math.min(255, Number(m[2]) || 0)),
      b: Math.max(0, Math.min(255, Number(m[3]) || 0)),
    };
  }
  return { r: 255, g: 255, b: 255 };
}

/**
 * WCAG 2.1 Relative Luminance L in [0, 1].
 */
export function computeRelativeLuminance({ r, g, b }) {
  const lin = (v) => {
    const c = Math.max(0, Math.min(255, v)) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

/**
 * WCAG 2.1 Contrast Ratio in [1, 21].
 */
export function computeContrastRatio(colorA, colorB) {
  const rgbA = typeof colorA === 'string' ? parseCssColorToRgb(colorA) : colorA;
  const rgbB = typeof colorB === 'string' ? parseCssColorToRgb(colorB) : colorB;
  const l1 = computeRelativeLuminance(rgbA);
  const l2 = computeRelativeLuminance(rgbB);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Fast 9-point local pixel sampler around (cx, cy) on a 2D Canvas.
 * Falls back cleanly to slide background hex when canvas isn't available (e.g. Node tests).
 */
export function sampleLocalBackdropRgb(canvas, cx, cy, fallbackBgHex = '#FFFFFF') {
  if (!canvas || typeof canvas.getContext !== 'function' || canvas.width < 4 || canvas.height < 4) {
    return parseCssColorToRgb(fallbackBgHex);
  }
  try {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return parseCssColorToRgb(fallbackBgHex);
    const w = canvas.width;
    const h = canvas.height;
    const offsets = [-24, 0, 24];
    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    let count = 0;
    for (const ox of offsets) {
      for (const oy of offsets) {
        const px = Math.max(0, Math.min(w - 1, Math.round(cx + ox)));
        const py = Math.max(0, Math.min(h - 1, Math.round(cy + oy)));
        const data = ctx.getImageData(px, py, 1, 1).data;
        if (data[3] > 20) {
          rSum += data[0];
          gSum += data[1];
          bSum += data[2];
          count++;
        }
      }
    }
    if (count === 0) return parseCssColorToRgb(fallbackBgHex);
    return {
      r: Math.round(rSum / count),
      g: Math.round(gSum / count),
      b: Math.round(bSum / count),
    };
  } catch {
    return parseCssColorToRgb(fallbackBgHex);
  }
}

/**
 * Resolves the best high-contrast brand ink color for a given backdrop RGB/hex
 * and Project Design System. Guarantees CR >= minRatio (4.5 default) whenever possible.
 */
export function resolveSmartContrastColor(backdropRgbOrHex, designSystem = null, { preferAccent = false, minRatio = 4.5 } = {}) {
  const bgRgb = typeof backdropRgbOrHex === 'string' ? parseCssColorToRgb(backdropRgbOrHex) : backdropRgbOrHex || { r: 255, g: 255, b: 255 };
  const pal = designSystem?.palette || designSystem || {};

  const candidates = preferAccent
    ? [pal.accent, pal.accentAlt, pal.inkPrimary, pal.inkInverse, '#09090B', '#FFFFFF']
    : [pal.inkPrimary, pal.inkInverse, pal.accent, '#09090B', '#FFFFFF'];

  const unique = Array.from(new Set(candidates.filter((c) => typeof c === 'string' && c.startsWith('#'))));

  let bestColor = '#09090B';
  let bestRatio = 0;
  for (const hex of unique) {
    const cr = computeContrastRatio(hex, bgRgb);
    if (cr >= minRatio) {
      return { color: hex, hex, contrastRatio: Number(cr.toFixed(2)), adjusted: hex !== unique[0] };
    }
    if (cr > bestRatio) {
      bestRatio = cr;
      bestColor = hex;
    }
  }
  return { color: bestColor, hex: bestColor, contrastRatio: Number(bestRatio.toFixed(2)), adjusted: true };
}

/**
 * Estimates backdrop hex for a slide (surface map -> solid color -> wallpaper hint -> fallback)
 * so auto-contrast NEVER misreads a white surface as dark (or vice versa).
 */
export function estimateSlideBackdropHex(slide) {
  const bg = slide?.background || {};
  if (bg.type === 'surface' && bg.surfaceId && MINIMAL_SURFACE_MAP[bg.surfaceId]) {
    return MINIMAL_SURFACE_MAP[bg.surfaceId].bg;
  }
  if (bg.type === 'color') {
    if (bg.surfaceId && MINIMAL_SURFACE_MAP[bg.surfaceId] && !bg.color) {
      return MINIMAL_SURFACE_MAP[bg.surfaceId].bg;
    }
    return bg.color || '#FFFFFF';
  }
  if (bg.type === 'greenscreen') return '#00FF00';
  if (bg.type === 'transparent') return '#FFFFFF';
  if (bg.type === 'image') {
    const wp = String(bg.wallpaperId || '').toLowerCase();
    if (wp.includes('light') || wp.includes('white') || wp.includes('paper') || wp.includes('cream') || wp.includes('alabaster') || wp.includes('pastel')) {
      return '#F4F5F7';
    }
    return bg.color && bg.color !== '#FFFFFF' ? bg.color : '#0F111A';
  }
  if (bg.type === 'shader' || bg.type === 'video') {
    return bg.color && bg.color !== '#FFFFFF' ? bg.color : '#0F111A';
  }
  return '#FFFFFF';
}
