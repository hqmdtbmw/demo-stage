/**
 * DemoPage v4.0 Animated Bento Grid, Match-Cut Morph & Live Vector Data Charts Renderer
 * Renders staggered glass Bento feature showcases (with optional Match-Cut expansion into
 * the 3D device stage) and spring-animated Bar, Area Line, Donut, and Sparkline charts
 * with instant CSV / comma-separated data binding.
 */

import { evalEasing, evalSpring } from './easing';
import { resolveBentoLayoutForAspect } from './projectStore';

function hexToRgba(hex, alpha = 1) {
  const clean = (hex || '#38bdf8').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r},${g},${b},${Math.max(0, Math.min(1, alpha))})`;
}

function drawRounded(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

export const BENTO_LAYOUTS = [
  { id: 'hero-3', label: 'Hero + 3', orientation: 'landscape' },
  { id: 'grid-2x2', label: '2×2 Cards', orientation: 'any' },
  { id: 'grid-3x2', label: '3×2 Suite', orientation: 'landscape' },
  // §1.4 portrait counterparts (reflows of hero-3 / grid-3x2, not squeezes)
  { id: 'hero-stack', label: 'Hero Stack', orientation: 'portrait' },
  { id: 'grid-2x3', label: '2×3 Cards', orientation: 'portrait' },
];

export const CHART_TYPES = [
  { id: 'bar', label: 'Bar Chart' },
  { id: 'area', label: 'Area Line' },
  { id: 'donut', label: 'Donut Ring' },
  { id: 'sparkline', label: 'Sparkline' },
];

const DEFAULT_BENTO_CARDS = [
  { kicker: 'CORE ENGINE', metric: '60 FPS', sub: 'Adaptive GPU Pipeline', highlight: true },
  { kicker: 'KINETIC TYPE', metric: '26+', sub: 'Per-Glyph Physics' },
  { kicker: 'OPTICS', metric: '18–135mm', sub: 'DoP Camera Presets' },
  { kicker: 'EXPORT', metric: '4K MP4', sub: 'WebCodecs + Lottie' },
  { kicker: 'SHADERS', metric: '<1.5ms', sub: 'Single-Pass GLSL' },
  { kicker: 'PRIVACY', metric: '100%', sub: 'Zero Cloud Upload' },
];

/**
 * Parses CSV or comma-separated chart data cleanly for instant binding.
 * Supports either `values: "18,32,64,98"` + `labels: "Q1,Q2,Q3,Q4"` or multi-line CSV `"Q1,18\nQ2,32"`.
 */
export function parseChartDataSeries(valuesStr = '24,48,66,92,120', labelsStr = 'Q1,Q2,Q3,Q4,Now') {
  const rawV = String(valuesStr || '').trim();
  if (rawV.includes('\n')) {
    const rows = rawV
      .split('\n')
      .map((r) => r.trim())
      .filter(Boolean);
    const parsed = rows
      .map((row, idx) => {
        const parts = row.split(/[,\t;]+/).map((p) => p.trim());
        if (parts.length >= 2 && Number.isFinite(parseFloat(parts[1]))) {
          return { label: parts[0], value: parseFloat(parts[1]) };
        }
        const v = parseFloat(parts[0]);
        return { label: `P${idx + 1}`, value: Number.isFinite(v) ? v : 0 };
      })
      .filter((d) => Number.isFinite(d.value));
    if (parsed.length > 0) return parsed;
  }

  const vals = rawV
    .split(/[,\s;]+/)
    .map((v) => parseFloat(v))
    .filter((n) => Number.isFinite(n));
  const labs = String(labelsStr || '')
    .split(/[,;]+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const safeVals = vals.length > 0 ? vals : [24, 48, 66, 92, 120];
  return safeVals.map((value, i) => ({
    label: labs[i] || `S${i + 1}`,
    value,
  }));
}

/**
 * Renders an Animated Bento Feature Grid with optional Match-Cut Hero Expansion.
 */
export function drawBentoGridLayer({
  ctx,
  ov,
  time,
  w,
  h,
  scaleUnit,
  cx,
  cy,
  isTimeline,
  animScale,
  animAlpha,
}) {
  const start = ov.startTime ?? 0;
  const dur = Math.max(0.5, ov.duration ?? 4);
  const localT = isTimeline ? Math.max(0, time - start) : dur * 0.45;
  // Plan 2: animScale/animAlpha arrive from the compositor's clip evaluation
  // (ov.scale x keyPose.scale); without them a scale/opacity keyframe on a
  // bento/chart was silently ignored.
  const baseScale = animScale ?? (ov.scale ?? 1);
  const baseAlpha = animAlpha ?? (ov.opacity ?? 1);
  const accent = ov.accentColor || '#818cf8';
  // §1.4: REFLOW, not squeeze. A landscape-only layout on a portrait stage
  // reflows to its portrait counterpart (hero-3 -> hero-stack, grid-3x2 ->
  // grid-2x3). When a reflow happens the BOX is reflowed too: a landscape
  // box (760x410) on a 9:16 stage is rendered with portrait proportions
  // (410x760), so the four stacked tiles each get enough height for their
  // kicker + metric + subtitle (the old code squeezed the wide grid into a
  // strip, and the short tiles clipped their subtitles and let the hero
  // sparkline strike through the subtitle). The grid is then fitted with
  // ONE uniform scale that preserves the (reflowed) box aspect. A portrait
  // stage allows a taller grid (72% of stage height vs 56% landscape) so
  // the stacked rows are roomy. Layouts that work in either orientation
  // (grid-2x2) and explicitly portrait boxes are left exactly as stored.
  const rawLayout = ov.layout || 'hero-3';
  const layout = resolveBentoLayoutForAspect(rawLayout, w < h);
  const reflowed = layout !== rawLayout;
  const cards = Array.isArray(ov.cards) && ov.cards.length > 0 ? ov.cards : DEFAULT_BENTO_CARDS;
  const isLightCard = ov.theme === 'light';

  const rawAspect = (ov.boxW ?? 760) / Math.max(1, ov.boxH ?? 410);
  const boxAspect = reflowed
    ? w < h
      ? Math.min(rawAspect, 1 / rawAspect)
      : Math.max(rawAspect, 1 / rawAspect)
    : rawAspect;
  let gridW = Math.min(w * 0.78, (ov.boxW ?? 760) * scaleUnit) * baseScale;
  let gridH = gridW / boxAspect;
  const maxGridH = h * (w < h ? 0.72 : 0.56);
  if (gridH > maxGridH) {
    gridH = maxGridH;
    gridW = gridH * boxAspect;
  }
  const gap = 14 * scaleUnit * baseScale;
  const rad = 20 * scaleUnit * baseScale;

  // Match-Cut Hero Expansion during final 28% of overlay lifetime
  let matchZoomScale = 1;
  let matchFade = 1;
  if (ov.matchCutZoom && isTimeline && dur > 1.0) {
    const cutStart = dur * 0.72;
    if (localT > cutStart) {
      const mp = Math.max(0, Math.min(1, (localT - cutStart) / (dur - cutStart)));
      const me = evalEasing('inExpo', mp);
      matchZoomScale = 1 + me * 2.1;
      matchFade = Math.max(0, 1 - mp * 1.25);
    }
  }

  // Compute card rectangles in local coordinates [-gridW/2, -gridH/2]
  const rects = [];
  const x0 = -gridW / 2;
  const y0 = -gridH / 2;
  if (layout === 'grid-2x2') {
    const cw = (gridW - gap) / 2;
    const ch = (gridH - gap) / 2;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 2; c++) {
        rects.push({ x: x0 + c * (cw + gap), y: y0 + r * (ch + gap), w: cw, h: ch, card: cards[(r * 2 + c) % cards.length] });
      }
    }
  } else if (layout === 'grid-3x2') {
    const cw = (gridW - gap * 2) / 3;
    const ch = (gridH - gap) / 2;
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 3; c++) {
        rects.push({ x: x0 + c * (cw + gap), y: y0 + r * (ch + gap), w: cw, h: ch, card: cards[(r * 3 + c) % cards.length] });
      }
    }
  } else if (layout === 'grid-2x3') {
    // Portrait reflow of grid-3x2: 2 columns x 3 rows.
    const cw = (gridW - gap) / 2;
    const ch = (gridH - gap * 2) / 3;
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 2; c++) {
        rects.push({ x: x0 + c * (cw + gap), y: y0 + r * (ch + gap), w: cw, h: ch, card: cards[(r * 2 + c) % cards.length] });
      }
    }
  } else if (layout === 'hero-stack') {
    // Portrait reflow of hero-3: hero tile on top (full width), one wide
    // tile, then two half-width tiles at the bottom.
    const topH = gridH * 0.42 - gap * 0.5;
    const restH = gridH - topH - gap;
    const midH = restH * 0.45 - gap * 0.5;
    const botH = restH - midH - gap;
    const halfW = (gridW - gap) / 2;
    rects.push({ x: x0, y: y0, w: gridW, h: topH, card: cards[0], isHero: true });
    rects.push({ x: x0, y: y0 + topH + gap, w: gridW, h: midH, card: cards[1] });
    rects.push({ x: x0, y: y0 + topH + gap + midH + gap, w: halfW, h: botH, card: cards[2] });
    rects.push({ x: x0 + halfW + gap, y: y0 + topH + gap + midH + gap, w: halfW, h: botH, card: cards[3] });
  } else {
    // 'hero-3': tall hero tile on left (48% width), 1 wide top tile + 2 bottom tiles on right
    const leftW = gridW * 0.46 - gap * 0.5;
    const rightW = gridW - leftW - gap;
    const rightTopH = gridH * 0.48 - gap * 0.5;
    const rightBotH = gridH - rightTopH - gap;
    const halfRightW = (rightW - gap) / 2;
    rects.push({ x: x0, y: y0, w: leftW, h: gridH, card: cards[0], isHero: true });
    rects.push({ x: x0 + leftW + gap, y: y0, w: rightW, h: rightTopH, card: cards[1] });
    rects.push({ x: x0 + leftW + gap, y: y0 + rightTopH + gap, w: halfRightW, h: rightBotH, card: cards[2] });
    rects.push({ x: x0 + leftW + gap + halfRightW + gap, y: y0 + rightTopH + gap, w: halfRightW, h: rightBotH, card: cards[3] });
  }

  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(matchZoomScale, matchZoomScale);

  rects.forEach((tile, idx) => {
    const tStart = idx * 0.085;
    const p = isTimeline
      ? evalSpring(Math.max(0, Math.min(1, (localT - tStart) / 0.56)), { stiffness: 250, damping: 20, mass: 1 })
      : 1;
    if (p <= 0.01) return;

    const tcx = tile.x + tile.w / 2;
    const tcy = tile.y + tile.h / 2;
    const tileAlpha = baseAlpha * matchFade * Math.min(1, p * 2.5);
    if (tileAlpha <= 0.01) return;

    ctx.save();
    ctx.translate(tcx, tcy + (1 - p) * 34 * scaleUnit);
    ctx.scale(0.84 + 0.16 * p, 0.84 + 0.16 * p);
    ctx.globalAlpha = tileAlpha;

    // Glass card fill
    const bgGrad = ctx.createLinearGradient(-tile.w / 2, -tile.h / 2, tile.w / 2, tile.h / 2);
    if (tile.isHero || tile.card?.highlight) {
      bgGrad.addColorStop(0, hexToRgba(accent, isLightCard ? 0.22 : 0.34));
      bgGrad.addColorStop(1, isLightCard ? 'rgba(255,255,255,0.92)' : 'rgba(14,16,26,0.92)');
    } else {
      bgGrad.addColorStop(0, isLightCard ? 'rgba(255,255,255,0.92)' : 'rgba(22,24,34,0.88)');
      bgGrad.addColorStop(1, isLightCard ? 'rgba(241,245,249,0.88)' : 'rgba(12,13,20,0.92)');
    }

    if (ov.shadow === true) {
      ctx.shadowColor = 'rgba(0,0,0,0.28)';
      ctx.shadowBlur = 22 * scaleUnit;
      ctx.shadowOffsetY = 8 * scaleUnit;
    }
    ctx.fillStyle = bgGrad;
    drawRounded(ctx, -tile.w / 2, -tile.h / 2, tile.w, tile.h, rad);
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.strokeStyle = tile.isHero ? hexToRgba(accent, 0.72) : (ov.strokeColor || (isLightCard ? '#E4E4E7' : 'rgba(255,255,255,0.16)'));
    ctx.lineWidth = Math.max(1, (ov.strokeWidth ?? 1.2) * scaleUnit);
    ctx.stroke();

    // Clip card interior strictly to rounded frame so text never overflows narrow tiles
    ctx.save();
    drawRounded(ctx, -tile.w / 2, -tile.h / 2, tile.w, tile.h, rad);
    ctx.clip();

    // Card inner copy
    const pad = Math.min(tile.w, tile.h) * 0.11;
    const maxCopyW = Math.max(40, tile.w - pad * 2);
    const leftX = -tile.w / 2 + pad;
    const topY = -tile.h / 2 + pad;
    const textCol = isLightCard ? '#0f172a' : '#ffffff';
    const muteCol = isLightCard ? 'rgba(15,23,42,0.62)' : 'rgba(255,255,255,0.6)';

    // Kicker badge
    const kickerSize = Math.max(8.5, Math.min(12.5, tile.h * 0.08, tile.w * 0.06)) * baseScale;
    ctx.font = `700 ${kickerSize.toFixed(1)}px Inter, sans-serif`;
    ctx.fillStyle = accent;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(tile.card?.kicker || `FEATURE 0${idx + 1}`, leftX, topY, maxCopyW);

    // Big metric headline
    const metricSize = Math.max(16, Math.min(tile.isHero ? 42 : 30, tile.h * 0.23, tile.w * 0.175)) * baseScale;
    ctx.font = `800 ${metricSize.toFixed(1)}px 'Space Grotesk', Inter, sans-serif`;
    ctx.fillStyle = textCol;
    ctx.fillText(tile.card?.metric || '60 FPS', leftX, topY + kickerSize * 1.7, maxCopyW);

    // Subtitle
    const subSize = Math.max(9.5, Math.min(14.5, tile.h * 0.09, tile.w * 0.072)) * baseScale;
    ctx.font = `500 ${subSize.toFixed(1)}px Inter, sans-serif`;
    ctx.fillStyle = muteCol;
    ctx.fillText(tile.card?.sub || 'Studio Quality', leftX, topY + kickerSize * 1.7 + metricSize * 1.22, maxCopyW);

    // Mini animated sparkline on hero card — only when the tile is tall
    // enough for kicker + metric + subtitle + sparkline to coexist; on a
    // short stacked tile it would strike through the subtitle (§1.4).
    if (tile.isHero && tile.h >= 100) {
      const spX = leftX;
      const spW = tile.w - pad * 2;
      const spY = tile.h / 2 - pad - tile.h * 0.22;
      const spH = tile.h * 0.2;
      const pts = [0.22, 0.36, 0.3, 0.58, 0.52, 0.84, 0.96];
      const drawP = isTimeline ? evalEasing('outExpo', Math.min(1, localT / 1.1)) : 1;
      ctx.beginPath();
      pts.forEach((v, pi) => {
        const px = spX + (pi / (pts.length - 1)) * spW * drawP;
        const py = spY + spH * (1 - v);
        if (pi === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(2, 3 * scaleUnit);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  });

  ctx.restore();
  return { x: cx - gridW / 2, y: cy - gridH / 2, w: gridW, h: gridH };
}

/**
 * Renders crisp spring-animated Bar, Smooth Area Line, Donut Ring, or Sparkline Data Charts.
 */
export function drawAnimatedChartLayer({
  ctx,
  ov,
  time,
  scaleUnit,
  cx,
  cy,
  isTimeline,
  animScale,
  animAlpha,
}) {
  const start = ov.startTime ?? 0;
  const dur = Math.max(0.5, ov.duration ?? 4);
  const localT = isTimeline ? Math.max(0, time - start) : dur * 0.65;
  // Plan 2: see drawBentoGridLayer — clip scale/opacity arrive here.
  const baseScale = animScale ?? (ov.scale ?? 1);
  const baseAlpha = animAlpha ?? (ov.opacity ?? 1);
  const accent = ov.accentColor || '#34d399';
  const chartType = ov.chartType || 'bar';
  const series = parseChartDataSeries(ov.values, ov.labels);

  const cardW = (ov.boxW ?? (chartType === 'donut' ? 300 : 420)) * scaleUnit * baseScale;
  const cardH = (ov.boxH ?? (chartType === 'donut' ? 300 : 260)) * scaleUnit * baseScale;
  const rad = 22 * scaleUnit * baseScale;

  const cardP = isTimeline ? evalSpring(Math.min(1, localT / 0.48), { stiffness: 260, damping: 20 }) : 1;

  ctx.save();
  ctx.translate(cx, cy + (1 - cardP) * 28 * scaleUnit);
  ctx.scale(0.88 + 0.12 * cardP, 0.88 + 0.12 * cardP);
  ctx.globalAlpha = baseAlpha * Math.min(1, cardP * 2.5);

  const isLightChart = ov.theme === 'light';
  const cardRad = (ov.cornerRadius ?? 14) * scaleUnit * baseScale;

  // Flat minimal frame (shadow strictly opt-in!)
  if (ov.shadow === true) {
    ctx.shadowColor = 'rgba(0,0,0,0.28)';
    ctx.shadowBlur = 24 * scaleUnit;
    ctx.shadowOffsetY = 10 * scaleUnit;
  }
  ctx.fillStyle = isLightChart ? '#FFFFFF' : 'rgba(13, 15, 22, 0.94)';
  drawRounded(ctx, -cardW / 2, -cardH / 2, cardW, cardH, cardRad);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = ov.strokeColor || (isLightChart ? '#E4E4E7' : 'rgba(255,255,255,0.16)');
  ctx.lineWidth = Math.max(1, (ov.strokeWidth ?? 1.2) * scaleUnit);
  ctx.stroke();

  const pad = 22 * scaleUnit * baseScale;
  const titleSize = Math.max(11, 15 * scaleUnit * baseScale);
  ctx.font = `700 ${titleSize.toFixed(1)}px Geist, Inter, sans-serif`;
  ctx.fillStyle = isLightChart ? '#09090B' : 'rgba(255,255,255,0.9)';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(ov.title || 'Live Growth Metrics', -cardW / 2 + pad, -cardH / 2 + pad);

  const plotX = -cardW / 2 + pad;
  const plotY = -cardH / 2 + pad + titleSize * 2.1;
  const plotW = cardW - pad * 2;
  const plotH = cardH - pad * 2 - titleSize * 2.6;
  const maxVal = Math.max(1, ...series.map((s) => Math.abs(s.value)));

  if (chartType === 'donut') {
    const pctVal = Math.max(0, Math.min(100, series[0]?.value ?? 94));
    const animP = isTimeline ? evalEasing('outExpo', Math.min(1, localT / 1.1)) : 1;
    const curPct = pctVal * animP;
    const radius = Math.min(plotW, plotH) * 0.42;
    const thick = Math.max(8, radius * 0.22);
    const dcy = plotY + plotH * 0.5;

    ctx.beginPath();
    ctx.arc(0, dcy, radius, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = thick;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, dcy, radius, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * curPct) / 100);
    ctx.strokeStyle = accent;
    ctx.lineWidth = thick;
    ctx.lineCap = 'round';
    ctx.shadowColor = hexToRgba(accent, 0.55);
    ctx.shadowBlur = 16 * scaleUnit;
    ctx.stroke();
    ctx.shadowBlur = 0;

    ctx.font = `800 ${(radius * 0.62).toFixed(1)}px 'Space Grotesk', Inter, sans-serif`;
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`${Math.round(curPct)}%`, 0, dcy);
  } else if (chartType === 'area' || chartType === 'sparkline') {
    const revealP = isTimeline ? evalEasing('outQuart', Math.min(1, localT / 1.15)) : 1;
    const pts = series.map((s, i) => ({
      x: plotX + (i / Math.max(1, series.length - 1)) * plotW,
      y: plotY + plotH * (1 - (s.value / maxVal) * 0.88),
      label: s.label,
      value: s.value,
    }));

    // Subtle horizontal gridlines
    if (chartType === 'area') {
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      for (let g = 0; g <= 3; g++) {
        const gy = plotY + (g / 3) * plotH;
        ctx.beginPath();
        ctx.moveTo(plotX, gy);
        ctx.lineTo(plotX + plotW, gy);
        ctx.stroke();
      }
    }

    ctx.save();
    ctx.beginPath();
    ctx.rect(plotX - 4, plotY - 12, (plotW + 8) * revealP, plotH + 24);
    ctx.clip();

    // Area fill under curve
    const grad = ctx.createLinearGradient(0, plotY, 0, plotY + plotH);
    grad.addColorStop(0, hexToRgba(accent, 0.42));
    grad.addColorStop(1, hexToRgba(accent, 0.0));
    ctx.beginPath();
    pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else {
        const prev = pts[idx - 1];
        const midX = (prev.x + pt.x) / 2;
        ctx.bezierCurveTo(midX, prev.y, midX, pt.y, pt.x, pt.y);
      }
    });
    ctx.lineTo(pts[pts.length - 1].x, plotY + plotH);
    ctx.lineTo(pts[0].x, plotY + plotH);
    ctx.closePath();
    ctx.fillStyle = grad;
    ctx.fill();

    // Glowing line stroke
    ctx.beginPath();
    pts.forEach((pt, idx) => {
      if (idx === 0) ctx.moveTo(pt.x, pt.y);
      else {
        const prev = pts[idx - 1];
        const midX = (prev.x + pt.x) / 2;
        ctx.bezierCurveTo(midX, prev.y, midX, pt.y, pt.x, pt.y);
      }
    });
    ctx.strokeStyle = accent;
    ctx.lineWidth = Math.max(2.2, 3.6 * scaleUnit);
    ctx.lineCap = 'round';
    ctx.stroke();

    // Data point dots
    pts.forEach((pt) => {
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(3, 4.2 * scaleUnit), 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(1.5, 2 * scaleUnit);
      ctx.stroke();
    });
    ctx.restore();

    // X-axis labels
    if (chartType === 'area') {
      const lSize = Math.max(9, 11 * scaleUnit * baseScale);
      ctx.font = `600 ${lSize.toFixed(1)}px Inter, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.56)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      pts.forEach((pt) => ctx.fillText(pt.label, pt.x, plotY + plotH + 6 * scaleUnit));
    }
  } else {
    // Spring-animated Bar Chart
    const count = series.length;
    const barGap = Math.max(8, plotW * 0.045);
    const barW = Math.max(12, (plotW - barGap * (count - 1)) / count);
    const labelSize = Math.max(9, 11 * scaleUnit * baseScale);

    series.forEach((item, idx) => {
      const bStart = 0.08 + idx * 0.075;
      const bp = isTimeline
        ? evalSpring(Math.max(0, Math.min(1, (localT - bStart) / 0.62)), { stiffness: 220, damping: 16 })
        : 1;
      const targetH = Math.max(6, (item.value / maxVal) * (plotH - labelSize * 1.8));
      const curH = Math.max(2, targetH * Math.max(0, bp));
      const bx = plotX + idx * (barW + barGap);
      const by = plotY + plotH - labelSize * 1.6 - curH;

      const isTop = idx === count - 1;
      const bg = ctx.createLinearGradient(bx, by, bx, by + curH);
      bg.addColorStop(0, isTop ? accent : hexToRgba(accent, 0.78));
      bg.addColorStop(1, hexToRgba(accent, 0.24));
      ctx.fillStyle = bg;
      drawRounded(ctx, bx, by, barW, curH, Math.min(10 * scaleUnit, barW * 0.35));
      ctx.fill();

      // Value above bar
      ctx.font = `700 ${labelSize.toFixed(1)}px 'JetBrains Mono', monospace`;
      ctx.fillStyle = isTop ? '#ffffff' : 'rgba(255,255,255,0.75)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(String(Math.round(item.value * Math.min(1, Math.max(0, bp)))), bx + barW / 2, by - 4 * scaleUnit);

      // X-axis label
      ctx.font = `600 ${labelSize.toFixed(1)}px Inter, sans-serif`;
      ctx.fillStyle = 'rgba(255,255,255,0.56)';
      ctx.textBaseline = 'top';
      ctx.fillText(item.label, bx + barW / 2, plotY + plotH - labelSize * 1.2);
    });
  }

  ctx.restore();
  return { x: cx - cardW / 2, y: cy - cardH / 2, w: cardW, h: cardH };
}
