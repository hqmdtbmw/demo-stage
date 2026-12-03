/**
 * DemoPage v3.0 Pro Demo Motion Graphics Layers Renderer
 * Renders: Presenter Webcam PiP, Crystal Magnifier Loupe, Feature Spotlight Box,
 * Privacy PII Redaction Blur/Pixelate, Tactile Glass Keystroke HUD, Spring Curved Callout Arrows,
 * Kinetic Word-Synced Captions, and Animated Chapter / Progress Bar HUD.
 */

import { evalEasing } from './easing';
import { getResolvedVaultUrlSync } from './storageEngine';
import { drawAnimatedChartLayer, drawBentoGridLayer } from './bentoGridRenderer';
import { drawMotionShapeLayer } from './shapesAndClippingEngine';
import { renderAnimatedSvgLayer } from './svgMathAnimator';
import { drawDrawnMotionLayer } from './drawToAnimateEngine';

let scratchSampleCanvas = null;

function ensureScratch(w, h) {
  const sw = Math.max(16, Math.round(w));
  const sh = Math.max(16, Math.round(h));
  if (!scratchSampleCanvas) scratchSampleCanvas = document.createElement('canvas');
  if (scratchSampleCanvas.width !== sw || scratchSampleCanvas.height !== sh) {
    scratchSampleCanvas.width = sw;
    scratchSampleCanvas.height = sh;
  }
  return scratchSampleCanvas;
}

function hexToRgba(hex, alphaPct = 100) {
  const clean = (hex || '#ffffff').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alphaPct / 100))})`;
}

function drawRoundedPath(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function ensureWebcamVideo(url, mediaCache) {
  if (!url || !mediaCache) return null;
  const key = `webcam:${url}`;
  let rec = mediaCache.get(key);
  if (!rec) {
    const resolved = getResolvedVaultUrlSync(url);
    const video = document.createElement('video');
    video.src = resolved || url;
    video.crossOrigin = 'anonymous';
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
    video.play().catch(() => {});
    rec = { element: video, kind: 'webcam' };
    mediaCache.set(key, rec);
  }
  return rec.element;
}

/**
 * Renders any of the v3.0 Pro Demo FX overlay types directly onto `ctx`.
 * Returns `{ x, y, w, h }` bounding box for direct canvas click/drag selection!
 */
export function drawProDemoLayer({
  ctx,
  sourceCanvas,
  ov,
  time,
  slideDuration = 4,
  w,
  h,
  animP,
  animScale,
  animAlpha,
  scaleUnit,
  cx,
  cy,
  isTimeline,
  isExport,
  selectedOverlayId,
  mediaCache,
  reelProgress = 0,
  zoomActive = false,
  extra = null,
}) {
  const type = ov.type;

  // 1. CRYSTAL MAGNIFIER LOUPE (samples live canvas underneath!)
  if (type === 'loupe') {
    const radius = Math.max(34, (ov.radius ?? 118) * scaleUnit * animScale);
    const zoom = Math.max(1.3, Math.min(4.0, ov.zoom ?? 2.2));
    const isRoundedRect = ov.shape === 'rect';
    const lw = isRoundedRect ? radius * 2.4 : radius * 2;
    const lh = isRoundedRect ? radius * 1.65 : radius * 2;
    const corner = isRoundedRect ? 24 * scaleUnit : radius;

    const sampleW = lw / zoom;
    const sampleH = lh / zoom;
    const sx = Math.max(0, Math.min(w - sampleW, cx - sampleW / 2));
    const sy = Math.max(0, Math.min(h - sampleH, cy - sampleH / 2));

    const snap = ensureScratch(lw, lh);
    const sctx = snap.getContext('2d');
    sctx.clearRect(0, 0, snap.width, snap.height);
    if (sourceCanvas) {
      sctx.drawImage(sourceCanvas, sx, sy, sampleW, sampleH, 0, 0, snap.width, snap.height);
    }

    ctx.save();
    ctx.globalAlpha = animAlpha;
    ctx.translate(cx, cy);

    // Outer studio drop shadow (STRICT ZERO-SHADOW DEFAULT: only when ov.shadow === true)
    if (ov.shadow === true) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.42)';
      ctx.shadowBlur = 28 * scaleUnit;
      ctx.shadowOffsetY = 10 * scaleUnit;
      ctx.fillStyle = '#000000';
      drawRoundedPath(ctx, -lw / 2, -lh / 2, lw, lh, corner);
      ctx.fill();
      ctx.restore();
    }

    // Clipped magnified lens content
    ctx.save();
    drawRoundedPath(ctx, -lw / 2, -lh / 2, lw, lh, corner);
    ctx.clip();
    ctx.drawImage(snap, -lw / 2, -lh / 2, lw, lh);

    // Subtle spherical glass specular gloss
    const gloss = ctx.createLinearGradient(-lw / 2, -lh / 2, lw * 0.35, lh * 0.35);
    gloss.addColorStop(0, 'rgba(255,255,255,0.28)');
    gloss.addColorStop(0.35, 'rgba(255,255,255,0.04)');
    gloss.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gloss;
    ctx.fillRect(-lw / 2, -lh / 2, lw, lh);
    ctx.restore();

    // Accent glass rim ring
    drawRoundedPath(ctx, -lw / 2, -lh / 2, lw, lh, corner);
    ctx.strokeStyle = ov.accentColor || '#ffffff';
    ctx.lineWidth = Math.max(2, 4 * scaleUnit);
    ctx.stroke();

    // Tiny zoom factor pill badge
    const badgeTxt = `${zoom.toFixed(1)}×`;
    ctx.font = `700 ${Math.max(10, 15 * scaleUnit)}px 'JetBrains Mono', monospace`;
    const bw = ctx.measureText(badgeTxt).width + 16 * scaleUnit;
    const bh = 24 * scaleUnit;
    drawRoundedPath(ctx, -bw / 2, lh / 2 - bh * 0.55, bw, bh, bh / 2);
    ctx.fillStyle = 'rgba(12,12,16,0.88)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.24)';
    ctx.lineWidth = Math.max(1, 1.5 * scaleUnit);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeTxt, 0, lh / 2 - bh * 0.55 + bh / 2);

    ctx.restore();
    return { x: cx - lw / 2, y: cy - lh / 2, w: lw, h: lh };
  }

  // 2. FEATURE SPOTLIGHT BOX (dims surrounding area + glowing focus frame)
  if (type === 'highlight') {
    const bw = Math.max(48, (ov.boxW ?? 260) * scaleUnit * animScale);
    const bh = Math.max(36, (ov.boxH ?? 130) * scaleUnit * animScale);
    const rad = Math.min(24 * scaleUnit, bw * 0.25, bh * 0.25);
    const x0 = cx - bw / 2;
    const y0 = cy - bh / 2;
    const dimAlpha = ((ov.dimOpacity ?? 52) / 100) * animAlpha * animP;
    const accent = ov.accentColor || '#38bdf8';

    ctx.save();
    // Draw dimmed backdrop with clean cutout using even-odd fill rule!
    if (dimAlpha > 0.01) {
      ctx.fillStyle = `rgba(4, 6, 12, ${dimAlpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      const rr = Math.min(rad, bw / 2, bh / 2);
      ctx.moveTo(x0 + rr, y0);
      ctx.arcTo(x0 + bw, y0, x0 + bw, y0 + bh, rr);
      ctx.arcTo(x0 + bw, y0 + bh, x0, y0 + bh, rr);
      ctx.arcTo(x0, y0 + bh, x0, y0, rr);
      ctx.arcTo(x0, y0, x0 + bw, y0, rr);
      ctx.closePath();
      ctx.fill('evenodd');
    }

    // Glowing focus border
    const pulse = isTimeline ? 0.78 + 0.22 * Math.sin(time * 5.2) : 1;
    ctx.globalAlpha = animAlpha;
    ctx.shadowColor = accent;
    ctx.shadowBlur = 22 * scaleUnit * pulse;
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(2, 3.8 * scaleUnit);
    drawRoundedPath(ctx, x0, y0, bw, bh, rad);
    ctx.stroke();

    // Optional label tag on top-left corner
    if (ov.label) {
      ctx.shadowBlur = 0;
      ctx.font = `700 ${Math.max(11, 17 * scaleUnit)}px 'Inter', sans-serif`;
      const tw = ctx.measureText(ov.label).width + 20 * scaleUnit;
      const th = 28 * scaleUnit;
      drawRoundedPath(ctx, x0, y0 - th - 8 * scaleUnit, tw, th, 9 * scaleUnit);
      ctx.fillStyle = accent;
      ctx.fill();
      ctx.fillStyle = '#09090b';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ov.label, x0 + tw / 2, y0 - th / 2 - 8 * scaleUnit);
    }

    ctx.restore();
    return { x: x0, y: y0, w: bw, h: bh };
  }

  // 3. PRIVACY PII REDACTION MASK (frosted blur, mosaic pixelate, or solid bar)
  if (type === 'redact') {
    const bw = Math.max(44, (ov.boxW ?? 220) * scaleUnit * animScale);
    const bh = Math.max(24, (ov.boxH ?? 64) * scaleUnit * animScale);
    const rad = 14 * scaleUnit;
    const x0 = cx - bw / 2;
    const y0 = cy - bh / 2;
    const style = ov.redactStyle || 'blur';

    ctx.save();
    ctx.globalAlpha = animAlpha;
    drawRoundedPath(ctx, x0, y0, bw, bh, rad);
    ctx.clip();

    if (style === 'solid') {
      ctx.fillStyle = ov.fillColor || '#111116';
      ctx.fillRect(x0, y0, bw, bh);
    } else if (style === 'pixelate' && sourceCanvas) {
      const block = Math.max(5, Math.round((ov.strength ?? 14) * scaleUnit));
      const tinyW = Math.max(4, Math.round(bw / block));
      const tinyH = Math.max(3, Math.round(bh / block));
      const snap = ensureScratch(tinyW, tinyH);
      const sctx = snap.getContext('2d');
      sctx.clearRect(0, 0, tinyW, tinyH);
      sctx.drawImage(sourceCanvas, x0, y0, bw, bh, 0, 0, tinyW, tinyH);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(snap, 0, 0, tinyW, tinyH, x0, y0, bw, bh);
      ctx.imageSmoothingEnabled = true;
    } else if (sourceCanvas) {
      const snap = ensureScratch(bw, bh);
      const sctx = snap.getContext('2d');
      sctx.clearRect(0, 0, snap.width, snap.height);
      sctx.drawImage(sourceCanvas, x0, y0, bw, bh, 0, 0, snap.width, snap.height);
      ctx.filter = `blur(${Math.max(4, (ov.strength ?? 16) * scaleUnit).toFixed(1)}px)`;
      ctx.drawImage(snap, x0 - 12, y0 - 12, bw + 24, bh + 24);
      ctx.filter = 'none';
      ctx.fillStyle = 'rgba(20, 20, 28, 0.24)';
      ctx.fillRect(x0, y0, bw, bh);
    }

    ctx.restore();

    if (!isExport && selectedOverlayId === ov.id) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.setLineDash([4, 4]);
      drawRoundedPath(ctx, x0, y0, bw, bh, rad);
      ctx.stroke();
      ctx.restore();
    }
    return { x: x0, y: y0, w: bw, h: bh };
  }

  // 4. ANIMATED KEYBOARD SHORTCUT HUD (macOS / Studio Tactile Keycaps)
  if (type === 'keystroke') {
    const keys = String(ov.keys || '⌘ + K')
      .split('+')
      .map((k) => k.trim())
      .filter(Boolean);
    const isLight = ov.tone === 'light';
    const accent = ov.accentColor || '#ff0065';
    const fontSize = Math.max(14, 30 * scaleUnit * animScale);
    const keyH = fontSize * 2.1;
    const gap = 14 * scaleUnit * animScale;
    const pressDip = isTimeline && animP > 0.35 && animP < 0.72 ? 4 * scaleUnit : 0;

    ctx.save();
    ctx.globalAlpha = animAlpha;
    ctx.font = `700 ${fontSize}px 'Inter', sans-serif`;

    const widths = keys.map((k) => Math.max(keyH, ctx.measureText(k).width + fontSize * 1.15));
    const plusW = 16 * scaleUnit * animScale;
    const totalW = widths.reduce((a, b) => a + b, 0) + Math.max(0, keys.length - 1) * (gap + plusW);
    const padX = 20 * scaleUnit * animScale;
    const padY = 14 * scaleUnit * animScale;
    const pillW = totalW + padX * 2;
    const pillH = keyH + padY * 2;

    ctx.translate(cx, cy);

    if (ov.shadow !== false) {
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = 28 * scaleUnit;
      ctx.shadowOffsetY = 10 * scaleUnit;
    }

    // Outer frosted pill dock
    drawRoundedPath(ctx, -pillW / 2, -pillH / 2, pillW, pillH, 22 * scaleUnit * animScale);
    ctx.fillStyle = isLight ? 'rgba(255,255,255,0.88)' : 'rgba(18,18,24,0.86)';
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = Math.max(1.2, 2 * scaleUnit);
    ctx.stroke();

    let curX = -totalW / 2;
    keys.forEach((k, idx) => {
      const kw = widths[idx];
      const isLast = idx === keys.length - 1;
      const ky = -keyH / 2 + (isLast ? pressDip : 0);

      // 3D beveled keycap base
      drawRoundedPath(ctx, curX, ky + 4 * scaleUnit, kw, keyH, 13 * scaleUnit * animScale);
      ctx.fillStyle = isLast ? hexToRgba(accent, 55) : isLight ? 'rgba(0,0,0,0.16)' : 'rgba(0,0,0,0.65)';
      ctx.fill();

      // Keycap top face
      drawRoundedPath(ctx, curX, ky, kw, keyH, 13 * scaleUnit * animScale);
      ctx.fillStyle = isLast ? accent : isLight ? '#ffffff' : '#2a2a34';
      ctx.fill();
      ctx.strokeStyle = isLast ? 'rgba(255,255,255,0.35)' : isLight ? 'rgba(0,0,0,0.12)' : 'rgba(255,255,255,0.16)';
      ctx.lineWidth = Math.max(1, 1.6 * scaleUnit);
      ctx.stroke();

      ctx.fillStyle = isLast ? '#ffffff' : isLight ? '#111116' : '#f4f4f8';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(k, curX + kw / 2, ky + keyH / 2 + 1);

      curX += kw;
      if (!isLast) {
        ctx.fillStyle = isLight ? 'rgba(15,23,42,0.45)' : 'rgba(255,255,255,0.45)';
        ctx.fillText('+', curX + (gap + plusW) / 2, 1);
        curX += gap + plusW;
      }
    });

    ctx.restore();
    return { x: cx - pillW / 2, y: cy - pillH / 2, w: pillW, h: pillH };
  }

  // 5. SPRING-DRAWN CURVED CALLOUT ARROW
  if (type === 'arrow') {
    const sx = w * 0.5 + ((ov.startX ?? -22) / 100) * w;
    const sy = h * 0.5 + ((ov.startY ?? -22) / 100) * h;
    const ex = w * 0.5 + ((ov.endX ?? ov.x ?? 4) / 100) * w;
    const ey = h * 0.5 + ((ov.endY ?? ov.y ?? -4) / 100) * h;
    const bend = (ov.bend ?? -0.28) * Math.hypot(ex - sx, ey - sy);
    const mx = (sx + ex) * 0.5;
    const my = (sy + ey) * 0.5;
    const nx = -(ey - sy) / Math.max(1, Math.hypot(ex - sx, ey - sy));
    const ny = (ex - sx) / Math.max(1, Math.hypot(ex - sx, ey - sy));
    const cpx = mx + nx * bend;
    const cpy = my + ny * bend;

    const drawP = isTimeline ? Math.max(0.02, Math.min(1, animP)) : 1;
    const accent = ov.accentColor || '#ffd700';

    ctx.save();
    ctx.globalAlpha = animAlpha;
    if (ov.shadow !== false) {
      ctx.shadowColor = hexToRgba(accent, 50);
      ctx.shadowBlur = 16 * scaleUnit;
    }
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(2.5, (ov.strokeWidth ?? 6) * scaleUnit * animScale);
    ctx.lineCap = 'round';
    if (ov.dashed) ctx.setLineDash([12 * scaleUnit, 9 * scaleUnit]);

    // Sample quadratic curve up to drawP
    const steps = 32;
    const maxStep = Math.max(1, Math.round(steps * drawP));
    let tipX = sx;
    let tipY = sy;
    let prevX = sx;
    let prevY = sy;

    ctx.beginPath();
    ctx.moveTo(sx, sy);
    for (let i = 1; i <= maxStep; i++) {
      const u = (i / steps);
      const inv = 1 - u;
      const px = inv * inv * sx + 2 * inv * u * cpx + u * u * ex;
      const py = inv * inv * sy + 2 * inv * u * cpy + u * u * ey;
      ctx.lineTo(px, py);
      prevX = tipX;
      prevY = tipY;
      tipX = px;
      tipY = py;
    }
    ctx.stroke();

    // Arrowhead oriented along final tangent
    ctx.setLineDash([]);
    const ang = Math.atan2(tipY - prevY, tipX - prevX);
    const headLen = Math.max(12, 22 * scaleUnit * animScale);
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - headLen * Math.cos(ang - 0.52), tipY - headLen * Math.sin(ang - 0.52));
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(tipX - headLen * Math.cos(ang + 0.52), tipY - headLen * Math.sin(ang + 0.52));
    ctx.stroke();

    // Optional tail pill label
    if (ov.label) {
      ctx.shadowBlur = 0;
      ctx.font = `700 ${Math.max(12, 22 * scaleUnit * animScale)}px 'Inter', sans-serif`;
      const tw = ctx.measureText(ov.label).width + 24 * scaleUnit;
      const th = 36 * scaleUnit * animScale;
      drawRoundedPath(ctx, sx - tw / 2, sy - th - 10 * scaleUnit, tw, th, th / 2);
      ctx.fillStyle = 'rgba(14,14,18,0.88)';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(1.5, 2 * scaleUnit);
      ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ov.label, sx, sy - th / 2 - 10 * scaleUnit);
    }

    ctx.restore();
    const pad = 28 * scaleUnit;
    const minX = Math.min(sx, ex, cpx) - pad;
    const minY = Math.min(sy, ey, cpy) - pad;
    const maxX = Math.max(sx, ex, cpx) + pad;
    const maxY = Math.max(sy, ey, cpy) + pad;
    return { x: minX, y: minY, w: maxX - minX, h: maxY - minY };
  }

  // 6. KINETIC WORD-SYNCED CAPTIONS (Pill Highlight, Keynote Clean, Karaoke Glow, Glass Bar)
  if (type === 'captions') {
    const cues = Array.isArray(ov.cues) && ov.cues.length > 0 ? ov.cues : [{ start: 0, end: slideDuration, text: ov.text || 'Ship your product demo in seconds.' }];
    const activeCue = isTimeline
      ? cues.find((c) => time >= c.start && time <= c.end) || cues[cues.length - 1]
      : cues[0];
    if (!activeCue) return null;

    const words = String(activeCue.text || '').trim().split(/\s+/).filter(Boolean);
    if (words.length === 0) return null;
    const cueSpan = Math.max(0.2, (activeCue.end ?? slideDuration) - (activeCue.start ?? 0));
    const cueP = isTimeline ? Math.max(0, Math.min(0.999, (time - (activeCue.start ?? 0)) / cueSpan)) : 0.45;
    const activeWordIdx = Math.min(words.length - 1, Math.floor(cueP * words.length));

    const style = ov.captionStyle || 'pill'; // 'pill' | 'keynote' | 'karaoke' | 'glass'
    const accent = ov.accentColor || '#ff0065';
    const fontSize = Math.max(16, (ov.fontSize ?? 42) * scaleUnit * animScale);
    const spaceW = fontSize * 0.34;

    ctx.save();
    ctx.globalAlpha = animAlpha;
    ctx.font = `800 ${fontSize}px 'Inter', sans-serif`;
    ctx.textBaseline = 'middle';

    const wordWidths = words.map((wd) => ctx.measureText(wd).width);
    const totalW = wordWidths.reduce((a, b) => a + b, 0) + Math.max(0, words.length - 1) * spaceW;
    const boxW = totalW + fontSize * 1.1;
    const boxH = fontSize * 1.85;

    ctx.translate(cx, cy);

    if (style === 'glass' || style === 'pill') {
      drawRoundedPath(ctx, -boxW / 2, -boxH / 2, boxW, boxH, boxH * 0.42);
      ctx.fillStyle = style === 'glass' ? 'rgba(14,14,18,0.74)' : 'rgba(10,10,14,0.62)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,0.14)';
      ctx.lineWidth = Math.max(1, 1.5 * scaleUnit);
      ctx.stroke();
    }

    let curX = -totalW / 2;
    words.forEach((wd, i) => {
      const ww = wordWidths[i];
      const isActive = i === activeWordIdx;
      const isPast = i < activeWordIdx;

      if (style === 'pill' && isActive) {
        const px = curX - fontSize * 0.24;
        const py = -fontSize * 0.66;
        const pw = ww + fontSize * 0.48;
        const ph = fontSize * 1.32;
        drawRoundedPath(ctx, px, py, pw, ph, ph * 0.36);
        ctx.fillStyle = accent;
        ctx.fill();
      }

      if (ov.shadow !== false) {
        ctx.shadowColor = style === 'karaoke' && isActive ? accent : 'rgba(0,0,0,0.65)';
        ctx.shadowBlur = (style === 'karaoke' && isActive ? 22 : 12) * scaleUnit;
      }

      ctx.fillStyle =
        style === 'keynote'
          ? isActive
            ? '#ffffff'
            : 'rgba(255,255,255,0.45)'
          : style === 'karaoke'
            ? isActive || isPast
              ? '#ffffff'
              : 'rgba(255,255,255,0.38)'
            : isActive
              ? '#ffffff'
              : 'rgba(255,255,255,0.88)';
      ctx.textAlign = 'left';
      ctx.fillText(wd, curX, 0);
      curX += ww + spaceW;
    });

    ctx.restore();
    return { x: cx - boxW / 2, y: cy - boxH / 2, w: boxW, h: boxH };
  }

  // 7. CHAPTER & STORYBOARD PROGRESS BAR HUD
  if (type === 'chapter') {
    const accent = ov.accentColor || '#ff0065';
    const progress = Math.max(0, Math.min(1, reelProgress || (slideDuration > 0 ? time / slideDuration : 0.45)));
    const isTop = (ov.y ?? 44) < 0;
    const barY = isTop ? 14 * scaleUnit : h - 18 * scaleUnit;
    const barH = Math.max(4, 7 * scaleUnit);
    const barW = w * 0.88;
    const barX = (w - barW) / 2;

    ctx.save();
    ctx.globalAlpha = animAlpha;

    // Track rail
    drawRoundedPath(ctx, barX, barY, barW, barH, barH / 2);
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fill();

    // Active progress fill
    const fillW = Math.max(barH, barW * progress);
    drawRoundedPath(ctx, barX, barY, fillW, barH, barH / 2);
    const pg = ctx.createLinearGradient(barX, 0, barX + barW, 0);
    pg.addColorStop(0, '#ff6432');
    pg.addColorStop(0.55, accent);
    pg.addColorStop(1, '#7b2eff');
    ctx.fillStyle = pg;
    ctx.fill();

    // Chapter pill label
    const label = ov.label || '01 · PRODUCT WALKTHROUGH';
    ctx.font = `700 ${Math.max(10, 17 * scaleUnit)}px 'JetBrains Mono', monospace`;
    const lw = ctx.measureText(label).width + 24 * scaleUnit;
    const lh = 28 * scaleUnit;
    const ly = isTop ? barY + barH + 10 * scaleUnit : barY - lh - 10 * scaleUnit;
    drawRoundedPath(ctx, barX, ly, lw, lh, lh / 2);
    ctx.fillStyle = 'rgba(12,12,16,0.82)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = Math.max(1, 1.4 * scaleUnit);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, barX + lw / 2, ly + lh / 2);

    ctx.restore();
    return { x: barX, y: Math.min(barY, ly), w: barW, h: lh + barH + 14 * scaleUnit };
  }

  // 8. PRESENTER WEBCAM PIP BUBBLE (Circle / Squircle / Rounded Rect + Auto-Shrink during Smart Zoom!)
  if (type === 'webcam') {
    const shrinkFactor = ov.autoShrink !== false && zoomActive ? 0.72 : 1;
    const size = Math.max(54, (ov.size ?? 190) * scaleUnit * animScale * shrinkFactor);
    const shape = ov.shape || 'circle'; // 'circle' | 'squircle' | 'rect'
    const bw = shape === 'rect' ? size * 1.32 : size;
    const bh = size;
    const rad = shape === 'circle' ? size / 2 : shape === 'squircle' ? size * 0.3 : 18 * scaleUnit;
    const accent = ov.accentColor || '#ff0065';

    ctx.save();
    ctx.globalAlpha = animAlpha;
    ctx.translate(cx, cy);

    if (ov.shadow === true) {
      ctx.save();
      ctx.shadowColor = 'rgba(0,0,0,0.52)';
      ctx.shadowBlur = 28 * scaleUnit;
      ctx.shadowOffsetY = 10 * scaleUnit;
      ctx.fillStyle = '#0c0c10';
      drawRoundedPath(ctx, -bw / 2, -bh / 2, bw, bh, rad);
      ctx.fill();
      ctx.restore();
    }

    ctx.save();
    drawRoundedPath(ctx, -bw / 2, -bh / 2, bw, bh, rad);
    ctx.clip();

    const vid = ensureWebcamVideo(ov.videoUrl, mediaCache);
    if (vid && vid.readyState >= 2 && vid.videoWidth > 0) {
      const scale = Math.max(bw / vid.videoWidth, bh / vid.videoHeight);
      const dw = vid.videoWidth * scale;
      const dh = vid.videoHeight * scale;
      if (ov.mirror !== false) ctx.scale(-1, 1);
      ctx.drawImage(vid, -dw / 2, -dh / 2, dw, dh);
    } else {
      // Clean stylized studio presenter placeholder when previewing without webcam recording
      const pg = ctx.createLinearGradient(-bw / 2, -bh / 2, bw / 2, bh / 2);
      pg.addColorStop(0, '#1e1b4b');
      pg.addColorStop(1, '#0f172a');
      ctx.fillStyle = pg;
      ctx.fillRect(-bw / 2, -bh / 2, bw, bh);
      ctx.fillStyle = 'rgba(255,255,255,0.22)';
      ctx.beginPath();
      ctx.arc(0, -bh * 0.12, bh * 0.19, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, bh * 0.36, bh * 0.34, bh * 0.28, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Accent border ring
    drawRoundedPath(ctx, -bw / 2, -bh / 2, bw, bh, rad);
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(2, (ov.borderWidth ?? 4) * scaleUnit);
    ctx.stroke();

    ctx.restore();
    return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
  }

  // 9. ANIMATED BENTO FEATURE GRID (with optional Match-Cut Hero Zoom)
  // Plan 2: animScale/animAlpha carry the clip's scale/opacity (ov.scale x
  // keyPose.scale) — without them a scale/opacity keyframe on these layers
  // was silently ignored (each renderer only read ov.scale/ov.opacity).
  if (type === 'bento') {
    return drawBentoGridLayer({ ctx, ov, time, w, h, scaleUnit, cx, cy, isTimeline, animScale, animAlpha });
  }

  // 10. ANIMATED DATA CHART (Bar, Area Line, Donut Ring, Sparkline)
  if (type === 'chart') {
    return drawAnimatedChartLayer({ ctx, ov, time, scaleUnit, cx, cy, isTimeline, animScale, animAlpha });
  }

  // 11. ADVANCED VECTOR / CLIPPING FEATURE SHAPE
  if (type === 'shape') {
    return drawMotionShapeLayer({
      ctx,
      ov,
      time,
      scaleUnit,
      cx,
      cy,
      isTimeline,
      animScale,
      animAlpha,
      getCachedImageFn: extra?.getCachedImageFn,
      slideBgHex: extra?.slideBgHex || null,
    });
  }

  // 12. MATHEMATICAL AUTO-ANIMATED SVG / HAND-DRAWN / CHARACTER
  if (type === 'svg') {
    return renderAnimatedSvgLayer({
      ctx,
      ov,
      time,
      scaleUnit,
      cx,
      cy,
      isTimeline,
      animScale,
      animAlpha,
      slideBgHex: extra?.slideBgHex || null,
    });
  }

  // 13. DRAW-TO-ANIMATE SELF-DRAWING VECTOR / SKETCH PATH
  if (type === 'drawn') {
    return drawDrawnMotionLayer({ ctx, ov, time, w, h, scaleUnit, cx, cy, isTimeline, animScale, animAlpha });
  }

  return null;
}
