import test from 'node:test';
import assert from 'node:assert/strict';
import { EASING_LIST, evalCubicBezier, evalEasing, evalSpring, evaluateAnimationTrack } from '../src/studio/easing.js';
import { computeZoomedCropRect, evaluateScreenZoom } from '../src/studio/screenZoomEngine.js';
import { computeTargetVideoTime } from '../src/studio/mediaClock.js';
import { collectSlideAutoSfxEvents } from '../src/studio/soundEngine.js';
import { estimateBeatDuration, splitScriptIntoBeats } from '../src/studio/directorEngine.js';
import { applyBrandKitToProject, DEFAULT_BRAND_KITS } from '../src/studio/brandKitStore.js';
import { reframeSlideForAspect } from '../src/studio/exportEngine.js';

test('Easing: all 20 preset curves map 0->0 and 1->1 cleanly', () => {
  for (const e of EASING_LIST) {
    assert.ok(Math.abs(evalEasing(e.id, 0)) < 1e-5, `${e.id}(0) should be 0`);
    assert.ok(Math.abs(evalEasing(e.id, 1) - 1) < 1e-5, `${e.id}(1) should be 1`);
  }
});

test('Easing: Cubic-Bezier & Spring solvers converge cleanly at boundaries', () => {
  assert.equal(evalCubicBezier(0.22, 1.0, 0.36, 1.0, 0), 0);
  assert.equal(evalCubicBezier(0.22, 1.0, 0.36, 1.0, 1), 1);
  const midBez = evalCubicBezier(0.22, 1.0, 0.36, 1.0, 0.5);
  assert.ok(midBez > 0.7 && midBez < 0.99);

  assert.equal(evalSpring(0, { stiffness: 220, damping: 18, mass: 1 }), 0);
  assert.equal(evalSpring(1, { stiffness: 220, damping: 18, mass: 1 }), 1);
  const midSp = evalSpring(0.5, { stiffness: 220, damping: 18, mass: 1 });
  assert.ok(midSp > 0.5 && midSp < 1.35);

  const pose = evaluateAnimationTrack(
    { posZ: 10 },
    [{ startTime: 0, endTime: 2, easingMode: 'spring', spring: { stiffness: 220, damping: 20, mass: 1 }, from: { posZ: 10 }, to: { posZ: 6 } }],
    2
  );
  assert.ok(Math.abs(pose.posZ - 6) < 1e-5);
});

test('Screen Smart Zoom: crop rects remain strictly inside source frame bounds', () => {
  const cases = [
    [1920, 1080, 1.0, 0.5, 0.5],
    [1920, 1080, 2.5, 0.0, 0.0],
    [1920, 1080, 3.0, 1.0, 1.0],
    [1179, 2556, 2.2, 0.15, 0.85],
  ];
  for (const [w, h, z, fx, fy] of cases) {
    const r = computeZoomedCropRect(w, h, z, fx, fy);
    assert.ok(r.sx >= 0 && r.sy >= 0);
    assert.ok(r.sx + r.sw <= w + 1e-6);
    assert.ok(r.sy + r.sh <= h + 1e-6);
  }
  const active = evaluateScreenZoom([{ id: 'z1', startTime: 1, endTime: 3, zoom: 2.0, focusX: 0.4, focusY: 0.6 }], 2.0);
  assert.equal(active.active, true);
  assert.ok(active.zoom > 1.9);
  const inactive = evaluateScreenZoom([{ id: 'z1', startTime: 1, endTime: 3, zoom: 2.0 }], 0.2);
  assert.equal(inactive.active, false);
});

test('Deterministic Media Clock: trim, speed, and freeze frame compute accurately', () => {
  assert.equal(computeTargetVideoTime(2.0, { mediaTrimStart: 1.5, mediaFreezeFrame: true }, 20), 1.5);
  const fast = computeTargetVideoTime(2.0, { mediaTrimStart: 1.0, mediaSpeed: 2.0 }, 20);
  assert.ok(Math.abs(fast - 5.0) < 1e-5);
});

test('Procedural Auto-SFX: collects click, pop, keystroke, camera whoosh & transition swish events', () => {
  const evs = collectSlideAutoSfxEvents(
    {
      duration: 4,
      transition: { type: 'whipBlur', duration: 0.45 },
      cameraAnimations: [{ startTime: 0.1, endTime: 2.0 }],
      overlays: [
        { type: 'cursor', startTime: 0.5, duration: 2.0, clickAt: 0.5, clickRipple: true },
        { type: 'callout', startTime: 1.0, duration: 2.0 },
        { type: 'keystroke', startTime: 1.8, duration: 1.5 },
      ],
    },
    0,
    true
  );
  const kinds = new Set(evs.map((e) => e.kind));
  assert.ok(kinds.has('crisp-click'));
  assert.ok(kinds.has('soft-pop'));
  assert.ok(kinds.has('keystroke-clack'));
  assert.ok(kinds.has('camera-whoosh'));
  assert.ok(kinds.has('whip-swish'));
});

test('Director & Brand Kit: script splitting, WPM timing, and 1-click brand application', () => {
  const beats = splitScriptIntoBeats('First headline.\nSecond workflow beat.\nFinal CTA launch.');
  assert.equal(beats.length, 3);
  const d = estimateBeatDuration('One two three four five six seven eight nine ten');
  assert.ok(d >= 3.0 && d <= 6.5);

  const mockProj = {
    slides: [
      {
        background: { type: 'image', wallpaperId: 'shots-coral-violet' },
        devices: [{ screenBrandText: 'Old', browserUrl: 'old.io' }],
        overlays: [{ type: 'callout', accentColor: '#000000' }],
      },
    ],
  };
  const branded = applyBrandKitToProject(mockProj, DEFAULT_BRAND_KITS[1]);
  assert.equal(branded.slides[0].devices[0].screenBrandText, DEFAULT_BRAND_KITS[1].brandName);
  assert.equal(branded.slides[0].devices[0].browserUrl, DEFAULT_BRAND_KITS[1].websiteUrl);
  assert.equal(branded.slides[0].overlays[0].accentColor, DEFAULT_BRAND_KITS[1].accentColor);
});

test('Auto-Reframe Solver: vertical 9:16 pulls camera Z back and stacks dual devices', () => {
  const sampleSlide = {
    camera: { posX: 0, posY: 0, posZ: 9.6, rotX: 0, rotY: 0, rotZ: 0 },
    cameraAnimations: [],
    devices: [
      { position: { x: -1.5, y: 0, z: 0 } },
      { position: { x: 1.5, y: 0, z: 0 } },
    ],
    overlays: [{ type: 'text', fontSize: 120, x: 35, y: 0 }],
  };
  const vert = reframeSlideForAspect(sampleSlide, 1080, 1920);
  assert.ok(vert.camera.posZ > sampleSlide.camera.posZ + 2.5);
  assert.equal(vert.devices[0].position.x, 0);
  assert.ok(vert.devices[0].position.y > 0 && vert.devices[1].position.y < 0);
  assert.ok(vert.overlays[0].fontSize < 100);
});
