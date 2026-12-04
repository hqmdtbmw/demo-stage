/**
 * DemoPage v5.0 Mathematical SVG Geometry Analyzer & 10-Mode Auto-Animator
 * Parses ANY raw <svg> markup (Iconify, DiceBear characters, uploaded SVGs, built-in doodles)
 * into normalized 128-point Arc-Length Parameterized Sub-Paths, computes centroids & spatial
 * part clusters (head/torso/detail), optionally roughifies crisp icons into hand-drawn ink,
 * and synthesizes 10 mathematical motion animations at 60fps with ZERO external dependencies!
 */

import { evalEasing, evalSpring } from './easing';
import { computeContrastRatio } from './contrastEngine';

const svgRasterCache = new Map();

function isComplexHierarchicalSvg(svgXml = '') {
  return /<g\b[^>]*transform=/i.test(svgXml) || /<(?:mask|clipPath|use|linearGradient|radialGradient)\b/i.test(svgXml);
}

// Cheap deterministic hash of a whole SVG string (djb2). The raster cache
// key used to be `${length}::${first 120 chars}`, which COLLIDES for SVGs
// that differ only past char 120 — e.g. S4's three gradient backgrounds
// (same length, same prefix, different stop colours) all rendered as
// whichever loaded first. The full-string hash makes the key exact.
function hashSvgXml(svgXml = '') {
  let h = 5381;
  for (let i = 0; i < svgXml.length; i++) h = ((h << 5) + h + svgXml.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function getTransparentSvgRaster(svgXml = '', inkColor = null) {
  if (typeof Image === 'undefined' || !svgXml) return null;
  const key = `${inkColor || 'orig'}::${svgXml.length}::${hashSvgXml(svgXml)}`;
  let rec = svgRasterCache.get(key);
  if (!rec) {
    // Strip opaque full-canvas background rects & inject currentColor if requested
    let clean = svgXml
      .replace(/<rect\b[^>]*(?:width=["']100%["'][^>]*height=["']100%["']|height=["']100%["'][^>]*width=["']100%["'])[^>]*\/?>/gi, '');
    if (inkColor) {
      clean = clean.replace(/currentColor/g, inkColor);
    }
    if (!/\bxmlns=/.test(clean)) {
      clean = clean.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
    }
    const img = new Image();
    img.decoding = 'async';
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`;
    rec = { img };
    // Plan 2 Phase 2 engine fix: the old `if (size > 80) clear()` wiped
    // the WHOLE cache the moment a template held 81+ raster SVGs, and
    // every dropped image then had to reload async (getTransparentSvgRaster
    // returns null until img.complete), so at least 4 overlays were always
    // missing and which ones rotated frame to frame — Scene 8's crack
    // split (84 rasters: 35 daisies + 32 bubbles + 12 cracks + dust +
    // bursts + screen) rendered cracks/dust nondeterministically at
    // t=1.4/1.6. Evict only the single oldest entry (Map keeps insertion
    // order) and raise the cap to 240, so a template's working set stays
    // cached and the bound still applies across a long session.
    if (svgRasterCache.size >= 240) {
      const oldest = svgRasterCache.keys().next().value;
      if (oldest !== undefined) svgRasterCache.delete(oldest);
    }
    svgRasterCache.set(key, rec);
  }
  return rec.img.complete && rec.img.naturalWidth > 0 ? rec.img : null;
}

export const SVG_AUTO_ANIMATIONS = [
  { id: 'whiteboard-draw', label: 'Whiteboard Ink Draw', badge: 'Trace', desc: 'Constant-speed arc-length pen tracing' },
  { id: 'squash-stretch-pop', label: 'Squash & Stretch Pop', badge: 'Bounce', desc: 'Volume-preserving Disney spring pop' },
  { id: 'outline-splash', label: 'Outline + Ink Splash', badge: 'Burst', desc: 'Contour draw + radial splash particles' },
  { id: 'sharp-mechanical', label: 'Sharp Brutalist Snap', badge: 'Sharp', desc: 'Stepped mechanical zero-blur cut' },
  { id: 'part-stagger-assemble', label: 'Part Assemble', badge: 'Cluster', desc: 'Decomposes paths & springs parts together' },
  { id: 'line-boil-loop', label: 'Hand-Drawn Line Boil', badge: 'Boil', desc: '10fps organic cartoon ink boil wobble' },
  { id: 'character-alive', label: 'Character Alive Bob', badge: 'Char', desc: 'Head-cluster nod + breathing torso motion' },
  { id: 'elastic-stretch-glide', label: 'Elastic Glide Stretch', badge: 'Stretch', desc: 'Velocity-coupled elastic slide entrance' },
  { id: 'trim-pulse-loop', label: 'Contour Pulse Race', badge: 'Loop', desc: 'Traveling highlight racing around edges' },
  { id: 'morph-breathe', label: 'Organic Breathe', badge: 'Float', desc: 'Harmonic breathing scale & gentle tilt' },
];

const parsedSvgCache = new Map();
const MAX_PARSED_SVG = 160;

function seededNoise(seed) {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

/**
 * Pure-JS SVG path `d` tokenizer & normalizer (works identically in Browser & Node!).
 * Converts M/m/L/l/H/h/V/v/C/c/S/s/Q/q/T/t/A/a/Z/z into sampled polylines per sub-path.
 */
export function sampleSvgPathData(d = '', stepsPerCurve = 16) {
  const tokens = String(d || '').match(/[a-zA-Z]|[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/g);
  if (!tokens || tokens.length === 0) return [];

  const subpaths = [];
  let current = [];
  let idx = 0;
  let cmd = '';
  let cx = 0;
  let cy = 0;
  let sx = 0;
  let sy = 0;
  let lastCtrlX = 0;
  let lastCtrlY = 0;
  let prevCmd = '';

  const readNum = () => {
    const v = parseFloat(tokens[idx++]);
    return Number.isFinite(v) ? v : 0;
  };
  const hasNum = () => idx < tokens.length && !/^[a-zA-Z]$/.test(tokens[idx]);

  const flushSubpath = (closed = false) => {
    if (current.length >= 2) {
      subpaths.push({ points: current, closed });
    }
    current = [];
  };

  while (idx < tokens.length) {
    if (/^[a-zA-Z]$/.test(tokens[idx])) {
      cmd = tokens[idx++];
    }

    if (cmd === 'M' || cmd === 'm') {
      flushSubpath(false);
      const nx = readNum() + (cmd === 'm' ? cx : 0);
      const ny = readNum() + (cmd === 'm' ? cy : 0);
      cx = sx = nx;
      cy = sy = ny;
      current.push({ x: cx, y: cy });
      prevCmd = cmd;
      cmd = cmd === 'M' ? 'L' : 'l';
    } else if (cmd === 'L' || cmd === 'l') {
      while (hasNum()) {
        const nx = readNum() + (cmd === 'l' ? cx : 0);
        const ny = readNum() + (cmd === 'l' ? cy : 0);
        cx = nx;
        cy = ny;
        current.push({ x: cx, y: cy });
      }
      prevCmd = cmd;
    } else if (cmd === 'H' || cmd === 'h') {
      while (hasNum()) {
        cx = readNum() + (cmd === 'h' ? cx : 0);
        current.push({ x: cx, y: cy });
      }
      prevCmd = cmd;
    } else if (cmd === 'V' || cmd === 'v') {
      while (hasNum()) {
        cy = readNum() + (cmd === 'v' ? cy : 0);
        current.push({ x: cx, y: cy });
      }
      prevCmd = cmd;
    } else if (cmd === 'C' || cmd === 'c') {
      while (hasNum()) {
        const rel = cmd === 'c';
        const x1 = readNum() + (rel ? cx : 0);
        const y1 = readNum() + (rel ? cy : 0);
        const x2 = readNum() + (rel ? cx : 0);
        const y2 = readNum() + (rel ? cy : 0);
        const x3 = readNum() + (rel ? cx : 0);
        const y3 = readNum() + (rel ? cy : 0);
        const x0 = cx;
        const y0 = cy;
        for (let k = 1; k <= stepsPerCurve; k++) {
          const t = k / stepsPerCurve;
          const mt = 1 - t;
          current.push({
            x: mt * mt * mt * x0 + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * x3,
            y: mt * mt * mt * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y3,
          });
        }
        lastCtrlX = x2;
        lastCtrlY = y2;
        cx = x3;
        cy = y3;
      }
      prevCmd = cmd;
    } else if (cmd === 'S' || cmd === 's') {
      while (hasNum()) {
        const rel = cmd === 's';
        const x1 = prevCmd === 'C' || prevCmd === 'c' || prevCmd === 'S' || prevCmd === 's' ? 2 * cx - lastCtrlX : cx;
        const y1 = prevCmd === 'C' || prevCmd === 'c' || prevCmd === 'S' || prevCmd === 's' ? 2 * cy - lastCtrlY : cy;
        const x2 = readNum() + (rel ? cx : 0);
        const y2 = readNum() + (rel ? cy : 0);
        const x3 = readNum() + (rel ? cx : 0);
        const y3 = readNum() + (rel ? cy : 0);
        const x0 = cx;
        const y0 = cy;
        for (let k = 1; k <= stepsPerCurve; k++) {
          const t = k / stepsPerCurve;
          const mt = 1 - t;
          current.push({
            x: mt * mt * mt * x0 + 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t * x3,
            y: mt * mt * mt * y0 + 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t * y3,
          });
        }
        lastCtrlX = x2;
        lastCtrlY = y2;
        cx = x3;
        cy = y3;
        prevCmd = cmd;
      }
    } else if (cmd === 'Q' || cmd === 'q') {
      while (hasNum()) {
        const rel = cmd === 'q';
        const x1 = readNum() + (rel ? cx : 0);
        const y1 = readNum() + (rel ? cy : 0);
        const x2 = readNum() + (rel ? cx : 0);
        const y2 = readNum() + (rel ? cy : 0);
        const x0 = cx;
        const y0 = cy;
        for (let k = 1; k <= stepsPerCurve; k++) {
          const t = k / stepsPerCurve;
          const mt = 1 - t;
          current.push({
            x: mt * mt * x0 + 2 * mt * t * x1 + t * t * x2,
            y: mt * mt * y0 + 2 * mt * t * y1 + t * t * y2,
          });
        }
        lastCtrlX = x1;
        lastCtrlY = y1;
        cx = x2;
        cy = y2;
      }
      prevCmd = cmd;
    } else if (cmd === 'T' || cmd === 't') {
      while (hasNum()) {
        const rel = cmd === 't';
        const x1 = prevCmd === 'Q' || prevCmd === 'q' || prevCmd === 'T' || prevCmd === 't' ? 2 * cx - lastCtrlX : cx;
        const y1 = prevCmd === 'Q' || prevCmd === 'q' || prevCmd === 'T' || prevCmd === 't' ? 2 * cy - lastCtrlY : cy;
        const x2 = readNum() + (rel ? cx : 0);
        const y2 = readNum() + (rel ? cy : 0);
        const x0 = cx;
        const y0 = cy;
        for (let k = 1; k <= stepsPerCurve; k++) {
          const t = k / stepsPerCurve;
          const mt = 1 - t;
          current.push({
            x: mt * mt * x0 + 2 * mt * t * x1 + t * t * x2,
            y: mt * mt * y0 + 2 * mt * t * y1 + t * t * y2,
          });
        }
        lastCtrlX = x1;
        lastCtrlY = y1;
        cx = x2;
        cy = y2;
        prevCmd = cmd;
      }
    } else if (cmd === 'A' || cmd === 'a') {
      while (hasNum()) {
        const rel = cmd === 'a';
        const rx = Math.abs(readNum());
        const ry = Math.abs(readNum());
        readNum(); // xAxisRotation
        readNum(); // largeArcFlag
        const sweep = readNum();
        const x2 = readNum() + (rel ? cx : 0);
        const y2 = readNum() + (rel ? cy : 0);
        // Smooth chord-bulge arc approximation for robust uniform LUT sampling
        const mx = (cx + x2) * 0.5;
        const my = (cy + y2) * 0.5;
        const dx = x2 - cx;
        const dy = y2 - cy;
        const chord = Math.hypot(dx, dy);
        const bulge = Math.min(Math.max(rx, ry), chord * 0.45) * (sweep ? 0.5 : -0.5);
        const nx = chord > 0.001 ? -dy / chord : 0;
        const ny = chord > 0.001 ? dx / chord : 0;
        const qx = mx + nx * bulge;
        const qy = my + ny * bulge;
        const x0 = cx;
        const y0 = cy;
        for (let k = 1; k <= stepsPerCurve; k++) {
          const t = k / stepsPerCurve;
          const mt = 1 - t;
          current.push({
            x: mt * mt * x0 + 2 * mt * t * qx + t * t * x2,
            y: mt * mt * y0 + 2 * mt * t * qy + t * t * y2,
          });
        }
        cx = x2;
        cy = y2;
      }
      prevCmd = cmd;
    } else if (cmd === 'Z' || cmd === 'z') {
      if (current.length > 0 && Math.hypot(cx - sx, cy - sy) > 0.01) {
        current.push({ x: sx, y: sy });
      }
      cx = sx;
      cy = sy;
      flushSubpath(true);
      prevCmd = cmd;
    } else {
      idx++;
    }
  }
  flushSubpath(false);
  return subpaths;
}

export function multiplySvgMatrices(m1, m2) {
  // Product m1 * m2: m2 applies first, then m1.
  return {
    a: m1.a * m2.a + m1.c * m2.b,
    b: m1.b * m2.a + m1.d * m2.b,
    c: m1.a * m2.c + m1.c * m2.d,
    d: m1.b * m2.c + m1.d * m2.d,
    e: m1.a * m2.e + m1.c * m2.f + m1.e,
    f: m1.b * m2.e + m1.d * m2.f + m1.f,
  };
}

/**
 * SVG transform-list parser + 2D affine matrix helpers (S1 (e)).
 * SVG matrix convention: x' = a*x + c*y + e, y' = b*x + d*y + f.
 * A transform list applies left to right; the accumulated matrix is
 * the product in listed order (leftmost = outermost).
 */
export function parseSvgTransform(str = '') {
  const identity = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  let m = { ...identity };
  if (!str) return m;
  const re = /(translate|rotate|scale|matrix|skewX|skewY)\s*\(([^)]*)\)/g;
  let mm;
  while ((mm = re.exec(str)) !== null) {
    const fn = mm[1];
    const nums = mm[2].trim().split(/[\s,]+/).filter(Boolean).map(Number).filter(Number.isFinite);
    let t = { ...identity };
    if (fn === 'translate') {
      t.e = nums[0] || 0;
      t.f = nums[1] || 0;
    } else if (fn === 'rotate') {
      const ang = ((nums[0] || 0) * Math.PI) / 180;
      const cos = Math.cos(ang);
      const sin = Math.sin(ang);
      const cx = nums[1] || 0;
      const cy = nums[2] || 0;
      // Rotate about (cx, cy) = T(cx,cy) * R * T(-cx,-cy).
      t = { a: cos, b: sin, c: -sin, d: cos, e: cx - cx * cos + cy * sin, f: cy - cx * sin - cy * cos };
    } else if (fn === 'scale') {
      t.a = nums[0] ?? 1;
      t.d = nums.length > 1 ? nums[1] : t.a;
    } else if (fn === 'matrix' && nums.length >= 6) {
      t = { a: nums[0], b: nums[1], c: nums[2], d: nums[3], e: nums[4], f: nums[5] };
    } else if (fn === 'skewX') {
      t.c = Math.tan(((nums[0] || 0) * Math.PI) / 180);
    } else if (fn === 'skewY') {
      t.b = Math.tan(((nums[0] || 0) * Math.PI) / 180);
    }
    m = multiplySvgMatrices(m, t);
  }
  return m;
}

export function applySvgMatrix(m, x, y) {
  return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f };
}

export function isIdentitySvgMatrix(m) {
  return !m || (m.a === 1 && m.b === 0 && m.c === 0 && m.d === 1 && m.e === 0 && m.f === 0);
}

function parseAttr(tagStr, name) {
  const m = tagStr.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return m ? m[1] : null;
}

function buildArcLengthLut(points) {
  const lut = [];
  let total = 0;
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    if (i > 0) {
      total += Math.hypot(p.x - points[i - 1].x, p.y - points[i - 1].y);
    }
    lut.push({ x: p.x, y: p.y, dist: total });
  }
  return { lut, totalLength: Math.max(0.001, total) };
}

/**
 * Parses raw <svg> markup into a cached mathematical geometry model with:
 * - Normalized viewBox [vx, vy, vw, vh]
 * - Per-path Arc-Length LUTs, centroids, bounding boxes, and fill/stroke metadata
 * - Spatial part clustering ('head' | 'torso' | 'detail') for character & modular motion!
 */
export function analyzeSvgGeometry(svgXml = '') {
  const raw = String(svgXml || '').trim();
  if (!raw) return null;
  if (parsedSvgCache.has(raw)) return parsedSvgCache.get(raw);

  // Extract viewBox
  const svgTag = raw.match(/<svg[^>]*>/i)?.[0] || '';
  const vbStr = parseAttr(svgTag, 'viewBox');
  let vx = 0;
  let vy = 0;
  let vw = parseFloat(parseAttr(svgTag, 'width')) || 100;
  let vh = parseFloat(parseAttr(svgTag, 'height')) || 100;
  if (vbStr) {
    const nums = vbStr.trim().split(/[\s,]+/).map(Number).filter(Number.isFinite);
    if (nums.length === 4) [vx, vy, vw, vh] = nums;
  }

  const rootFill = parseAttr(svgTag, 'fill');
  const rootStroke = parseAttr(svgTag, 'stroke');

  // Per-element opacity (fill-opacity / stroke-opacity / opacity) — the
  // math path previously ignored these, so faint clouds and stars in
  // procedural SVGs (e.g. earthBgSvg) rendered solid. `opacity` scales
  // both fill and stroke, matching the SVG spec and the raster path.
  const opNum = (v) => { const n = parseFloat(v ?? '1'); return Number.isFinite(n) ? Math.max(0, Math.min(1, n)) : 1; };

  // S1 (d): <text> glyphs are real parts too. The parser used to match
  // only geometry tags, so every glyph baked into a procedural SVG
  // (video #3/#6 "31", video #6 "S" tile) silently never rendered —
  // the catalog even comments "No <text> (the renderer cannot do
  // it)". The alternation below matches <text>…</text> in document
  // order alongside the geometry tags, so a glyph keeps its z-order
  // against the shapes around it.
  const decodeSvgEntities = (s) => String(s || '')
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'").replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-fA-F]+);/g, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(parseInt(d, 10)))
    .replace(/&amp;/g, '&');

  // S1 (e): <g> ancestry for each element. The math path used to
  // ignore <g> entirely, so a group's transform and presentation
  // attributes never reached its children (rotated light-streak
  // ellipses rendered level; <g stroke> children rendered
  // un-stroked). Group open/close tags are collected with their
  // offsets first; the element loop advances the stack as it passes
  // them, so every element knows its enclosing groups in order.
  // (SVGs whose <g> carries a transform are routed to the browser
  // raster path by isComplexHierarchicalSvg, which already honours
  // transforms; this stack covers the math path: element-level
  // transforms and <g> presentation attributes.)
  const groupEvents = [];
  const groupRe = /<g\b([^>]*)>|<\/g\s*>/gi;
  let gm;
  while ((gm = groupRe.exec(raw)) !== null) {
    const isClose = gm[0].startsWith('</');
    const attrs = gm[1] || '';
    groupEvents.push({ index: gm.index, close: isClose, attrs, selfClosing: !isClose && /\/\s*$/.test(attrs) });
  }
  const groupStack = []; // [{ attrs, matrix }] outermost first
  let groupEventPtr = 0;
  const advanceGroupStack = (uptoIndex) => {
    while (groupEventPtr < groupEvents.length && groupEvents[groupEventPtr].index < uptoIndex) {
      const ev = groupEvents[groupEventPtr++];
      if (ev.close) {
        if (groupStack.length > 0) groupStack.pop();
      } else if (!ev.selfClosing) {
        groupStack.push({ attrs: ev.attrs, matrix: parseSvgTransform(parseAttr(ev.attrs, 'transform') || '') });
      }
    }
  };
  // Presentation-attribute inheritance: the element's own attribute
  // wins, then the innermost enclosing <g>, outward. Matches the SVG
  // spec for fill/stroke/opacity/font attributes.
  const lookupAttr = (ownAttrs, name) => {
    const own = parseAttr(ownAttrs, name);
    if (own != null) return own;
    for (let i = groupStack.length - 1; i >= 0; i--) {
      const v = parseAttr(groupStack[i].attrs, name);
      if (v != null) return v;
    }
    return null;
  };
  // Effective transform for an element: enclosing groups outermost
  // first, then the element's own transform.
  const effectiveMatrix = (ownAttrs) => {
    let m = { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
    for (const g of groupStack) m = multiplySvgMatrices(m, g.matrix);
    return multiplySvgMatrices(m, parseSvgTransform(parseAttr(ownAttrs, 'transform') || ''));
  };

  const rawPaths = [];
  const tagRegex = /<(path|circle|ellipse|rect|line|polyline|polygon)\b([^>]*)\/?>|<text\b([^>]*)>([\s\S]*?)<\/text>/gi;
  let m;
  while ((m = tagRegex.exec(raw)) !== null) {
    advanceGroupStack(m.index);
    if (m[3] !== undefined) {
      // <text> element (second alternative matched).
      const attrs = m[3] || '';
      const content = decodeSvgEntities((m[4] || '').replace(/<[^>]*>/g, '')).trim();
      if (!content) continue;
      const effMatrix = effectiveMatrix(attrs);
      const tx = parseFloat(parseAttr(attrs, 'x')) || 0;
      const ty = parseFloat(parseAttr(attrs, 'y')) || 0;
      const fontSize = Math.max(1, parseFloat(lookupAttr(attrs, 'font-size')) || 16);
      const elOpacity = opNum(lookupAttr(attrs, 'opacity'));
      // Estimated bounds (pure function — no canvas measure here, so
      // analyzeSvgGeometry stays Node-safe): ~0.62em per glyph for the
      // bold sans these templates use, ascent 0.8em above the baseline.
      // The estimated rect is transformed through the effective matrix
      // for bounds/clustering; the draw-time transform (stored as
      // `matrix`) maps the original anchor point, so rotation and
      // flips render exactly.
      const estW = fontSize * 0.62 * content.length;
      const anchor = (lookupAttr(attrs, 'text-anchor') || 'start').toLowerCase();
      const anchorW = anchor === 'middle' ? estW / 2 : anchor === 'end' ? estW : 0;
      const rectCorners = [
        [tx - anchorW, ty - fontSize * 0.8],
        [tx + (estW - anchorW), ty - fontSize * 0.8],
        [tx + (estW - anchorW), ty + fontSize * 0.25],
        [tx - anchorW, ty + fontSize * 0.25],
      ].map(([px, py]) => applySvgMatrix(effMatrix, px, py));
      const minX = Math.min(...rectCorners.map((p) => p.x));
      const maxX = Math.max(...rectCorners.map((p) => p.x));
      const minY = Math.min(...rectCorners.map((p) => p.y));
      const maxY = Math.max(...rectCorners.map((p) => p.y));
      rawPaths.push({
        kind: 'text',
        text: content,
        x: tx,
        y: ty,
        fontSize,
        fontWeight: lookupAttr(attrs, 'font-weight') || '400',
        fontStyle: lookupAttr(attrs, 'font-style') || 'normal',
        fontFamily: lookupAttr(attrs, 'font-family') || 'sans-serif',
        anchor,
        strokeWidth: parseFloat(lookupAttr(attrs, 'stroke-width')) || 0,
        matrix: isIdentitySvgMatrix(effMatrix) ? null : effMatrix,
        lut: [],
        totalLength: 0,
        closed: false,
        // SVG default text fill is black (unlike geometry, whose
        // default is none) — an explicit fill wins, as in the spec.
        fill: lookupAttr(attrs, 'fill') ?? rootFill ?? '#000000',
        stroke: lookupAttr(attrs, 'stroke') ?? rootStroke ?? 'none',
        fillOpacity: opNum(lookupAttr(attrs, 'fill-opacity')) * elOpacity,
        strokeOpacity: opNum(parseAttr(attrs, 'stroke-opacity')) * elOpacity,
        bounds: { minX, minY, maxX, maxY, cx: (minX + maxX) / 2, cy: (minY + maxY) / 2, w: maxX - minX, h: maxY - minY },
      });
      continue;
    }
    const tag = m[1].toLowerCase();
    const attrs = m[2] || '';
    // S1 (e): presentation attributes inherit from enclosing <g>
    // elements (own attr wins, then innermost group outward).
    const fill = lookupAttr(attrs, 'fill') ?? rootFill ?? 'none';
    const stroke = lookupAttr(attrs, 'stroke') ?? rootStroke ?? (fill === 'none' ? 'currentColor' : 'none');
    const elOpacity = opNum(lookupAttr(attrs, 'opacity'));
    const fillOpacity = opNum(lookupAttr(attrs, 'fill-opacity')) * elOpacity;
    const strokeOpacity = opNum(lookupAttr(attrs, 'stroke-opacity')) * elOpacity;
    // S1 (e): the element's effective transform (enclosing groups,
    // then its own transform) is baked into the sampled points, so
    // bounds, centroids, arc lengths and pivots all see the
    // transformed geometry. Effective stroke-width is stored on the
    // part for the stroke-weight fix (S1 (f)).
    const effMatrix = effectiveMatrix(attrs);
    const effStrokeWidth = parseFloat(lookupAttr(attrs, 'stroke-width')) || 0;

    let subs = [];
    if (tag === 'path') {
      subs = sampleSvgPathData(parseAttr(attrs, 'd') || '');
    } else if (tag === 'circle') {
      const cx = parseFloat(parseAttr(attrs, 'cx')) || 0;
      const cy = parseFloat(parseAttr(attrs, 'cy')) || 0;
      const r = parseFloat(parseAttr(attrs, 'r')) || 0;
      if (r > 0) {
        const pts = [];
        for (let k = 0; k <= 36; k++) {
          const a = (k / 36) * Math.PI * 2;
          pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
        }
        subs = [{ points: pts, closed: true }];
      }
    } else if (tag === 'ellipse') {
      const cx = parseFloat(parseAttr(attrs, 'cx')) || 0;
      const cy = parseFloat(parseAttr(attrs, 'cy')) || 0;
      const rx = parseFloat(parseAttr(attrs, 'rx')) || 0;
      const ry = parseFloat(parseAttr(attrs, 'ry')) || 0;
      if (rx > 0 && ry > 0) {
        const pts = [];
        for (let k = 0; k <= 36; k++) {
          const a = (k / 36) * Math.PI * 2;
          pts.push({ x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry });
        }
        subs = [{ points: pts, closed: true }];
      }
    } else if (tag === 'rect') {
      const x = parseFloat(parseAttr(attrs, 'x')) || 0;
      const y = parseFloat(parseAttr(attrs, 'y')) || 0;
      const w = parseFloat(parseAttr(attrs, 'width')) || 0;
      const h = parseFloat(parseAttr(attrs, 'height')) || 0;
      if (w > 0 && h > 0) {
        subs = [{ points: [{ x, y }, { x: x + w, y }, { x: x + w, y: y + h }, { x, y: y + h }, { x, y }], closed: true }];
      }
    } else if (tag === 'line') {
      const x1 = parseFloat(parseAttr(attrs, 'x1')) || 0;
      const y1 = parseFloat(parseAttr(attrs, 'y1')) || 0;
      const x2 = parseFloat(parseAttr(attrs, 'x2')) || 0;
      const y2 = parseFloat(parseAttr(attrs, 'y2')) || 0;
      subs = [{ points: [{ x: x1, y: y1 }, { x: x2, y: y2 }], closed: false }];
    } else if (tag === 'polyline' || tag === 'polygon') {
      const nums = (parseAttr(attrs, 'points') || '').trim().split(/[\s,]+/).map(Number).filter(Number.isFinite);
      const pts = [];
      for (let i = 0; i + 1 < nums.length; i += 2) pts.push({ x: nums[i], y: nums[i + 1] });
      if (tag === 'polygon' && pts.length > 2) pts.push({ ...pts[0] });
      if (pts.length >= 2) subs = [{ points: pts, closed: tag === 'polygon' }];
    }

    // S1 (e): bake the effective transform into the sampled points
    // before the arc-length LUT is built.
    if (!isIdentitySvgMatrix(effMatrix)) {
      for (const sub of subs) {
        sub.points = sub.points.map((p) => applySvgMatrix(effMatrix, p.x, p.y));
      }
    }

    for (const sub of subs) {
      const { lut, totalLength } = buildArcLengthLut(sub.points);
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const p of lut) {
        if (p.x < minX) minX = p.x;
        if (p.y < minY) minY = p.y;
        if (p.x > maxX) maxX = p.x;
        if (p.y > maxY) maxY = p.y;
      }
      const cx = (minX + maxX) * 0.5;
      const cy = (minY + maxY) * 0.5;
      rawPaths.push({
        lut,
        totalLength,
        closed: sub.closed,
        fill,
        stroke,
        strokeWidth: effStrokeWidth,
        fillOpacity,
        strokeOpacity,
        bounds: { minX, minY, maxX, maxY, cx, cy, w: maxX - minX, h: maxY - minY },
      });
    }
  }

  // Compute global normalized coordinate frame & spatial part clusters
  const midY = vy + vh * 0.46;
  const totalArcLength = rawPaths.reduce((acc, p) => acc + p.totalLength, 0);
  let cumulativeStart = 0;
  const parts = rawPaths.map((p, idx) => {
    const cluster = p.bounds.cy < midY ? 'head' : p.bounds.w * p.bounds.h < vw * vh * 0.03 ? 'detail' : 'torso';
    const part = {
      ...p,
      index: idx,
      cluster,
      arcStart: cumulativeStart,
      arcEnd: cumulativeStart + p.totalLength,
    };
    cumulativeStart += p.totalLength;
    return part;
  });

  const model = {
    viewBox: { x: vx, y: vy, w: Math.max(1, vw), h: Math.max(1, vh) },
    parts,
    totalArcLength: Math.max(1, totalArcLength),
  };

  if (parsedSvgCache.size >= MAX_PARSED_SVG) parsedSvgCache.clear();
  parsedSvgCache.set(raw, model);
  return model;
}

/**
 * Pure deterministic evaluator for SVG part transforms across all 10 mathematical modes.
 * Exported directly for unit tests!
 */
export function evaluateSvgPartMotion({
  animStyle = 'whiteboard-draw',
  partIndex = 0,
  partCount = 1,
  cluster = 'torso',
  localT = 0,
  speed = 1.0,
  isTimeline = true,
}) {
  if (!isTimeline) {
    return { dx: 0, dy: 0, sx: 1, sy: 1, rot: 0, alpha: 1, trim: 1, splashP: 0 };
  }
  const rawP = Math.max(0, Math.min(1, localT / Math.max(0.25, speed)));
  let dx = 0, dy = 0, sx = 1, sy = 1, rot = 0, alpha = 1, trim = 1, splashP = 0;

  if (animStyle === 'whiteboard-draw' || animStyle === 'outline-splash') {
    trim = evalEasing('outSine', rawP);
    if (animStyle === 'outline-splash' && rawP > 0.25 && rawP < 1) {
      splashP = (rawP - 0.25) / 0.75;
    }
  } else if (animStyle === 'squash-stretch-pop') {
    const sp = evalSpring(rawP, { stiffness: 320, damping: 14 });
    const osc = Math.exp(-4.2 * rawP) * Math.sin(rawP * 13.5) * 0.34;
    sx = Math.max(0.1, sp * (1 + osc));
    sy = Math.max(0.1, sp / Math.max(0.65, 1 + osc));
    alpha = Math.min(1, rawP * 4);
  } else if (animStyle === 'sharp-mechanical') {
    const step = Math.floor(rawP * 8) / 8;
    const p = evalEasing('outExpo', step);
    sx = 0.7 + 0.3 * p;
    sy = 0.7 + 0.3 * p;
    alpha = p > 0.05 ? 1 : 0;
  } else if (animStyle === 'part-stagger-assemble') {
    const stStart = (partIndex / Math.max(1, partCount)) * 0.45;
    const lp = Math.max(0, Math.min(1, (localT - stStart * speed) / Math.max(0.22, speed * 0.55)));
    const sp = evalSpring(lp, { stiffness: 260, damping: 18 });
    const ang = partIndex * 2.1;
    dx = Math.cos(ang) * (1 - sp) * 24;
    dy = Math.sin(ang) * (1 - sp) * 24;
    rot = (1 - sp) * (partIndex % 2 === 0 ? 0.35 : -0.35);
    alpha = Math.min(1, lp * 3);
  } else if (animStyle === 'character-alive') {
    const p = evalSpring(rawP, { stiffness: 260, damping: 18 });
    sx = p;
    sy = p;
    if (cluster === 'head') {
      rot = Math.sin(localT * 3.1) * 0.07;
      dy = Math.sin(localT * 3.1) * 1.6;
    } else {
      const br = Math.sin(localT * 2.2) * 0.025;
      sx *= 1 + br;
      sy *= 1 - br;
    }
    alpha = Math.min(1, rawP * 4);
  } else if (animStyle === 'elastic-stretch-glide') {
    const sp = evalSpring(rawP, { stiffness: 240, damping: 16 });
    dx = -(1 - sp) * 55;
    sx = 1 + (1 - rawP) * 0.38;
    sy = 1 / sx;
    alpha = Math.min(1, rawP * 3.5);
  } else if (animStyle === 'morph-breathe') {
    const p = evalEasing('outCubic', rawP);
    const b = Math.sin(localT * 2.4) * 0.055;
    sx = p * (1 + b);
    sy = p * (1 - b * 0.8);
    rot = Math.cos(localT * 1.6) * 0.035;
    alpha = p;
  } else if (animStyle === 'line-boil-loop' || animStyle === 'trim-pulse-loop') {
    alpha = Math.min(1, rawP * 4);
  }

  return { dx, dy, sx, sy, rot, alpha: Math.max(0, Math.min(1, alpha)), trim, splashP };
}

function drawPartialLutPath(ctx, lut, maxDist, boilTick = -1, boilAmp = 0, partIdx = 0) {
  if (lut.length < 2 || maxDist <= 0) return null;
  ctx.beginPath();
  let lastPt = lut[0];
  let prevPt = lut[0];

  const wobblePt = (p, i) => {
    if (boilAmp <= 0) return p;
    const s = i * 1.9 + partIdx * 13.7 + boilTick * 7.3;
    return { x: p.x + seededNoise(s) * boilAmp, y: p.y + seededNoise(s + 31.4) * boilAmp };
  };

  const p0 = wobblePt(lut[0], 0);
  ctx.moveTo(p0.x, p0.y);

  for (let i = 1; i < lut.length; i++) {
    const cur = lut[i];
    if (cur.dist <= maxDist) {
      const jp = wobblePt(cur, i);
      ctx.lineTo(jp.x, jp.y);
      prevPt = lastPt;
      lastPt = cur;
    } else {
      const prev = lut[i - 1];
      const seg = Math.max(0.0001, cur.dist - prev.dist);
      const frac = Math.max(0, Math.min(1, (maxDist - prev.dist) / seg));
      const interp = { x: prev.x + (cur.x - prev.x) * frac, y: prev.y + (cur.y - prev.y) * frac };
      const ji = wobblePt(interp, i);
      ctx.lineTo(ji.x, ji.y);
      prevPt = prev;
      lastPt = interp;
      break;
    }
  }
  const angle = Math.atan2(lastPt.y - prevPt.y, lastPt.x - prevPt.x);
  return { tipX: lastPt.x, tipY: lastPt.y, angle };
}

/**
 * Renders any v5.0 Animated SVG / Hand-Drawn / Character overlay using exact vector math!
 */
export function renderAnimatedSvgLayer({
  ctx,
  ov,
  time,
  scaleUnit,
  cx,
  cy,
  isTimeline,
  animScale,
  animAlpha,
  slideBgHex = null,
}) {
  // Plan 2: animScale/animAlpha arrive from the compositor's clip evaluation
  // (ov.scale x keyPose.scale); without them a scale/opacity keyframe on an
  // SVG was silently ignored. They already include ov.scale/ov.opacity.
  const baseScale = animScale ?? (ov.scale ?? 1);
  const effAlpha = animAlpha ?? (ov.opacity ?? 1);
  // Engine fix (Plan 2 re-verification, 3 Dec 2026): the old 40px floor
  // silently inflated every small SVG to ~85 design px (a boxW-30 mark
  // specifies 14.3 canvas px at 838px stage, rendered floored to 40px),
  // voiding template sizes — Island S1's mark fix (60→30) was invisible
  // because of it. The floor guards nothing in the render math (bw/bh are
  // never divisors here; the raster path already guards with
  // Math.max(1, img.naturalWidth)), so the only guard needed is against a
  // zero/negative size. Selection keeps its own hit slop in the compositor.
  const bw = Math.max(1, (ov.boxW ?? 240) * scaleUnit * baseScale);
  const bh = Math.max(1, (ov.boxH ?? 240) * scaleUnit * baseScale);

  const start = ov.startTime ?? 0;
  const dur = Math.max(0.25, ov.duration ?? 4);
  const localT = isTimeline ? Math.max(0, time - start) : dur * 0.7;
  const speed = Math.max(0.25, ov.speed ?? 1.1);
  const animStyle = ov.animStyle || 'whiteboard-draw';
  const rotRad = ((ov.rotation || 0) * Math.PI) / 180;

  // Smart Auto-Contrast Safety Net: if outline ink matches the canvas backdrop (e.g. white on white),
  // automatically flip to crisp #09090B or #FFFFFF so SVGs NEVER vanish!
  let mainInk = ov.color || '#09090B';
  if (ov.autoContrast !== false && ov.overrideColor !== false && slideBgHex) {
    if (computeContrastRatio(mainInk, slideBgHex) < 3.2) {
      mainInk = computeContrastRatio('#09090B', slideBgHex) >= computeContrastRatio('#FFFFFF', slideBgHex) ? '#09090B' : '#FFFFFF';
    }
  }
  const accentInk = ov.accentColor || '#2563EB';

  // Complex hierarchical SVGs (e.g. DiceBear characters with <g transform> / <mask>)
  // render with 100% transparent raster fidelity + full mathematical body motion!
  if (isComplexHierarchicalSvg(ov.svgXml)) {
    const img = getTransparentSvgRaster(ov.svgXml, ov.overrideColor ? mainInk : null);
    const gm = evaluateSvgPartMotion({
      animStyle,
      partIndex: 0,
      partCount: 1,
      cluster: 'torso',
      localT,
      speed,
      isTimeline,
    });
    ctx.save();
    ctx.translate(cx + gm.dx * scaleUnit, cy + gm.dy * scaleUnit);
    if (rotRad || gm.rot) ctx.rotate(rotRad + gm.rot);
    ctx.scale(gm.sx, gm.sy);
    ctx.globalAlpha = Math.max(0, Math.min(1, effAlpha * gm.alpha));
    if (ov.shadow === true) {
      ctx.shadowColor = 'rgba(0,0,0,0.22)';
      ctx.shadowBlur = 16 * scaleUnit;
      ctx.shadowOffsetY = 6 * scaleUnit;
    }
    if ((animStyle === 'whiteboard-draw' || animStyle === 'outline-splash') && isTimeline && gm.trim < 0.99) {
      ctx.beginPath();
      ctx.rect(-bw / 2, -bh / 2, bw, bh * Math.max(0.02, gm.trim));
      ctx.clip();
    }
    if (img) {
      const ratio = Math.min(bw / Math.max(1, img.naturalWidth), bh / Math.max(1, img.naturalHeight));
      const dw = img.naturalWidth * ratio;
      const dh = img.naturalHeight * ratio;
      ctx.drawImage(img, -dw / 2, -dh / 2, dw, dh);
    }
    ctx.restore();
    return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
  }

  const model = analyzeSvgGeometry(ov.svgXml);
  if (!model || model.parts.length === 0) {
    return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
  }
  const vb = model.viewBox;
  const fitScale = Math.min(bw / vb.w, bh / vb.h);

  const boilActive = Boolean(ov.lineBoil) || animStyle === 'line-boil-loop';
  const boilTick = boilActive && isTimeline ? Math.floor(localT * 10) : 0;
  const boilAmp = boilActive ? vb.w * 0.008 : ov.roughify ? vb.w * 0.006 : 0;

  ctx.save();
  ctx.translate(cx, cy);
  if (rotRad) ctx.rotate(rotRad);
  ctx.globalAlpha = Math.max(0, Math.min(1, effAlpha));

  // STRICT ZERO-SHADOW DEFAULT: shadow ONLY when ov.shadow === true
  if (ov.shadow === true) {
    ctx.shadowColor = 'rgba(0,0,0,0.22)';
    ctx.shadowBlur = 16 * scaleUnit;
    ctx.shadowOffsetY = 6 * scaleUnit;
  }

  // Transform into centered SVG viewBox space
  ctx.scale(fitScale, fitScale);
  ctx.translate(-(vb.x + vb.w / 2), -(vb.y + vb.h / 2));

  const globalMotion = evaluateSvgPartMotion({
    animStyle,
    partIndex: 0,
    partCount: model.parts.length,
    cluster: 'torso',
    localT,
    speed,
    isTimeline,
  });

  const globalArcBudget =
    animStyle === 'whiteboard-draw' || animStyle === 'outline-splash'
      ? model.totalArcLength * globalMotion.trim
      : model.totalArcLength;

  let activePenTip = null;
  // S1 (f): baseStrokeW is the FALLBACK for parts that specify no
  // stroke-width of their own. The old code used it for EVERY part,
  // so the rendered weight scaled with the viewBox: an element that
  // specifies stroke-width="1" in a 200-unit viewBox got a 4.8-unit
  // stroke (ov default 2.4), covering thin fills, while the same
  // element in a 1280-unit viewBox got 1.28 units. The element's own
  // stroke-width (viewBox units, the SVG spec meaning) is the
  // intended weight — see partStrokeW below.
  const baseStrokeW = Math.max(1.2, (ov.strokeWidth ?? 2.4) * (vb.w / 100));

  for (const part of model.parts) {
    const pm =
      animStyle === 'part-stagger-assemble' || animStyle === 'character-alive'
        ? evaluateSvgPartMotion({
            animStyle,
            partIndex: part.index,
            partCount: model.parts.length,
            cluster: part.cluster,
            localT,
            speed,
            isTimeline,
          })
        : globalMotion;

    if (pm.alpha <= 0.005) continue;

    // Determine partial arc budget for sequential whiteboard ink drawing.
    // S1 (d): text parts have no arc length (totalLength 0) — the gate
    // below would skip them outright. They pop in when the pen budget
    // reaches them instead (see the text branch below).
    let drawDist = part.totalLength;
    if (part.kind !== 'text' && (animStyle === 'whiteboard-draw' || animStyle === 'outline-splash') && isTimeline) {
      drawDist = Math.max(0, Math.min(part.totalLength, globalArcBudget - part.arcStart));
      if (drawDist <= 0.01) continue;
    }

    ctx.save();
    // Anchor squash-stretch at bottom center, character-alive at neck/centroid
    const pivotX = animStyle === 'part-stagger-assemble' ? part.bounds.cx : vb.x + vb.w / 2;
    const pivotY =
      animStyle === 'squash-stretch-pop'
        ? vb.y + vb.h
        : animStyle === 'character-alive' && part.cluster === 'head'
          ? vb.y + vb.h * 0.48
          : animStyle === 'part-stagger-assemble'
            ? part.bounds.cy
            : vb.y + vb.h / 2;

    ctx.translate(pivotX + pm.dx, pivotY + pm.dy);
    if (pm.rot) ctx.rotate(pm.rot);
    ctx.scale(pm.sx, pm.sy);
    ctx.translate(-pivotX, -pivotY);
    // Per-part alpha: the overlay/clip alpha times the element's own
    // fill-opacity (for the fill) / stroke-opacity (for the stroke).
    const partAlpha = Math.max(0, Math.min(1, effAlpha * pm.alpha));
    ctx.globalAlpha = partAlpha * (part.fillOpacity ?? 1);

    const resolveCol = (c) => {
      if (!c || c === 'none' || c === 'transparent') return null;
      if (ov.overrideColor) return mainInk;
      return c === 'currentColor' ? mainInk : c;
    };

    const fillCol = resolveCol(part.fill);
    const strokeCol = resolveCol(part.stroke) || mainInk;

    // S1 (d): a <text> part renders as real canvas text in viewBox
    // space (the transform above already maps viewBox -> stage, and
    // the per-part motion pivot applies, so glyphs ride part-stagger /
    // character-alive like any other part). Whiteboard-style entrances
    // reveal the glyphs when the pen budget reaches them; other styles
    // draw at full alpha. Stroke ONLY when the element explicitly
    // carries one — never the mainInk fallback the path branch uses
    // (that trap covers thin fills with a ~4.8-unit stroke).
    if (part.kind === 'text') {
      const revealed =
        !isTimeline ||
        (animStyle !== 'whiteboard-draw' && animStyle !== 'outline-splash') ||
        globalArcBudget >= part.arcStart;
      if (revealed) {
        const fam = (part.fontFamily || 'sans-serif').trim();
        const famQuoted = /\s/.test(fam) && !/^['"]/.test(fam) ? `'${fam}'` : fam;
        ctx.font = `${part.fontStyle || 'normal'} ${part.fontWeight || 400} ${part.fontSize}px ${famQuoted}`;
        ctx.textAlign = part.anchor === 'middle' ? 'center' : part.anchor === 'end' ? 'right' : 'left';
        ctx.textBaseline = 'alphabetic';
        // S1 (e): the element's effective transform (group chain + own
        // transform) maps the original anchor point — rotation, scale
        // and flips all ride along, composed with the part-motion
        // pivot transform above.
        if (part.matrix) ctx.transform(part.matrix.a, part.matrix.b, part.matrix.c, part.matrix.d, part.matrix.e, part.matrix.f);
        if (fillCol) {
          ctx.globalAlpha = partAlpha * (part.fillOpacity ?? 1);
          ctx.fillStyle = fillCol;
          ctx.fillText(part.text, part.x, part.y);
        }
        const textStrokeCol = resolveCol(part.stroke);
        if (textStrokeCol && (part.strokeWidth || 0) > 0) {
          ctx.globalAlpha = partAlpha * (part.strokeOpacity ?? 1);
          ctx.strokeStyle = textStrokeCol;
          ctx.lineWidth = part.strokeWidth;
          ctx.lineJoin = 'round';
          ctx.strokeText(part.text, part.x, part.y);
        }
      }
      ctx.restore();
      continue;
    }

    const tip = drawPartialLutPath(ctx, part.lut, drawDist, boilTick, boilAmp, part.index);
    if (tip && drawDist < part.totalLength - 0.1) activePenTip = tip;

    // Fade interior fills cleanly once contour completes
    if (fillCol && part.closed) {
      const fillReveal = drawDist >= part.totalLength * 0.92 ? 1 : 0;
      if (fillReveal > 0) {
        ctx.fillStyle = fillCol;
        ctx.fill();
      }
    }

    ctx.strokeStyle = strokeCol;
    ctx.globalAlpha = partAlpha * (part.strokeOpacity ?? 1);
    // S1 (f): the element's own stroke-width is the intended weight
    // (viewBox units); the overlay formula survives only for parts
    // that specify none. (part.strokeWidth is 0 when absent, per (e).)
    const partStrokeW = (part.strokeWidth || 0) > 0 ? part.strokeWidth : baseStrokeW;
    ctx.lineWidth = partStrokeW;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Optional procedural roughify second over-stroke pass for authentic hand-drawn feel!
    if (ov.roughify) {
      ctx.globalAlpha *= 0.45;
      ctx.lineWidth = partStrokeW * 0.72;
      drawPartialLutPath(ctx, part.lut, drawDist, boilTick + 17, vb.w * 0.011, part.index + 5);
      ctx.stroke();
    }

    // Contour Pulse Race loop highlight
    if (animStyle === 'trim-pulse-loop' && isTimeline) {
      const head = ((localT * 0.75 + part.index * 0.13) % 1) * part.totalLength;
      ctx.strokeStyle = accentInk;
      ctx.lineWidth = partStrokeW * 1.45;
      ctx.setLineDash([part.totalLength * 0.18, part.totalLength]);
      ctx.lineDashOffset = -head;
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  }

  // Animated Whiteboard Marker Pen Nib following exact drawing tip!
  if (ov.showPenNib && activePenTip && animStyle === 'whiteboard-draw' && isTimeline) {
    ctx.save();
    ctx.translate(activePenTip.tipX, activePenTip.tipY);
    ctx.rotate(-0.68);
    ctx.fillStyle = accentInk;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(vb.w * 0.045, -vb.w * 0.09);
    ctx.lineTo(vb.w * 0.11, -vb.w * 0.055);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = mainInk;
    ctx.fillRect(vb.w * 0.045, -vb.w * 0.25, vb.w * 0.075, vb.w * 0.18);
    ctx.restore();
  }

  // Outline Splash outward normal particle droplets
  if (animStyle === 'outline-splash' && globalMotion.splashP > 0 && isTimeline) {
    const sp = globalMotion.splashP;
    ctx.fillStyle = accentInk;
    ctx.globalAlpha = effAlpha * (1 - sp);
    const rcx = vb.x + vb.w / 2;
    const rcy = vb.y + vb.h / 2;
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.3;
      const dist = Math.max(vb.w, vb.h) * (0.45 + sp * 0.28);
      ctx.beginPath();
      ctx.arc(rcx + Math.cos(a) * dist, rcy + Math.sin(a) * dist, vb.w * 0.025 * (1 - sp * 0.4), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  ctx.restore();
  return { x: cx - bw / 2, y: cy - bh / 2, w: bw, h: bh };
}
