import test from 'node:test';
import assert from 'node:assert/strict';

import {
  analyzeSvgGeometry,
  applySvgMatrix,
  parseSvgTransform,
} from '../src/studio/svgMathAnimator.js';

// S1 (e): the math path must honour `transform` on SVG elements and
// <g> presentation attributes (fill/stroke/opacity/font inheritance).

test('S1 (e): parseSvgTransform rotates about a point', () => {
  const m = parseSvgTransform('rotate(90 100 100)');
  const p = applySvgMatrix(m, 100, 90); // 10 above centre
  assert.ok(Math.abs(p.x - 110) < 0.001);
  assert.ok(Math.abs(p.y - 100) < 0.001);
});

test('S1 (e): transform lists compose left to right', () => {
  const m = parseSvgTransform('translate(10 0) scale(2 2)');
  const p = applySvgMatrix(m, 5, 5);
  // Scale first (5,5)->(10,10), then translate -> (20,10).
  assert.ok(Math.abs(p.x - 20) < 0.001);
  assert.ok(Math.abs(p.y - 10) < 0.001);
});

test('S1 (e): element rotate(90) turns a horizontal ellipse vertical', () => {
  const geom = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="100" rx="60" ry="10" fill="#09090B" transform="rotate(90 100 100)"/></svg>`
  );
  const part = geom.parts[0];
  assert.ok(part.bounds.h > part.bounds.w * 2, `expected tall bounds, got ${part.bounds.w}x${part.bounds.h}`);
  assert.ok(Math.abs(part.bounds.cx - 100) < 1);
  assert.ok(Math.abs(part.bounds.cy - 100) < 1);
});

test('S1 (e): <g transform> translates children; nested groups compose', () => {
  const geom = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><g transform="translate(10 0)"><g transform="translate(0 20)"><rect x="0" y="0" width="40" height="40" fill="#000"/></g></g></svg>`
  );
  const part = geom.parts[0];
  assert.ok(Math.abs(part.bounds.minX - 10) < 0.01);
  assert.ok(Math.abs(part.bounds.minY - 20) < 0.01);
});

test('S1 (e): <g> presentation attributes inherit; own attribute wins', () => {
  const geom = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><g stroke="#FF0000" stroke-width="3" fill="#00FF00"><rect x="0" y="0" width="40" height="40"/><rect x="50" y="0" width="40" height="40" stroke="#0000FF" fill="#000000"/></g></svg>`
  );
  assert.equal(geom.parts[0].stroke, '#FF0000');
  assert.equal(geom.parts[0].fill, '#00FF00');
  assert.equal(geom.parts[0].strokeWidth, 3);
  assert.equal(geom.parts[1].stroke, '#0000FF');
  assert.equal(geom.parts[1].fill, '#000000');
});

test('S1 (e): <g> transform + presentation attributes reach <text>', () => {
  const geom = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><g transform="translate(30 0)" fill="#FF0000"><text x="50" y="100" font-size="36">T</text></g></svg>`
  );
  const t = geom.parts.find((p) => p.kind === 'text');
  assert.ok(t);
  assert.equal(t.fill, '#FF0000');
  assert.ok(t.matrix, 'expected a stored transform matrix');
  // Anchor stays original; bounds move with the group.
  assert.equal(t.x, 50);
  // Start-anchored "T" (est. width 36*0.62=22.3) centres at 61.16
  // untransformed; the group's translate(30 0) shifts it to 91.16.
  assert.ok(Math.abs(t.bounds.cx - 91.16) < 0.5, `bounds centre should shift +30, got ${t.bounds.cx}`);
});
