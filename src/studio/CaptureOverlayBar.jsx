import React, { useEffect, useRef, useState } from 'react';
import { Icon } from '../design-system/components/Icons';
import { DemoCaptureSession } from './captureEngine';

/**
 * Floating Glass Native Capture Bar ("Record Mode")
 * Lets users record Screen/Window + Independent Webcam PiP + Mic Voiceover straight into LvnRotate
 * with 3-2-1 countdown, live audio level meter, and Mark Zoom Beat timestamps.
 */
export default function CaptureOverlayBar({ onComplete, onClose, onNotify }) {
  const [mode, setMode] = useState('screen-mic'); // 'screen-mic' | 'screen-cam-mic' | 'voiceover'
  const [phase, setPhase] = useState('setup'); // 'setup' | 'picking' | 'countdown' | 'recording' | 'saving'
  const [countdown, setCountdown] = useState(3);
  const [elapsed, setElapsed] = useState(0);
  const [level, setLevel] = useState(0);
  const [zoomMarkCount, setZoomMarkCount] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const sessionRef = useRef(null);
  const stoppingRef = useRef(false);

  const stopRecording = async () => {
    if (!sessionRef.current || stoppingRef.current) return;
    stoppingRef.current = true;
    setPhase('saving');
    try {
      const result = await sessionRef.current.stop();
      sessionRef.current = null;
      if (result && (result.screenMedia || result.camMedia || result.micMedia)) {
        onComplete?.(result, mode);
        onClose?.();
      } else {
        setErrorMsg('No media captured — try recording for at least 1 second.');
        setPhase('setup');
      }
    } catch (err) {
      setErrorMsg(err?.message || 'Could not save recording');
      setPhase('setup');
    } finally {
      stoppingRef.current = false;
    }
  };

  useEffect(() => {
    const onKey = (e) => {
      if (phase === 'recording' && (e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        const t = sessionRef.current?.markZoomBeat();
        if (t !== null && t !== undefined) {
          setZoomMarkCount((c) => c + 1);
          onNotify?.(`Marked zoom beat at ${t.toFixed(1)}s`);
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, onNotify]);

  useEffect(() => {
    return () => {
      sessionRef.current?.cleanup();
    };
  }, []);

  const beginRecording = async () => {
    setErrorMsg('');
    const session = new DemoCaptureSession({
      mode,
      onLevel: (v) => setLevel(v),
      onTick: (t) => setElapsed(t),
      onError: (err) => {
        const msg = err?.name === 'NotAllowedError' ? 'Permission cancelled' : err?.message || 'Capture failed';
        setErrorMsg(msg);
        onNotify?.(msg);
      },
      onStreamEnded: () => {
        // User clicked browser's native "Stop sharing" -> save cleanly!
        stopRecording();
      },
    });
    sessionRef.current = session;

    try {
      // 1. Acquire screen/mic stream FIRST (so OS picker doesn't interrupt countdown!)
      setPhase('picking');
      await session.acquireStreams();

      // 2. Crisp 3-2-1 countdown once stream is live
      setPhase('countdown');
      for (let c = 3; c >= 1; c--) {
        setCountdown(c);
        await new Promise((r) => setTimeout(r, 600));
      }
      await session.start();
      setZoomMarkCount(0);
      setElapsed(0);
      setPhase('recording');
      onNotify?.('Recording live');
    } catch (err) {
      session.cleanup();
      sessionRef.current = null;
      if (!errorMsg) {
        setErrorMsg(err?.name === 'NotAllowedError' ? 'Permission cancelled' : err?.message || 'Capture unavailable');
      }
      setPhase('setup');
    }
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    const d = Math.floor((sec % 1) * 10);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}.${d}`;
  };

  return (
    <div className="capture-float-bar" role="dialog" aria-label="LvnRotate Capture Studio">
      {phase === 'setup' && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginRight: 4 }}>
            <Icon name="record" size={15} />
            <strong style={{ fontSize: 12.5 }}>Record</strong>
          </div>
          <div className="shots-segmented" style={{ width: 'auto' }}>
            {[
              { id: 'screen-mic', label: 'Screen' },
              { id: 'screen-cam-mic', label: 'Screen + Cam' },
              { id: 'voiceover', label: 'Voice' },
            ].map((m) => (
              <button
                key={m.id}
                type="button"
                className={`shots-seg-btn ${mode === m.id ? 'active' : ''}`}
                style={{ padding: '0 9px', fontSize: 11 }}
                onClick={() => {
                  setMode(m.id);
                  setErrorMsg('');
                }}
              >
                {m.label}
              </button>
            ))}
          </div>
          <button type="button" className="shots-pill-btn cta-white" style={{ height: 32 }} onClick={beginRecording}>
            <Icon name="record" size={13} />
            <span>Start</span>
          </button>
          {errorMsg && (
            <span style={{ fontSize: 11, color: 'var(--danger)', fontWeight: 600, maxWidth: 180, overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {errorMsg}
            </span>
          )}
          <button type="button" className="shots-pill-btn icon-only" style={{ height: 32, width: 32 }} onClick={onClose} aria-label="Close Capture">
            <Icon name="close" size={14} />
          </button>
        </>
      )}

      {phase === 'picking' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 8px' }}>
          <Icon name="monitor" size={14} />
          <span style={{ fontSize: 12, fontWeight: 600 }}>Choose window or mic…</span>
        </div>
      )}

      {phase === 'countdown' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px' }}>
          <span className="capture-rec-dot" />
          <span style={{ fontWeight: 800, fontSize: 14 }}>Recording in {countdown}…</span>
        </div>
      )}

      {phase === 'recording' && (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="capture-rec-dot" />
            <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 13 }}>{formatTimer(elapsed)}</span>
          </div>

          <div className="capture-vu-track" title="Live microphone level">
            <div className="capture-vu-fill" style={{ width: `${Math.round(Math.max(4, level * 100))}%` }} />
          </div>

          {mode !== 'voiceover' && (
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 30, fontSize: 11 }}
              title="Mark a Smart Zoom focus point (Ctrl+Shift+M)"
              onClick={() => {
                const t = sessionRef.current?.markZoomBeat();
                if (t !== null && t !== undefined) setZoomMarkCount((c) => c + 1);
              }}
            >
              <Icon name="loupe" size={12} />
              <span>Mark Zoom {zoomMarkCount > 0 ? `(${zoomMarkCount})` : ''}</span>
            </button>
          )}

          <button
            type="button"
            className="shots-pill-btn"
            style={{ height: 30, background: '#e11d48', color: '#ffffff', borderColor: '#fb7185' }}
            onClick={stopRecording}
          >
            <span>Stop &amp; Apply</span>
          </button>
        </>
      )}

      {phase === 'saving' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 10px' }}>
          <Icon name="sparkles" size={14} />
          <span style={{ fontSize: 12, fontWeight: 600 }}>Saving to local Media Vault &amp; building timeline…</span>
        </div>
      )}
    </div>
  );
}
