/**
 * DemoPage v5.0 Draw-to-Animate Unistroke Engine & Live Performance Motion Recorder
 * - Douglas-Peucker simplification & geometric primitive classifier (circle, rect, line, arrow, freehand)
 * - Outputs BOTH hand-drawn raw sketch AND clean snapped vector for 1-click toggle
 * - Arc-length trim-path animation + Attach-Item-to-Drawn-Path motion evaluation
 * - 60Hz Live Grab-and-Drag Performance Recorder -> editable timeline keyframes!
 */

import { evalEasing, evalSpring } from './easing';

function dist(a, b) {
  return Math.hypot((b.x || 0) - (a.x || 0), (b.y || 0) - (a.y || 0));
}

function perpDist(p, a, b) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-6) return dist(p, a);
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / lenSq));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

/**
 * Douglas-Peucker polyline simplification.
 */
export function simplifyPolyline(points = [], epsilon = 1.2) {
  if (!Array.isArray(points) || points.length <= 2) return points ? [...points] : [];
  let maxD = 0;
  let maxIdx = 0;
  const first = points[0];
  const last = points[points.length - 1];
  for (let i = 1; i < points.length - 1; i++) {
    const d = perpDist(points[i], first, last);
    if (d > maxD) {
      maxD = d;
      maxIdx = i;
    }
  }
  if (maxD > epsilon) {
    const left = simplifyPolyline(points.slice(0, maxIdx + 1), epsilon);
    const right = simplifyPolyline(points.slice(maxIdx), epsilon);
    return [...left.slice(0, -1), ...right];
  }
  return [first, last];
}

/**
 * Classifies a raw freehand stroke (in percentage coordinates [-50..50]) into an intelligent
 * self-animating shape ('circle' | 'rect' | 'arrow' | 'line' | 'freehand') with clean snapped geometry!
 */
export function classifyAndConvertStroke(rawPts = [], forcedTool = 'draw') {
  if (!Array.isArray(rawPts) || rawPts.length < 2) {
    return {
      shapeKind: 'line',
      label: 'Animated Line',
      x: 0,
      y: 0,
      rawPoints: [{ x: -12, y: 0 }, { x: 12, y: 0 }],
      snappedPoints: [{ x: -12, y: 0 }, { x: 12, y: 0 }],
      snapClean: true,
      animStyle: 'draw-on',
    };
  }

  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let arcLen = 0;
  for (let i = 0; i < rawPts.length; i++) {
    const p = rawPts[i];
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
    if (i > 0) arcLen += dist(rawPts[i - 1], p);
  }

  const cx = (minX + maxX) * 0.5;
  const cy = (minY + maxY) * 0.5;
  const w = Math.max(2, maxX - minX);
  const h = Math.max(2, maxY - minY);
  const diag = Math.hypot(w, h);
  const chord = dist(rawPts[0], rawPts[rawPts.length - 1]);

  // Center points relative to (cx, cy) so dragging overlay x/y moves cleanly!
  const relRaw = rawPts.map((p) => ({ x: Number((p.x - cx).toFixed(2)), y: Number((p.y - cy).toFixed(2)) }));
  const simplified = simplifyPolyline(relRaw, Math.max(0.5, diag * 0.032));

  // Explicit tool overrides ('line' | 'box' | 'circle')
  if (forcedTool === 'circle') {
    return buildSnappedCircle(cx, cy, w, h, relRaw);
  }
  if (forcedTool === 'box') {
    return buildSnappedRect(cx, cy, w, h, relRaw);
  }
  if (forcedTool === 'line') {
    const p0 = relRaw[0];
    const p1 = relRaw[relRaw.length - 1];
    return {
      shapeKind: 'arrow',
      label: 'Animated Arrow',
      x: Number(cx.toFixed(1)),
      y: Number(cy.toFixed(1)),
      rawPoints: relRaw,
      snappedPoints: [p0, p1],
      snapClean: true,
      animStyle: 'draw-on',
    };
  }

  // Freehand Auto-Recognition ('draw' mode)
  const straightness = chord / Math.max(0.01, arcLen);
  const closureRatio = chord / Math.max(0.01, diag);

  // 1. Straight Horizontal/Diagonal Line -> Animated Underline / Accent Swipe
  if (straightness > 0.91 && simplified.length <= 3) {
    const p0 = relRaw[0];
    const p1 = relRaw[relRaw.length - 1];
    const isNearlyHoriz = Math.abs(p1.y - p0.y) < Math.abs(p1.x - p0.x) * 0.25;
    const snapped = isNearlyHoriz
      ? [{ x: p0.x, y: 0 }, { x: p1.x, y: 0 }]
      : [p0, p1];
    return {
      shapeKind: isNearlyHoriz ? 'line' : 'arrow',
      label: isNearlyHoriz ? 'Animated Underline' : 'Animated Arrow',
      x: Number(cx.toFixed(1)),
      y: Number(cy.toFixed(1)),
      rawPoints: relRaw,
      snappedPoints: snapped,
      snapClean: true,
      animStyle: 'draw-on',
    };
  }

  // 2. Closed Loop -> Distinguish Circle vs Rectangle!
  if (closureRatio < 0.36 && arcLen > diag * 1.9) {
    // Compute radial variance around center to tell Circle from Rectangle
    const rx = w * 0.5;
    const ry = h * 0.5;
    let errSum = 0;
    for (const p of relRaw) {
      const normR = Math.hypot(p.x / Math.max(1, rx), p.y / Math.max(1, ry));
      errSum += Math.abs(normR - 1);
    }
    const meanRadialErr = errSum / relRaw.length;
    if (meanRadialErr < 0.21) {
      return buildSnappedCircle(cx, cy, w, h, relRaw);
    }
    return buildSnappedRect(cx, cy, w, h, relRaw);
  }

  // 3. Sharp Tip Hook at End -> Arrow!
  if (simplified.length >= 3 && simplified.length <= 5 && straightness > 0.62) {
    return {
      shapeKind: 'arrow',
      label: 'Drawn Arrow',
      x: Number(cx.toFixed(1)),
      y: Number(cy.toFixed(1)),
      rawPoints: relRaw,
      snappedPoints: [simplified[0], simplified[Math.floor(simplified.length / 2)], simplified[simplified.length - 1]],
      snapClean: false,
      animStyle: 'draw-on',
    };
  }

  // 4. Open Curved Freehand Motion Path
  return {
    shapeKind: 'freehand',
    label: 'Drawn Motion Path',
    x: Number(cx.toFixed(1)),
    y: Number(cy.toFixed(1)),
    rawPoints: relRaw,
    snappedPoints: simplified,
    snapClean: false,
    animStyle: 'draw-on',
  };
}

function buildSnappedCircle(cx, cy, w, h, relRaw) {
  const rx = w * 0.5;
  const ry = h * 0.5;
  const pts = [];
  for (let i = 0; i <= 40; i++) {
    const a = (i / 40) * Math.PI * 2 - Math.PI / 2;
    pts.push({ x: Number((Math.cos(a) * rx).toFixed(2)), y: Number((Math.sin(a) * ry).toFixed(2)) });
  }
  return {
    shapeKind: 'circle',
    label: 'Animated Circle Ring',
    x: Number(cx.toFixed(1)),
    y: Number(cy.toFixed(1)),
    rawPoints: relRaw,
    snappedPoints: pts,
    snapClean: true,
    animStyle: 'draw-on',
  };
}

function buildSnappedRect(cx, cy, w, h, relRaw) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const pts = [
    { x: Number((-hw).toFixed(2)), y: Number((-hh).toFixed(2)) },
    { x: Number(hw.toFixed(2)), y: Number((-hh).toFixed(2)) },
    { x: Number(hw.toFixed(2)), y: Number(hh.toFixed(2)) },
    { x: Number((-hw).toFixed(2)), y: Number(hh.toFixed(2)) },
    { x: Number((-hw).toFixed(2)), y: Number((-hh).toFixed(2)) },
  ];
  return {
    shapeKind: 'rect',
    label: 'Animated Callout Box',
    x: Number(cx.toFixed(1)),
    y: Number(cy.toFixed(1)),
    rawPoints: relRaw,
    snappedPoints: pts,
    snapClean: true,
    animStyle: 'draw-on',
  };
}

/**
 * Samples a polyline at uniform arc-length progress `t` in [0, 1].
 * Used both for partial path drawing AND for flying attached items along the drawn path!
 */
export function samplePathAtProgress(points = [], t = 1) {
  if (!Array.isArray(points) || points.length === 0) return { x: 0, y: 0, angle: 0 };
  if (points.length === 1) return { x: points[0].x, y: points[0].y, angle: 0 };

  const clamped = Math.max(0, Math.min(1, t));
  const dists = [0];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    total += dist(points[i - 1], points[i]);
    dists.push(total);
  }
  const target = total * clamped;
  for (let i = 1; i < points.length; i++) {
    if (dists[i] >= target || i === points.length - 1) {
      const seg = Math.max(1e-5, dists[i] - dists[i - 1]);
      const frac = Math.max(0, Math.min(1, (target - dists[i - 1]) / seg));
      const a = points[i - 1];
      const b = points[i];
      return {
        x: a.x + (b.x - a.x) * frac,
        y: a.y + (b.y - a.y) * frac,
        angle: Math.atan2(b.y - a.y, b.x - a.x),
      };
    }
  }
  const last = points[points.length - 1];
  return { x: last.x, y: last.y, angle: 0 };
}

/**
 * Evaluates world overlay position (xPct, yPct) if an overlay is attached to a drawn path!
 */
export function evaluateAttachedPathOverride(overlays = [], targetId, time, isTimeline = true) {
  if (!isTimeline || !targetId) return null;
  const pathOv = overlays.find((o) => o.type === 'drawn' && o.attachedTargetId === targetId && !o.hidden);
  if (!pathOv) return null;
  const pts = pathOv.snapClean ? pathOv.snappedPoints : pathOv.rawPoints;
  if (!pts || pts.length < 2) return null;
  const start = pathOv.startTime ?? 0;
  const speed = Math.max(0.3, pathOv.speed ?? 1.4);
  const p = evalEasing('inOutCubic', Math.max(0, Math.min(1, (time - start) / speed)));
  const sample = samplePathAtProgress(pts, p);
  return {
    x: (pathOv.x || 0) + sample.x * (pathOv.scale ?? 1),
    y: (pathOv.y || 0) + sample.y * (pathOv.scale ?? 1),
    angleDeg: (sample.angle * 180) / Math.PI,
  };
}

/**
 * Converts recorded 60Hz drag samples `[{ t, x, y }]` into clean monotonic animation clips.
 */
export function simplifyRecordedMotionToClips(samples = [], basePose = {}, makeIdFn = (p) => `${p}-${Math.random().toString(36).slice(2, 6)}`) {
  if (!Array.isArray(samples) || samples.length < 2) return [];
  const simplified = simplifyPolyline(samples, 0.08);
  const clips = [];
  for (let i = 0; i < simplified.length - 1; i++) {
    const a = simplified[i];
    const b = simplified[i + 1];
    if (b.t <= a.t + 0.04) continue;
    clips.push({
      id: makeIdFn('rec'),
      label: `Recorded Move ${i + 1}`,
      startTime: Number(a.t.toFixed(2)),
      endTime: Number(b.t.toFixed(2)),
      easing: i === simplified.length - 2 ? 'outCubic' : 'linear',
      from: { ...basePose, x: Number(a.x.toFixed(2)), y: Number(a.y.toFixed(2)) },
      to: { ...basePose, x: Number(b.x.toFixed(2)), y: Number(b.y.toFixed(2)) },
    });
  }
  return clips;
}

/**
 * Renders a self-drawing `drawn` overlay cleanly onto Canvas2D.
 */
export function drawDrawnMotionLayer({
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
  const pts = ov.snapClean ? ov.snappedPoints : ov.rawPoints;
  if (!Array.isArray(pts) || pts.length < 2) {
    return { x: cx - 30, y: cy - 30, w: 60, h: 60 };
  }

  const start = ov.startTime ?? 0;
  const dur = Math.max(0.25, ov.duration ?? 4);
  const localT = isTimeline ? Math.max(0, time - start) : dur * 0.7;
  const speed = Math.max(0.25, ov.speed ?? 0.9);
  const rawP = isTimeline ? Math.max(0, Math.min(1, localT / speed)) : 1;
  const trimP = evalEasing('outCubic', rawP);

  // Plan 2: clip scale/opacity arrive from the compositor (see drawBentoGridLayer).
  const sc = animScale ?? (ov.scale ?? 1);
  const rotRad = ((ov.rotation || 0) * Math.PI) / 180;
  const strokeCol = ov.strokeColor || '#09090B';
  const strokeW = Math.max(1.5, (ov.strokeWidth ?? 3) * scaleUnit);

  // Convert percentage points to pixel offsets
  const pxPts = pts.map((p) => ({ x: (p.x / 100) * w * sc, y: (p.y / 100) * h * sc }));
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let totalDist = 0;
  const cum = [0];
  for (let i = 0; i < pxPts.length; i++) {
    const p = pxPts[i];
    if (p.x < minX) minX = p.x;
    if (p.y < minY) minY = p.y;
    if (p.x > maxX) maxX = p.x;
    if (p.y > maxY) maxY = p.y;
    if (i > 0) {
      totalDist += dist(pxPts[i - 1], p);
      cum.push(totalDist);
    }
  }

  const budget = totalDist * trimP;

  ctx.save();
  ctx.translate(cx, cy);
  if (rotRad) ctx.rotate(rotRad);
  if (ov.animStyle === 'pulse' && isTimeline) {
    const ps = 1 + Math.sin(localT * 4.2) * 0.045;
    ctx.scale(ps, ps);
  }
  ctx.globalAlpha = Math.max(0, Math.min(1, animAlpha ?? (ov.opacity ?? 1)));
  if (ov.shadow === true) {
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 12 * scaleUnit;
  }

  ctx.strokeStyle = strokeCol;
  ctx.lineWidth = strokeW;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (ov.animStyle === 'loop-dash') {
    ctx.setLineDash([strokeW * 4, strokeW * 2.5]);
    ctx.lineDashOffset = isTimeline ? -localT * strokeW * 16 : 0;
  }

  ctx.beginPath();
  ctx.moveTo(pxPts[0].x, pxPts[0].y);
  let tip = pxPts[0];
  let prevTip = pxPts[0];
  for (let i = 1; i < pxPts.length; i++) {
    if (cum[i] <= budget) {
      ctx.lineTo(pxPts[i].x, pxPts[i].y);
      prevTip = pxPts[i - 1];
      tip = pxPts[i];
    } else {
      const seg = Math.max(1e-4, cum[i] - cum[i - 1]);
      const f = Math.max(0, Math.min(1, (budget - cum[i - 1]) / seg));
      const ix = pxPts[i - 1].x + (pxPts[i].x - pxPts[i - 1].x) * f;
      const iy = pxPts[i - 1].y + (pxPts[i].y - pxPts[i - 1].y) * f;
      ctx.lineTo(ix, iy);
      prevTip = pxPts[i - 1];
      tip = { x: ix, y: iy };
      break;
    }
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Spring arrowhead pop for arrows!
  if (ov.shapeKind === 'arrow' && trimP > 0.72) {
    const ang = Math.atan2(tip.y - prevTip.y, tip.x - prevTip.x);
    const hs = Math.max(10, strokeW * 4.2) * evalSpring((trimP - 0.72) / 0.28, { stiffness: 360, damping: 16 });
    ctx.beginPath();
    ctx.moveTo(tip.x - Math.cos(ang - 0.55) * hs, tip.y - Math.sin(ang - 0.55) * hs);
    ctx.lineTo(tip.x, tip.y);
    ctx.lineTo(tip.x - Math.cos(ang + 0.55) * hs, tip.y - Math.sin(ang + 0.55) * hs);
    ctx.stroke();
  }

  ctx.restore();
  const pad = Math.max(14, strokeW * 2);
  return {
    x: cx + minX - pad,
    y: cy + minY - pad,
    w: Math.max(36, maxX - minX + pad * 2),
    h: Math.max(36, maxY - minY + pad * 2),
  };
}
