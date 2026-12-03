import test from 'node:test';
import assert from 'node:assert/strict';

import {
  KINETIC_STAGGER_ORDERS,
  KINETIC_TEXT_PRESETS,
  evaluateKineticUnitState,
  formatKpiSurgeText,
  parseWordSwapperSpec,
} from '../src/studio/kineticTextEngine.js';
import { MOTION_RECIPES } from '../src/data/motionRecipesCatalog.js';
import {
  DOP_CAMERA_PRESETS,
  buildDopCameraClips,
  computeDollyZoomPosZ,
  computeHandheldOffset,
  focalMmToFovDeg,
  fovDegToFocalMm,
} from '../src/studio/dopCameraPresets.js';
import { parseChartDataSeries } from '../src/studio/bentoGridRenderer.js';
import { buildLottieJsonFromSlide } from '../src/studio/lottieExporter.js';
import { createPerfGovernor, detectHardwareTier } from '../src/studio/perfGovernor.js';
import { applyMotionRecipeToSlide, createBlankShotProject } from '../src/studio/projectStore.js';
import { buildDirectorStoryboard } from '../src/studio/directorEngine.js';

test('All 26 kinetic text presets evaluate finite transforms across time and stagger orders', () => {
  assert.ok(KINETIC_TEXT_PRESETS.length >= 26, 'Expected at least 26 kinetic presets');
  for (const preset of KINETIC_TEXT_PRESETS) {
    for (const order of KINETIC_STAGGER_ORDERS) {
      for (const localT of [0, 0.18, 0.55, 1.5, 3.35, 3.5]) {
        const st = evaluateKineticUnitState({
          preset: preset.id,
          index: 2,
          total: 8,
          localT,
          duration: 3.5,
          staggerOrder: order.id,
          loopMode: 'wave',
          outMode: 'slice-down',
          fontSize: 72,
          isTimeline: true,
        });
        for (const [k, v] of Object.entries(st)) {
          assert.ok(Number.isFinite(v), `Non-finite ${k} for preset=${preset.id} order=${order.id} t=${localT}`);
        }
        assert.ok(st.alpha >= 0 && st.alpha <= 1);
      }
    }
  }

  const swap = parseWordSwapperSpec('Ship [Faster|Smarter|Locally] Now');
  assert.equal(swap.prefix, 'Ship');
  assert.deepEqual(swap.words, ['Faster', 'Smarter', 'Locally']);
  assert.equal(swap.suffix, 'Now');

  const kpiHalf = formatKpiSurgeText('$1,200 ARR · 99.9%', 0.5);
  assert.ok(kpiHalf.includes('$') && kpiHalf.includes('%'));
  assert.equal(formatKpiSurgeText('99.9% Uptime', 1), '99.9% Uptime');
});

test('All 42 Motion Intelligence Recipes apply cleanly onto a slide without error', () => {
  assert.ok(MOTION_RECIPES.length >= 40, `Expected >=40 recipes, got ${MOTION_RECIPES.length}`);
  const baseSlide = createBlankShotProject().slides[0];
  for (const rec of MOTION_RECIPES) {
    const applied = applyMotionRecipeToSlide(baseSlide, rec, { headline: 'Custom Launch' });
    assert.ok(applied.overlays.length >= 1, `Recipe ${rec.id} should produce overlays`);
    assert.ok(applied.cameraAnimations.length >= 1, `Recipe ${rec.id} should produce DoP camera animation`);
    assert.ok(applied.duration >= 2.0);
  }
});

test('DoP Camera Optics: exact Dolly Zoom trigonometric subject-size lock + all 12 presets', () => {
  assert.equal(DOP_CAMERA_PRESETS.length, 12);
  const d1 = 9.4;
  const fov1 = 22;
  const fov2 = 56;
  const d2 = computeDollyZoomPosZ(d1, fov1, fov2);
  const apparent1 = d1 * Math.tan(((fov1 * Math.PI) / 180) / 2);
  const apparent2 = d2 * Math.tan(((fov2 * Math.PI) / 180) / 2);
  assert.ok(Math.abs(apparent1 - apparent2) < 1e-6, 'Dolly Zoom angular subject height must remain locked');

  const roundTripFov = focalMmToFovDeg(fovDegToFocalMm(34));
  assert.ok(Math.abs(roundTripFov - 34) < 1e-6);

  for (const preset of DOP_CAMERA_PRESETS) {
    const clips = buildDopCameraClips(preset.id, 4.0);
    assert.ok(clips.length >= 1);
    assert.ok(Number.isFinite(clips[0].from.fov) && Number.isFinite(clips[0].to.fov));
  }

  const shake = computeHandheldOffset(1.25, 0.5);
  assert.ok(Number.isFinite(shake.dx) && Number.isFinite(shake.dy) && Number.isFinite(shake.drz));
});

test('Animated Chart CSV parser & Lottie v5.9 JSON Exporter generate valid outputs', () => {
  const csvSeries = parseChartDataSeries('Q1,120\nQ2,260\nQ3,540');
  assert.equal(csvSeries.length, 3);
  assert.deepEqual(csvSeries[2], { label: 'Q3', value: 540 });

  const baseSlide = createBlankShotProject().slides[0];
  const richSlide = applyMotionRecipeToSlide(baseSlide, 'metric-growth-launch');
  const lottie = buildLottieJsonFromSlide(richSlide, { width: 1920, height: 1080, fps: 30, name: 'Growth Demo' });
  assert.equal(lottie.v, '5.9.0');
  assert.equal(lottie.w, 1920);
  assert.equal(lottie.h, 1080);
  assert.ok(lottie.layers.length >= 3, 'Expected text, chart shape, and background layers');
  assert.ok(lottie.layers.some((l) => l.ty === 5), 'Expected Lottie text layer');
  assert.ok(lottie.layers.some((l) => l.ty === 4), 'Expected Lottie vector shape layer');
});

test('Low-End PC Performance Governor detects eco tier, throttles on slow frames, and sleeps idle at 0% GPU', () => {
  assert.equal(detectHardwareTier({ navigator: { hardwareConcurrency: 4, deviceMemory: 4 }, renderer: 'Intel(R) UHD Graphics' }), 'eco');
  assert.equal(detectHardwareTier({ navigator: { hardwareConcurrency: 16, deviceMemory: 32 }, renderer: 'NVIDIA RTX 4080' }), 'high');

  const gov = createPerfGovernor('balanced');
  const startDpr = gov.getMetrics().previewDpr;
  for (let i = 0; i < 10; i++) gov.recordFrameMs(34);
  const after = gov.getMetrics();
  assert.ok(after.previewDpr < startDpr, 'Governor must downshift DPR when frames exceed 24ms');
  assert.equal(after.skipLiveBlur, true);

  assert.equal(
    gov.shouldRenderFrame({ isPlaying: false, isDirty: false, isDragging: false, hasActiveVideo: false, isShaderAnimating: false }),
    false,
    'Governor must sleep at 0% GPU when paused and clean'
  );
  assert.equal(
    gov.shouldRenderFrame({ isPlaying: false, isDirty: true, isDragging: false, hasActiveVideo: false, isShaderAnimating: false }),
    true
  );
});

test('Storyboard Director v4 archetype builds kinetic stomp + Bento match-cut + DoP + Chart + Word Swapper reel', () => {
  const story = buildDirectorStoryboard({ archetypeId: 'kinetic-launch-v4', brandName: 'LvnRotate' });
  assert.equal(story.slides.length, 4);
  assert.equal(story.slides[0].background.type, 'shader');
  assert.ok(story.slides[0].overlays.some((o) => o.kineticPreset === 'stomp-beat'));
  assert.ok(story.slides[1].overlays.some((o) => o.type === 'bento' && o.matchCutZoom === true));
  assert.ok(story.slides[2].overlays.some((o) => o.type === 'chart'));
  assert.ok(story.slides[3].overlays.some((o) => o.kineticPreset === 'word-swapper-pill'));
});
