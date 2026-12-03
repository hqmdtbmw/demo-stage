/**
 * DemoPage v6.1 Deterministic Stage Interaction, Layering & 2-Zone Pointer Router
 * Pure functions shared by StudioView and unit tests:
 *  - Inside object/node bounds -> direct X/Y move (never snaps on click)
 *  - Outside object container / empty stage -> smooth 3D orbit (zero modifier keys)
 *  - Full z-order layer management (Front, Forward, Backward, Back, Behind 3D / Front of 3D)
 */

import { createSlidePreset } from './projectStore';

/**
 * Reorders an overlay array cleanly while respecting Front-of-3D vs Behind-3D planes.
 * Array order is painter's order: index 0 = backmost, last index = frontmost.
 */
export function reorderOverlays(overlays = [], overlayId, action) {
  const list = Array.isArray(overlays) ? [...overlays] : [];
  const idx = list.findIndex((o) => o.id === overlayId);
  if (idx < 0) return list;

  const target = list[idx];

  if (action === 'toggle-3d-depth') {
    return list.map((o) => (o.id === overlayId ? { ...o, behind: !o.behind } : o));
  }
  if (action === 'to-behind-3d') {
    return list.map((o) => (o.id === overlayId ? { ...o, behind: true } : o));
  }
  if (action === 'to-front-of-3d') {
    const rest = list.filter((o) => o.id !== overlayId);
    return [...rest, { ...target, behind: false }];
  }

  // Same-plane z-ordering so Bring Forward / Send Backward always produces a visible step!
  const planeIndices = list
    .map((o, i) => ({ o, i }))
    .filter(({ o }) => Boolean(o.behind) === Boolean(target.behind))
    .map(({ i }) => i);

  const posInPlane = planeIndices.indexOf(idx);
  if (posInPlane < 0) return list;

  if (action === 'front') {
    if (posInPlane === planeIndices.length - 1) return list;
    const [removed] = list.splice(idx, 1);
    const lastSamePlaneIdx = list.reduce(
      (acc, o, i) => (Boolean(o.behind) === Boolean(removed.behind) ? i : acc),
      -1
    );
    list.splice(lastSamePlaneIdx + 1, 0, removed);
    return list;
  }

  if (action === 'back') {
    if (posInPlane === 0) return list;
    const [removed] = list.splice(idx, 1);
    const firstSamePlaneIdx = list.findIndex((o) => Boolean(o.behind) === Boolean(removed.behind));
    list.splice(firstSamePlaneIdx < 0 ? 0 : firstSamePlaneIdx, 0, removed);
    return list;
  }

  if (action === 'forward') {
    if (posInPlane >= planeIndices.length - 1) return list;
    const swapIdx = planeIndices[posInPlane + 1];
    [list[idx], list[swapIdx]] = [list[swapIdx], list[idx]];
    return list;
  }

  if (action === 'backward') {
    if (posInPlane <= 0) return list;
    const swapIdx = planeIndices[posInPlane - 1];
    [list[idx], list[swapIdx]] = [list[swapIdx], list[idx]];
    return list;
  }

  return list;
}

function pointInBox(x, y, b, pad = 0) {
  if (!b || b.w < 4 || b.h < 4) return false;
  return x >= b.x - pad && x <= b.x + b.w + pad && y >= b.y - pad && y <= b.y + b.h + pad;
}

// Layout/container overlays (bento grids) are background furniture, not
// content: their rect covers most of the stage, so a click that lands on the
// 3D device underneath them must reach the device, not the container. The
// container stays selectable by clicking its empty area, via the Layers
// panel, or via its transform handles once active. Add a type here only if
// its rect is mostly empty space — content types (text, image, shape,
// callout, chart, ...) keep winning over the device, as they should.
export const LAYOUT_CONTAINER_TYPES = new Set(['bento']);

/**
 * Deterministic 2-Zone Stage Hit Resolver:
 *  1. Active selected overlay box (so you can grab anywhere inside the active node)
 *     — except a layout container when the pointer is on the 3D device beneath it
 *  2. Front overlays (!behind), topmost z-index first
 *     — layout containers yield to the device beneath them (see above)
 *  3. 3D Device (direct raycast hit OR inside active 3D device's selection container)
 *  4. Behind-3D overlays (behind), topmost z-index first
 *  5. Outside container / empty canvas -> 'orbit' (smooth 3D rotation!)
 */
export function resolveStagePointerHit({
  cx,
  cy,
  cssX,
  cssY,
  ndcX,
  ndcY,
  overlays = [],
  overlayBounds = new Map(),
  activeOverlayId = null,
  activeDeviceUid = null,
  activeDeviceBox = null,
  pickDeviceFn = null,
}) {
  const byId = new Map((overlays || []).map((o) => [o.id, o]));

  // The device raycast is pixel-exact, overlay rects are coarse: a bento
  // rect covers the phone even where the bento has no visible content. So
  // when a front layout container exists, resolve the raycast up front and
  // let it decide whether the container yields. The lazy wrapper keeps the
  // common path (no containers on the slide) exactly as before — no extra
  // raycast per pointer event.
  let rayHitUid = null;
  let rayHitDone = false;
  const rayHit = () => {
    if (!rayHitDone) {
      rayHitDone = true;
      rayHitUid = typeof pickDeviceFn === 'function' ? pickDeviceFn(ndcX, ndcY) : null;
    }
    return rayHitUid;
  };
  const hasFrontContainer = (overlays || []).some(
    (o) => o && !o.hidden && !o.behind && !o.locked && LAYOUT_CONTAINER_TYPES.has(o.type)
  );
  if (hasFrontContainer) rayHit();

  // 1. Active selected overlay has first priority when pointer is inside its box —
  //    except a layout container when the pointer is on the 3D device beneath
  //    it (otherwise selecting the bento once re-blocks the phone forever).
  if (activeOverlayId) {
    const activeOv = byId.get(activeOverlayId);
    const activeB = overlayBounds?.get?.(activeOverlayId);
    const activeIsContainer = activeOv && LAYOUT_CONTAINER_TYPES.has(activeOv.type);
    if (
      activeOv &&
      !activeOv.hidden &&
      !activeOv.locked &&
      pointInBox(cx, cy, activeB, 4) &&
      !(activeIsContainer && rayHit())
    ) {
      return { kind: 'overlay', id: activeOverlayId };
    }
  }

  // 2. Front overlays (topmost painter order = reverse array order).
  //    Layout containers yield to the device beneath them.
  for (let i = overlays.length - 1; i >= 0; i--) {
    const ov = overlays[i];
    if (!ov || ov.hidden || ov.behind || ov.locked) continue;
    const b = overlayBounds?.get?.(ov.id);
    if (pointInBox(cx, cy, b, 2)) {
      if (LAYOUT_CONTAINER_TYPES.has(ov.type) && rayHit()) continue;
      return { kind: 'overlay', id: ov.id };
    }
  }

  // 3. 3D Device: exact raycast OR inside the active 3D device's projected container box
  if (rayHit()) {
    return { kind: 'device', id: rayHitUid };
  }
  if (activeDeviceUid && activeDeviceBox && pointInBox(cssX, cssY, activeDeviceBox, 2)) {
    return { kind: 'device', id: activeDeviceUid };
  }

  // 4. Behind-3D overlays (protruding outside the 3D device silhouette)
  for (let i = overlays.length - 1; i >= 0; i--) {
    const ov = overlays[i];
    if (!ov || ov.hidden || !ov.behind || ov.locked) continue;
    const b = overlayBounds?.get?.(ov.id);
    if (pointInBox(cx, cy, b, 2)) {
      return { kind: 'overlay', id: ov.id };
    }
  }

  // 5. Outside any object container -> 3D Orbital Rotation!
  return { kind: 'orbit', id: null };
}

/**
 * Atomic clean slide reset builder for "Start over":
 * Guarantees a fresh, valid device UID, zero shadows, flat canvas, and zero stale references.
 */
export function buildCleanResetSlide(curSlide, activeDesignSystem = null) {
  const fresh = createSlidePreset('mockup');
  const resetBg = activeDesignSystem?.background || { type: 'color', color: '#FFFFFF', fade: false, surfaceId: 'pure-white' };
  const slide = {
    ...fresh,
    id: curSlide?.id || fresh.id,
    title: curSlide?.title || fresh.title,
    background: { ...fresh.background, ...resetBg },
  };
  return {
    slide,
    selectedDeviceUid: slide.devices[0]?.uid || null,
  };
}
