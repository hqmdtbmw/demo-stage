/**
 * DemoPage v3.0 Procedural Studio Foley SFX, Music Bed Synthesizer, Waveform Analyzer & Offline DSP Mixer
 * 100% local Web Audio synthesis — zero copyright risk, zero external audio assets.
 */

import { getResolvedVaultUrlSync, resolveVaultUrl, saveMediaToVault } from './storageEngine';

const waveformCache = new Map();
let liveAudioCtx = null;

function getLiveAudioCtx() {
  if (typeof AudioContext === 'undefined') return null;
  if (!liveAudioCtx) liveAudioCtx = new AudioContext();
  if (liveAudioCtx.state === 'suspended') liveAudioCtx.resume().catch(() => {});
  return liveAudioCtx;
}

export const PROCEDURAL_MUSIC_BEDS = [
  { id: 'keynote-pad', name: 'Keynote Warm Pad', bpm: 108, desc: 'Lush Apple-keynote ambient synth chords' },
  { id: 'tech-pulse', name: 'SaaS Tech Pulse', bpm: 120, desc: 'Crisp minimal arpeggio & subtle sub groove' },
  { id: 'lofi-chill', name: 'Studio Lo-Fi Keys', bpm: 92, desc: 'Mellow electric keys for product walkthroughs' },
];

export const SFX_TYPES = [
  { id: 'crisp-click', label: 'Crisp Click' },
  { id: 'soft-pop', label: 'Glass Pop' },
  { id: 'camera-whoosh', label: 'Camera Whoosh' },
  { id: 'whip-swish', label: 'Whip Swish' },
  { id: 'keystroke-clack', label: 'Key Clack' },
  { id: 'sub-impact', label: 'Sub Impact' },
  { id: 'mdtbmw-keycap', label: 'MDTBMW Keycap Thock' },
  { id: 'mdtbmw-ink-zip', label: 'MDTBMW Ink Zip' },
  { id: 'mdtbmw-finale', label: 'MDTBMW Finale Chord' },
];

/**
 * Schedules a synthesized procedural SFX directly into any AudioContext / OfflineAudioContext
 * at exact `when` timestamp (seconds).
 */
export function scheduleProceduralSfx(ctx, destination, kind = 'crisp-click', when = 0, gainVal = 0.42) {
  if (!ctx || !destination) return;
  const t0 = Math.max(0, when);
  const master = ctx.createGain();
  master.gain.setValueAtTime(Math.max(0.01, Math.min(1, gainVal)), t0);
  master.connect(destination);

  if (kind === 'crisp-click' || kind === 'keystroke-clack') {
    // Tactile short resonant transient + tiny filtered noise burst
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = kind === 'keystroke-clack' ? 'triangle' : 'sine';
    const startFreq = kind === 'keystroke-clack' ? 1450 : 2100;
    osc.frequency.setValueAtTime(startFreq, t0);
    osc.frequency.exponentialRampToValueAtTime(260, t0 + 0.032);
    og.gain.setValueAtTime(0.75, t0);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.038);
    osc.connect(og);
    og.connect(master);
    osc.start(t0);
    osc.stop(t0 + 0.045);

    const nLen = Math.max(64, Math.floor(ctx.sampleRate * 0.018));
    const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
    const ch = nBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.exp(-i / (nLen * 0.28));
    const noise = ctx.createBufferSource();
    noise.buffer = nBuf;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(1800, t0);
    noise.connect(hp);
    hp.connect(master);
    noise.start(t0);
  } else if (kind === 'soft-pop') {
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(290, t0);
    osc.frequency.exponentialRampToValueAtTime(760, t0 + 0.065);
    osc.frequency.exponentialRampToValueAtTime(480, t0 + 0.12);
    og.gain.setValueAtTime(0.001, t0);
    og.gain.linearRampToValueAtTime(0.75, t0 + 0.014);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.14);
    osc.connect(og);
    og.connect(master);
    osc.start(t0);
    osc.stop(t0 + 0.15);
  } else if (kind === 'camera-whoosh' || kind === 'whip-swish') {
    const dur = kind === 'whip-swish' ? 0.28 : 0.44;
    const nLen = Math.floor(ctx.sampleRate * dur);
    const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
    const ch = nBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < nLen; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.05 * w) / 1.05; // smooth pink-ish noise
      ch[i] = last * 3.5;
    }
    const src = ctx.createBufferSource();
    src.buffer = nBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(kind === 'whip-swish' ? 3.2 : 1.6, t0);
    bp.frequency.setValueAtTime(260, t0);
    bp.frequency.exponentialRampToValueAtTime(kind === 'whip-swish' ? 2200 : 1250, t0 + dur * 0.45);
    bp.frequency.exponentialRampToValueAtTime(240, t0 + dur);

    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, t0);
    ng.gain.linearRampToValueAtTime(0.85, t0 + dur * 0.42);
    ng.gain.exponentialRampToValueAtTime(0.001, t0 + dur);

    src.connect(bp);
    bp.connect(ng);
    ng.connect(master);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
  } else if (kind === 'sub-impact') {
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, t0);
    osc.frequency.exponentialRampToValueAtTime(42, t0 + 0.48);
    og.gain.setValueAtTime(0.001, t0);
    og.gain.linearRampToValueAtTime(0.95, t0 + 0.015);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.55);
    osc.connect(og);
    og.connect(master);
    osc.start(t0);
    osc.stop(t0 + 0.58);
  } else if (kind === 'mdtbmw-keycap') {
    const osc = ctx.createOscillator();
    const og = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(240, t0);
    osc.frequency.exponentialRampToValueAtTime(110, t0 + 0.065);
    og.gain.setValueAtTime(0.85, t0);
    og.gain.exponentialRampToValueAtTime(0.001, t0 + 0.075);
    osc.connect(og); og.connect(master);
    osc.start(t0); osc.stop(t0 + 0.08);
    scheduleProceduralSfx(ctx, destination, 'crisp-click', t0, gainVal * 0.55);
  } else if (kind === 'mdtbmw-ink-zip') {
    const dur = 0.22;
    const nLen = Math.floor(ctx.sampleRate * dur);
    const nBuf = ctx.createBuffer(1, nLen, ctx.sampleRate);
    const ch = nBuf.getChannelData(0);
    for (let i = 0; i < nLen; i++) ch[i] = (Math.random() * 2 - 1) * Math.sin((i / nLen) * Math.PI);
    const src = ctx.createBufferSource(); src.buffer = nBuf;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.setValueAtTime(2.6, t0);
    bp.frequency.setValueAtTime(680, t0); bp.frequency.exponentialRampToValueAtTime(1550, t0 + dur);
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.001, t0); ng.gain.linearRampToValueAtTime(0.55, t0 + dur * 0.45); ng.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
    src.connect(bp); bp.connect(ng); ng.connect(master);
    src.start(t0); src.stop(t0 + dur + 0.02);
  } else if (kind === 'mdtbmw-finale') {
    [261.63, 329.63, 392.0, 493.88, 587.33].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const og = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);
      og.gain.setValueAtTime(0.001, t0);
      og.gain.linearRampToValueAtTime(0.22 / (1 + idx * 0.2), t0 + 0.03);
      og.gain.exponentialRampToValueAtTime(0.001, t0 + 1.25);
      osc.connect(og); og.connect(master);
      osc.start(t0); osc.stop(t0 + 1.3);
    });
  }
}

export function playSfxPreview(kind = 'crisp-click', gain = 0.45) {
  const ctx = getLiveAudioCtx();
  if (!ctx) return;
  scheduleProceduralSfx(ctx, ctx.destination, kind, ctx.currentTime + 0.01, gain);
}

/**
 * Automatically extracts synced Auto-SFX trigger events across a slide (cursor clicks, card pops,
 * keystrokes, camera sweeps, and slide transitions).
 */
export function collectSlideAutoSfxEvents(slide, slideOffsetSec = 0, hasNextSlide = false) {
  if (!slide) return [];
  const events = [];
  const dur = Math.max(0.5, slide.duration || 4);

  for (const ov of slide.overlays || []) {
    if (ov.hidden) continue;
    const st = ov.startTime ?? 0;
    const od = ov.duration ?? 2;
    if (ov.type === 'cursor' && ov.clickRipple !== false) {
      const clickTime = st + od * Math.max(0.15, Math.min(0.92, ov.clickAt ?? 0.58));
      events.push({ time: Number((slideOffsetSec + clickTime).toFixed(3)), kind: 'crisp-click', gain: 0.55 });
    } else if (ov.type === 'callout' || ov.type === 'loupe' || ov.type === 'arrow') {
      events.push({ time: Number((slideOffsetSec + st).toFixed(3)), kind: 'soft-pop', gain: 0.34 });
    } else if (ov.type === 'keystroke') {
      events.push({ time: Number((slideOffsetSec + st).toFixed(3)), kind: 'keystroke-clack', gain: 0.48 });
    } else if (ov.type === 'mdtbmw-rig') {
      events.push({ time: Number((slideOffsetSec + st + 0.04).toFixed(3)), kind: 'whip-swish', gain: 0.22 });
      const hitKind = ov.rigId === 'cover-finale' ? 'mdtbmw-finale' : (ov.rigId === 'paper-trace' || ov.rigId === 'winding-trail' || ov.rigId === 'chapter-card') ? 'mdtbmw-ink-zip' : 'mdtbmw-keycap';
      events.push({ time: Number((slideOffsetSec + st + Math.min(0.35, od * 0.3)).toFixed(3)), kind: hitKind, gain: 0.38 });
    }
  }

  for (const cam of slide.cameraAnimations || []) {
    events.push({ time: Number((slideOffsetSec + (cam.startTime ?? 0)).toFixed(3)), kind: 'camera-whoosh', gain: 0.24 });
  }

  if (hasNextSlide && (slide.transition?.type || 'crossfade') !== 'none') {
    const td = Math.min(dur * 0.4, Math.max(0.15, slide.transition?.duration ?? 0.45));
    const kind = slide.transition?.type === 'whipBlur' ? 'whip-swish' : 'camera-whoosh';
    events.push({ time: Number((slideOffsetSec + Math.max(0, dur - td)).toFixed(3)), kind, gain: 0.36 });
  }

  return events.sort((a, b) => a.time - b.time);
}

/**
 * Encodes an AudioBuffer into a standard 16-bit PCM WAV Blob (100% pure JS).
 */
export function audioBufferToWavBlob(buffer) {
  const numCh = Math.min(2, buffer.numberOfChannels);
  const sampleRate = buffer.sampleRate;
  const length = buffer.length;
  const blockAlign = numCh * 2;
  const dataBytes = length * blockAlign;
  const out = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(out);

  const writeStr = (off, str) => {
    for (let i = 0; i < str.length; i++) view.setUint8(off + i, str.charCodeAt(i));
  };
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numCh, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  const channels = [];
  for (let c = 0; c < numCh; c++) channels.push(buffer.getChannelData(c));
  let offset = 44;
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numCh; c++) {
      const sample = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
      offset += 2;
    }
  }
  return new Blob([out], { type: 'audio/wav' });
}

/**
 * Generates a loopable copyright-free studio ambient music bed WAV saved into Binary Media Vault.
 */
export async function generateProceduralMusicBed(styleId = 'keynote-pad', durationSec = 12) {
  if (typeof OfflineAudioContext === 'undefined') {
    throw new Error('OfflineAudioContext unavailable in this browser.');
  }
  const sr = 44100;
  const dur = Math.max(4, Math.min(24, durationSec));
  const ctx = new OfflineAudioContext(2, Math.floor(sr * dur), sr);
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.001, 0);
  master.gain.linearRampToValueAtTime(0.32, 0.45);
  master.gain.setValueAtTime(0.32, dur - 0.55);
  master.gain.linearRampToValueAtTime(0.001, dur);
  master.connect(ctx.destination);

  const chords =
    styleId === 'tech-pulse'
      ? [
          [220, 261.63, 329.63, 392.0],
          [174.61, 220, 261.63, 329.63],
          [130.81, 196.0, 246.94, 329.63],
          [196.0, 246.94, 293.66, 392.0],
        ]
      : styleId === 'lofi-chill'
        ? [
            [174.61, 220.0, 261.63, 329.63],
            [164.81, 196.0, 246.94, 293.66],
            [146.83, 174.61, 220.0, 261.63],
            [130.81, 164.81, 196.0, 246.94],
          ]
        : [
            [130.81, 196.0, 246.94, 293.66, 329.63],
            [174.61, 220.0, 261.63, 329.63],
            [220.0, 261.63, 329.63, 392.0],
            [196.0, 246.94, 293.66, 349.23],
          ];

  const barLen = dur / chords.length;

  chords.forEach((notes, ci) => {
    const start = ci * barLen;
    notes.forEach((freq) => {
      const osc = ctx.createOscillator();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      osc.type = styleId === 'tech-pulse' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, start);
      flt.type = 'lowpass';
      flt.frequency.setValueAtTime(styleId === 'lofi-chill' ? 920 : 1650, start);
      g.gain.setValueAtTime(0.001, start);
      g.gain.linearRampToValueAtTime(0.14, start + 0.35);
      g.gain.setValueAtTime(0.12, start + barLen - 0.35);
      g.gain.linearRampToValueAtTime(0.001, start + barLen);
      osc.connect(flt);
      flt.connect(g);
      g.connect(master);
      osc.start(start);
      osc.stop(start + barLen + 0.05);
    });

    // Subtle rhythmic pluck / pulse for Tech Pulse or Lo-Fi
    if (styleId === 'tech-pulse' || styleId === 'lofi-chill') {
      const step = styleId === 'tech-pulse' ? 0.25 : 0.5;
      for (let t = start; t < start + barLen - 0.05; t += step) {
        const note = notes[Math.floor((t - start) / step) % notes.length] * 2;
        const pOsc = ctx.createOscillator();
        const pg = ctx.createGain();
        pOsc.type = 'triangle';
        pOsc.frequency.setValueAtTime(note, t);
        pg.gain.setValueAtTime(0.001, t);
        pg.gain.linearRampToValueAtTime(0.085, t + 0.01);
        pg.gain.exponentialRampToValueAtTime(0.001, t + step * 0.85);
        pOsc.connect(pg);
        pg.connect(master);
        pOsc.start(t);
        pOsc.stop(t + step);
      }
    }
  });

  const rendered = await ctx.startRendering();
  const wavBlob = audioBufferToWavBlob(rendered);
  const spec = PROCEDURAL_MUSIC_BEDS.find((b) => b.id === styleId) || PROCEDURAL_MUSIC_BEDS[0];
  const saved = await saveMediaToVault(wavBlob, `${spec.id}.wav`);
  return {
    name: `${spec.name}.wav`,
    url: saved.vaultUri,
    peaks: computePeaksFromAudioBuffer(rendered, 96),
  };
}

export function computePeaksFromAudioBuffer(buffer, barCount = 96) {
  const ch = buffer.getChannelData(0);
  const blockSize = Math.max(1, Math.floor(ch.length / barCount));
  const peaks = [];
  let maxPeak = 0.001;
  for (let i = 0; i < barCount; i++) {
    const start = i * blockSize;
    const end = Math.min(ch.length, start + blockSize);
    let p = 0;
    for (let j = start; j < end; j += 4) {
      const a = Math.abs(ch[j]);
      if (a > p) p = a;
    }
    peaks.push(p);
    if (p > maxPeak) maxPeak = p;
  }
  return peaks.map((v) => Number(Math.max(0.08, v / maxPeak).toFixed(2)));
}

/**
 * Extracts normalized waveform peak bars for any local audio track URL (cached).
 */
export async function extractWaveformPeaks(url, barCount = 96) {
  if (!url) return null;
  if (waveformCache.has(url)) return waveformCache.get(url);
  if (typeof AudioContext === 'undefined') return null;
  try {
    const resolved = getResolvedVaultUrlSync(url) || url;
    const res = await fetch(resolved);
    const arr = await res.arrayBuffer();
    const ctx = new AudioContext();
    const buf = await ctx.decodeAudioData(arr);
    const peaks = computePeaksFromAudioBuffer(buf, barCount);
    ctx.close().catch(() => {});
    waveformCache.set(url, peaks);
    return peaks;
  } catch {
    return null;
  }
}

/**
 * Deterministically mixes ALL unmuted slide audio tracks (with volume, fade-in/out, and voiceover ducking)
 * PLUS procedural Auto-SFX events into a single stereo OfflineAudioContext AudioBuffer for video export!
 */
export async function renderMasterAudioMixToBuffer(slides = [], { autoSfx = true, sampleRate = 48000 } = {}) {
  if (!slides.length) return null;

  let totalDur = 0;
  const segments = slides.map((s) => {
    const dur = Math.max(0.5, s.duration || 4);
    const seg = { slide: s, start: totalDur, dur };
    totalDur += dur;
    return seg;
  });

  // Check if we actually have any audio tracks or Auto-SFX events
  const sfxEvents = autoSfx
    ? segments.flatMap((seg, idx) => collectSlideAutoSfxEvents(seg.slide, seg.start, idx < segments.length - 1))
    : [];
  const hasUserAudio = segments.some((seg) => (seg.slide.audioTracks || []).some((a) => !a.muted && a.url));
  if (!hasUserAudio && sfxEvents.length === 0) return null;

  if (typeof OfflineAudioContext === 'undefined') throw new Error('This browser cannot mix the soundtrack.');
  const offCtx = new OfflineAudioContext(2, Math.max(sampleRate, Math.ceil(totalDur * sampleRate)), sampleRate);

  // Schedule Auto-SFX events
  for (const ev of sfxEvents) {
    if (ev.time < totalDur) {
      scheduleProceduralSfx(offCtx, offCtx.destination, ev.kind, ev.time, ev.gain);
    }
  }

  const decodedTracks = new Map();
  // Decode each loop once even when several scenes use different offsets.
  for (const seg of segments) {
    const activeTracks = (seg.slide.audioTracks || []).filter((t) => !t.muted && t.url);
    const hasVoiceover = activeTracks.some((t) => t.isVoiceover);

    for (const tr of activeTracks) {
      try {
        const resolved = await resolveVaultUrl(tr.url);
        if (!resolved) throw new Error('Media is unavailable');
        let buf = decodedTracks.get(resolved);
        if (!buf) {
          const res = await fetch(resolved);
          if (!res.ok) throw new Error('Audio file could not be read');
          buf = await offCtx.decodeAudioData(await res.arrayBuffer());
          decodedTracks.set(resolved,buf);
        }
        const src = offCtx.createBufferSource();
        src.buffer = buf;
        src.loop = !tr.isVoiceover;

        const gainNode = offCtx.createGain();
        const baseVol = Math.max(0, Math.min(1.5, tr.volume ?? 0.9));
        const duckMult = hasVoiceover && !tr.isVoiceover ? 0.34 : 1.0;
        const targetGain = baseVol * duckMult;
        const fadeIn = Math.min(seg.dur * 0.3, tr.fadeIn ?? 0.15);
        const fadeOut = Math.min(seg.dur * 0.3, tr.fadeOut ?? 0.25);

        gainNode.gain.setValueAtTime(0.001, seg.start);
        gainNode.gain.linearRampToValueAtTime(targetGain, seg.start + Math.max(0.02, fadeIn));
        gainNode.gain.setValueAtTime(targetGain, Math.max(seg.start + 0.03, seg.start + seg.dur - fadeOut));
        gainNode.gain.linearRampToValueAtTime(0.001, seg.start + seg.dur);

        src.connect(gainNode);
        gainNode.connect(offCtx.destination);
        src.start(seg.start, Math.max(0, tr.trimStart ?? 0), seg.dur);
      } catch (error) {
        throw new Error(`Cannot export audio track "${tr.name || tr.id}": ${error.message}`);
      }
    }
  }

  return offCtx.startRendering();
}
