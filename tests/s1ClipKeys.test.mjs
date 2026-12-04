import test from 'node:test';
import assert from 'node:assert/strict';

import { evaluateAnimationTrack, lerpPose } from '../src/studio/easing.js';

// S1 (a): rotation / scaleX / scaleY are real keyframeable pose keys.
// rotation is ABSOLUTE degrees (base = static ov.rotation); scaleX/scaleY
// are FACTORS (base = 1, same contract as `scale`).

const base = { x: 0, y: 0, rotation: 10, scaleX: 1, scaleY: 1, scale: 1, opacity: 1 };
const clips = [
  { id: 'kf-a', startTime: 0, endTime: 2, easing: 'linear', from: { rotation: 0, scaleX: 1 }, to: { rotation: 45, scaleX: 2 } },
  { id: 'kf-b', startTime: 2, endTime: 4, easing: 'linear', from: { rotation: 45, scaleX: 2 }, to: { rotation: 0, scaleX: 1 } },
];

test('S1 (a): rotation keyframes lerp absolutely, scaleX as a factor', () => {
  const mid = evaluateAnimationTrack(base, clips, 1);
  assert.equal(mid.rotation, 22.5);
  assert.equal(mid.scaleX, 1.5);
  // Keys the clips never mention keep the base values.
  assert.equal(mid.scaleY, 1);
  assert.equal(mid.scale, 1);
  assert.equal(mid.x, 0);

  const end = evaluateAnimationTrack(base, clips, 2);
  assert.equal(end.rotation, 45);
  assert.equal(end.scaleX, 2);

  const mid2 = evaluateAnimationTrack(base, clips, 3);
  assert.equal(mid2.rotation, 22.5);
  assert.equal(mid2.scaleX, 1.5);
});

test('S1 (a): before the first clip the static pose rules; after the last the clip to persists', () => {
  const before = evaluateAnimationTrack(base, clips.slice(1), 1);
  assert.equal(before.rotation, 10);
  assert.equal(before.scaleX, 1);

  const after = evaluateAnimationTrack(base, clips, 4);
  assert.equal(after.rotation, 0);
  assert.equal(after.scaleX, 1);
});

test('S1 (a): lerpPose lerps rotation and scaleX/scaleY like any numeric key', () => {
  const pose = lerpPose({ rotation: -30, scaleX: 0.5, scaleY: 2 }, { rotation: 30, scaleX: 1.5, scaleY: 1 }, 0.5);
  assert.equal(pose.rotation, 0);
  assert.equal(pose.scaleX, 1);
  assert.equal(pose.scaleY, 1.5);
});
