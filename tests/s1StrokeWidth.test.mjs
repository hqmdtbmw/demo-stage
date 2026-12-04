// S1 (f): stroke width scales with viewBox — the element's own
// stroke-width is the intended weight, not the overlay formula.
// Parser stores each part's stroke-width (viewBox units); the render
// loop uses it when present and falls back to the overlay formula
// only when a part specifies none (strokeWidth 0).
import test from 'node:test';
import assert from 'node:assert/strict';
import { analyzeSvgGeometry } from '../src/studio/svgMathAnimator.js';

const wrap = (inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${inner}</svg>`;

test('S1 (f): element stroke-width is stored per part; absent means 0 (fallback)', () => {
  const { parts } = analyzeSvgGeometry(wrap(`
    <rect x="20" y="60" width="80" height="40" fill="#FFFFFF" stroke="#09090B" stroke-width="1"/>
    <rect x="20" y="120" width="80" height="40" fill="#FFFFFF" stroke="#09090B" stroke-width="6"/>
    <rect x="120" y="60" width="40" height="40" fill="#FFFFFF" stroke="#09090B"/>
    <rect x="120" y="120" width="40" height="40" fill="#FFFFFF" stroke="#09090B" stroke-width="0.5"/>
  `));
  assert.equal(parts.length, 4);
  assert.equal(parts[0].strokeWidth, 1);
  assert.equal(parts[1].strokeWidth, 6);
  assert.equal(parts[2].strokeWidth, 0, 'no stroke-width -> 0 so the render loop falls back');
  assert.equal(parts[3].strokeWidth, 0.5);
});

test('S1 (f): <g> stroke-width inherits to children; own width wins', () => {
  const { parts } = analyzeSvgGeometry(wrap(`
    <g stroke="#09090B" stroke-width="3">
      <rect x="20" y="60" width="80" height="40" fill="#FFFFFF"/>
      <rect x="20" y="120" width="80" height="40" fill="#FFFFFF" stroke-width="5"/>
    </g>
  `));
  assert.equal(parts.length, 2);
  assert.equal(parts[0].strokeWidth, 3);
  assert.equal(parts[1].strokeWidth, 5);
});
