import React, { useMemo, useRef, useState } from 'react';
import { ANIMATION_PRESETS } from '../data/templatesCatalog';
import { MOTION_RECIPES } from '../data/motionRecipesCatalog';
import {
  CALLOUT_PRESETS,
  CAPTION_STYLES,
  FRAME_LOOKS,
  KEYSTROKE_PRESETS,
  MAGIC_TEXT_FILLS,
  MOCKUP_LAYOUTS,
  MOCKUP_LAYOUTS_DESIGN_ASPECT,
  SOCIAL_BATCH_TARGETS,
  TEXT_STYLE_PRESETS,
} from '../data/shotsPresets';
import { Icon } from '../design-system/components/Icons';
import { NumberField, ToggleSwitch } from '../design-system/components/StudioPrimitives';
import StudioSelect from '../design-system/components/StudioSelect';
import { buildEasingSvgPath, EASING_LIST } from './easing';
import { getWallpaperDataUrl } from './proceduralTextures';
import CurveGraphEditor from './CurveGraphEditor';
import { DOP_CAMERA_PRESETS, fovDegToFocalMm } from './dopCameraPresets';

const MAGIC_FILL_CSS = Object.fromEntries(
  MAGIC_TEXT_FILLS.filter((m) => m.stops).map((m) => [m.id, `linear-gradient(120deg, ${m.stops.join(', ')})`])
);

// Plan 2: numeric pose fields for overlay keyframe clips in the clip
// editor. Only the keys the clip actually owns are shown — x/y are stage
// %, scale is a multiplier on the layer's scale, opacity is 0..1, blur is
// in the layer's blur units. S1 (a): rotation is ABSOLUTE degrees;
// scaleX/scaleY are factors on the layer's static scaleX/scaleY (same
// contract as `scale`), so a clip can tilt a layer or squash it on one
// axis without touching the other.
const OVERLAY_POSE_KEYS = [
  { key: 'x', label: 'X (%)', step: 0.5, min: -50, max: 50 },
  { key: 'y', label: 'Y (%)', step: 0.5, min: -50, max: 50 },
  { key: 'scale', label: 'Scale (×)', step: 0.05, min: 0.1, max: 5 },
  { key: 'scaleX', label: 'Scale X (×)', step: 0.05, min: 0.1, max: 5 },
  { key: 'scaleY', label: 'Scale Y (×)', step: 0.05, min: 0.1, max: 5 },
  { key: 'rotation', label: 'Rotation (°)', step: 1, min: -180, max: 180 },
  { key: 'opacity', label: 'Opacity', step: 0.05, min: 0, max: 1 },
  { key: 'blur', label: 'Blur', step: 0.1, min: 0, max: 10 },
];

function PillSlider({ label, value, min, max, step = 1, unit = '', onChange }) {
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(0.0001, max - min)) * 100));
  return (
    <div className="shots-slider-row">
      <div className="shots-slider-fill" style={{ width: `${pct}%` }} />
      <span className="shots-slider-text">{label}</span>
      <span className="shots-slider-val">
        {Number(value).toFixed(step < 1 ? 1 : 0)}
        {unit}
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-label={label}
        onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  );
}

export default function ShotsRightPanel({
  project,
  slide,
  activeTab,
  liveCamera,
  currentTime,
  selectedAnimClip,
  selectedDeviceUid = null,
  selectedOverlayId = null,
  selectedOverlayType = null,
  selectedDeviceName = null,
  selectedOverlayName = null,
  onTriggerReplaceImageOverlay,
  onTriggerReplaceShapeOverlay,
  onTriggerReplaceVectorOverlay,
  onFocusSelectedText,
  performanceMode,
  focusMode,
  resolvedTheme = 'dark',
  aspectSpec,
  supportedCodec,
  isExportingVideo,
  exportProgress,
  onTogglePerformance,
  onToggleFocus,
  onToggleQuickTheme,
  onUpdateCameraLive,
  onClearCameraAnimations,
  onCopyCamera,
  onPasteCamera,
  onApplyAnimationPreset,
  onApplyDopPreset,
  onApplyFrameLook,
  onApplyTextPreset,
  onApplyCalloutPreset,
  onApplyKeystrokePreset,
  onApplyCaptionStylePreset,
  onUpdateAnimClip,
  onCaptureClipPose,
  onDeleteAnimClip,
  onDoneAnimClip,
  onCopyImageClipboard,
  onDownloadImage,
  onStartVideoExport,
  onStartGifExport,
  onStartBatchExport,
  onExportHtmlWidget,
  onExportLottieJson,
  onOpenRecipesModal,
  perfMetrics = null,
  onToggleMotionBlur,
  onCancelVideoExport,
  onNotify,
}) {
  const [padMode, setPadMode] = useState('zoom'); // 'zoom' | 'tilt'
  const [camAdvOpen, setCamAdvOpen] = useState(false);
  const [layoutPage, setLayoutPage] = useState(1);
  const [textGroup, setTextGroup] = useState('flat'); // 'flat' | 'fx'
  const [lookGroup, setLookGroup] = useState('flat'); // 'flat' | 'cinema'
  const [layerGalleryTab, setLayerGalleryTab] = useState('text'); // 'text' | 'callouts' | 'fx'
  const [rightSubTab, setRightSubTab] = useState('animations'); // 'layouts' | 'dop' | 'animations' (§5.13: was 'layouts', so the motions the user came for were two clicks away)
  const [animFilter, setAnimFilter] = useState('All');

  // Unified v3.0 Multi-Target Export Popover State
  const [exportOpen, setExportOpen] = useState(false);
  const [exportKind, setExportKind] = useState(project.mode === 'timeline' ? 'video' : 'image'); // 'image'|'video'|'gif'|'batch'|'embed'
  const [imgFormat, setImgFormat] = useState('png'); // 'png' | 'jpeg' | 'webp'
  const [imgScale, setImgScale] = useState(1); // 1 | 2 | 3
  const [vidFormat, setVidFormat] = useState('movie'); // 'movie' | 'sequence'
  const [vidScope, setVidScope] = useState('all'); // 'current' | 'all'
  const [vidSize, setVidSize] = useState('standard');
  const [vidQuality, setVidQuality] = useState('high');
  const [vidFps, setVidFps] = useState(30);
  const [gifFps, setGifFps] = useState(15);
  const [gifWidth, setGifWidth] = useState(720);
  const [batchMode, setBatchMode] = useState('image');
  const [batchSelected, setBatchSelected] = useState(() => SOCIAL_BATCH_TARGETS.map((t) => t.id));

  const xyPadRef = useRef(null);
  const isTimeline = project.mode === 'timeline';

  // Live active background reflected inside XY Pad & all 12 Layout cards!
  const activeBgStyle = useMemo(() => {
    const bg = slide.background || {};
    if (bg.type === 'transparent') {
      return {
        backgroundImage: 'repeating-conic-gradient(#26262b 0% 25%, #1c1c21 0% 50%)',
        backgroundSize: '14px 14px',
      };
    }
    if (bg.type === 'greenscreen') return { background: '#00c43b' };
    if (bg.type === 'color' || bg.type === 'surface') return { background: bg.color || '#ffffff' };
    if (bg.customImageUrl) {
      return { backgroundImage: `url(${bg.customImageUrl})`, backgroundSize: 'cover', backgroundPosition: 'center' };
    }
    return {
      backgroundImage: `url(${getWallpaperDataUrl(bg.wallpaperId || 'shots-coral-violet', 220, 140)})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
    };
  }, [slide.background]);

  const zoomPct = Math.round(((16 - Math.max(4, Math.min(14, liveCamera.posZ ?? 9.6))) / 6.4) * 100);
  const clampedZoomPct = Math.max(40, Math.min(200, zoomPct));

  const handleXYPointerDown = (e) => {
    e.preventDefault();
    const updateFromClient = (clientX, clientY) => {
      if (!xyPadRef.current) return;
      const rect = xyPadRef.current.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1));
      if (padMode === 'tilt') {
        onUpdateCameraLive((c) => ({
          ...c,
          rotY: Number((nx * 42).toFixed(1)),
          rotX: Number((ny * 36).toFixed(1)),
        }));
      } else {
        onUpdateCameraLive((c) => ({
          ...c,
          posX: Number((-nx * 2.4).toFixed(2)),
          posY: Number((ny * 1.8).toFixed(2)),
        }));
      }
    };
    updateFromClient(e.clientX, e.clientY);
    const onMove = (ev) => updateFromClient(ev.clientX, ev.clientY);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Orb position inside 2D XY Pad
  const orbX =
    padMode === 'tilt'
      ? 50 + Math.max(-44, Math.min(44, ((liveCamera.rotY || 0) / 42) * 44))
      : 50 + Math.max(-44, Math.min(44, (-(liveCamera.posX || 0) / 2.4) * 44));
  const orbY =
    padMode === 'tilt'
      ? 50 + Math.max(-40, Math.min(40, ((liveCamera.rotX || 0) / 36) * 40))
      : 50 + Math.max(-40, Math.min(40, ((liveCamera.posY || 0) / 1.8) * 40));

  const pageLayouts = useMemo(() => MOCKUP_LAYOUTS.filter((l) => l.page === layoutPage), [layoutPage]);
  // Layouts are framed for a 16:9 canvas; on a narrower canvas their posZ
  // must scale by (design aspect / project aspect) or the device is cropped
  // off-frame (§1.1). The same scaled posZ is what isMatch compares against.
  const projectAspect = aspectSpec ? aspectSpec.width / aspectSpec.height : 16 / 9;
  const layoutPosZScale = MOCKUP_LAYOUTS_DESIGN_ASPECT / projectAspect;
  const thumbW = projectAspect >= 1 ? 72 : 46;
  const thumbH = projectAspect >= 1 ? 46 : 72;
  const pageTextPresets = useMemo(
    () => TEXT_STYLE_PRESETS.filter((t) => (textGroup === 'flat' ? t.group !== 'fx' : t.group === 'fx')),
    [textGroup]
  );
  const visibleLooks = useMemo(
    () => FRAME_LOOKS.filter((l) => (lookGroup === 'flat' ? l.group === 'flat' : l.group !== 'flat')),
    [lookGroup]
  );
  const filteredAnims = useMemo(
    () => (animFilter === 'All' ? ANIMATION_PRESETS : ANIMATION_PRESETS.filter((a) => a.tags.includes(animFilter))),
    [animFilter]
  );

  const outW = Math.round(aspectSpec.width * imgScale);
  const outH = Math.round(aspectSpec.height * imgScale);

  return (
    <aside className="shots-panel" style={{ overflow: 'visible' }}>
      {/* Top Right Header: Light/Dark Theme | Performance | Focus Expand | Export */}
      <div className="shots-panel-header" style={{ position: 'relative' }}>
        <div style={{ display: 'flex', gap: 4 }}>
          <button
            type="button"
            className="shots-pill-btn icon-only"
            title={resolvedTheme === 'light' ? 'Switch to Dark Studio Mode' : 'Switch to Light Studio Mode'}
            aria-label="Toggle Light or Dark Theme"
            onClick={onToggleQuickTheme}
          >
            <Icon name={resolvedTheme === 'light' ? 'moon' : 'sun'} size={14} />
          </button>
          <button
            type="button"
            className={`shots-pill-btn icon-only ${performanceMode ? 'active' : ''}`}
            title={performanceMode ? 'Performance Mode ON (1x fast canvas)' : 'Performance Mode OFF (2x crisp HiDPI)'}
            aria-label="Toggle Performance Mode"
            onClick={onTogglePerformance}
          >
            <Icon name="sparkles" size={14} />
          </button>
          <button
            type="button"
            className={`shots-pill-btn icon-only ${focusMode ? 'active' : ''}`}
            title="Full-Screen Preview (F)"
            aria-label="Toggle Full-Screen Preview"
            onClick={onToggleFocus}
          >
            <Icon name="monitor" size={14} />
          </button>
        </div>

        <button
          type="button"
          className={`shots-pill-btn ${exportOpen ? 'accent-grad' : ''}`}
          onClick={() => {
            setExportKind(isTimeline ? 'video' : 'image');
            setExportOpen((v) => !v);
          }}
        >
          <Icon name="upload" size={13} />
          <span>Export</span>
        </button>

        {/* Unified v3.0 Multi-Target Export Popover: Image | Video | GIF | Batch | HTML Embed */}
        {exportOpen && (
          <div className="popover-panel" style={{ top: 48, right: 8, width: 294, display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="shots-segmented">
              {[
                { id: 'image', label: 'Img' },
                { id: 'video', label: 'MP4' },
                { id: 'gif', label: 'GIF' },
                { id: 'batch', label: 'Batch' },
                { id: 'lottie', label: 'Lottie' },
                { id: 'embed', label: 'HTML' },
              ].map((ek) => (
                <button
                  key={ek.id}
                  type="button"
                  className={`shots-seg-btn ${exportKind === ek.id ? 'active' : ''}`}
                  style={{ fontSize: 10, padding: '0 3px' }}
                  onClick={() => setExportKind(ek.id)}
                >
                  {ek.label}
                </button>
              ))}
            </div>

            {exportKind === 'image' ? (
              <>
                <div>
                  <div className="shots-section-label">Format</div>
                  <div className="shots-segmented">
                    {[
                      { id: 'png', label: 'PNG' },
                      { id: 'jpeg', label: 'JPEG' },
                      { id: 'webp', label: 'WebP' },
                    ].map((f) => (
                      <button
                        key={f.id}
                        type="button"
                        className={`shots-seg-btn ${imgFormat === f.id ? 'active' : ''}`}
                        onClick={() => setImgFormat(f.id)}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="shots-section-label">Quality (Zero Watermark)</div>
                  <div className="shots-segmented">
                    {[
                      { s: 1, label: '1x FHD' },
                      { s: 2, label: '2x 4K' },
                      { s: 3, label: '3x 6K' },
                    ].map((q) => (
                      <button
                        key={q.s}
                        type="button"
                        className={`shots-seg-btn ${imgScale === q.s ? 'active' : ''}`}
                        onClick={() => setImgScale(q.s)}
                      >
                        {q.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="insp-row" style={{ fontSize: 11.5, padding: '2px 2px' }}>
                  <span className="insp-label">Output Resolution</span>
                  <strong style={{ fontVariantNumeric: 'tabular-nums' }}>
                    {outW} × {outH}
                  </strong>
                </div>

                <button
                  type="button"
                  className="shots-pill-btn"
                  style={{ width: '100%', height: 36 }}
                  onClick={() => {
                    onCopyImageClipboard(imgScale);
                    setExportOpen(false);
                  }}
                >
                  <Icon name="copy" size={14} />
                  <span>Copy to clipboard</span>
                </button>
                <button
                  type="button"
                  className="shots-pill-btn cta-white"
                  style={{ width: '100%', height: 36 }}
                  onClick={() => {
                    onDownloadImage(imgFormat, imgScale);
                    setExportOpen(false);
                  }}
                >
                  <Icon name="download" size={14} />
                  <span>Download {imgFormat.toUpperCase()}</span>
                </button>
              </>
            ) : exportKind === 'video' ? (
              <>
                {project.slides.length > 1 && vidFormat === 'movie' && (
                  <div>
                    <div className="shots-section-label">Storyboard Scope</div>
                    <div className="shots-segmented">
                      <button
                        type="button"
                        className={`shots-seg-btn ${vidScope === 'current' ? 'active' : ''}`}
                        onClick={() => setVidScope('current')}
                        disabled={isExportingVideo}
                      >
                        Current Slide
                      </button>
                      <button
                        type="button"
                        className={`shots-seg-btn ${vidScope === 'all' ? 'active' : ''}`}
                        onClick={() => setVidScope('all')}
                        disabled={isExportingVideo}
                      >
                        All Slides ({project.slides.length})
                      </button>
                    </div>
                  </div>
                )}

                <StudioSelect
                  ariaLabel="Video Export Format"
                  value={vidFormat}
                  onChange={setVidFormat}
                  disabled={isExportingVideo}
                  options={[
                    { value: 'movie', label: 'MP4 (WebCodecs H.264)' },
                    { value: 'alpha-webm', label: 'Transparent WebM (VP9)' },
                    { value: 'alpha-prores', label: 'Transparent MOV (ProRes)' },
                    { value: 'sequence', label: 'PNG Sequence (.ZIP)' },
                  ]}
                />

                <StudioSelect
                  ariaLabel="Video Resolution"
                  value={vidSize}
                  onChange={setVidSize}
                  disabled={isExportingVideo}
                  options={[
                    { value: 'standard', label: '1080p Standard' },
                    { value: '4k', label: '4K Ultra Crisp' },
                  ]}
                />

                <StudioSelect
                  ariaLabel="Video Quality"
                  value={vidQuality}
                  onChange={setVidQuality}
                  disabled={isExportingVideo}
                  options={[
                    { value: 'veryLow', label: 'Very Low · Small file' },
                    { value: 'low', label: 'Low' },
                    { value: 'medium', label: 'Medium' },
                    { value: 'high', label: 'High Quality' },
                    { value: 'veryHigh', label: 'Very High · Master' },
                  ]}
                />

                <div className="insp-row">
                  <span className="insp-label">Frame Rate</span>
                  <div style={{ display: 'flex', gap: 5 }}>
                    {[30, 60].map((f) => (
                      <button
                        key={f}
                        type="button"
                        className={`shots-pill-btn ${vidFps === f ? 'active' : ''}`}
                        style={{ height: 26, fontSize: 11 }}
                        onClick={() => setVidFps(f)}
                        disabled={isExportingVideo}
                      >
                        {f} fps
                      </button>
                    ))}
                  </div>
                </div>

                <div className="insp-row">
                  <span className="insp-label">Cinema Motion Blur</span>
                  <ToggleSwitch
                    checked={Boolean(project.motionBlur?.enabled)}
                    onChange={(v) => onToggleMotionBlur?.(v)}
                  />
                </div>

                {isExportingVideo ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ height: 8, borderRadius: 99, background: 'var(--panel-dim)', overflow: 'hidden' }}>
                      <div
                        style={{
                          width: `${Math.round(exportProgress * 100)}%`,
                          height: '100%',
                          background: 'var(--accent-grad)',
                          transition: 'width 0.12s linear',
                        }}
                      />
                    </div>
                    <div className="insp-row" style={{ fontSize: 11.5 }}>
                      <span>Rendering {Math.round(exportProgress * 100)}%…</span>
                      <button type="button" className="btn-text" style={{ color: 'var(--danger)', fontWeight: 700 }} onClick={onCancelVideoExport}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="shots-pill-btn accent-grad"
                    style={{ width: '100%', height: 36 }}
                    onClick={() =>
                      onStartVideoExport({
                        format: vidFormat,
                        size: vidSize,
                        quality: vidQuality,
                        fps: vidFps,
                        scope: project.slides.length > 1 ? vidScope : 'current',
                      })
                    }
                  >
                    <Icon name="download" size={14} />
                    <span>
                      {vidFormat === 'sequence'
                        ? 'Export PNG Sequence (.ZIP)'
                        : vidFormat === 'alpha-webm'
                          ? 'Export Alpha WebM (.webm)'
                          : vidFormat === 'alpha-prores'
                            ? 'Export ProRes 4444 (.mov)'
                            : project.slides.length > 1 && vidScope === 'all'
                              ? `Export ${project.slides.length}-Slide MP4 Reel`
                              : 'Export Deterministic MP4'}
                    </span>
                  </button>
                )}
              </>
            ) : exportKind === 'gif' ? (
              <>
                <div style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
                  Local quantized GIF89a — ideal for GitHub READMEs, docs &amp; Product Hunt.
                </div>
                <div className="insp-row">
                  <span className="insp-label">GIF Frame Rate</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[10, 15, 24].map((f) => (
                      <button
                        key={f}
                        type="button"
                        className={`shots-pill-btn ${gifFps === f ? 'active' : ''}`}
                        style={{ height: 25, fontSize: 10.5, padding: '0 7px' }}
                        onClick={() => setGifFps(f)}
                      >
                        {f} fps
                      </button>
                    ))}
                  </div>
                </div>
                <div className="insp-row">
                  <span className="insp-label">Width</span>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {[540, 720, 900].map((gw) => (
                      <button
                        key={gw}
                        type="button"
                        className={`shots-pill-btn ${gifWidth === gw ? 'active' : ''}`}
                        style={{ height: 25, fontSize: 10.5, padding: '0 7px' }}
                        onClick={() => setGifWidth(gw)}
                      >
                        {gw}px
                      </button>
                    ))}
                  </div>
                </div>
                {isExportingVideo ? (
                  <div className="insp-row" style={{ fontSize: 11.5 }}>
                    <span>Encoding GIF {Math.round(exportProgress * 100)}%…</span>
                    <button type="button" className="btn-text" style={{ color: 'var(--danger)', fontWeight: 700 }} onClick={onCancelVideoExport}>
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="shots-pill-btn accent-grad"
                    style={{ width: '100%', height: 36 }}
                    onClick={() =>
                      onStartGifExport?.({
                        fps: gifFps,
                        width: gifWidth,
                        scope: project.slides.length > 1 ? vidScope : 'current',
                      })
                    }
                  >
                    <Icon name="download" size={14} />
                    <span>Export Animated GIF</span>
                  </button>
                )}
              </>
            ) : exportKind === 'batch' ? (
              <>
                <div style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
                  Auto-Reframe &amp; pack multiple social formats into one .ZIP!
                </div>
                <div className="shots-segmented">
                  <button
                    type="button"
                    className={`shots-seg-btn ${batchMode === 'image' ? 'active' : ''}`}
                    onClick={() => setBatchMode('image')}
                  >
                    PNG Pack
                  </button>
                  <button
                    type="button"
                    className={`shots-seg-btn ${batchMode === 'video' ? 'active' : ''}`}
                    onClick={() => setBatchMode('video')}
                  >
                    MP4 Video Pack
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {SOCIAL_BATCH_TARGETS.map((tg) => {
                    const checked = batchSelected.includes(tg.id);
                    return (
                      <label
                        key={tg.id}
                        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 11.5, cursor: 'pointer' }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              setBatchSelected((cur) =>
                                cur.includes(tg.id) ? cur.filter((x) => x !== tg.id) : [...cur, tg.id]
                              )
                            }
                          />
                          {tg.label}
                        </span>
                        <span style={{ fontSize: 10, color: 'var(--primary-36)' }}>
                          {tg.width}×{tg.height}
                        </span>
                      </label>
                    );
                  })}
                </div>
                <button
                  type="button"
                  disabled={batchSelected.length === 0 || isExportingVideo}
                  className="shots-pill-btn accent-grad"
                  style={{ width: '100%', height: 36 }}
                  onClick={() => {
                    onStartBatchExport?.({
                      mode: batchMode,
                      targets: SOCIAL_BATCH_TARGETS.filter((t) => batchSelected.includes(t.id)),
                    });
                  }}
                >
                  <Icon name="download" size={14} />
                  <span>
                    {isExportingVideo
                      ? `Rendering Batch ${Math.round(exportProgress * 100)}%…`
                      : `Export ${batchSelected.length} Formats (.ZIP)`}
                  </span>
                </button>
              </>
            ) : exportKind === 'lottie' ? (
              <>
                <div style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
                  Export a lightweight Bodymovin / Lottie v5.9 <code>.json</code> file of your kinetic text, callouts &amp; chart layers for React, iOS, Android, or Webflow!
                </div>
                <button
                  type="button"
                  className="shots-pill-btn accent-grad"
                  style={{ width: '100%', height: 36 }}
                  onClick={() => {
                    onExportLottieJson?.();
                    setExportOpen(false);
                  }}
                >
                  <Icon name="sparkles" size={14} />
                  <span>Download Lottie (.json)</span>
                </button>
              </>
            ) : (
              <>
                <div style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
                  Export a standalone zero-dependency HTML hero widget with live pointer-tracking 3D tilt &amp; specular glass sheen for your website!
                </div>
                <button
                  type="button"
                  className="shots-pill-btn cta-white"
                  style={{ width: '100%', height: 36 }}
                  onClick={() => {
                    onExportHtmlWidget?.();
                    setExportOpen(false);
                  }}
                >
                  <Icon name="code" size={14} />
                  <span>Download 3D HTML Widget</span>
                </button>
              </>
            )}
          </div>
        )}
      </div>

      {/* Contextual Right Panel Scroll Area */}
      <div className="shots-panel-scroll">
        {/* W3 findability: when a layer is selected the right panel used to
            show only the preset galleries — the selected element's own tools
            lived in the left panel, below the Layers list. This strip names
            the selection and puts its most likely action one click away:
            change the image, replace the shape/vector, or edit the text. */}
        {selectedOverlayId && selectedOverlayName && (
          <div className="shots-well" style={{ gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ fontSize: 12, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {selectedOverlayName}
              </span>
              <span style={{ fontSize: 10, color: 'var(--primary-60)', flexShrink: 0 }}>
                {selectedOverlayType === 'svg'
                  ? 'Vector'
                  : selectedOverlayType === 'callout'
                    ? 'Metric Card'
                    : selectedOverlayType
                      ? selectedOverlayType.charAt(0).toUpperCase() + selectedOverlayType.slice(1)
                      : 'Layer'}
              </span>
            </div>
            {selectedOverlayType === 'image' && (
              <button type="button" className="shots-pill-btn cta-white" style={{ width: '100%', height: 30, fontSize: 11 }} onClick={() => onTriggerReplaceImageOverlay?.()}>
                <Icon name="image" size={12} />
                <span>Change Image…</span>
              </button>
            )}
            {selectedOverlayType === 'shape' && (
              <button type="button" className="shots-pill-btn cta-white" style={{ width: '100%', height: 30, fontSize: 11 }} onClick={() => onTriggerReplaceShapeOverlay?.()}>
                <Icon name="wand" size={12} />
                <span>Replace Shape…</span>
              </button>
            )}
            {selectedOverlayType === 'svg' && (
              <button type="button" className="shots-pill-btn cta-white" style={{ width: '100%', height: 30, fontSize: 11 }} onClick={() => onTriggerReplaceVectorOverlay?.()}>
                <Icon name="wand" size={12} />
                <span>Replace Vector…</span>
              </button>
            )}
            {selectedOverlayType === 'text' && (
              <button type="button" className="shots-pill-btn cta-white" style={{ width: '100%', height: 30, fontSize: 11 }} onClick={() => onFocusSelectedText?.()}>
                <Icon name="text" size={12} />
                <span>Edit Text</span>
              </button>
            )}
          </div>
        )}
        {/* §5.12 — the clip editor used to REPLACE the whole scroll area, so
            applying a motion and then clicking its clip hid Motions/DOP/
            Recipes until "Done". It is now a section on top; the tab
            content below stays reachable (scroll down to it). */}
        {selectedAnimClip && (
          <>
            <div className="shots-well">
              <div className="shots-section-label">
                <span>Clip Easing &amp; Poses</span>
                <span style={{ fontSize: 10.5, color: 'var(--mockup-accent)' }}>{selectedAnimClip.clip.easing || 'outCubic'}</span>
              </div>
              <NumberField
                label="Duration (s)"
                value={Math.max(0.1, selectedAnimClip.clip.endTime - selectedAnimClip.clip.startTime)}
                step={0.1}
                min={0.1}
                max={slide.duration}
                onChange={(dur) =>
                  onUpdateAnimClip(selectedAnimClip, {
                    endTime: Math.min(slide.duration, selectedAnimClip.clip.startTime + dur),
                  })
                }
              />
              {/* Plan 2: overlay keyframe clips get numeric From/To pose
                  fields — typing a value here is how the user changes a
                  decomposed entrance (e.g. the Dolly Out's 2.5x start
                  scale). Only the keys the clip owns are shown. */}
              {selectedAnimClip.kind === 'overlay' && (
                <>
                  {['from', 'to'].map((which) => {
                    const owned = OVERLAY_POSE_KEYS.filter(
                      (pk) =>
                        selectedAnimClip.clip.from?.[pk.key] !== undefined ||
                        selectedAnimClip.clip.to?.[pk.key] !== undefined
                    );
                    if (owned.length === 0) return null;
                    return (
                      <div key={which}>
                        <div className="shots-section-label" style={{ marginTop: 4 }}>
                          {which === 'from' ? 'From — Start Pose' : 'To — End Pose'}
                        </div>
                        <div className="insp-grid-2">
                          {owned.map((pk) => (
                            <NumberField
                              key={pk.key}
                              label={pk.label}
                              value={selectedAnimClip.clip[which]?.[pk.key] ?? 0}
                              step={pk.step}
                              min={pk.min}
                              max={pk.max}
                              onChange={(v) =>
                                onUpdateAnimClip(selectedAnimClip, {
                                  [which]: { ...(selectedAnimClip.clip[which] || {}), [pk.key]: v },
                                })
                              }
                            />
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
              <div className="insp-grid-2">
                <button type="button" className="shots-pill-btn" style={{ fontSize: 11 }} onClick={() => onCaptureClipPose(selectedAnimClip, 'from')}>
                  Set Start
                </button>
                <button type="button" className="shots-pill-btn" style={{ fontSize: 11 }} onClick={() => onCaptureClipPose(selectedAnimClip, 'to')}>
                  Set End
                </button>
              </div>
              <CurveGraphEditor
                clip={selectedAnimClip.clip}
                onChange={(patch) => onUpdateAnimClip(selectedAnimClip, patch)}
              />
              {(!selectedAnimClip.clip.easingMode || selectedAnimClip.clip.easingMode === 'preset') && (
                <div className="easing-grid">
                  {EASING_LIST.map((ea) => (
                    <button
                      key={ea.id}
                      type="button"
                      className={`easing-tile ${selectedAnimClip.clip.easing === ea.id ? 'active' : ''}`}
                      title={ea.label}
                      onClick={() => onUpdateAnimClip(selectedAnimClip, { easingMode: 'preset', easing: ea.id })}
                    >
                      <svg width="34" height="24" viewBox="0 0 44 34">
                        <path
                          d={buildEasingSvgPath(ea.id, 44, 34, 5)}
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                        />
                      </svg>
                      <span style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {ea.label}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
            <div className="insp-grid-2">
              <button
                type="button"
                className="shots-pill-btn"
                style={{ color: 'var(--danger)' }}
                onClick={() => onDeleteAnimClip(selectedAnimClip)}
              >
                Delete
              </button>
              <button type="button" className="shots-pill-btn cta-white" onClick={onDoneAnimClip}>
                Done
              </button>
            </div>
          </>
        )}
        {activeTab === 'slide' ? (
          /* CONTEXT 2: SLIDE TAB -> Live Frame Looks */
          <>
            <div className="shots-section-label">
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Icon name="sparkles" size={13} /> Studio Looks
              </span>
            </div>
            <div className="shots-segmented" style={{ marginBottom: 2 }}>
              <button
                type="button"
                className={`shots-seg-btn ${lookGroup === 'flat' ? 'active' : ''}`}
                style={{ fontSize: 11 }}
                onClick={() => setLookGroup('flat')}
              >
                Flat Minimal
              </button>
              <button
                type="button"
                className={`shots-seg-btn ${lookGroup === 'cinema' ? 'active' : ''}`}
                style={{ fontSize: 11 }}
                onClick={() => setLookGroup('cinema')}
              >
                Cinema
              </button>
            </div>
            {visibleLooks.map((look) => (
              <button
                key={look.id}
                type="button"
                className="shots-layout-card"
                style={{ background: look.preview, height: 78 }}
                onClick={() => onApplyFrameLook(look)}
              >
                <div
                  style={{
                    width: 62,
                    height: 40,
                    borderRadius: 6,
                    background: look.preview === '#0A0A0B' || look.preview === '#090B10' ? '#18181f' : '#111116',
                    border: look.flatCard ? '1px solid rgba(128,128,140,0.4)' : '1px solid rgba(255,255,255,0.28)',
                    boxShadow: look.flatCard ? 'none' : '0 8px 20px rgba(0,0,0,0.45)',
                  }}
                />
                <span className="shots-layout-caption">{look.name}</span>
              </button>
            ))}
          </>
        ) : activeTab === 'text' ? (
          /* CONTEXT 3: LAYERS TAB -> Flat & Accent Text Presets, Metric Cards & Demo FX (100% Light & Dark Aware!) */
          <>
            <div className="shots-segmented">
              <button
                type="button"
                className={`shots-seg-btn ${layerGalleryTab === 'text' ? 'active' : ''}`}
                style={{ fontSize: 11 }}
                onClick={() => setLayerGalleryTab('text')}
              >
                Text
              </button>
              <button
                type="button"
                className={`shots-seg-btn ${layerGalleryTab === 'callouts' ? 'active' : ''}`}
                style={{ fontSize: 11 }}
                onClick={() => setLayerGalleryTab('callouts')}
              >
                Cards
              </button>
              <button
                type="button"
                className={`shots-seg-btn ${layerGalleryTab === 'fx' ? 'active' : ''}`}
                style={{ fontSize: 11 }}
                onClick={() => setLayerGalleryTab('fx')}
              >
                Demo FX
              </button>
            </div>

            {layerGalleryTab === 'text' ? (
              <>
                <div className="shots-segmented" style={{ marginBottom: 2 }}>
                  <button
                    type="button"
                    className={`shots-seg-btn ${textGroup === 'flat' ? 'active' : ''}`}
                    style={{ fontSize: 10.5 }}
                    onClick={() => setTextGroup('flat')}
                  >
                    Minimal Flat
                  </button>
                  <button
                    type="button"
                    className={`shots-seg-btn ${textGroup === 'fx' ? 'active' : ''}`}
                    style={{ fontSize: 10.5 }}
                    onClick={() => setTextGroup('fx')}
                  >
                    Fills &amp; 3D
                  </button>
                </div>
                {pageTextPresets.map((tp) => {
                  const hasMagic = tp.patch.fillPreset && MAGIC_FILL_CSS[tp.patch.fillPreset];
                  const isDarkPreviewCard = Boolean(hasMagic && tp.patch.fillPreset === 'liquid-chrome');
                  return (
                    <button
                      key={tp.id}
                      type="button"
                      className="shots-layout-card"
                      style={{
                        height: 70,
                        flexDirection: 'column',
                        gap: 3,
                        background: isDarkPreviewCard ? '#14151c' : 'var(--panel-dim)',
                        borderColor: 'var(--glass-border)',
                      }}
                      onClick={() => onApplyTextPreset(tp)}
                    >
                      <span
                        style={{
                          fontFamily: tp.patch.fontFamily,
                          fontWeight: tp.patch.fontWeight,
                          fontSize: tp.patch.fontSize > 90 ? 21 : 13.5,
                          background: hasMagic
                            ? MAGIC_FILL_CSS[tp.patch.fillPreset]
                            : tp.patch.bgOpacity > 20
                              ? tp.patch.bgColor
                              : 'transparent',
                          WebkitBackgroundClip: hasMagic ? 'text' : undefined,
                          WebkitTextFillColor: hasMagic ? 'transparent' : undefined,
                          color: hasMagic
                            ? 'transparent'
                            : tp.patch.bgOpacity > 20
                              ? tp.patch.color || '#ffffff'
                              : isDarkPreviewCard
                                ? '#ffffff'
                                : 'var(--primary)',
                          padding: tp.patch.bgOpacity > 20 ? '3px 10px' : 0,
                          borderRadius: 6,
                        }}
                      >
                        {tp.sample}
                      </span>
                      <span style={{ fontSize: 10, color: isDarkPreviewCard ? 'rgba(255,255,255,0.7)' : 'var(--primary-60)' }}>
                        {tp.name}
                      </span>
                    </button>
                  );
                })}
              </>
            ) : layerGalleryTab === 'callouts' ? (
              <>
                {CALLOUT_PRESETS.map((co) => (
                  <button
                    key={co.id}
                    type="button"
                    className="shots-layout-card"
                    style={{
                      height: 76,
                      padding: '10px 12px',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'space-between',
                      background: co.tone === 'light' ? 'rgba(250,250,255,0.94)' : 'rgba(22,23,30,0.92)',
                      borderColor: `${co.accentColor}55`,
                    }}
                    onClick={() => onApplyCalloutPreset?.(co)}
                  >
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span
                        style={{
                          fontSize: 10.5,
                          fontWeight: 600,
                          color: co.tone === 'light' ? 'rgba(15,23,42,0.72)' : 'rgba(255,255,255,0.68)',
                        }}
                      >
                        ● {co.title}
                      </span>
                      <span
                        style={{
                          fontSize: 9.5,
                          fontWeight: 800,
                          color: co.accentColor,
                          background: `${co.accentColor}22`,
                          padding: '2px 7px',
                          borderRadius: 99,
                        }}
                      >
                        {co.badge}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        fontWeight: 800,
                        color: co.tone === 'light' ? '#09090b' : '#ffffff',
                        fontFamily: 'Archivo, Inter, sans-serif',
                      }}
                    >
                      {co.value}
                    </div>
                  </button>
                ))}
              </>
            ) : (
              <>
                <div className="shots-section-label">Keystroke HUD Presets</div>
                {KEYSTROKE_PRESETS.map((ks) => (
                  <button
                    key={ks.id}
                    type="button"
                    className="shots-layout-card"
                    style={{ height: 58, justifyContent: 'space-between', padding: '0 12px' }}
                    onClick={() => onApplyKeystrokePreset?.(ks)}
                  >
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--primary)' }}>{ks.name}</span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        padding: '4px 9px',
                        borderRadius: 8,
                        background: ks.accentColor,
                        color: '#ffffff',
                      }}
                    >
                      {ks.keys}
                    </span>
                  </button>
                ))}
                <div className="shots-section-label" style={{ marginTop: 6 }}>Kinetic Caption Styles</div>
                {CAPTION_STYLES.map((cs) => (
                  <button
                    key={cs.id}
                    type="button"
                    className="shots-pill-btn"
                    style={{ height: 'auto', padding: '8px 10px', justifyContent: 'space-between', textAlign: 'left' }}
                    onClick={() => onApplyCaptionStylePreset?.(cs.id)}
                  >
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600 }}>{cs.label}</div>
                      <div style={{ fontSize: 10, color: 'var(--primary-60)' }}>{cs.desc}</div>
                    </div>
                    <Icon name="captions" size={14} />
                  </button>
                ))}
              </>
            )}
          </>
        ) : (
          /* CONTEXT 4: MOCKUP / AUDIO TAB -> Zoom/Tilt XY Pad + Quick Camera Angles + Layouts + 34 Ready-Made Animations! */
          <>
            {/* Zoom | Tilt + Camera Quick Angles Toggle */}
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <div className="shots-segmented" style={{ flex: 1 }}>
                <button
                  type="button"
                  className={`shots-seg-btn ${padMode === 'zoom' ? 'active' : ''}`}
                  onClick={() => setPadMode('zoom')}
                >
                  <Icon name="search" size={12} />
                  <span>Zoom</span>
                </button>
                <button
                  type="button"
                  className={`shots-seg-btn ${padMode === 'tilt' ? 'active' : ''}`}
                  onClick={() => setPadMode('tilt')}
                >
                  <Icon name="rotateCw" size={12} />
                  <span>Tilt</span>
                </button>
              </div>
              <button
                type="button"
                className={`shots-pill-btn icon-only ${camAdvOpen ? 'active' : ''}`}
                title="Exact 3D Camera Coordinates & Quick Camera Angles"
                aria-label="3D Camera Controls"
                onClick={() => setCamAdvOpen((v) => !v)}
              >
                <Icon name="camera" size={14} />
              </button>
            </div>

            {/* Interactive 2D XY Pan / 3D Tilt Pad (Reflects live active background!) */}
            <div
              ref={xyPadRef}
              className="shots-xy-pad"
              style={activeBgStyle}
              title={padMode === 'tilt' ? 'Drag to tilt 3D X / Y rotation' : 'Drag to reposition mockup'}
              onPointerDown={handleXYPointerDown}
            >
              <div
                className="shots-xy-mini-device"
                style={{
                  transform: `translate(-50%, -50%) perspective(240px) rotateX(${-(liveCamera.rotX || 0) * 0.45}deg) rotateY(${(liveCamera.rotY || 0) * 0.45}deg) rotateZ(${liveCamera.rotZ || 0}deg)`,
                }}
              />
              <div className="shots-xy-orb" style={{ left: `${orbX}%`, top: `${orbY}%` }} />
            </div>

            {/* Zoom or Roll Pill Slider */}
            {padMode === 'zoom' ? (
              <PillSlider
                label="Zoom"
                value={clampedZoomPct}
                min={40}
                max={200}
                unit="%"
                onChange={(pctVal) => {
                  const nextZ = Number((16 - (pctVal / 100) * 6.4).toFixed(2));
                  onUpdateCameraLive((c) => ({ ...c, posZ: Math.max(3.6, Math.min(20, nextZ)) }));
                }}
              />
            ) : (
              <PillSlider
                label="Rotation"
                value={Math.round(liveCamera.rotZ || 0)}
                min={-45}
                max={45}
                unit="°"
                onChange={(v) => onUpdateCameraLive((c) => ({ ...c, rotZ: v }))}
              />
            )}

            {/* Exact 3D Camera Coordinates & 6 Quick Camera Angles (Live Keyframe-Aware!) */}
            {camAdvOpen && (
              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 0 }}>
                  <span>3D Camera ({currentTime.toFixed(1)}s)</span>
                  <div style={{ display: 'flex', gap: 3 }}>
                    <button type="button" className="icon-btn-xs" title="Copy camera pose" onClick={onCopyCamera}>
                      <Icon name="copy" size={12} />
                    </button>
                    <button type="button" className="icon-btn-xs" title="Paste camera pose" onClick={onPasteCamera}>
                      <Icon name="layers" size={12} />
                    </button>
                  </div>
                </div>
                <div className="insp-grid-3">
                  <NumberField label="Pos x" value={liveCamera.posX} onChange={(v) => onUpdateCameraLive((c) => ({ ...c, posX: v }))} />
                  <NumberField label="y" value={liveCamera.posY} onChange={(v) => onUpdateCameraLive((c) => ({ ...c, posY: v }))} />
                  <NumberField label="z" step={0.3} min={3} max={28} value={liveCamera.posZ} onChange={(v) => onUpdateCameraLive((c) => ({ ...c, posZ: v }))} />
                </div>
                <div className="insp-grid-3">
                  <NumberField label="Rot x°" step={2} decimals={1} value={liveCamera.rotX} onChange={(v) => onUpdateCameraLive((c) => ({ ...c, rotX: v }))} />
                  <NumberField label="y°" step={2} decimals={1} value={liveCamera.rotY} onChange={(v) => onUpdateCameraLive((c) => ({ ...c, rotY: v }))} />
                  <NumberField label="z°" step={2} decimals={1} value={liveCamera.rotZ} onChange={(v) => onUpdateCameraLive((c) => ({ ...c, rotZ: v }))} />
                </div>
                <PillSlider
                  label={`Lens FOV (${Math.round(fovDegToFocalMm(liveCamera.fov ?? 34))}mm)`}
                  value={liveCamera.fov ?? 34}
                  min={16}
                  max={72}
                  unit="°"
                  onChange={(v) => onUpdateCameraLive((c) => ({ ...c, fov: v }))}
                />
                <PillSlider
                  label="Handheld Shake"
                  value={Math.round((liveCamera.handheld ?? 0) * 100)}
                  min={0}
                  max={100}
                  unit="%"
                  onChange={(v) => onUpdateCameraLive((c) => ({ ...c, handheld: v / 100 }))}
                />
                {/* Compact 5-Dot Quick Orbit D-Pad */}
                <div className="shots-orbit-dpad">
                  <span />
                  <button
                    type="button"
                    className="shots-pill-btn icon-only"
                    style={{ height: 24, width: 24 }}
                    title="Tilt Up (-12°)"
                    onClick={() => onUpdateCameraLive((c) => ({ ...c, rotX: Math.max(-80, Number(((c.rotX || 0) - 12).toFixed(1))) }))}
                  >
                    <Icon name="chevronUp" size={11} />
                  </button>
                  <span />
                  <button
                    type="button"
                    className="shots-pill-btn icon-only"
                    style={{ height: 24, width: 24 }}
                    title="Orbit Left (-18°)"
                    onClick={() => onUpdateCameraLive((c) => ({ ...c, rotY: Number(((c.rotY || 0) - 18).toFixed(1)) }))}
                  >
                    <Icon name="chevronLeft" size={11} />
                  </button>
                  <button
                    type="button"
                    className="shots-pill-btn icon-only"
                    style={{ height: 24, width: 24 }}
                    title="Reset Center Camera"
                    onClick={() => onUpdateCameraLive((c) => ({ ...c, posX: 0, posY: 0, rotX: 0, rotY: 0, rotZ: 0 }))}
                  >
                    <Icon name="rotateCcw" size={10} />
                  </button>
                  <button
                    type="button"
                    className="shots-pill-btn icon-only"
                    style={{ height: 24, width: 24 }}
                    title="Orbit Right (+18°)"
                    onClick={() => onUpdateCameraLive((c) => ({ ...c, rotY: Number(((c.rotY || 0) + 18).toFixed(1)) }))}
                  >
                    <Icon name="chevronRight" size={11} />
                  </button>
                  <span />
                  <button
                    type="button"
                    className="shots-pill-btn icon-only"
                    style={{ height: 24, width: 24 }}
                    title="Tilt Down (+12°)"
                    onClick={() => onUpdateCameraLive((c) => ({ ...c, rotX: Math.min(80, Number(((c.rotX || 0) + 12).toFixed(1))) }))}
                  >
                    <Icon name="chevronDown" size={11} />
                  </button>
                  <span />
                </div>

                <div className="insp-grid-2">
                  {[
                    { label: 'Front Straight', rotX: 0, rotY: 0, rotZ: 0, posZ: 9.6 },
                    { label: 'Isometric Left', rotX: 16, rotY: -32, rotZ: -5, posZ: 9.4 },
                    { label: 'Isometric Right', rotX: 16, rotY: 32, rotZ: 5, posZ: 9.4 },
                    { label: 'Hero Low Angle', rotX: -22, rotY: -22, rotZ: 3, posZ: 8.6 },
                    { label: 'Flat Lay Top', rotX: 54, rotY: 0, rotZ: -18, posZ: 10.8 },
                    { label: 'Rear 180°', rotX: 6, rotY: 164, rotZ: 0, posZ: 9.6 },
                  ].map((ang) => (
                    <button
                      key={ang.label}
                      type="button"
                      className="shots-pill-btn"
                      style={{ height: 27, fontSize: 10.5, padding: '0 6px' }}
                      onClick={() => {
                        onUpdateCameraLive((c) => ({
                          ...c,
                          posX: 0,
                          posY: 0,
                          rotX: ang.rotX,
                          rotY: ang.rotY,
                          rotZ: ang.rotZ,
                          posZ: ang.posZ,
                        }));
                        onNotify(`Camera angle: ${ang.label}`);
                      }}
                    >
                      {ang.label}
                    </button>
                  ))}
                </div>
                {(slide.cameraAnimations?.length || 0) > 0 && (
                  <button type="button" className="shots-pill-btn" style={{ height: 26, fontSize: 11 }} onClick={onClearCameraAnimations}>
                    Clear Keyframes (Make Still)
                  </button>
                )}
              </div>
            )}

            {/* Sub-Switch between Layouts (12), DoP Cinema Optics (12) & Ready-Made 3D Animations (34) */}
            <div className="shots-segmented">
              <button
                type="button"
                className={`shots-seg-btn ${rightSubTab === 'layouts' ? 'active' : ''}`}
                style={{ fontSize: 10.5 }}
                onClick={() => setRightSubTab('layouts')}
              >
                Layouts
              </button>
              <button
                type="button"
                className={`shots-seg-btn ${rightSubTab === 'dop' ? 'active' : ''}`}
                style={{ fontSize: 10.5 }}
                onClick={() => setRightSubTab('dop')}
              >
                DoP Optics
              </button>
              <button
                type="button"
                className={`shots-seg-btn ${rightSubTab === 'animations' ? 'active' : ''}`}
                style={{ fontSize: 10.5 }}
                onClick={() => setRightSubTab('animations')}
              >
                Motions
              </button>
            </div>

            {rightSubTab === 'dop' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button
                  type="button"
                  className="shots-pill-btn accent-grad"
                  style={{ width: '100%', height: 32, fontSize: 11.5, fontWeight: 700 }}
                  onClick={onOpenRecipesModal}
                >
                  <Icon name="sparkles" size={13} />
                  <span>{MOTION_RECIPES.length} Motion Recipes (1-Click)</span>
                </button>
                <div style={{ fontSize: 10.5, color: 'var(--primary-60)', lineHeight: 1.4 }}>
                  DoP Optics are camera moves — the camera orbits the selected device; the device itself moves via Motions below.
                </div>
                {DOP_CAMERA_PRESETS.map((dp) => (
                  <button
                    key={dp.id}
                    type="button"
                    className="shots-pill-btn"
                    style={{ height: 'auto', padding: '8px 10px', justifyContent: 'space-between', textAlign: 'left', alignItems: 'flex-start', gap: 8 }}
                    onClick={() => onApplyDopPreset?.(dp.id)}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span>{dp.name}</span>
                        <span style={{ fontSize: 9.5, opacity: 0.72, fontWeight: 600 }}>{dp.lens}</span>
                      </div>
                      <div style={{ fontSize: 10, color: 'var(--primary-60)', marginTop: 2, lineHeight: 1.35 }}>
                        {dp.description}
                      </div>
                    </div>
                    <span style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--accent)', flexShrink: 0 }}>{dp.badge}</span>
                  </button>
                ))}
              </div>
            ) : rightSubTab === 'layouts' ? (
              <>
                {pageLayouts.map((lay) => {
                  // Compare against the aspect-scaled values actually applied
                  // (a layout applied in portrait runs at posZ x 3.16).
                  const effPosZ = Number((lay.cam.posZ * layoutPosZScale).toFixed(2));
                  const isMatch =
                    Math.abs((liveCamera.rotX || 0) - lay.cam.rotX) < 3 &&
                    Math.abs((liveCamera.rotY || 0) - lay.cam.rotY) < 3 &&
                    Math.abs((liveCamera.rotZ || 0) - lay.cam.rotZ) < 3 &&
                    Math.abs((liveCamera.posX || 0) - lay.cam.posX) < 0.25 &&
                    Math.abs((liveCamera.posZ || 0) - effPosZ) < 0.5;
                  return (
                    <button
                      key={lay.id}
                      type="button"
                      className={`shots-layout-card ${isMatch ? 'active' : ''}`}
                      style={activeBgStyle}
                      onClick={() => {
                        onUpdateCameraLive((c) => ({ ...c, ...lay.cam, posZ: effPosZ }));
                        onNotify(`Layout: ${lay.name}`);
                      }}
                    >
                      <div
                        style={{
                          width: thumbW,
                          height: thumbH,
                          borderRadius: 8,
                          background: '#111114',
                          border: '1px solid rgba(255,255,255,0.22)',
                          transform: `perspective(220px) rotateX(${-lay.cam.rotX * 0.4}deg) rotateY(${lay.cam.rotY * 0.35}deg) rotateZ(${lay.cam.rotZ * 0.6}deg) translate(${-lay.cam.posX * 8}px, ${lay.cam.posY * 14}px)`,
                          boxShadow: '0 8px 18px rgba(0,0,0,0.5)',
                        }}
                      />
                      <span className="shots-layout-caption">{lay.name}</span>
                    </button>
                  );
                })}
                <div className="shots-page-dots">
                  {[1, 2, 3].map((p) => (
                    <button
                      key={p}
                      type="button"
                      className={`shots-page-btn ${layoutPage === p ? 'active' : ''}`}
                      onClick={() => setLayoutPage(p)}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* §5.1/§5.5 — the panel shows what a Motion preset will hit,
                    so nothing-selected is no longer indistinguishable from
                    something-selected. */}
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--primary-60)', lineHeight: 1.4 }}>
                  {selectedDeviceUid && selectedDeviceName
                    ? `Target: ${selectedDeviceName} — Motions animate it + the camera`
                    : selectedOverlayId && selectedOverlayName
                      ? `Target: ${selectedOverlayName} (layer) — Motions animate the camera`
                      : 'Target: Camera — select a device on the stage to animate it too'}
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                  {['All', 'Zoom', 'Spin', 'Rotate', 'Fast', 'Slow', 'Pan', 'Still', 'Multi-anim', 'Simple'].map((tag) => (
                    <button
                      key={tag}
                      type="button"
                      className={`shots-pill-btn ${animFilter === tag ? 'active' : ''}`}
                      style={{ height: 24, fontSize: 10.5, padding: '0 8px' }}
                      onClick={() => setAnimFilter(tag)}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  {filteredAnims.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      className="shots-pill-btn"
                      style={{ height: 'auto', padding: '8px 10px', justifyContent: 'space-between', textAlign: 'left' }}
                      onClick={() => onApplyAnimationPreset(preset.id)}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 12, fontWeight: 600 }}>{preset.name}</div>
                        <div style={{ fontSize: 10, color: 'var(--primary-60)' }}>
                          {preset.tags.join(' · ')} · {preset.duration}s
                        </div>
                      </div>
                      <Icon name="play" size={11} />
                    </button>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </div>
    </aside>
  );
}
