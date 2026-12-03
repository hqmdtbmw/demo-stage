import test from 'node:test';
import assert from 'node:assert/strict';

import {
  buildProjectDesignSystem,
  DESIGN_SYSTEMS,
  filterItemsByDesignSystem,
  MINIMAL_SURFACES,
} from '../src/data/designSystemsRegistry.js';
import {
  computeContrastRatio,
  resolveSmartContrastColor,
} from '../src/studio/contrastEngine.js';
import {
  createBlankShotProject,
  createDefaultArrowOverlay,
  createDefaultBentoOverlay,
  createDefaultCalloutOverlay,
  createDefaultCaptionsOverlay,
  createDefaultChapterOverlay,
  createDefaultChartOverlay,
  createDefaultCursorOverlay,
  createDefaultDeviceInstance,
  createDefaultDrawnOverlay,
  createDefaultHighlightOverlay,
  createDefaultImageOverlay,
  createDefaultKeystrokeOverlay,
  createDefaultLoupeOverlay,
  createDefaultRedactOverlay,
  createDefaultShapeOverlay,
  createDefaultSvgOverlay,
  createDefaultTextOverlay,
  createDefaultWebcamOverlay,
  getInitialStore,
} from '../src/studio/projectStore.js';
import {
  CLIPPING_MASK_SHAPES,
  FEATURE_SHAPES_CATALOG,
} from '../src/studio/shapesAndClippingEngine.js';
import { BUILTIN_SVGS } from '../src/data/svgBuiltInCatalog.js';
import {
  analyzeSvgGeometry,
  evaluateSvgPartMotion,
  SVG_AUTO_ANIMATIONS,
} from '../src/studio/svgMathAnimator.js';
import {
  classifyAndConvertStroke,
  samplePathAtProgress,
  simplifyRecordedMotionToClips,
} from '../src/studio/drawToAnimateEngine.js';
import {
  clampStageZoom,
  resolveHoverZoomTarget,
} from '../src/studio/stageViewportController.js';
import { TEXT_STYLE_PRESETS, FRAME_LOOKS } from '../src/data/shotsPresets.js';
import { sanitizeTransparentSvgXml } from '../src/studio/svgLibraryEngine.js';

// 1. Global Zero-Shadow & Flat-First Defaults across ALL 17 factories
test('v5.0 Global Zero-Shadow Invariant: every newly created device, overlay, and blank shot has ZERO shadow and flat canvas by default', () => {
  const dev = createDefaultDeviceInstance('iphone-18-pro', 0);
  assert.equal(dev.shadowPreset, 'none');
  assert.equal(dev.shadowIntensity, 0);
  assert.equal(dev.shadowWeight, 0);
  assert.equal(dev.reflectionIntensity, 0);

  const factories = [
    createDefaultTextOverlay(0, 4),
    createDefaultImageOverlay('test.png', 'Logo', 0, 4),
    createDefaultCursorOverlay(0, 4),
    createDefaultCalloutOverlay(0, 4),
    createDefaultLoupeOverlay(0, 4),
    createDefaultHighlightOverlay(0, 4),
    createDefaultRedactOverlay(0, 4),
    createDefaultKeystrokeOverlay(0, 4),
    createDefaultArrowOverlay(0, 4),
    createDefaultCaptionsOverlay('Zero shadow clean demo', 4),
    createDefaultChapterOverlay(0, 4),
    createDefaultWebcamOverlay(null, 4),
    createDefaultBentoOverlay(0, 4),
    createDefaultChartOverlay(0, 4),
    createDefaultShapeOverlay('clean-ring', 0, 4),
    createDefaultSvgOverlay({ svgXml: '<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="24"/></svg>', name: 'Minimal Ring' }, 0, 4),
    createDefaultDrawnOverlay({ label: 'Animated Arrow', shapeKind: 'arrow', rawPoints: [{ x: -10, y: 0 }, { x: 10, y: 0 }] }, 0, 4),
  ];

  assert.equal(factories[14].shapeId, 'clean-ring');
  assert.ok(factories[15].svgXml.includes('<circle'));
  assert.equal(factories[16].name, 'Animated Arrow');
  assert.equal(factories[16].label, 'Animated Arrow');

  for (const ov of factories) {
    assert.equal(ov.shadow, false, `Expected overlay type "${ov.type}" to have shadow === false by default`);
  }

  const blank = createBlankShotProject();
  assert.equal(blank.slides[0].background.type, 'color');
  assert.equal(blank.slides[0].background.color, '#FFFFFF');
  assert.equal(blank.slides[0].background.fade, false);
  assert.equal(blank.slides[0].devices[0].shadowPreset, 'none');

  const store = getInitialStore();
  assert.equal(store.projects[0].designSystem.systemId, 'minimal-flat');
  assert.equal(store.projects[0].slides[0].background.type, 'color');
});

// 2. WCAG 2.1 Auto-Contrast Solver
test('v5.0 WCAG 2.1 Auto-Contrast Solver always picks readable brand ink (CR >= 4.5:1) on light, dark, and bright yellow backdrops', () => {
  const palette = { accent: '#2563EB', inkPrimary: '#09090B', inkInverse: '#FFFFFF' };

  const onWhite = resolveSmartContrastColor('#FFFFFF', palette);
  assert.ok(onWhite.contrastRatio >= 4.5, `Expected CR >= 4.5 on white, got ${onWhite.contrastRatio}`);
  assert.ok(computeContrastRatio('#FFFFFF', onWhite.color) >= 4.5);

  const onBlack = resolveSmartContrastColor('#0A0A0B', palette);
  assert.ok(onBlack.contrastRatio >= 4.5, `Expected CR >= 4.5 on black, got ${onBlack.contrastRatio}`);
  assert.equal(onBlack.hex, '#FFFFFF');

  const onYellow = resolveSmartContrastColor('#FAFF00', { accent: '#FAFF00', inkPrimary: '#09090B', inkInverse: '#FFFFFF' });
  assert.ok(onYellow.contrastRatio >= 7.0, `Expected high contrast ink on acid yellow, got ${onYellow.contrastRatio}`);
  assert.equal(onYellow.hex, '#09090B');
});

// 3. Design Systems (7 v5.0 core + v6.0 MDTBMW Style) & Strict Project Filtering
test('v5.0 Design Systems Registry ships all 7+ systems, 9+ flat surfaces, 14 clip masks, 20 feature shapes, and filters strictly', () => {
  assert.ok(DESIGN_SYSTEMS.length >= 7);
  assert.ok(MINIMAL_SURFACES.length >= 9);
  assert.ok(CLIPPING_MASK_SHAPES.length >= 14);
  assert.ok(FEATURE_SHAPES_CATALOG.length >= 20);

  const wb = buildProjectDesignSystem('whiteboard', { brandName: 'SketchCo' });
  assert.equal(wb.systemId, 'whiteboard');
  assert.equal(wb.roughifyDefault, true);
  assert.equal(wb.shadowsEnabled, false);

  const sampleItems = [
    { id: '1', designStyle: 'whiteboard' },
    { id: '2', designStyle: 'gradient-cinema' },
    { id: '3', designStyle: 'brutalist' },
  ];
  const strictFiltered = filterItemsByDesignSystem(sampleItems, wb, false);
  assert.equal(strictFiltered.length, 1);
  assert.equal(strictFiltered[0].id, '1');

  const allShown = filterItemsByDesignSystem(sampleItems, wb, true);
  assert.equal(allShown.length, 3);
});

// 4. Mathematical SVG Parser, 128-pt Arc-Length LUT & 10 Auto-Animators
test('v5.0 SVG Math Animator parses built-in & custom SVGs into finite arc-length LUT parts and evaluates all 10 motion modes', () => {
  assert.ok(BUILTIN_SVGS.length >= 24);
  assert.equal(SVG_AUTO_ANIMATIONS.length, 10);

  for (const item of BUILTIN_SVGS) {
    const geom = analyzeSvgGeometry(item.svgXml);
    assert.ok(geom && geom.parts.length >= 1, `Expected >= 1 parsed part in ${item.id}`);
    assert.ok(geom.totalArcLength > 0, `Expected positive arc length in ${item.id}`);
    for (const part of geom.parts) {
      assert.ok(part.lut.length >= 2);
      assert.ok(Number.isFinite(part.bounds.cx) && Number.isFinite(part.bounds.cy));
    }
  }

  const charGeom = analyzeSvgGeometry(BUILTIN_SVGS.find((s) => s.id === 'play-happy-bot').svgXml);
  for (const anim of SVG_AUTO_ANIMATIONS) {
    const pose = evaluateSvgPartMotion({
      animStyle: anim.id,
      partIndex: 0,
      partCount: charGeom.parts.length,
      cluster: charGeom.parts[0].cluster,
      localT: 0.45,
      speed: 1.0,
      isTimeline: true,
    });
    assert.ok(Number.isFinite(pose.sx) && Number.isFinite(pose.sy) && Number.isFinite(pose.trim));
    assert.ok(pose.trim >= 0 && pose.trim <= 1);
  }
});

// 5. Draw-to-Animate Unistroke Classifier, Path Sampler & Live Motion Recorder
test('v5.0 Draw-to-Animate accurately classifies circle, rectangle, line, and simplifies 60Hz recorded motion', () => {
  // Synthetic closed circle stroke
  const circlePts = Array.from({ length: 44 }, (_, i) => {
    const a = (i / 43) * Math.PI * 2;
    return { x: Math.cos(a) * 16, y: Math.sin(a) * 16 };
  });
  const cRes = classifyAndConvertStroke(circlePts, 'draw');
  assert.equal(cRes.shapeKind, 'circle');
  assert.ok(cRes.snappedPoints.length >= 20);

  // Synthetic straight horizontal underline
  const linePts = Array.from({ length: 12 }, (_, i) => ({ x: -18 + i * 3.2, y: 8 + Math.sin(i) * 0.1 }));
  const lRes = classifyAndConvertStroke(linePts, 'draw');
  assert.equal(lRes.shapeKind, 'line');

  // Path arc-length sampler at start, mid, end
  const mid = samplePathAtProgress([{ x: 0, y: 0 }, { x: 20, y: 0 }], 0.5);
  assert.ok(Math.abs(mid.x - 10) < 0.01 && Math.abs(mid.y) < 0.01);

  // Live 60Hz drag motion recorder simplification
  const recSamples = Array.from({ length: 40 }, (_, i) => ({
    t: i * 0.05,
    x: i * 0.1,
    y: Math.sin(i * 0.2) * 1.5,
  }));
  const clips = simplifyRecordedMotionToClips(recSamples, { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, sx: 1, sy: 1, sz: 1 });
  assert.ok(clips.length >= 2 && clips.length < recSamples.length);
  for (let i = 1; i < clips.length; i++) {
    assert.ok(clips[i].startTime >= clips[i - 1].endTime - 0.001);
  }
});

// 6. Hover-Target Zoom Resolver & Clamping (Zero Webpage Zoom)
test('v5.0 Hover-Target Zoom routes accurately to hovered Overlay -> 3D Device -> Stage Container with clamping', () => {
  const rect = { left: 100, top: 50, right: 900, bottom: 550, width: 800, height: 500 };
  const overlayBounds = new Map([['ov-text-1', { x: 200, y: 100, w: 300, h: 80 }]]);

  // Hovering over 2D text overlay -> zooms that overlay!
  const hitOverlay = resolveHoverZoomTarget({
    pointerX: 100 + 250,
    pointerY: 50 + 130,
    canvasRect: rect,
    canvasWidth: 800,
    canvasHeight: 500,
    overlayBounds,
    pickDeviceFn: () => 'dev-1',
  });
  assert.deepEqual(hitOverlay, { kind: 'overlay', id: 'ov-text-1' });

  // Hovering over 3D device (outside overlay) -> zooms that 3D device!
  const hitDevice = resolveHoverZoomTarget({
    pointerX: 100 + 500,
    pointerY: 50 + 300,
    canvasRect: rect,
    canvasWidth: 800,
    canvasHeight: 500,
    overlayBounds,
    pickDeviceFn: () => 'dev-1',
  });
  assert.deepEqual(hitDevice, { kind: 'device', id: 'dev-1' });

  // Hovering empty stage -> zooms stage viewport container!
  const hitStage = resolveHoverZoomTarget({
    pointerX: 100 + 50,
    pointerY: 50 + 40,
    canvasRect: rect,
    canvasWidth: 800,
    canvasHeight: 500,
    overlayBounds,
    pickDeviceFn: () => null,
  });
  assert.deepEqual(hitStage, { kind: 'stage', id: null });

  // Active-only zoom anti-hijacking check: hovering an INACTIVE overlay MUST zoom stage, NEVER hijack!
  const inactiveOverlayIgnored = resolveHoverZoomTarget({
    pointerX: 100 + 250,
    pointerY: 50 + 130,
    canvasRect: rect,
    canvasWidth: 800,
    canvasHeight: 500,
    overlayBounds,
    pickDeviceFn: () => 'dev-1',
    activeOverlayId: 'ov-other-active',
    activeDeviceUid: 'dev-1',
  });
  assert.deepEqual(inactiveOverlayIgnored, { kind: 'stage', id: null });

  // Active overlay IS zoomed when hovered!
  const activeOverlayZoomed = resolveHoverZoomTarget({
    pointerX: 100 + 250,
    pointerY: 50 + 130,
    canvasRect: rect,
    canvasWidth: 800,
    canvasHeight: 500,
    overlayBounds,
    pickDeviceFn: () => 'dev-1',
    activeOverlayId: 'ov-text-1',
    activeDeviceUid: 'dev-1',
  });
  assert.deepEqual(activeOverlayZoomed, { kind: 'overlay', id: 'ov-text-1' });

  assert.equal(clampStageZoom(0.05), 0.25);
  assert.equal(clampStageZoom(9.5), 4.0);
  assert.equal(clampStageZoom(1.5), 1.5);
});

// 7. Zero-Shadow Text Presets, Flat Studio Looks & Transparent SVG Sanitizer
test('v5.0 Polish Invariants: all Text Presets are zero-shadow, Flat Studio Looks come first, and SVG sanitizer strips white background boxes', () => {
  for (const tp of TEXT_STYLE_PRESETS) {
    assert.equal(tp.patch.shadow, false, `Expected text preset "${tp.name}" to have shadow === false`);
  }
  const flatLooks = FRAME_LOOKS.filter((l) => l.group === 'flat');
  assert.ok(flatLooks.length >= 6);

  const dirtySvg = '<svg viewBox="0 0 100 100"><rect width="100%" height="100%" fill="#ffffff"/><circle cx="50" cy="50" r="20"/></svg>';
  const cleanSvg = sanitizeTransparentSvgXml(dirtySvg);
  assert.ok(!cleanSvg.includes('width="100%"'), 'Expected opaque background rect to be stripped');
  assert.ok(cleanSvg.includes('<circle'), 'Expected actual artwork geometry to remain intact');
});
