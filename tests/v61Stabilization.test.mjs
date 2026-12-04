import test from 'node:test';
import assert from 'node:assert/strict';

import { computeContrastRatio, estimateSlideBackdropHex, isLightHex } from '../src/studio/contrastEngine.js';
import {
  buildTextFill,
  renderKineticTextOverlay,
  resolveMagicFillStops,
  resolveSafeSolidInk,
} from '../src/studio/kineticTextEngine.js';
import {
  buildCleanResetSlide,
  reorderOverlays,
  resolveStagePointerHit,
} from '../src/studio/stageInteractionEngine.js';
import { buildProjectDesignSystem } from '../src/data/designSystemsRegistry.js';
import { FULL_TEMPLATES } from '../src/data/templatesCatalog.js';

function makeMockCtx() {
  const filledTexts = [];
  const gradients = [];
  return {
    filledTexts,
    gradients,
    font: '',
    textBaseline: 'middle',
    textAlign: 'left',
    fillStyle: '#000',
    strokeStyle: '#000',
    globalAlpha: 1,
    globalCompositeOperation: 'source-over',
    filter: 'none',
    shadowColor: 'transparent',
    shadowBlur: 0,
    shadowOffsetY: 0,
    lineWidth: 1,
    save() {},
    restore() {},
    translate() {},
    rotate() {},
    scale() {},
    transform() {},
    beginPath() {},
    rect() {},
    clip() {},
    moveTo() {},
    arcTo() {},
    closePath() {},
    fill() {},
    stroke() {},
    fillRect() {},
    measureText(str) {
      return { width: String(str || '').length * 24 };
    },
    createLinearGradient(x0, y0, x1, y1) {
      const stops = [];
      const g = { x0, y0, x1, y1, stops, addColorStop(o, c) { stops.push([o, c]); } };
      gradients.push(g);
      return g;
    },
    fillText(text, x, y) {
      filledTexts.push({ text, x, y, alpha: this.globalAlpha, fillStyle: this.fillStyle });
    },
    strokeText() {},
  };
}

test('v6.1 Contrast & Backdrop Resolution: surfaceId overrides stale dark bg.color so white text never lands on white', () => {
  const slideWithStaleColor = {
    background: { type: 'surface', surfaceId: 'pure-white', color: '#000000' },
  };
  const bgHex = estimateSlideBackdropHex(slideWithStaleColor);
  assert.equal(bgHex, '#FFFFFF');
  assert.equal(isLightHex(bgHex), true);

  const safeInk = resolveSafeSolidInk({ color: '#FFFFFF', autoContrast: true, bgOpacity: 0 }, bgHex);
  assert.ok(computeContrastRatio(safeInk, bgHex) >= 4.5, `Expected readable ink on white, got ${safeInk}`);
});

test('v6.1 Magic Text Fill: adapts pale metallic fills for light canvases & maps glyph-compensated gradients', () => {
  const lightChrome = resolveMagicFillStops('liquid-chrome', '#FFFFFF');
  assert.ok(Array.isArray(lightChrome) && lightChrome.length >= 3);
  assert.ok(computeContrastRatio(lightChrome[0], '#FFFFFF') >= 10, 'Chrome on white must use crisp dark metallic anchor');

  const darkChrome = resolveMagicFillStops('liquid-chrome', '#000000');
  assert.equal(darkChrome[0], '#ffffff');

  const ctx = makeMockCtx();
  const grad = buildTextFill(ctx, { fillPreset: 'siri', colorOpacity: 100 }, 400, 100, {
    slideBgHex: '#FFFFFF',
    offsetX: 120,
    offsetY: 0,
  });
  assert.equal(grad.x0, -320);
  assert.equal(grad.x1, 80);
  assert.equal(grad.stops.length, 4);
});

test('v6.1 Paused Frame-0 Visibility Guard: newly added kinetic text at startTime is immediately visible when paused', () => {
  const ctxPaused = makeMockCtx();
  const ov = {
    id: 'txt-1',
    type: 'text',
    text: 'Ship Fast',
    kineticPreset: 'mask-slice-up',
    kineticGranularity: 'word',
    startTime: 0,
    duration: 4,
    fontSize: 96,
    color: '#FFFFFF',
    autoContrast: true,
    opacity: 1,
    scale: 1,
  };

  // Paused at localT = 0 -> MUST draw visible glyphs with dark ink on white backdrop!
  const bounds = renderKineticTextOverlay({
    ctx: ctxPaused,
    ov,
    time: 0,
    w: 1200,
    h: 800,
    scaleUnit: 0.8,
    cx: 600,
    cy: 200,
    isTimeline: true,
    isExport: false,
    isPlaying: false,
    selectedOverlayId: 'txt-1',
    slideBgHex: '#FFFFFF',
  });
  assert.ok(bounds && bounds.w > 40);
  assert.ok(ctxPaused.filledTexts.length >= 2, 'Paused text at t=0 must draw all words visibly');
  assert.ok(ctxPaused.filledTexts.every((g) => g.alpha >= 0.9), 'Paused frame-0 text must be opaque');
  assert.ok(
    ctxPaused.filledTexts.every((g) => computeContrastRatio(String(g.fillStyle), '#FFFFFF') >= 4.5),
    'Auto-contrast must prevent white ink on white canvas'
  );

  // Actively playing at localT = 0 -> entrance animation starts cleanly from hidden entry!
  const ctxPlaying = makeMockCtx();
  renderKineticTextOverlay({
    ctx: ctxPlaying,
    ov,
    time: 0,
    w: 1200,
    h: 800,
    scaleUnit: 0.8,
    cx: 600,
    cy: 200,
    isTimeline: true,
    isExport: false,
    isPlaying: true,
    selectedOverlayId: null,
    slideBgHex: '#FFFFFF',
  });
  assert.equal(ctxPlaying.filledTexts.length, 0, 'During active playback at t=0, mask-slice-up starts smoothly from alpha 0');
});

test('v6.1 Layer Ordering & 2-Zone Stage Pointer Router (Inside Move vs Outside 3D Orbit)', () => {
  const overlays = [
    { id: 'b1', behind: true },
    { id: 'f1', behind: false },
    { id: 'f2', behind: false },
    { id: 'f3', behind: false },
  ];

  // Bring f1 forward -> swaps with f2
  const fwd = reorderOverlays(overlays, 'f1', 'forward');
  assert.deepEqual(fwd.map((o) => o.id), ['b1', 'f2', 'f1', 'f3']);

  // Bring f1 to front -> moves to end
  const front = reorderOverlays(overlays, 'f1', 'front');
  assert.deepEqual(front.map((o) => o.id), ['b1', 'f2', 'f3', 'f1']);

  // Send f3 behind 3D
  const behind = reorderOverlays(overlays, 'f3', 'to-behind-3d');
  assert.equal(behind.find((o) => o.id === 'f3').behind, true);

  // 2-Zone Pointer Router
  const bounds = new Map([
    ['b1', { x: 100, y: 100, w: 400, h: 120 }],
    ['f1', { x: 250, y: 120, w: 120, h: 60 }],
  ]);
  const devBox = { x: 200, y: 150, w: 200, h: 300 };

  // Inside front overlay -> overlay
  assert.deepEqual(
    resolveStagePointerHit({
      cx: 280, cy: 140, cssX: 280, cssY: 140, ndcX: 0, ndcY: 0,
      overlays: [{ id: 'b1', behind: true }, { id: 'f1', behind: false }],
      overlayBounds: bounds,
      activeDeviceUid: 'dev-1',
      activeDeviceBox: devBox,
      pickDeviceFn: () => 'dev-1',
    }),
    { kind: 'overlay', id: 'f1' }
  );

  // Inside 3D device container (even where behind-3D text overlaps) -> device
  assert.deepEqual(
    resolveStagePointerHit({
      cx: 220, cy: 180, cssX: 220, cssY: 180, ndcX: 0, ndcY: 0,
      overlays: [{ id: 'b1', behind: true }],
      overlayBounds: bounds,
      activeDeviceUid: 'dev-1',
      activeDeviceBox: devBox,
      pickDeviceFn: () => null,
    }),
    { kind: 'device', id: 'dev-1' }
  );

  // Outside object container on empty stage -> 3D orbit!
  assert.deepEqual(
    resolveStagePointerHit({
      cx: 40, cy: 40, cssX: 40, cssY: 40, ndcX: -0.9, ndcY: 0.9,
      overlays: [{ id: 'b1', behind: true }, { id: 'f1', behind: false }],
      overlayBounds: bounds,
      activeDeviceUid: 'dev-1',
      activeDeviceBox: devBox,
      pickDeviceFn: () => null,
    }),
    { kind: 'orbit', id: null }
  );
});

test('v6.1 Hit test: out-of-range selected overlay never outranks visible content (W1 bug (c))', () => {
  // S3 shape: a quadrant-sized beige background (selected at t=1.6, retained
  // bounds) vs the visible globe at t=1.0. The retained bounds must never
  // steal a click from visible content; they only keep the selection
  // reachable on empty space.
  const overlays = [
    { id: 'bg-beige', behind: true, startTime: 1.4, duration: 0.6 },
    { id: 'globe', behind: false, startTime: 0, duration: 1.5 },
    { id: 'dot', behind: false, startTime: 0.7, duration: 0.8 },
  ];
  const bounds = new Map([
    ['bg-beige', { x: 0, y: 240, w: 420, h: 240 }],
    ['globe', { x: 70, y: 210, w: 410, h: 410 }],
    ['dot', { x: 200, y: 300, w: 12, h: 8 }],
  ]);
  const base = {
    cx: 300, cy: 350, cssX: 300, cssY: 350, ndcX: 0, ndcY: 0,
    overlays,
    overlayBounds: bounds,
    pickDeviceFn: () => null,
  };
  // t=1.0: beige bg is out of range but SELECTED with retained quadrant
  // bounds; the globe is visible at the same point -> globe wins.
  assert.deepEqual(
    resolveStagePointerHit({ ...base, activeOverlayId: 'bg-beige', time: 1.0, isTimeline: true }),
    { kind: 'overlay', id: 'globe' }
  );
  // t=1.0, empty BL point (no visible overlay there): the retained selected
  // bg is still reachable on empty space (step 5 fallback).
  assert.deepEqual(
    resolveStagePointerHit({ ...base, cx: 40, cy: 450, cssX: 40, cssY: 450, activeOverlayId: 'bg-beige', time: 1.0, isTimeline: true }),
    { kind: 'overlay', id: 'bg-beige' }
  );
  // t=1.6: beige bg IS in range; clicking empty BL space selects it (step 4).
  assert.deepEqual(
    resolveStagePointerHit({ ...base, cx: 40, cy: 450, cssX: 40, cssY: 450, activeOverlayId: null, time: 1.6, isTimeline: true }),
    { kind: 'overlay', id: 'bg-beige' }
  );
  // In-range active overlay keeps first priority over content beneath it.
  assert.deepEqual(
    resolveStagePointerHit({ ...base, activeOverlayId: 'globe', time: 1.0, isTimeline: true }),
    { kind: 'overlay', id: 'globe' }
  );
  // Mockup mode ignores time ranges entirely (old behaviour).
  assert.deepEqual(
    resolveStagePointerHit({ ...base, activeOverlayId: 'bg-beige', time: 1.0, isTimeline: false }),
    { kind: 'overlay', id: 'bg-beige' }
  );
});

test('v6.1 Atomic Start Over Reset guarantees fresh selectable device UID, zero shadows & flat canvas', () => {
  const ds = buildProjectDesignSystem('minimal-flat');
  const { slide, selectedDeviceUid } = buildCleanResetSlide({ id: 'slide-1', title: 'Shot 1' }, ds);
  assert.ok(selectedDeviceUid);
  assert.equal(slide.devices[0].uid, selectedDeviceUid);
  assert.equal(slide.devices[0].shadowPreset, 'none');
  assert.equal(slide.devices[0].shadowWeight, 0);
  assert.equal(slide.background.type, 'color');
  assert.equal(slide.background.color, '#FFFFFF');
});

test('v6.1 Phase 5 Editable Motion Templates ship 6 zero-shadow flat templates with editable kinetic overlays', () => {
  const v61Templates = FULL_TEMPLATES.filter((t) => t.id.startsWith('full-v61-'));
  assert.equal(v61Templates.length, 6);
  for (const tpl of v61Templates) {
    assert.ok(['color', 'surface'].includes(tpl.background.type), `${tpl.id} must use flat surface`);
    assert.ok(tpl.devices.every((d) => d.shadowPreset === 'none' && d.shadowWeight === 0), `${tpl.id} must have zero shadows`);
    const texts = tpl.overlays.filter((o) => o.type === 'text');
    assert.ok(texts.length >= 1, `${tpl.id} must include editable text overlays`);
    assert.ok(texts.every((o) => o.shadow === false && o.kineticPreset && o.kineticPreset !== 'none'), `${tpl.id} must use flat kinetic typography`);
  }
});
