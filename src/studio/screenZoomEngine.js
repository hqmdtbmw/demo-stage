/**
 * LvnRotate v3.0 Screen-Space Smart Zoom Engine
 * Smoothly zooms & pans INSIDE the device screen texture itself (1.0x -> 3.0x)
 * using damped spring easing, independent of 3D camera movement.
 */

import { evalEasing } from './easing';

export function evaluateScreenZoom(screenZooms = [], time = 0) {
  if (!Array.isArray(screenZooms) || screenZooms.length === 0) {
    return { zoom: 1, focusX: 0.5, focusY: 0.5, active: false, activeId: null };
  }

  for (const reg of screenZooms) {
    const start = reg.startTime ?? 0;
    const end = Math.max(start + 0.25, reg.endTime ?? start + 1.8);
    if (time < start || time > end) continue;

    const span = end - start;
    const ramp = Math.min(span * 0.35, Math.max(0.18, reg.ramp ?? 0.42));
    let p = 1;
    if (time - start < ramp) {
      p = evalEasing(reg.easing || 'outQuint', (time - start) / ramp);
    } else if (end - time < ramp) {
      p = evalEasing(reg.easing || 'outQuint', (end - time) / ramp);
    }
    const targetZoom = Math.max(1, Math.min(3.5, reg.zoom ?? 1.85));
    const zoom = 1 + (targetZoom - 1) * Math.max(0, Math.min(1.08, p));
    const focusX = Math.max(0.05, Math.min(0.95, reg.focusX ?? 0.5));
    const focusY = Math.max(0.05, Math.min(0.95, reg.focusY ?? 0.5));
    return { zoom, focusX, focusY, active: zoom > 1.01, activeId: reg.id };
  }

  return { zoom: 1, focusX: 0.5, focusY: 0.5, active: false, activeId: null };
}

/**
 * Computes exact clamped source crop rectangle inside [0..srcW] x [0..srcH].
 */
export function computeZoomedCropRect(srcW, srcH, zoom = 1, focusX = 0.5, focusY = 0.5) {
  const safeW = Math.max(1, srcW);
  const safeH = Math.max(1, srcH);
  const z = Math.max(1, Math.min(4, zoom));
  const sw = safeW / z;
  const sh = safeH / z;
  const fx = Math.max(0, Math.min(1, focusX));
  const fy = Math.max(0, Math.min(1, focusY));
  const sx = Math.max(0, Math.min(safeW - sw, fx * safeW - sw * 0.5));
  const sy = Math.max(0, Math.min(safeH - sh, fy * safeH - sh * 0.5));
  return { sx, sy, sw, sh };
}

/**
 * Draws the zoomed sub-region of a source image/video/canvas onto `targetCanvas`.
 */
export function drawZoomedScreenCanvas(targetCanvas, sourceEl, zoomState) {
  if (!targetCanvas || !sourceEl) return false;
  const srcW = sourceEl.videoWidth || sourceEl.naturalWidth || sourceEl.width || 0;
  const srcH = sourceEl.videoHeight || sourceEl.naturalHeight || sourceEl.height || 0;
  if (srcW < 2 || srcH < 2) return false;

  const outW = Math.min(1600, srcW);
  const outH = Math.min(1600, Math.round(outW * (srcH / srcW)));
  if (targetCanvas.width !== outW || targetCanvas.height !== outH) {
    targetCanvas.width = outW;
    targetCanvas.height = outH;
  }

  const { sx, sy, sw, sh } = computeZoomedCropRect(srcW, srcH, zoomState.zoom, zoomState.focusX, zoomState.focusY);
  const ctx = targetCanvas.getContext('2d');
  ctx.clearRect(0, 0, outW, outH);
  ctx.drawImage(sourceEl, sx, sy, sw, sh, 0, 0, outW, outH);
  return true;
}
