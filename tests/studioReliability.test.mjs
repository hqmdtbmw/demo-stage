import test from 'node:test';
import assert from 'node:assert/strict';
import { splitMotionClip, evaluateAnimationTrack } from '../src/studio/easing.js';
import { syncSlideVideosToClock } from '../src/studio/mediaClock.js';
import { getInitialStore, saveStoreLocally } from '../src/studio/projectStore.js';

test('repeated splits preserve cubic and spring motion throughout the clip', () => {
  for (const easing of ['inOutCubic', 'spring']) {
    const clip = { startTime: 0, endTime: 4, from: { x: 0 }, to: { x: 100 }, easing };
    const [left, right] = splitMotionClip(clip, 2, 'right');
    const clips = [left, ...splitMotionClip(right, 3, 'tail')];
    for (let i = 0; i <= 100; i++) {
      const at = i / 25;
      const expected = evaluateAnimationTrack({}, [clip], at);
      assert.ok(Math.abs(evaluateAnimationTrack({}, clips, at).x - expected.x) < 1e-8);
    }
  }
});

test('paused scrubbing follows single-frame seeks including a pending seek', async () => {
  const video = { readyState: 4, paused: true, seeking: true, currentTime: 1, duration: 4 };
  const slide = { devices: [{ customScreenType: 'video', customScreenUrl: 'clip' }] };
  await syncSlideVideosToClock(slide, 1 + 1/60, new Map([['clip', { element: video }]]));
  assert.equal(video.currentTime, 1 + 1/60);
});

test('the asset library survives reload and a failed quota retry is reported', () => {
  let value;
  globalThis.localStorage = { getItem: () => value, setItem: (_, data) => { value = data; } };
  try {
    const store = getInitialStore();
    store.assets = Array.from({ length: 70 }, (_, i) => ({ url: `vault://asset-${i}` }));
    assert.equal(saveStoreLocally(store), true);
    assert.deepEqual(getInitialStore().assets, store.assets);
    globalThis.localStorage.setItem = () => { throw new DOMException('Full', 'QuotaExceededError'); };
    assert.equal(saveStoreLocally(store), false);
  } finally {
    delete globalThis.localStorage;
  }
});
