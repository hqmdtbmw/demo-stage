// Entrance decomposition — Plan 2 editability rule (Daniel, 3 Dec 2026).
//
// An overlay's `animation` preset (fade, fadeUp, zoomOut, ...) used to be a
// baked recipe: its from/to values lived in compositor.js and the user could
// only pick a different preset or change easing/speed — never the shape of
// the entrance itself. That violates the editability rule (nothing baked,
// nothing locked), so picking an entrance now DECOMPOSES it into explicit
// keyframe clips on the overlay's `animations` track, and the preset is
// cleared to 'none'. The motion is identical — every value below is the
// compositor's own formula, converted into clip-pose units — but every
// number is now a keyframe the user can see on the timeline and edit in
// the clip editor (duration, easing, from/to).
//
// Clip-pose units (the overlay `animations` track model):
// - x/y are ABSOLUTE stage % (the clip's `to` must be the overlay's base
//   position, never a delta — evaluateAnimationTrack spreads `to` over the
//   base pose, so a delta would drag the layer to the wrong place).
// - scale is a MULTIPLIER on ov.scale (same as the preset, which also
//   multiplies on top of ov.scale).
// - opacity is ABSOLUTE 0..1 (the compositor reads keyPose.opacity instead
//   of ov.opacity when a clip keys it).
// - blur is ABSOLUTE in ov.blur units (blurPx = blur * scaleUnit * 4).
//
// The preset's pixel offsets are converted to stage % using the render
// stage size: scaleUnit = min(w,h)/1000, so N px of y-drift =
// N * min(w,h) / (10*h) stage-%, and N px of x-drift =
// N * min(w,h) / (10*w) stage-%. The conversion is exact for the stage
// the entrance was picked on; on another aspect the user just edits the
// visible keyframe value.
//
// NOT decomposed (documented, not hidden):
// - 'none' — nothing to decompose.
// - 'typewriter' — a kinetic-text effect, not a pose; it is handled inside
//   the kinetic renderer and its own parameters are editable there.
// - Any overlay with kineticPreset !== 'none' — the kinetic engine owns
//   that overlay's motion and the preset branch never runs for it, so
//   decomposing would half-apply (x/y via keyPose, but the kinetic
//   renderer never reads the clip's opacity/scale). The preset stays.
// - Text with animateBy 'word'/'character' — the preset ALSO drives the
//   progressive word/character reveal (compositor.js displayLines), which
//   is per-word rendering, not a pose, so it cannot live in a keyframe
//   clip. Decomposing would keep the pose but silently kill the reveal.
//   The reveal stays driven by the editable easing/speed/animateBy.

// Local id generator (same shape as projectStore.makeId) so this module
// stays dependency-free and unit-testable in isolation.
function enterId() {
  return `enter-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

// from/to offsets per preset, in the compositor's own terms:
// [dxPx, dyPx, scaleFrom, opacityFrom, blurFrom] — px offsets are in
// scaleUnit px (multiply by min(w,h)/1000 to get render px). `null` means
// the preset does not touch that key. `to` is always the base pose
// (scale 1, opacity 1, blur = ov.blur).
const ENTRANCE_DEFS = {
  // alpha *= animP
  fade: { opacityFrom: 0 },
  // alpha *= animP; offsetY += (1-p) * 48
  fadeUp: { opacityFrom: 0, dyPx: 48 },
  rise: { opacityFrom: 0, dyPx: 48 },
  // alpha *= animP; offsetY -= (1-p) * 48
  fadeDown: { opacityFrom: 0, dyPx: -48 },
  // alpha *= animP; blur += (1-p) * 18
  blurIn: { opacityFrom: 0, blurFrom: 4.5 },
  // alpha *= min(1, p*1.4) — the clip lerps opacity 0 -> 1 with the same
  // easing, so it reaches full opacity a touch later than the preset
  // (which is fully opaque at p = 0.71). Same timing, same direction;
  // the difference is under one frame of fade at 30fps.
  // offsetY += (1-p) * 28
  reveal: { opacityFrom: 0, dyPx: 28 },
  // alpha *= animP; offsetX -= (1-p) * 90
  slide: { opacityFrom: 0, dxPx: -90 },
  // alpha *= animP; offsetX += (1-p) * 90
  slideRight: { opacityFrom: 0, dxPx: 90 },
  // alpha *= animP; scale 1.32 -> 1
  shrinkIn: { opacityFrom: 0, scaleFrom: 1.32 },
  // opaque throughout; scale 2.5 -> 1
  zoomOut: { scaleFrom: 2.5 },
  // alpha *= animP; scale 0.65 -> 1
  zoomIn: { opacityFrom: 0, scaleFrom: 0.65 },
  pop: { opacityFrom: 0, scaleFrom: 0.65 },
  // alpha *= animP; offsetY += (1-p) * 34
  cascade: { opacityFrom: 0, dyPx: 34 },
};

/** Presets that decompose into editable keyframe clips. */
export function canDecomposeEntrance(preset) {
  return Boolean(preset && ENTRANCE_DEFS[preset]);
}

/**
 * Decompose an overlay's entrance preset into explicit keyframe clips.
 * Returns { clips, animation } — the clips to append to ov.animations and
 * the animation value to store ('none'). Returns null when the preset
 * must stay baked (none / typewriter / kinetic overlays).
 *
 * `stage` is the render size { w, h } in px, used to convert the preset's
 * pixel offsets into stage %. Falls back to 16:9 when unknown.
 */
export function decomposeEntrance(ov, stage = { w: 1280, h: 720 }) {
  const preset = ov.animation;
  if (!canDecomposeEntrance(preset)) return null;
  if (ov.kineticPreset && ov.kineticPreset !== 'none') return null;
  if (ov.type === 'text' && (ov.animateBy === 'word' || ov.animateBy === 'character')) return null;

  const def = ENTRANCE_DEFS[preset];
  const w = Math.max(1, stage.w || 1280);
  const h = Math.max(1, stage.h || 720);
  const minWH = Math.min(w, h);
  const baseX = ov.x || 0;
  const baseY = ov.y || 0;
  const baseBlur = ov.blur || 0;
  const start = Number(((ov.startTime || 0) + (ov.delay || 0)).toFixed(2));
  const dur = Math.max(0.2, ov.speed ?? 0.55);
  const easing = ov.easing || 'outCubic';
  const label = `Enter · ${preset}`;

  // The clip's `to` is the base pose; `from` is the base pose plus the
  // preset's offsets, with only the keys the preset touches.
  const from = { x: baseX, y: baseY };
  const to = { x: baseX, y: baseY };
  if (def.dxPx) from.x = Number((baseX + (def.dxPx * minWH) / (10 * w)).toFixed(2));
  if (def.dyPx) from.y = Number((baseY + (def.dyPx * minWH) / (10 * h)).toFixed(2));
  if (def.scaleFrom != null) {
    from.scale = def.scaleFrom;
    to.scale = 1;
  }
  if (def.opacityFrom != null) {
    from.opacity = def.opacityFrom;
    to.opacity = 1;
  }
  if (def.blurFrom != null) {
    from.blur = Number((baseBlur + def.blurFrom).toFixed(2));
    to.blur = baseBlur;
  }

  const clips = [];
  // The preset holds its start pose through the delay window (invisible
  // for fades, 2.5x for zoomOut) — before the entrance clip starts,
  // evaluateAnimationTrack would return the base pose instead, flashing
  // the settled layer. A hold clip (from == to) reproduces the delay
  // exactly; it abuts the entrance clip, so no overlap.
  const delay = ov.delay || 0;
  if (delay > 0.05) {
    clips.push({
      id: enterId(),
      label: `${label} (hold)`,
      startTime: Number((ov.startTime || 0).toFixed(2)),
      endTime: start,
      easing,
      from: { ...from },
      to: { ...from },
    });
  }
  clips.push({
    id: enterId(),
    label,
    startTime: start,
    endTime: Number((start + dur).toFixed(2)),
    easing,
    from,
    to,
  });
  return { clips, animation: 'none' };
}
