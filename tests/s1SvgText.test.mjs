import test from 'node:test';
import assert from 'node:assert/strict';

import { analyzeSvgGeometry } from '../src/studio/svgMathAnimator.js';

// S1 (d): <text> elements in an SVG overlay must parse into real
// renderable parts — video #3/#6 "31" and video #6 "S" tile were
// silently dropped by the geometry parser.

const SVG_31 = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><rect x="700" y="50" width="80" height="80" fill="#FFFFFF" stroke="#D1005E" stroke-width="3"/><text x="740" y="105" font-family="sans-serif" font-size="42" font-weight="700" fill="#2A9D9F" text-anchor="middle">31</text></svg>`;

test('S1 (d): <text> parses into a text part with its attributes', () => {
  const geom = analyzeSvgGeometry(SVG_31);
  assert.ok(geom);
  const textParts = geom.parts.filter((p) => p.kind === 'text');
  assert.equal(textParts.length, 1);
  const t = textParts[0];
  assert.equal(t.text, '31');
  assert.equal(t.x, 740);
  assert.equal(t.y, 105);
  assert.equal(t.fontSize, 42);
  assert.equal(t.fontWeight, '700');
  assert.equal(t.fontFamily, 'sans-serif');
  assert.equal(t.fill, '#2A9D9F');
  assert.equal(t.anchor, 'middle');
});

test('S1 (d): text keeps document order against surrounding shapes', () => {
  const geom = analyzeSvgGeometry(SVG_31);
  assert.equal(geom.parts.length, 2);
  assert.equal(geom.parts[0].kind, undefined); // the rect
  assert.equal(geom.parts[1].kind, 'text'); // the glyphs, on top
});

test('S1 (d): middle-anchored text bounds centre on x; default fill is black', () => {
  const geom = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><text x="100" y="105" font-size="36">S</text></svg>`
  );
  const t = geom.parts.find((p) => p.kind === 'text');
  assert.ok(t);
  assert.equal(t.fill, '#000000');
  assert.equal(t.anchor, 'start');
  // Middle anchor: bounds centre on the anchor x.
  const geom2 = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><text x="100" y="105" font-size="36" text-anchor="middle">S</text></svg>`
  );
  const t2 = geom2.parts.find((p) => p.kind === 'text');
  assert.ok(Math.abs(t2.bounds.cx - 100) < 0.01);
  assert.ok(t2.bounds.w > 0 && t2.bounds.h > 0);
});

test('S1 (d): entities decode and nested tspans reduce to text', () => {
  const geom = analyzeSvgGeometry(
    `<svg viewBox="0 0 200 200"><text x="10" y="20" font-size="20">A &amp; B</text><text x="10" y="50" font-size="20"><tspan>Hi</tspan></text></svg>`
  );
  const texts = geom.parts.filter((p) => p.kind === 'text').map((p) => p.text);
  assert.deepEqual(texts, ['A & B', 'Hi']);
});

test('S1 (d): text parts consume no arc length (whiteboard budget unaffected)', () => {
  const geom = analyzeSvgGeometry(SVG_31);
  const rect = geom.parts[0];
  assert.ok(rect.totalLength > 0);
  const text = geom.parts[1];
  assert.equal(text.totalLength, 0);
  assert.equal(text.arcStart, rect.arcEnd);
});
