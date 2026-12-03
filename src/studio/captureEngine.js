/**
 * LvnRotate v3.0 Native Local Demo Capture Engine
 * Records Screen / App Window / Browser Tab + Independent Webcam Presenter PiP + Microphone Voiceover
 * with live RMS metering, VAD speech segmentation, and zoom-beat markers — saved straight to Binary Media Vault.
 */

import { saveMediaToVault } from './storageEngine';

function pickRecorderMime(kind = 'video') {
  if (typeof MediaRecorder === 'undefined') return '';
  const candidates =
    kind === 'audio'
      ? ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4']
      : ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'];
  for (const m of candidates) {
    if (MediaRecorder.isTypeSupported(m)) return m;
  }
  return '';
}

export class DemoCaptureSession {
  constructor({ mode = 'screen-mic', onLevel, onTick, onError, onStreamEnded } = {}) {
    this.mode = mode; // 'screen-mic' | 'screen-cam-mic' | 'voiceover'
    this.onLevel = onLevel;
    this.onTick = onTick;
    this.onError = onError;
    this.onStreamEnded = onStreamEnded;

    this.screenStream = null;
    this.camStream = null;
    this.micStream = null;

    this.screenRec = null;
    this.camRec = null;
    this.micRec = null;

    this.screenChunks = [];
    this.camChunks = [];
    this.micChunks = [];

    this.startedAt = 0;
    this.zoomMarks = [];
    this.speechSegments = [];
    this._speechOpenStart = null;
    this._silenceHold = 0;
    this._audioCtx = null;
    this._analyser = null;
    this._rafId = 0;
    this.active = false;
  }

  /**
   * Step 1: Acquire browser permissions / screen picker FIRST so the OS picker
   * never appears inside the recording and countdown runs smoothly afterward!
   */
  async acquireStreams() {
    if (!navigator.mediaDevices) {
      throw new Error('Media capture is not available in this browser context.');
    }
    try {
      if (this.mode === 'screen-mic' || this.mode === 'screen-cam-mic') {
        if (typeof navigator.mediaDevices.getDisplayMedia !== 'function') {
          throw new Error('Screen recording requires a Chromium/Firefox/Safari desktop browser.');
        }
        this.screenStream = await navigator.mediaDevices.getDisplayMedia({
          video: { frameRate: { ideal: 60, max: 60 }, cursor: 'always' },
          audio: true,
        });
        const vTrack = this.screenStream.getVideoTracks()[0];
        if (vTrack) {
          vTrack.addEventListener('ended', () => {
            if (this.active && this.onStreamEnded) this.onStreamEnded();
          });
        }
      }

      if (this.mode === 'screen-cam-mic') {
        try {
          this.camStream = await navigator.mediaDevices.getUserMedia({
            video: { width: { ideal: 720 }, height: { ideal: 720 }, facingMode: 'user' },
            audio: false,
          });
        } catch {
          this.camStream = null;
        }
      }

      try {
        this.micStream = await navigator.mediaDevices.getUserMedia({
          audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
          video: false,
        });
      } catch {
        if (this.mode === 'voiceover') {
          throw new Error('Microphone permission is required for Voiceover recording.');
        }
        this.micStream = null;
      }
    } catch (err) {
      this.cleanup();
      if (this.onError) this.onError(err);
      throw err;
    }
  }

  /**
   * Step 2: Start MediaRecorders + live VU meter on already-acquired streams
   * (or acquires streams automatically if called directly).
   */
  async start() {
    if (!this.screenStream && !this.camStream && !this.micStream) {
      await this.acquireStreams();
    }
    try {

      this.startedAt = performance.now();
      this.active = true;
      this.zoomMarks = [];
      this.speechSegments = [];

      const vMime = pickRecorderMime('video');
      const aMime = pickRecorderMime('audio');

      if (this.screenStream) {
        this.screenChunks = [];
        const rec = new MediaRecorder(this.screenStream, vMime ? { mimeType: vMime, videoBitsPerSecond: 10_000_000 } : {});
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.screenChunks.push(e.data);
        };
        rec.start(250);
        this.screenRec = rec;
      }

      if (this.camStream) {
        this.camChunks = [];
        const rec = new MediaRecorder(this.camStream, vMime ? { mimeType: vMime, videoBitsPerSecond: 3_500_000 } : {});
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.camChunks.push(e.data);
        };
        rec.start(250);
        this.camRec = rec;
      }

      if (this.micStream) {
        this.micChunks = [];
        const rec = new MediaRecorder(this.micStream, aMime ? { mimeType: aMime } : {});
        rec.ondataavailable = (e) => {
          if (e.data && e.data.size > 0) this.micChunks.push(e.data);
        };
        rec.start(250);
        this.micRec = rec;

        // Live RMS level meter + Voice Activity Detection (VAD) for auto-caption segments
        try {
          this._audioCtx = new AudioContext();
          const src = this._audioCtx.createMediaStreamSource(this.micStream);
          this._analyser = this._audioCtx.createAnalyser();
          this._analyser.fftSize = 512;
          src.connect(this._analyser);
        } catch {
          this._audioCtx = null;
        }
      }

      const buf = this._analyser ? new Uint8Array(this._analyser.fftSize) : null;
      const tick = () => {
        if (!this.active) return;
        const elapsed = (performance.now() - this.startedAt) / 1000;
        if (this.onTick) this.onTick(elapsed);

        if (this._analyser && buf) {
          this._analyser.getByteTimeDomainData(buf);
          let sumSq = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            sumSq += v * v;
          }
          const rms = Math.min(1, Math.sqrt(sumSq / buf.length) * 3.8);
          if (this.onLevel) this.onLevel(rms);

          // Simple VAD phrase segmentation
          if (rms > 0.14) {
            if (this._speechOpenStart === null) this._speechOpenStart = elapsed;
            this._silenceHold = 0;
          } else if (this._speechOpenStart !== null) {
            this._silenceHold += 0.016;
            if (this._silenceHold > 0.45) {
              if (elapsed - this._speechOpenStart > 0.35) {
                this.speechSegments.push({
                  start: Number(this._speechOpenStart.toFixed(2)),
                  end: Number(elapsed.toFixed(2)),
                });
              }
              this._speechOpenStart = null;
              this._silenceHold = 0;
            }
          }
        }
        this._rafId = requestAnimationFrame(tick);
      };
      this._rafId = requestAnimationFrame(tick);
    } catch (err) {
      this.cleanup();
      if (this.onError) this.onError(err);
      throw err;
    }
  }

  markZoomBeat() {
    if (!this.active) return null;
    const t = Number(((performance.now() - this.startedAt) / 1000).toFixed(2));
    this.zoomMarks.push(t);
    return t;
  }

  async stop() {
    if (!this.active) return null;
    this.active = false;
    cancelAnimationFrame(this._rafId);
    const duration = Math.max(1.0, Number(((performance.now() - this.startedAt) / 1000).toFixed(2)));

    if (this._speechOpenStart !== null && duration - this._speechOpenStart > 0.3) {
      this.speechSegments.push({
        start: Number(this._speechOpenStart.toFixed(2)),
        end: duration,
      });
    }

    const stopRec = (rec, chunks, fallbackType) =>
      new Promise((resolve) => {
        if (!rec || rec.state === 'inactive') {
          resolve(null);
          return;
        }
        rec.onstop = () => {
          const blob = new Blob(chunks, { type: rec.mimeType || fallbackType });
          resolve(blob.size > 0 ? blob : null);
        };
        try {
          rec.stop();
        } catch {
          resolve(null);
        }
      });

    const [screenBlob, camBlob, micBlob] = await Promise.all([
      stopRec(this.screenRec, this.screenChunks, 'video/webm'),
      stopRec(this.camRec, this.camChunks, 'video/webm'),
      stopRec(this.micRec, this.micChunks, 'audio/webm'),
    ]);

    this.cleanup();

    const stamp = new Date().toTimeString().slice(0, 8).replace(/:/g, '');
    const screenMedia = screenBlob ? await saveMediaToVault(screenBlob, `recording-screen-${stamp}.webm`) : null;
    const camMedia = camBlob ? await saveMediaToVault(camBlob, `recording-cam-${stamp}.webm`) : null;
    const micMedia = micBlob ? await saveMediaToVault(micBlob, `recording-voice-${stamp}.webm`) : null;

    return {
      duration,
      screenMedia,
      camMedia,
      micMedia,
      zoomMarks: [...this.zoomMarks],
      speechSegments: [...this.speechSegments],
    };
  }

  cleanup() {
    this.active = false;
    cancelAnimationFrame(this._rafId);
    [this.screenStream, this.camStream, this.micStream].forEach((st) => {
      if (st) st.getTracks().forEach((tr) => tr.stop());
    });
    if (this._audioCtx) {
      this._audioCtx.close().catch(() => {});
      this._audioCtx = null;
    }
    this.screenStream = null;
    this.camStream = null;
    this.micStream = null;
  }
}
