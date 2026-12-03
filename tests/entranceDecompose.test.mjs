import test from 'node:test';
import assert from 'node:assert/strict';

import { canDecomposeEntrance, decomposeEntrance } from '../src/studio/entranceDecompose.js';

// Plan 2 editability rule: picking an entrance must decompose it into
// explicit keyframe clips whose values match the compositor's own formulas.

test('zoomOut decomposes to scale 2.5 -> 1, opaque, over the speed window', () => {
  const out = decomposeEntrance(
    { animation: 'zoomOut', easing: 'outQuint', speed: 1.0, startTime: 0, x: 0, y: -17 },
    { w: 1280, h: 720 }
  );
  assert.equal(out.animation, 'none');
  assert.equal(out.clips.length, 1);
  const c = out.clips[0];
  assert.deepEqual([c.startTime, c.endTime], [0, 1]);
  assert.equal(c.easing, 'outQuint');
  assert.equal(c.from.scale, 2.5);
  assert.equal(c.to.scale, 1);
  // zoomOut touches no other key: no opacity/blur/x/y offsets.
  assert.equal(c.from.opacity, undefined);
  assert.deepEqual([c.from.x, c.from.y], [0, -17]);
  assert.deepEqual([c.to.x, c.to.y], [0, -17]);
});

test('fadeUp decomposes to opacity 0 -> 1 with a 48px rise in stage %', () => {
  const out = decomposeEntrance(
    { animation: 'fadeUp', easing: 'outCubic', speed: 0.55, startTime: 0.5, x: 5, y: 10 },
    { w: 1280, h: 720 }
  );
  const c = out.clips[0];
  assert.deepEqual([c.startTime, c.endTime], [0.5, 1.05]);
  assert.equal(c.from.opacity, 0);
  assert.equal(c.to.opacity, 1);
  // 48 * min(1280,720)/1000 = 34.56px; as % of 720h = 4.8.
  assert.equal(c.from.y, 14.8);
  assert.equal(c.to.y, 10);
  assert.equal(c.from.x, 5);
});

test('slide decomposes to an x offset; blurIn to a 4.5 blur key', () => {
  const slide = decomposeEntrance(
    { animation: 'slide', speed: 0.55, startTime: 0, x: 0, y: 0 },
    { w: 1280, h: 720 }
  ).clips[0];
  // 90 * 720/1000 = 64.8px; as % of 1280w = 5.06.
  assert.equal(slide.from.x, -5.06);
  assert.equal(slide.to.x, 0);

  const blur = decomposeEntrance(
    { animation: 'blurIn', speed: 0.55, startTime: 0, x: 0, y: 0, blur: 1 },
    { w: 1280, h: 720 }
  ).clips[0];
  assert.equal(blur.from.blur, 5.5);
  assert.equal(blur.to.blur, 1);
});

test('a delay emits a hold clip so the settled layer never flashes', () => {
  const out = decomposeEntrance(
    { animation: 'fade', speed: 0.5, startTime: 1, delay: 0.4, x: 0, y: 0 },
    { w: 1280, h: 720 }
  );
  assert.equal(out.clips.length, 2);
  assert.deepEqual([out.clips[0].startTime, out.clips[0].endTime], [1, 1.4]);
  assert.deepEqual(out.clips[0].from, out.clips[0].to);
  assert.equal(out.clips[0].from.opacity, 0);
  assert.deepEqual([out.clips[1].startTime, out.clips[1].endTime], [1.4, 1.9]);
});

test('none, typewriter and kinetic overlays stay baked (documented)', () => {
  assert.equal(decomposeEntrance({ animation: 'none' }), null);
  assert.equal(decomposeEntrance({ animation: 'typewriter' }), null);
  assert.equal(
    decomposeEntrance({ animation: 'fadeUp', kineticPreset: 'typewriter-pop' }),
    null
  );
  assert.equal(canDecomposeEntrance('zoomOut'), true);
  assert.equal(canDecomposeEntrance('typewriter'), false);
});

test('word/character-animated text keeps its preset (it drives the reveal)', () => {
  assert.equal(
    decomposeEntrance({ type: 'text', animation: 'fadeUp', animateBy: 'word' }),
    null
  );
  assert.equal(
    decomposeEntrance({ type: 'text', animation: 'fadeUp', animateBy: 'character' }),
    null
  );
  // 'line' (the default) decomposes fine — the reveal branches never run for it.
  assert.notEqual(
    decomposeEntrance({ type: 'text', animation: 'fadeUp', animateBy: 'line' }),
    null
  );
});
