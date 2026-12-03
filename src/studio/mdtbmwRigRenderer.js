/**
 * LvnRotate v6.0 — MDTBMW Parametric 60fps Motion Rig Renderer (18 Live Rigs)
 * Renders Digital CTRL hand-inked isometric vector rigs, paper-edge traces,
 * blueprint chapter cards, social keycap cascades, and contextual smoked-glass/hollow
 * overlays directly on Canvas2D at 60fps with zero external dependencies.
 */

import { splitFluxSafeRuns } from './kineticTextEngine';

const clamp = (v, lo = 0, hi = 1) => Math.max(lo, Math.min(hi, v));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, t0, t1) => clamp((t - t0) / Math.max(1e-5, t1 - t0), 0, 1);

const easeOutExpo = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * x));
const easeInExpo = (x) => (x <= 0 ? 0 : Math.pow(2, 10 * (x - 1)));
const easeOutCubic = (x) => 1 - Math.pow(1 - x, 3);
const easeOutBack = (x, s = 1.8) => {
  const t = x - 1;
  return 1 + (s + 1) * t * t * t + s * t * t;
};
const easeInBack = (x, s = 1.85) => (s + 1) * x * x * x - s * x * x;

export function keyPressDip(localT, hitT = 0.36, depth = 18) {
  const dt = localT - hitT;
  if (dt < 0 || dt > 0.48) return 0;
  return depth * Math.exp(-10.5 * dt) * Math.sin(Math.min(1, dt / 0.055) * Math.PI * 0.5 + dt * 15);
}

export function evaluateMdtbmwSpeedRamp(localT, duration = 3.0, hasExit = true) {
  const dur = Math.max(0.4, duration);
  const inP = seg(localT, 0, Math.min(0.22, dur * 0.2));
  const outP = hasExit ? seg(localT, dur - Math.min(0.2, dur * 0.18), dur) : 0;
  let dy = lerp(42, 0, easeOutExpo(inP));
  let sx = 1;
  let sy = 1;
  let alpha = clamp(inP * 4.5, 0, 1);
  const life = clamp(localT / dur, 0, 1);
  const microScale = lerp(0.985, 1.018, life);
  if (outP > 0) {
    const d = easeInBack(outP, 1.8);
    dy += d * 210;
    sy = 1 + Math.max(0, d) * 0.18;
    sx = 1 - Math.max(0, d) * 0.06;
    alpha *= 1 - easeInExpo(clamp((outP - 0.3) / 0.7, 0, 1));
  }
  return {
    dy,
    scaleX: microScale * sx,
    scaleY: microScale * sy,
    alpha: clamp(alpha, 0, 1),
    inProgress: inP,
    outProgress: outP,
  };
}

export const MDTBMW_RIG_CATEGORIES = [
  'All',
  'Keycaps',
  'Diagrams',
  'Social & CTA',
  'Overlays & Sparks',
  'Chapters',
];

export const MDTBMW_RIG_CATALOG = [
  { id: 'iso-keycap', name: 'Isometric 3D Keycap', category: 'Keycaps', badge: 'CTRL', desc: 'Digital CTRL mechanical keycap that slams, presses, and sparks', defaults: { legend: 'CTRL', label: 'TAKE CONTROL', sublabel: '', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'exploded-stack', name: 'Exploded Tech Stack', category: 'Diagrams', badge: '3-Tier', desc: '3-layer isometric plates springing apart with </> code glyph', defaults: { legend: '</>', label: 'TECH STACK', sublabel: 'full breakdown', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'download-tray', name: 'Download Tray & Bounce', category: 'Social & CTA', badge: 'Bounce', desc: 'Hand-inked tray with double-bouncing yellow arrow & ripples', defaults: { legend: '', label: 'DOWNLOAD IT', sublabel: 'try it yourself', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'speech-drop', name: 'Elastic Speech Drop', category: 'Social & CTA', badge: 'Drop', desc: 'Speech bubble drops with squash + waving dots & oval loop', defaults: { legend: '', label: 'FEEDBACK', sublabel: 'if you want.', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'browser-click', name: 'Browser + Cursor Click', category: 'Social & CTA', badge: 'URL', desc: 'Drawing minimalist browser frame + cursor swoop & click ripple', defaults: { legend: 'demopage.app', label: 'demopage.app', sublabel: 'Check my website', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'social-keycaps', name: 'Social Keycap Cascade', category: 'Keycaps', badge: 'FB/IG/X', desc: 'Sequential FB, IG, Twitter (yellow slash!) & slamming X keycap', defaults: { legend: 'X', label: 'FACEBOOK · INSTAGRAM · X', sublabel: 'check my socials', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'wireframe-globe', name: 'Wireframe Globe + Handle', category: 'Social & CTA', badge: '@Handle', desc: 'Spinning wireframe globe + orbiting dot + tactile @handle pill', defaults: { legend: '@demopage', label: '@demopage', sublabel: 'anywhere on the internet', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'fanned-cards', name: 'Fanned Post Cards', category: 'Diagrams', badge: '3-Card', desc: '3 hand-inked post cards fanning out with lightning & star glyphs', defaults: { legend: '@demopage', label: 'THIS CHALLENGE.', sublabel: 'see my posts', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'winding-trail', name: 'Winding Map Trail', category: 'Diagrams', badge: 'Path', desc: 'Animated dashed yellow S-curve path from @handle to domain', defaults: { legend: '@demopage', label: 'demopage.app', sublabel: 'find your way there', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'install-trio', name: 'Download · Install · GO', category: 'Keycaps', badge: '0-100%', desc: 'Phone arrow + live 0–100% progress bar + slamming GO keycap', defaults: { legend: 'GO', label: "LET'S GO", sublabel: 'download · install', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'waving-star', name: 'Living Star & Heart', category: 'Social & CTA', badge: 'Mascot', desc: '6-point MDTBMW smiling star with waving arms + pulsing heart', defaults: { legend: '', label: 'VERY HAPPY', sublabel: 'give me your feedback', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'cover-finale', name: 'Cover-Style Finale', category: 'Chapters', badge: 'Outro', desc: 'Monumental white + yellow lockup with double sweeping underline', defaults: { legend: 'demopage.app', label: 'THANK YOU', sublabel: 'VERY MUCH.', accentColor: '#F5C518', surfaceMode: 'dark' } },
  { id: 'chapter-card', name: 'Blueprint Chapter Card', category: 'Chapters', badge: 'Phase', desc: 'Hollow Figma blueprint frame, 4 corner handles + riding pen', defaults: { legend: 'PHASE 01 · PEN & PAPER', label: 'SKETCHING', sublabel: '', accentColor: '#F5C518', surfaceMode: 'hollow' } },
  { id: 'paper-trace', name: 'Paper-Edge Trace + Sparks', category: 'Overlays & Sparks', badge: 'Outline', desc: 'Hollow 4-corner polygon tracing paper/screen + corner sparks', defaults: { legend: '', label: '', sublabel: '', accentColor: '#F5C518', surfaceMode: 'hollow', hollowOnly: true } },
  { id: 'target-callout', name: 'Dashed Target + Arrow', category: 'Overlays & Sparks', badge: 'Callout', desc: 'Hollow dashed highlight box + curved ink pointer & label', defaults: { legend: '01 · FOCUS', label: 'BALANCE CARD', sublabel: 'start from top', accentColor: '#F5C518', surfaceMode: 'light', hollowOnly: true } },
  { id: 'flow-tracker', name: '3-Step Flow Tracker', category: 'Overlays & Sparks', badge: '01-03', desc: 'Sequential 3-item outline rail with live ticks & bouncing bell', defaults: { legend: 'NAV DRAWER|ONBOARDING|NOTIFICATIONS', label: '', sublabel: '', accentColor: '#F5C518', surfaceMode: 'light', hollowOnly: true } },
  { id: 'figma-frame', name: 'Figma Selection Frame', category: 'Overlays & Sparks', badge: 'Hollow', desc: 'Hollow yellow selection rectangle + 4 square handles & sparks', defaults: { legend: 'LOW-FI PROTOTYPE', label: '', sublabel: '', accentColor: '#F5C518', surfaceMode: 'hollow', hollowOnly: true } },
  { id: 'prototype-rails', name: 'Prototype Flank Rails', category: 'Overlays & Sparks', badge: 'Screens', desc: 'Hollow flank rails + live smoked-glass SCREEN 01/06 counter', defaults: { legend: 'ONBOARDING|SIGN UP|HOME|ACTIVITY|DRAWER|SYSTEM', label: 'FINISHED PROTOTYPE', sublabel: '', accentColor: '#F5C518', surfaceMode: 'glass', hollowOnly: true } },
];

export const MDTBMW_RIG_MAP = Object.fromEntries(MDTBMW_RIG_CATALOG.map((r) => [r.id, r]));

// ── Canvas2D Helpers ──────────────────────────────────────────────────────────

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  const rr = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawPolylineTrim(ctx, pts, pDraw, pErase = 0, closed = false) {
  if (!pts || pts.length < 2 || pDraw <= 0.005 || pErase >= 0.995) return;
  const full = closed ? [...pts, pts[0]] : pts;
  const segLens = [];
  let total = 0;
  for (let i = 1; i < full.length; i++) {
    const l = Math.hypot(full[i].x - full[i - 1].x, full[i].y - full[i - 1].y);
    segLens.push(l);
    total += l;
  }
  if (total <= 1e-4) return;
  const startDist = total * easeInExpo(clamp(pErase, 0, 1));
  const endDist = total * easeOutExpo(clamp(pDraw, 0, 1));
  if (endDist <= startDist + 0.5) return;

  ctx.beginPath();
  let acc = 0;
  let started = false;
  for (let i = 1; i < full.length; i++) {
    const sl = segLens[i - 1];
    const nextAcc = acc + sl;
    if (nextAcc >= startDist && acc <= endDist && sl > 1e-4) {
      const t0 = clamp((startDist - acc) / sl, 0, 1);
      const t1 = clamp((endDist - acc) / sl, 0, 1);
      const x0 = lerp(full[i - 1].x, full[i].x, t0);
      const y0 = lerp(full[i - 1].y, full[i].y, t0);
      const x1 = lerp(full[i - 1].x, full[i].x, t1);
      const y1 = lerp(full[i - 1].y, full[i].y, t1);
      if (!started) {
        ctx.moveTo(x0, y0);
        started = true;
      }
      ctx.lineTo(x1, y1);
    }
    acc = nextAcc;
  }
  ctx.stroke();
}

function sampleQuadCurve(p0, p1, p2, steps = 28) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    pts.push({
      x: mt * mt * p0.x + 2 * mt * t * p1.x + t * t * p2.x,
      y: mt * mt * p0.y + 2 * mt * t * p1.y + t * t * p2.y,
    });
  }
  return pts;
}

function drawFluxSafeCentered(ctx, text, cx, cy, size, fill, stroke = null) {
  const str = String(text || '').toUpperCase();
  const runs = splitFluxSafeRuns(str);
  const fluxFont = `1000 ${size}px 'Flux Variable', 'Archivo', sans-serif`;
  const punctFont = `700 ${Math.round(size * 0.9)}px 'Inter Display', 'Inter', sans-serif`;
  let totalW = 0;
  const measured = runs.map((r) => {
    ctx.font = r.safe ? fluxFont : punctFont;
    const w = ctx.measureText(r.text).width;
    totalW += w;
    return { ...r, w };
  });
  let x = cx - totalW / 2;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  for (const m of measured) {
    ctx.font = m.safe ? fluxFont : punctFont;
    const dy = m.safe ? 0 : -size * 0.03;
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fillText(m.text, x, cy + dy);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.strokeText(m.text, x, cy + dy);
    }
    x += m.w;
  }
}

function resolvePalette(ov) {
  const mode = ov.surfaceMode || 'dark';
  const yellow = ov.accentColor || '#F5C518';
  const hollow = Boolean(ov.hollowOnly) || mode === 'hollow';
  if (mode === 'light') {
    return { ink: '#111212', inv: '#FFFFFF', yellow, glass: 'rgba(255,255,255,0.72)', hollow, mode };
  }
  if (mode === 'glass') {
    return { ink: '#FFFFFF', inv: '#000000', yellow, glass: 'rgba(14,15,16,0.68)', hollow, mode };
  }
  return { ink: '#FFFFFF', inv: '#000000', yellow, glass: 'rgba(14,15,16,0.68)', hollow, mode };
}

/**
 * Reusable Digital CTRL Isometric 3D Mechanical Keycap drawing helper (Canvas2D)
 */
function drawIsometricKeycap(ctx, cx, cy, size, legend, { ink, yellow, hollow, topYellow = false, dip = 0 }) {
  const s = size / 240;
  ctx.save();
  ctx.translate(cx, cy + dip * s);
  ctx.scale(s, s);
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  // Left angled beveled wall (MDTBMW Yellow)
  if (!hollow) {
    ctx.fillStyle = yellow;
    ctx.beginPath();
    ctx.moveTo(-74, -22);
    ctx.lineTo(-108, 42);
    ctx.lineTo(0, 108);
    ctx.lineTo(0, 22);
    ctx.closePath();
    ctx.fill();

    // Right angled beveled wall (Pure Black)
    ctx.fillStyle = '#000000';
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.lineTo(0, 108);
    ctx.lineTo(108, 42);
    ctx.lineTo(74, -22);
    ctx.closePath();
    ctx.fill();
  }

  // Subtle hand-inked reflections
  ctx.strokeStyle = ink;
  ctx.lineWidth = 2.4;
  ctx.globalAlpha *= 0.85;
  ctx.beginPath();
  ctx.moveTo(-10, 30); ctx.lineTo(-10, 96);
  ctx.moveTo(10, 30); ctx.lineTo(10, 96);
  ctx.moveTo(18, 90); ctx.lineTo(96, 42);
  ctx.stroke();
  ctx.globalAlpha /= 0.85;

  // Front vertical ridge & outer silhouette contour
  ctx.strokeStyle = ink;
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(0, 22); ctx.lineTo(0, 108);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, -68);
  ctx.lineTo(74, -22);
  ctx.lineTo(108, 42);
  ctx.lineTo(0, 108);
  ctx.lineTo(-108, 42);
  ctx.lineTo(-74, -22);
  ctx.closePath();
  ctx.stroke();

  // Top dish diamond
  ctx.beginPath();
  ctx.moveTo(0, -66);
  ctx.lineTo(72, -22);
  ctx.lineTo(0, 22);
  ctx.lineTo(-72, -22);
  ctx.closePath();
  if (!hollow) {
    ctx.fillStyle = topYellow ? yellow : '#000000';
    ctx.fill();
  }
  ctx.lineWidth = 5.2;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Inner chamfer line
  ctx.beginPath();
  ctx.moveTo(0, -54);
  ctx.lineTo(58, -22);
  ctx.lineTo(0, 10);
  ctx.lineTo(-58, -22);
  ctx.closePath();
  ctx.lineWidth = 2.4;
  ctx.strokeStyle = ink;
  ctx.stroke();

  // Mathematically locked isometric perspective legend!
  if (legend) {
    ctx.save();
    ctx.transform(0.84, -0.5, 0.84, 0.5, 0, -22);
    const fs = legend.length > 4 ? 26 : legend.length > 2 ? 34 : 42;
    drawFluxSafeCentered(ctx, legend, 0, 2, fs, topYellow ? '#000000' : yellow);
    ctx.restore();
  }

  ctx.restore();
}

function drawSparkBurst(ctx, x, y, r, color, pDraw, pErase = 0) {
  const dirs = [
    [-0.7, -0.7],
    [0, -1],
    [0.7, -0.7],
  ];
  ctx.save();
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  dirs.forEach(([dx, dy], i) => {
    drawPolylineTrim(
      ctx,
      [
        { x: x + dx * r * 0.45, y: y + dy * r * 0.45 },
        { x: x + dx * r, y: y + dy * r },
      ],
      clamp(pDraw - i * 0.08, 0, 1),
      pErase
    );
  });
  ctx.restore();
}

/**
 * Main Canvas2D Entrypoint for `ov.type === 'mdtbmw-rig'`
 */
export function drawMdtbmwRig(ctx, ov, localT, dur, stageW, stageH, isExport = false) {
  const rigId = ov.rigId || 'iso-keycap';
  const pal = resolvePalette(ov);
  const scaleUnit = Math.min(stageW, stageH) / 1080;
  const userScale = (ov.scale ?? 1) * scaleUnit;
  const cx = stageW * 0.5 + ((ov.x ?? 0) / 100) * stageW;
  const cy = stageH * 0.5 + ((ov.y ?? 0) / 100) * stageH;
  const env = evaluateMdtbmwSpeedRamp(localT, dur, ov.speedRampExit !== false);
  const outErase = ov.speedRampExit !== false ? seg(localT, dur - 0.34, dur - 0.12) : 0;

  if (env.alpha <= 0.005) return null;

  const rawOp = ov.opacity ?? 1;
  const opFrac = rawOp > 1 ? rawOp / 100 : rawOp;
  const baseAlpha = Math.max(0, Math.min(1, opFrac)) * env.alpha;
  let bounds = { x: cx - 180 * userScale, y: cy - 130 * userScale, w: 360 * userScale, h: 260 * userScale };

  ctx.save();
  ctx.globalAlpha = baseAlpha;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Full-stage normalized rigs (paper-trace, figma-frame, prototype-rails, chapter-card)
  if (rigId === 'paper-trace') {
    const q = Array.isArray(ov.quad) && ov.quad.length === 4
      ? ov.quad.map((pt) =>
          Array.isArray(pt)
            ? { x: pt[0] * stageW, y: pt[1] * stageH }
            : { x: pt.x * stageW, y: pt.y * stageH }
        )
      : [
          { x: stageW * 0.24, y: stageH * 0.25 },
          { x: stageW * 0.84, y: stageH * 0.30 },
          { x: stageW * 0.82, y: stageH * 0.98 },
          { x: stageW * 0.22, y: stageH * 0.98 },
        ];
    ctx.strokeStyle = pal.yellow;
    ctx.lineWidth = 6 * scaleUnit;
    drawPolylineTrim(ctx, q, seg(localT, 0.04, 0.72), outErase, true);

    // Corner sparks at top-left & top-right corners
    drawSparkBurst(ctx, q[0].x - 16 * scaleUnit, q[0].y - 16 * scaleUnit, 42 * scaleUnit, pal.yellow, seg(localT, 0.35, 0.72), seg(localT, 1.45, 1.85));
    drawSparkBurst(ctx, q[1].x + 16 * scaleUnit, q[1].y - 16 * scaleUnit, 42 * scaleUnit, '#111212', seg(localT, 0.42, 0.78), seg(localT, 1.52, 1.92));

    const xs = q.map((p) => p.x);
    const ys = q.map((p) => p.y);
    bounds = { x: Math.min(...xs), y: Math.min(...ys), w: Math.max(...xs) - Math.min(...xs), h: Math.max(...ys) - Math.min(...ys) };
    ctx.restore();
    return bounds;
  }

  if (rigId === 'figma-frame') {
    const fw = (ov.boxW || 420) * userScale;
    const fh = (ov.boxH || 660) * userScale;
    const rx = cx - fw / 2;
    const ry = cy - fh / 2;
    const pts = [
      { x: rx, y: ry },
      { x: rx + fw, y: ry },
      { x: rx + fw, y: ry + fh },
      { x: rx, y: ry + fh },
    ];
    ctx.strokeStyle = pal.yellow;
    ctx.lineWidth = 5 * scaleUnit;
    drawPolylineTrim(ctx, pts, seg(localT, 0.05, 0.68), outErase, true);
    const hs = 18 * scaleUnit;
    const hp = easeOutBack(seg(localT, 0.2, 0.48), 1.6) * (1 - outErase);
    ctx.strokeStyle = pal.mode === 'light' ? '#111212' : '#FFFFFF';
    ctx.lineWidth = 3.5 * scaleUnit;
    pts.forEach((pt) => {
      if (hp > 0.02) {
        const s2 = hs * hp;
        ctx.strokeRect(pt.x - s2 / 2, pt.y - s2 / 2, s2, s2);
      }
    });
    drawSparkBurst(ctx, rx + fw + 22 * scaleUnit, ry - 18 * scaleUnit, 34 * scaleUnit, pal.yellow, seg(localT, 0.35, 0.68), seg(localT, 1.5, 1.9));
    bounds = { x: rx, y: ry, w: fw, h: fh };
    ctx.restore();
    return bounds;
  }

  if (rigId === 'prototype-rails') {
    const rw = (ov.boxW || 530) * userScale;
    const rh = (ov.boxH || 960) * userScale;
    const lx = cx - rw / 2;
    const rx = cx + rw / 2;
    const ty = cy - rh / 2;
    const by = cy + rh / 2;
    ctx.strokeStyle = pal.yellow;
    ctx.lineWidth = 5 * scaleUnit;
    drawPolylineTrim(ctx, [{ x: lx, y: ty }, { x: lx, y: by }], seg(localT, 0.04, 0.52), outErase);
    drawPolylineTrim(ctx, [{ x: rx, y: ty }, { x: rx, y: by }], seg(localT, 0.04, 0.52), outErase);

    // Live cycling screen counter on right flank
    const names = String(ov.legend || 'ONBOARDING|SIGN UP|HOME|ACTIVITY').split('|').map((s) => s.trim()).filter(Boolean);
    const screenIdx = Math.min(names.length - 1, Math.floor((clamp(localT / Math.max(0.5, dur), 0, 0.999)) * names.length));
    const bx = rx + 36 * scaleUnit;
    const byC = cy - 52 * scaleUnit;
    drawRoundedRectPath(ctx, bx, byC, 340 * scaleUnit, 104 * scaleUnit, 16 * scaleUnit);
    ctx.fillStyle = 'rgba(14,15,16,0.68)';
    ctx.fill();
    ctx.strokeStyle = pal.yellow;
    ctx.lineWidth = 2.5 * scaleUnit;
    ctx.stroke();

    ctx.fillStyle = pal.yellow;
    ctx.font = `500 ${18 * scaleUnit}px 'DM Mono', monospace`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(`SCREEN 0${screenIdx + 1} / 0${names.length}`, bx + 22 * scaleUnit, byC + 32 * scaleUnit);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `1000 ${34 * scaleUnit}px 'Flux Variable', sans-serif`;
    ctx.fillText((names[screenIdx] || 'SCREEN').toUpperCase(), bx + 22 * scaleUnit, byC + 72 * scaleUnit);
    bounds = { x: lx, y: ty, w: rw + 380 * scaleUnit, h: rh };
    ctx.restore();
    return bounds;
  }

  // Transform around overlay anchor with speed-ramp envelope
  ctx.translate(cx, cy + env.dy * scaleUnit);
  ctx.scale(env.scaleX * userScale, env.scaleY * userScale);

  const bob = Math.sin(localT * 4.8) * 4.5;

  // ── 1. ISO-KEYCAP ──────────────────────────────────────────────────────────
  if (rigId === 'iso-keycap') {
    const dip = keyPressDip(localT, 0.36, 22);
    drawIsometricKeycap(ctx, 0, -24 + bob, 240, ov.legend || 'CTRL', { ink: pal.ink, yellow: pal.yellow, hollow: pal.hollow, dip });
    drawSparkBurst(ctx, 0, -108, 42, pal.yellow, seg(localT, 0.42, 0.72), seg(localT, 1.05, 1.35));
    if (ov.label) {
      drawFluxSafeCentered(ctx, ov.label, 0, 128, 48, pal.ink);
      const ul = sampleQuadCurve({ x: -160, y: 162 }, { x: 0, y: 150 }, { x: 160, y: 160 });
      ctx.strokeStyle = pal.yellow;
      ctx.lineWidth = 6;
      drawPolylineTrim(ctx, ul, seg(localT, 0.45, 0.88), outErase);
    }
  }

  // ── 2. EXPLODED-STACK ──────────────────────────────────────────────────────
  else if (rigId === 'exploded-stack') {
    const exp = easeOutBack(seg(localT, 0.16, 0.85), 1.45);
    const drawDiamondSlab = (yOff, fillTop, strokeCol, glyph) => {
      ctx.save();
      ctx.translate(0, yOff);
      ctx.beginPath();
      ctx.moveTo(0, -48); ctx.lineTo(116, 12); ctx.lineTo(0, 72); ctx.lineTo(-116, 12); ctx.closePath();
      if (!pal.hollow) { ctx.fillStyle = fillTop; ctx.fill(); }
      ctx.strokeStyle = strokeCol; ctx.lineWidth = 5; ctx.stroke();
      // Thickness skirt
      ctx.beginPath();
      ctx.moveTo(-116, 12); ctx.lineTo(-116, 30); ctx.lineTo(0, 90); ctx.lineTo(116, 30); ctx.lineTo(116, 12);
      ctx.stroke();
      if (glyph) {
        ctx.save();
        ctx.transform(0.84, -0.5, 0.84, 0.5, 0, 12);
        ctx.fillStyle = pal.yellow;
        ctx.font = "500 38px 'DM Mono', monospace";
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText(glyph, 0, 4);
        ctx.restore();
      }
      ctx.restore();
    };
    drawDiamondSlab(lerp(10, 62, exp) + bob * 0.5, '#000000', pal.ink, null);
    drawDiamondSlab(bob, pal.yellow, pal.ink, null);
    drawDiamondSlab(lerp(-10, -64, exp) + bob * 1.2, '#000000', pal.ink, ov.legend || '</>');
    if (ov.label) drawFluxSafeCentered(ctx, ov.label, 0, 178, 44, pal.yellow);
  }

  // ── 3. DOWNLOAD-TRAY ───────────────────────────────────────────────────────
  else if (rigId === 'download-tray') {
    const b1 = -Math.abs(Math.sin(Math.max(0, localT - 0.35) * 9.5)) * 26 * Math.exp(-Math.max(0, localT - 0.35) * 2.2);
    const dropIn = lerp(-95, 0, easeOutExpo(seg(localT, 0.08, 0.42)));
    ctx.save();
    ctx.translate(0, dropIn + b1);
    ctx.strokeStyle = pal.yellow;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(0, -110); ctx.lineTo(0, 16);
    ctx.moveTo(-48, -28); ctx.lineTo(0, 22); ctx.lineTo(48, -28);
    ctx.stroke();
    ctx.restore();

    // U-Tray drawing on
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 9;
    drawPolylineTrim(ctx, [{ x: -108, y: 18 }, { x: -108, y: 82 }, { x: 108, y: 82 }, { x: 108, y: 18 }], seg(localT, 0.05, 0.42), outErase);
    ctx.strokeStyle = pal.yellow;
    ctx.lineWidth = 6;
    drawPolylineTrim(ctx, [{ x: -96, y: 94 }, { x: 96, y: 94 }], seg(localT, 0.16, 0.48), outErase);
    if (ov.label) drawFluxSafeCentered(ctx, ov.label, 0, 146, 46, pal.ink);
  }

  // ── 4. SPEECH-DROP ─────────────────────────────────────────────────────────
  else if (rigId === 'speech-drop') {
    const bp = seg(localT, 0.02, 0.42);
    const dropY = lerp(-130, -34, easeOutBack(bp, 1.5));
    const sq = Math.exp(-Math.max(0, localT - 0.28) * 9) * Math.sin(Math.max(0, localT - 0.28) * 22) * 0.12;
    ctx.save();
    ctx.translate(0, dropY);
    ctx.scale(1 + sq, 1 - sq);
    drawRoundedRectPath(ctx, -104, -62, 208, 114, 24);
    if (!pal.hollow) { ctx.fillStyle = '#000000'; ctx.fill(); }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 7; ctx.stroke();
    // 3 waving yellow dots
    [-42, 0, 42].forEach((dx, i) => {
      const dy = Math.sin(Math.max(0, localT - 0.3 - i * 0.12) * 10) * 8;
      ctx.fillStyle = pal.yellow;
      ctx.beginPath();
      ctx.arc(dx, -5 + dy, 10, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    if (ov.label) {
      drawFluxSafeCentered(ctx, ov.label, 0, 88, 52, pal.ink);
      // Hand-drawn yellow oval loop
      const oval = [];
      for (let i = 0; i <= 42; i++) {
        const a = (i / 42) * Math.PI * 2 - 0.4;
        oval.push({ x: Math.cos(a) * 192, y: 88 + Math.sin(a) * 52 });
      }
      ctx.strokeStyle = pal.yellow; ctx.lineWidth = 6;
      drawPolylineTrim(ctx, oval, seg(localT, 0.42, 0.92), outErase);
    }
  }

  // ── 5. BROWSER-CLICK ───────────────────────────────────────────────────────
  else if (rigId === 'browser-click') {
    const bw = 540;
    const bh = 220;
    const rx = -bw / 2;
    const ry = -bh / 2;
    if (!pal.hollow) {
      drawRoundedRectPath(ctx, rx, ry + 8, bw, bh, 22);
      ctx.fillStyle = pal.yellow; ctx.fill();
      drawRoundedRectPath(ctx, rx, ry, bw, bh, 22);
      ctx.fillStyle = pal.mode === 'glass' ? pal.glass : '#000000'; ctx.fill();
    }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 6;
    drawPolylineTrim(ctx, [{ x: rx, y: ry }, { x: rx + bw, y: ry }, { x: rx + bw, y: ry + bh }, { x: rx, y: ry + bh }], seg(localT, 0.04, 0.45), outErase, true);
    drawPolylineTrim(ctx, [{ x: rx, y: ry + 48 }, { x: rx + bw, y: ry + 48 }], seg(localT, 0.22, 0.52), outErase);
    [rx + 28, rx + 52, rx + 76].forEach((dx, i) => {
      ctx.fillStyle = i === 0 ? pal.yellow : pal.ink;
      ctx.globalAlpha = baseAlpha * (i === 0 ? 1 : 0.45);
      ctx.beginPath(); ctx.arc(dx, ry + 24, 7, 0, Math.PI * 2); ctx.fill();
    });
    ctx.globalAlpha = baseAlpha;
    drawFluxSafeCentered(ctx, ov.label || ov.legend || 'demopage.app', 0, 12, 62, pal.ink);
    // Yellow highlight sweep
    const hlW = 420 * easeOutExpo(seg(localT, 0.56, 0.95));
    if (hlW > 2) {
      ctx.fillStyle = pal.yellow;
      drawRoundedRectPath(ctx, -210, 56, hlW, 10, 5);
      ctx.fill();
    }
    // Swooping cursor + click ripple
    const cp = easeOutExpo(seg(localT, 0.28, 0.62));
    const curX = lerp(280, 195, cp);
    const curY = lerp(120, 42, cp);
    const ripP = seg(localT, 0.62, 1.05);
    if (ripP > 0 && ripP < 1) {
      ctx.strokeStyle = pal.yellow; ctx.lineWidth = 4;
      ctx.globalAlpha = baseAlpha * (1 - ripP);
      ctx.beginPath(); ctx.arc(195, 42, lerp(10, 52, easeOutExpo(ripP)), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = baseAlpha;
    }
    ctx.save();
    ctx.translate(curX, curY);
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(0, 48); ctx.lineTo(14, 34); ctx.lineTo(26, 54); ctx.lineTo(36, 48); ctx.lineTo(24, 28); ctx.lineTo(42, 28); ctx.closePath();
    ctx.fillStyle = pal.yellow; if (!pal.hollow) ctx.fill();
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 4; ctx.stroke();
    ctx.restore();
  }

  // ── 6. SOCIAL-KEYCAPS ──────────────────────────────────────────────────────
  else if (rigId === 'social-keycaps') {
    const keys = [
      { x: -240, leg: 'FB', at: 0.08, topY: false },
      { x: -80, leg: 'IG', at: 0.34, topY: false },
      { x: 80, leg: 'TW', at: 0.6, topY: false, slash: true },
      { x: 240, leg: 'X', at: 0.96, topY: true },
    ];
    keys.forEach((k) => {
      const p = seg(localT, k.at, k.at + 0.24);
      if (p <= 0) return;
      const eb = easeOutBack(p, 1.7);
      const dip = keyPressDip(localT, k.at + 0.1, 16);
      ctx.save();
      ctx.globalAlpha = baseAlpha * clamp(p * 4, 0, 1);
      ctx.translate(k.x, lerp(72, 0, eb));
      if (k.slash) {
        const sp = easeOutExpo(seg(localT, 0.85, 1.1));
        ctx.rotate(-0.1 * sp);
      }
      drawIsometricKeycap(ctx, 0, 0, 148, k.leg, { ink: pal.ink, yellow: pal.yellow, hollow: pal.hollow, topYellow: k.topY, dip });
      if (k.slash) {
        ctx.strokeStyle = pal.yellow; ctx.lineWidth = 8;
        drawPolylineTrim(ctx, [{ x: -64, y: 54 }, { x: 64, y: -54 }], seg(localT, 0.82, 1.08));
      }
      ctx.restore();
    });
    drawSparkBurst(ctx, 240, -68, 34, pal.yellow, seg(localT, 1.04, 1.32), seg(localT, 1.55, 1.85));
  }

  // ── 7. WIREFRAME-GLOBE ─────────────────────────────────────────────────────
  else if (rigId === 'wireframe-globe') {
    const gx = -175;
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.arc(gx, 0, 96, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(gx, 0, Math.max(14, 52 + Math.sin(localT * 3.5) * 20), 96, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.ellipse(gx, 0, Math.max(10, 24 + Math.cos(localT * 3.5) * 18), 96, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx - 96, 0); ctx.lineTo(gx + 96, 0); ctx.stroke();
    // Orbiting signal dot
    const a = localT * 3.4;
    ctx.fillStyle = pal.yellow;
    ctx.beginPath(); ctx.arc(gx + Math.cos(a) * 96, Math.sin(a) * 28, 10, 0, Math.PI * 2); ctx.fill();
    // Handle Keycap Pill on right
    const px = -24;
    const py = -54;
    drawRoundedRectPath(ctx, px, py + 8, 340, 108, 18);
    ctx.fillStyle = pal.ink; if (!pal.hollow) ctx.fill();
    drawRoundedRectPath(ctx, px, py, 340, 108, 18);
    ctx.fillStyle = pal.yellow; if (!pal.hollow) ctx.fill();
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 5; ctx.stroke();
    drawFluxSafeCentered(ctx, ov.legend || ov.label || '@demopage', px + 170, py + 56, 52, pal.hollow ? pal.yellow : '#000000');
  }

  // ── 8. FANNED-CARDS ────────────────────────────────────────────────────────
  else if (rigId === 'fanned-cards') {
    const fan = easeOutBack(seg(localT, 0.08, 0.56), 1.55);
    const drawCard = (dx, rot, isFront) => {
      ctx.save();
      ctx.translate(dx, bob * (isFront ? 1 : 0.6));
      ctx.rotate(rot);
      drawRoundedRectPath(ctx, -84, -108, 168, 216, 18);
      if (!pal.hollow) { ctx.fillStyle = '#000000'; ctx.fill(); }
      ctx.strokeStyle = isFront ? pal.yellow : pal.ink; ctx.lineWidth = isFront ? 6 : 4.5; ctx.stroke();
      ctx.fillStyle = pal.yellow;
      ctx.beginPath(); ctx.arc(-48, -72, 12, 0, Math.PI * 2); ctx.fill();
      drawRoundedRectPath(ctx, -64, -44, 128, 92, 12);
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.5; ctx.stroke();
      // Lightning bolt in center card
      if (isFront) {
        ctx.beginPath();
        ctx.moveTo(6, -30); ctx.lineTo(-14, 4); ctx.lineTo(2, 4); ctx.lineTo(-6, 36); ctx.lineTo(18, -4); ctx.lineTo(2, -4); ctx.closePath();
        ctx.fillStyle = pal.yellow; ctx.fill();
      }
      ctx.strokeStyle = pal.ink; ctx.lineWidth = 5;
      drawPolylineTrim(ctx, [{ x: -62, y: 74 }, { x: 56, y: 74 }], seg(localT, 0.32, 0.72));
      ctx.strokeStyle = pal.yellow;
      drawPolylineTrim(ctx, [{ x: -62, y: 92 }, { x: 24, y: 92 }], seg(localT, 0.44, 0.82));
      ctx.restore();
    };
    drawCard(-82 * fan, -0.22 * fan, false);
    drawCard(82 * fan, 0.22 * fan, false);
    drawCard(0, 0, true);
  }

  // ── 9. WINDING-TRAIL ───────────────────────────────────────────────────────
  else if (rigId === 'winding-trail') {
    const startX = -320;
    const endX = 240;
    // Start pin
    drawRoundedRectPath(ctx, startX - 96, -34, 192, 68, 16);
    if (!pal.hollow) { ctx.fillStyle = '#000000'; ctx.fill(); }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = pal.ink; ctx.font = "500 22px 'DM Mono', monospace"; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(ov.legend || '@demopage', startX, 2);

    // Winding S-curve dashed trail
    const pts = [];
    for (let i = 0; i <= 48; i++) {
      const u = i / 48;
      pts.push({ x: lerp(startX + 104, endX - 116, u), y: Math.sin(u * Math.PI * 2) * -68 });
    }
    ctx.save();
    ctx.setLineDash([16, 12]);
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 7;
    drawPolylineTrim(ctx, pts, seg(localT, 0.14, 0.88), outErase);
    ctx.restore();

    // Destination keycap + pulse ring
    const dp = easeOutBack(seg(localT, 0.76, 1.08), 1.7);
    const pp = seg(localT, 0.84, 1.45);
    if (pp > 0 && pp < 1) {
      ctx.strokeStyle = pal.yellow; ctx.lineWidth = 4;
      ctx.globalAlpha = baseAlpha * (1 - pp);
      ctx.beginPath(); ctx.arc(endX, 0, lerp(58, 132, easeOutExpo(pp)), 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = baseAlpha;
    }
    ctx.save();
    ctx.translate(endX, 0);
    ctx.scale(dp, dp);
    drawRoundedRectPath(ctx, -108, -40, 216, 80, 16);
    if (!pal.hollow) { ctx.fillStyle = pal.yellow; ctx.fill(); }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 5; ctx.stroke();
    drawFluxSafeCentered(ctx, ov.label || 'demopage.app', 0, 2, 28, pal.hollow ? pal.yellow : '#000000');
    ctx.restore();
  }

  // ── 10. INSTALL-TRIO ───────────────────────────────────────────────────────
  else if (rigId === 'install-trio') {
    // Left phone
    ctx.save();
    ctx.translate(-250, 0);
    drawRoundedRectPath(ctx, -58, -94, 116, 188, 20);
    if (!pal.hollow) { ctx.fillStyle = '#000000'; ctx.fill(); }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 6; ctx.stroke();
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 8;
    const ab = -Math.abs(Math.sin(Math.max(0, localT - 0.15) * 9)) * 14 * Math.exp(-Math.max(0, localT - 0.15) * 2.2);
    ctx.beginPath(); ctx.moveTo(0, -44 + ab); ctx.lineTo(0, 28 + ab); ctx.moveTo(-24, 4 + ab); ctx.lineTo(0, 30 + ab); ctx.lineTo(24, 4 + ab); ctx.stroke();
    ctx.restore();

    // Center 0 -> 100% progress bar
    const ip = easeOutCubic(seg(localT, 0.35, 1.0));
    drawRoundedRectPath(ctx, -124, -24, 248, 48, 14);
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 5.5; ctx.stroke();
    if (ip > 0.01) {
      drawRoundedRectPath(ctx, -116, -16, 232 * ip, 32, 9);
      ctx.fillStyle = pal.yellow; ctx.fill();
    }
    ctx.fillStyle = pal.yellow; ctx.font = "500 26px 'DM Mono', monospace"; ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(ip * 100)}%`, 0, -46);

    // Right slamming GO keycap
    const gp = seg(localT, 0.82, 1.12);
    if (gp > 0) {
      const dip = keyPressDip(localT, 1.0, 18);
      ctx.save();
      ctx.globalAlpha = baseAlpha * clamp(gp * 4, 0, 1);
      drawIsometricKeycap(ctx, 250, lerp(58, 0, easeOutBack(gp, 1.6)), 176, ov.legend || 'GO', { ink: pal.ink, yellow: pal.yellow, hollow: pal.hollow, topYellow: true, dip });
      ctx.restore();
    }
  }

  // ── 11. WAVING-STAR ────────────────────────────────────────────────────────
  else if (rigId === 'waving-star') {
    const wL = Math.sin(localT * 11) * 0.25;
    const wR = -Math.sin(localT * 11 + 0.6) * 0.28;
    // Waving little arms
    ctx.save(); ctx.translate(-74, 12); ctx.rotate(wL);
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-34, -22, -26, -54); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.translate(74, 12); ctx.rotate(wR);
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(34, -22, 26, -54); ctx.stroke();
    ctx.restore();

    // 6-point rounded MDTBMW star
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
      const rad = i % 2 === 0 ? 102 : 56;
      const x = Math.cos(a) * rad;
      const y = Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    if (!pal.hollow) { ctx.fillStyle = pal.yellow; ctx.fill(); }
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 6.5; ctx.stroke();
    // Eyes & smile
    ctx.fillStyle = pal.hollow ? pal.ink : '#000000';
    ctx.beginPath(); ctx.arc(-22, -10, 7, 0, Math.PI * 2); ctx.arc(22, -10, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = pal.hollow ? pal.ink : '#000000'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(-26, 18); ctx.quadraticCurveTo(0, 44, 26, 18); ctx.stroke();
    if (ov.label) drawFluxSafeCentered(ctx, ov.label, 0, 146, 46, pal.yellow);
  }

  // ── 12. COVER-FINALE ───────────────────────────────────────────────────────
  else if (rigId === 'cover-finale') {
    drawFluxSafeCentered(ctx, ov.label || 'THANK YOU', 0, -44, 92, pal.ink);
    drawFluxSafeCentered(ctx, ov.sublabel || 'VERY MUCH.', 0, 48, 92, pal.yellow);
    const u1 = sampleQuadCurve({ x: -320, y: 112 }, { x: 0, y: 94 }, { x: 320, y: 110 });
    const u2 = sampleQuadCurve({ x: -250, y: 130 }, { x: 0, y: 116 }, { x: 250, y: 128 });
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 8;
    drawPolylineTrim(ctx, u1, seg(localT, 0.35, 0.85), outErase);
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 4;
    drawPolylineTrim(ctx, u2, seg(localT, 0.48, 0.96), outErase);
  }

  // ── 13. CHAPTER-CARD ───────────────────────────────────────────────────────
  else if (rigId === 'chapter-card') {
    const fw = 680;
    const fh = 320;
    const pts = [{ x: -fw / 2, y: -fh / 2 }, { x: fw / 2, y: -fh / 2 }, { x: fw / 2, y: fh / 2 }, { x: -fw / 2, y: fh / 2 }];
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 5;
    drawPolylineTrim(ctx, pts, seg(localT, 0.02, 0.55), outErase, true);
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 3.5;
    pts.forEach((pt) => ctx.strokeRect(pt.x - 9, pt.y - 9, 18, 18));
    drawSparkBurst(ctx, -fw / 2 - 14, -fh / 2 - 14, 32, pal.yellow, seg(localT, 0.25, 0.55), seg(localT, 1.3, 1.65));
    drawSparkBurst(ctx, fw / 2 + 14, -fh / 2 - 14, 32, pal.yellow, seg(localT, 0.3, 0.6), seg(localT, 1.35, 1.7));

    ctx.fillStyle = pal.yellow; ctx.font = "500 20px 'DM Mono', monospace"; ctx.textAlign = 'center';
    ctx.fillText(ov.legend || 'PHASE 01 · PEN & PAPER', 0, -64);
    drawFluxSafeCentered(ctx, ov.label || 'SKETCHING', 0, 8, 86, pal.ink);
    const ulp = seg(localT, 0.32, 0.92);
    const u1 = sampleQuadCurve({ x: -240, y: 74 }, { x: 0, y: 60 }, { x: 240, y: 72 });
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 7;
    drawPolylineTrim(ctx, u1, ulp, outErase);
    // Pen nib riding the stroke
    if (ulp > 0.02 && outErase < 0.1) {
      const px = lerp(-240, 240, easeOutExpo(ulp));
      ctx.save();
      ctx.translate(px, 72);
      ctx.strokeStyle = pal.yellow; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(14, -28); ctx.lineTo(26, -22); ctx.lineTo(10, 4); ctx.closePath(); ctx.stroke();
      ctx.restore();
    }
  }

  // ── 15. TARGET-CALLOUT ─────────────────────────────────────────────────────
  else if (rigId === 'target-callout') {
    const bw = 240;
    const bh = 96;
    ctx.save();
    ctx.setLineDash([14, 9]);
    ctx.strokeStyle = pal.yellow; ctx.lineWidth = 5.5;
    drawRoundedRectPath(ctx, 20, -bh / 2, bw, bh, 14);
    ctx.stroke();
    ctx.restore();
    const arr = sampleQuadCurve({ x: -135, y: 12 }, { x: -62, y: 34 }, { x: 8, y: 2 });
    ctx.strokeStyle = pal.ink; ctx.lineWidth = 5;
    drawPolylineTrim(ctx, arr, seg(localT, 0.2, 0.65), outErase);
    drawFluxSafeCentered(ctx, ov.label || 'BALANCE CARD', -220, -14, 34, pal.ink);
    if (ov.sublabel) {
      ctx.fillStyle = pal.ink; ctx.font = "400 34px 'Just Me Again Down Here', cursive"; ctx.textAlign = 'center';
      ctx.fillText(ov.sublabel, -220, 28);
    }
  }

  // ── 16. FLOW-TRACKER ───────────────────────────────────────────────────────
  else if (rigId === 'flow-tracker') {
    const items = String(ov.legend || 'NAV DRAWER|ONBOARDING|NOTIFICATIONS').split('|').map((s) => s.trim()).filter(Boolean).slice(0, 4);
    items.forEach((txt, i) => {
      const p = seg(localT, 0.12 + i * 0.45, 0.36 + i * 0.45);
      if (p <= 0) return;
      const eb = easeOutBack(p, 1.6);
      const y = (i - (items.length - 1) / 2) * 76 + lerp(36, 0, eb);
      ctx.save();
      ctx.globalAlpha = baseAlpha * clamp(p * 4, 0, 1);
      drawRoundedRectPath(ctx, -180, y - 28, 360, 56, 12);
      if (pal.mode === 'glass') { ctx.fillStyle = pal.glass; ctx.fill(); }
      ctx.strokeStyle = i === 1 ? pal.yellow : pal.ink; ctx.lineWidth = 3.5; ctx.stroke();
      ctx.fillStyle = pal.yellow; ctx.font = "500 18px 'DM Mono', monospace"; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(`0${i + 1}`, -158, y);
      ctx.fillStyle = pal.ink; ctx.font = "1000 26px 'Flux Variable', sans-serif";
      ctx.fillText(txt.toUpperCase(), -116, y + 1);
      ctx.restore();
    });
  }

  ctx.restore();
  return bounds;
}
