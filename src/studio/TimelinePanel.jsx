import React, { useEffect, useRef, useState } from 'react';
import db from '../data/db.json';
import { Icon } from '../design-system/components/Icons';
import StudioContextMenu from '../design-system/components/StudioContextMenu';
import { extractWaveformPeaks } from './soundEngine';

const DEVICE_MAP = Object.fromEntries(db.devices.map((d) => [d.id, d]));

// Timeline invariants (audit §3.2/§3.4): one minimum clip length and one
// snap tolerance everywhere in the panel, matching the StudioView resolver
// (0.2s min, 0.08s neighbour snap). Do not re-introduce per-track values.
const MIN_CLIP_LEN = 0.2;
const SNAP_TOL = 0.08;

function AudioWaveformSvg({ peaks, muted }) {
  const bars = Array.isArray(peaks) && peaks.length > 0 ? peaks : Array.from({ length: 64 }, (_, i) => 0.25 + 0.55 * Math.abs(Math.sin(i * 0.55)));
  return (
    <svg
      viewBox={`0 0 ${bars.length * 3} 22`}
      preserveAspectRatio="none"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: muted ? 0.22 : 0.62, pointerEvents: 'none' }}
    >
      {bars.map((v, i) => {
        const h = Math.max(2, v * 18);
        return <rect key={i} x={i * 3} y={(22 - h) / 2} width="2" height={h} rx="1" fill="currentColor" />;
      })}
    </svg>
  );
}

export default function TimelinePanel({
  project,
  slideCount = 1,
  playAllSlides = false,
  autoSfx = true,
  currentTime,
  isPlaying,
  selectedAnimClip,
  selectedOverlayId,
  selectedDeviceUid,
  selectedScreenZoomId = null,
  onTogglePlay,
  onTogglePlayReel,
  onToggleAutoSfx,
  onSeek,
  onChangeDuration,
  onAddCameraAnim,
  onAddDeviceAnim,
  onAddDeviceKeyframe,
  onAddCameraKeyframe,
  onAddFlyInOut,
  autoKeyEnabled = false,
  onToggleAutoKey,
  onAddScreenZoom,
  onSelectScreenZoom,
  onSplitAtPlayhead,
  onAddMarker,
  onDeleteMarker,
  onSelectAnimClip,
  onSelectOverlay,
  onSelectDevice,
  onAddTextOverlay,
  onAddCalloutOverlay,
  onAddCursorOverlay,
  onAddDemoLayer,
  onTriggerAddImageOverlay,
  onTriggerAddAudioTrack,
  onToggleAudioMute,
  onDeleteAudioTrack,
  onMoveClipTiming,
}) {
  const [height, setHeight] = useState(224);
  const [zoom, setZoom] = useState(1);
  const [snapEnabled, setSnapEnabled] = useState(true);
  const [camExpanded, setCamExpanded] = useState(false);
  const [expandedDevices, setExpandedDevices] = useState({});
  const [addMenuOpen, setAddMenuOpen] = useState(false);
  const [tlCtxMenu, setTlCtxMenu] = useState(null);
  const [waveMap, setWaveMap] = useState({});
  // Time (seconds) of the snap target the current drag snapped to, or null.
  // Rendered as a visible snap line while a drag is snapping (§3.2).
  const [snapIndicator, setSnapIndicator] = useState(null);
  // Right gutter (px) reserved in the ruler so the last tick label clears the
  // SFX/zoom controls; measured from the zoom box (§3.6). The lanes track
  // gets the same width so ruler and lanes share one px-per-second scale.
  const [rulerPad, setRulerPad] = useState(264);
  // Width (px) of the timeline body's vertical scrollbar, if any (§3.7d).
  // The ruler row is shortened by the same amount so ruler and lanes tracks
  // measure from the same container width.
  const [vScrollW, setVScrollW] = useState(0);

  const rulerTrackRef = useRef(null);
  const lanesScrollRef = useRef(null);
  const rulerScrollRef = useRef(null);
  const zoomBoxRef = useRef(null);
  const bodyRef = useRef(null);
  // rAF throttle for clip drags (§3.3): at most one onMoveClipTiming per frame.
  const dragRafRef = useRef(0);
  const dragPendingRef = useRef(null);

  useEffect(() => {
    let alive = true;
    (project.audioTracks || []).forEach((au) => {
      if (au.peaks || waveMap[au.id] || !au.url) return;
      extractWaveformPeaks(au.url, 72).then((peaks) => {
        if (alive && peaks) setWaveMap((m) => ({ ...m, [au.id]: peaks }));
      });
    });
    return () => {
      alive = false;
    };
  }, [project.audioTracks]);

  // Measure the zoom-box width (§3.6) and the body's vertical scrollbar
  // width (§3.7d); both feed the shared ruler/lanes track geometry below.
  // In headless Chromium scrollbars are overlays (0px) — the compensation is
  // a no-op there and only engages in browsers with classic scrollbars.
  useEffect(() => {
    const zoomEl = zoomBoxRef.current;
    const bodyEl = bodyRef.current;
    const measureZoom = () => {
      if (zoomEl) setRulerPad(Math.ceil(zoomEl.getBoundingClientRect().width) + 16);
    };
    const measureBody = () => {
      if (bodyEl) setVScrollW(Math.max(0, bodyEl.offsetWidth - bodyEl.clientWidth));
    };
    measureZoom();
    measureBody();
    const ro = new ResizeObserver(() => {
      measureZoom();
      measureBody();
    });
    if (zoomEl) ro.observe(zoomEl);
    if (bodyEl) ro.observe(bodyEl);
    return () => ro.disconnect();
  }, []);

  const duration = Math.max(1, project.duration || 4);
  const pct = (t) => `${Math.max(0, Math.min(100, (t / duration) * 100))}%`;

  // Clamp one track's clips for RENDERING only (§3.1, §3.7a/c): drop
  // zero/negative-length clips (no phantom bars), shift later clips right so
  // no two bars ever overlap in the same lane, and drop anything that starts
  // at or past the slide end (no piling at left:100% after a duration
  // shrink). Lengths are preserved; only positions move. The stored data is
  // untouched here — StudioView's resolver owns the data-side repair.
  const clampTrackForRender = (clips) => {
    const sorted = [...(clips || [])]
      .filter((c) => (c.endTime - c.startTime) > 0)
      .sort((a, b) => a.startTime - b.startTime || a.endTime - b.endTime);
    const out = [];
    let prevEnd = 0;
    for (const c of sorted) {
      const len = c.endTime - c.startTime;
      const s = Math.max(c.startTime, prevEnd);
      if (s >= duration) continue;
      const e = Math.min(duration, s + len);
      if (e - s <= 0) continue;
      out.push({ clip: c, start: s, end: e });
      prevEnd = e;
    }
    return out;
  };

  // Render-clamped entries for the track a drag meta belongs to, so drags
  // start from the bar's displayed position and clamp against the displayed
  // neighbours. Overlays each own a lane, so they have no neighbours.
  const trackEntriesFor = (meta) => {
    if (meta.kind === 'camera') return clampTrackForRender(project.cameraAnimations || []);
    if (meta.kind === 'device') {
      const dev = (project.devices || []).find((d) => d.uid === meta.deviceUid);
      return clampTrackForRender(dev?.animations || []);
    }
    if (meta.kind === 'screenZoom') {
      return clampTrackForRender(
        (project.screenZooms || []).map((z) => ({ ...z, startTime: z.startTime || 0, endTime: z.endTime || 1.8 }))
      );
    }
    // Plan 2: overlay keyframe clips drag against the neighbours in their
    // own overlay's animations track.
    if (meta.kind === 'overlayClip') {
      const ov = (project.overlays || []).find((o) => o.id === meta.overlayId);
      return clampTrackForRender(ov?.animations || []);
    }
    return [];
  };

  // Render-clamped tracks, computed once per render (§3.1).
  const clampedCamera = clampTrackForRender(project.cameraAnimations || []);
  const clampedZooms = clampTrackForRender(
    (project.screenZooms || []).map((z) => ({ ...z, startTime: z.startTime || 0, endTime: z.endTime || 1.8 }))
  );

  const syncScroll = (source) => {
    if (!lanesScrollRef.current || !rulerScrollRef.current) return;
    if (source === 'lanes') {
      rulerScrollRef.current.scrollLeft = lanesScrollRef.current.scrollLeft;
    } else {
      lanesScrollRef.current.scrollLeft = rulerScrollRef.current.scrollLeft;
    }
  };

  const scrubAtClientX = (clientX) => {
    const target = rulerTrackRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / Math.max(1, rect.width)));
    onSeek(Number((ratio * duration).toFixed(2)));
  };

  const handleRulerPointerDown = (e) => {
    e.preventDefault();
    scrubAtClientX(e.clientX);
    const onMove = (ev) => scrubAtClientX(ev.clientX);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleResizePointerDown = (e) => {
    e.preventDefault();
    const startY = e.clientY;
    const startH = height;
    const onMove = (ev) => {
      const next = Math.max(104, Math.min(440, startH + (startY - ev.clientY)));
      setHeight(next);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const startDragClip = (e, meta, edge = 'move') => {
    e.stopPropagation();
    const target = rulerTrackRef.current;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    const startX = e.clientX;
    const origStart = meta.startTime;
    const origEnd = meta.endTime;
    const origLen = Math.max(MIN_CLIP_LEN, origEnd - origStart);
    // Neighbours on this track (render-clamped, so they match the bars on
    // screen). Overlays have no neighbours — each overlay owns its lane.
    const entries = trackEntriesFor(meta);
    const idx = entries.findIndex((en) => en.clip.id === meta.id);
    const prev = idx > 0 ? entries[idx - 1] : null;
    const next = idx >= 0 && idx < entries.length - 1 ? entries[idx + 1] : null;

    // Snap one value to the nearest target within SNAP_TOL (0.08s, unified
    // with the StudioView resolver — §3.2). Returns the snapped value, or
    // null when nothing is in range.
    const snapTo = (val, targets) => {
      if (!snapEnabled) return null;
      for (const tg of targets) {
        if (tg == null || Number.isNaN(tg)) continue;
        if (Math.abs(val - tg) <= SNAP_TOL) return tg;
      }
      return null;
    };

    const applyDrag = (clientX) => {
      const dxRatio = (clientX - startX) / Math.max(1, rect.width);
      const dt = dxRatio * duration;
      let nextStart = origStart;
      let nextEnd = origEnd;
      let snappedAt = null; // time where the snap line is drawn, if snapping
      if (edge === 'move') {
        let s = Math.max(0, Math.min(duration - origLen, origStart + dt));
        // Snap the START edge first (neighbour edges, 0, end, playhead,
        // markers), then the END edge (so the dragged clip's end can snap
        // flush against the next clip's start).
        const startHit = snapTo(s, [
          prev ? prev.end : null,
          next ? next.start - origLen : null,
          0,
          duration - origLen,
          currentTime,
          ...(project.markers || []).map((m) => m.time),
        ]);
        if (startHit != null) {
          s = startHit;
          snappedAt = startHit;
        } else {
          const endHit = snapTo(s + origLen, [
            next ? next.start : null,
            duration,
            currentTime,
            ...(project.markers || []).map((m) => m.time),
          ]);
          if (endHit != null) {
            s = endHit - origLen;
            snappedAt = endHit;
          }
        }
        // Collision clamp (§3.1): never overlap a neighbour — the dragged
        // clip stops flush against it. Abutting clips stay legal.
        if (origLen >= duration) {
          s = 0;
        } else {
          const lo = prev ? prev.end : 0;
          const hi = next ? next.start - origLen : duration - origLen;
          s = Math.min(Math.max(s, lo), Math.max(lo, hi));
        }
        nextStart = s;
        nextEnd = Math.min(duration, s + origLen);
      } else if (edge === 'left') {
        let s = Math.max(0, Math.min(origEnd - MIN_CLIP_LEN, origStart + dt));
        const hit = snapTo(s, [
          prev ? prev.end : null,
          0,
          currentTime,
          ...(project.markers || []).map((m) => m.time),
        ]);
        if (hit != null) {
          s = hit;
          snappedAt = hit;
        }
        // Clamp to the previous clip's end; never below MIN_CLIP_LEN.
        const lo = prev ? prev.end : 0;
        s = Math.max(lo, Math.min(origEnd - MIN_CLIP_LEN, s));
        nextStart = s;
        nextEnd = origEnd;
      } else if (edge === 'right') {
        let en = Math.max(origStart + MIN_CLIP_LEN, Math.min(duration, origEnd + dt));
        const hit = snapTo(en, [
          next ? next.start : null,
          duration,
          currentTime,
          ...(project.markers || []).map((m) => m.time),
        ]);
        if (hit != null) {
          en = hit;
          snappedAt = hit;
        }
        // Clamp to the next clip's start; never below MIN_CLIP_LEN.
        const hi = next ? next.start : duration;
        en = Math.min(hi, Math.max(origStart + MIN_CLIP_LEN, en));
        nextStart = origStart;
        nextEnd = en;
      }
      setSnapIndicator(snappedAt);
      onMoveClipTiming(meta, Number(nextStart.toFixed(2)), Number(nextEnd.toFixed(2)), edge);
    };

    // rAF throttle (§3.3): coalesce pointermoves to one update per frame.
    // The final position is flushed on pointerup so the drop always lands.
    const onMove = (ev) => {
      dragPendingRef.current = ev.clientX;
      if (dragRafRef.current) return;
      dragRafRef.current = requestAnimationFrame(() => {
        dragRafRef.current = 0;
        const cx = dragPendingRef.current;
        dragPendingRef.current = null;
        if (cx != null) applyDrag(cx);
      });
    };
    const onUp = () => {
      if (dragRafRef.current) {
        cancelAnimationFrame(dragRafRef.current);
        dragRafRef.current = 0;
      }
      if (dragPendingRef.current != null) {
        const cx = dragPendingRef.current;
        dragPendingRef.current = null;
        applyDrag(cx);
      }
      setSnapIndicator(null);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const stepSec = zoom >= 1.8 ? 0.25 : duration <= 6 ? 0.5 : 1;
  const ticks = [];
  for (let i = 0; i * stepSec <= duration + 0.001; i++) {
    ticks.push(Number((i * stepSec).toFixed(2)));
  }
  // The loop above can stop short of the end (e.g. 4.2s with 0.5s steps
  // stops at 4.0s) — always include the final tick (§3.6).
  if (ticks.length === 0 || duration - ticks[ticks.length - 1] > 0.001) {
    ticks.push(Number(duration.toFixed(2)));
  }

  // One shared track width for ruler and lanes (§3.6/§3.7d): the ruler's
  // right gutter (zoom controls) is subtracted from BOTH, so a % on the
  // ruler maps to the same pixels as the same % in the lanes, and the last
  // tick label ends left of the SFX/zoom controls instead of under them.
  const innerTrackWidth = `calc(${Math.round(zoom * 100)}% - ${rulerPad}px)`;

  return (
    <section
      className="studio-timeline"
      style={{ height }}
      onWheel={(e) => {
        if (e.ctrlKey || e.metaKey) {
          e.preventDefault();
          setZoom((z) => Number(Math.max(1, Math.min(4, z + (e.deltaY < 0 ? 0.25 : -0.25))).toFixed(2)));
        }
      }}
      onContextMenu={(e) => {
        e.preventDefault();
        setTlCtxMenu({ x: e.clientX, y: e.clientY });
      }}
    >
      <div
        className="timeline-resize-bar"
        title="Drag to resize timeline"
        onPointerDown={handleResizePointerDown}
      />

      {/* Top Toolbar + Ruler */}
      <div className="timeline-toolbar">
        <div className="timeline-controls-left">
          <button
            type="button"
            className={`tl-icon-btn ${isPlaying && !playAllSlides ? 'playing' : ''}`}
            title={isPlaying ? 'Pause (Space)' : 'Play Slide (Space)'}
            aria-label={isPlaying ? 'Pause' : 'Play'}
            onClick={onTogglePlay}
          >
            <Icon name={isPlaying && !playAllSlides ? 'pause' : 'play'} size={14} />
          </button>

          {slideCount > 1 && (
            <button
              type="button"
              className={`tl-icon-btn ${isPlaying && playAllSlides ? 'playing' : ''}`}
              style={{ width: 'auto', padding: '0 8px', fontSize: 10.5, fontWeight: 700, gap: 4 }}
              title="Play Full Multi-Slide Storyboard Reel"
              onClick={onTogglePlayReel}
            >
              <Icon name={isPlaying && playAllSlides ? 'pause' : 'wand'} size={11} />
              <span>Reel</span>
            </button>
          )}

          <button
            type="button"
            className="tl-icon-btn"
            title="Jump to start (0.00s)"
            aria-label="Jump to start"
            onClick={() => onSeek(0)}
          >
            <Icon name="rotateCcw" size={13} />
          </button>

          <button
            type="button"
            className="tl-icon-btn"
            style={{ width: 'auto', padding: '0 7px', fontSize: 10.5, fontWeight: 700, gap: 3 }}
            title="Animate device Flying In at start (IN)"
            onClick={() => onAddFlyInOut?.('in')}
          >
            <span>Fly In</span>
          </button>

          <button
            type="button"
            className="tl-icon-btn"
            style={{ width: 'auto', padding: '0 7px', fontSize: 10.5, fontWeight: 700, gap: 3 }}
            title="Animate device Flying Out at end (OUT)"
            onClick={() => onAddFlyInOut?.('out')}
          >
            <span>Fly Out</span>
          </button>

          <button
            type="button"
            className="tl-icon-btn"
            style={{
              width: 'auto',
              padding: '0 7px',
              fontSize: 10.5,
              fontWeight: 700,
              gap: 3,
              ...(autoKeyEnabled ? { background: '#ef4444', color: '#ffffff', borderColor: '#ef4444' } : {}),
            }}
            title={autoKeyEnabled ? 'Auto-Key ON: 3D moves automatically record keyframes!' : 'Manual Mode: click to enable Auto-Key recording'}
            onClick={() => onToggleAutoKey?.()}
          >
            <span>{autoKeyEnabled ? '● Auto' : 'Auto'}</span>
          </button>

          <button
            type="button"
            className="tl-icon-btn"
            style={{ width: 'auto', padding: '0 7px', fontSize: 10.5, fontWeight: 700, gap: 3, background: 'var(--btn-cta-bg)', color: 'var(--btn-cta-ink)' }}
            title="Add Next Sequential Animation right after the previous one (auto-extends timeline!)"
            aria-label="Add Next Animation"
            onClick={() => (selectedDeviceUid ? onAddDeviceAnim?.(selectedDeviceUid, true) : onAddCameraAnim?.(true))}
          >
            <span>+ Next</span>
          </button>

          <div className="tl-time-pill" title="Current playhead time">
            <input
              type="number"
              step="0.1"
              min="0"
              max={duration}
              value={Number(currentTime.toFixed(2))}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                if (!Number.isNaN(v)) onSeek(Math.max(0, Math.min(duration, v)));
              }}
            />
            <span style={{ color: 'var(--primary-60)', fontSize: 10 }}>s</span>
          </div>

          <div className="tl-time-pill" title="Total movie duration">
            <input
              type="number"
              step="0.5"
              min="1"
              max="20"
              value={Number(duration.toFixed(2))}
              onChange={(e) => {
                const v = parseFloat(e.target.value);
                if (!Number.isNaN(v)) onChangeDuration(Math.max(1, Math.min(20, v)));
              }}
            />
            <span style={{ color: 'var(--primary-60)', fontSize: 10 }}>s</span>
          </div>
        </div>

        <div
          className="timeline-ruler-wrap"
          style={{ position: 'relative', marginRight: vScrollW }}
        >
          <div
            ref={rulerScrollRef}
            onScroll={() => syncScroll('ruler')}
            style={{
              width: '100%',
              height: '100%',
              overflowX: zoom > 1 ? 'auto' : 'hidden',
              overflowY: 'hidden',
              scrollbarWidth: 'none',
            }}
          >
            <div
              ref={rulerTrackRef}
              onPointerDown={handleRulerPointerDown}
              style={{
                position: 'relative',
                width: innerTrackWidth,
                height: '100%',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {ticks.map((t, idx) => {
                const isFirst = idx === 0;
                const isLast = idx === ticks.length - 1;
                return (
                  <div
                    key={t}
                    style={{
                      position: 'absolute',
                      left: pct(t),
                      bottom: 0,
                      height: '100%',
                      transform: isFirst ? 'translateX(4px)' : isLast ? 'translateX(-100%)' : 'translateX(-50%)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: isFirst ? 'flex-start' : isLast ? 'flex-end' : 'center',
                      justifyContent: 'flex-end',
                      paddingBottom: 5,
                      gap: 2,
                      fontSize: 10,
                      fontWeight: 600,
                      color: 'var(--primary-60)',
                      fontVariantNumeric: 'tabular-nums',
                      pointerEvents: 'none',
                      paddingRight: isLast ? 4 : 0,
                    }}
                  >
                    <span>{t}s</span>
                    <span style={{ width: 1, height: 6, background: 'var(--glass-rim-hard)' }} />
                  </div>
                );
              })}
              {/* Beat Markers along Ruler */}
              {(project.markers || []).map((mk) => (
                <button
                  key={mk.id}
                  type="button"
                  className="timeline-marker-flag"
                  style={{ left: pct(mk.time) }}
                  title={`${mk.label || 'Marker'} (${mk.time.toFixed(2)}s) — Click to jump, right-click to remove`}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    onSeek(mk.time);
                  }}
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onDeleteMarker?.(mk.id);
                  }}
                />
              ))}
              <div className="timeline-playhead-head" style={{ left: pct(currentTime) }} />
              {snapIndicator != null && (
                <div
                  className="timeline-snap-indicator"
                  title={`Snapped to ${snapIndicator.toFixed(2)}s`}
                  style={{
                    position: 'absolute',
                    top: 0,
                    bottom: 0,
                    left: pct(snapIndicator),
                    width: 2,
                    marginLeft: -1,
                    background: '#38bdf8',
                    zIndex: 20,
                    pointerEvents: 'none',
                  }}
                />
              )}
            </div>
          </div>

          {/* Pro NLE Quick Tools + Zoom Pill (Right side of Ruler) */}
          <div ref={zoomBoxRef} className="timeline-zoom-box" style={{ right: 12, gap: 4 }} onPointerDown={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="icon-btn-xs"
              title="Split clip or layer at playhead (B)"
              aria-label="Split clip or layer at playhead"
              onClick={() => onSplitAtPlayhead?.()}
            >
              <Icon name="scissors" size={11} />
            </button>
            <button
              type="button"
              className="icon-btn-xs"
              style={snapEnabled ? { color: '#38bdf8' } : {}}
              title={snapEnabled ? 'Magnetic Snap ON (N)' : 'Magnetic Snap OFF'}
              aria-label="Toggle Magnetic Snap"
              onClick={() => setSnapEnabled((v) => !v)}
            >
              <Icon name="magnet" size={11} />
            </button>
            <button
              type="button"
              className="icon-btn-xs"
              title="Add Beat Marker at playhead (M)"
              aria-label="Add Beat Marker"
              onClick={() => onAddMarker?.()}
            >
              <Icon name="flag" size={11} />
            </button>
            <button
              type="button"
              className="icon-btn-xs"
              style={{
                width: 'auto',
                padding: '0 5px',
                fontSize: 9.5,
                fontWeight: 700,
                color: autoSfx ? '#43d25a' : 'var(--primary-36)',
              }}
              title="Auto-SFX Studio Foley Sync (clicks, whooshes, pops)"
              onClick={() => onToggleAutoSfx?.()}
            >
              SFX
            </button>
            <span style={{ width: 1, height: 12, background: 'var(--glass-border)' }} />
            <Icon name="search" size={11} />
            <input
              type="range"
              min="1"
              max="4"
              step="0.2"
              value={zoom}
              aria-label="Timeline zoom"
              title="Zoom timeline (or Ctrl + Wheel)"
              onChange={(e) => setZoom(Number(e.target.value))}
            />
            <span style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--primary-60)', minWidth: 24, textAlign: 'right' }}>
              {zoom.toFixed(1)}×
            </span>
          </div>
        </div>
      </div>

      {/* Tracks & Lanes */}
      <div className="timeline-body" ref={bodyRef}>
        <div className="timeline-tracks-labels">
          {/* Camera Track */}
          <div className="timeline-track-label-row" onClick={() => setCamExpanded((v) => !v)}>
            <Icon name={camExpanded ? 'chevronDown' : 'chevronRight'} size={12} />
            <Icon name="camera" size={13} />
            <span>Camera</span>
          </div>
          {camExpanded && (
            <>
              <div className="timeline-track-label-row sub">Position Z</div>
              <div className="timeline-track-label-row sub">Rotation X / Y</div>
            </>
          )}

          {/* Device Tracks */}
          {project.devices.map((dev) => {
            const spec = DEVICE_MAP[dev.deviceId] || db.devices[0];
            const isExp = Boolean(expandedDevices[dev.uid]);
            return (
              <React.Fragment key={dev.uid}>
                <div
                  className={`timeline-track-label-row ${selectedDeviceUid === dev.uid ? 'selected' : ''}`}
                  onClick={() => {
                    onSelectDevice(dev.uid);
                    setExpandedDevices((m) => ({ ...m, [dev.uid]: !m[dev.uid] }));
                  }}
                >
                  <Icon name={isExp ? 'chevronDown' : 'chevronRight'} size={12} />
                  <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {spec.name}
                  </span>
                  <button
                    type="button"
                    className="icon-btn-xs"
                    title="Add device movement keyframe"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onAddDeviceKeyframe) onAddDeviceKeyframe(dev.uid);
                      else onAddDeviceAnim(dev.uid);
                    }}
                  >
                    <Icon name="plus" size={12} />
                  </button>
                </div>
                {isExp && (
                  <>
                    <div className="timeline-track-label-row sub">Screen</div>
                    <div className="timeline-track-label-row sub">Movement</div>
                  </>
                )}
              </React.Fragment>
            );
          })}

          {/* Screen-Space Smart Zoom Track */}
          <div className="timeline-track-label-row" onClick={() => onAddScreenZoom?.()}>
            <Icon name="loupe" size={13} />
            <span style={{ flex: 1 }}>Smart Zoom</span>
            <button
              type="button"
              className="icon-btn-xs"
              title="Add Screen-Space Smart Zoom at playhead"
              onClick={(e) => {
                e.stopPropagation();
                onAddScreenZoom?.();
              }}
            >
              <Icon name="plus" size={12} />
            </button>
          </div>

          {/* Text, Metric Card, Cursor, Demo FX & Image Overlays */}
          {(project.overlays || []).map((ov) => {
            const ovIconMap = {
              callout: 'card',
              cursor: 'cursor',
              image: 'image',
              loupe: 'loupe',
              highlight: 'spotlight',
              redact: 'blur',
              keystroke: 'keyboard',
              arrow: 'arrowCurve',
              captions: 'captions',
              chapter: 'flag',
              webcam: 'webcam',
            };
            const ovIcon = ovIconMap[ov.type] || 'text';
            const ovLabel =
              ov.type === 'callout'
                ? `${ov.value || '+148%'} · ${ov.title || 'Card'}`
                : ov.type === 'keystroke'
                  ? ov.keys || '⌘ + K'
                  : ov.type === 'captions'
                    ? 'Kinetic Captions'
                    : ov.type === 'text'
                      ? String(ov.text || 'Text').replace(/\n/g, ' ')
                      : ov.name || ov.label || ov.type;
            return (
              <div
                key={ov.id}
                className={`timeline-track-label-row ${selectedOverlayId === ov.id ? 'selected' : ''}`}
                onClick={() => onSelectOverlay(ov.id)}
              >
                <Icon name={ovIcon} size={13} />
                <span style={{ flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {ovLabel}
                </span>
                {ov.behind && (
                  <span style={{ fontSize: 9.5, opacity: 0.72, fontWeight: 700 }}>BACK</span>
                )}
              </div>
            );
          })}

          {/* Audio Tracks */}
          {(project.audioTracks || []).map((au) => (
            <div key={au.id} className="timeline-track-label-row">
              <Icon name="music" size={13} />
              <span
                style={{
                  flex: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  opacity: au.muted ? 0.45 : 1,
                }}
              >
                {au.name}
              </span>
              <button
                type="button"
                className="icon-btn-xs"
                title={au.muted ? 'Unmute audio' : 'Mute audio'}
                onClick={() => onToggleAudioMute(au.id)}
              >
                <span style={{ fontSize: 9.5, fontWeight: 700 }}>{au.muted ? 'OFF' : 'ON'}</span>
              </button>
              <button
                type="button"
                className="icon-btn-xs"
                title="Remove audio track"
                onClick={() => onDeleteAudioTrack(au.id)}
              >
                <Icon name="trash" size={11} />
              </button>
            </div>
          ))}

          {/* + Track menu */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="timeline-add-track-btn"
              onClick={() => setAddMenuOpen((v) => !v)}
            >
              <Icon name="plus" size={13} />
              <span>Track</span>
            </button>
            {addMenuOpen && (
              <div className="popover-panel" style={{ bottom: 34, left: 6, width: 184 }}>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onAddTextOverlay();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="text" size={14} /> 2D Text
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onAddCalloutOverlay?.();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="card" size={14} /> Metric Card
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onAddCursorOverlay?.();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="cursor" size={14} /> Cursor Click
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onAddDemoLayer?.('captions');
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="captions" size={14} /> Kinetic Captions
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onAddDemoLayer?.('loupe');
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="loupe" size={14} /> Magnifier Loupe
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onAddDemoLayer?.('keystroke');
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="keyboard" size={14} /> Keystroke HUD
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onTriggerAddImageOverlay();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="image" size={14} /> Image / Logo
                  </span>
                </button>
                <button
                  type="button"
                  className="dash-filter-btn"
                  onClick={() => {
                    setAddMenuOpen(false);
                    onTriggerAddAudioTrack();
                  }}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Icon name="music" size={14} /> Audio (MP3 / WAV)
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Timeline Lanes */}
        <div
          ref={lanesScrollRef}
          onScroll={() => syncScroll('lanes')}
          className="timeline-lanes"
          style={{ overflowX: zoom > 1 ? 'auto' : 'hidden' }}
        >
          <div
            onPointerDown={handleRulerPointerDown}
            style={{
              position: 'relative',
              width: innerTrackWidth,
              minHeight: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
            }}
          >
            {/* The playhead line is 1.5px wide with no CSS centring while the
                head is centred (translateX(-50%)); shift the line half its
                width left so head and line share one centre (§3.6). Both use
                pct() — one shared px-per-second calculation. */}
            <div className="timeline-playhead-line" style={{ left: pct(currentTime), transform: 'translateX(-0.75px)' }} />
            {snapIndicator != null && (
              <div
                className="timeline-snap-indicator"
                title={`Snapped to ${snapIndicator.toFixed(2)}s`}
                style={{
                  position: 'absolute',
                  top: 0,
                  bottom: 0,
                  left: pct(snapIndicator),
                  width: 2,
                  marginLeft: -1,
                  background: '#38bdf8',
                  zIndex: 20,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Camera main lane — bars come from the render-clamped track
                (§3.1): overlapping/preset clips are shifted, never stacked,
                and zero-length clips render no bar. With no camera clips at
                all, a non-interactive base-state bar spans the slide so the
                stage content is represented (§3.7e). */}
            <div className="timeline-lane-row">
              {clampedCamera.map(({ clip, start, end }) => {
                const isSel = selectedAnimClip?.kind === 'camera' && selectedAnimClip.clip.id === clip.id;
                return (
                  <div
                    key={clip.id}
                    className={`timeline-clip-bar ${isSel ? 'selected' : ''}`}
                    style={{
                      left: pct(start),
                      width: pct(Math.max(MIN_CLIP_LEN, end - start)),
                    }}
                    onPointerDown={(e) => {
                      onSelectAnimClip({ kind: 'camera', clip });
                      startDragClip(e, { kind: 'camera', id: clip.id, startTime: start, endTime: end }, 'move');
                    }}
                  >
                    <span
                      className="timeline-clip-diamond"
                      title="Drag to retime start"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onSelectAnimClip({ kind: 'camera', clip });
                        startDragClip(e, { kind: 'camera', id: clip.id, startTime: start, endTime: end }, 'left');
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                      {clip.label || 'Camera Move'}
                    </span>
                    <span
                      className="timeline-clip-diamond"
                      title="Drag to retime end"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onSelectAnimClip({ kind: 'camera', clip });
                        startDragClip(e, { kind: 'camera', id: clip.id, startTime: start, endTime: end }, 'right');
                      }}
                    />
                  </div>
                );
              })}
              {clampedCamera.length === 0 && (
                <div
                  className="timeline-clip-bar"
                  title="Base camera pose — no camera motion clips yet. Add one with Fly In, + Next, or the Camera track."
                  style={{
                    left: '0%',
                    width: '100%',
                    pointerEvents: 'none',
                    background: 'transparent',
                    borderStyle: 'dashed',
                    borderColor: 'var(--glass-rim-hard)',
                    color: 'var(--primary-36)',
                    justifyContent: 'center',
                    cursor: 'default',
                  }}
                >
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                    Base camera pose — no motion clips yet
                  </span>
                </div>
              )}
            </div>

            {camExpanded && (
              <>
                <div className="timeline-lane-row">
                  {clampedCamera.map(({ clip, start, end }) => (
                    <div
                      key={clip.id + '-z'}
                      className="timeline-clip-bar"
                      style={{
                        left: pct(start),
                        width: pct(Math.max(MIN_CLIP_LEN, end - start)),
                        background: 'transparent',
                        borderColor: '#3f3f4a',
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAnimClip({ kind: 'camera', clip });
                      }}
                    />
                  ))}
                </div>
                <div className="timeline-lane-row">
                  {clampedCamera.map(({ clip, start, end }) => (
                    <div
                      key={clip.id + '-rot'}
                      className="timeline-clip-bar"
                      style={{
                        left: pct(start),
                        width: pct(Math.max(MIN_CLIP_LEN, end - start)),
                        background: 'transparent',
                        borderColor: '#3f3f4a',
                      }}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectAnimClip({ kind: 'camera', clip });
                      }}
                    />
                  ))}
                </div>
              </>
            )}

            {/* Device lanes — each clip renders ONCE, in the main row (§3.7b).
                The expanded Screen/Movement sub-rows stay empty so the bar
                is not duplicated; the row shells remain so labels stay
                aligned with lanes. */}
            {project.devices.map((dev) => {
              const isExp = Boolean(expandedDevices[dev.uid]);
              const entries = clampTrackForRender(dev.animations || []);
              const renderDeviceBars = () =>
                entries.map(({ clip, start, end }) => {
                  const isSel = selectedAnimClip?.kind === 'device' && selectedAnimClip.clip.id === clip.id;
                  return (
                    <div
                      key={clip.id}
                      className={`timeline-clip-bar ${isSel ? 'selected' : ''}`}
                      style={{
                        left: pct(start),
                        width: pct(Math.max(MIN_CLIP_LEN, end - start)),
                      }}
                      onPointerDown={(e) => {
                        onSelectAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
                        startDragClip(
                          e,
                          { kind: 'device', deviceUid: dev.uid, id: clip.id, startTime: start, endTime: end },
                          'move'
                        );
                      }}
                    >
                      <span
                        className="timeline-clip-diamond"
                        title="Drag to retime start"
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          onSelectAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
                          startDragClip(
                            e,
                            { kind: 'device', deviceUid: dev.uid, id: clip.id, startTime: start, endTime: end },
                            'left'
                          );
                        }}
                      />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                        {clip.label || 'Device Move'}
                      </span>
                      <span
                        className="timeline-clip-diamond"
                        title="Drag to retime end"
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          onSelectAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
                          startDragClip(
                            e,
                            { kind: 'device', deviceUid: dev.uid, id: clip.id, startTime: start, endTime: end },
                            'right'
                          );
                        }}
                      />
                    </div>
                  );
                });

              return (
                <React.Fragment key={dev.uid}>
                  <div className="timeline-lane-row">{renderDeviceBars()}</div>
                  {isExp && (
                    <>
                      <div className="timeline-lane-row" />
                      <div className="timeline-lane-row" />
                    </>
                  )}
                </React.Fragment>
              );
            })}

            {/* Smart Zoom Lane (Cyan) — render-clamped like camera/device
                (§3.1); minimum length unified to 0.2s (§3.4, was 0.25s). */}
            <div className="timeline-lane-row">
              {clampedZooms.map(({ clip: sz, start, end }) => {
                const isSel = selectedScreenZoomId === sz.id;
                return (
                  <div
                    key={sz.id}
                    className={`timeline-clip-bar zoom-bar ${isSel ? 'selected' : ''}`}
                    style={{
                      left: pct(start),
                      width: pct(Math.max(MIN_CLIP_LEN, end - start)),
                    }}
                    onPointerDown={(e) => {
                      onSelectScreenZoom?.(sz.id);
                      startDragClip(e, { kind: 'screenZoom', id: sz.id, startTime: start, endTime: end }, 'move');
                    }}
                  >
                    <span
                      className="timeline-clip-diamond"
                      title="Drag to retime start"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onSelectScreenZoom?.(sz.id);
                        startDragClip(e, { kind: 'screenZoom', id: sz.id, startTime: start, endTime: end }, 'left');
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                      {(sz.zoom ?? 2.0).toFixed(1)}× Zoom
                    </span>
                    <span
                      className="timeline-clip-diamond"
                      title="Drag to retime end"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onSelectScreenZoom?.(sz.id);
                        startDragClip(e, { kind: 'screenZoom', id: sz.id, startTime: start, endTime: end }, 'right');
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Overlay lanes — one lane per overlay. The bar is clamped to
                the slide (§3.7c: a duration shrink no longer piles it at
                left:100%) and omitted entirely when it has no visible length
                (§3.7a); the lane row itself always renders so labels stay
                aligned with lanes. Minimum length unified to 0.2s (§3.4). */}
            {(project.overlays || []).map((ov) => {
              const ovStart = Math.max(0, Math.min(duration, ov.startTime || 0));
              const ovEnd = Math.min(duration, (ov.startTime || 0) + (ov.duration || 1.5));
              const ovVisible = ovEnd - ovStart > 0 && ovStart < duration;
              const isSel = selectedOverlayId === ov.id;
              const barKind =
                ov.type === 'callout' || ov.type === 'captions'
                  ? 'callout-bar'
                  : ov.type === 'cursor' || ov.type === 'keystroke' || ov.type === 'arrow'
                    ? 'cursor-bar'
                    : ov.type === 'loupe' || ov.type === 'highlight' || ov.type === 'redact' || ov.type === 'webcam'
                      ? 'zoom-bar'
                      : 'overlay-bar';
              const barLabel =
                ov.type === 'callout'
                  ? `${ov.value || '+148%'} · ${ov.title || 'Card'}`
                  : ov.type === 'keystroke'
                    ? ov.keys || '⌘ + K'
                    : ov.type === 'captions'
                      ? 'Kinetic Captions'
                      : ov.type === 'text'
                        ? String(ov.text || 'Text').replace(/\n/g, ' ')
                        : ov.name || ov.label || ov.type;
              return (
                <div key={ov.id} className="timeline-lane-row">
                  {ovVisible && (
                  <div
                    className={`timeline-clip-bar ${barKind} ${isSel ? 'selected' : ''}`}
                    style={{
                      left: pct(ovStart),
                      width: pct(Math.max(MIN_CLIP_LEN, ovEnd - ovStart)),
                      // Plan 2: when the overlay owns keyframe clips, the
                      // bar shrinks to make room for the keyframe strip
                      // along its bottom edge.
                      height: (ov.animations || []).length > 0 ? 17 : 26,
                    }}
                    onPointerDown={(e) => {
                      onSelectOverlay(ov.id);
                      startDragClip(
                        e,
                        { kind: 'overlay', id: ov.id, startTime: ovStart, endTime: ovEnd },
                        'move'
                      );
                    }}
                  >
                    <span
                      className="timeline-clip-diamond"
                      title="Drag to retime start"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onSelectOverlay(ov.id);
                        startDragClip(
                          e,
                          { kind: 'overlay', id: ov.id, startTime: ovStart, endTime: ovEnd },
                          'left'
                        );
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                      {barLabel}
                    </span>
                    <span
                      className="timeline-clip-diamond"
                      title="Drag to retime end"
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        onSelectOverlay(ov.id);
                        startDragClip(
                          e,
                          { kind: 'overlay', id: ov.id, startTime: ovStart, endTime: ovEnd },
                          'right'
                        );
                      }}
                    />
                  </div>
                  )}
                  {/* Plan 2: the overlay's keyframe clips (decomposed
                      entrances, Auto-Key moves) as a strip along the
                      bottom of its lane row — click to edit in the clip
                      editor, drag to retime. */}
                  {(ov.animations || []).map((clip) => {
                    const cStart = Math.max(ovStart, clip.startTime);
                    const cEnd = Math.min(ovEnd, clip.endTime);
                    if (cEnd - cStart <= 0) return null;
                    const isClipSel =
                      selectedAnimClip?.kind === 'overlay' &&
                      selectedAnimClip.overlayId === ov.id &&
                      selectedAnimClip.clip.id === clip.id;
                    return (
                      <div
                        key={clip.id}
                        className={`timeline-clip-bar keyframe-bar ${isClipSel ? 'selected' : ''}`}
                        title={`${clip.label || 'Keyframes'} · ${clip.startTime}s → ${clip.endTime}s — click to edit, drag to retime`}
                        style={{
                          left: pct(cStart),
                          width: pct(Math.max(MIN_CLIP_LEN, cEnd - cStart)),
                          top: 20,
                          height: 8,
                        }}
                        onPointerDown={(e) => {
                          e.stopPropagation();
                          onSelectOverlay(ov.id);
                          onSelectAnimClip({ kind: 'overlay', overlayId: ov.id, clip });
                          startDragClip(
                            e,
                            { kind: 'overlayClip', overlayId: ov.id, id: clip.id, startTime: clip.startTime, endTime: clip.endTime },
                            'move'
                          );
                        }}
                      />
                    );
                  })}
                </div>
              );
            })}

            {/* Audio lanes with real extracted SVG Waveforms! */}
            {(project.audioTracks || []).map((au) => (
              <div key={au.id} className="timeline-lane-row">
                <div
                  className="timeline-clip-bar"
                  style={{
                    left: '0%',
                    width: '100%',
                    overflow: 'hidden',
                    background: au.muted ? '#1e1e24' : 'rgba(18, 158, 105, 0.22)',
                    borderColor: au.muted ? '#33333b' : '#129e69',
                  }}
                >
                  <AudioWaveformSvg peaks={au.peaks || waveMap[au.id]} muted={au.muted} />
                  <span style={{ position: 'relative', zIndex: 2, padding: '0 6px', fontSize: 10.5, color: '#ffffff', textShadow: '0 1px 3px rgba(0,0,0,0.8)' }}>
                    {au.isVoiceover ? '🎙' : '♪'} {au.name} {au.muted ? '(Muted)' : ''}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {tlCtxMenu && (
        <StudioContextMenu
          open={Boolean(tlCtxMenu)}
          x={tlCtxMenu.x}
          y={tlCtxMenu.y}
          title="Timeline"
          onClose={() => setTlCtxMenu(null)}
          items={[
            { id: 'kf', icon: 'camera', label: 'Add Keyframe / Checkpoint', shortcut: '◆', onClick: () => (onAddCameraKeyframe ? onAddCameraKeyframe() : onAddCameraAnim?.()) },
            { id: 'dev-kf', icon: 'devices', label: 'Add Device Motion', onClick: () => selectedDeviceUid && onAddDeviceAnim?.(selectedDeviceUid) },
            { id: 'zoom', icon: 'loupe', label: 'Add Smart Zoom Here', onClick: () => onAddScreenZoom?.() },
            { id: 'text', icon: 'text', label: 'Add 2D Text Here', onClick: () => onAddTextOverlay?.() },
            { id: 'split', icon: 'scissors', label: 'Split Clip or Layer at Playhead', shortcut: 'B', onClick: () => onSplitAtPlayhead?.() },
            { id: 'marker', icon: 'flag', label: 'Add Beat Marker', shortcut: 'M', onClick: () => onAddMarker?.() },
          ]}
        />
      )}
    </section>
  );
}
