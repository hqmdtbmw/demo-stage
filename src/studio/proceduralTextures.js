/**
 * DemoPage Procedural Studio Textures, Sample App Screens, Wallpapers & Color Extractor
 * 100% local, zero external URLs — crisp 2D Canvas generation for screens & backgrounds.
 */

import { UNIFIED_BACKGROUNDS } from '../data/shotsPresets';

const wallpaperCache = new Map();
const sampleScreenCache = new Map();

export const WALLPAPER_PRESETS = UNIFIED_BACKGROUNDS;

export function renderWallpaperToCanvas(canvas, presetId) {
  const preset = WALLPAPER_PRESETS.find((p) => p.id === presetId) || WALLPAPER_PRESETS[0];
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;

  const baseGrad = ctx.createLinearGradient(0, 0, w, h);
  baseGrad.addColorStop(0, preset.stops[0]);
  baseGrad.addColorStop(0.45, preset.stops[1]);
  baseGrad.addColorStop(0.8, preset.stops[2]);
  baseGrad.addColorStop(1, preset.stops[3]);
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, w, h);

  ctx.save();
  if (preset.pattern === 'mesh') {
    const g1 = ctx.createLinearGradient(0, 0, w, h);
    g1.addColorStop(0, preset.stops[0]);
    g1.addColorStop(0.42, preset.stops[1]);
    g1.addColorStop(0.75, preset.stops[2]);
    g1.addColorStop(1, preset.stops[3]);
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const meshBlobs = [
      [0.14, 0.16, 0.62, preset.stops[0]],
      [0.86, 0.18, 0.56, preset.stops[1]],
      [0.82, 0.88, 0.65, preset.stops[3]],
      [0.24, 0.84, 0.54, preset.accent],
    ];
    for (const [bx, by, br, col] of meshBlobs) {
      const rg = ctx.createRadialGradient(w * bx, h * by, 0, w * bx, h * by, Math.max(w, h) * br);
      rg.addColorStop(0, col + 'bb');
      rg.addColorStop(0.55, col + '33');
      rg.addColorStop(1, col + '00');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    }
  } else if (preset.pattern === 'ribbon') {
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      const yBase = h * (0.2 + i * 0.2);
      ctx.moveTo(-w * 0.1, yBase);
      ctx.bezierCurveTo(
        w * 0.3,
        yBase - h * (0.28 - i * 0.04),
        w * 0.65,
        yBase + h * (0.3 - i * 0.03),
        w * 1.15,
        yBase - h * 0.12
      );
      ctx.lineTo(w * 1.15, h * 1.15);
      ctx.lineTo(-w * 0.1, h * 1.15);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, yBase - h * 0.25, w, yBase + h * 0.35);
      g.addColorStop(0, i % 2 === 0 ? preset.accent + '66' : preset.stops[2] + '55');
      g.addColorStop(1, preset.stops[0] + 'cc');
      ctx.fillStyle = g;
      ctx.fill();
    }
  } else if (preset.pattern === 'hills') {
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      const y0 = h * (0.38 + i * 0.13);
      ctx.moveTo(0, y0);
      ctx.quadraticCurveTo(w * (0.25 + (i % 2) * 0.35), y0 - h * 0.24, w, y0 + h * 0.05);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, y0 - h * 0.2, w, h);
      g.addColorStop(0, preset.stops[i % preset.stops.length] + 'dd');
      g.addColorStop(1, preset.stops[(i + 2) % preset.stops.length] + 'ff');
      ctx.fillStyle = g;
      ctx.fill();
    }
  } else if (preset.pattern === 'petals') {
    const cx = w * 0.5;
    const cy = h * 0.55;
    for (let ring = 4; ring >= 1; ring--) {
      const count = 10 + ring * 4;
      const rad = Math.min(w, h) * (0.14 * ring);
      for (let k = 0; k < count; k++) {
        const ang = (k / count) * Math.PI * 2 + ring * 0.25;
        ctx.save();
        ctx.translate(cx + Math.cos(ang) * rad * 0.55, cy + Math.sin(ang) * rad * 0.45);
        ctx.rotate(ang);
        const pg = ctx.createLinearGradient(-rad * 0.2, 0, rad * 0.5, 0);
        pg.addColorStop(0, preset.stops[0] + 'cc');
        pg.addColorStop(0.6, preset.stops[2] + 'aa');
        pg.addColorStop(1, preset.accent + 'ee');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.ellipse(rad * 0.22, 0, rad * 0.3, rad * 0.09, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
  } else if (preset.pattern === 'bloom') {
    const blobs = [
      [0.25, 0.35, 0.52, preset.stops[1]],
      [0.72, 0.58, 0.58, preset.stops[2]],
      [0.52, 0.24, 0.44, preset.accent],
      [0.35, 0.78, 0.48, preset.stops[3]],
    ];
    for (const [bx, by, br, col] of blobs) {
      const rg = ctx.createRadialGradient(w * bx, h * by, 0, w * bx, h * by, Math.max(w, h) * br);
      rg.addColorStop(0, col + 'ee');
      rg.addColorStop(0.55, col + '66');
      rg.addColorStop(1, col + '00');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    }
  } else if (preset.pattern === 'grid') {
    const step = Math.max(24, Math.round(w / 24));
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.lineWidth = Math.max(1, w / 900);
    for (let x = 0; x <= w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = 0; y <= h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    const rg = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.45, w * 0.58);
    rg.addColorStop(0, preset.accent + '44');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  } else {
    const rg = ctx.createRadialGradient(w * 0.32, h * 0.28, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    rg.addColorStop(0, preset.accent + '55');
    rg.addColorStop(0.6, preset.stops[1] + '44');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(0, 0, w, h);
  }
  ctx.restore();
}

export function getWallpaperDataUrl(presetId, width = 280, height = 200) {
  const key = `${presetId}:${width}x${height}`;
  if (wallpaperCache.has(key)) return wallpaperCache.get(key);
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  renderWallpaperToCanvas(c, presetId);
  const url = c.toDataURL('image/png');
  wallpaperCache.set(key, url);
  return url;
}

export const SAMPLE_SCREENS = [
  { id: 'placeholder', name: 'Drop Zone Guide', category: 'Starter' },
  { id: 'fintech', name: 'LvnPay Mobile', category: 'Finance' },
  { id: 'fintech-2975', name: 'LvnPay Mobile · $2,975', category: 'Finance' },
  { id: 'ai-studio', name: 'Pulse AI App', category: 'AI / SaaS' },
  { id: 'saas-dash', name: 'MetricOS Analytics', category: 'Dashboard' },
  { id: 'commerce', name: 'Aura Storefront', category: 'E-Commerce' },
  { id: 'screen-off', name: 'Screen Off', category: 'System' },
  { id: 'slate-gradient', name: 'Slate Gradient', category: 'System' },
  { id: 'lock-green', name: 'Lock Screen · Green', category: 'System' },
  { id: 'launch-card', name: 'Minimal Brand Card', category: 'Brand' },
];

function roundRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

/**
 * Generates crisp procedural screen artwork matching the device's natural orientation & resolution.
 */
export function buildScreenCanvas(
  screenId,
  screenWidth = 1179,
  screenHeight = 2556,
  customBrand = 'DemoPage',
  rotateForLandscapeMesh = false
) {
  const isWide = rotateForLandscapeMesh ? screenWidth < screenHeight : screenWidth > screenHeight;
  const baseW = isWide ? 1280 : 720;
  const effW = rotateForLandscapeMesh ? screenHeight : screenWidth;
  const effH = rotateForLandscapeMesh ? screenWidth : screenHeight;
  const cw = baseW;
  const ch = Math.max(360, Math.round(cw * (effH / effW)));
  const cacheKey = `${screenId}:${cw}x${ch}:${effW}x${effH}:${customBrand}:${rotateForLandscapeMesh ? 'L' : 'P'}`;
  if (sampleScreenCache.has(cacheKey)) return sampleScreenCache.get(cacheKey);

  const drawCanvas = document.createElement('canvas');
  drawCanvas.width = cw;
  drawCanvas.height = ch;
  const ctx = drawCanvas.getContext('2d');

  if (screenId === 'placeholder' || !screenId) {
    // Signature dark placeholder matching studio art with colorful geometric pill mosaic
    ctx.fillStyle = '#060608';
    ctx.fillRect(0, 0, cw, ch);

    const pills = [
      { col: 0, row: 0.45, h: 1.0, c: '#66b56a', dot: true },
      { col: 1, row: 0.0, h: 1.0, c: '#f4d30b', dot: false },
      { col: 2, row: 0.45, h: 1.0, c: '#c8a6ff', dot: false },
      { col: 3, row: 0.0, h: 1.0, c: '#89c4ff', dot: false },
      { col: 4, row: 0.45, h: 1.0, c: '#e86832', dot: true },
      { col: 0, row: 1.65, h: 1.0, c: '#f4d30b', dot: false },
      { col: 1, row: 1.2, h: 1.0, c: '#89c4ff', dot: true },
      { col: 2, row: 1.65, h: 1.0, c: '#e86832', dot: true },
      { col: 3, row: 1.2, h: 1.0, c: '#f4d30b', dot: true },
      { col: 4, row: 1.65, h: 1.0, c: null, dashed: true },
      { col: 1, row: 2.38, h: 0.88, c: '#66b56a', dot: false },
      { col: 3, row: 2.38, h: 0.88, c: '#c8a6ff', dot: false },
    ];

    const unit = Math.min(cw, ch) * (isWide ? 0.078 : 0.095);
    const gap = unit * 0.22;
    const totalW = 5 * unit + 4 * gap;
    const startX = (cw - totalW) / 2;
    const startY = isWide ? ch * 0.14 : ch * 0.17;

    for (const p of pills) {
      const px = startX + p.col * (unit + gap);
      const py = startY + p.row * (unit * 1.38);
      const pw = unit;
      const ph = unit * 1.72 * p.h;
      roundRect(ctx, px, py, pw, ph, pw / 2);
      if (p.dashed) {
        ctx.save();
        ctx.setLineDash([4, 5]);
        ctx.strokeStyle = 'rgba(255,255,255,0.28)';
        ctx.lineWidth = 2.5;
        ctx.stroke();
        ctx.restore();
      } else {
        ctx.fillStyle = p.c;
        ctx.fill();
        if (p.dot) {
          ctx.beginPath();
          ctx.arc(px + pw / 2, py + ph - pw * 0.48, pw * 0.34, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.fill();
        }
      }
    }

    const textY = isWide ? ch * 0.67 : ch * 0.56;
    const fs = Math.round(Math.min(cw, ch) * (isWide ? 0.056 : 0.072));
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `700 ${fs}px Inter, sans-serif`;

    // Line 1: Drag or
    const wDrag = ctx.measureText('Drag ').width;
    const wOr = ctx.measureText('or').width;
    ctx.fillStyle = '#ffffff';
    ctx.fillText('Drag ', cw / 2 - wOr / 2, textY);
    ctx.fillStyle = '#71717a';
    ctx.fillText('or', cw / 2 + wDrag / 2, textY);

    // Line 2: paste your
    const wPaste = ctx.measureText('paste ').width;
    const wYour = ctx.measureText('your').width;
    ctx.fillStyle = '#71717a';
    ctx.fillText('paste ', cw / 2 - wYour / 2, textY + fs * 1.18);
    ctx.fillStyle = '#ffffff';
    ctx.fillText('your', cw / 2 + wPaste / 2, textY + fs * 1.18);

    ctx.fillStyle = '#ffffff';
    ctx.fillText('video or', cw / 2, textY + fs * 2.36);
    ctx.fillText('image here', cw / 2, textY + fs * 3.54);

    ctx.font = `500 ${Math.round(fs * 0.44)}px Inter, sans-serif`;
    ctx.fillStyle = '#8e8e98';
    ctx.fillText(
      `${effW.toLocaleString()} × ${effH.toLocaleString()}`,
      cw / 2,
      textY + fs * 4.95
    );
  } else if (screenId === 'fintech' || screenId === 'fintech-2975') {
    // 'fintech-2975' is the same LvnPay wallet layout with the balance
    // the crypto-spot reference actually shows ($2,975 at S2 t=1.0,
    // mid count-up $2,325 -> $3,000 — measured from ref frame 0030).
    // The shared 'fintech' keeps its $84,290.50; it is used by many
    // templates and must not change.
    const balance = screenId === 'fintech-2975' ? '$2,975' : '$84,290.50';
    const bg = ctx.createLinearGradient(0, 0, cw, ch);
    bg.addColorStop(0, '#071318');
    bg.addColorStop(0.5, '#0b1e24');
    bg.addColorStop(1, '#05080c');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    const glow = ctx.createRadialGradient(cw * 0.78, ch * 0.16, 10, cw * 0.78, ch * 0.16, cw * 0.7);
    glow.addColorStop(0, 'rgba(18, 158, 105, 0.38)');
    glow.addColorStop(1, 'rgba(18, 158, 105, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, cw, ch);

    const pad = cw * 0.08;
    ctx.fillStyle = '#9ca3af';
    ctx.font = `600 ${Math.round(cw * 0.036)}px Inter, sans-serif`;
    ctx.fillText('LVNPAY TREASURY', pad, ch * 0.11);

    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(cw * 0.105)}px Inter, sans-serif`;
    ctx.fillText(balance, pad, ch * 0.185);

    roundRect(ctx, pad, ch * 0.215, cw * 0.34, ch * 0.042, 99);
    ctx.fillStyle = 'rgba(18, 158, 105, 0.22)';
    ctx.fill();
    ctx.fillStyle = '#34d399';
    ctx.font = `600 ${Math.round(cw * 0.032)}px Inter, sans-serif`;
    ctx.fillText('+18.4% this month', pad + cw * 0.03, ch * 0.242);

    // Glass debit card
    const cardY = ch * 0.3;
    const cardH = ch * 0.24;
    roundRect(ctx, pad, cardY, cw - pad * 2, cardH, 28);
    const cg = ctx.createLinearGradient(pad, cardY, cw - pad, cardY + cardH);
    cg.addColorStop(0, '#129e69');
    cg.addColorStop(0.55, '#0f766e');
    cg.addColorStop(1, '#1e1b4b');
    ctx.fillStyle = cg;
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = `700 ${Math.round(cw * 0.045)}px Inter, sans-serif`;
    ctx.fillText(customBrand.toUpperCase(), pad + 28, cardY + cardH * 0.26);
    ctx.font = `500 ${Math.round(cw * 0.042)}px JetBrains Mono, monospace`;
    ctx.fillText('4829  ••••  ••••  9042', pad + 28, cardY + cardH * 0.72);

    // Live chart area
    const chartY = ch * 0.6;
    roundRect(ctx, pad, chartY, cw - pad * 2, ch * 0.3, 24);
    ctx.fillStyle = 'rgba(255,255,255,0.05)';
    ctx.fill();
    ctx.beginPath();
    const pts = [0.72, 0.6, 0.64, 0.42, 0.48, 0.25, 0.3, 0.14];
    pts.forEach((p, idx) => {
      const px = pad + 28 + (idx / (pts.length - 1)) * (cw - pad * 2 - 56);
      const py = chartY + 34 + p * (ch * 0.22);
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.strokeStyle = '#34d399';
    ctx.lineWidth = 5;
    ctx.stroke();
  } else if (screenId === 'ai-studio') {
    const bg = ctx.createLinearGradient(0, 0, cw, ch);
    bg.addColorStop(0, '#0c0820');
    bg.addColorStop(0.5, '#19103c');
    bg.addColorStop(1, '#090910');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);

    const orb = ctx.createRadialGradient(cw * 0.5, ch * 0.34, 8, cw * 0.5, ch * 0.34, cw * 0.36);
    orb.addColorStop(0, '#f0abfc');
    orb.addColorStop(0.45, '#8b5cf6');
    orb.addColorStop(0.75, 'rgba(59,130,246,0.35)');
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, cw, ch);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(cw * 0.08)}px Archivo, Inter, sans-serif`;
    ctx.fillText(customBrand && customBrand !== 'DemoPage' ? customBrand : 'Pulse AI 4.0', cw / 2, ch * 0.56);
    ctx.fillStyle = '#c4b5fd';
    ctx.font = `500 ${Math.round(cw * 0.038)}px Inter, sans-serif`;
    ctx.fillText('Realtime spatial synthesis', cw / 2, ch * 0.62);

    const pad = cw * 0.09;
    roundRect(ctx, pad, ch * 0.72, cw - pad * 2, ch * 0.14, 24);
    ctx.fillStyle = 'rgba(255,255,255,0.08)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(196,181,253,0.35)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#e4e4e7';
    ctx.font = `500 ${Math.round(cw * 0.036)}px Inter, sans-serif`;
    ctx.fillText('Generate 3D product hero reel...', pad + 26, ch * 0.8);
  } else if (screenId === 'saas-dash') {
    ctx.fillStyle = '#0c0d11';
    ctx.fillRect(0, 0, cw, ch);

    const pad = cw * 0.045;
    // Sidebar
    const sideW = isWide ? cw * 0.19 : 0;
    if (sideW > 0) {
      ctx.fillStyle = '#121319';
      ctx.fillRect(0, 0, sideW, ch);
      ctx.fillStyle = '#ffffff';
      ctx.font = `700 ${Math.round(cw * 0.022)}px Inter, sans-serif`;
      ctx.fillText(customBrand && customBrand !== 'DemoPage' ? customBrand : 'MetricOS', 28, 48);
      for (let i = 0; i < 5; i++) {
        roundRect(ctx, 20, 88 + i * 44, sideW - 40, 32, 8);
        ctx.fillStyle = i === 0 ? 'rgba(18,158,105,0.22)' : 'rgba(255,255,255,0.04)';
        ctx.fill();
      }
    }

    const mainX = sideW + pad;
    const mainW = cw - mainX - pad;
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 ${Math.round(Math.min(cw, ch) * 0.055)}px Inter, sans-serif`;
    ctx.fillText('Growth Overview', mainX, ch * 0.12);

    // 3 KPI cards
    const cardGap = 16;
    const cardW = (mainW - cardGap * 2) / 3;
    const metrics = [
      ['MRR', '$142.8K', '+24.1%', '#10b981'],
      ['Active Teams', '4,812', '+11.6%', '#38bdf8'],
      ['Conversion', '6.84%', '+1.9%', '#a855f7'],
    ];
    metrics.forEach(([label, val, delta, col], idx) => {
      const cx = mainX + idx * (cardW + cardGap);
      roundRect(ctx, cx, ch * 0.18, cardW, ch * 0.22, 16);
      ctx.fillStyle = '#171821';
      ctx.fill();
      ctx.fillStyle = '#9ca3af';
      ctx.font = `500 ${Math.round(cardW * 0.085)}px Inter, sans-serif`;
      ctx.fillText(label, cx + 18, ch * 0.24);
      ctx.fillStyle = '#ffffff';
      ctx.font = `700 ${Math.round(cardW * 0.145)}px Inter, sans-serif`;
      ctx.fillText(val, cx + 18, ch * 0.32);
      ctx.fillStyle = col;
      ctx.font = `600 ${Math.round(cardW * 0.08)}px Inter, sans-serif`;
      ctx.fillText(delta, cx + 18, ch * 0.37);
    });

    // Bar chart
    roundRect(ctx, mainX, ch * 0.45, mainW, ch * 0.46, 20);
    ctx.fillStyle = '#14151d';
    ctx.fill();
    const bars = [0.42, 0.58, 0.52, 0.71, 0.65, 0.82, 0.78, 0.94, 0.88, 0.98];
    const bw = (mainW - 80) / bars.length;
    bars.forEach((b, i) => {
      const bh = ch * 0.33 * b;
      roundRect(ctx, mainX + 40 + i * bw + 6, ch * 0.86 - bh, bw - 14, bh, 8);
      const bg2 = ctx.createLinearGradient(0, ch * 0.86 - bh, 0, ch * 0.86);
      bg2.addColorStop(0, '#129e69');
      bg2.addColorStop(1, '#065f46');
      ctx.fillStyle = bg2;
      ctx.fill();
    });
  } else if (screenId === 'commerce') {
    ctx.fillStyle = '#f6f4ef';
    ctx.fillRect(0, 0, cw, ch);
    const pad = cw * 0.08;
    roundRect(ctx, pad, ch * 0.08, cw - pad * 2, ch * 0.52, 28);
    const pg = ctx.createLinearGradient(pad, ch * 0.08, cw - pad, ch * 0.6);
    pg.addColorStop(0, '#e2dfd7');
    pg.addColorStop(1, '#c8c3b8');
    ctx.fillStyle = pg;
    ctx.fill();

    // Sculpted ceramic sphere art
    const sp = ctx.createRadialGradient(cw * 0.44, ch * 0.28, 12, cw * 0.5, ch * 0.34, cw * 0.28);
    sp.addColorStop(0, '#ffffff');
    sp.addColorStop(0.55, '#d6d3cb');
    sp.addColorStop(1, '#8c887d');
    ctx.beginPath();
    ctx.arc(cw * 0.5, ch * 0.34, Math.min(cw, ch) * 0.2, 0, Math.PI * 2);
    ctx.fillStyle = sp;
    ctx.fill();

    ctx.fillStyle = '#18181b';
    ctx.font = `700 ${Math.round(cw * 0.075)}px Playfair Display, Georgia, serif`;
    ctx.fillText(customBrand && customBrand !== 'DemoPage' ? customBrand : 'Nordic Edition 04', pad, ch * 0.7);
    ctx.fillStyle = '#52525b';
    ctx.font = `500 ${Math.round(cw * 0.04)}px Inter, sans-serif`;
    ctx.fillText('Crafted brushed titanium · $290', pad, ch * 0.76);

    roundRect(ctx, pad, ch * 0.82, cw - pad * 2, ch * 0.095, 99);
    ctx.fillStyle = '#111112';
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.font = `600 ${Math.round(cw * 0.042)}px Inter, sans-serif`;
    ctx.fillText('Add to Bag', cw / 2, ch * 0.878);
  } else if (screenId === 'screen-off') {
    // Plan 2 (HyperFrames clone, Scene 2): a phone with its screen off —
    // near-black green with only a faint diagonal sheen, so the "lights up"
    // cut to the lock screen reads as a real power-on.
    const bg = ctx.createLinearGradient(0, 0, cw, ch);
    bg.addColorStop(0, '#02201a');
    bg.addColorStop(0.6, '#010a07');
    bg.addColorStop(1, '#000000');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);
    ctx.save();
    ctx.translate(cw * 0.5, ch * 0.5);
    ctx.rotate(-0.6);
    const sheen = ctx.createLinearGradient(-cw * 0.4, 0, cw * 0.4, 0);
    sheen.addColorStop(0, 'rgba(255,255,255,0)');
    sheen.addColorStop(0.5, 'rgba(255,255,255,0.05)');
    sheen.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(-cw * 0.4, -ch, cw * 0.8, ch * 2);
    ctx.restore();
  } else if (screenId === 'slate-gradient') {
    // Plan 2 (video #1 crypto spot, Scene 1): the phone screen is a bare
    // vertical slate gradient — light grey at the top fading through
    // mid-grey and dark teal to near-black at the bottom (measured from
    // the reference frame: #ACACAC -> #6E7073 -> #576067 -> #112D3C ->
    // #021324). No UI, no clock: the reference shows a plain gradient.
    const bg = ctx.createLinearGradient(0, 0, 0, ch);
    bg.addColorStop(0, '#ACACAC');
    bg.addColorStop(0.3, '#6E7073');
    bg.addColorStop(0.55, '#576067');
    bg.addColorStop(0.75, '#112D3C');
    bg.addColorStop(1, '#021324');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);
  } else if (screenId === 'lock-green') {
    // Plan 2 (HyperFrames clone, Scene 2): green gradient lock screen —
    // date line, big time, one notification pill. Placeholder art, like the
    // other presets; the user swaps in their own screenshot.
    const bg = ctx.createLinearGradient(0, 0, 0, ch);
    bg.addColorStop(0, '#58a27a');
    bg.addColorStop(0.55, '#1d7a5c');
    bg.addColorStop(1, '#0c4f40');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, cw, ch);
    const glow = ctx.createRadialGradient(cw * 0.8, ch * 0.1, 10, cw * 0.8, ch * 0.1, cw * 0.75);
    glow.addColorStop(0, 'rgba(255,255,255,0.16)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, cw, ch);

    // Dynamic Island
    roundRect(ctx, cw * 0.34, ch * 0.028, cw * 0.32, ch * 0.016, 99);
    ctx.fillStyle = '#000000';
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.font = `600 ${Math.round(cw * 0.045)}px Inter, sans-serif`;
    ctx.fillText('Tuesday, 1 December', cw / 2, ch * 0.13);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(cw * 0.21)}px Inter, sans-serif`;
    ctx.fillText('9:41', cw / 2, ch * 0.225);

    // Notification pill
    const nY = ch * 0.27;
    const nH = ch * 0.075;
    roundRect(ctx, cw * 0.06, nY, cw * 0.88, nH, 28);
    ctx.fillStyle = 'rgba(255,255,255,0.94)';
    ctx.fill();
    const dotR = cw * 0.045;
    const dotX = cw * 0.06 + cw * 0.055 + dotR;
    const dotY = nY + nH * 0.32;
    const dg = ctx.createLinearGradient(dotX - dotR, dotY - dotR, dotX + dotR, dotY + dotR);
    dg.addColorStop(0, '#feda75');
    dg.addColorStop(0.5, '#d62976');
    dg.addColorStop(1, '#4f5bd5');
    ctx.beginPath();
    ctx.arc(dotX, dotY, dotR, 0, Math.PI * 2);
    ctx.fillStyle = dg;
    ctx.fill();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#18181b';
    ctx.font = `700 ${Math.round(cw * 0.038)}px Inter, sans-serif`;
    ctx.fillText('DemoPage', dotX + dotR + cw * 0.03, nY + nH * 0.34);
    ctx.fillStyle = '#71717a';
    ctx.font = `500 ${Math.round(cw * 0.032)}px Inter, sans-serif`;
    ctx.fillText('now', cw * 0.94 - cw * 0.09, nY + nH * 0.34);
    ctx.fillStyle = '#3f3f46';
    ctx.font = `500 ${Math.round(cw * 0.034)}px Inter, sans-serif`;
    ctx.fillText('alex.makes commented: How did', dotX + dotR + cw * 0.03, nY + nH * 0.66);
    ctx.fillText('you get that hook?', dotX + dotR + cw * 0.03, nY + nH * 0.88);

    // Bottom hints (flashlight / camera dots)
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.arc(cw * 0.12, ch * 0.94, cw * 0.028, 0, Math.PI * 2);
    ctx.arc(cw * 0.88, ch * 0.94, cw * 0.028, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Minimal Brand Card
    const g = ctx.createLinearGradient(0, 0, cw, ch);
    g.addColorStop(0, '#111112');
    g.addColorStop(1, '#1f2937');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, cw, ch);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#129e69';
    ctx.font = `600 ${Math.round(cw * 0.036)}px JetBrains Mono, monospace`;
    ctx.fillText('STUDIO SHOWCASE', cw / 2, ch * 0.38);
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 ${Math.round(cw * 0.11)}px Archivo, Inter, sans-serif`;
    ctx.fillText(customBrand, cw / 2, ch * 0.5);
    ctx.fillStyle = '#a1a1aa';
    ctx.font = `500 ${Math.round(cw * 0.04)}px Inter, sans-serif`;
    ctx.fillText('Drop your own image or video anytime', cw / 2, ch * 0.59);
  }

  let finalCanvas = drawCanvas;
  if (rotateForLandscapeMesh) {
    // Rotate +90° so when the 3D device lies at rotation.z = -90°, content reads upright horizontally!
    finalCanvas = document.createElement('canvas');
    finalCanvas.width = ch;
    finalCanvas.height = cw;
    const fctx = finalCanvas.getContext('2d');
    fctx.translate(finalCanvas.width / 2, finalCanvas.height / 2);
    fctx.rotate(Math.PI / 2);
    fctx.drawImage(drawCanvas, -cw / 2, -ch / 2);
  }

  sampleScreenCache.set(cacheKey, finalCanvas);
  return finalCanvas;
}

/**
 * Extracts dominant palette colors from a canvas, image, or video element
 * to drive the Magic Colors popover ("Based on your design").
 */
export function extractPaletteFromSource(source) {
  const defaults = [
    { bg: '#ffffff', device: '#1d1d1f', name: 'Clean Studio' },
    { bg: '#0a0a0c', device: '#2c2c30', name: 'Obsidian Dark' },
    { bg: '#0f172a', device: '#38bdf8', name: 'Midnight Sky' },
    { bg: '#064e3b', device: '#129e69', name: 'Emerald Studio' },
    { bg: '#f4f1ea', device: '#3f3d39', name: 'Warm Clay' },
    { bg: '#1e1b4b', device: '#a855f7', name: 'Violet Glow' },
    { bg: '#f8fafc', device: '#d4d4d8', name: 'Silver Matte' },
  ];
  if (!source) return defaults;

  try {
    const probe = document.createElement('canvas');
    probe.width = 24;
    probe.height = 24;
    const ctx = probe.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(source, 0, 0, 24, 24);
    const { data } = ctx.getImageData(0, 0, 24, 24);

    let rSum = 0;
    let gSum = 0;
    let bSum = 0;
    let count = 0;
    let bestSat = -1;
    let accent = [18, 158, 105];

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      const a = data[i + 3];
      if (a < 128) continue;
      rSum += r;
      gSum += g;
      bSum += b;
      count++;
      const mx = Math.max(r, g, b);
      const mn = Math.min(r, g, b);
      const sat = mx === 0 ? 0 : (mx - mn) / mx;
      if (sat > bestSat && mx > 60) {
        bestSat = sat;
        accent = [r, g, b];
      }
    }

    if (count === 0) return defaults;
    const toHex = (r, g, b) =>
      '#' +
      [r, g, b]
        .map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0'))
        .join('');

    const avgHex = toHex(rSum / count, gSum / count, bSum / count);
    const accHex = toHex(accent[0], accent[1], accent[2]);
    const deepAcc = toHex(accent[0] * 0.25, accent[1] * 0.25, accent[2] * 0.25);
    const softTint = toHex(
      235 + (accent[0] - 128) * 0.14,
      235 + (accent[1] - 128) * 0.14,
      235 + (accent[2] - 128) * 0.14
    );

    return [
      { bg: softTint, device: '#1b1b1e', name: 'Extracted Light' },
      { bg: deepAcc, device: accHex, name: 'Extracted Deep' },
      { bg: accHex, device: '#141416', name: 'Extracted Bold' },
      { bg: avgHex, device: '#f4f4f6', name: 'Matched Tone' },
      ...defaults.slice(0, 4),
    ];
  } catch {
    return defaults;
  }
}
