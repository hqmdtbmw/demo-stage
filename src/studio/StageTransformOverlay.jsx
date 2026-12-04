import React, { useState } from 'react';
import { Icon } from '../design-system/components/Icons';

const CORNER_HANDLES = [
  { id: 'nw', x: 0, y: 0, cursor: 'nwse-resize' },
  { id: 'ne', x: 1, y: 0, cursor: 'nesw-resize' },
  { id: 'se', x: 1, y: 1, cursor: 'nwse-resize' },
  { id: 'sw', x: 0, y: 1, cursor: 'nesw-resize' },
];

const TEXT_SIDE_HANDLES = [
  { id: 'e', x: 1, y: 0.5, cursor: 'ew-resize' },
  { id: 'w', x: 0, y: 0.5, cursor: 'ew-resize' },
];

const ALL_HANDLES = [
  { id: 'nw', x: 0, y: 0, cursor: 'nwse-resize' },
  { id: 'n', x: 0.5, y: 0, cursor: 'ns-resize' },
  { id: 'ne', x: 1, y: 0, cursor: 'nesw-resize' },
  { id: 'e', x: 1, y: 0.5, cursor: 'ew-resize' },
  { id: 'se', x: 1, y: 1, cursor: 'nwse-resize' },
  { id: 's', x: 0.5, y: 1, cursor: 'ns-resize' },
  { id: 'sw', x: 0, y: 1, cursor: 'nesw-resize' },
  { id: 'w', x: 0, y: 0.5, cursor: 'ew-resize' },
];

/**
 * Pure aspect-preserving corner scale ratio helper (exported for unit tests).
 * Projects pointer delta onto the corner's true outward diagonal so dragging
 * vertically, horizontally, or diagonally scales smoothly with ZERO distortion.
 */
export function computeProportionalCornerRatio(origW, origH, dx, dy, signX, signY) {
  const safeW = Math.max(24, origW);
  const safeH = Math.max(24, origH);
  const rx = (dx * signX) / safeW;
  const ry = (dy * signY) / safeH;
  // Average radial outward expansion from center (factor 2 because box is center-anchored)
  const radial = (rx + ry);
  return Math.max(0.22, Math.min(4.0, 1 + radial));
}

/**
 * DemoPage v6.1 Monochrome Direct-Manipulation Transform Overlay
 * - 100% aspect-locked proportional corner scaling (zero distortion on images/SVGs/text/3D devices)
 * - Clean Figma/Canva wrap-width side bars on Text overlays
 * - Monochrome high-contrast selection frame that pops cleanly on BOTH white & black canvases
 */
export default function StageTransformOverlay({
  box, // { x, y, w, h } in CSS pixels relative to stage-canvas-frame
  targetKind, // 'overlay' | 'device'
  targetItem,
  canvasCssW,
  canvasCssH,
  stageZoom = 1,
  multiSelectedIds = [],
  onUpdateOverlay,
  onUpdateDevicePoseLive,
  onDuplicateOverlay,
  onDeleteOverlay,
  onSaveMotionAsset,
  onAttachDrawnPath,
  onAlignMulti,
  hasDrawnPaths = false,
}) {
  const [liveBadge, setLiveBadge] = useState(null);

  if (!box || !targetItem || box.w < 8 || box.h < 8) return null;

  const isFreeBox =
    targetKind === 'overlay' &&
    ['bento', 'chart', 'highlight', 'redact'].includes(targetItem.type);
  const visibleHandles =
    targetKind === 'overlay' && targetItem.type === 'text'
      ? [...CORNER_HANDLES, ...TEXT_SIDE_HANDLES]
      : isFreeBox
        ? ALL_HANDLES
        : CORNER_HANDLES;

  const startHandleDrag = (handleId, e) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const origW = Math.max(24, box.w);
    const origH = Math.max(24, box.h);
    const isCorner = handleId.length === 2;
    const isHoriz = handleId === 'e' || handleId === 'w';
    const signX = handleId.includes('w') ? -1 : 1;
    const signY = handleId.includes('n') ? -1 : 1;

    const origFontSize = targetItem.fontSize || 96;
    const origImgWidth = targetItem.width || 240;
    const origScale = targetKind === 'device' ? (targetItem.scale?.x ?? 1) : (targetItem.scale ?? 1);
    const origBoxW = targetItem.boxW || targetItem.width || Math.round((origW / Math.max(1, Math.min(canvasCssW, canvasCssH))) * 1000);
    const origBoxH = targetItem.boxH || Math.round((origH / Math.max(1, Math.min(canvasCssW, canvasCssH))) * 1000);
    const origMaxW = targetItem.maxWidth || Math.round((origW / Math.max(1, Math.min(canvasCssW, canvasCssH))) * 1000);

    const onMove = (ev) => {
      const dx = (ev.clientX - startX) / Math.max(0.2, stageZoom);
      const dy = (ev.clientY - startY) / Math.max(0.2, stageZoom);
      const cornerRatio = computeProportionalCornerRatio(origW, origH, dx, dy, signX, signY);

      if (targetKind === 'device') {
        const nextScale = Number(Math.max(0.25, Math.min(3.0, origScale * cornerRatio)).toFixed(2));
        setLiveBadge(`${Math.round(nextScale * 100)}%`);
        onUpdateDevicePoseLive?.(targetItem.uid, (pose) => ({
          ...pose,
          sx: nextScale,
          sy: nextScale,
          sz: nextScale,
        }));
        return;
      }

      // 2D Overlay direct resizing (100% Aspect-Preserving on corners!)
      if (targetItem.type === 'text') {
        if (isHoriz) {
          const unitScale = 1000 / Math.max(1, Math.min(canvasCssW, canvasCssH));
          const nextMaxW = Math.round(Math.max(120, Math.min(1600, origMaxW + dx * signX * 2 * unitScale)));
          setLiveBadge(`W ${nextMaxW}`);
          onUpdateOverlay?.(targetItem.id, { maxWidth: nextMaxW });
        } else {
          const nextSize = Math.round(Math.max(16, Math.min(280, origFontSize * cornerRatio)));
          setLiveBadge(`${nextSize}px`);
          onUpdateOverlay?.(targetItem.id, { fontSize: nextSize });
        }
        return;
      }

      if (targetItem.type === 'image') {
        const nextW = Math.round(Math.max(40, Math.min(1200, origImgWidth * cornerRatio)));
        setLiveBadge(`${nextW}px`);
        onUpdateOverlay?.(targetItem.id, { width: nextW });
        return;
      }

      if (targetItem.boxW !== undefined || targetItem.type === 'shape' || targetItem.type === 'svg' || targetItem.type === 'bento' || targetItem.type === 'chart' || targetItem.type === 'highlight' || targetItem.type === 'redact') {
        const unitScale = 1000 / Math.max(1, Math.min(canvasCssW, canvasCssH));
        if (isCorner) {
          // Strict aspect-ratio lock on corners (zero squashing!)
          const nw = Math.round(Math.max(48, Math.min(1400, origBoxW * cornerRatio)));
          const nh = Math.round(Math.max(40, Math.min(1100, origBoxH * cornerRatio)));
          setLiveBadge(`${nw}×${nh}`);
          onUpdateOverlay?.(targetItem.id, { boxW: nw, boxH: nh });
        } else if (isHoriz) {
          const nw = Math.round(Math.max(48, Math.min(1400, origBoxW + dx * signX * 2 * unitScale)));
          setLiveBadge(`W ${nw}`);
          onUpdateOverlay?.(targetItem.id, { boxW: nw });
        } else {
          const nh = Math.round(Math.max(40, Math.min(1100, origBoxH + dy * signY * 2 * unitScale)));
          setLiveBadge(`H ${nh}`);
          onUpdateOverlay?.(targetItem.id, { boxH: nh });
        }
        return;
      }

      // Uniform proportional scale for rigs/callouts/keystroke/drawn/cursor
      const nextScale = Number(Math.max(0.25, Math.min(3.2, origScale * cornerRatio)).toFixed(2));
      setLiveBadge(`${Math.round(nextScale * 100)}%`);
      onUpdateOverlay?.(targetItem.id, { scale: nextScale });
    };

    const onUp = () => {
      setLiveBadge(null);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startRotateDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const rect = e.currentTarget.parentElement.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const onMove = (ev) => {
      const angleRad = Math.atan2(ev.clientY - centerY, ev.clientX - centerX) + Math.PI / 2;
      let deg = Math.round((angleRad * 180) / Math.PI);
      // W3 item 6: the knob MUST snap to 15° as its tooltip promises. The
      // old ±3° magnet window meant most drags never snapped at all (drag
      // to 25° and the badge stayed 25°), so the knob and its label
      // disagreed. Now it always lands on a 15° multiple; hold Alt for
      // free rotation.
      if (!ev.altKey) {
        deg = Math.round(deg / 15) * 15;
      }
      setLiveBadge(`${deg}°`);
      if (targetKind === 'device') {
        onUpdateDevicePoseLive?.(targetItem.uid, (pose) => ({ ...pose, rz: -deg }));
      } else {
        onUpdateOverlay?.(targetItem.id, { rotation: deg });
      }
    };
    const onUp = () => {
      setLiveBadge(null);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const topToolbarY = box.y > 46 ? -38 : box.h + 10;

  // The knob parks 56px above the box — but when the box sits near the top
  // of the stage the knob lands above the stage frame, under the app header.
  // The header is transparent there, so the knob still SHOWS — but the
  // header wins the hit test, and rotate drags silently do nothing (Worker A
  // probe: Phone Spin Up knob at viewport y≈11, elementFromPoint at its
  // centre returned the header div; dispatching the pointerdown straight
  // onto the knob rotated the device fine). Park the knob just inside the
  // box instead when there is no room for the stem above it.
  const knobInside = box.y < 64;
  const knobTop = knobInside ? 10 : -56;

  return (
    <div
      style={{
        position: 'absolute',
        left: box.x,
        top: box.y,
        width: box.w,
        height: box.h,
        pointerEvents: 'none',
        border: '1.5px solid #09090B',
        boxShadow: '0 0 0 1px rgba(255,255,255,0.85), inset 0 0 0 1px rgba(255,255,255,0.55)',
        borderRadius: 4,
        boxSizing: 'border-box',
        zIndex: 18,
      }}
    >
      {/* Top Rotation Knob — parked ABOVE the floating action bar: the bar
          sits at top -38..-8 (centred, same axis), so a knob at -31 was
          covered by it and rotate drags silently did nothing (W3 probe:
          elementFromPoint at the knob centre returned the "Behind 3D"
          button; shape rotate was a no-op). Knob now at -56..-42 with a
          4px gap above the bar; the stem runs behind the bar to the knob.
          EXCEPT when the box sits near the top of the stage (knobInside):
          the knob would land above the stage frame, under the app header —
          the header is transparent there so the knob still SHOWS, but it
          wins the hit test and rotate drags silently do nothing (Worker A
          probe: Phone Spin Up knob at viewport y≈11, elementFromPoint
          returned the header div). Then the knob parks just INSIDE the box
          (top: 10) and the stem is hidden. */}
      {!knobInside && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: -56,
            width: 1.5,
            height: 49,
            background: '#09090B',
            boxShadow: '0 0 0 1px rgba(255,255,255,0.85)',
            transform: 'translateX(-50%)',
          }}
        />
      )}
      <button
        type="button"
        title="Drag to Rotate (Snaps 15°)"
        aria-label="Rotate selected element"
        onPointerDown={startRotateDrag}
        style={{
          position: 'absolute',
          left: '50%',
          top: knobTop,
          width: 14,
          height: 14,
          borderRadius: '50%',
          background: '#FFFFFF',
          border: '2px solid #09090B',
          boxShadow: '0 1px 4px rgba(0,0,0,0.3)',
          transform: 'translateX(-50%)',
          pointerEvents: 'auto',
          cursor: 'grab',
          padding: 0,
        }}
      />

      {/* Aspect-Locked Resize Handles */}
      {visibleHandles.map((h) => {
        const isSideBar = (h.id === 'e' || h.id === 'w') && targetItem.type === 'text';
        return (
          <button
            key={h.id}
            type="button"
            aria-label={`Resize handle ${h.id}`}
            title={isSideBar ? 'Drag to wrap text width' : 'Drag to scale proportionally'}
            onPointerDown={(e) => startHandleDrag(h.id, e)}
            style={{
              position: 'absolute',
              left: `${h.x * 100}%`,
              top: `${h.y * 100}%`,
              width: isSideBar ? 6 : 11,
              height: isSideBar ? 22 : 11,
              borderRadius: isSideBar ? 99 : 4,
              background: '#FFFFFF',
              border: '2px solid #09090B',
              boxShadow: '0 1px 4px rgba(0,0,0,0.28)',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'auto',
              cursor: h.cursor,
              padding: 0,
            }}
          />
        );
      })}

      {/* Live Dimension / Angle Pill */}
      {liveBadge && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -26,
            transform: 'translateX(-50%)',
            background: '#09090B',
            color: '#FFFFFF',
            fontSize: 10.5,
            fontWeight: 700,
            padding: '2px 7px',
            borderRadius: 4,
            whiteSpace: 'nowrap',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {liveBadge}
        </div>
      )}

      {/* Canva-Style Inline Floating Action Bar */}
      {targetKind === 'overlay' && !liveBadge && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: topToolbarY,
            transform: 'translateX(-50%)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: 3,
            padding: '4px 6px',
            borderRadius: 9,
            background: 'var(--modal)',
            border: '1px solid var(--glass-border)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.18)',
            pointerEvents: 'auto',
            whiteSpace: 'nowrap',
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          {targetItem.type === 'drawn' && (
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 22, fontSize: 10, padding: '0 7px' }}
              onClick={() => onUpdateOverlay?.(targetItem.id, { snapClean: !targetItem.snapClean })}
            >
              {targetItem.snapClean ? 'Keep Sketch' : 'Snap Clean'}
            </button>
          )}
          {(targetItem.type === 'svg' || targetItem.type === 'shape' || targetItem.type === 'drawn') && (
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 22, fontSize: 10, padding: '0 7px' }}
              title="Save this custom animation into your reusable library"
              onClick={() => onSaveMotionAsset?.(targetItem)}
            >
              Save Anim
            </button>
          )}
          {hasDrawnPaths && targetItem.type !== 'drawn' && (
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 22, fontSize: 10, padding: '0 7px' }}
              title="Fly this layer along your latest drawn path!"
              onClick={() => onAttachDrawnPath?.(targetItem.id)}
            >
              Follow Path
            </button>
          )}
          <button
            type="button"
            className="shots-pill-btn"
            style={{ height: 22, fontSize: 10, padding: '0 7px' }}
            title="Toggle Shadow (Off by default)"
            onClick={() => onUpdateOverlay?.(targetItem.id, { shadow: !targetItem.shadow })}
          >
            {targetItem.shadow ? 'Shadow On' : 'Flat'}
          </button>
          <button
            type="button"
            className="shots-pill-btn"
            style={{ height: 22, fontSize: 10, padding: '0 7px' }}
            onClick={() => onUpdateOverlay?.(targetItem.id, { behind: !targetItem.behind })}
          >
            {targetItem.behind ? 'Front' : 'Behind 3D'}
          </button>
          <button
            type="button"
            className="shots-pill-btn icon-only"
            style={{ height: 22, width: 22 }}
            title="Duplicate"
            onClick={() => onDuplicateOverlay?.(targetItem.id)}
          >
            <Icon name="copy" size={11} />
          </button>
          <button
            type="button"
            className="shots-pill-btn icon-only"
            style={{ height: 22, width: 22, color: '#ff5f57' }}
            title="Delete"
            onClick={() => onDeleteOverlay?.(targetItem.id)}
          >
            <Icon name="trash" size={11} />
          </button>
        </div>
      )}

      {/* Multi-Select Alignment Bar when 2+ items Shift-selected */}
      {multiSelectedIds.length >= 2 && (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: -34,
            transform: 'translateX(-50%)',
            display: 'inline-flex',
            gap: 3,
            padding: '4px 6px',
            borderRadius: 9,
            background: 'var(--modal)',
            border: '1px solid var(--glass-border)',
            boxShadow: '0 6px 20px rgba(0,0,0,0.18)',
            pointerEvents: 'auto',
          }}
          onPointerDown={(e) => e.stopPropagation()}
        >
          {[
            { id: 'left', label: 'L' },
            { id: 'centerX', label: 'CX' },
            { id: 'right', label: 'R' },
            { id: 'top', label: 'T' },
            { id: 'centerY', label: 'CY' },
            { id: 'bottom', label: 'B' },
          ].map((al) => (
            <button
              key={al.id}
              type="button"
              className="shots-pill-btn"
              style={{ height: 20, fontSize: 9.5, padding: '0 6px' }}
              onClick={() => onAlignMulti?.(al.id)}
            >
              {al.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
