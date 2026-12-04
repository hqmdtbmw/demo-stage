import { evalEasing, evaluateAnimationTrack } from './easing';
import { renderWallpaperToCanvas } from './proceduralTextures';
import { MAGIC_TEXT_FILLS } from '../data/shotsPresets';
import { FONT_OPTIONS } from '../design-system/tokens';
import { drawProDemoLayer } from './demoLayersRenderer';
import { evaluateScreenZoom } from './screenZoomEngine';
import { getResolvedVaultUrlSync } from './storageEngine';
import { renderKineticTextOverlay, resolveMagicFillStops, resolveSafeSolidInk } from './kineticTextEngine';
import { drawShaderBackdrop } from './shaderBackdrops';
import { applyStrokeDash, buildClipShapePath, drawMinimalSurface } from './shapesAndClippingEngine';
import { evaluateAttachedPathOverride } from './drawToAnimateEngine';
import { estimateSlideBackdropHex } from './contrastEngine';
import { drawMdtbmwRig } from './mdtbmwRigRenderer';
import { drawBalloonText, resolveBalloonParams } from './balloonText';

const FONT_STACK_MAP = Object.fromEntries(FONT_OPTIONS.map((f) => [f.id, f.stack]));
const FILL_PRESET_MAP = Object.fromEntries(MAGIC_TEXT_FILLS.map((f) => [f.id, f]));
const bgCanvasCache = new Map();
const overlayImgCache = new Map();
let cachedNoisePatternCanvas = null;
let transCanvasA = null;
let transCanvasB = null;

// Last-known hit-test bounds per overlay id, retained across frames.
// drawOverlayItem returns null for an overlay outside its [start, end] time
// range (and renderTransitionedFrame / StudioView wipe the per-frame bounds
// map during slide transitions), which made layers unclickable whenever the
// playhead sat outside their range or mid-transition. The per-frame map is
// still the source of truth while an overlay is visible; this retained map
// is the fallback that keeps a SELECTED overlay selectable. Consumers that
// wipe the per-frame map (StudioView.jsx:667) should use
// getLastKnownOverlayBounds() instead of an empty Map. Returns a copy so
// callers cannot mutate the retained state.
const lastKnownOverlayBounds = new Map();
export function getLastKnownOverlayBounds() {
  return new Map(lastKnownOverlayBounds);
}

function ensureOffscreen(holder, w, h) {
  const c = holder || document.createElement('canvas');
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  return c;
}

function hexToRgba(hex, alphaPct = 100) {
  const clean = (hex || '#ffffff').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  const a = Math.max(0, Math.min(1, alphaPct / 100));
  return `rgba(${r},${g},${b},${a})`;
}

// W1 (b) engine fix, 4 Dec 2026: image overlays (and custom-image
// backgrounds) load ASYNC, but the stage render loop sleeps when paused
// and clean (sleep-until-dirty governor in StudioView) — so when a user
// seeks to a time where an image first appears, the seek's single render
// runs before the load completes and the frame stays stale (black where
// the image belongs) until the next click/drag. The old procedural SVGs
// were synchronous and never hit this. The loader notifies the stage via
// this listener so it can mark dirty + wake for one redraw. Fires once
// per image (onload runs once); a failed load needs no redraw — the frame
// without the image is already correct.
let onImageLoaded = null;
export function setImageLoadListener(fn) {
  onImageLoaded = typeof fn === 'function' ? fn : null;
}

function getCachedImage(url) {
  if (!url) return null;
  const resolved = getResolvedVaultUrlSync(url) || url;
  let rec = overlayImgCache.get(url);
  if (!rec) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    rec = { img, loaded: false };
    img.onload = () => {
      rec.loaded = true;
      onImageLoaded?.(url);
    };
    img.src = resolved;
    overlayImgCache.set(url, rec);
  }
  return rec.loaded ? rec.img : null;
}

function getNoiseTile(colorNoise = false) {
  if (cachedNoisePatternCanvas && cachedNoisePatternCanvas._color === colorNoise) {
    return cachedNoisePatternCanvas;
  }
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const img = ctx.createImageData(128, 128);
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < img.data.length; i += 4) {
    if (colorNoise) {
      img.data[i] = Math.floor(rnd() * 255);
      img.data[i + 1] = Math.floor(rnd() * 255);
      img.data[i + 2] = Math.floor(rnd() * 255);
    } else {
      const v = Math.floor(rnd() * 255);
      img.data[i] = v;
      img.data[i + 1] = v;
      img.data[i + 2] = v;
    }
    img.data[i + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  c._color = colorNoise;
  cachedNoisePatternCanvas = c;
  return c;
}

function drawCheckerboard(ctx, w, h) {
  const cell = Math.max(12, Math.round(Math.min(w, h) / 36));
  ctx.fillStyle = '#1b1b1e';
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#252529';
  for (let y = 0; y < h; y += cell) {
    for (let x = 0; x < w; x += cell) {
      if (((x / cell) + (y / cell)) % 2 === 0) {
        ctx.fillRect(x, y, cell, cell);
      }
    }
  }
}

function drawBackground(ctx, project, w, h, isExport, time = 0, shaderScale = 0.5, mediaCache = null) {
  const bg = project.background || { type: 'image', color: '#FFFFFF', fade: false, wallpaperId: 'shots-coral-violet' };

  if (bg.type === 'transparent' || (bg.type === 'video' && isExport && bg.exportTransparent)) {
    ctx.clearRect(0, 0, w, h);
    if (!isExport) drawCheckerboard(ctx, w, h);
    return;
  }

  if (bg.type === 'video' && bg.customVideoUrl) {
    const rec = mediaCache?.get(`bg:${bg.customVideoUrl}`) || mediaCache?.get(bg.customVideoUrl);
    const vid = rec?.element;
    if (vid && vid.readyState >= 2 && vid.videoWidth > 0) {
      const sc = Math.max(w / vid.videoWidth, h / vid.videoHeight);
      const dw = vid.videoWidth * sc;
      const dh = vid.videoHeight * sc;
      ctx.drawImage(vid, (w - dw) / 2, (h - dh) / 2, dw, dh);
      return;
    }
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  if (bg.type === 'greenscreen') {
    ctx.fillStyle = '#00ff00';
    ctx.fillRect(0, 0, w, h);
    return;
  }

  ctx.save();
  const filters = [];
  if (bg.bgBlur > 0) filters.push(`blur(${(bg.bgBlur * (Math.min(w, h) / 900)).toFixed(1)}px)`);
  if (bg.bgBrightness && bg.bgBrightness !== 100) filters.push(`brightness(${bg.bgBrightness}%)`);
  if (bg.bgContrast && bg.bgContrast !== 100) filters.push(`contrast(${bg.bgContrast}%)`);
  if (filters.length > 0) ctx.filter = filters.join(' ');

  if (bg.type === 'surface') {
    drawMinimalSurface(ctx, bg.surfaceId || 'pure-white', bg.color || null, w, h);
  } else if (bg.type === 'shader') {
    drawShaderBackdrop(ctx, bg.shaderId || 'shader-mesh-fluid', time, w, h, isExport ? 0.9 : shaderScale);
  } else if (bg.type === 'image') {
    if (bg.customImageUrl) {
      const img = getCachedImage(bg.customImageUrl);
      if (img) {
        const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = bg.color || '#111112';
        ctx.fillRect(0, 0, w, h);
      }
    } else {
      const presetId = bg.wallpaperId || 'shots-coral-violet';
      const cacheKey = `${presetId}:${Math.min(w, 1600)}x${Math.min(h, 1600)}`;
      let off = bgCanvasCache.get(cacheKey);
      if (!off) {
        off = document.createElement('canvas');
        off.width = Math.min(w, 1600);
        off.height = Math.min(h, 1600);
        renderWallpaperToCanvas(off, presetId);
        if (bgCanvasCache.size > 20) bgCanvasCache.clear();
        bgCanvasCache.set(cacheKey, off);
      }
      ctx.drawImage(off, 0, 0, w, h);
    }
  } else {
    ctx.fillStyle = bg.color || '#ffffff';
    ctx.fillRect(0, 0, w, h);
    if (bg.fade) {
      const rg = ctx.createRadialGradient(w * 0.5, h * 0.42, w * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
      rg.addColorStop(0, 'rgba(255,255,255,0.16)');
      rg.addColorStop(0.55, 'rgba(0,0,0,0)');
      rg.addColorStop(1, 'rgba(0,0,0,0.22)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, w, h);
    }
  }
  ctx.restore();

  // Optional Scene Ambient Shapes / Studio Light Beams
  if (project.sceneStyle === 'shapes') {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const g1 = ctx.createRadialGradient(w * 0.18, h * 0.22, 0, w * 0.18, h * 0.22, Math.max(w, h) * 0.36);
    g1.addColorStop(0, 'rgba(255,255,255,0.22)');
    g1.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = Math.max(1.5, Math.min(w, h) * 0.0025);
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.22, Math.min(w, h) * 0.24, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(w * 0.14, h * 0.82, Math.min(w, h) * 0.18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Optional Background Noise / Grain / Fine / Color overlay
  if (bg.noiseType && bg.noiseType !== 'none' && (bg.noiseIntensity || 0) > 0) {
    ctx.save();
    const tile = getNoiseTile(bg.noiseType === 'color');
    const pat = ctx.createPattern(tile, 'repeat');
    if (pat) {
      ctx.globalAlpha = Math.min(0.45, (bg.noiseIntensity / 100) * 0.35);
      ctx.globalCompositeOperation = 'overlay';
      const scale = bg.noiseType === 'fine' ? 0.65 : bg.noiseType === 'grain' ? 1.5 : 1.0;
      ctx.scale(scale, scale);
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, w / scale, h / scale);
    }
    ctx.restore();
  }
}

function drawRoundedPill(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

const PRO_DEMO_TYPES = new Set([
  'loupe',
  'highlight',
  'redact',
  'keystroke',
  'arrow',
  'captions',
  'chapter',
  'webcam',
  'bento',
  'chart',
  'shape',
  'svg',
  'drawn',
]);

function drawOverlayItem(ctx, ov, time, w, h, selectedOverlayId, isExport, mode, extra = {}) {
  const start = ov.startTime ?? 0;
  const dur = Math.max(0.1, ov.duration ?? 3);
  const end = start + dur;

  // In static Mockup mode, show all non-hidden overlays cleanly regardless of playhead
  const isTimeline = mode === 'timeline';
  const isPlaying = Boolean(extra.isPlaying);
  const isSelectedPaused = !isExport && !isPlaying && selectedOverlayId === ov.id;
  if (isTimeline && (time < start || time > end) && !isSelectedPaused) return null;

  const rawLocalT = isTimeline ? Math.max(0, Math.min(dur, time - start)) : dur * 0.5;
  const pausedAtEntry = isTimeline && !isPlaying && !isExport && (rawLocalT < 0.08 || time < start || time > end);
  const effectiveIsTimeline = isTimeline && !pausedAtEntry;
  const localT = effectiveIsTimeline ? rawLocalT : dur * 0.5;
  const remainT = effectiveIsTimeline ? Math.max(0, end - time) : dur * 0.5;
  const speed = Math.max(0.12, ov.speed ?? 0.55);
  const delay = ov.delay ?? 0;

  const inRaw = effectiveIsTimeline ? Math.max(0, Math.min(1, (localT - delay) / speed)) : 1;
  const outRaw = effectiveIsTimeline && ov.animateOut ? Math.max(0, Math.min(1, remainT / Math.min(speed, dur * 0.45))) : 1;
  const easedIn = evalEasing(ov.easing || 'outCubic', inRaw, ov);
  const easedOut = evalEasing('outQuad', outRaw);
  const animP = Math.min(easedIn, easedOut);

  const scaleUnit = Math.min(w, h) / 1000;
  // Support flying ANY overlay cleanly along an attached Drawn Motion Path!
  const pathOverride = evaluateAttachedPathOverride(extra.allOverlays || [], ov.id, time, effectiveIsTimeline);
  // Position keyframes (recorded by dragging an overlay with Auto-Key on):
  // the ov.animations track interpolates x/y over absolute time. It wins
  // over the static x/y but NOT over an attached motion path, and before
  // the first clip the static pose rules (see easing.js evaluateAnimationTrack).
  const keyPose = !pathOverride && Array.isArray(ov.animations) && ov.animations.length > 0
    ? evaluateAnimationTrack(
        // S1 (a): rotation / scaleX / scaleY are real keyframeable pose
        // keys. rotation is ABSOLUTE degrees (base = static ov.rotation,
        // like opacity/blur); scaleX/scaleY are FACTORS on the static
        // ov.scaleX/ov.scaleY (base = 1, same contract as `scale`).
        { x: ov.x || 0, y: ov.y || 0, rotation: ov.rotation || 0, scaleX: 1, scaleY: 1 },
        ov.animations,
        time
      )
    : null;
  const effX = pathOverride ? pathOverride.x : (keyPose ? keyPose.x : (ov.x || 0));
  const effY = pathOverride ? pathOverride.y : (keyPose ? keyPose.y : (ov.y || 0));
  // Effective rotation (absolute degrees) and non-uniform scale factors
  // for this frame. With no clips they are exactly the static values, so
  // clip-less overlays render byte-identically to before.
  const effRotation = keyPose ? (keyPose.rotation ?? (ov.rotation || 0)) : (ov.rotation || 0);
  const effScaleX = (ov.scaleX ?? 1) * (keyPose?.scaleX ?? 1);
  const effScaleY = (ov.scaleY ?? 1) * (keyPose?.scaleY ?? 1);
  const cx = w * 0.5 + (effX / 100) * w;
  const cy = h * 0.5 + (effY / 100) * h;

  if (ov.type === 'mdtbmw-rig') {
    return drawMdtbmwRig(ctx, ov, localT, dur, w, h, isExport);
  }

  if (ov.type === 'text' && ov.kineticPreset && ov.kineticPreset !== 'none') {
    const kBounds = renderKineticTextOverlay({
      ctx,
      ov,
      time,
      w,
      h,
      scaleUnit,
      cx,
      cy,
      isTimeline,
      isExport,
      isPlaying,
      selectedOverlayId,
      slideBgHex: extra.slideBgHex || '#FFFFFF',
      perfSkipBlur: Boolean(extra.perfSkipBlur),
      // Dogfood B: pass the evaluated clip-track pose so scale/opacity/
      // blur keyframes render on kinetic text (previously ignored).
      // S1 (a): rotation / scaleX / scaleY keyframes ride along too.
      keyScale: keyPose?.scale,
      keyOpacity: keyPose?.opacity,
      keyBlur: keyPose?.blur,
      keyRotation: effRotation,
      keyScaleX: effScaleX,
      keyScaleY: effScaleY,
    });
    return kBounds;
  }

  if (PRO_DEMO_TYPES.has(ov.type)) {
    // Plan 2: a decomposed entrance keys opacity on the clip track — the
    // pro branch must read it, or the fade the preset used to supply
    // (animP) would silently disappear when the entrance becomes keyframes.
    // (keyPose.scale was already read here for the same reason.)
    // Engine fix (Plan 2 re-verification, 3 Dec 2026): animP is the LEGACY
    // entrance — it must only apply when the overlay carries an EXPLICIT
    // non-'none' animation preset. The old test `ov.animation !== 'none'`
    // treated a MISSING animation field as "has an entrance", so every
    // Plan 2 shape/svg overlay (which never sets `animation`) got a hidden
    // second fade over `ov.speed` seconds on top of its clips: S3's card
    // rendered at outCubic(0.1/0.85)=0.31 instead of 1 at t=0.1, S6's
    // close-up bg at outCubic(0.2/1)=0.49 at t=3.4, and video #1's
    // clip-less quadrant backgrounds dimmed the whole stage mid-template
    // (X1: 78% at t=0.4, 66% at 0.3, 49% at 0.2 — exact outCubic matches).
    // The non-pro branch already treats undefined as 'none'
    // (`ov.animation || 'none'`), and the product's own overlay factories
    // always set `animation` explicitly, so undefined means "no entrance".
    // All 201 affected overlays are Plan 2 templates; the only other
    // population is the FIRSTBANK decorative backdrops (fillOpacity 8-32%),
    // which lose an incidental 0.55s fade-in and render at their specified
    // opacity from t=0 instead.
    const baseAlpha = Math.max(
      0,
      Math.min(1, (keyPose?.opacity ?? (ov.opacity ?? 1)) * (effectiveIsTimeline && ov.animation && ov.animation !== 'none' ? animP : 1))
    );
    const baseScale = (ov.scale ?? 1) * (keyPose?.scale ?? 1) * (effectiveIsTimeline && (ov.animation === 'pop' || ov.animation === 'zoomIn') ? 0.72 + 0.28 * animP : 1);
    // S1 (a): rotation / scaleX / scaleY keyframes on pro layers. The
    // wrapper below rotates/scales the whole layer about its centre
    // (cx, cy) — the single place rotation is applied, so pass rotation 0
    // down: shape/svg/drawn apply ov.rotation themselves and would
    // double-apply it, while the other pro layers never read ov.rotation
    // at all (rotation on a bento/chart/loupe simply did nothing before).
    // Net transform for a layer that used to rotate itself is identical
    // (T(cx,cy)·R either way); clip-less layers render as before.
    // Returned bounds stay axis-aligned, as the non-pro branch does.
    ctx.save();
    ctx.translate(cx, cy);
    if (effRotation) ctx.rotate((effRotation * Math.PI) / 180);
    if (effScaleX !== 1 || effScaleY !== 1) ctx.scale(effScaleX, effScaleY);
    ctx.translate(-cx, -cy);
    const proBounds = drawProDemoLayer({
      ctx,
      sourceCanvas: extra.sourceCanvas,
      ov: { ...ov, rotation: 0 },
      time: effectiveIsTimeline ? time : start + dur * 0.65,
      slideDuration: extra.slideDuration ?? 4,
      w,
      h,
      animP,
      animScale: baseScale,
      animAlpha: baseAlpha,
      scaleUnit,
      cx,
      cy,
      isTimeline: effectiveIsTimeline,
      isExport,
      selectedOverlayId,
      mediaCache: extra.mediaCache,
      reelProgress: extra.reelProgress ?? 0,
      zoomActive: Boolean(extra.zoomActive),
      extra,
    });
    ctx.restore();
    return proBounds;
  }

  ctx.save();
  ctx.translate(cx, cy);

  // Plan 2: an overlay keyframe clip may key `opacity` and `blur` as well
  // as x/y/scale (decomposed entrances do). A clip key is ABSOLUTE and
  // wins over the static value while the clip covers the playhead; a clip
  // that does not key it leaves the static value alone.
  let animAlpha = keyPose?.opacity ?? (ov.opacity ?? 1);
  // Plan 2: an overlay keyframe clip may also key `scale` (e.g. the title
  // growing as the camera dives into it). lerpPose already lerps any numeric
  // key, so read it out of the evaluated pose; clips without a scale key
  // leave it at 1.
  let animScale = (ov.scale ?? 1) * (keyPose?.scale ?? 1);
  let offsetX = 0;
  let offsetY = 0;
  // Plan 2: see animAlpha above — a clip-keyed blur is absolute (ov.blur
  // units), and wins over the static blur while the clip covers the
  // playhead. `blur` in keyPose only exists when a clip keys it.
  let blurPx = (keyPose && typeof keyPose.blur === 'number' ? keyPose.blur : (ov.blur || 0)) * scaleUnit * 4;

  const preset = ov.animation || 'none';
  if (effectiveIsTimeline) {
    if (preset === 'fade') {
      animAlpha *= animP;
    } else if (preset === 'fadeUp' || preset === 'rise') {
      animAlpha *= animP;
      offsetY += (1 - animP) * 48 * scaleUnit;
    } else if (preset === 'fadeDown') {
      animAlpha *= animP;
      offsetY -= (1 - animP) * 48 * scaleUnit;
    } else if (preset === 'blurIn') {
      animAlpha *= animP;
      blurPx += (1 - animP) * 18 * scaleUnit;
    } else if (preset === 'reveal') {
      animAlpha *= Math.min(1, animP * 1.4);
      offsetY += (1 - animP) * 28 * scaleUnit;
    } else if (preset === 'slide') {
      animAlpha *= animP;
      offsetX -= (1 - animP) * 90 * scaleUnit;
    } else if (preset === 'slideRight') {
      animAlpha *= animP;
      offsetX += (1 - animP) * 90 * scaleUnit;
    } else if (preset === 'shrinkIn') {
      animAlpha *= animP;
      animScale *= 1.32 - 0.32 * animP;
    } else if (preset === 'zoomOut') {
      // Plan 2 (HyperFrames clone): dolly-out reveal — the overlay starts
      // 2.5x oversized and cropped and eases down to its set scale, opaque
      // throughout (the camera flying back out of a 3D title). Driven by
      // ov.speed (entrance window) and ov.easing like the other entrances.
      animScale *= 2.5 - 1.5 * animP;
    } else if (preset === 'zoomIn' || preset === 'pop') {
      animAlpha *= animP;
      animScale *= 0.65 + 0.35 * animP;
    } else if (preset === 'cascade') {
      animAlpha *= animP;
      offsetY += (1 - animP) * 34 * scaleUnit;
    }

    // Emphasis Looping Effects (DemoPage 2.0: Wave, Shimmer, Twinkle, Pulse, Grow, Shrink)
    const emph = ov.emphasis || 'none';
    const phase = time * Math.PI * 2;
    if (emph === 'wave') {
      offsetY += Math.sin(phase * 0.9) * 14 * scaleUnit;
    } else if (emph === 'pulse') {
      animScale *= 1 + Math.sin(phase * 1.1) * 0.055;
    } else if (emph === 'twinkle') {
      animAlpha *= 0.72 + 0.28 * (0.5 + 0.5 * Math.sin(phase * 2.2));
    } else if (emph === 'grow') {
      animScale *= 1 + Math.min(0.22, localT * 0.05);
    } else if (emph === 'shrink') {
      animScale *= Math.max(0.78, 1 - localT * 0.05);
    }
  }

  // S1 (a): rotation / scaleX / scaleY keyframes. TRS order — rotate in
  // the layer frame, then scale non-uniformly along the rotated axes —
  // so a keyframed tilt keeps its local X/Y squash aligned with the
  // layer. With uniform scale this is identical to the old
  // scale-then-rotate order. The cursor branch below restores this
  // transform (it works in absolute canvas coords), so it is unaffected;
  // the callout branch newly honours rotation (it ignored ov.rotation
  // entirely before).
  ctx.translate(offsetX, offsetY);
  if (effRotation) ctx.rotate((effRotation * Math.PI) / 180);
  ctx.scale(animScale * effScaleX, animScale * effScaleY);
  ctx.globalAlpha = Math.max(0, Math.min(1, animAlpha));
  if (blurPx > 0.25) {
    ctx.filter = `blur(${blurPx.toFixed(1)}px)`;
  }

  let bounds = null;

  if (ov.type === 'cursor') {
    // Undo center translation because cursor interpolates between (startX, startY) and (endX, endY)
    ctx.restore();
    ctx.save();

    const sx = w * 0.5 + ((ov.startX ?? -20) / 100) * w;
    const sy = h * 0.5 + ((ov.startY ?? 18) / 100) * h;
    const ex = w * 0.5 + ((ov.endX ?? ov.x ?? 5) / 100) * w;
    const ey = h * 0.5 + ((ov.endY ?? ov.y ?? -3) / 100) * h;

    const clickFrac = Math.max(0.15, Math.min(0.92, ov.clickAt ?? 0.58));
    const travelDur = Math.max(0.2, dur * clickFrac);
    const travelRaw = effectiveIsTimeline ? Math.max(0, Math.min(1, localT / travelDur)) : 1;
    const travelEased = evalEasing(ov.easing || 'inOutCubic', travelRaw);

    const px = sx + (ex - sx) * travelEased;
    const py = sy + (ey - sy) * travelEased;

    const clickTime = dur * clickFrac;
    const sinceClick = effectiveIsTimeline ? localT - clickTime : 0.22;
    const rippleP = sinceClick >= 0 ? Math.min(1, sinceClick / 0.65) : -1;
    const clickPress = sinceClick >= 0 && sinceClick < 0.22 ? 1 - Math.sin((sinceClick / 0.22) * Math.PI) * 0.2 : 1;

    const fadeAlpha = isTimeline
      ? Math.min(1, localT / Math.max(0.12, ov.speed ?? 0.28)) *
        (ov.animateOut ? Math.min(1, remainT / 0.28) : 1)
      : 1;
    const curAlpha = Math.max(0, Math.min(1, (ov.opacity ?? 1) * fadeAlpha));
    const curScale = (ov.scale ?? 1) * scaleUnit * clickPress;
    const accent = ov.accentColor || '#ff0065';

    // Optional Spotlight Dimmer centered on cursor
    if (ov.spotlight && curAlpha > 0.05) {
      ctx.save();
      const spotR = Math.max(95, 195 * scaleUnit * (ov.scale ?? 1));
      const sg = ctx.createRadialGradient(px, py, spotR * 0.42, px, py, spotR * 2.1);
      sg.addColorStop(0, 'rgba(0,0,0,0)');
      sg.addColorStop(0.65, `rgba(0,0,0,${(0.32 * curAlpha).toFixed(2)})`);
      sg.addColorStop(1, `rgba(0,0,0,${(0.56 * curAlpha).toFixed(2)})`);
      ctx.fillStyle = sg;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    // Subtle motion trail in editor / timeline
    if (!isExport && selectedOverlayId === ov.id) {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 0, 225, 0.55)';
      ctx.lineWidth = Math.max(1.5, 2 * scaleUnit);
      ctx.setLineDash([6 * scaleUnit, 5 * scaleUnit]);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.fillStyle = 'rgba(255, 0, 225, 0.85)';
      ctx.beginPath();
      ctx.arc(sx, sy, 5 * scaleUnit, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Expanding glowing Click Ripple rings
    if (ov.clickRipple !== false && rippleP >= 0 && rippleP < 1) {
      ctx.save();
      const r1 = (18 + rippleP * 92) * scaleUnit * (ov.scale ?? 1);
      ctx.strokeStyle = hexToRgba(accent, (1 - rippleP) * 92 * curAlpha);
      ctx.lineWidth = Math.max(2, (5.5 - rippleP * 3.5) * scaleUnit);
      ctx.beginPath();
      ctx.arc(px, py, r1, 0, Math.PI * 2);
      ctx.stroke();

      const r2 = (8 + rippleP * 54) * scaleUnit * (ov.scale ?? 1);
      ctx.fillStyle = hexToRgba(accent, (1 - rippleP) * 34 * curAlpha);
      ctx.beginPath();
      ctx.arc(px, py, r2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Crisp macOS / Studio Pointer OR Circle Cursor
    ctx.save();
    ctx.globalAlpha = curAlpha;
    ctx.translate(px, py);
    if (ov.shadow !== false) {
      ctx.shadowColor = 'rgba(0,0,0,0.48)';
      ctx.shadowBlur = 16 * scaleUnit;
      ctx.shadowOffsetY = 6 * scaleUnit;
    }

    if (ov.cursorStyle === 'circle') {
      const r = 22 * curScale;
      ctx.fillStyle = 'rgba(255,255,255,0.88)';
      ctx.strokeStyle = accent;
      ctx.lineWidth = Math.max(2.5, 4 * curScale);
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.scale(curScale * 2.15, curScale * 2.15);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, 26);
      ctx.lineTo(6.4, 20.2);
      ctx.lineTo(10.8, 29.5);
      ctx.lineTo(14.8, 27.6);
      ctx.lineTo(10.4, 18.4);
      ctx.lineTo(18.8, 18.2);
      ctx.closePath();
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.lineWidth = 2.1;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = '#0c0c10';
      ctx.stroke();
    }
    ctx.restore();

    const hitR = Math.max(28, 44 * scaleUnit * (ov.scale ?? 1));
    bounds = { x: px - hitR * 0.5, y: py - hitR * 0.5, w: hitR * 1.4, h: hitR * 1.5 };
  } else if (ov.type === 'callout') {
    const isLight = ov.tone === 'light';
    const accent = ov.accentColor || '#129e69';
    const cardW = 318 * scaleUnit;
    const cardH = 128 * scaleUnit;
    const rad = 24 * scaleUnit;

    if (ov.shadow === true) {
      ctx.shadowColor = 'rgba(0,0,0,0.34)';
      ctx.shadowBlur = 24 * scaleUnit;
      ctx.shadowOffsetY = 10 * scaleUnit;
    }

    // Frosted Glass Card Surface
    drawRoundedPill(ctx, -cardW / 2, -cardH / 2, cardW, cardH, rad);
    const bgGrad = ctx.createLinearGradient(-cardW / 2, -cardH / 2, cardW / 2, cardH / 2);
    if (isLight) {
      bgGrad.addColorStop(0, 'rgba(255,255,255,0.92)');
      bgGrad.addColorStop(1, 'rgba(241,244,249,0.84)');
    } else {
      bgGrad.addColorStop(0, 'rgba(26,27,34,0.90)');
      bgGrad.addColorStop(1, 'rgba(12,13,18,0.84)');
    }
    ctx.fillStyle = bgGrad;
    ctx.fill();

    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = isLight ? 'rgba(0,0,0,0.09)' : 'rgba(255,255,255,0.18)';
    ctx.lineWidth = Math.max(1.2, 2 * scaleUnit);
    ctx.stroke();

    // Accent Glow Top Edge
    const topGlow = ctx.createLinearGradient(-cardW * 0.35, -cardH / 2, cardW * 0.35, -cardH / 2);
    topGlow.addColorStop(0, 'rgba(255,255,255,0)');
    topGlow.addColorStop(0.5, hexToRgba(accent, 90));
    topGlow.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = topGlow;
    ctx.lineWidth = Math.max(2, 3 * scaleUnit);
    ctx.beginPath();
    ctx.moveTo(-cardW * 0.32, -cardH / 2 + 1);
    ctx.lineTo(cardW * 0.32, -cardH / 2 + 1);
    ctx.stroke();

    const padX = 24 * scaleUnit;
    const leftX = -cardW / 2 + padX;

    // Accent Indicator Dot + Title
    ctx.fillStyle = accent;
    ctx.beginPath();
    ctx.arc(leftX + 5 * scaleUnit, -cardH * 0.2, 5.5 * scaleUnit, 0, Math.PI * 2);
    ctx.fill();

    ctx.font = `600 ${Math.max(11, 20 * scaleUnit)}px 'Inter', sans-serif`;
    ctx.fillStyle = isLight ? 'rgba(15,23,42,0.68)' : 'rgba(255,255,255,0.68)';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(ov.title || 'Monthly ARR'), leftX + 18 * scaleUnit, -cardH * 0.2);

    // Badge Pill (top right)
    if (ov.badge) {
      const bFont = Math.max(9, 15 * scaleUnit);
      ctx.font = `800 ${bFont}px 'Inter', sans-serif`;
      const bw = ctx.measureText(String(ov.badge)).width + 20 * scaleUnit;
      const bh = 28 * scaleUnit;
      const bx = cardW / 2 - padX - bw;
      const by = -cardH * 0.2 - bh / 2;
      drawRoundedPill(ctx, bx, by, bw, bh, bh / 2);
      ctx.fillStyle = hexToRgba(accent, isLight ? 16 : 24);
      ctx.fill();
      ctx.fillStyle = accent;
      ctx.textAlign = 'center';
      ctx.fillText(String(ov.badge), bx + bw / 2, by + bh / 2 + 0.5);
    }

    // Bold Tabular Metric Value
    ctx.font = `800 ${Math.max(18, 46 * scaleUnit)}px 'Archivo', 'Inter', sans-serif`;
    ctx.fillStyle = isLight ? '#09090b' : '#ffffff';
    ctx.textAlign = 'left';
    ctx.fillText(String(ov.value || '+148%'), leftX, cardH * 0.16);

    // Animated Miniature Sparkline Bars (bottom right)
    const bars = [0.38, 0.52, 0.45, 0.72, 0.88, 1.0];
    const barW = 7 * scaleUnit;
    const barGap = 4.5 * scaleUnit;
    const barsTotalW = bars.length * (barW + barGap);
    const barStartX = cardW / 2 - padX - barsTotalW + barGap;
    const barBaseY = cardH * 0.34;
    const maxBarH = 38 * scaleUnit;
    bars.forEach((b, bi) => {
      const pulse = isTimeline ? 0.92 + 0.08 * Math.sin(time * 4 + bi * 0.8) : 1;
      const bh = maxBarH * b * pulse * animP;
      const bx = barStartX + bi * (barW + barGap);
      ctx.fillStyle = bi >= bars.length - 2 ? accent : hexToRgba(accent, 42);
      drawRoundedPill(ctx, bx, barBaseY - bh, barW, Math.max(3, bh), 3 * scaleUnit);
      ctx.fill();
    });

    bounds = {
      x: cx - (cardW * animScale * effScaleX) / 2,
      y: cy - (cardH * animScale * effScaleY) / 2,
      w: cardW * animScale * effScaleX,
      h: cardH * animScale * effScaleY,
    };
  } else if (ov.type === 'image' && ov.imageUrl) {
    const img = getCachedImage(ov.imageUrl);
    const drawW = (ov.width || 240) * scaleUnit;
    const drawH = img ? drawW * (img.naturalHeight / Math.max(1, img.naturalWidth)) : drawW;
    if (img) {
      if (ov.shadow === true) {
        ctx.shadowColor = 'rgba(0,0,0,0.32)';
        ctx.shadowBlur = 20 * scaleUnit;
        ctx.shadowOffsetY = 8 * scaleUnit;
      }
      const clipId = ov.clipMask?.shapeId;
      if (clipId && clipId !== 'none') {
        const maskAnimP = isTimeline ? evalEasing('outBack', Math.min(1, localT / Math.max(0.25, speed))) : 1;
        const mw = drawW * (ov.clipMask.animateMask === 'scale-pop' ? maskAnimP : 1);
        const mh = drawH * (ov.clipMask.animateMask === 'scale-pop' ? maskAnimP : 1);
        ctx.save();
        buildClipShapePath(ctx, clipId, Math.max(8, mw), Math.max(8, mh), isTimeline ? localT : 0, (ov.cornerRadius ?? 8) * scaleUnit);
        ctx.clip();
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
        const mStrokeW = (ov.clipMask.strokeWidth ?? ov.strokeWidth ?? 0) * scaleUnit;
        if (mStrokeW > 0.2) {
          buildClipShapePath(ctx, clipId, Math.max(8, mw), Math.max(8, mh), isTimeline ? localT : 0, (ov.cornerRadius ?? 8) * scaleUnit);
          ctx.strokeStyle = ov.clipMask.strokeColor || ov.strokeColor || '#09090B';
          ctx.lineWidth = mStrokeW;
          applyStrokeDash(ctx, ov.borderStyle, ov.strokeWidth ?? 2, scaleUnit);
          ctx.stroke();
          ctx.setLineDash([]);
        }
      } else {
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        if ((ov.strokeWidth || 0) > 0) {
          ctx.shadowBlur = 0;
          ctx.strokeStyle = ov.strokeColor || '#E4E4E7';
          ctx.lineWidth = ov.strokeWidth * scaleUnit;
          applyStrokeDash(ctx, ov.borderStyle, ov.strokeWidth, scaleUnit);
          ctx.strokeRect(-drawW / 2, -drawH / 2, drawW, drawH);
          ctx.setLineDash([]);
        }
      }
    }
    bounds = { x: cx - (drawW * animScale * effScaleX) / 2, y: cy - (drawH * animScale * effScaleY) / 2, w: drawW * animScale * effScaleX, h: drawH * animScale * effScaleY };
  } else {
    const fontStack = FONT_STACK_MAP[ov.fontFamily] || "'Geist', 'Inter', sans-serif";
    // S1 (c): font floor 10 -> 1 canvas px. The 10px floor doubled
    // small-text line heights (video #6 sub rendered ~7px ink height
    // vs 5.3px ref; video #2 phone rows collided) — the specified size
    // is the size. Same 1px guard as the size-floor fix (4aae20e):
    // only zero/negative sizes are guarded against.
    const fontSize = Math.max(1, (ov.fontSize || 96) * scaleUnit);
    const weight = ov.fontWeight || 700;
    const italic = ov.italic ? 'italic ' : '';
    const lineHeight = fontSize * (ov.lineHeight || 1.15);
    const rawText = String(ov.text || 'My Text');

    ctx.font = `${italic}${weight} ${fontSize}px ${fontStack}`;
    ctx.textBaseline = 'middle';
    ctx.textAlign = ov.align || 'center';
    if ('letterSpacing' in ctx) {
      try {
        ctx.letterSpacing = `${((ov.letterSpacing || 0) * scaleUnit * 1.4).toFixed(1)}px`;
      } catch {
        // ignore unsupported browser
      }
    }

    const maxWrapPx = ov.maxWidth ? Math.max(80, ov.maxWidth * scaleUnit) : 0;
    const rawParas = rawText.split('\n');
    const lines = [];
    for (const para of rawParas) {
      if (!maxWrapPx) {
        lines.push(para);
        continue;
      }
      const words = para.split(/\s+/);
      let cur = '';
      for (const wd of words) {
        const testLine = cur ? `${cur} ${wd}` : wd;
        if (cur && ctx.measureText(testLine).width > maxWrapPx) {
          lines.push(cur);
          cur = wd;
        } else {
          cur = testLine;
        }
      }
      lines.push(cur);
    }

    let maxLineW = 0;
    const displayLines = lines.map((line, idx) => {
      if (effectiveIsTimeline && preset === 'typewriter') {
        const totalChars = rawText.length;
        const visibleChars = Math.round(totalChars * animP);
        const before = lines.slice(0, idx).join('\n').length + (idx > 0 ? 1 : 0);
        return line.slice(0, Math.max(0, visibleChars - before));
      }
      if (effectiveIsTimeline && ov.animateBy === 'word' && preset !== 'none' && animP < 0.999) {
        const words = line.split(' ');
        const shown = Math.max(1, Math.ceil(words.length * animP));
        return words.slice(0, shown).join(' ');
      }
      if (effectiveIsTimeline && ov.animateBy === 'character' && preset !== 'none' && animP < 0.999) {
        const shown = Math.max(1, Math.ceil(line.length * animP));
        return line.slice(0, shown);
      }
      return line;
    });

    displayLines.forEach((l) => {
      const m = ctx.measureText(l);
      if (m.width > maxLineW) maxLineW = m.width;
    });

    const totalH = Math.max(lineHeight, displayLines.length * lineHeight);
    const padX = fontSize * 0.46;
    const padY = fontSize * 0.24;
    const boxW = Math.max(40, maxLineW + padX * 2);
    const boxH = totalH + padY * 2;

    if ((ov.bgOpacity || 0) > 0) {
      ctx.fillStyle = hexToRgba(ov.bgColor || '#000000', ov.bgOpacity);
      drawRoundedPill(ctx, -boxW / 2, -boxH / 2, boxW, boxH, Math.min(28 * scaleUnit, boxH * 0.42));
      ctx.fill();
    }

    if (isTimeline && ov.clip && (preset === 'reveal' || preset === 'fadeUp' || preset === 'slide')) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(-boxW / 2 - 4, -boxH / 2 - 4, boxW + 8, boxH + 8);
      ctx.clip();
    }

    if (ov.shadow) {
      ctx.shadowColor = 'rgba(0,0,0,0.42)';
      ctx.shadowBlur = 18 * scaleUnit;
      ctx.shadowOffsetY = 6 * scaleUnit;
    }

    // Magic Gradient Text Fill (Siri, Aurora, Neon, Ember, Liquid Chrome, Liquid Magic) OR Solid with Auto-Contrast Guard!
    const stops = resolveMagicFillStops(ov.fillPreset, extra.slideBgHex || '#FFFFFF');
    if (stops && stops.length >= 2) {
      const shimmerShift = ov.emphasis === 'shimmer' ? Math.sin(time * 3.2) * boxW * 0.35 : 0;
      const tg = ctx.createLinearGradient(-boxW * 0.55 + shimmerShift, -boxH * 0.3, boxW * 0.55 + shimmerShift, boxH * 0.3);
      stops.forEach((col, i) => {
        tg.addColorStop(i / Math.max(1, stops.length - 1), col);
      });
      ctx.fillStyle = tg;
    } else {
      const safeHex = resolveSafeSolidInk(ov, extra.slideBgHex || '#FFFFFF');
      ctx.fillStyle = hexToRgba(safeHex, ov.colorOpacity ?? 100);
    }

    const alignX = ov.align === 'left' ? -maxLineW / 2 : ov.align === 'right' ? maxLineW / 2 : 0;

    displayLines.forEach((line, idx) => {
      const yPos = -totalH / 2 + lineHeight * (idx + 0.5);
      let lineYOffset = 0;
      if (isTimeline && (preset === 'cascade' || preset === 'fadeUp' || preset === 'rise')) {
        const staggerDelay = (ov.stagger || 0.15) * idx;
        const lp = evalEasing(ov.easing || 'outCubic', Math.max(0, Math.min(1, (localT - delay - staggerDelay) / speed)));
        lineYOffset = (1 - lp) * 28 * scaleUnit;
      }
      // S1 (b): dashed-outline text mode — hollowText skips the fill
      // (outline only); outlineStyle dashes the stroke through the shared
      // shape-stroke helper (solid/dashed/dotted, same dash lengths the
      // shape inspector uses). The dash is reset after each line so it
      // never leaks into the next layer.
      // S1 (g): inflated balloon letters — a real parametric
      // primitive (balloonText.js). The body colour is the resolved
      // solid ink (magic gradient fills stay on flat text); the edge
      // is the outline colour when one is set, else a darkened shade
      // of the body. Hollow/dashed-outline modes do not combine with
      // balloon: balloon is its own render mode.
      if (resolveBalloonParams(ov).enabled) {
        const bp = resolveBalloonParams(ov);
        drawBalloonText(ctx, line, alignX, yPos + lineYOffset, {
          fontSize,
          color: resolveSafeSolidInk(ov, extra.slideBgHex || '#FFFFFF'),
          edgeColor: (ov.strokeWidth || 0) > 0 ? ov.strokeColor || '#000000' : undefined,
          inflation: bp.inflation,
          depth: bp.depth,
          shading: bp.shading,
        });
        return;
      }
      if (!ov.hollowText) ctx.fillText(line, alignX, yPos + lineYOffset);
      // Outlined text: strokeWidth/strokeColor are overlay fields (the
      // kinetic engine supports them, but this generic 'none' path did not
      // — S4's "NOVA" is outlined white on a red card, so it needs it).
      if ((ov.strokeWidth || 0) > 0) {
        ctx.strokeStyle = ov.strokeColor || '#000000';
        ctx.lineWidth = ov.strokeWidth * scaleUnit;
        applyStrokeDash(ctx, ov.outlineStyle || 'solid', ov.strokeWidth, scaleUnit);
        ctx.strokeText(line, alignX, yPos + lineYOffset);
        ctx.setLineDash([]);
      }
    });

    if (isTimeline && ov.clip && (preset === 'reveal' || preset === 'fadeUp' || preset === 'slide')) {
      ctx.restore();
    }

    bounds = {
      x: cx - (boxW * animScale * effScaleX) / 2,
      y: cy - (boxH * animScale * effScaleY) / 2,
      w: boxW * animScale * effScaleX,
      h: boxH * animScale * effScaleY,
    };
  }

  ctx.restore();

  return bounds;
}

/**
 * Renders real-time DemoPage VFX post-processing effects (TV, VHS, Glitch, Noise, Light Leak, Particles, Glitter).
 */
function drawVfxLayer(ctx, vfx, time, w, h) {
  if (!vfx || !vfx.type || vfx.type === 'none') return;
  const intensity = Math.max(0.05, Math.min(1, (vfx.intensity ?? 50) / 100));

  ctx.save();
  if (vfx.type === 'tv' || vfx.type === 'vhs' || vfx.type === 'vhs-glitch') {
    // Crisp CRT scanlines
    const step = Math.max(3, Math.round(h / 180));
    ctx.fillStyle = `rgba(0,0,0,${(0.28 * intensity).toFixed(2)})`;
    for (let y = 0; y < h; y += step * 2) {
      ctx.fillRect(0, y, w, Math.max(1, step * 0.7));
    }
    if (vfx.type === 'vhs' || vfx.type === 'vhs-glitch') {
      // Rolling analog tracking bar + chromatic tint
      const bandY = ((time * 120) % (h + 120)) - 60;
      const g = ctx.createLinearGradient(0, bandY - 30, 0, bandY + 30);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, `rgba(255,255,255,${(0.18 * intensity).toFixed(2)})`);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, bandY - 30, w, 60);
    }
    if (vfx.type === 'vhs-glitch') {
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = `rgba(255,0,90,${(0.14 * intensity).toFixed(2)})`;
      ctx.fillRect(0, h * (0.22 + 0.1 * Math.sin(time * 9)), w, h * 0.04);
      ctx.fillStyle = `rgba(0,220,255,${(0.14 * intensity).toFixed(2)})`;
      ctx.fillRect(0, h * (0.68 + 0.08 * Math.cos(time * 11)), w, h * 0.03);
    }
  } else if (vfx.type === 'tech-glitch') {
    ctx.globalCompositeOperation = 'screen';
    for (let i = 0; i < 6; i++) {
      const y = ((i * 197 + Math.floor(time * 24) * 37) % h);
      const bh = Math.max(4, (h * 0.025) * intensity);
      ctx.fillStyle = i % 2 === 0 ? `rgba(0,255,200,${(0.18 * intensity).toFixed(2)})` : `rgba(255,0,140,${(0.18 * intensity).toFixed(2)})`;
      ctx.fillRect(0, y, w, bh);
    }
  } else if (vfx.type === 'noise') {
    const tile = getNoiseTile(false);
    const pat = ctx.createPattern(tile, 'repeat');
    if (pat) {
      ctx.globalAlpha = 0.34 * intensity;
      ctx.globalCompositeOperation = 'overlay';
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, w, h);
    }
  } else if (vfx.type === 'light-leak') {
    ctx.globalCompositeOperation = 'screen';
    const shift = Math.sin(time * 0.9) * w * 0.06;
    const g1 = ctx.createRadialGradient(w * 0.08 + shift, h * 0.14, 0, w * 0.15 + shift, h * 0.2, Math.max(w, h) * 0.56);
    g1.addColorStop(0, `rgba(255,140,50,${(0.52 * intensity).toFixed(2)})`);
    g1.addColorStop(0.5, `rgba(255,40,120,${(0.24 * intensity).toFixed(2)})`);
    g1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, w, h);

    const g2 = ctx.createRadialGradient(w * 0.92 - shift, h * 0.85, 0, w * 0.88 - shift, h * 0.82, Math.max(w, h) * 0.45);
    g2.addColorStop(0, `rgba(120,180,255,${(0.42 * intensity).toFixed(2)})`);
    g2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, w, h);
  } else if (vfx.type === 'particles' || vfx.type === 'glitter') {
    ctx.globalCompositeOperation = 'screen';
    const count = Math.round(28 + 38 * intensity);
    for (let i = 0; i < count; i++) {
      const seed = (i + 1) * 9301 + 49297;
      const rx = ((seed * 17) % 1000) / 1000;
      const ry = ((seed * 31) % 1000) / 1000;
      const px = ((rx + time * (0.025 + (i % 5) * 0.008)) % 1) * w;
      const py = ((ry - time * (0.03 + (i % 4) * 0.01) + 10) % 1) * h;
      const twinkle = 0.45 + 0.55 * Math.sin(time * 4 + i * 1.7);
      const rad = Math.max(1.5, (vfx.type === 'glitter' ? 3.5 : 5.2) * (Math.min(w, h) / 1000) * (0.6 + (i % 3) * 0.4));

      if (vfx.type === 'glitter') {
        ctx.strokeStyle = `rgba(255,255,255,${(0.85 * intensity * twinkle).toFixed(2)})`;
        ctx.lineWidth = Math.max(1, rad * 0.35);
        ctx.beginPath();
        ctx.moveTo(px - rad * 2.1, py);
        ctx.lineTo(px + rad * 2.1, py);
        ctx.moveTo(px, py - rad * 2.1);
        ctx.lineTo(px, py + rad * 2.1);
        ctx.stroke();
      } else {
        const pg = ctx.createRadialGradient(px, py, 0, px, py, rad * 2.2);
        pg.addColorStop(0, `rgba(255,255,255,${(0.72 * intensity * twinkle).toFixed(2)})`);
        pg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(px, py, rad * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  } else if (vfx.type === 'y2k-flash') {
    const pulse = Math.pow(Math.max(0, Math.sin(time * 9.5)), 8);
    ctx.globalCompositeOperation = 'screen';
    const fg = ctx.createRadialGradient(w * 0.5, h * 0.45, 0, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    fg.addColorStop(0, `rgba(255,255,255,${(0.75 * intensity * pulse).toFixed(3)})`);
    fg.addColorStop(0.5, `rgba(255,90,210,${(0.28 * intensity * pulse).toFixed(3)})`);
    fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fg;
    ctx.fillRect(0, 0, w, h);
  } else if (vfx.type === 'chromatic-impact') {
    ctx.globalCompositeOperation = 'screen';
    const edgeW = Math.max(12, w * 0.045 * intensity);
    const gl = ctx.createLinearGradient(0, 0, edgeW * 3, 0);
    gl.addColorStop(0, `rgba(255, 0, 105, ${(0.34 * intensity).toFixed(3)})`);
    gl.addColorStop(1, 'rgba(255, 0, 105, 0)');
    ctx.fillStyle = gl;
    ctx.fillRect(0, 0, edgeW * 3, h);

    const gr = ctx.createLinearGradient(w, 0, w - edgeW * 3, 0);
    gr.addColorStop(0, `rgba(0, 224, 255, ${(0.34 * intensity).toFixed(3)})`);
    gr.addColorStop(1, 'rgba(0, 224, 255, 0)');
    ctx.fillStyle = gr;
    ctx.fillRect(w - edgeW * 3, 0, edgeW * 3, h);
  } else if (vfx.type === 'velocity-smear') {
    ctx.globalCompositeOperation = 'screen';
    const count = 12;
    for (let i = 0; i < count; i++) {
      const y = ((i + 0.5) / count) * h + Math.sin(time * 12 + i) * 14;
      const bandW = w * (0.35 + 0.4 * ((i * 37) % 10) / 10);
      const sx = (((time * 900 + i * 210) % (w + bandW)) - bandW);
      const lg = ctx.createLinearGradient(sx, y, sx + bandW, y);
      lg.addColorStop(0, 'rgba(255,255,255,0)');
      lg.addColorStop(0.5, `rgba(255,255,255,${(0.14 * intensity).toFixed(3)})`);
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = lg;
      ctx.fillRect(sx, y, bandW, Math.max(2, h * 0.008));
    }
  } else if (vfx.type === 'film-halation') {
    ctx.globalCompositeOperation = 'screen';
    const hg = ctx.createRadialGradient(w * 0.5, h * 0.45, Math.min(w, h) * 0.14, w * 0.5, h * 0.5, Math.max(w, h) * 0.68);
    hg.addColorStop(0, `rgba(255, 118, 46, ${(0.22 * intensity).toFixed(3)})`);
    hg.addColorStop(0.55, `rgba(255, 42, 76, ${(0.14 * intensity).toFixed(3)})`);
    hg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, 0, w, h);
  } else if (vfx.type === 'anamorphic-flare') {
    ctx.globalCompositeOperation = 'screen';
    const fy = h * (0.38 + Math.sin(time * 1.1) * 0.06);
    const fh = Math.max(10, h * 0.045 * intensity);
    const ag = ctx.createLinearGradient(0, fy, w, fy);
    ag.addColorStop(0, 'rgba(56, 189, 248, 0)');
    ag.addColorStop(0.28, `rgba(56, 189, 248, ${(0.34 * intensity).toFixed(3)})`);
    ag.addColorStop(0.5, `rgba(255, 255, 255, ${(0.56 * intensity).toFixed(3)})`);
    ag.addColorStop(0.72, `rgba(129, 140, 248, ${(0.34 * intensity).toFixed(3)})`);
    ag.addColorStop(1, 'rgba(129, 140, 248, 0)');
    ctx.fillStyle = ag;
    ctx.fillRect(0, fy - fh / 2, w, fh);
  }
  ctx.restore();
}

/**
 * Renders optional user-customized Brand Watermark (OFF by default — zero forced branding!).
 */
function drawCustomWatermark(ctx, wm, w, h) {
  if (!wm || !wm.enabled || !wm.text) return;
  const unit = Math.min(w, h) / 1000;
  const fontSize = Math.max(12, ((wm.size ?? 80) / 100) * 32 * unit);
  const inset = Math.max(12, ((wm.inset ?? 5) / 100) * Math.min(w, h) * 0.55);

  ctx.save();
  ctx.font = `700 ${fontSize}px Inter, sans-serif`;
  const textW = ctx.measureText(wm.text).width;
  const padX = fontSize * 0.65;
  const padY = fontSize * 0.42;
  const boxW = textW + padX * 2;
  const boxH = fontSize + padY * 2;

  const pos = wm.position || 'bottom-right';
  let x = w - inset - boxW;
  let y = h - inset - boxH;
  if (pos.includes('left')) x = inset;
  if (pos.includes('center-x')) x = (w - boxW) / 2;
  if (pos.includes('top')) y = inset;
  if (pos.includes('middle')) y = (h - boxH) / 2;

  const isLight = wm.tone !== 'dark';
  if (wm.style === 'glass' || wm.style === 'badge') {
    ctx.fillStyle =
      wm.style === 'glass'
        ? isLight
          ? 'rgba(255,255,255,0.2)'
          : 'rgba(12,12,16,0.52)'
        : isLight
          ? 'rgba(255,255,255,0.92)'
          : 'rgba(16,16,20,0.92)';
    drawRoundedPill(ctx, x, y, boxW, boxH, boxH / 2);
    ctx.fill();
    ctx.strokeStyle = isLight ? 'rgba(255,255,255,0.35)' : 'rgba(255,255,255,0.14)';
    ctx.lineWidth = Math.max(1, unit * 1.4);
    ctx.stroke();
  }

  if (wm.style === 'shadow') {
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 14 * unit;
  }

  ctx.fillStyle =
    wm.style === 'badge'
      ? isLight
        ? '#0a0a0b'
        : '#ffffff'
      : isLight
        ? 'rgba(255,255,255,0.92)'
        : 'rgba(18,18,22,0.88)';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'center';
  ctx.fillText(wm.text, x + boxW / 2, y + boxH / 2);
  ctx.restore();
}

export function renderCompositeFrame({
  targetCanvas,
  engine,
  project,
  time,
  width,
  height,
  mediaCache,
  selectedDeviceUid = null,
  selectedOverlayId = null,
  snapGuides = null,
  reelProgress = 0,
  isExport = false,
  isPlaying = false,
  perfSkipBlur = false,
  shaderScale = 0.5,
  activeStroke = null,
}) {
  if (targetCanvas.width !== width || targetCanvas.height !== height) {
    targetCanvas.width = width;
    targetCanvas.height = height;
  }
  const ctx = targetCanvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);

  // 1. Background Layer (+ GLSL Shader / Noise / Filter / Scene Shapes / Video)
  drawBackground(ctx, project, width, height, isExport, time, shaderScale, mediaCache);

  const overlays = project.overlays || [];
  const overlayBounds = new Map();
  // Drop retained bounds for overlays that no longer exist in the project.
  if (lastKnownOverlayBounds.size > 0) {
    const liveIds = new Set(overlays.map((ov) => ov.id));
    for (const id of lastKnownOverlayBounds.keys()) {
      if (!liveIds.has(id)) lastKnownOverlayBounds.delete(id);
    }
  }
  // Records fresh bounds, retaining them for later; when an overlay draws
  // nothing this frame (outside its time range) a SELECTED overlay keeps its
  // last-known bounds so it stays selectable at any time, playing or paused.
  // Unselected out-of-range overlays keep no bounds (they are not visible).
  // Bounds are deliberately NOT recomputed by drawing out-of-range — that
  // would paint an overlay at a time when it must be invisible.
  const recordOverlayBounds = (ov, b) => {
    if (b) {
      overlayBounds.set(ov.id, b);
      lastKnownOverlayBounds.set(ov.id, b);
    } else if (selectedOverlayId && selectedOverlayId === ov.id) {
      const last = lastKnownOverlayBounds.get(ov.id);
      if (last) overlayBounds.set(ov.id, last);
    }
  };
  const mode = project.mode || 'mockup';
  const zoomState = evaluateScreenZoom(project.screenZooms || [], time);
  const extraCtx = {
    sourceCanvas: targetCanvas,
    mediaCache,
    slideDuration: project.duration || 4,
    reelProgress,
    zoomActive: zoomState.active,
    isPlaying: isExport ? true : Boolean(isPlaying),
    perfSkipBlur: isExport ? false : perfSkipBlur,
    allOverlays: overlays,
    getCachedImageFn: getCachedImage,
    slideBgHex: estimateSlideBackdropHex(project),
  };

  // 2. Overlays BEHIND 3D devices
  for (const ov of overlays) {
    if (ov.behind && !ov.hidden) {
      const b = drawOverlayItem(ctx, ov, time, width, height, selectedOverlayId, isExport, mode, extraCtx);
      recordOverlayBounds(ov, b);
    }
  }

  // 3. Three.js 3D WebGL Layer (+ Optical Depth of Field Blur)
  if (!project.hideDevices && engine) {
    const webglCanvas = engine.render(project, time, width, height, mediaCache, selectedDeviceUid, isExport);
    if (project.camera?.dof) {
      ctx.save();
      ctx.filter = `blur(${Math.max(4, Math.round(Math.min(width, height) * 0.0085))}px)`;
      ctx.drawImage(webglCanvas, 0, 0, width, height);
      ctx.restore();

      ctx.save();
      ctx.beginPath();
      ctx.ellipse(width * 0.5, height * 0.5, width * 0.36, height * 0.38, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.drawImage(webglCanvas, 0, 0, width, height);
      ctx.restore();

      const vig = ctx.createRadialGradient(
        width * 0.5,
        height * 0.5,
        Math.min(width, height) * 0.28,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.72
      );
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.18)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, width, height);
    } else {
      ctx.drawImage(webglCanvas, 0, 0, width, height);
    }
  }

  // 4. Overlays IN FRONT OF 3D devices
  for (const ov of overlays) {
    if (!ov.behind && !ov.hidden) {
      const b = drawOverlayItem(ctx, ov, time, width, height, selectedOverlayId, isExport, mode, extraCtx);
      recordOverlayBounds(ov, b);
    }
  }

  // 5. Real-time VFX Layer (TV, VHS, Light Leak, Glitch, Particles, Glitter, Noise)
  drawVfxLayer(ctx, project.vfx, time, width, height);

  // 6. Optional User Custom Watermark (OFF by default)
  drawCustomWatermark(ctx, project.watermark, width, height);

  // 7. Live Magnetic Center Snap Guides (Preview Only)
  if (!isExport && snapGuides && (snapGuides.snapX || snapGuides.snapY)) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 0, 225, 0.82)';
    ctx.lineWidth = Math.max(1, Math.min(width, height) * 0.0018);
    ctx.setLineDash([6, 5]);
    if (snapGuides.snapX) {
      ctx.beginPath();
      ctx.moveTo(width * 0.5, 0);
      ctx.lineTo(width * 0.5, height);
      ctx.stroke();
    }
    if (snapGuides.snapY) {
      ctx.beginPath();
      ctx.moveTo(0, height * 0.5);
      ctx.lineTo(width, height * 0.5);
      ctx.stroke();
    }
    if (snapGuides.snapX && snapGuides.snapY) {
      ctx.setLineDash([]);
      ctx.fillStyle = '#ff00e1';
      ctx.beginPath();
      ctx.arc(width * 0.5, height * 0.5, Math.max(4, Math.min(width, height) * 0.006), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 8. Live In-Progress Draw-to-Animate Preview Stroke
  if (!isExport && activeStroke && Array.isArray(activeStroke.points) && activeStroke.points.length >= 2) {
    ctx.save();
    ctx.strokeStyle = activeStroke.color || '#FF0065';
    ctx.lineWidth = Math.max(2, (activeStroke.width || 3) * (Math.min(width, height) / 1000));
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    activeStroke.points.forEach((p, idx) => {
      const px = width * 0.5 + (p.x / 100) * width;
      const py = height * 0.5 + (p.y / 100) * height;
      if (idx === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    });
    ctx.stroke();
    ctx.restore();
  }

  return overlayBounds;
}

/**
 * Renders a smooth transition between two slides (Crossfade, Zoom Morph, Slide Left, Slide Up, Whip Blur).
 */
export function renderTransitionedFrame({
  targetCanvas,
  engine,
  fromSlide,
  toSlide,
  fromTime,
  toTime,
  progress,
  transitionType = 'crossfade',
  width,
  height,
  mediaCache,
  isExport = false,
}) {
  if (targetCanvas.width !== width || targetCanvas.height !== height) {
    targetCanvas.width = width;
    targetCanvas.height = height;
  }
  const p = Math.max(0, Math.min(1, progress));
  if (transitionType === 'none' || p >= 0.999) {
    return renderCompositeFrame({ targetCanvas, engine, project: toSlide, time: toTime, width, height, mediaCache, isExport });
  }
  if (p <= 0.001) {
    return renderCompositeFrame({ targetCanvas, engine, project: fromSlide, time: fromTime, width, height, mediaCache, isExport });
  }

  transCanvasA = ensureOffscreen(transCanvasA, width, height);
  transCanvasB = ensureOffscreen(transCanvasB, width, height);

  const boundsA = renderCompositeFrame({ targetCanvas: transCanvasA, engine, project: fromSlide, time: fromTime, width, height, mediaCache, isExport: true });
  const boundsB = renderCompositeFrame({ targetCanvas: transCanvasB, engine, project: toSlide, time: toTime, width, height, mediaCache, isExport: true });

  const ctx = targetCanvas.getContext('2d');
  ctx.clearRect(0, 0, width, height);
  const eased = evalEasing('inOutCubic', p);

  ctx.save();
  if (transitionType === 'slideLeft') {
    const dx = eased * width;
    ctx.drawImage(transCanvasA, -dx, 0, width, height);
    ctx.drawImage(transCanvasB, width - dx, 0, width, height);
  } else if (transitionType === 'slideUp') {
    const dy = eased * height;
    ctx.drawImage(transCanvasA, 0, -dy, width, height);
    ctx.drawImage(transCanvasB, 0, height - dy, width, height);
  } else if (transitionType === 'zoomMorph') {
    const sA = 1 + eased * 0.14;
    ctx.globalAlpha = 1 - eased;
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(sA, sA);
    ctx.drawImage(transCanvasA, -width * 0.5, -height * 0.5, width, height);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    const sB = 0.88 + eased * 0.12;
    ctx.globalAlpha = eased;
    ctx.translate(width * 0.5, height * 0.5);
    ctx.scale(sB, sB);
    ctx.drawImage(transCanvasB, -width * 0.5, -height * 0.5, width, height);
  } else if (transitionType === 'whipBlur') {
    const dx = eased * width;
    const blurAmt = Math.sin(p * Math.PI) * Math.max(6, Math.round(width * 0.012));
    if (blurAmt > 0.5) ctx.filter = `blur(${blurAmt.toFixed(1)}px)`;
    ctx.drawImage(transCanvasA, -dx, 0, width, height);
    ctx.drawImage(transCanvasB, width - dx, 0, width, height);
  } else {
    // Default Crossfade
    ctx.globalAlpha = 1;
    ctx.drawImage(transCanvasA, 0, 0, width, height);
    ctx.globalAlpha = eased;
    ctx.drawImage(transCanvasB, 0, 0, width, height);
  }
  ctx.restore();
  // Mid-transition BOTH slides are visible, so the hit-test bounds must be
  // the UNION of both renders. The module-level lastKnownOverlayBounds
  // cannot supply it: the slide-B render runs renderCompositeFrame's
  // stale-bounds cleanup, which drops slide-A overlays (they are not in
  // B's overlay list) — so the union is built from the two renders' own
  // return values. The incoming slide wins where both slides have an
  // overlay with the same id. (StudioView.jsx:741 also had to stop wiping
  // its own ref to an empty Map here — it now keeps this return value.)
  const merged = new Map(boundsA);
  for (const [id, b] of boundsB) merged.set(id, b);
  return merged;
}

let mblurSampleCanvas = null;

/**
 * Multi-Sample Temporal Velocity Motion Blur renderer for cinema-grade export on fast 3D sweeps/spins.
 */
export function renderMotionBlurredFrame({
  targetCanvas,
  engine,
  project,
  time,
  fps = 30,
  shutterAngle = 180,
  samples = 3,
  width,
  height,
  mediaCache,
  reelProgress = 0,
}) {
  const n = Math.max(1, Math.min(6, Math.round(samples)));
  if (n <= 1) {
    return renderCompositeFrame({
      targetCanvas,
      engine,
      project,
      time,
      width,
      height,
      mediaCache,
      reelProgress,
      isExport: true,
    });
  }
  if (targetCanvas.width !== width || targetCanvas.height !== height) {
    targetCanvas.width = width;
    targetCanvas.height = height;
  }
  mblurSampleCanvas = ensureOffscreen(mblurSampleCanvas, width, height);
  const outCtx = targetCanvas.getContext('2d');
  outCtx.clearRect(0, 0, width, height);

  const frameDur = 1 / Math.max(10, fps);
  const shutterDur = frameDur * Math.max(0.1, Math.min(1, shutterAngle / 360));
  const maxDur = Math.max(0.2, project.duration || 4);

  for (let i = 0; i < n; i++) {
    const frac = n === 1 ? 0 : i / (n - 1) - 0.5;
    const sampleT = Math.max(0, Math.min(maxDur, time + frac * shutterDur));
    renderCompositeFrame({
      targetCanvas: mblurSampleCanvas,
      engine,
      project,
      time: sampleT,
      width,
      height,
      mediaCache,
      reelProgress,
      isExport: true,
    });
    outCtx.save();
    // NOTE: 1/(i+1) is deliberate, NOT a bug — do not "fix" to 1/n.
    // drawImage uses source-over compositing, so each pass blends over
    // the previous ones: the effective weight of sample i is
    // alpha_i * prod(1 - alpha_j, j>i). With alpha_i = 1/(i+1) that is
    // exactly 1/n for every sample (running average), final alpha 1.
    // Probe-verified 4 Dec 2026 (W4): n=3 blurred frame mean effective
    // brightness 65.54 vs unblurred 65.55, alpha 255, first/last-sample
    // pixels symmetric (127/128). A naive 1/n change instead gives
    // alpha 180, mean 46.26 (~29% darker) and a last-sample-biased blur.
    outCtx.globalAlpha = 1 / (i + 1);
    outCtx.drawImage(mblurSampleCanvas, 0, 0, width, height);
    outCtx.restore();
  }
  return new Map();
}

export function renderSnapshotDataUrl({ engine, project, time, width, height, mediaCache, format = 'png' }) {
  const outCanvas = document.createElement('canvas');
  outCanvas.width = width;
  outCanvas.height = height;
  renderCompositeFrame({
    targetCanvas: outCanvas,
    engine,
    project,
    time,
    width,
    height,
    mediaCache,
    isExport: true,
  });
  const mime = format === 'jpeg' ? 'image/jpeg' : format === 'webp' ? 'image/webp' : 'image/png';
  const quality = format === 'png' ? undefined : 0.94;
  const dataUrl = outCanvas.toDataURL(mime, quality);
  const approxBytes = Math.round((dataUrl.length * 3) / 4);
  return { dataUrl, canvas: outCanvas, mime, ext: format === 'jpeg' ? 'jpg' : format, width, height, bytes: approxBytes };
}

export async function copySnapshotToClipboard({ engine, project, time, width, height, mediaCache }) {
  const snap = renderSnapshotDataUrl({ engine, project, time, width, height, mediaCache, format: 'png' });
  const blob = await new Promise((resolve) => snap.canvas.toBlob(resolve, 'image/png'));
  if (!blob || !navigator.clipboard?.write) {
    throw new Error('Clipboard image copy unavailable in this browser context');
  }
  await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
  return snap;
}

export function triggerBlobDownload(blobOrDataUrl, filename) {
  const a = document.createElement('a');
  let revokeUrl = null;
  if (typeof blobOrDataUrl === 'string') {
    a.href = blobOrDataUrl;
  } else {
    revokeUrl = URL.createObjectURL(blobOrDataUrl);
    a.href = revokeUrl;
  }
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  if (revokeUrl) {
    setTimeout(() => URL.revokeObjectURL(revokeUrl), 5000);
  }
}

export function pickSupportedVideoMime() {
  const candidates = [
    { mime: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4', label: 'MP4 (H.264)' },
    { mime: 'video/mp4', ext: 'mp4', label: 'MP4' },
    { mime: 'video/webm;codecs=vp9', ext: 'webm', label: 'WebM (VP9)' },
    { mime: 'video/webm;codecs=vp8', ext: 'webm', label: 'WebM (VP8)' },
    { mime: 'video/webm', ext: 'webm', label: 'WebM' },
  ];
  if (typeof MediaRecorder === 'undefined') return null;
  for (const c of candidates) {
    if (MediaRecorder.isTypeSupported(c.mime)) return c;
  }
  return null;
}

export async function exportStudioVideo({
  engine,
  project,
  slides = null,
  width,
  height,
  fps = 30,
  quality = 'high',
  mediaCache,
  onProgress,
  signal,
}) {
  const codec = pickSupportedVideoMime();
  if (!codec) {
    throw new Error('This browser does not support client-side MediaRecorder video export.');
  }

  const bitrates = {
    veryLow: 1_500_000,
    low: 3_500_000,
    medium: 6_500_000,
    high: 12_000_000,
    veryHigh: 22_000_000,
  };
  const videoBitsPerSecond = bitrates[quality] || bitrates.high;

  const exportCanvas = document.createElement('canvas');
  exportCanvas.width = width;
  exportCanvas.height = height;

  const exportSlides = (Array.isArray(slides) && slides.length > 0 ? slides : [project]).map((s) => ({
    ...s,
    mode: 'timeline',
  }));

  // Build cumulative slide timeline segments with transitions
  const segments = [];
  let cursor = 0;
  exportSlides.forEach((sl, idx) => {
    const dur = Math.max(0.5, sl.duration || 4);
    const transType = idx < exportSlides.length - 1 ? sl.transition?.type || 'crossfade' : 'none';
    const transDur =
      transType !== 'none' && idx < exportSlides.length - 1
        ? Math.min(dur * 0.4, Math.max(0.15, sl.transition?.duration ?? 0.45))
        : 0;
    segments.push({ slide: sl, start: cursor, end: cursor + dur, duration: dur, transType, transDur });
    cursor += dur;
  });
  const totalDuration = Math.max(0.5, cursor);

  // Optional Web Audio mixing for any unmuted audio tracks across exported slides
  let audioCtx = null;
  const audioSources = [];
  const videoStream = exportCanvas.captureStream(fps);
  // Headless / software rendering never presents this offscreen canvas, so
  // captureStream() on its own records the first frame frozen for the whole
  // export. The track is asked for a fresh frame after every draw below.
  const videoTrack = videoStream.getVideoTracks()[0];
  let recordStream = videoStream;

  const activeAudioItems = [];
  segments.forEach((seg) => {
    (seg.slide.audioTracks || []).forEach((tr) => {
      if (!tr.muted && tr.url) {
        activeAudioItems.push({ url: tr.url, offsetSec: seg.start, durSec: seg.duration });
      }
    });
  });

  if (activeAudioItems.length > 0 && typeof AudioContext !== 'undefined') {
    try {
      audioCtx = new AudioContext();
      const dest = audioCtx.createMediaStreamDestination();
      const baseStart = audioCtx.currentTime + 0.05;
      let attached = 0;
      for (const item of activeAudioItems) {
        try {
          const res = await fetch(item.url);
          const arr = await res.arrayBuffer();
          const buf = await audioCtx.decodeAudioData(arr);
          const src = audioCtx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          src.connect(dest);
          src.start(baseStart + item.offsetSec, 0, item.durSec);
          audioSources.push(src);
          attached++;
        } catch {
          // Ignore individual undecodable audio files
        }
      }
      if (attached > 0 && dest.stream.getAudioTracks().length > 0) {
        recordStream = new MediaStream([...videoStream.getVideoTracks(), ...dest.stream.getAudioTracks()]);
      } else {
        await audioCtx.close().catch(() => {});
        audioCtx = null;
      }
    } catch {
      if (audioCtx) await audioCtx.close().catch(() => {});
      audioCtx = null;
      recordStream = videoStream;
    }
  }

  const cleanupAudio = () => {
    audioSources.forEach((s) => {
      try {
        s.stop();
      } catch {
        // ignore
      }
    });
    if (audioCtx) {
      audioCtx.close().catch(() => {});
      audioCtx = null;
    }
  };

  const chunks = [];
  let recorder;
  try {
    recorder = new MediaRecorder(recordStream, { mimeType: codec.mime, videoBitsPerSecond });
  } catch {
    cleanupAudio();
    recorder = new MediaRecorder(videoStream, { mimeType: codec.mime, videoBitsPerSecond });
  }

  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const totalFrames = Math.max(15, Math.ceil(totalDuration * fps));
  const frameIntervalMs = 1000 / fps;

  const donePromise = new Promise((resolve, reject) => {
    recorder.onstop = () => {
      cleanupAudio();
      const blob = new Blob(chunks, { type: codec.mime });
      resolve({ blob, ext: codec.ext, label: codec.label, width, height, slideCount: exportSlides.length });
    };
    recorder.onerror = (err) => {
      cleanupAudio();
      reject(err);
    };
  });

  recorder.start(120);

  for (let i = 0; i <= totalFrames; i++) {
    if (signal?.aborted) {
      recorder.stop();
      throw new DOMException('Export cancelled', 'AbortError');
    }
    const globalT = Math.min(totalDuration, (i / totalFrames) * totalDuration);
    let segIdx = segments.findIndex((s) => globalT >= s.start && globalT <= s.end);
    if (segIdx < 0) segIdx = segments.length - 1;
    const seg = segments[segIdx];
    const localT = Math.max(0, Math.min(seg.duration, globalT - seg.start));
    const nextSeg = segments[segIdx + 1];

    if (nextSeg && seg.transDur > 0 && localT >= seg.duration - seg.transDur) {
      const tp = (localT - (seg.duration - seg.transDur)) / Math.max(0.01, seg.transDur);
      renderTransitionedFrame({
        targetCanvas: exportCanvas,
        engine,
        fromSlide: seg.slide,
        toSlide: nextSeg.slide,
        fromTime: localT,
        toTime: Math.min(nextSeg.duration, tp * seg.transDur),
        progress: tp,
        transitionType: seg.transType,
        width,
        height,
        mediaCache,
        isExport: true,
      });
    } else {
      renderCompositeFrame({
        targetCanvas: exportCanvas,
        engine,
        project: seg.slide,
        time: localT,
        width,
        height,
        mediaCache,
        isExport: true,
      });
    }

    if (onProgress) onProgress(Math.min(0.99, i / totalFrames), i, totalFrames);
    videoTrack?.requestFrame?.();
    await new Promise((r) => setTimeout(r, Math.max(12, Math.round(frameIntervalMs * 0.72))));
  }

  recorder.stop();
  const result = await donePromise;
  if (onProgress) onProgress(1, totalFrames, totalFrames);
  return result;
}




