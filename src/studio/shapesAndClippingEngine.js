/**
 * DemoPage v5.0 Advanced Vector Shapes, Animated Clipping Masks & Minimal Surfaces Engine
 * - 14 procedural clipping mask geometries (can wrap any uploaded image/video or standalone graphic)
 * - 20 motion-graphic feature shapes tailored across all 7 Design Systems
 * - Outline Draw, Ink Splash, Sharp Mechanical, Squash-Pop, Morph Breathe & Whiteboard Roughify
 * - 9 Flat Minimal Architectural Surface renderers (zero gradients!)
 * - STRICT zero-shadow default unless `ov.shadow === true`.
 */

import { evalEasing, evalSpring } from './easing';
import { computeContrastRatio } from './contrastEngine';
import { MINIMAL_SURFACE_MAP } from '../data/designSystemsRegistry';

export const CLIPPING_MASK_SHAPES = [
  { id: 'none', label: 'No Clip Mask' },
  { id: 'circle', label: 'Circle' },
  { id: 'squircle', label: 'Squircle' },
  { id: 'arch-portal', label: 'Editorial Arch' },
  { id: 'pill', label: 'Pill Window' },
  { id: 'sharp-diagonal', label: 'Sharp Slash' },
  { id: 'brutalist-notch', label: 'Brutalist Cut' },
  { id: 'hexagon', label: 'Hexagon' },
  { id: 'starburst', label: 'Starburst' },
  { id: 'blob-morph', label: 'Morphing Blob' },
  { id: 'diamond', label: 'Diamond' },
  { id: 'window-frame', label: 'Frame Cutout' },
  { id: 'split-stripes', label: 'Venetian Slats' },
  { id: 'heart-badge', label: 'Organic Badge' },
];

export const FEATURE_SHAPES_CATALOG = [
  { id: 'sharp-rect', name: 'Sharp Box (0px)', designStyle: 'brutalist', category: 'Geometric' },
  { id: 'crisp-card', name: 'Hairline Card', designStyle: 'minimal-flat', category: 'Geometric' },
  { id: 'circle', name: 'Clean Ring', designStyle: 'minimal-flat', category: 'Geometric' },
  { id: 'squircle', name: 'Squircle Frame', designStyle: 'minimal-flat', category: 'Geometric' },
  { id: 'arch-portal', name: 'Editorial Arch', designStyle: 'swiss-editorial', category: 'Editorial' },
  { id: 'tech-brackets', name: 'Tech Brackets [ ]', designStyle: 'tech-graphics', category: 'Tech' },
  { id: 'crosshair', name: 'Telemetry Crosshair', designStyle: 'tech-graphics', category: 'Tech' },
  { id: 'brutalist-notch', name: 'Brutalist Cutout', designStyle: 'brutalist', category: 'Brutalist' },
  { id: 'sharp-diagonal', name: 'Diagonal Slash', designStyle: 'brutalist', category: 'Brutalist' },
  { id: 'starburst', name: 'Kinetic Starburst', designStyle: 'playful', category: 'Playful' },
  { id: 'blob-morph', name: 'Morphing Blob', designStyle: 'playful', category: 'Playful' },
  { id: 'speech-bubble', name: 'Speech Bubble', designStyle: 'playful', category: 'Playful' },
  { id: 'ink-splash', name: 'Splash Burst', designStyle: 'playful', category: 'Playful' },
  { id: 'wavy-divider', name: 'Wavy Accent Line', designStyle: 'swiss-editorial', category: 'Lines' },
  { id: 'step-arrow', name: 'Sharp Step Arrow', designStyle: 'tech-graphics', category: 'Lines' },
  { id: 'hand-circle', name: 'Hand-Drawn Circle', designStyle: 'whiteboard', category: 'Whiteboard' },
  { id: 'hand-underline', name: 'Hand Underline', designStyle: 'whiteboard', category: 'Whiteboard' },
  { id: 'hand-arrow', name: 'Hand Sketch Arrow', designStyle: 'whiteboard', category: 'Whiteboard' },
  { id: 'hexagon', name: 'Tech Hexagon', designStyle: 'tech-graphics', category: 'Geometric' },
  { id: 'diamond', name: 'Sharp Diamond', designStyle: 'swiss-editorial', category: 'Geometric' },
  { id: 'curved-wave-ribbon', name: 'Curved Wave Ribbon', designStyle: 'minimal-flat', category: 'Backdrop' },
  { id: 'curved-beam-stripe', name: 'Curved Studio Stripe', designStyle: 'minimal-flat', category: 'Backdrop' },
  { id: 'radial-glow-orb', name: 'Ambient Studio Halo', designStyle: 'minimal-flat', category: 'Backdrop' },
];

function shiftHexColor(hex, delta = 0) {
  const clean = String(hex || '#03286A').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full.slice(0, 6), 16);
  const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + delta));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + delta));
  const b = Math.max(0, Math.min(255, (num & 255) + delta));
  return `rgb(${r}, ${g}, ${b})`;
}

function hexLuminance(hex) {
  const clean = String(hex || '#03286A').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full.slice(0, 6), 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
}

function hexToRgbaSafe(hex, alpha = 1) {
  const clean = String(hex || '#F6B800').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full.slice(0, 6), 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha))})`;
}

export function applyStrokeDash(ctx, borderStyle = 'solid', strokeWidth = 2, scaleUnit = 1) {
  const sw = Math.max(1, strokeWidth * scaleUnit);
  if (borderStyle === 'dashed') ctx.setLineDash([sw * 4, sw * 2.6]);
  else if (borderStyle === 'dotted') ctx.setLineDash([sw * 1.1, sw * 2.4]);
  else ctx.setLineDash([]);
}

/**
 * Draws any flat, zero-gradient Minimal Architectural Surface onto `ctx`.
 */
export function drawMinimalSurface(ctx, surfaceId = 'pure-white', overrideBg = null, w = 800, h = 600) {
  const spec = MINIMAL_SURFACE_MAP[surfaceId] || MINIMAL_SURFACE_MAP['pure-white'];
  const bg = overrideBg || spec.bg || '#FFFFFF';
  const unit = Math.min(w, h) / 1000;

  ctx.save();
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  const pat = spec.pattern || 'solid';
  if (pat === 'firstbank-navy' || pat === 'firstbank-porcelain') {
    // 100% Dynamic User-Recolorable Studio Backdrop (adapts radial depth + dot-grid to ANY chosen bg color!)
    // Decorative stripes, waves & ambient halos live as clickable, editable behind-3D shape layers!
    const lum = hexLuminance(bg);
    const isDarkBg = lum < 0.48;
    const rg = ctx.createRadialGradient(
      w * 0.5,
      h * (isDarkBg ? 0.44 : 0.28),
      0,
      w * 0.5,
      h * (isDarkBg ? 0.44 : 0.38),
      Math.max(w, h) * 0.78
    );
    rg.addColorStop(0, shiftHexColor(bg, isDarkBg ? 22 : 16));
    rg.addColorStop(0.5, bg);
    rg.addColorStop(1, shiftHexColor(bg, isDarkBg ? -26 : -20));
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);

    // Subtle adaptive architectural dot-grid (automatically contrasts with ANY user background color!)
    const step = Math.max(44, Math.round(78 * unit));
    ctx.strokeStyle = isDarkBg ? 'rgba(255,255,255,0.05)' : 'rgba(3,40,106,0.045)';
    ctx.lineWidth = Math.max(1, unit * 0.9);
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();

    ctx.fillStyle = isDarkBg ? 'rgba(255,255,255,0.13)' : 'rgba(3,40,106,0.12)';
    const dotR = Math.max(1.1, 1.45 * unit);
    for (let y = step; y < h; y += step) {
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pat === 'grid' || pat === 'crossgrid') {
    const step = Math.max(24, Math.round(48 * unit));
    ctx.strokeStyle = spec.line || 'rgba(9,9,11,0.08)';
    ctx.lineWidth = Math.max(1, unit);
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x + 0.5, 0);
      ctx.lineTo(x + 0.5, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y + 0.5);
      ctx.lineTo(w, y + 0.5);
    }
    ctx.stroke();

    if (pat === 'crossgrid') {
      const plus = Math.max(3, 5 * unit);
      ctx.strokeStyle = 'rgba(148,163,184,0.28)';
      ctx.beginPath();
      for (let x = step * 2; x < w; x += step * 2) {
        for (let y = step * 2; y < h; y += step * 2) {
          ctx.moveTo(x - plus, y);
          ctx.lineTo(x + plus, y);
          ctx.moveTo(x, y - plus);
          ctx.lineTo(x, y + plus);
        }
      }
      ctx.stroke();
    }
  } else if (pat === 'dots') {
    const step = Math.max(20, Math.round(32 * unit));
    const r = Math.max(1, 1.45 * unit);
    ctx.fillStyle = spec.line || 'rgba(9,9,11,0.16)';
    for (let y = step; y < h; y += step) {
      for (let x = step; x < w; x += step) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (pat === 'rules') {
    const margin = Math.max(24, Math.round(42 * unit));
    ctx.strokeStyle = spec.line || 'rgba(9,9,11,0.14)';
    ctx.lineWidth = Math.max(1.2, 1.6 * unit);
    ctx.strokeRect(margin, margin, w - margin * 2, h - margin * 2);
  } else if (pat === 'split') {
    ctx.fillStyle = spec.line || '#ECE9DF';
    ctx.fillRect(w * 0.5, 0, w * 0.5, h);
  } else if (pat === 'whiteboard') {
    // Subtle crisp whiteboard border frame + light alignment registration marks
    const m = Math.max(18, Math.round(28 * unit));
    ctx.strokeStyle = spec.line || 'rgba(15,23,42,0.06)';
    ctx.lineWidth = Math.max(1, unit);
    ctx.strokeRect(m, m, w - m * 2, h - m * 2);
  }

  ctx.restore();
}

/**
 * Builds a closed Canvas2D clipping/vector path centered at (0, 0) within [-bw/2, bw/2] x [-bh/2, bh/2].
 * Supports live morphing time parameter for `blob-morph` and `starburst`.
 */
export function buildClipShapePath(ctx, shapeId, bw, bh, time = 0, cornerRadius = 8) {
  const hw = bw / 2;
  const hh = bh / 2;
  const minR = Math.min(hw, hh);

  ctx.beginPath();
  if (shapeId === 'circle') {
    ctx.arc(0, 0, minR, 0, Math.PI * 2);
    ctx.closePath();
    return;
  }
  if (shapeId === 'squircle') {
    const r = minR * 0.56;
    ctx.moveTo(-hw + r, -hh);
    ctx.bezierCurveTo(hw - r, -hh, hw, -hh, hw, -hh + r);
    ctx.bezierCurveTo(hw, hh - r, hw, hh, hw - r, hh);
    ctx.bezierCurveTo(-hw + r, hh, -hw, hh, -hw, hh - r);
    ctx.bezierCurveTo(-hw, -hh + r, -hw, -hh, -hw + r, -hh);
    ctx.closePath();
    return;
  }
  if (shapeId === 'pill') {
    const r = Math.min(hw, hh);
    ctx.roundRect(-hw, -hh, bw, bh, r);
    return;
  }
  if (shapeId === 'arch-portal') {
    const r = hw;
    ctx.moveTo(-hw, hh);
    ctx.lineTo(-hw, -hh + r);
    ctx.arc(0, -hh + r, r, Math.PI, 0, false);
    ctx.lineTo(hw, hh);
    ctx.closePath();
    return;
  }
  if (shapeId === 'sharp-diagonal') {
    const cut = bw * 0.16;
    ctx.moveTo(-hw + cut, -hh);
    ctx.lineTo(hw, -hh);
    ctx.lineTo(hw - cut, hh);
    ctx.lineTo(-hw, hh);
    ctx.closePath();
    return;
  }
  if (shapeId === 'brutalist-notch') {
    const c = Math.min(bw, bh) * 0.18;
    ctx.moveTo(-hw + c, -hh);
    ctx.lineTo(hw, -hh);
    ctx.lineTo(hw, hh - c);
    ctx.lineTo(hw - c, hh);
    ctx.lineTo(-hw, hh);
    ctx.lineTo(-hw, -hh + c);
    ctx.closePath();
    return;
  }
  if (shapeId === 'hexagon') {
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3 - Math.PI / 6;
      const px = Math.cos(a) * hw;
      const py = Math.sin(a) * hh;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    return;
  }
  if (shapeId === 'diamond') {
    ctx.moveTo(0, -hh);
    ctx.lineTo(hw, 0);
    ctx.lineTo(0, hh);
    ctx.lineTo(-hw, 0);
    ctx.closePath();
    return;
  }
  if (shapeId === 'starburst') {
    const spikes = 12;
    const spin = time * 0.35;
    for (let i = 0; i < spikes * 2; i++) {
      const rad = i % 2 === 0 ? minR : minR * 0.72;
      const a = (i * Math.PI) / spikes + spin;
      const px = Math.cos(a) * rad;
      const py = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    return;
  }
  if (shapeId === 'blob-morph') {
    const pts = 48;
    for (let i = 0; i <= pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const wave =
        1 +
        0.11 * Math.sin(a * 3 + time * 1.6) +
        0.07 * Math.cos(a * 5 - time * 1.15);
      const px = Math.cos(a) * hw * 0.88 * wave;
      const py = Math.sin(a) * hh * 0.88 * wave;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    return;
  }
  if (shapeId === 'heart-badge') {
    const pts = 36;
    for (let i = 0; i <= pts; i++) {
      const a = (i / pts) * Math.PI * 2;
      const lobe = 1 + 0.14 * Math.cos(a * 4);
      const px = Math.cos(a) * minR * 0.88 * lobe;
      const py = Math.sin(a) * minR * 0.88 * lobe;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    return;
  }
  if (shapeId === 'split-stripes') {
    const slats = 4;
    const gap = bh * 0.05;
    const sh = (bh - gap * (slats - 1)) / slats;
    for (let i = 0; i < slats; i++) {
      const sy = -hh + i * (sh + gap);
      ctx.rect(-hw, sy, bw, sh);
    }
    return;
  }
  if (shapeId === 'window-frame') {
    const r = Math.min(minR * 0.24, Math.max(4, cornerRadius));
    ctx.roundRect(-hw, -hh, bw, bh, r);
    return;
  }

  // Default crisp/sharp rectangle
  const rr = Math.max(0, Math.min(minR, cornerRadius));
  if (rr <= 0.5) ctx.rect(-hw, -hh, bw, bh);
  else ctx.roundRect(-hw, -hh, bw, bh, rr);
}

/**
 * Renders any v5.0 Motion Shape / Clipping Feature Shape layer onto `ctx`.
 * Returns exact `{ x, y, w, h }` bounding box for 8-handle direct manipulation!
 */
export function drawMotionShapeLayer({
  ctx,
  ov,
  time,
  scaleUnit,
  cx,
  cy,
  isTimeline,
  animScale,
  animAlpha,
  getCachedImageFn,
  slideBgHex = null,
}) {
  const start = ov.startTime ?? 0;
  const dur = Math.max(0.25, ov.duration ?? 4);
  const localT = isTimeline ? Math.max(0, time - start) : dur * 0.6;
  const speed = Math.max(0.2, ov.speed ?? 0.85);
  const rawP = isTimeline ? Math.max(0, Math.min(1, localT / speed)) : 1;

  // Plan 2: animScale/animAlpha arrive from the compositor's clip evaluation
  // (ov.scale x keyPose.scale); without them a scale/opacity keyframe on a
  // shape was silently ignored. They already include ov.scale/ov.opacity,
  // so they replace the static reads instead of multiplying them.
  const baseScale = animScale ?? (ov.scale ?? 1);
  // Engine fix (Plan 2 re-verification, 3 Dec 2026): the old 36/28px floors
  // silently inflated every small shape (a boxW-22 flag dot specifies ~10
  // canvas px, rendered floored to 36px ≈ 76 design px). bw/bh are never
  // divisors in this renderer, so the only guard needed is against a
  // zero/negative size; selection keeps its own hit slop in the compositor.
  const bw = Math.max(1, (ov.boxW ?? 260) * scaleUnit * baseScale);
  const bh = Math.max(1, (ov.boxH ?? 180) * scaleUnit * baseScale);
  const animStyle = ov.animStyle || 'outline-draw';
  let strokeCol = ov.strokeColor || '#09090B';
  if (ov.autoContrast !== false && slideBgHex && computeContrastRatio(strokeCol, slideBgHex) < 3.2) {
    strokeCol = computeContrastRatio('#09090B', slideBgHex) >= computeContrastRatio('#FFFFFF', slideBgHex) ? '#09090B' : '#FFFFFF';
  }
  const strokeW = Math.max(0, (ov.strokeWidth ?? 2) * scaleUnit);
  const fillOpacity = Math.max(0, Math.min(1, (ov.fillOpacity ?? 0) / 100));
  const cornerR = (ov.cornerRadius ?? 6) * scaleUnit * baseScale;
  const rotRad = ((ov.rotation || 0) * Math.PI) / 180;

  let sx = 1;
  let sy = 1;
  let alpha = animAlpha ?? (ov.opacity ?? 1);
  let drawTrim = 1;

  if (isTimeline) {
    if (animStyle === 'squash-pop') {
      const sp = evalSpring(rawP, { stiffness: 320, damping: 14 });
      const sq = Math.sin(rawP * Math.PI * 2) * 0.22 * (1 - rawP);
      sx = Math.max(0.05, sp + sq);
      sy = Math.max(0.05, sp / Math.max(0.65, 1 + sq));
      alpha *= Math.min(1, rawP * 4);
    } else if (animStyle === 'sharp-mechanical') {
      const stepped = Math.floor(rawP * 8) / 8;
      const p = evalEasing('outExpo', stepped);
      sx = 0.72 + 0.28 * p;
      sy = 0.72 + 0.28 * p;
      alpha *= p > 0.05 ? 1 : 0;
    } else if (animStyle === 'outline-draw' || animStyle === 'whiteboard-draw' || animStyle === 'ink-splash') {
      drawTrim = evalEasing('outCubic', rawP);
      alpha *= Math.min(1, rawP * 5);
    } else if (animStyle === 'morph-breathe') {
      const p = evalEasing('outQuart', rawP);
      const breathe = 1 + Math.sin(localT * 2.4) * 0.04;
      sx = p * breathe;
      sy = p * (2 - breathe);
      alpha *= p;
    }
  }

  ctx.save();
  ctx.translate(cx, cy);
  if (rotRad) ctx.rotate(rotRad);
  ctx.scale(sx, sy);
  ctx.globalAlpha = Math.max(0, Math.min(1, alpha));

  // STRICT ZERO-SHADOW DEFAULT: shadow ONLY applied when user explicitly enabled ov.shadow === true!
  if (ov.shadow === true) {
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 18 * scaleUnit;
    ctx.shadowOffsetY = 8 * scaleUnit;
  }

  const shapeId = ov.shapeId || 'sharp-rect';
  const hw = bw / 2;
  const hh = bh / 2;

  // Special non-closed / architectural feature shapes
  if (shapeId === 'curved-wave-ribbon') {
    const col = ov.fillColor && ov.fillColor !== 'transparent' ? ov.fillColor : strokeCol;
    const fOp = fillOpacity > 0 ? fillOpacity : 0.26;
    const wg = ctx.createLinearGradient(0, -hh, 0, hh);
    wg.addColorStop(0, hexToRgbaSafe(col, fOp));
    wg.addColorStop(1, hexToRgbaSafe(col, 0));
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(-hw, -hh * 0.12);
    ctx.bezierCurveTo(-hw * 0.35, -hh * 0.95, hw * 0.35, hh * 0.48, hw, -hh * 0.42);
    ctx.lineTo(hw, hh);
    ctx.lineTo(-hw, hh);
    ctx.closePath();
    ctx.fill();
  } else if (shapeId === 'curved-beam-stripe') {
    const col = ov.fillColor && ov.fillColor !== 'transparent' ? ov.fillColor : strokeCol;
    const fOp = fillOpacity > 0 ? fillOpacity : 0.16;
    ctx.strokeStyle = hexToRgbaSafe(col, fOp);
    ctx.lineWidth = Math.max(16 * scaleUnit, Math.min(bw, bh) * 0.44);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-hw * 0.9, hh * 0.35);
    ctx.bezierCurveTo(-hw * 0.25, -hh * 0.42, hw * 0.28, hh * 0.46, hw * 0.9, -hh * 0.32);
    ctx.stroke();
  } else if (shapeId === 'radial-glow-orb') {
    const col = ov.fillColor && ov.fillColor !== 'transparent' ? ov.fillColor : strokeCol;
    const fOp = fillOpacity > 0 ? fillOpacity : 0.18;
    const rad = Math.max(10, Math.min(hw, hh));
    const rg = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
    rg.addColorStop(0, hexToRgbaSafe(col, fOp));
    rg.addColorStop(0.48, hexToRgbaSafe(col, fOp * 0.3));
    rg.addColorStop(1, hexToRgbaSafe(col, 0));
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.fill();
  } else if (shapeId === 'tech-brackets') {
    const leg = Math.min(bw, bh) * 0.22 * drawTrim;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.5, strokeW);
    ctx.lineCap = 'square';
    ctx.beginPath();
    // 4 architectural corner brackets
    ctx.moveTo(-hw, -hh + leg); ctx.lineTo(-hw, -hh); ctx.lineTo(-hw + leg, -hh);
    ctx.moveTo(hw - leg, -hh); ctx.lineTo(hw, -hh); ctx.lineTo(hw, -hh + leg);
    ctx.moveTo(hw, hh - leg); ctx.lineTo(hw, hh); ctx.lineTo(hw - leg, hh);
    ctx.moveTo(-hw + leg, hh); ctx.lineTo(-hw, hh); ctx.lineTo(-hw, hh - leg);
    ctx.stroke();
  } else if (shapeId === 'crosshair') {
    const r = Math.min(hw, hh) * 0.62 * drawTrim;
    const tick = r * 0.45;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(1.2, strokeW);
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(2, r), 0, Math.PI * 2 * drawTrim);
    ctx.moveTo(-r - tick, 0); ctx.lineTo(-r * 0.35, 0);
    ctx.moveTo(r * 0.35, 0); ctx.lineTo(r + tick, 0);
    ctx.moveTo(0, -r - tick); ctx.lineTo(0, -r * 0.35);
    ctx.moveTo(0, r * 0.35); ctx.lineTo(0, r + tick);
    ctx.stroke();
  } else if (shapeId === 'wavy-divider' || shapeId === 'hand-underline') {
    const pts = 42;
    const maxI = Math.max(1, Math.round(pts * drawTrim));
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(2, strokeW);
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let i = 0; i <= maxI; i++) {
      const u = i / pts;
      const px = -hw + u * bw;
      const py =
        shapeId === 'wavy-divider'
          ? Math.sin(u * Math.PI * 6 + (isTimeline ? localT * 2.5 : 0)) * (bh * 0.16)
          : Math.sin(u * Math.PI) * (-bh * 0.14) + Math.sin(u * 13) * 2 * scaleUnit;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  } else if (shapeId === 'step-arrow' || shapeId === 'hand-arrow') {
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(2, strokeW);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const xEnd = -hw + bw * drawTrim;
    ctx.beginPath();
    if (shapeId === 'hand-arrow') {
      ctx.moveTo(-hw, hh * 0.3);
      ctx.quadraticCurveTo(0, -hh * 0.55, xEnd, -hh * 0.05);
    } else {
      ctx.moveTo(-hw, 0);
      ctx.lineTo(xEnd, 0);
    }
    ctx.stroke();
    if (drawTrim > 0.72) {
      const hs = Math.min(bw, bh) * 0.16 * evalSpring((drawTrim - 0.72) / 0.28, { stiffness: 360, damping: 16 });
      const tipY = shapeId === 'hand-arrow' ? -hh * 0.05 : 0;
      ctx.beginPath();
      ctx.moveTo(xEnd - hs, tipY - hs * 0.7);
      ctx.lineTo(xEnd, tipY);
      ctx.lineTo(xEnd - hs, tipY + hs * 0.7);
      ctx.stroke();
    }
  } else if (shapeId === 'hand-circle') {
    const passes = 2;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = Math.max(2, strokeW);
    ctx.lineCap = 'round';
    for (let p = 0; p < passes; p++) {
      const steps = 48;
      const maxS = Math.max(1, Math.round(steps * drawTrim));
      ctx.beginPath();
      for (let i = 0; i <= maxS; i++) {
        const u = i / steps;
        const a = u * Math.PI * 2.08 - Math.PI * 0.5 + p * 0.14;
        const wob = 1 + Math.sin(a * 3 + p * 2.1) * 0.045 + Math.cos(a * 5 + p) * 0.025;
        const px = Math.cos(a) * hw * 0.9 * wob;
        const py = Math.sin(a) * hh * 0.9 * wob;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.globalAlpha = alpha * (p === 0 ? 1 : 0.65);
      ctx.stroke();
    }
  } else if (shapeId === 'ink-splash') {
    const rays = 10;
    ctx.strokeStyle = strokeCol;
    ctx.fillStyle = ov.fillColor && ov.fillColor !== 'transparent' ? ov.fillColor : strokeCol;
    ctx.lineWidth = Math.max(2, strokeW);
    ctx.lineCap = 'round';
    const spread = evalEasing('outExpo', rawP);
    for (let i = 0; i < rays; i++) {
      const a = (i / rays) * Math.PI * 2;
      const r0 = Math.min(hw, hh) * 0.25 * spread;
      const r1 = Math.min(hw, hh) * (0.72 + (i % 3) * 0.14) * spread;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r0, Math.sin(a) * r0);
      ctx.lineTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(Math.cos(a) * (r1 + 8 * scaleUnit), Math.sin(a) * (r1 + 8 * scaleUnit), Math.max(2, 4 * scaleUnit * (1 - rawP * 0.35)), 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (shapeId === 'speech-bubble') {
    const r = Math.min(22 * scaleUnit, hh * 0.45);
    ctx.beginPath();
    ctx.roundRect(-hw, -hh, bw, bh * 0.82, r);
    ctx.moveTo(-hw * 0.35, -hh + bh * 0.82);
    ctx.lineTo(-hw * 0.52, hh);
    ctx.lineTo(-hw * 0.1, -hh + bh * 0.82);
    if (fillOpacity > 0 && ov.fillColor !== 'transparent') {
      ctx.fillStyle = ov.fillColor;
      ctx.globalAlpha = alpha * fillOpacity;
      ctx.fill();
      ctx.globalAlpha = alpha;
    }
    if (strokeW > 0) {
      applyStrokeDash(ctx, ov.borderStyle, ov.strokeWidth ?? 2, scaleUnit);
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = strokeW;
      ctx.stroke();
    }
  } else {
    // Closed Clipping / Geometric Shape (also supports clipping an uploaded image inside!)
    buildClipShapePath(ctx, shapeId, bw, bh, isTimeline ? localT : 0, cornerR);
    if (ov.clipImageUrl && typeof getCachedImageFn === 'function') {
      const img = getCachedImageFn(ov.clipImageUrl);
      if (img) {
        ctx.save();
        ctx.clip();
        const sc = Math.max(bw / Math.max(1, img.naturalWidth), bh / Math.max(1, img.naturalHeight));
        const dw = img.naturalWidth * sc;
        const dh = img.naturalHeight * sc;
        ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
        ctx.restore();
        buildClipShapePath(ctx, shapeId, bw, bh, isTimeline ? localT : 0, cornerR);
      }
    } else if (fillOpacity > 0 && ov.fillColor && ov.fillColor !== 'transparent') {
      ctx.save();
      ctx.fillStyle = ov.fillColor;
      ctx.globalAlpha = alpha * fillOpacity;
      ctx.fill();
      ctx.restore();
    }

    if (strokeW > 0) {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = strokeW;
      ctx.lineJoin = cornerR <= 1 ? 'miter' : 'round';
      ctx.lineCap = cornerR <= 1 ? 'square' : 'round';
      if (drawTrim < 0.995 && (animStyle === 'outline-draw' || animStyle === 'whiteboard-draw' || animStyle === 'ink-splash')) {
        const perim = (bw + bh) * 2.2;
        ctx.setLineDash([perim * drawTrim, perim]);
      } else {
        applyStrokeDash(ctx, ov.borderStyle, ov.strokeWidth ?? 2, scaleUnit);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    }

    // Outline Splash burst droplets at corners when animStyle === 'ink-splash'
    if (animStyle === 'ink-splash' && isTimeline && rawP > 0.15 && rawP < 0.95) {
      const bp = (rawP - 0.15) / 0.8;
      ctx.fillStyle = strokeCol;
      ctx.globalAlpha = alpha * (1 - bp);
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + 0.4;
        const rad = Math.max(hw, hh) * (0.95 + bp * 0.42);
        ctx.beginPath();
        ctx.arc(Math.cos(a) * rad, Math.sin(a) * rad, Math.max(2, 4.5 * scaleUnit * (1 - bp)), 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  ctx.restore();
  return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
}
