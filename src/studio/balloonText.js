// S1 (g): Inflated / balloon-letter primitive.
//
// A REAL parametric renderer — not a baked effect and not flat text
// with a filter. Each glyph is drawn as a puffy inflated letter:
//   1. an extruded 3D side wall (stepped offsets in darkened shades),
//   2. a puffy body (the glyph stroked with a fat round join, then
//      filled — the stroke is what makes the outline balloon out),
//   3. a top highlight + bottom shade, composited onto the glyph
//      shape only (source-atop on an offscreen canvas).
// Every parameter lives on the overlay (balloonText /
// balloonInflation / balloonDepth / balloonShading) and is editable
// in the text inspector; the renderer reads them at draw time, so
// dragging a slider re-renders the letters live. Works for one
// single-line string at a time — callers loop lines / glyph units.
//
// Params (all 0..1):
//   inflation — how puffy the letter is (body stroke = fontSize *
//     inflation * 0.55). 0 = flat fill, only depth + shading apply.
//   depth     — how far the 3D side wall extrudes (total offset =
//     fontSize * depth * 0.18, down-right, in up to 8 steps).
//   shading   — highlight / bottom-shade strength (0 = flat colour).

export function clamp01(v, fallback = 0) {
  const n = Number(v);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(1, n));
}

// factor < 1 darkens, > 1 lightens. Accepts #rgb / #rrggbb; anything
// else is returned unchanged.
export function shadeHex(hex, factor) {
  if (typeof hex !== 'string') return hex;
  const m = hex.trim().match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (!m) return hex;
  let h = m[1];
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  const r = clamp(parseInt(h.slice(0, 2), 16) * factor);
  const g = clamp(parseInt(h.slice(2, 4), 16) * factor);
  const b = clamp(parseInt(h.slice(4, 6), 16) * factor);
  return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}

export function resolveBalloonParams(ov = {}) {
  return {
    enabled: ov.balloonText === true,
    inflation: clamp01(ov.balloonInflation, 0.35),
    depth: clamp01(ov.balloonDepth, 0.3),
    shading: clamp01(ov.balloonShading, 0.6),
  };
}

// Draw `text` at anchor (x, y), honouring the caller's ctx.font,
// ctx.textAlign and ctx.textBaseline exactly like fillText does.
// opts: { fontSize (canvas px), color, edgeColor?, inflation, depth,
// shading }. The body is stroked with edgeColor (or a darkened
// shade of color) and filled with color.
export function drawBalloonText(ctx, text, x, y, opts = {}) {
  const str = String(text ?? '');
  if (!str || !ctx) return;
  const fontSize = Math.max(1, Number(opts.fontSize) || 16);
  const color = opts.color || '#09090B';
  const { inflation, depth, shading } = {
    inflation: clamp01(opts.inflation, 0.35),
    depth: clamp01(opts.depth, 0.3),
    shading: clamp01(opts.shading, 0.6),
  };
  const puff = fontSize * inflation * 0.55;
  const totalExtrude = fontSize * depth * 0.18;
  const steps = depth <= 0 ? 0 : Math.max(2, Math.round(depth * 8));

  // Measure in the caller's font; fall back to em-box estimates when
  // the browser reports no bounding boxes (older canvases).
  const m = ctx.measureText(str);
  const tw = Math.max(1, m.width);
  const ascent = m.actualBoundingBoxAscent > 0 ? m.actualBoundingBoxAscent : fontSize * 0.8;
  const descent = m.actualBoundingBoxDescent > 0 ? m.actualBoundingBoxDescent : fontSize * 0.2;

  const pad = Math.ceil(puff / 2 + totalExtrude + 2);
  const offW = Math.ceil(tw + pad * 2);
  const offH = Math.ceil(ascent + descent + pad * 2);
  const off = document.createElement('canvas');
  off.width = offW;
  off.height = offH;
  const octx = off.getContext('2d');
  if (!octx) return;
  octx.font = ctx.font;
  octx.textAlign = 'left';
  octx.textBaseline = 'alphabetic';
  octx.lineJoin = 'round';
  octx.lineCap = 'round';
  const ox = pad;
  const oy = pad + ascent;
  const edge = opts.edgeColor || shadeHex(color, 0.6);

  const paintGlyph = (dx, dy, strokeCol, fillCol) => {
    if (puff > 0.5) {
      octx.strokeStyle = strokeCol;
      octx.lineWidth = puff;
      octx.strokeText(str, ox + dx, oy + dy);
    }
    octx.fillStyle = fillCol;
    octx.fillText(str, ox + dx, oy + dy);
  };

  // 1. Extruded side wall: farthest (darkest) first, stepping in.
  for (let i = steps; i >= 1; i--) {
    const f = i / steps;
    const dx = totalExtrude * 0.45 * f;
    const dy = totalExtrude * 0.9 * f;
    const wall = shadeHex(color, 1 - 0.55 * f);
    paintGlyph(dx, dy, wall, wall);
  }
  // 2. Puffy body.
  paintGlyph(0, 0, edge, color);

  // 3. Top highlight + bottom shade, clipped to the glyph shape.
  if (shading > 0) {
    octx.globalCompositeOperation = 'source-atop';
    const hi = octx.createLinearGradient(0, 0, 0, offH * 0.55);
    hi.addColorStop(0, `rgba(255,255,255,${(shading * 0.55).toFixed(3)})`);
    hi.addColorStop(1, 'rgba(255,255,255,0)');
    octx.fillStyle = hi;
    octx.fillRect(0, 0, offW, offH * 0.55);
    const lo = octx.createLinearGradient(0, offH * 0.6, 0, offH);
    lo.addColorStop(0, 'rgba(0,0,0,0)');
    lo.addColorStop(1, `rgba(0,0,0,${(shading * 0.3).toFixed(3)})`);
    octx.fillStyle = lo;
    octx.fillRect(0, offH * 0.6, offW, offH * 0.4);
    octx.globalCompositeOperation = 'source-over';
  }

  // Anchor mapping: same semantics as fillText(x, y).
  const align = ctx.textAlign || 'left';
  const textLeft = align === 'center' ? x - tw / 2 : align === 'right' ? x - tw : x;
  const baseline = ctx.textBaseline || 'alphabetic';
  const baseY =
    baseline === 'middle'
      ? y + (ascent - descent) / 2
      : baseline === 'top'
        ? y + ascent
        : baseline === 'bottom'
          ? y - descent
          : baseline === 'hanging'
            ? y + ascent * 0.75
            : y;
  ctx.drawImage(off, textLeft - pad, baseY - pad - ascent);
}
