// S1 (g): inflated balloon-letter primitive — pure helpers.
// The render itself (drawBalloonText) is canvas-only and is
// probe-verified live; these tests pin the parameter contract:
// defaults, clamping, and the colour shading the extrude / edge use.
import test from 'node:test';
import assert from 'node:assert/strict';
import { clamp01, shadeHex, resolveBalloonParams } from '../src/studio/balloonText.js';

test('S1 (g): shadeHex darkens and lightens hex colours', () => {
  assert.equal(shadeHex('#2563EB', 1), '#2563eb');
  assert.equal(shadeHex('#2563EB', 0.5), '#133276');
  assert.equal(shadeHex('#2563EB', 0), '#000000');
  assert.equal(shadeHex('#fff', 0.5), '#808080');
  assert.equal(shadeHex('#09090B', 0.6), '#050507');
  assert.equal(shadeHex('not-a-color', 0.5), 'not-a-color');
});

test('S1 (g): balloon params default and clamp to 0..1', () => {
  assert.deepEqual(resolveBalloonParams({}), {
    enabled: false,
    inflation: 0.35,
    depth: 0.3,
    shading: 0.6,
  });
  const p = resolveBalloonParams({
    balloonText: true,
    balloonInflation: 1.4,
    balloonDepth: -0.2,
    balloonShading: 0.75,
  });
  assert.equal(p.enabled, true);
  assert.equal(p.inflation, 1);
  assert.equal(p.depth, 0);
  assert.equal(p.shading, 0.75);
  assert.equal(clamp01('nope', 0.2), 0.2);
});
