/**
 * DemoPage v3.0 Deterministic Multi-Target Export Suite
 * 1. Offline Frame-Stepped WebCodecs H.264 + AAC MP4 (mp4-muxer) with MediaRecorder fallback
 * 2. Pure-JS Quantized Animated GIF89a Encoder (LZW + 256-color palette)
 * 3. Transparent Alpha PNG Sequence ZIP (fflate)
 * 4. 1-Click Multi-Aspect Social Batch Export with Smart Auto-Reframe (16:9, 9:16, 1:1, 4:3)
 * 5. Standalone Interactive 3D HTML Hero Widget Exporter
 */

import { Muxer, ArrayBufferTarget } from 'mp4-muxer';
import { zipSync } from 'fflate';
import {
  exportStudioVideo,
  renderCompositeFrame,
  renderMotionBlurredFrame,
  renderSnapshotDataUrl,
  renderTransitionedFrame,
} from './compositor';
import { syncSlideVideosToClock } from './mediaClock';
import { renderMasterAudioMixToBuffer } from './soundEngine';
import { cloneDeep } from './projectStore';

/**
 * Pure Auto-Reframe Solver: adapts camera framing, multi-device spacing, and typography scale
 * intelligently for any target aspect ratio (16:9, 9:16, 1:1, 4:3).
 */
export function reframeSlideForAspect(slide, targetWidth, targetHeight) {
  const copy = cloneDeep(slide);
  const ar = targetWidth / Math.max(1, targetHeight);
  const isVertical = ar < 0.82;
  const isSquare = ar >= 0.82 && ar <= 1.15;

  const zAdjust = isVertical ? 3.2 : isSquare ? 1.15 : 0;
  if (copy.camera) {
    copy.camera.posZ = Number(Math.max(4.5, (copy.camera.posZ ?? 9.6) + zAdjust).toFixed(2));
  }
  if (Array.isArray(copy.cameraAnimations)) {
    copy.cameraAnimations = copy.cameraAnimations.map((c) => ({
      ...c,
      from: { ...c.from, posZ: Number(Math.max(4.5, (c.from?.posZ ?? 9.6) + zAdjust).toFixed(2)) },
      to: { ...c.to, posZ: Number(Math.max(4.5, (c.to?.posZ ?? 9.6) + zAdjust).toFixed(2)) },
    }));
  }

  // Stack horizontal multi-device pairs cleanly when reframing into vertical 9:16!
  if (isVertical && Array.isArray(copy.devices) && copy.devices.length === 2) {
    copy.devices[0].position = { x: 0, y: 1.35, z: -0.2 };
    copy.devices[1].position = { x: 0, y: -1.45, z: 0.45 };
  }

  if (Array.isArray(copy.overlays)) {
    copy.overlays = copy.overlays.map((ov) => {
      if (isVertical) {
        if (ov.type === 'text') {
          return {
            ...ov,
            fontSize: Math.max(22, Math.round((ov.fontSize || 96) * 0.72)),
            x: Math.max(-24, Math.min(24, ov.x || 0)),
          };
        }
        if (ov.type === 'callout') {
          return { ...ov, x: Math.max(-18, Math.min(18, ov.x || 0)), scale: Number(((ov.scale ?? 1) * 0.84).toFixed(2)) };
        }
      }
      return ov;
    });
  }
  return copy;
}

function buildSegments(slidesList) {
  const segments = [];
  let cursor = 0;
  slidesList.forEach((sl, idx) => {
    const dur = Math.max(0.5, sl.duration || 4);
    const transType = idx < slidesList.length - 1 ? sl.transition?.type || 'crossfade' : 'none';
    const transDur =
      transType !== 'none' && idx < slidesList.length - 1
        ? Math.min(dur * 0.4, Math.max(0.15, sl.transition?.duration ?? 0.45))
        : 0;
    segments.push({ slide: { ...sl, mode: 'timeline' }, start: cursor, end: cursor + dur, duration: dur, transType, transDur });
    cursor += dur;
  });
  return { segments, totalDuration: Math.max(0.5, cursor) };
}

async function renderTimelineInstant({
  canvas,
  engine,
  segments,
  totalDuration,
  globalT,
  width,
  height,
  fps,
  motionBlur,
  mediaCache,
}) {
  let segIdx = segments.findIndex((s) => globalT >= s.start && globalT <= s.end);
  if (segIdx < 0) segIdx = segments.length - 1;
  const seg = segments[segIdx];
  const localT = Math.max(0, Math.min(seg.duration, globalT - seg.start));
  const nextSeg = segments[segIdx + 1];
  const reelProgress = totalDuration > 0 ? globalT / totalDuration : 0;

  await syncSlideVideosToClock(seg.slide, localT, mediaCache, { exactSeek: true });

  if (nextSeg && seg.transDur > 0 && localT >= seg.duration - seg.transDur) {
    const tp = (localT - (seg.duration - seg.transDur)) / Math.max(0.01, seg.transDur);
    const nextLocalT = Math.min(nextSeg.duration, tp * seg.transDur);
    await syncSlideVideosToClock(nextSeg.slide, nextLocalT, mediaCache, { exactSeek: true });
    renderTransitionedFrame({
      targetCanvas: canvas,
      engine,
      fromSlide: seg.slide,
      toSlide: nextSeg.slide,
      fromTime: localT,
      toTime: nextLocalT,
      progress: tp,
      transitionType: seg.transType,
      width,
      height,
      mediaCache,
      isExport: true,
    });
  } else if (motionBlur?.enabled && (motionBlur.samples ?? 3) > 1) {
    renderMotionBlurredFrame({
      targetCanvas: canvas,
      engine,
      project: seg.slide,
      time: localT,
      fps,
      shutterAngle: motionBlur.shutterAngle ?? 180,
      samples: motionBlur.samples ?? 3,
      width,
      height,
      mediaCache,
      reelProgress,
    });
  } else {
    renderCompositeFrame({
      targetCanvas: canvas,
      engine,
      project: seg.slide,
      time: localT,
      width,
      height,
      mediaCache,
      reelProgress,
      isExport: true,
    });
  }
}

/**
 * 1. Deterministic Offline WebCodecs MP4 Exporter (zero dropped frames, exact PTS, offline Auto-SFX & Music mix!)
 * Automatically falls back to MediaRecorder if WebCodecs H.264 is unsupported.
 */
export async function exportDeterministicVideo({
  engine,
  slides,
  width,
  height,
  fps = 30,
  quality = 'high',
  autoSfx = true,
  motionBlur = null,
  mediaCache,
  onProgress,
  signal,
}) {
  const evenW = Math.max(64, Math.floor(width / 2) * 2);
  const evenH = Math.max(64, Math.floor(height / 2) * 2);
  const { segments, totalDuration } = buildSegments(slides);

  const bitrates = {
    veryLow: 1_800_000,
    low: 4_000_000,
    medium: 7_500_000,
    high: 14_000_000,
    veryHigh: 24_000_000,
  };
  const bitrate = bitrates[quality] || bitrates.high;

  const canUseWebCodecs = typeof VideoEncoder !== 'undefined' && typeof VideoFrame !== 'undefined';
  let avcSupported = false;
  // Dogfood (blank-canvas export): the gate MUST probe the exact config
  // configure() will use. It used to probe without hardwareAcceleration
  // and then configure with 'prefer-hardware' — on a software-only
  // machine isConfigSupported said yes and configure threw
  // InvalidStateError ("Encoder creation error") asynchronously, which
  // the error callback re-threw into the void: the export hung forever
  // with no download and no toast. Probe hardware first, then software.
  let hwAccel = 'prefer-hardware';
  if (canUseWebCodecs) {
    try {
      const support = await VideoEncoder.isConfigSupported({
        codec: 'avc1.640028',
        width: evenW,
        height: evenH,
        bitrate,
        framerate: fps,
        hardwareAcceleration: 'prefer-hardware',
      });
      avcSupported = Boolean(support?.supported);
    } catch {
      avcSupported = false;
    }
    if (!avcSupported) {
      try {
        const swSupport = await VideoEncoder.isConfigSupported({
          codec: 'avc1.640028',
          width: evenW,
          height: evenH,
          bitrate,
          framerate: fps,
          hardwareAcceleration: 'prefer-software',
        });
        avcSupported = Boolean(swSupport?.supported);
        if (avcSupported) hwAccel = 'prefer-software';
      } catch {
        avcSupported = false;
      }
    }
  }

  if (!avcSupported) {
    // Graceful fallback to real-time MediaRecorder exporter
    return exportStudioVideo({
      engine,
      project: slides[0],
      slides,
      width: evenW,
      height: evenH,
      fps,
      quality,
      mediaCache,
      onProgress,
      signal,
    });
  }

  // Pre-render deterministic master audio mix (Auto-SFX + Music + Voiceover with Auto-Ducking)
  let masterAudioBuf = null;
  let canEncodeAudio = false;
  try {
    masterAudioBuf = await renderMasterAudioMixToBuffer(slides, { autoSfx, sampleRate: 48000 });
    if (masterAudioBuf && typeof AudioEncoder !== 'undefined' && typeof AudioData !== 'undefined') {
      const aSup = await AudioEncoder.isConfigSupported({
        codec: 'mp4a.40.2',
        sampleRate: masterAudioBuf.sampleRate,
        numberOfChannels: 2,
        bitrate: 192_000,
      });
      canEncodeAudio = Boolean(aSup?.supported);
    }
  } catch {
    masterAudioBuf = null;
    canEncodeAudio = false;
  }

  const target = new ArrayBufferTarget();
  const muxer = new Muxer({
    target,
    video: { codec: 'avc', width: evenW, height: evenH },
    audio: canEncodeAudio ? { codec: 'aac', numberOfChannels: 2, sampleRate: masterAudioBuf.sampleRate } : undefined,
    fastStart: 'in-memory',
  });

  // WebCodecs can report a config as supported and still fail to create the
  // encoder (headless Chromium / SwiftShader reports avc1 support but throws
  // "Encoder creation error"). The encoder's error callback must not throw —
  // a throw there is an uncaught page error and the export promise never
  // settles, so the UI spins forever with no file and no toast. Capture the
  // failure and fall back to the MediaRecorder path instead.
  // Merged with Dogfood B: configure uses the gate's hwAccel (prefer-hardware
  // first, prefer-software if that is all the machine supports) with one
  // synchronous software retry — configuring 'prefer-hardware'
  // unconditionally throws on software-only machines even when the software
  // encoder works.
  let encoderError = null;
  let videoEncoder = null;
  const fallbackToRecorder = () =>
    exportStudioVideo({
      engine,
      project: slides[0],
      slides,
      width: evenW,
      height: evenH,
      fps,
      quality,
      mediaCache,
      onProgress,
      signal,
    });
  try {
    let chunkCount = 0;
    videoEncoder = new VideoEncoder({
      output: (chunk, meta) => { chunkCount++; muxer.addVideoChunk(chunk, meta); },
      error: (err) => {
        encoderError = err;
      },
    });

    try {
      videoEncoder.configure({
        codec: 'avc1.640028',
        width: evenW,
        height: evenH,
        bitrate,
        framerate: fps,
        hardwareAcceleration: hwAccel,
      });
    } catch (err) {
      // Synchronous configure failure (gate raced the real encoder):
      // one retry in software before giving up to the MediaRecorder fallback.
      if (hwAccel !== 'prefer-software') {
        videoEncoder.configure({
          codec: 'avc1.640028',
          width: evenW,
          height: evenH,
          bitrate,
          framerate: fps,
          hardwareAcceleration: 'prefer-software',
        });
      } else {
        throw err;
      }
    }
    if (encoderError) throw encoderError;

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = evenW;
    exportCanvas.height = evenH;

    const totalFrames = Math.max(15, Math.ceil(totalDuration * fps));
    const frameDurationUs = Math.round(1_000_000 / fps);

    for (let i = 0; i <= totalFrames; i++) {
      if (signal?.aborted) {
        videoEncoder.close();
        throw new DOMException('Export cancelled', 'AbortError');
      }
      const globalT = Math.min(totalDuration, (i / totalFrames) * totalDuration);
      await renderTimelineInstant({
        canvas: exportCanvas,
        engine,
        segments,
        totalDuration,
        globalT,
        width: evenW,
        height: evenH,
        fps,
        motionBlur,
        mediaCache,
      });

      const frame = new VideoFrame(exportCanvas, {
        timestamp: i * frameDurationUs,
        duration: frameDurationUs,
      });
      // Dogfood B: fail fast if the encoder already errored instead of
      // feeding frames to a dead encoder.
      if (encoderError) {
        frame.close();
        videoEncoder.close();
        throw encoderError;
      }
      try {
        videoEncoder.encode(frame, { keyFrame: i % (fps * 2) === 0 });
      } finally {
        // encode() throws once the encoder has errored — the frame must
        // still be closed, or Chromium logs "VideoFrame was garbage
        // collected without being closed" and the export stalls.
        frame.close();
      }

      // Yield periodically to keep UI progress bar buttery responsive
      if (i % 4 === 0) {
        if (onProgress) onProgress(Math.min(0.92, (i / totalFrames) * 0.92), i, totalFrames);
        await new Promise((r) => setTimeout(r, 0));
      }
    }

    await videoEncoder.flush();
    if (encoderError) throw encoderError;
    // The encoder can fail mid-stream and deliver the error after flush()
    // resolves (seen live: a 2-frame "success" for a 3.8s clip). flush()
    // resolving is not proof the file is complete — the chunk count is.
    // In quality mode every submitted frame produces exactly one chunk.
    if (chunkCount !== totalFrames + 1) {
      throw new Error(`WebCodecs encoder produced ${chunkCount} of ${totalFrames + 1} frames`);
    }
    videoEncoder.close();

    // Encode Master Audio PCM -> AAC track inside MP4
    if (canEncodeAudio && masterAudioBuf) {
      const audioEncoder = new AudioEncoder({
        output: (chunk, meta) => muxer.addAudioChunk(chunk, meta),
        error: () => {},
      });
      audioEncoder.configure({
        codec: 'mp4a.40.2',
        sampleRate: masterAudioBuf.sampleRate,
        numberOfChannels: 2,
        bitrate: 192_000,
      });
      const ch0 = masterAudioBuf.getChannelData(0);
      const ch1 = masterAudioBuf.numberOfChannels > 1 ? masterAudioBuf.getChannelData(1) : ch0;
      const chunkFrames = 4096;
      for (let off = 0; off < masterAudioBuf.length; off += chunkFrames) {
        const count = Math.min(chunkFrames, masterAudioBuf.length - off);
        const planar = new Float32Array(count * 2);
        planar.set(ch0.subarray(off, off + count), 0);
        planar.set(ch1.subarray(off, off + count), count);
        const ad = new AudioData({
          format: 'f32-planar',
          sampleRate: masterAudioBuf.sampleRate,
          numberOfFrames: count,
          numberOfChannels: 2,
          timestamp: Math.round((off / masterAudioBuf.sampleRate) * 1_000_000),
          data: planar,
        });
        // W3 item 8: the VideoFrame path already closes in a finally, but
        // this AudioData did not — if encode() throws (encoder errored),
        // close() was skipped and Chromium logs "AudioData was garbage
        // collected without being closed". Same guard as the video frames.
        try {
          audioEncoder.encode(ad);
        } finally {
          ad.close();
        }
      }
      await audioEncoder.flush();
      audioEncoder.close();
    }

    muxer.finalize();
    if (onProgress) onProgress(1, totalFrames, totalFrames);
    const blob = new Blob([target.buffer], { type: 'video/mp4' });
    return {
      blob,
      ext: 'mp4',
      label: 'MP4 (WebCodecs H.264)',
      width: evenW,
      height: evenH,
      slideCount: slides.length,
    };
  } catch (err) {
    // A user cancel must stay cancelled — never restart it via the fallback.
    if (err?.name === 'AbortError' || signal?.aborted) throw err;
    try { videoEncoder?.close(); } catch { /* already closed */ }
    console.warn('WebCodecs export failed, falling back to MediaRecorder:', encoderError || err);
    return fallbackToRecorder();
  }
}

/**
 * 2. Pure-JS Local Animated GIF89a Encoder (256-color quantized palette + LZW compression)
 */
function encodeLzwGif(indices, minCodeSize = 8) {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  const outBytes = [];
  let bitBuf = 0;
  let bitCount = 0;
  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;
  const emit = (code) => {
    bitBuf |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      outBytes.push(bitBuf & 0xff);
      bitBuf >>= 8;
      bitCount -= 8;
    }
  };

  let dict = new Map();
  const reset = () => {
    dict = new Map();
    codeSize = minCodeSize + 1;
    nextCode = eoiCode + 1;
  };

  emit(clearCode);
  let prefix = indices[0];
  for (let i = 1; i < indices.length; i++) {
    const k = indices[i];
    const key = (prefix << 8) | k;
    const hit = dict.get(key);
    if (hit !== undefined) {
      prefix = hit;
    } else {
      emit(prefix);
      if (nextCode < 4096) {
        dict.set(key, nextCode++);
        if (nextCode === (1 << codeSize) + 1 && codeSize < 12) codeSize++;
      } else {
        emit(clearCode);
        reset();
      }
      prefix = k;
    }
  }
  emit(prefix);
  emit(eoiCode);
  if (bitCount > 0) outBytes.push(bitBuf & 0xff);
  return outBytes;
}

export async function exportAnimatedGif({
  engine,
  slides,
  width = 720,
  height = 540,
  fps = 15,
  mediaCache,
  onProgress,
  signal,
}) {
  const gw = Math.min(900, Math.max(240, Math.round(width)));
  const gh = Math.min(900, Math.max(180, Math.round(height)));
  const { segments, totalDuration } = buildSegments(slides);
  const totalFrames = Math.max(8, Math.min(180, Math.ceil(totalDuration * fps)));
  const delayCs = Math.max(4, Math.round(100 / fps));

  // Build uniform 6x7x6 (252) + 4 grayscale = 256-color RGB palette
  const palette = new Uint8Array(256 * 3);
  let pi = 0;
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 7; g++) {
      for (let b = 0; b < 6; b++) {
        palette[pi++] = Math.round((r / 5) * 255);
        palette[pi++] = Math.round((g / 6) * 255);
        palette[pi++] = Math.round((b / 5) * 255);
      }
    }
  }
  for (let k = 0; k < 4; k++) {
    const v = Math.round(((k + 1) / 5) * 255);
    palette[pi++] = v;
    palette[pi++] = v;
    palette[pi++] = v;
  }

  const parts = [];
  const pushU16 = (arr, v) => {
    arr.push(v & 0xff, (v >> 8) & 0xff);
  };

  // GIF89a Header + Logical Screen Descriptor + Global Color Table + Netscape Loop
  const header = [0x47, 0x49, 0x46, 0x38, 0x39, 0x61];
  pushU16(header, gw);
  pushU16(header, gh);
  header.push(0xf7, 0x00, 0x00); // Global color table 256 entries
  parts.push(new Uint8Array(header));
  parts.push(palette);
  // Infinite loop application extension
  parts.push(new Uint8Array([0x21, 0xff, 0x0b, 0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30, 0x03, 0x01, 0x00, 0x00, 0x00]));

  const canvas = document.createElement('canvas');
  canvas.width = gw;
  canvas.height = gh;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const indices = new Uint8Array(gw * gh);

  for (let i = 0; i < totalFrames; i++) {
    if (signal?.aborted) throw new DOMException('GIF Export cancelled', 'AbortError');
    const globalT = (i / totalFrames) * totalDuration;
    await renderTimelineInstant({
      canvas,
      engine,
      segments,
      totalDuration,
      globalT,
      width: gw,
      height: gh,
      fps,
      motionBlur: null,
      mediaCache,
    });

    const rgba = ctx.getImageData(0, 0, gw, gh).data;
    for (let p = 0, q = 0; p < rgba.length; p += 4, q++) {
      const r = Math.min(5, Math.round((rgba[p] / 255) * 5));
      const g = Math.min(6, Math.round((rgba[p + 1] / 255) * 6));
      const b = Math.min(5, Math.round((rgba[p + 2] / 255) * 5));
      indices[q] = r * 42 + g * 6 + b;
    }

    const gce = [0x21, 0xf9, 0x04, 0x04];
    pushU16(gce, delayCs);
    gce.push(0x00, 0x00);
    // Image Descriptor
    gce.push(0x2c);
    pushU16(gce, 0);
    pushU16(gce, 0);
    pushU16(gce, gw);
    pushU16(gce, gh);
    gce.push(0x00, 0x08); // min LZW code size = 8
    parts.push(new Uint8Array(gce));

    const lzwBytes = encodeLzwGif(indices, 8);
    const subBlocks = [];
    for (let off = 0; off < lzwBytes.length; off += 255) {
      const len = Math.min(255, lzwBytes.length - off);
      subBlocks.push(len);
      for (let j = 0; j < len; j++) subBlocks.push(lzwBytes[off + j]);
    }
    subBlocks.push(0x00);
    parts.push(new Uint8Array(subBlocks));

    if (onProgress) onProgress(Math.min(0.98, (i + 1) / totalFrames), i + 1, totalFrames);
    await new Promise((r) => setTimeout(r, 0));
  }

  parts.push(new Uint8Array([0x3b])); // GIF Trailer
  const blob = new Blob(parts, { type: 'image/gif' });
  if (onProgress) onProgress(1, totalFrames, totalFrames);
  return { blob, ext: 'gif', label: 'Animated GIF', width: gw, height: gh };
}

/**
 * 3. Transparent Alpha PNG Sequence ZIP Exporter (for Premiere / Final Cut / DaVinci Resolve)
 */
export async function exportTransparentPngZip({
  engine,
  slides,
  width,
  height,
  frameCount = 24,
  mediaCache,
  onProgress,
  signal,
}) {
  const { segments, totalDuration } = buildSegments(slides);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const files = {};

  for (let i = 0; i < frameCount; i++) {
    if (signal?.aborted) throw new DOMException('PNG Sequence cancelled', 'AbortError');
    const globalT = (i / Math.max(1, frameCount - 1)) * totalDuration;
    await renderTimelineInstant({
      canvas,
      engine,
      segments,
      totalDuration,
      globalT,
      width,
      height,
      fps: 30,
      motionBlur: null,
      mediaCache,
    });
    const pngBlob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    const bytes = new Uint8Array(await pngBlob.arrayBuffer());
    files[`frame-${String(i + 1).padStart(4, '0')}.png`] = bytes;
    if (onProgress) onProgress(Math.min(0.95, (i + 1) / frameCount), i + 1, frameCount);
    await new Promise((r) => setTimeout(r, 0));
  }

  const zipped = zipSync(files, { level: 1 });
  if (onProgress) onProgress(1, frameCount, frameCount);
  return { blob: new Blob([zipped], { type: 'application/zip' }), ext: 'zip', label: `PNG Sequence (${frameCount} frames)` };
}

/**
 * 3B. True Transparent Alpha Video Exporter (VP9 yuva420p .webm or ProRes 4444 .mov via local FFmpeg bridge,
 *     with automatic transparent PNG ZIP fallback when running headless/serverless!)
 */
export async function exportTransparentAlphaVideo({
  engine,
  slides,
  width = 1920,
  height = 1080,
  fps = 30,
  codec = 'vp9', // 'vp9' | 'prores'
  mediaCache,
  onProgress,
  signal,
}) {
  const evenW = Math.max(64, Math.floor(width / 2) * 2);
  const evenH = Math.max(64, Math.floor(height / 2) * 2);

  // Force transparent background on exported slides when background is video/exportTransparent
  const alphaSlides = slides.map((sl) => ({
    ...sl,
    background: {
      ...(sl.background || {}),
      exportTransparent: true,
      type: sl.background?.type === 'video' || sl.background?.exportTransparent ? 'transparent' : (sl.background?.type || 'transparent'),
    },
  }));

  let bridgeAvailable = false;
  try {
    const statusRes = await fetch('/api/export-alpha/status');
    if (statusRes.ok) {
      const st = await statusRes.json();
      bridgeAvailable = Boolean(st?.available);
    }
  } catch {
    bridgeAvailable = false;
  }

  if (!bridgeAvailable) {
    return exportTransparentPngZip({
      engine,
      slides: alphaSlides,
      width: evenW,
      height: evenH,
      frameCount: Math.min(90, Math.max(24, Math.round(alphaSlides.reduce((s, x) => s + (x.duration || 4), 0) * 12))),
      mediaCache,
      onProgress,
      signal,
    });
  }

  const startRes = await fetch('/api/export-alpha/start', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fps, codec }),
  });
  const startJson = await startRes.json();
  if (!startRes.ok || !startJson?.jobId) {
    throw new Error(startJson?.error || 'Could not start local Alpha video export.');
  }
  const { jobId } = startJson;

  const { segments, totalDuration } = buildSegments(alphaSlides);
  const totalFrames = Math.max(12, Math.ceil(totalDuration * fps));
  const canvas = document.createElement('canvas');
  canvas.width = evenW;
  canvas.height = evenH;

  for (let i = 0; i < totalFrames; i++) {
    if (signal?.aborted) throw new DOMException('Alpha video export cancelled', 'AbortError');
    const globalT = Math.min(totalDuration, (i / Math.max(1, totalFrames - 1)) * totalDuration);
    await renderTimelineInstant({
      canvas,
      engine,
      segments,
      totalDuration,
      globalT,
      width: evenW,
      height: evenH,
      fps,
      motionBlur: null,
      mediaCache,
    });

    const pngBlob = await new Promise((res) => canvas.toBlob(res, 'image/png'));
    const upRes = await fetch(`/api/export-alpha/frame?jobId=${encodeURIComponent(jobId)}&index=${i}`, {
      method: 'POST',
      headers: { 'Content-Type': 'image/png' },
      body: pngBlob,
    });
    if (!upRes.ok) {
      throw new Error(`Alpha frame ${i} upload failed.`);
    }

    if (onProgress && (i % 2 === 0 || i === totalFrames - 1)) {
      onProgress(Math.min(0.84, ((i + 1) / totalFrames) * 0.84), i + 1, totalFrames);
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  onProgress?.(0.9, totalFrames, totalFrames);
  const finishRes = await fetch(`/api/export-alpha/finish?jobId=${encodeURIComponent(jobId)}`, { method: 'POST' });
  if (!finishRes.ok) {
    const errText = await finishRes.text();
    throw new Error(errText || 'FFmpeg Alpha encode failed.');
  }

  const blob = await finishRes.blob();
  onProgress?.(1, totalFrames, totalFrames);
  const isProRes = codec === 'prores';
  return {
    blob,
    ext: isProRes ? 'mov' : 'webm',
    label: isProRes ? 'Transparent Alpha MOV (ProRes 4444)' : 'Transparent Alpha WebM (VP9)',
    width: evenW,
    height: evenH,
  };
}

/**
 * 4. 1-Click Multi-Aspect Social Batch Auto-Reframe Exporter (ZIP with 16:9, 9:16, 1:1, 4:3!)
 */
export async function exportSocialBatchZip({
  engine,
  slides,
  targets,
  mode = 'image', // 'image' | 'video'
  fps = 30,
  quality = 'medium',
  autoSfx = true,
  time = 1.5,
  mediaCache,
  onProgress,
  signal,
}) {
  const files = {};
  const count = Math.max(1, targets.length);

  for (let ti = 0; ti < targets.length; ti++) {
    if (signal?.aborted) throw new DOMException('Batch export cancelled', 'AbortError');
    const tg = targets[ti];
    const reframedSlides = slides.map((sl) => reframeSlideForAspect(sl, tg.width, tg.height));

    if (mode === 'video') {
      const vid = await exportDeterministicVideo({
        engine,
        slides: reframedSlides,
        width: Math.min(1280, tg.width),
        height: Math.min(1280, Math.round(Math.min(1280, tg.width) * (tg.height / tg.width))),
        fps,
        quality,
        autoSfx,
        mediaCache,
        onProgress: (p) => onProgress?.((ti + p) / count),
        signal,
      });
      files[`${tg.id}.${vid.ext}`] = new Uint8Array(await vid.blob.arrayBuffer());
    } else {
      const snap = renderSnapshotDataUrl({
        engine,
        project: { ...reframedSlides[0], mode: 'mockup' },
        time,
        width: tg.width,
        height: tg.height,
        mediaCache,
        format: 'png',
      });
      const blob = await new Promise((res) => snap.canvas.toBlob(res, 'image/png'));
      files[`${tg.id}.png`] = new Uint8Array(await blob.arrayBuffer());
      onProgress?.((ti + 1) / count);
    }
  }

  const zipped = zipSync(files, { level: 1 });
  onProgress?.(1);
  return {
    blob: new Blob([zipped], { type: 'application/zip' }),
    ext: 'zip',
    label: `Social Batch (${targets.length} formats)`,
  };
}

/**
 * 5. Standalone Interactive 3D HTML Hero Widget Exporter
 * Generates a self-contained single-file HTML showcase with pointer-reactive 3D tilt & specular sheen.
 */
export function exportInteractiveHtmlWidget({ engine, project, time, width, height, mediaCache, title = 'DemoPage Showcase' }) {
  const snap = renderSnapshotDataUrl({
    engine,
    project: { ...project, mode: 'mockup' },
    time,
    width: Math.min(1600, width),
    height: Math.min(1600, height),
    mediaCache,
    format: 'png',
  });

  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${String(title).replace(/[<>]/g, '')} — Interactive 3D Hero Widget</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{min-height:100vh;display:grid;place-items:center;background:#0a0a0c;font-family:-apple-system,BlinkMacSystemFont,Inter,sans-serif;overflow:hidden}
  .lvn-stage{perspective:1200px;width:min(92vw,960px);padding:24px}
  .lvn-card{position:relative;border-radius:22px;overflow:hidden;transform-style:preserve-3d;transition:transform 0.14s ease-out;box-shadow:0 36px 96px rgba(0,0,0,0.68),0 0 0 1px rgba(255,255,255,0.12);cursor:grab}
  .lvn-card img{display:block;width:100%;height:auto;pointer-events:none;user-select:none}
  .lvn-glare{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 50%,rgba(255,255,255,0.22),transparent 58%);opacity:0;transition:opacity 0.25s ease;mix-blend-mode:screen}
  .lvn-card:hover .lvn-glare{opacity:1}
</style>
</head>
<body>
  <div class="lvn-stage">
    <div class="lvn-card" id="lvnCard">
      <img src="${snap.dataUrl}" alt="${String(title).replace(/"/g, '&quot;')}" />
      <div class="lvn-glare" id="lvnGlare"></div>
    </div>
  </div>
  <script>
    const card = document.getElementById('lvnCard');
    const glare = document.getElementById('lvnGlare');
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
      card.style.transform = 'rotateX(' + (-ny * 11).toFixed(2) + 'deg) rotateY(' + (nx * 14).toFixed(2) + 'deg) scale(1.02)';
      glare.style.background = 'radial-gradient(circle at ' + ((nx + 1) * 50) + '% ' + ((ny + 1) * 50) + '%, rgba(255,255,255,0.26), transparent 56%)';
    });
    card.addEventListener('pointerleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
    });
  </script>
</body>
</html>`;

  return {
    blob: new Blob([html], { type: 'text/html;charset=utf-8' }),
    ext: 'html',
    label: 'Interactive 3D HTML Widget',
  };
}
