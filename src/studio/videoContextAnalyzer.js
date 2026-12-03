/**
 * LvnRotate v6.0 — 100% Zero-AI Local Computer Vision & Audio Video-to-Overlay Analyzer
 *
 * Inspects any uploaded raw video entirely in-browser (no cloud, no AI, no training data)
 * using downscaled 160x90 Canvas2D frames + WebAudio RMS energy envelopes:
 *   1. Scene-cut detection (16-bin luma histogram L1 delta + mean luma jump)
 *   2. 3x3 Surface Luminance & Sobel Edge-Density map (finds cleanest non-blocking safe zones!)
 *   3. Tilted Bright-Paper 4-Corner Quad Detector (auto-places hollow yellow paper-trace + sparks!)
 *   4. Centered-Phone / Prototype Framing Detector (auto-places flanking prototype-rails!)
 *   5. Adaptive Contrast Surface Mode (Light ink on bright desk, White/Smoked-Glass on dark UI, Hollow Yellow on chapters)
 */

import {
  normalizeProject,
  normalizeSlide,
  createDefaultMdtbmwRigOverlay,
  createDefaultTextOverlay,
  makeId,
} from './projectStore';
import { buildProjectDesignSystem } from '../data/designSystemsRegistry';
import { analyzeScriptWithHighlights } from './mdtbmwScriptCompiler';
import { MDTBMW_RIG_MAP } from './mdtbmwRigRenderer';

const SAFE_PERIMETER_CELLS = [
  { idx: 0, name: 'top-left', x: -33, y: -35, align: 'left' },
  { idx: 1, name: 'top-center', x: 0, y: -37, align: 'center' },
  { idx: 2, name: 'top-right', x: 33, y: -35, align: 'right' },
  { idx: 6, name: 'bottom-left', x: -33, y: 35, align: 'left' },
  { idx: 7, name: 'bottom-center', x: 0, y: 37, align: 'center' },
  { idx: 8, name: 'bottom-right', x: 33, y: 35, align: 'right' },
];

/**
 * Pure-JS 4-corner extremal bright-quad detector on a grayscale buffer [0..255].
 * Detects a tilted sheet of bright sketching paper resting on a darker desk/background.
 */
export function findBrightQuadFromGray(gray, w, h, threshold = 178) {
  if (!gray || w < 16 || h < 16) return null;
  const total = w * h;
  let brightCount = 0;
  let borderBright = 0;
  let borderTotal = 0;

  let minSum = Infinity;
  let maxSum = -Infinity;
  let minDiff = Infinity;
  let maxDiff = -Infinity;
  let tl = null;
  let br = null;
  let tr = null;
  let bl = null;

  const padX = Math.max(2, Math.floor(w * 0.04));
  const padY = Math.max(2, Math.floor(h * 0.04));

  for (let y = 0; y < h; y++) {
    const rowOff = y * w;
    const isBorderY = y < padY || y >= h - padY;
    for (let x = 0; x < w; x++) {
      const v = gray[rowOff + x];
      const isBorder = isBorderY || x < padX || x >= w - padX;
      if (isBorder) {
        borderTotal++;
        if (v >= threshold) borderBright++;
      }
      if (v >= threshold) {
        brightCount++;
        const s = x + y;
        const d = x - y;
        if (s < minSum) { minSum = s; tl = [x, y]; }
        if (s > maxSum) { maxSum = s; br = [x, y]; }
        if (d > maxDiff) { maxDiff = d; tr = [x, y]; }
        if (d < minDiff) { minDiff = d; bl = [x, y]; }
      }
    }
  }

  const areaFrac = brightCount / total;
  const borderBrightFrac = borderBright / Math.max(1, borderTotal);
  // A distinct bright paper sheet occupies 10%..68% of the frame and doesn't flood all 4 screen edges
  if (areaFrac < 0.1 || areaFrac > 0.68 || borderBrightFrac > 0.45 || !tl || !tr || !br || !bl) {
    return null;
  }

  // Ensure quad has sensible width & height
  const quadW = Math.max(tr[0], br[0]) - Math.min(tl[0], bl[0]);
  const quadH = Math.max(bl[1], br[1]) - Math.min(tl[1], tr[1]);
  if (quadW < w * 0.22 || quadH < h * 0.22) return null;

  return [
    [Number((tl[0] / w).toFixed(3)), Number((tl[1] / h).toFixed(3))],
    [Number((tr[0] / w).toFixed(3)), Number((tr[1] / h).toFixed(3))],
    [Number((br[0] / w).toFixed(3)), Number((br[1] / h).toFixed(3))],
    [Number((bl[0] / w).toFixed(3)), Number((bl[1] / h).toFixed(3))],
  ];
}

/**
 * Pure-JS frame metric extractor from RGBA pixel array (ImageData.data).
 * Computes global mean luminance, 16-bin normalized histogram, 3x3 luminance grid,
 * 3x3 Sobel gradient edge-density grid, and optional bright-paper quad.
 */
export function extractFrameMetricsFromRgba(rgba, w, h, time = 0) {
  const total = w * h;
  const gray = new Uint8Array(total);
  const hist16 = new Float32Array(16);
  const gridLumaSum = new Float64Array(9);
  const gridLumaCount = new Uint32Array(9);
  const gridEdgeSum = new Float64Array(9);
  const gridEdgeCount = new Uint32Array(9);

  let lumaSum = 0;
  for (let y = 0; y < h; y++) {
    const gy = Math.min(2, Math.floor((y * 3) / h));
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const o = idx * 4;
      const lum = Math.round(0.2126 * rgba[o] + 0.7152 * rgba[o + 1] + 0.0722 * rgba[o + 2]);
      gray[idx] = lum;
      lumaSum += lum;
      hist16[Math.min(15, lum >> 4)] += 1;

      const gx = Math.min(2, Math.floor((x * 3) / w));
      const cell = gy * 3 + gx;
      gridLumaSum[cell] += lum;
      gridLumaCount[cell] += 1;
    }
  }

  for (let b = 0; b < 16; b++) hist16[b] /= Math.max(1, total);

  // Fast 3x3 Sobel edge magnitude inside interior pixels
  for (let y = 1; y < h - 1; y++) {
    const gy = Math.min(2, Math.floor((y * 3) / h));
    for (let x = 1; x < w - 1; x++) {
      const tl = gray[(y - 1) * w + (x - 1)];
      const tc = gray[(y - 1) * w + x];
      const tr = gray[(y - 1) * w + (x + 1)];
      const ml = gray[y * w + (x - 1)];
      const mr = gray[y * w + (x + 1)];
      const bl = gray[(y + 1) * w + (x - 1)];
      const bc = gray[(y + 1) * w + x];
      const br = gray[(y + 1) * w + (x + 1)];

      const sx = -tl + tr - 2 * ml + 2 * mr - bl + br;
      const sy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      const mag = Math.min(255, Math.hypot(sx, sy) * 0.25);

      const gx = Math.min(2, Math.floor((x * 3) / w));
      const cell = gy * 3 + gx;
      gridEdgeSum[cell] += mag;
      gridEdgeCount[cell] += 1;
    }
  }

  const gridLuma9 = Array.from({ length: 9 }, (_, i) => Number((gridLumaSum[i] / Math.max(1, gridLumaCount[i])).toFixed(1)));
  const gridEdge9 = Array.from({ length: 9 }, (_, i) => Number((gridEdgeSum[i] / Math.max(1, gridEdgeCount[i])).toFixed(1)));
  const meanLuma = Number((lumaSum / Math.max(1, total)).toFixed(1));
  const brightQuad = findBrightQuadFromGray(gray, w, h, 178);

  return {
    time: Number(time.toFixed(2)),
    meanLuma,
    hist16: Array.from(hist16),
    gridLuma9,
    gridEdge9,
    brightQuad,
  };
}

/**
 * Pure-JS scene-cut detector from an ordered series of frame metrics.
 */
export function detectSceneCutsFromMetrics(samples = [], options = {}) {
  if (!samples || samples.length === 0) return [];
  const histThreshold = options.histThreshold ?? 0.42;
  const lumaThreshold = options.lumaThreshold ?? 36;
  const minSceneDuration = options.minSceneDuration ?? 1.25;

  const cutIndices = [0];
  let lastCutTime = samples[0].time ?? 0;

  for (let i = 1; i < samples.length; i++) {
    const prev = samples[i - 1];
    const cur = samples[i];
    const dt = (cur.time ?? i * 0.5) - lastCutTime;
    if (dt < minSceneDuration) continue;

    let histL1 = 0;
    const hA = prev.hist16 || [];
    const hB = cur.hist16 || [];
    for (let b = 0; b < Math.min(hA.length, hB.length); b++) {
      histL1 += Math.abs(hA[b] - hB[b]);
    }
    const lumaJump = Math.abs((cur.meanLuma ?? 0) - (prev.meanLuma ?? 0));

    if (histL1 >= histThreshold || lumaJump >= lumaThreshold) {
      cutIndices.push(i);
      lastCutTime = cur.time ?? i * 0.5;
    }
  }

  const totalEnd = options.totalDuration || ((samples[samples.length - 1]?.time ?? 0) + 0.5);

  return cutIndices.map((startIdx, sceneIndex) => {
    const endIdx = sceneIndex < cutIndices.length - 1 ? cutIndices[sceneIndex + 1] : samples.length;
    const slice = samples.slice(startIdx, Math.max(startIdx + 1, endIdx));
    const startTime = Number((slice[0].time ?? 0).toFixed(2));
    const endTime = Number(
      (sceneIndex < cutIndices.length - 1 ? samples[endIdx].time : Math.max(totalEnd, slice[slice.length - 1].time + 0.4)).toFixed(2)
    );

    const gridLuma9 = Array(9).fill(0);
    const gridEdge9 = Array(9).fill(0);
    let lumaAcc = 0;
    let quadCount = 0;
    let repQuad = null;

    for (const s of slice) {
      lumaAcc += s.meanLuma ?? 0;
      for (let c = 0; c < 9; c++) {
        gridLuma9[c] += s.gridLuma9?.[c] ?? 0;
        gridEdge9[c] += s.gridEdge9?.[c] ?? 0;
      }
      if (s.brightQuad) {
        quadCount++;
        if (!repQuad) repQuad = s.brightQuad;
      }
    }

    const n = Math.max(1, slice.length);
    const avgGridLuma = gridLuma9.map((v) => Number((v / n).toFixed(1)));
    const avgGridEdge = gridEdge9.map((v) => Number((v / n).toFixed(1)));
    const meanLuma = Number((lumaAcc / n).toFixed(1));
    const hasBrightQuad = quadCount / n >= 0.35 && repQuad !== null;

    const classification = classifySceneContext({
      meanLuma,
      gridLuma9: avgGridLuma,
      gridEdge9: avgGridEdge,
      brightQuad: hasBrightQuad ? repQuad : null,
      sceneIndex,
    });

    return {
      index: sceneIndex,
      startTime,
      endTime,
      duration: Number(Math.max(0.6, endTime - startTime).toFixed(2)),
      meanLuma,
      gridLuma9: avgGridLuma,
      gridEdge9: avgGridEdge,
      brightQuad: hasBrightQuad ? repQuad : null,
      ...classification,
    };
  });
}

/**
 * Pure-JS contextual visual classifier for a single scene segment.
 * Chooses:
 *  - Surface contrast mode (light ink / dark white+glass / hollow yellow)
 *  - Best non-blocking safe perimeter anchor (lowest Sobel edge density!)
 *  - Best contextual MDTBMW rig (`chapter-card`, `paper-trace`, `prototype-rails`, `figma-frame`, `target-callout`)
 */
export function classifySceneContext({ meanLuma = 128, gridLuma9 = [], gridEdge9 = [], brightQuad = null, sceneIndex = 0 }) {
  const safeEdge = gridEdge9.length === 9 ? gridEdge9 : Array(9).fill(15);
  const safeLuma = gridLuma9.length === 9 ? gridLuma9 : Array(9).fill(meanLuma);

  const avgEdge = safeEdge.reduce((a, b) => a + b, 0) / 9;
  const centerColEdge = (safeEdge[1] + safeEdge[4] + safeEdge[7]) / 3;
  const sideColsEdge = (safeEdge[0] + safeEdge[3] + safeEdge[6] + safeEdge[2] + safeEdge[5] + safeEdge[8]) / 6;
  const centerColLuma = (safeLuma[1] + safeLuma[4] + safeLuma[7]) / 3;
  const sideColsLuma = (safeLuma[0] + safeLuma[3] + safeLuma[6] + safeLuma[2] + safeLuma[5] + safeLuma[8]) / 6;

  // Pick cleanest perimeter cell (lowest edge clutter so overlays NEVER block focal action!)
  let bestCell = SAFE_PERIMETER_CELLS[0];
  let bestScore = Infinity;
  for (const cell of SAFE_PERIMETER_CELLS) {
    const clutter = safeEdge[cell.idx] ?? 20;
    if (clutter < bestScore) {
      bestScore = clutter;
      bestCell = cell;
    }
  }

  // 1. Dark / Dimmed Chapter Screen
  if (meanLuma < 44 && avgEdge < 14) {
    return {
      contextKind: 'chapter-dark',
      contextLabel: 'Dark Chapter Slate',
      surfaceMode: 'hollow',
      hollowOnly: true,
      recommendedRig: 'chapter-card',
      safeZone: { name: 'center', x: 0, y: 0, align: 'center' },
      textColor: '#FFFFFF',
      badgeBg: 'rgba(10, 10, 12, 0.72)',
    };
  }

  // 2. Bright Tilted Paper / Sketching Sheet on Desk
  if (brightQuad) {
    return {
      contextKind: 'paper-sketch',
      contextLabel: 'Bright Paper Sketch',
      surfaceMode: 'light',
      hollowOnly: true,
      recommendedRig: 'paper-trace',
      safeZone: bestCell,
      textColor: (safeLuma[bestCell.idx] ?? meanLuma) > 140 ? '#0A0A0A' : '#FFFFFF',
      badgeBg: (safeLuma[bestCell.idx] ?? meanLuma) > 140 ? 'rgba(255,255,255,0.82)' : 'rgba(10,10,12,0.72)',
    };
  }

  // 3. Centered Mobile Phone / App Prototype Demo (busy center column, clean darker flanks)
  if (sideColsLuma < 145 && centerColEdge > Math.max(8, sideColsEdge * 1.42) && Math.abs(centerColLuma - sideColsLuma) > 16) {
    return {
      contextKind: 'centered-phone',
      contextLabel: 'Centered App / Phone',
      surfaceMode: 'glass',
      hollowOnly: true,
      recommendedRig: 'prototype-rails',
      safeZone: { name: 'top-center', x: 0, y: -38, align: 'center' },
      textColor: '#FFFFFF',
      badgeBg: 'rgba(10, 10, 12, 0.78)',
    };
  }

  // 4. Bright Website / Light Canvas
  if (meanLuma >= 158) {
    return {
      contextKind: 'light-ui',
      contextLabel: 'Bright Screen / Web',
      surfaceMode: 'light',
      hollowOnly: true,
      recommendedRig: sceneIndex % 2 === 0 ? 'target-callout' : 'flow-tracker',
      safeZone: bestCell,
      textColor: '#0A0A0A',
      badgeBg: 'rgba(255, 255, 255, 0.88)',
    };
  }

  // 5. Dark Workspace / Figma / Video Footage
  return {
    contextKind: 'dark-workspace',
    contextLabel: 'Dark UI / Workspace',
    surfaceMode: 'glass',
    hollowOnly: true,
    recommendedRig: sceneIndex % 2 === 0 ? 'figma-frame' : 'target-callout',
    safeZone: bestCell,
    textColor: '#FFFFFF',
    badgeBg: 'rgba(10, 10, 12, 0.76)',
  };
}

/**
 * Pure-JS WebAudio RMS speech-burst segmentation helper.
 */
export function extractSpeechBurstsFromRms(rmsBuckets = [], bucketSec = 0.1) {
  if (!rmsBuckets.length) return [];
  const mean = rmsBuckets.reduce((a, b) => a + b, 0) / rmsBuckets.length;
  const threshold = Math.max(0.015, mean * 0.65);
  const bursts = [];
  let inBurst = false;
  let start = 0;

  for (let i = 0; i < rmsBuckets.length; i++) {
    const active = rmsBuckets[i] >= threshold;
    if (active && !inBurst) {
      inBurst = true;
      start = i * bucketSec;
    } else if (!active && inBurst) {
      const end = i * bucketSec;
      if (end - start >= 0.35) {
        bursts.push({ start: Number(start.toFixed(2)), end: Number(end.toFixed(2)) });
      }
      inBurst = false;
    }
  }
  if (inBurst) {
    const end = rmsBuckets.length * bucketSec;
    if (end - start >= 0.35) {
      bursts.push({ start: Number(start.toFixed(2)), end: Number(end.toFixed(2)) });
    }
  }
  return bursts;
}

/**
 * Browser-side Zero-AI Video Scanner:
 * Decodes frames from an uploaded local Blob/URL video via offscreen <video> + 160x90 Canvas2D,
 * plus optional WebAudio RMS envelope, and returns full scene analysis in 1-4 seconds!
 */
export async function analyzeUploadedVideoZeroAI(videoUrl, options = {}) {
  const { maxSamples = 84, onProgress = null } = options;
  if (typeof document === 'undefined' || !videoUrl) {
    throw new Error('Browser DOM and videoUrl are required for local CV video analysis.');
  }

  onProgress?.({ stage: 'Loading video metadata…', percent: 5 });

  const video = document.createElement('video');
  video.src = videoUrl;
  video.muted = true;
  video.playsInline = true;
  video.crossOrigin = 'anonymous';
  video.preload = 'auto';

  await new Promise((resolve, reject) => {
    const onLoaded = () => { cleanup(); resolve(); };
    const onErr = () => { cleanup(); reject(new Error('Could not load video for CV analysis.')); };
    const cleanup = () => {
      video.removeEventListener('loadedmetadata', onLoaded);
      video.removeEventListener('error', onErr);
    };
    video.addEventListener('loadedmetadata', onLoaded);
    video.addEventListener('error', onErr);
  });

  const duration = Math.max(1.0, Number(video.duration || 5.0));
  const videoWidth = video.videoWidth || 1920;
  const videoHeight = video.videoHeight || 1080;

  const sampleW = 160;
  const sampleH = Math.max(60, Math.round((videoHeight / Math.max(1, videoWidth)) * sampleW));
  const canvas = document.createElement('canvas');
  canvas.width = sampleW;
  canvas.height = sampleH;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });

  const sampleCount = Math.max(8, Math.min(maxSamples, Math.ceil(duration * 2)));
  const step = duration / sampleCount;
  const samples = [];

  for (let i = 0; i < sampleCount; i++) {
    const targetT = Math.min(duration - 0.04, i * step);
    await new Promise((resolve) => {
      const done = () => {
        video.removeEventListener('seeked', done);
        resolve();
      };
      video.addEventListener('seeked', done);
      try {
        video.currentTime = targetT;
      } catch {
        video.removeEventListener('seeked', done);
        resolve();
      }
      // Safety timeout so broken frames never stall scanning
      setTimeout(() => {
        video.removeEventListener('seeked', done);
        resolve();
      }, 450);
    });

    ctx.drawImage(video, 0, 0, sampleW, sampleH);
    const imgData = ctx.getImageData(0, 0, sampleW, sampleH);
    samples.push(extractFrameMetricsFromRgba(imgData.data, sampleW, sampleH, targetT));

    onProgress?.({
      stage: `Scanning visual context (${i + 1}/${sampleCount})…`,
      percent: Math.round(10 + ((i + 1) / sampleCount) * 76),
      sampledFrames: i + 1,
    });
  }

  // Optional fast WebAudio RMS speech rhythm pass (fails gracefully if silent or CORS-restricted)
  let speechBursts = [];
  try {
    onProgress?.({ stage: 'Measuring audio cadence…', percent: 90 });
    const res = await fetch(videoUrl);
    const arrBuf = await res.arrayBuffer();
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx && arrBuf.byteLength > 0 && arrBuf.byteLength < 60 * 1024 * 1024) {
      const actx = new AudioCtx();
      try {
        const audioBuf = await actx.decodeAudioData(arrBuf.slice(0));
        const ch = audioBuf.getChannelData(0);
        const sr = audioBuf.sampleRate;
        const bucketLen = Math.max(1, Math.floor(sr * 0.1));
        const buckets = [];
        for (let i = 0; i < ch.length; i += bucketLen) {
          let sumSq = 0;
          const end = Math.min(ch.length, i + bucketLen);
          for (let j = i; j < end; j++) sumSq += ch[j] * ch[j];
          buckets.push(Math.sqrt(sumSq / Math.max(1, end - i)));
        }
        speechBursts = extractSpeechBurstsFromRms(buckets, 0.1);
      } finally {
        await actx.close().catch(() => {});
      }
    }
  } catch {
    speechBursts = [];
  }

  const scenes = detectSceneCutsFromMetrics(samples, { totalDuration: duration });
  onProgress?.({ stage: `Mapped ${scenes.length} contextual scenes!`, percent: 100 });

  return {
    duration: Number(duration.toFixed(2)),
    videoWidth,
    videoHeight,
    aspectRatio: videoHeight > videoWidth ? 'youtube-short' : 'youtube-16-9',
    sampleCount: samples.length,
    scenes,
    speechBursts,
  };
}

/**
 * Converts a Zero-AI CV analysis (+ optional verbatim script) into a complete LvnRotate v6.0
 * transparent overlay project with `bg.type = 'video'` and `exportTransparent = true`!
 */
export function buildVideoOverlayProjectFromAnalysis(analysis, options = {}) {
  const {
    videoUrl = null,
    script = '',
    exportTransparent = true,
    projectName = 'MDTBMW Video Overlay',
    brandName = 'MDTBMW',
    sceneOverrides = {},
  } = options;

  const duration = Math.max(2.0, Number(analysis?.duration || 8.0));
  const scenes = Array.isArray(analysis?.scenes) && analysis.scenes.length > 0
    ? analysis.scenes
    : [{
        index: 0,
        startTime: 0,
        endTime: duration,
        duration,
        contextKind: 'dark-workspace',
        contextLabel: 'Main Scene',
        surfaceMode: 'glass',
        hollowOnly: true,
        recommendedRig: 'figma-frame',
        safeZone: { name: 'top-left', x: -32, y: -34, align: 'left' },
        textColor: '#FFFFFF',
      }];

  const scriptAnalysis = script && script.trim()
    ? analyzeScriptWithHighlights(script, { mode: 'transparent-overlay' })
    : null;

  const overlays = [];
  const markers = [];

  scenes.forEach((scene, idx) => {
    const ovCfg = sceneOverrides[idx] || {};
    // Match optional script beat proportionally to this CV scene
    const matchedBeat = scriptAnalysis && scriptAnalysis.beats.length > 0
      ? scriptAnalysis.beats[Math.min(scriptAnalysis.beats.length - 1, Math.floor((idx / scenes.length) * scriptAnalysis.beats.length))]
      : null;

    const rigId = ovCfg.rigId || (scene.contextKind === 'paper-sketch' ? 'paper-trace' : (matchedBeat?.rigId || scene.recommendedRig || 'target-callout'));
    const rigMeta = MDTBMW_RIG_MAP[rigId] || MDTBMW_RIG_MAP['target-callout'];
    const isFullFrameRig = rigId === 'paper-trace' || rigId === 'figma-frame' || rigId === 'prototype-rails' || rigId === 'chapter-card';
    const zone = scene.safeZone || { x: -30, y: -32, align: 'left' };

    const rigX = isFullFrameRig ? 0 : (zone.x * 0.72);
    const rigY = isFullFrameRig ? 0 : (zone.y * 0.62);

    overlays.push(
      createDefaultMdtbmwRigOverlay(rigId, scene.startTime, duration, {
        name: `Scene ${idx + 1} · ${rigMeta.name}`,
        legend: ovCfg.legend || matchedBeat?.legend || `0${idx + 1} · ${scene.contextLabel.toUpperCase()}`,
        label: ovCfg.label || matchedBeat?.label || scene.contextLabel.toUpperCase(),
        sublabel: ovCfg.sublabel || matchedBeat?.sublabel || '',
        surfaceMode: ovCfg.surfaceMode || scene.surfaceMode || 'hollow',
        hollowOnly: true,
        quad: rigId === 'paper-trace' ? scene.brightQuad : null,
        x: rigX,
        y: rigY,
        scale: isFullFrameRig ? 1.0 : 0.78,
        duration: Math.max(0.7, Number((scene.duration - 0.06).toFixed(2))),
      })
    );

    // Add non-blocking verbatim kinetic label in the CV-verified cleanest perimeter safe zone
    const captionText = matchedBeat?.text || (scene.contextKind === 'chapter-dark' ? `PHASE 0${idx + 1}` : '');
    if (captionText) {
      const isLightTextBg = scene.surfaceMode === 'light';
      overlays.push(
        createDefaultTextOverlay(Number((scene.startTime + 0.08).toFixed(2)), duration, {
          text: captionText,
          fontFamily: captionText.split(/\s+/).length <= 4 ? 'Flux Variable' : 'Inter Display',
          fontSize: captionText.split(/\s+/).length <= 4 ? 54 : 34,
          fontWeight: 700,
          align: zone.align || 'center',
          color: isLightTextBg ? '#0A0A0A' : '#FFFFFF',
          bgColor: isLightTextBg ? '#FFFFFF' : '#0A0A0C',
          bgOpacity: isLightTextBg ? 78 : 72,
          strokeWidth: 2,
          strokeColor: '#F5C518',
          maxWidth: 780,
          x: zone.x,
          y: zone.y,
          kineticPreset: 'mdtbmw-speed-ramp',
          kineticGranularity: 'word',
          kineticOut: 'speed-ramp-drop',
          stagger: 0.045,
          speed: 0.3,
          duration: Math.max(0.7, Number((scene.duration - 0.14).toFixed(2))),
          autoContrast: false,
        })
      );
    }

    markers.push({
      id: makeId('cut'),
      time: scene.startTime,
      label: `S${idx + 1} ${scene.contextLabel}`,
      color: '#F5C518',
    });
  });

  const ds = buildProjectDesignSystem('mdtbmw-style', { brandName });
  const slide = normalizeSlide({
    title: 'Video Overlay Track',
    duration,
    background: {
      type: videoUrl ? 'video' : 'transparent',
      color: '#000000',
      customVideoUrl: videoUrl || null,
      exportTransparent: Boolean(exportTransparent),
    },
    hideDevices: true,
    devices: [],
    overlays,
    markers,
  });

  return normalizeProject({
    id: makeId('proj'),
    name: projectName,
    mode: 'timeline',
    aspectRatio: analysis?.aspectRatio || 'youtube-16-9',
    autoSfx: false,
    designSystem: ds,
    slides: [slide],
    activeSlideId: slide.id,
  });
}
