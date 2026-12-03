import React, { useEffect, useRef, useState } from 'react';
import db from '../data/db.json';
import { Icon } from '../design-system/components/Icons';
import StudioContextMenu from '../design-system/components/StudioContextMenu';
import { extractWaveformPeaks } from './soundEngine';

const DEVICE_MAP = Object.fromEntries(db.devices.map((d) => [d.id, d]));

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

  const rulerTrackRef = useRef(null);
  const lanesScrollRef = useRef(null);
  const rulerScrollRef = useRef(null);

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

  const duration = Math.max(1, project.duration || 4);
  const pct = (t) => `${Math.max(0, Math.min(100, (t / duration) * 100))}%`;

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
    const origLen = origEnd - origStart;

    const snapTime = (val) => {
      if (!snapEnabled) return val;
      const targets = [0, duration, currentTime, ...(project.markers || []).map((m) => m.time)];
      const tol = Math.max(0.06, duration * 0.018);
      for (const tg of targets) {
        if (Math.abs(val - tg) <= tol) return tg;
      }
      return val;
    };

    const onMove = (ev) => {
      const dxRatio = (ev.clientX - startX) / Math.max(1, rect.width);
      const dt = dxRatio * duration;
      let nextStart = origStart;
      let nextEnd = origEnd;
      if (edge === 'move') {
        nextStart = snapTime(Math.max(0, Math.min(duration - origLen, origStart + dt)));
        nextEnd = Math.min(duration, nextStart + origLen);
      } else if (edge === 'left') {
        nextStart = snapTime(Math.max(0, Math.min(origEnd - 0.15, origStart + dt)));
      } else if (edge === 'right') {
        nextEnd = snapTime(Math.max(origStart + 0.15, Math.min(duration, origEnd + dt)));
      }
      onMoveClipTiming(meta, Number(nextStart.toFixed(2)), Number(nextEnd.toFixed(2)), edge);
    };
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const stepSec = zoom >= 1.8 ? 0.25 : duration <= 6 ? 0.5 : 1;
  const ticks = [];
  for (let t = 0; t <= duration + 0.001; t += stepSec) {
    ticks.push(Number(t.toFixed(2)));
  }

  const innerTrackWidth = `${Math.round(zoom * 100)}%`;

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

        <div className="timeline-ruler-wrap" style={{ position: 'relative' }}>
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
            </div>
          </div>

          {/* Pro NLE Quick Tools + Zoom Pill (Right side of Ruler) */}
          <div className="timeline-zoom-box" style={{ right: 12, gap: 4 }} onPointerDown={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="icon-btn-xs"
              title="Split selected clip at playhead (B)"
              aria-label="Split clip at playhead"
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
      <div className="timeline-body">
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
                      onAddDeviceAnim(dev.uid);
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
            <div className="timeline-playhead-line" style={{ left: pct(currentTime) }} />

            {/* Camera main lane */}
            <div className="timeline-lane-row">
              {(project.cameraAnimations || []).map((clip) => {
                const isSel = selectedAnimClip?.kind === 'camera' && selectedAnimClip.clip.id === clip.id;
                return (
                  <div
                    key={clip.id}
                    className={`timeline-clip-bar ${isSel ? 'selected' : ''}`}
                    style={{
                      left: pct(clip.startTime),
                      width: pct(Math.max(0.15, clip.endTime - clip.startTime)),
                    }}
                    onPointerDown={(e) => {
                      onSelectAnimClip({ kind: 'camera', clip });
                      startDragClip(e, { kind: 'camera', id: clip.id, startTime: clip.startTime, endTime: clip.endTime }, 'move');
                    }}
                  >
                    <span
                      className="timeline-clip-diamond"
                      title="Jump to start keyframe / drag to retime"
                      onPointerDown={(e) => {
                        onSelectAnimClip({ kind: 'camera', clip });
                        onSeek(clip.startTime);
                        startDragClip(e, { kind: 'camera', id: clip.id, startTime: clip.startTime, endTime: clip.endTime }, 'left');
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                      {clip.label || 'Camera Move'}
                    </span>
                    <span
                      className="timeline-clip-diamond"
                      title="Jump to end keyframe / drag to retime"
                      onPointerDown={(e) => {
                        onSelectAnimClip({ kind: 'camera', clip });
                        onSeek(clip.endTime);
                        startDragClip(e, { kind: 'camera', id: clip.id, startTime: clip.startTime, endTime: clip.endTime }, 'right');
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {camExpanded && (
              <>
                <div className="timeline-lane-row">
                  {(project.cameraAnimations || []).map((clip) => (
                    <div
                      key={clip.id + '-z'}
                      className="timeline-clip-bar"
                      style={{
                        left: pct(clip.startTime),
                        width: pct(Math.max(0.15, clip.endTime - clip.startTime)),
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
                  {(project.cameraAnimations || []).map((clip) => (
                    <div
                      key={clip.id + '-rot'}
                      className="timeline-clip-bar"
                      style={{
                        left: pct(clip.startTime),
                        width: pct(Math.max(0.15, clip.endTime - clip.startTime)),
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

            {/* Device lanes */}
            {project.devices.map((dev) => {
              const isExp = Boolean(expandedDevices[dev.uid]);
              const renderDeviceBars = (suffix = '') =>
                (dev.animations || []).map((clip) => {
                  const isSel = selectedAnimClip?.kind === 'device' && selectedAnimClip.clip.id === clip.id;
                  return (
                    <div
                      key={clip.id + suffix}
                      className={`timeline-clip-bar ${isSel ? 'selected' : ''}`}
                      style={{
                        left: pct(clip.startTime),
                        width: pct(Math.max(0.15, clip.endTime - clip.startTime)),
                      }}
                      onPointerDown={(e) => {
                        onSelectAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
                        startDragClip(
                          e,
                          { kind: 'device', deviceUid: dev.uid, id: clip.id, startTime: clip.startTime, endTime: clip.endTime },
                          'move'
                        );
                      }}
                    >
                      <span
                        className="timeline-clip-diamond"
                        onPointerDown={(e) => {
                          onSelectAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
                          onSeek(clip.startTime);
                          startDragClip(
                            e,
                            { kind: 'device', deviceUid: dev.uid, id: clip.id, startTime: clip.startTime, endTime: clip.endTime },
                            'left'
                          );
                        }}
                      />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                        {clip.label || 'Device Move'}
                      </span>
                      <span
                        className="timeline-clip-diamond"
                        onPointerDown={(e) => {
                          onSelectAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
                          onSeek(clip.endTime);
                          startDragClip(
                            e,
                            { kind: 'device', deviceUid: dev.uid, id: clip.id, startTime: clip.startTime, endTime: clip.endTime },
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
                      <div className="timeline-lane-row">{renderDeviceBars('-sub')}</div>
                    </>
                  )}
                </React.Fragment>
              );
            })}

            {/* Smart Zoom Lane (Cyan) */}
            <div className="timeline-lane-row">
              {(project.screenZooms || []).map((sz) => {
                const isSel = selectedScreenZoomId === sz.id;
                return (
                  <div
                    key={sz.id}
                    className={`timeline-clip-bar zoom-bar ${isSel ? 'selected' : ''}`}
                    style={{
                      left: pct(sz.startTime || 0),
                      width: pct(Math.max(0.25, (sz.endTime || 1.8) - (sz.startTime || 0))),
                    }}
                    onPointerDown={(e) => {
                      onSelectScreenZoom?.(sz.id);
                      startDragClip(e, { kind: 'screenZoom', id: sz.id, startTime: sz.startTime || 0, endTime: sz.endTime || 1.8 }, 'move');
                    }}
                  >
                    <span
                      className="timeline-clip-diamond"
                      onPointerDown={(e) => {
                        onSelectScreenZoom?.(sz.id);
                        startDragClip(e, { kind: 'screenZoom', id: sz.id, startTime: sz.startTime || 0, endTime: sz.endTime || 1.8 }, 'left');
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                      {(sz.zoom ?? 2.0).toFixed(1)}× Zoom
                    </span>
                    <span
                      className="timeline-clip-diamond"
                      onPointerDown={(e) => {
                        onSelectScreenZoom?.(sz.id);
                        startDragClip(e, { kind: 'screenZoom', id: sz.id, startTime: sz.startTime || 0, endTime: sz.endTime || 1.8 }, 'right');
                      }}
                    />
                  </div>
                );
              })}
            </div>

            {/* Overlay lanes */}
            {(project.overlays || []).map((ov) => {
              const ovEnd = Math.min(duration, (ov.startTime || 0) + (ov.duration || 1.5));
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
                  <div
                    className={`timeline-clip-bar ${barKind} ${isSel ? 'selected' : ''}`}
                    style={{
                      left: pct(ov.startTime || 0),
                      width: pct(Math.max(0.2, ovEnd - (ov.startTime || 0))),
                    }}
                    onPointerDown={(e) => {
                      onSelectOverlay(ov.id);
                      startDragClip(
                        e,
                        { kind: 'overlay', id: ov.id, startTime: ov.startTime || 0, endTime: ovEnd },
                        'move'
                      );
                    }}
                  >
                    <span
                      className="timeline-clip-diamond"
                      onPointerDown={(e) => {
                        onSelectOverlay(ov.id);
                        startDragClip(
                          e,
                          { kind: 'overlay', id: ov.id, startTime: ov.startTime || 0, endTime: ovEnd },
                          'left'
                        );
                      }}
                    />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', padding: '0 6px' }}>
                      {barLabel}
                    </span>
                    <span
                      className="timeline-clip-diamond"
                      onPointerDown={(e) => {
                        onSelectOverlay(ov.id);
                        startDragClip(
                          e,
                          { kind: 'overlay', id: ov.id, startTime: ov.startTime || 0, endTime: ovEnd },
                          'right'
                        );
                      }}
                    />
                  </div>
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
          position={tlCtxMenu}
          header="Timeline"
          onClose={() => setTlCtxMenu(null)}
          items={[
            { id: 'kf', icon: 'camera', label: 'Add Keyframe / Checkpoint', shortcut: '◆', onClick: () => onAddCameraAnim?.() },
            { id: 'dev-kf', icon: 'devices', label: 'Add Device Motion', onClick: () => selectedDeviceUid && onAddDeviceAnim?.(selectedDeviceUid) },
            { id: 'zoom', icon: 'loupe', label: 'Add Smart Zoom Here', onClick: () => onAddScreenZoom?.() },
            { id: 'text', icon: 'text', label: 'Add 2D Text Here', onClick: () => onAddTextOverlay?.() },
            { id: 'split', icon: 'scissors', label: 'Split Clip at Playhead', shortcut: 'B', onClick: () => onSplitAtPlayhead?.() },
            { id: 'marker', icon: 'flag', label: 'Add Beat Marker', shortcut: 'M', onClick: () => onAddMarker?.() },
          ]}
        />
      )}
    </section>
  );
}
