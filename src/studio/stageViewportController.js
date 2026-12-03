/**
 * LvnRotate v5.0 Hover-Target Pinch/Wheel Zoom & Infinite Stage Viewport Controller
 * - Uses native `{ passive: false }` listeners so finger pinch / Ctrl+Wheel NEVER zooms the webpage!
 * - Context-aware target resolution:
 *     1. Hovering a 2D Overlay (Text, Shape, SVG, Bento, Chart, Logo) -> scales that exact element!
 *     2. Hovering a 3D Device -> scales that 3D device (or zooms camera when Shift is held)!
 *     3. Hovering empty Stage Canvas -> zooms the Stage Viewport Container (25% - 400%) cleanly!
 */

export const MIN_STAGE_ZOOM = 0.25;
export const MAX_STAGE_ZOOM = 4.0;

/**
 * Pure deterministic solver for active-only hover zoom routing (exported for Node unit tests!).
 * STRICT ANTI-HIJACKING RULE:
 * - An INACTIVE / UNSELECTED overlay or device NEVER hijacks your zoom just because the pointer passes over it!
 * - Only zooms an overlay if it is the currently selected `activeOverlayId` AND pointer is inside its bounds.
 * - Only zooms a 3D device if no overlay is selected AND it is the currently selected `activeDeviceUid`.
 * - Otherwise zooms the Stage Viewport Container cleanly (`25% - 400%`) with ZERO webpage zoom!
 */
export function resolveHoverZoomTarget({
  pointerX,
  pointerY,
  canvasRect,
  canvasWidth,
  canvasHeight,
  overlayBounds,
  pickDeviceFn,
  activeOverlayId = undefined,
  activeDeviceUid = undefined,
}) {
  if (!canvasRect || canvasRect.width <= 0 || canvasRect.height <= 0) {
    return { kind: 'stage', id: null };
  }
  const insideCanvas =
    pointerX >= canvasRect.left &&
    pointerX <= canvasRect.right &&
    pointerY >= canvasRect.top &&
    pointerY <= canvasRect.bottom;

  if (!insideCanvas) {
    return { kind: 'stage', id: null };
  }

  const dprX = canvasWidth / Math.max(1, canvasRect.width);
  const dprY = canvasHeight / Math.max(1, canvasRect.height);
  const cx = (pointerX - canvasRect.left) * dprX;
  const cy = (pointerY - canvasRect.top) * dprY;

  const hasActiveFilter = activeOverlayId !== undefined || activeDeviceUid !== undefined;

  // 1. Check active 2D overlay under pointer (never hijack from inactive overlays!)
  if (overlayBounds && overlayBounds.size > 0) {
    if (hasActiveFilter) {
      if (activeOverlayId && overlayBounds.has(activeOverlayId)) {
        const b = overlayBounds.get(activeOverlayId);
        if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
          return { kind: 'overlay', id: activeOverlayId };
        }
      }
    } else {
      for (const [ovId, b] of Array.from(overlayBounds.entries()).reverse()) {
        if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
          return { kind: 'overlay', id: ovId };
        }
      }
    }
  }

  // 2. Check active 3D device under pointer (only when no overlay is active!)
  if (typeof pickDeviceFn === 'function' && (!hasActiveFilter || !activeOverlayId)) {
    const ndcX = ((pointerX - canvasRect.left) / canvasRect.width) * 2 - 1;
    const ndcY = -(((pointerY - canvasRect.top) / canvasRect.height) * 2 - 1);
    const hitUid = pickDeviceFn(ndcX, ndcY);
    if (hitUid && (!hasActiveFilter || hitUid === activeDeviceUid)) {
      return { kind: 'device', id: hitUid };
    }
  }

  // 3. Default: Zoom Stage Viewport Container cleanly!
  return { kind: 'stage', id: null };
}

export function clampStageZoom(z) {
  return Number(Math.max(MIN_STAGE_ZOOM, Math.min(MAX_STAGE_ZOOM, z)).toFixed(3));
}

/**
 * Binds native `{ passive: false }` wheel + multi-touch pinch + Safari gesture listeners
 * directly to the stage container DOM node so the browser page NEVER zooms!
 */
export function bindStageZoomAndPan(stageEl, handlers) {
  if (!stageEl) return () => {};

  let activePinchDist = null;
  let lastPinchCenter = null;

  const onWheel = (e) => {
    // Always intercept wheel/trackpad pinch over the stage container!
    e.preventDefault();
    e.stopPropagation();

    const isPinch = e.ctrlKey || e.metaKey;
    const rawDelta = Math.max(-120, Math.min(120, e.deltaY));
    const scaleFactor = Math.exp(-rawDelta * (isPinch ? 0.0085 : 0.0028));

    handlers.onZoomGesture?.({
      clientX: e.clientX,
      clientY: e.clientY,
      scaleFactor,
      shiftKey: e.shiftKey,
      isPinch,
    });
  };

  const onTouchStart = (e) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      activePinchDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      lastPinchCenter = { x: (t0.clientX + t1.clientX) * 0.5, y: (t0.clientY + t1.clientY) * 0.5 };
    }
  };

  const onTouchMove = (e) => {
    if (e.touches.length === 2 && activePinchDist) {
      e.preventDefault();
      const t0 = e.touches[0];
      const t1 = e.touches[1];
      const curDist = Math.hypot(t1.clientX - t0.clientX, t1.clientY - t0.clientY);
      const center = { x: (t0.clientX + t1.clientX) * 0.5, y: (t0.clientY + t1.clientY) * 0.5 };
      if (activePinchDist > 8 && curDist > 8) {
        const ratio = curDist / activePinchDist;
        handlers.onZoomGesture?.({
          clientX: center.x,
          clientY: center.y,
          scaleFactor: Math.max(0.8, Math.min(1.25, ratio)),
          shiftKey: false,
          isPinch: true,
        });
      }
      if (lastPinchCenter) {
        handlers.onPanDelta?.(center.x - lastPinchCenter.x, center.y - lastPinchCenter.y);
      }
      activePinchDist = curDist;
      lastPinchCenter = center;
    }
  };

  const onTouchEnd = () => {
    activePinchDist = null;
    lastPinchCenter = null;
  };

  const onGesturePrevent = (e) => {
    e.preventDefault();
  };

  stageEl.addEventListener('wheel', onWheel, { passive: false });
  stageEl.addEventListener('touchstart', onTouchStart, { passive: false });
  stageEl.addEventListener('touchmove', onTouchMove, { passive: false });
  stageEl.addEventListener('touchend', onTouchEnd);
  stageEl.addEventListener('gesturestart', onGesturePrevent, { passive: false });
  stageEl.addEventListener('gesturechange', onGesturePrevent, { passive: false });

  return () => {
    stageEl.removeEventListener('wheel', onWheel);
    stageEl.removeEventListener('touchstart', onTouchStart);
    stageEl.removeEventListener('touchmove', onTouchMove);
    stageEl.removeEventListener('touchend', onTouchEnd);
    stageEl.removeEventListener('gesturestart', onGesturePrevent);
    stageEl.removeEventListener('gesturechange', onGesturePrevent);
  };
}
