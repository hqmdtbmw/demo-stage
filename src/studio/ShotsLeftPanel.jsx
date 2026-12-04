import React, { useEffect, useMemo, useRef, useState } from 'react';
import db from '../data/db.json';
import {
  BROWSER_STYLES,
  MAGIC_TEXT_FILLS,
  MULTI_DEVICE_PRESETS,
  SCREENSHOT_STYLES,
  SLIDE_TRANSITIONS,
  TEXT_EMPHASIS_ANIMATIONS,
  TEXT_ENTER_ANIMATIONS,
  UNIFIED_BACKGROUNDS,
  VFX_PRESETS,
} from '../data/shotsPresets';
import { FONT_OPTIONS } from '../design-system/tokens';
import { ALL_TEMPLATES } from '../data/templatesCatalog';
import { DeviceSilhouette, Icon, LvnLogoMark } from '../design-system/components/Icons';
import { ColorField, NumberField, ToggleSwitch } from '../design-system/components/StudioPrimitives';
import StudioSelect from '../design-system/components/StudioSelect';
import { evaluateAnimationTrack } from './easing';
import { getWallpaperDataUrl, SAMPLE_SCREENS } from './proceduralTextures';
import { buildTimedCaptionCues } from './projectStore';
import { playSfxPreview, PROCEDURAL_MUSIC_BEDS, SFX_TYPES } from './soundEngine';
import { getResolvedVaultUrlSync } from './storageEngine';
import {
  KINETIC_GRANULARITIES,
  KINETIC_LOOP_MODES,
  KINETIC_OUT_MODES,
  KINETIC_STAGGER_ORDERS,
  KINETIC_TEXT_PRESETS,
} from './kineticTextEngine';
import { SHADER_BACKDROPS } from './shaderBackdrops';
import { SPACE_TYPE_STYLES } from './spaceType3D';
import { BENTO_LAYOUTS, CHART_TYPES } from './bentoGridRenderer';
import { MINIMAL_SURFACES } from '../data/designSystemsRegistry';
import { CLIPPING_MASK_SHAPES, FEATURE_SHAPES_CATALOG } from './shapesAndClippingEngine';
import { SVG_AUTO_ANIMATIONS } from './svgMathAnimator';
import { MDTBMW_RIG_CATALOG } from './mdtbmwRigRenderer';

const DEVICE_MAP = Object.fromEntries(db.devices.map((d) => [d.id, d]));

const CASE_SWATCHES = [
  { hex: '#1d1d1f', label: 'Black Titanium' },
  { hex: '#534b42', label: 'Natural Titanium' },
  { hex: '#e5e5e7', label: 'Silver' },
  { hex: '#5b1e29', label: 'Burgundy' },
  { hex: '#94b8d0', label: 'Glacier' },
  { hex: '#c7b299', label: 'Desert Gold' },
  { hex: '#129e69', label: 'Lvn Emerald' },
];

const SOLID_SWATCHES = [
  '#ffffff', '#f7f6f2', '#f4f4f5', '#e4e4e7',
  '#09090b', '#18181b', '#0f172a', '#1e1b4b',
  '#faff00', '#ef4444', '#2563eb', '#059669',
  '#7c3aed', '#f59e0b', '#ec4899', '#0ea5e9',
];

function PillSlider({ label, value, min, max, step = 1, unit = '', onChange }) {
  const pct = Math.max(0, Math.min(100, ((value - min) / Math.max(0.0001, max - min)) * 100));
  return (
    <div className="shots-slider-row">
      <div className="shots-slider-fill" style={{ width: `${pct}%` }} />
      <span className="shots-slider-text">{label}</span>
      <span className="shots-slider-val">
        {Number(value).toFixed(step < 1 ? 2 : 0)}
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

export default function ShotsLeftPanel({
  project,
  slide,
  activeTab,
  leftSubMode, // 'style' | 'animate'
  selectedDeviceUid,
  selectedOverlay,
  selectedScreenZoom = null,
  liveDevicePose,
  currentTime = 0,
  assets,
  magicPalette,
  onSetActiveTab,
  onSetLeftSubMode,
  onOpenDrawer,
  onStartOver,
  onSelectDevice,
  onQuickSwitchDevice,
  onOpenDevicePicker,
  onApplyMultiDeviceCombo,
  onUpdateSlide,
  onUpdateDevice,
  onUpdateDevicePoseLive,
  onUpdateOverlayPoseLive,
  onUpdateScreenZoom,
  onDeleteScreenZoom,
  onDuplicateDevice,
  onDeleteDevice,
  onApplyDeviceLayout,
  onUploadScreenMedia,
  onUploadGlbModel,
  onUploadBgImage,
  onOpenWallpapersModal,
  onOpenEnvsModal,
  onOpenRecipesModal,
  onOpenShapesSvgModal,
  onSaveMotionAsset,
  onInspireMe,
  onAddTextOverlay,
  onAddCalloutOverlay,
  onAddCursorOverlay,
  onAddDemoLayer,
  onTriggerAddImageOverlay,
  onTriggerReplaceImageOverlay,
  onTriggerSetShapeImage,
  onTriggerReplaceVectorOverlay,
  onTriggerReplaceShapeOverlay,
  focusTextNonce = 0,
  onSelectOverlay,
  onUpdateOverlay,
  onReorderOverlay,
  onLayerContextMenu,
  onDuplicateOverlay,
  onDeleteOverlay,
  onTriggerAddAudio,
  onGenerateMusicBed,
  onToggleAutoSfx,
  onUpdateAudioTrack,
  onToggleAudioMute,
  onDeleteAudio,
  onNotify,
}) {
  const [openEffectPop, setOpenEffectPop] = useState(null); // 'vfx' | 'portrait' | 'watermark' | 'scene' | 'bgfx' | 'presets' | 'morefx' | null
  const [showTransform, setShowTransform] = useState(false);
  const [showShadowPos, setShowShadowPos] = useState(false);
  const [showTextMore, setShowTextMore] = useState(false);
  const [gradCat, setGradCat] = useState('Gradient');
  const [generatingBed, setGeneratingBed] = useState(null);

  const screenInputRef = useRef(null);
  const glbInputRef = useRef(null);
  const bgInputRef = useRef(null);
  const textAreaRef = useRef(null);
  const panelScrollRef = useRef(null);
  const lastScrolledOverlayId = useRef(null);

  useEffect(() => {
    if (focusTextNonce > 0 && textAreaRef.current) {
      textAreaRef.current.focus();
      textAreaRef.current.select();
    }
  }, [focusTextNonce]);

  // W3 findability: the selected-layer editor sits below the Layers list,
  // so with more than a couple of layers its controls start below the fold
  // (probe: text inspector "fully visible=false" with 1 layer, worse with
  // 3). When the selection changes, bring the editor into view — block
  // 'nearest' means no scroll at all when it is already fully visible.
  useEffect(() => {
    if (!selectedOverlay?.id || lastScrolledOverlayId.current === selectedOverlay.id) return;
    lastScrolledOverlayId.current = selectedOverlay.id;
    panelScrollRef.current?.querySelector('[data-selected-inspector]')?.scrollIntoView({ block: 'nearest' });
  }, [selectedOverlay?.id]);

  const isTimeline = project.mode === 'timeline';
  // Dogfood B: Scale/Opacity/Blur are pose keys, so the inspector sliders
  // route through the pose-live updater — with Auto-Key on they record a
  // keyframe at the playhead instead of silently writing the static value.
  // Falls back to the plain static write when the caller has no live
  // updater (e.g. a render that never passes it).
  const updateOverlayPose = (id, patch) =>
    onUpdateOverlayPoseLive ? onUpdateOverlayPoseLive(id, patch) : onUpdateOverlay(id, patch);
  const selectedDevice = slide.devices.find((d) => d.uid === selectedDeviceUid) || slide.devices[0] || null;
  const selectedSpec = selectedDevice ? DEVICE_MAP[selectedDevice.deviceId] || db.devices[0] : null;
  // W3 item 5: the pose sliders must show the LIVE keyframed value at the
  // playhead, not the static base. Scale clips store factors on the static
  // scale, so live scale = static x factor(t); opacity/blur are absolute
  // in the clip model, so the evaluated value IS the live value.
  const liveOverlayPose = useMemo(() => {
    if (!selectedOverlay || !(selectedOverlay.animations || []).length) return null;
    return evaluateAnimationTrack(
      { x: selectedOverlay.x || 0, y: selectedOverlay.y || 0, scale: 1, opacity: selectedOverlay.opacity ?? 1, blur: selectedOverlay.blur || 0 },
      selectedOverlay.animations,
      currentTime
    );
  }, [selectedOverlay, currentTime]);
  const liveOverlayScale = (selectedOverlay?.scale ?? 1) * (liveOverlayPose?.scale ?? 1);
  const liveOverlayOpacity = liveOverlayPose?.opacity ?? (selectedOverlay?.opacity ?? 1);
  const liveOverlayBlur = liveOverlayPose?.blur ?? (selectedOverlay?.blur || 0);
  const devPose = liveDevicePose || {
    x: selectedDevice?.position?.x || 0,
    y: selectedDevice?.position?.y || 0,
    z: selectedDevice?.position?.z || 0,
    rx: selectedDevice?.rotation?.x || 0,
    ry: selectedDevice?.rotation?.y || 0,
    rz: selectedDevice?.rotation?.z || 0,
    sx: selectedDevice?.scale?.x ?? 1,
    sy: selectedDevice?.scale?.y ?? 1,
    sz: selectedDevice?.scale?.z ?? 1,
    lidAngle: selectedDevice?.lidAngle ?? 108,
  };

  const bgCategories = useMemo(() => {
    const groups = ['Gradient', 'Cosmic', 'Mystic', 'Radiant', 'Studio'];
    return groups.map((cat) => ({
      cat,
      items: UNIFIED_BACKGROUNDS.filter((b) => b.category === cat).slice(0, 4),
    }));
  }, []);

  const togglePop = (name) => setOpenEffectPop((cur) => (cur === name ? null : name));

  const applyTextPositionSlot = (slot) => {
    if (!selectedOverlay) return;
    const map = {
      left: { x: -24, y: 0, align: 'left' },
      top: { x: 0, y: -36, align: 'center' },
      center: { x: 0, y: 0, align: 'center' },
      right: { x: 24, y: 0, align: 'right' },
      bottom: { x: 0, y: 36, align: 'center' },
    };
    onUpdateOverlay(selectedOverlay.id, map[slot]);
  };

  const copySizeSpec = (kind) => {
    if (!selectedSpec) return;
    const w = selectedDevice?.landscape ? selectedSpec.screenH : selectedSpec.screenW;
    const h = selectedDevice?.landscape ? selectedSpec.screenW : selectedSpec.screenH;
    const txt =
      kind === 'svg'
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><rect width="${w}" height="${h}" fill="#181818"/></svg>`
        : `${w} × ${h}px (${selectedSpec.name})`;
    navigator.clipboard?.writeText(txt).catch(() => {});
    onNotify(`Copied ${w} × ${h}`);
  };

  return (
    <aside className="shots-panel">
      <input
        ref={screenInputRef}
        type="file"
        accept="image/*,video/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0] && selectedDevice) onUploadScreenMedia(selectedDevice.uid, e.target.files[0]);
          e.target.value = '';
        }}
      />
      <input
        ref={bgInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0]) onUploadBgImage(e.target.files[0]);
          e.target.value = '';
        }}
      />
      <input
        ref={glbInputRef}
        type="file"
        accept=".glb,.gltf"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0]) onUploadGlbModel?.(e.target.files[0]);
          e.target.value = '';
        }}
      />

      {/* Top Nav: < [Logo] | Start over */}
      <div className="shots-panel-header">
        <button
          type="button"
          className="shots-pill-btn"
          style={{ padding: '0 9px' }}
          title={`Projects, ${ALL_TEMPLATES.length} Templates, Assets & Settings`}
          aria-label="Open DemoPage App Menu"
          onClick={() => onOpenDrawer('projects')}
        >
          <Icon name="chevronRight" size={13} />
          <LvnLogoMark size={19} />
        </button>

        <button
          type="button"
          className="shots-pill-btn"
          style={{ flex: 1 }}
          onClick={onStartOver}
          title="Reset current slide cleanly"
        >
          <Icon name="rotateCcw" size={13} />
          <span>Start over</span>
        </button>
      </div>

      {/* Unified Category Tab Bar: Slide | Mockup | Text (+ Audio in Timeline Mode) */}
      <div className="shots-tab-bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'slide'}
          className={`shots-tab-item tab-slide ${activeTab === 'slide' ? 'active' : ''}`}
          onClick={() => {
            setOpenEffectPop(null);
            onSetActiveTab('slide');
          }}
        >
          <Icon name="sparkles" size={16} />
          <span>Slide</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'mockup'}
          className={`shots-tab-item tab-mockup ${activeTab === 'mockup' ? 'active' : ''}`}
          onClick={() => {
            setOpenEffectPop(null);
            onSetActiveTab('mockup');
          }}
        >
          <Icon name="devices" size={16} />
          <span>Mockup</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'text'}
          className={`shots-tab-item tab-text ${activeTab === 'text' ? 'active' : ''}`}
          onClick={() => {
            setOpenEffectPop(null);
            onSetActiveTab('text');
          }}
        >
          <Icon name="layers" size={16} />
          <span>Layers</span>
        </button>
        {isTimeline && (
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'audio'}
            className={`shots-tab-item tab-audio ${activeTab === 'audio' ? 'active' : ''}`}
            onClick={() => {
              setOpenEffectPop(null);
              onSetActiveTab('audio');
            }}
          >
            <Icon name="music" size={16} />
            <span>Audio</span>
          </button>
        )}
      </div>

      {/* Scrollable Inspector Body */}
      <div className="shots-panel-scroll" ref={panelScrollRef}>
        {/* ================= TAB 1: SLIDE (Effects, Portrait/Env, Watermark, Scene & Unified Backgrounds) ================= */}
        {activeTab === 'slide' && (
          <>
            <div className="shots-effect-grid">
              <button
                type="button"
                className={`shots-effect-btn ${openEffectPop === 'vfx' || (slide.vfx?.type && slide.vfx.type !== 'none') ? 'active' : ''}`}
                onClick={() => togglePop('vfx')}
              >
                <Icon name="sparkles" size={15} />
                <span>VFX{slide.vfx?.type && slide.vfx.type !== 'none' ? ` · ${slide.vfx.type}` : ''}</span>
              </button>
              <button
                type="button"
                className={`shots-effect-btn ${openEffectPop === 'portrait' || slide.camera?.dof ? 'active' : ''}`}
                onClick={() => togglePop('portrait')}
              >
                <Icon name="camera" size={15} />
                <span>Lighting</span>
              </button>
              <button
                type="button"
                className={`shots-effect-btn ${openEffectPop === 'watermark' || slide.watermark?.enabled ? 'active' : ''}`}
                onClick={() => togglePop('watermark')}
              >
                <Icon name="layers" size={15} />
                <span>Watermark</span>
              </button>
              <button
                type="button"
                className={`shots-effect-btn ${openEffectPop === 'scene' || slide.sceneStyle === 'shapes' ? 'active' : ''}`}
                onClick={() => togglePop('scene')}
              >
                <Icon name="grid" size={15} />
                <span>Scene</span>
              </button>
            </div>

            {/* Expandable Inline Effect Wells (Clean, zero clipping!) */}
            {openEffectPop === 'vfx' && (
              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 2 }}>
                  <span>VFX Effects (All Unlocked)</span>
                  <button type="button" className="icon-btn-xs" onClick={() => setOpenEffectPop(null)}>
                    <Icon name="close" size={12} />
                  </button>
                </div>
                <div className="shots-style-grid">
                  {VFX_PRESETS.map((ef) => (
                    <button
                      key={ef.id}
                      type="button"
                      className={`shots-pill-btn ${(slide.vfx?.type || 'none') === ef.id ? 'active' : ''}`}
                      style={{ height: 28, fontSize: 10.5, padding: '0 4px' }}
                      onClick={() => onUpdateSlide((s) => ({ ...s, vfx: { ...s.vfx, type: ef.id } }))}
                    >
                      {ef.label}
                    </button>
                  ))}
                </div>
                <PillSlider
                  label="Intensity"
                  value={slide.vfx?.intensity ?? 50}
                  min={5}
                  max={100}
                  unit="%"
                  onChange={(v) => onUpdateSlide((s) => ({ ...s, vfx: { ...s.vfx, intensity: v } }))}
                />
              </div>
            )}

            {openEffectPop === 'portrait' && (
              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 2 }}>
                  <span>Portrait &amp; Studio Lighting</span>
                  <button type="button" className="icon-btn-xs" onClick={() => setOpenEffectPop(null)}>
                    <Icon name="close" size={12} />
                  </button>
                </div>
                <div className="insp-row">
                  <span className="insp-label">Depth of field blur</span>
                  <ToggleSwitch
                    checked={Boolean(slide.camera?.dof)}
                    onChange={(v) => onUpdateSlide((s) => ({ ...s, camera: { ...s.camera, dof: v } }))}
                  />
                </div>
                <StudioSelect
                  ariaLabel="Lighting Mode"
                  value={slide.environment?.mode || 'preset'}
                  onChange={(val) =>
                    onUpdateSlide((s) => ({ ...s, environment: { ...s.environment, mode: val } }))
                  }
                  options={[
                    { value: 'preset', label: 'Lighting: Studio Preset' },
                    { value: 'screens', label: 'Lighting: Screen Glow' },
                  ]}
                />
                <div className="insp-row">
                  <span className="insp-label">HDRI Preset</span>
                  <button type="button" style={{ fontSize: 11, color: 'var(--primary-60)' }} onClick={onOpenEnvsModal}>
                    All 11 &gt;
                  </button>
                </div>
                <div className="shots-swatch-row">
                  {db.environments.slice(0, 4).map((env) => (
                    <button
                      key={env.id}
                      type="button"
                      className={`shots-swatch-btn ${slide.environment?.presetId === env.id && slide.environment?.mode !== 'screens' ? 'active' : ''}`}
                      style={{ background: `linear-gradient(180deg, ${env.top}, ${env.mid}, ${env.bot})` }}
                      title={env.label}
                      onClick={() =>
                        onUpdateSlide((s) => ({ ...s, environment: { ...s.environment, mode: 'preset', presetId: env.id } }))
                      }
                    />
                  ))}
                </div>
                <PillSlider
                  label="Light Intensity"
                  value={slide.environment?.intensity ?? 1.08}
                  min={0.2}
                  max={2.2}
                  step={0.05}
                  onChange={(v) => onUpdateSlide((s) => ({ ...s, environment: { ...s.environment, intensity: v } }))}
                />
                <PillSlider
                  label="Light Angle"
                  value={slide.environment?.rotation ?? 20}
                  min={0}
                  max={360}
                  unit="°"
                  onChange={(v) => onUpdateSlide((s) => ({ ...s, environment: { ...s.environment, rotation: v } }))}
                />
              </div>
            )}

            {openEffectPop === 'watermark' && (
              <div className="shots-well">
                <div className="insp-row">
                  <span style={{ fontWeight: 600, fontSize: 12 }}>Custom Brand Badge</span>
                  <ToggleSwitch
                    checked={Boolean(slide.watermark?.enabled)}
                    onChange={(v) => onUpdateSlide((s) => ({ ...s, watermark: { ...s.watermark, enabled: v } }))}
                  />
                </div>
                <input
                  className="insp-num-input"
                  style={{ textAlign: 'left', padding: '7px 10px' }}
                  placeholder="Your brand text…"
                  value={slide.watermark?.text || ''}
                  onChange={(e) => onUpdateSlide((s) => ({ ...s, watermark: { ...s.watermark, text: e.target.value } }))}
                />
                <div className="shots-segmented">
                  {['default', 'shadow', 'glass', 'badge'].map((st) => (
                    <button
                      key={st}
                      type="button"
                      className={`shots-seg-btn ${slide.watermark?.style === st ? 'active' : ''}`}
                      style={{ textTransform: 'capitalize', fontSize: 10.5 }}
                      onClick={() => onUpdateSlide((s) => ({ ...s, watermark: { ...s.watermark, style: st } }))}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <div className="shots-segmented">
                  {['light', 'dark'].map((tn) => (
                    <button
                      key={tn}
                      type="button"
                      className={`shots-seg-btn ${slide.watermark?.tone === tn ? 'active' : ''}`}
                      style={{ textTransform: 'capitalize' }}
                      onClick={() => onUpdateSlide((s) => ({ ...s, watermark: { ...s.watermark, tone: tn } }))}
                    >
                      {tn}
                    </button>
                  ))}
                </div>
                <StudioSelect
                  ariaLabel="Watermark Position"
                  value={slide.watermark?.position || 'bottom-right'}
                  onChange={(val) => onUpdateSlide((s) => ({ ...s, watermark: { ...s.watermark, position: val } }))}
                  options={[
                    { value: 'bottom-right', label: 'Bottom Right' },
                    { value: 'bottom-left', label: 'Bottom Left' },
                    { value: 'bottom-center-x', label: 'Bottom Center' },
                    { value: 'top-left', label: 'Top Left' },
                    { value: 'top-right', label: 'Top Right' },
                  ]}
                />
                <PillSlider
                  label="Size"
                  value={slide.watermark?.size ?? 75}
                  min={40}
                  max={150}
                  onChange={(v) => onUpdateSlide((s) => ({ ...s, watermark: { ...s.watermark, size: v } }))}
                />
              </div>
            )}

            {openEffectPop === 'scene' && (
              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 2 }}>
                  <span>Scene &amp; Slide Transition</span>
                  <button type="button" className="icon-btn-xs" onClick={() => setOpenEffectPop(null)}>
                    <Icon name="close" size={12} />
                  </button>
                </div>
                <div className="shots-segmented">
                  {[
                    { id: 'none', label: 'Clean' },
                    { id: 'shadow', label: 'Shadow' },
                    { id: 'shapes', label: 'Shapes' },
                    { id: 'reflection', label: 'Floor' },
                  ].map((sc) => (
                    <button
                      key={sc.id}
                      type="button"
                      className={`shots-seg-btn ${(slide.sceneStyle || 'none') === sc.id ? 'active' : ''}`}
                      style={{ fontSize: 10.5 }}
                      onClick={() => onUpdateSlide((s) => ({ ...s, sceneStyle: sc.id }))}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
                <div className="shots-section-label" style={{ marginTop: 4, marginBottom: 0 }}>
                  Transition To Next Slide
                </div>
                <div className="shots-style-grid">
                  {SLIDE_TRANSITIONS.map((tr) => (
                    <button
                      key={tr.id}
                      type="button"
                      className={`shots-pill-btn ${(slide.transition?.type || 'crossfade') === tr.id ? 'active' : ''}`}
                      style={{ height: 26, fontSize: 10.5, padding: '0 4px' }}
                      onClick={() =>
                        onUpdateSlide((s) => ({
                          ...s,
                          transition: { duration: 0.45, ...(s.transition || {}), type: tr.id },
                        }))
                      }
                    >
                      {tr.label}
                    </button>
                  ))}
                </div>
                {(slide.transition?.type || 'crossfade') !== 'none' && (
                  <PillSlider
                    label="Transition"
                    value={slide.transition?.duration ?? 0.45}
                    min={0.15}
                    max={1.2}
                    step={0.05}
                    unit="s"
                    onChange={(v) =>
                      onUpdateSlide((s) => ({
                        ...s,
                        transition: { type: 'crossfade', ...(s.transition || {}), duration: v },
                      }))
                    }
                  />
                )}
              </div>
            )}

            {/* Unified Background Controls */}
            <div>
              <div className="shots-section-label">
                <span>Background</span>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                  <button
                    type="button"
                    className="icon-btn-xs"
                    title="Background Noise & Filter"
                    onClick={() => togglePop('bgfx')}
                  >
                    <Icon name="settings" size={13} />
                  </button>
                  <button type="button" style={{ fontSize: 11, color: 'var(--primary-60)' }} onClick={onOpenWallpapersModal}>
                    All &gt;
                  </button>
                </div>
              </div>

              <div className="shots-segmented" style={{ marginBottom: 8 }}>
                {[
                  { id: 'color', label: 'Solid' },
                  { id: 'surface', label: 'Surface' },
                  { id: 'image', label: 'Grad' },
                  { id: 'shader', label: 'Shader' },
                  { id: 'video', label: 'Video' },
                  { id: 'transparent', label: 'Clear' },
                ].map((bt) => (
                  <button
                    key={bt.id}
                    type="button"
                    className={`shots-seg-btn ${slide.background.type === bt.id ? 'active' : ''}`}
                    style={{ fontSize: 9.8, padding: '0 2px' }}
                    onClick={() =>
                      onUpdateSlide((s) => ({
                        ...s,
                        background: {
                          ...s.background,
                          type: bt.id,
                          surfaceId: bt.id === 'surface' ? s.background.surfaceId || 'swiss-grid' : s.background.surfaceId,
                          shaderId: bt.id === 'shader' ? s.background.shaderId || 'shader-mesh-fluid' : s.background.shaderId,
                        },
                      }))
                    }
                  >
                    {bt.label}
                  </button>
                ))}
              </div>

              {slide.background.type === 'surface' && (
                <div className="shots-well" style={{ marginBottom: 8, gap: 6 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>
                    <span>Minimal Flat Surfaces (Zero Gradients)</span>
                  </div>
                  <div className="insp-grid-2">
                    {MINIMAL_SURFACES.map((sf) => (
                      <button
                        key={sf.id}
                        type="button"
                        className={`shots-pill-btn ${(slide.background.surfaceId || 'pure-white') === sf.id ? 'active' : ''}`}
                        style={{ height: 32, padding: '0 7px', justifyContent: 'flex-start', gap: 7, fontSize: 10.5 }}
                        onClick={() =>
                          onUpdateSlide((s) => ({
                            ...s,
                            background: { ...s.background, type: 'surface', surfaceId: sf.id, color: sf.bg, fade: false },
                          }))
                        }
                      >
                        <span
                          style={{
                            width: 15,
                            height: 15,
                            borderRadius: 4,
                            background: sf.bg,
                            border: '1px solid var(--glass-rim-hard)',
                            flexShrink: 0,
                          }}
                        />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sf.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {slide.background.type === 'shader' && (
                <div className="shots-well" style={{ marginBottom: 8, gap: 6 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>
                    <span>GLSL Live Shaders (&lt;1.5ms GPU)</span>
                  </div>
                  <div className="insp-grid-2">
                    {SHADER_BACKDROPS.map((sh) => (
                      <button
                        key={sh.id}
                        type="button"
                        className={`shots-pill-btn ${(slide.background.shaderId || 'shader-mesh-fluid') === sh.id ? 'active' : ''}`}
                        style={{
                          height: 34,
                          padding: '0 8px',
                          justifyContent: 'flex-start',
                          gap: 7,
                          fontSize: 10.5,
                        }}
                        onClick={() =>
                          onUpdateSlide((s) => ({
                            ...s,
                            background: { ...s.background, type: 'shader', shaderId: sh.id },
                          }))
                        }
                      >
                        <span
                          style={{
                            width: 16,
                            height: 16,
                            borderRadius: 5,
                            background: sh.preview,
                            flexShrink: 0,
                            border: '1px solid rgba(255,255,255,0.25)',
                          }}
                        />
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{sh.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* 3D Spatial Kinetic Type Backdrop (Cylinder / Helix / Wave) */}
              <div className="shots-well" style={{ marginBottom: 8, gap: 6 }}>
                <div className="insp-row">
                  <span style={{ fontSize: 11.5, fontWeight: 700 }}>3D Spatial Type Stage</span>
                  <ToggleSwitch
                    checked={Boolean(slide.spaceType3D?.enabled)}
                    onChange={(v) =>
                      onUpdateSlide((s) => ({
                        ...s,
                        spaceType3D: {
                          text: 'LVNROTATE • KINETIC STUDIO • ',
                          color: '#38bdf8',
                          opacity: 0.55,
                          speed: 0.6,
                          ...(s.spaceType3D || {}),
                          enabled: v,
                          style: v && (!s.spaceType3D?.style || s.spaceType3D.style === 'none') ? 'cylinder' : s.spaceType3D?.style || 'cylinder',
                        },
                      }))
                    }
                  />
                </div>
                {slide.spaceType3D?.enabled && (
                  <>
                    <div className="shots-segmented">
                      {SPACE_TYPE_STYLES.filter((st) => st.id !== 'none').map((st) => (
                        <button
                          key={st.id}
                          type="button"
                          className={`shots-seg-btn ${(slide.spaceType3D?.style || 'cylinder') === st.id ? 'active' : ''}`}
                          style={{ fontSize: 10.5 }}
                          onClick={() =>
                            onUpdateSlide((s) => ({
                              ...s,
                              spaceType3D: { ...(s.spaceType3D || {}), enabled: true, style: st.id },
                            }))
                          }
                        >
                          {st.label}
                        </button>
                      ))}
                    </div>
                    <input
                      className="insp-num-input"
                      style={{ textAlign: 'left', padding: '6px 9px', fontSize: 11.5 }}
                      value={slide.spaceType3D?.text || ''}
                      placeholder="3D spatial text…"
                      onChange={(e) =>
                        onUpdateSlide((s) => ({
                          ...s,
                          spaceType3D: { ...(s.spaceType3D || {}), text: e.target.value },
                        }))
                      }
                    />
                    <ColorField
                      value={slide.spaceType3D?.color || '#38bdf8'}
                      onChange={(v) =>
                        onUpdateSlide((s) => ({
                          ...s,
                          spaceType3D: { ...(s.spaceType3D || {}), color: v },
                        }))
                      }
                    />
                  </>
                )}
              </div>

              {openEffectPop === 'bgfx' && (
                <div className="shots-well" style={{ marginBottom: 8 }}>
                  <div className="shots-section-label" style={{ marginBottom: 2 }}>
                    <span>Background Noise &amp; Filter</span>
                  </div>
                  <div className="shots-segmented">
                    {['none', 'noise', 'grain', 'fine', 'color'].map((nt) => (
                      <button
                        key={nt}
                        type="button"
                        className={`shots-seg-btn ${(slide.background.noiseType || 'none') === nt ? 'active' : ''}`}
                        style={{ fontSize: 10, textTransform: 'capitalize' }}
                        onClick={() =>
                          onUpdateSlide((s) => ({
                            ...s,
                            background: {
                              ...s.background,
                              noiseType: nt,
                              noiseIntensity: nt !== 'none' && !(s.background.noiseIntensity > 0) ? 28 : s.background.noiseIntensity,
                            },
                          }))
                        }
                      >
                        {nt}
                      </button>
                    ))}
                  </div>
                  <PillSlider
                    label="Noise"
                    value={slide.background.noiseIntensity || 0}
                    min={0}
                    max={100}
                    onChange={(v) => onUpdateSlide((s) => ({ ...s, background: { ...s.background, noiseIntensity: v } }))}
                  />
                  <PillSlider
                    label="Blur"
                    value={slide.background.bgBlur || 0}
                    min={0}
                    max={24}
                    onChange={(v) => onUpdateSlide((s) => ({ ...s, background: { ...s.background, bgBlur: v } }))}
                  />
                  <PillSlider
                    label="Brightness"
                    value={slide.background.bgBrightness ?? 100}
                    min={40}
                    max={160}
                    unit="%"
                    onChange={(v) => onUpdateSlide((s) => ({ ...s, background: { ...s.background, bgBrightness: v } }))}
                  />
                </div>
              )}

              {(slide.background.type === 'color' || slide.background.type === 'surface') && (
                <div className="shots-well" style={{ marginBottom: 8, gap: 8 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>
                    <span>{slide.background.type === 'surface' ? 'Surface Base Color' : 'Background Color'}</span>
                  </div>
                  <ColorField
                    value={slide.background.color || '#ffffff'}
                    onChange={(v) =>
                      onUpdateSlide((s) => ({
                        ...s,
                        background: {
                          ...s.background,
                          type: s.background.type === 'surface' ? 'surface' : 'color',
                          color: v,
                          fade: false,
                        },
                      }))
                    }
                  />
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>
                    <span>Quick Brand &amp; Flat Swatches</span>
                  </div>
                  <div className="shots-swatch-row">
                    {SOLID_SWATCHES.map((hex) => (
                      <button
                        key={hex}
                        type="button"
                        title={hex.toUpperCase()}
                        className={`shots-swatch-btn ${slide.background.color?.toLowerCase() === hex ? 'active' : ''}`}
                        style={{ background: hex, height: 28 }}
                        onClick={() =>
                          onUpdateSlide((s) => ({
                            ...s,
                            background: {
                              ...s.background,
                              type: s.background.type === 'surface' ? 'surface' : 'color',
                              color: hex,
                              fade: false,
                            },
                          }))
                        }
                      />
                    ))}
                  </div>
                  <div className="shots-section-label" style={{ marginBottom: 0, marginTop: 2 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Icon name="sparkles" size={11} /> Screen-Matched Flat Palette
                    </span>
                  </div>
                  <div className="shots-swatch-row">
                    {magicPalette.slice(0, 4).map((m, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="shots-swatch-btn"
                        title={`${m.name} (Flat Solid)`}
                        style={{ background: m.bg, height: 26 }}
                        onClick={() =>
                          onUpdateSlide((s) => ({
                            ...s,
                            background: { ...s.background, type: 'color', color: m.bg, fade: false },
                            devices: s.devices.map((d) => ({ ...d, caseColor: m.device })),
                          }))
                        }
                      />
                    ))}
                  </div>
                  <div className="insp-row">
                    <span className="insp-label">Soft Radial Vignette</span>
                    <ToggleSwitch
                      checked={Boolean(slide.background.fade)}
                      onChange={(v) => onUpdateSlide((s) => ({ ...s, background: { ...s.background, fade: v } }))}
                    />
                  </div>
                </div>
              )}

              {slide.background.type === 'image' && (
                <div className="shots-well" style={{ marginBottom: 8, gap: 8 }}>
                  <button
                    type="button"
                    className="shots-pill-btn"
                    style={{ width: '100%' }}
                    onClick={() => bgInputRef.current?.click()}
                  >
                    <Icon name="upload" size={13} />
                    <span>Upload Image</span>
                  </button>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                    {bgCategories.map(({ cat }) => (
                      <button
                        key={cat}
                        type="button"
                        className={`shots-pill-btn ${gradCat === cat ? 'active' : ''}`}
                        style={{ height: 24, fontSize: 10.5, padding: '0 8px' }}
                        onClick={() => setGradCat(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                  <div className="shots-swatch-row">
                    {(UNIFIED_BACKGROUNDS.filter((b) => b.category === gradCat) || []).map((wp) => (
                      <button
                        key={wp.id}
                        type="button"
                        className={`shots-swatch-btn ${
                          slide.background.type === 'image' && !slide.background.customImageUrl && slide.background.wallpaperId === wp.id
                            ? 'active'
                            : ''
                        }`}
                        title={wp.name}
                        onClick={() =>
                          onUpdateSlide((s) => ({
                            ...s,
                            background: { ...s.background, type: 'image', wallpaperId: wp.id, customImageUrl: null },
                          }))
                        }
                      >
                        <img src={getWallpaperDataUrl(wp.id, 120, 80)} alt={wp.name} />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {slide.background.type === 'video' && (
                <div className="shots-well" style={{ marginBottom: 8, gap: 7 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>Overlay Base Video (Live Preview)</div>
                  <label className="shots-pill-btn" style={{ height: 30, fontSize: 11, justifyContent: 'center', cursor: 'pointer' }}>
                    <span>{slide.background.customVideoUrl ? 'Replace Base Video…' : 'Upload Base Video (MP4/MOV)…'}</span>
                    <input
                      type="file"
                      accept="video/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        const url = URL.createObjectURL(file);
                        onUpdateSlide((s) => ({
                          ...s,
                          background: { ...s.background, type: 'video', customVideoUrl: url, exportTransparent: true },
                        }));
                      }}
                    />
                  </label>
                  <div className="insp-row">
                    <span className="insp-label">Hide Video on Export (Alpha Only)</span>
                    <ToggleSwitch
                      checked={Boolean(slide.background.exportTransparent)}
                      onChange={(v) =>
                        onUpdateSlide((s) => ({
                          ...s,
                          background: { ...s.background, exportTransparent: v },
                        }))
                      }
                    />
                  </div>
                </div>
              )}

              {slide.background.type === 'transparent' && (
                <div className="shots-well" style={{ marginBottom: 8, gap: 6 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>Alpha &amp; Chroma Key</div>
                  <div className="insp-grid-2">
                    <button
                      type="button"
                      className={`shots-pill-btn ${slide.background.type === 'transparent' ? 'active' : ''}`}
                      style={{ height: 28, fontSize: 11 }}
                      onClick={() => onUpdateSlide((s) => ({ ...s, background: { ...s.background, type: 'transparent' } }))}
                    >
                      Alpha PNG
                    </button>
                    <button
                      type="button"
                      className={`shots-pill-btn ${slide.background.type === 'greenscreen' ? 'active' : ''}`}
                      style={{ height: 28, fontSize: 11 }}
                      onClick={() => onUpdateSlide((s) => ({ ...s, background: { ...s.background, type: 'greenscreen', color: '#00FF00' } }))}
                    >
                      Green Screen
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* ================= TAB 2: MOCKUP (Devices, Multi-Device Presets, Screenshot/Browser/3D Styles, Shadows) ================= */}
        {activeTab === 'mockup' && (
          <>
            {/* Selected Screen-Space Smart Zoom Inspector */}
            {selectedScreenZoom && (
              <div className="shots-well" style={{ borderColor: '#38bdf8' }}>
                <div className="shots-section-label" style={{ marginBottom: 0 }}>
                  <span style={{ color: '#38bdf8' }}>Screen Smart Zoom</span>
                  <button
                    type="button"
                    style={{ fontSize: 10.5, color: 'var(--danger)' }}
                    onClick={() => onDeleteScreenZoom?.(selectedScreenZoom.id)}
                  >
                    Delete
                  </button>
                </div>
                <PillSlider
                  label="Magnify"
                  value={selectedScreenZoom.zoom ?? 2.0}
                  min={1.15}
                  max={3.2}
                  step={0.05}
                  unit="×"
                  onChange={(v) => onUpdateScreenZoom?.(selectedScreenZoom.id, { zoom: v })}
                />
                <div className="insp-grid-2">
                  <PillSlider
                    label="Focus X"
                    value={Math.round((selectedScreenZoom.focusX ?? 0.5) * 100)}
                    min={10}
                    max={90}
                    unit="%"
                    onChange={(v) => onUpdateScreenZoom?.(selectedScreenZoom.id, { focusX: v / 100 })}
                  />
                  <PillSlider
                    label="Focus Y"
                    value={Math.round((selectedScreenZoom.focusY ?? 0.5) * 100)}
                    min={10}
                    max={90}
                    unit="%"
                    onChange={(v) => onUpdateScreenZoom?.(selectedScreenZoom.id, { focusY: v / 100 })}
                  />
                </div>
              </div>
            )}

            {/* Multi-Device Combos Presets Button */}
            <button
              type="button"
              className={`shots-pill-btn ${openEffectPop === 'presets' ? 'active' : ''}`}
              style={{ width: '100%' }}
              onClick={() => togglePop('presets')}
            >
              <Icon name="grid" size={14} />
              <span>Multi-Device Presets</span>
            </button>

            {openEffectPop === 'presets' && (
              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 2 }}>
                  <span>Pair With Your Device</span>
                  <button type="button" className="icon-btn-xs" onClick={() => setOpenEffectPop(null)}>
                    <Icon name="close" size={12} />
                  </button>
                </div>
                {MULTI_DEVICE_PRESETS.map((combo) => (
                  <button
                    key={combo.id}
                    type="button"
                    className="dash-filter-btn"
                    onClick={() => {
                      onApplyMultiDeviceCombo(combo.id);
                      setOpenEffectPop(null);
                    }}
                  >
                    <span>{combo.name}</span>
                    <span style={{ fontSize: 10.5, color: 'var(--primary-36)' }}>{combo.count}</span>
                  </button>
                ))}
                <button
                  type="button"
                  className="shots-pill-btn cta-white"
                  style={{ width: '100%', marginTop: 4 }}
                  onClick={() => {
                    setOpenEffectPop(null);
                    onOpenDevicePicker('add');
                  }}
                >
                  <Icon name="plus" size={13} />
                  <span>Add Custom Device</span>
                </button>
              </div>
            )}

            {/* Multi-Device Selector Strip when >1 device in scene */}
            {slide.devices.length > 1 && (
              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 2 }}>
                  <span>Scene Devices ({slide.devices.length})</span>
                  <button
                    type="button"
                    style={{ fontSize: 11, color: 'var(--mockup-accent)', fontWeight: 600 }}
                    onClick={() => onOpenDevicePicker('add')}
                  >
                    + Add
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                  {slide.devices.map((d) => {
                    const sp = DEVICE_MAP[d.deviceId] || db.devices[0];
                    return (
                      <button
                        key={d.uid}
                        type="button"
                        className={`dash-filter-btn ${d.uid === selectedDevice?.uid ? 'active' : ''}`}
                        onClick={() => onSelectDevice(d.uid)}
                      >
                        <span>{sp.name}</span>
                        <span style={{ fontSize: 10, color: 'var(--primary-36)' }}>{sp.type}</span>
                      </button>
                    );
                  })}
                </div>
                <div className="insp-grid-2" style={{ marginTop: 2 }}>
                  <button type="button" className="shots-pill-btn" style={{ height: 26, fontSize: 11 }} onClick={() => onApplyDeviceLayout('centerH')}>
                    Center Horiz
                  </button>
                  <button type="button" className="shots-pill-btn" style={{ height: 26, fontSize: 11 }} onClick={() => onApplyDeviceLayout('circle')}>
                    Circle Arc
                  </button>
                </div>
              </div>
            )}

            {/* Active Device Selector Card */}
            {selectedDevice && selectedSpec && (
              <>
                <div>
                  <div className="shots-section-label">
                    <span>Device</span>
                    <button
                      type="button"
                      style={{ fontSize: 11, color: 'var(--primary-60)' }}
                      onClick={() => onOpenDevicePicker('add')}
                    >
                      + Add device
                    </button>
                  </div>
                  {/* 1-Click Quick Device Switcher (Crisp Single-Line 6-Chip Grid!) */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 4, marginBottom: 6 }}>
                    {[
                      { id: 'screenshot', label: 'Shot' },
                      { id: 'browser', label: 'Browser' },
                      { id: 'iphone-18-pro', label: 'Phone' },
                      { id: 'macbook-pro-14', label: 'Laptop' },
                      { id: 'ipad-pro-m1', label: 'Tablet' },
                    ].map((qd) => (
                      <button
                        key={qd.id}
                        type="button"
                        className={`shots-pill-btn ${selectedDevice.deviceId === qd.id ? 'active' : ''}`}
                        style={{ height: 26, fontSize: 10.5, padding: '0 4px' }}
                        onClick={() => onQuickSwitchDevice?.(qd.id)}
                      >
                        <span>{qd.label}</span>
                      </button>
                    ))}
                    <button
                      type="button"
                      className="shots-pill-btn"
                      style={{ height: 26, fontSize: 10.5, padding: '0 4px' }}
                      title="Browse all 35+ devices"
                      onClick={() => onOpenDevicePicker('replace')}
                    >
                      <span>All 35+</span>
                    </button>
                  </div>
                  {/* Quick Stage Position Alignment */}
                  <div className="shots-segmented" style={{ marginBottom: 6 }}>
                    {[
                      { label: 'Left', x: -1.4, y: 0 },
                      { label: 'Center', x: 0, y: 0 },
                      { label: 'Right', x: 1.4, y: 0 },
                    ].map((pos) => (
                      <button
                        key={pos.label}
                        type="button"
                        className={`shots-seg-btn ${Math.abs((devPose.x || 0) - pos.x) < 0.25 ? 'active' : ''}`}
                        style={{ fontSize: 10.5, height: 25 }}
                        onClick={() => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, x: pos.x, y: pos.y }))}
                      >
                        {pos.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className="shots-well"
                    style={{
                      width: '100%',
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      textAlign: 'left',
                    }}
                    onClick={() => onOpenDevicePicker('replace')}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                      <div
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 9,
                          background: 'var(--panel-active)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        <DeviceSilhouette spec={selectedSpec} size={24} />
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 12.5, color: 'var(--primary)' }}>{selectedSpec.name}</div>
                        <div style={{ fontSize: 10.5, color: 'var(--primary-60)' }}>
                          {selectedSpec.screenW.toLocaleString()} × {selectedSpec.screenH.toLocaleString()}
                        </div>
                      </div>
                    </div>
                    <Icon name="chevronDown" size={14} />
                  </button>
                </div>

                {/* Media Upload & Starter Screens */}
                <div>
                  <div className="shots-section-label">
                    <span>Media</span>
                    <button
                      type="button"
                      style={{ fontSize: 10.5, color: 'var(--primary-60)' }}
                      onClick={() => copySizeSpec('text')}
                    >
                      Copy size
                    </button>
                  </div>
                  <div className="shots-well">
                    <button
                      type="button"
                      className="shots-pill-btn cta-white"
                      style={{ width: '100%' }}
                      onClick={() => screenInputRef.current?.click()}
                    >
                      <Icon name="upload" size={14} />
                      <span>Upload Image or Video</span>
                    </button>

                    <StudioSelect
                      ariaLabel="Screen Media Preset"
                      value={selectedDevice.customScreenUrl ? '__custom' : selectedDevice.screenPreset || 'placeholder'}
                      onChange={(val) => {
                        if (val !== '__custom') {
                          onUpdateDevice(selectedDevice.uid, {
                            screenPreset: val,
                            customScreenUrl: null,
                            customScreenType: null,
                          });
                        }
                      }}
                      options={[
                        ...(selectedDevice.customScreenUrl ? [{ value: '__custom', label: 'Custom Uploaded Media' }] : []),
                        ...SAMPLE_SCREENS.map((sc) => ({ value: sc.id, label: `${sc.name} · ${sc.category}` })),
                      ]}
                    />

                    {!selectedDevice.customScreenUrl && selectedDevice.screenPreset !== 'placeholder' && (
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '6px 9px' }}
                        placeholder="Screen brand label…"
                        value={selectedDevice.screenBrandText ?? 'DemoPage'}
                        onChange={(e) => onUpdateDevice(selectedDevice.uid, { screenBrandText: e.target.value })}
                      />
                    )}

                    <div className="insp-row">
                      <span className="insp-label">Landscape</span>
                      <ToggleSwitch
                        checked={Boolean(selectedDevice.landscape)}
                        onChange={(v) => onUpdateDevice(selectedDevice.uid, { landscape: v })}
                      />
                    </div>

                    {selectedDevice.customScreenType === 'video' && (
                      <>
                        <PillSlider
                          label="Video Speed"
                          value={selectedDevice.mediaSpeed ?? 1.0}
                          min={0.25}
                          max={2.5}
                          step={0.05}
                          unit="×"
                          onChange={(v) => onUpdateDevice(selectedDevice.uid, { mediaSpeed: v })}
                        />
                        <div className="insp-grid-2">
                          <NumberField
                            label="Trim In (s)"
                            value={selectedDevice.mediaTrimStart ?? 0}
                            step={0.1}
                            min={0}
                            max={300}
                            onChange={(v) => onUpdateDevice(selectedDevice.uid, { mediaTrimStart: v })}
                          />
                          <div className="insp-row" style={{ alignSelf: 'center', paddingTop: 12 }}>
                            <span className="insp-label">Freeze</span>
                            <ToggleSwitch
                              checked={Boolean(selectedDevice.mediaFreezeFrame)}
                              onChange={(v) => onUpdateDevice(selectedDevice.uid, { mediaFreezeFrame: v })}
                            />
                          </div>
                        </div>
                      </>
                    )}

                    <button
                      type="button"
                      className="shots-pill-btn"
                      style={{ width: '100%', height: 28, fontSize: 11 }}
                      onClick={() => glbInputRef.current?.click()}
                    >
                      <Icon name="cube" size={12} />
                      <span>Import Custom .GLB 3D Prop</span>
                    </button>

                    {assets.filter((a) => a.kind !== 'export').length > 0 && (
                      <div className="shots-swatch-row">
                        {assets
                          .filter((a) => a.kind !== 'export')
                          .slice(0, 4)
                          .map((a) => (
                            <button
                              key={a.id}
                              type="button"
                              className={`shots-swatch-btn ${selectedDevice.customScreenUrl === a.url ? 'active' : ''}`}
                              onClick={() =>
                                onUpdateDevice(selectedDevice.uid, {
                                  customScreenUrl: a.url,
                                  customScreenType: a.kind === 'video' ? 'video' : 'image',
                                })
                              }
                            >
                              {a.kind === 'video' ? (
                                <video src={getResolvedVaultUrlSync(a.url)} muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                              ) : (
                                <img src={getResolvedVaultUrlSync(a.url)} alt={a.name} />
                              )}
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* ADAPTIVE STYLE SECTION: Screenshot (10 styles) | Browser (6 styles + URL) | 3D Hardware (Finishes + Lid) */}
                {selectedSpec.isScreenshot ? (
                  <>
                    <div>
                      <div className="shots-section-label">Style</div>
                      <div className="shots-style-grid">
                        {SCREENSHOT_STYLES.map((st) => (
                          <button
                            key={st.id}
                            type="button"
                            className={`shots-style-tile ${(selectedDevice.screenshotStyle || 'default') === st.id ? 'active' : ''}`}
                            onClick={() => onUpdateDevice(selectedDevice.uid, { screenshotStyle: st.id })}
                          >
                            <div
                              className="shots-style-thumb"
                              style={{
                                background: st.metallic
                                  ? 'linear-gradient(135deg, #e2e8f0, #64748b, #f8fafc)'
                                  : st.liquid
                                    ? 'linear-gradient(135deg, #ff6432, #ff0065, #7b2eff)'
                                    : st.id.includes('light') || st.id === 'border'
                                      ? '#e5e7eb'
                                      : '#141418',
                              }}
                            >
                              <div
                                style={{
                                  width: '68%',
                                  height: '66%',
                                  borderRadius: 6,
                                  background: '#0f0f12',
                                  border: st.border !== 'none' ? `2px solid ${st.border}` : '1px solid rgba(255,255,255,0.18)',
                                }}
                              />
                            </div>
                            <span style={{ maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              {st.label}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="shots-section-label">Border</div>
                      <div className="shots-segmented" style={{ marginBottom: 6 }}>
                        {[
                          { label: 'Sharp', r: 2 },
                          { label: 'Curved', r: 20 },
                          { label: 'Round', r: 40 },
                        ].map((b) => (
                          <button
                            key={b.label}
                            type="button"
                            className={`shots-seg-btn ${Math.abs((selectedDevice.borderRadius ?? 20) - b.r) <= 5 ? 'active' : ''}`}
                            onClick={() => onUpdateDevice(selectedDevice.uid, { borderRadius: b.r })}
                          >
                            {b.label}
                          </button>
                        ))}
                      </div>
                      <PillSlider
                        label="Radius"
                        value={selectedDevice.borderRadius ?? 20}
                        min={0}
                        max={48}
                        onChange={(v) => onUpdateDevice(selectedDevice.uid, { borderRadius: v })}
                      />
                    </div>
                  </>
                ) : selectedSpec.isBrowser ? (
                  <>
                    <div>
                      <div className="shots-section-label">Browser Chrome</div>
                      <div className="shots-style-grid">
                        {BROWSER_STYLES.map((bs) => (
                          <button
                            key={bs.id}
                            type="button"
                            className={`shots-style-tile ${(selectedDevice.browserStyle || 'safari-light') === bs.id ? 'active' : ''}`}
                            onClick={() => onUpdateDevice(selectedDevice.uid, { browserStyle: bs.id })}
                          >
                            <div
                              className="shots-style-thumb"
                              style={{ background: bs.dark ? '#1c1c21' : '#f4f4f6', flexDirection: 'column', justifyContent: 'flex-start', padding: 5 }}
                            >
                              <div style={{ display: 'flex', gap: 3, width: '100%', marginBottom: 4 }}>
                                <span style={{ width: 4, height: 4, borderRadius: 99, background: '#ff5f57' }} />
                                <span style={{ width: 4, height: 4, borderRadius: 99, background: '#febc2e' }} />
                                <span style={{ width: 4, height: 4, borderRadius: 99, background: '#28c840' }} />
                              </div>
                              <div style={{ width: '100%', flex: 1, borderRadius: 4, background: bs.dark ? '#0a0a0c' : '#ffffff' }} />
                            </div>
                            <span>{bs.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Address Bar</div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px' }}
                        placeholder="https://lvnrotate.studio"
                        value={selectedDevice.browserUrl ?? 'lvnrotate.studio'}
                        onChange={(e) => onUpdateDevice(selectedDevice.uid, { browserUrl: e.target.value })}
                      />
                      <PillSlider
                        label="UI Scale"
                        value={Math.round((selectedDevice.windowScale ?? 1) * 100)}
                        min={70}
                        max={140}
                        unit="%"
                        onChange={(v) => onUpdateDevice(selectedDevice.uid, { windowScale: v / 100 })}
                      />
                    </div>
                  </>
                ) : (
                  <div className="shots-well">
                    <div className="shots-section-label" style={{ marginBottom: 0 }}>Finish &amp; Reflections</div>
                    <ColorField
                      value={selectedDevice.caseColor}
                      onChange={(v) => onUpdateDevice(selectedDevice.uid, { caseColor: v })}
                    />
                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                      {CASE_SWATCHES.map((sw) => (
                        <button
                          key={sw.hex}
                          type="button"
                          title={sw.label}
                          onClick={() => onUpdateDevice(selectedDevice.uid, { caseColor: sw.hex })}
                          style={{
                            width: 22,
                            height: 22,
                            borderRadius: 99,
                            background: sw.hex,
                            border:
                              selectedDevice.caseColor?.toLowerCase() === sw.hex
                                ? '2px solid var(--primary)'
                                : '1px solid var(--glass-rim-hard)',
                          }}
                        />
                      ))}
                    </div>

                    {selectedSpec.type === 'Laptop' && (
                      <PillSlider
                        label="Laptop Lid Angle"
                        value={Math.round(devPose.lidAngle ?? 108)}
                        min={5}
                        max={128}
                        unit="°"
                        onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, lidAngle: v }))}
                      />
                    )}

                    <PillSlider
                      label="Screen Glare"
                      value={Math.round((selectedDevice.reflectionIntensity ?? 0) * 100)}
                      min={0}
                      max={50}
                      unit="%"
                      onChange={(v) => onUpdateDevice(selectedDevice.uid, { reflectionIntensity: v / 100 })}
                    />
                  </div>
                )}

                {/* Unified Shadow Controls (Default: None / Flat — opt-in only!) */}
                <div className="shots-well">
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>
                    <span>Shadow (Opt-In)</span>
                    <button
                      type="button"
                      style={{ fontSize: 10.5, color: 'var(--primary-60)' }}
                      onClick={() => setShowShadowPos((v) => !v)}
                    >
                      {showShadowPos ? 'Hide offset' : 'Offset & scale'}
                    </button>
                  </div>
                  <StudioSelect
                    ariaLabel="Device Shadow Preset"
                    value={selectedDevice.shadowPreset || 'none'}
                    onChange={(nextPreset) => {
                      onUpdateDevice(selectedDevice.uid, {
                        shadowPreset: nextPreset,
                        shadowIntensity: nextPreset === 'none' ? 0 : Math.max(0.65, selectedDevice.shadowIntensity || 0.8),
                        shadowWeight: nextPreset === 'none' ? 0 : Math.max(0.45, selectedDevice.shadowWeight || 0.55),
                      });
                    }}
                    options={[
                      { value: 'none', label: 'None (Flat Default)' },
                      { value: 'spread', label: 'Spread' },
                      { value: 'hug', label: 'Hug' },
                      { value: 'long-smooth', label: 'Long & Smooth' },
                      { value: 'standing', label: 'Standing Floor' },
                      { value: 'diagonal-fade', label: 'Diagonal Fade' },
                      { value: 'flat', label: 'Flat Studio' },
                    ]}
                  />
                  <PillSlider
                    label="Opacity"
                    value={Math.round((selectedDevice.shadowWeight ?? 0) * 100)}
                    min={0}
                    max={140}
                    unit="%"
                    onChange={(v) =>
                      onUpdateDevice(selectedDevice.uid, {
                        shadowWeight: v / 100,
                        shadowIntensity: v > 0 ? Math.max(0.5, selectedDevice.shadowIntensity || 1) : 0,
                        shadowPreset: v > 0 && (!selectedDevice.shadowPreset || selectedDevice.shadowPreset === 'none') ? 'flat' : selectedDevice.shadowPreset,
                      })
                    }
                  />
                  {showShadowPos && (
                    <>
                      <div className="insp-grid-3">
                        <NumberField
                          label="Pos x"
                          step={0.1}
                          value={selectedDevice.shadowPos?.x ?? 0}
                          onChange={(v) =>
                            onUpdateDevice(selectedDevice.uid, { shadowPos: { ...(selectedDevice.shadowPos || {}), x: v } })
                          }
                        />
                        <NumberField
                          label="y"
                          step={0.1}
                          value={selectedDevice.shadowPos?.y ?? 0}
                          onChange={(v) =>
                            onUpdateDevice(selectedDevice.uid, { shadowPos: { ...(selectedDevice.shadowPos || {}), y: v } })
                          }
                        />
                        <NumberField
                          label="z"
                          step={0.1}
                          value={selectedDevice.shadowPos?.z ?? 0}
                          onChange={(v) =>
                            onUpdateDevice(selectedDevice.uid, { shadowPos: { ...(selectedDevice.shadowPos || {}), z: v } })
                          }
                        />
                      </div>
                      <div className="insp-grid-2">
                        <NumberField
                          label="Width scale"
                          step={0.05}
                          min={0.3}
                          max={2.4}
                          value={selectedDevice.shadowPos?.wScale ?? 1}
                          onChange={(v) =>
                            onUpdateDevice(selectedDevice.uid, { shadowPos: { ...(selectedDevice.shadowPos || {}), wScale: v } })
                          }
                        />
                        <NumberField
                          label="Height scale"
                          step={0.05}
                          min={0.3}
                          max={2.4}
                          value={selectedDevice.shadowPos?.hScale ?? 1}
                          onChange={(v) =>
                            onUpdateDevice(selectedDevice.uid, { shadowPos: { ...(selectedDevice.shadowPos || {}), hScale: v } })
                          }
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Collapsible Exact 3D Transform (Position / Rotation / Scale) */}
                <div>
                  <button
                    type="button"
                    className="shots-pill-btn"
                    style={{ width: '100%', justifyContent: 'space-between' }}
                    onClick={() => setShowTransform((v) => !v)}
                  >
                    <span>3D Transform (X / Y / Z)</span>
                    <Icon name={showTransform ? 'chevronUp' : 'chevronDown'} size={13} />
                  </button>
                  {showTransform && (
                    <div className="shots-well" style={{ marginTop: 6 }}>
                      <div className="insp-label">Position</div>
                      <div className="insp-grid-3">
                        <NumberField label="x" value={devPose.x} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, x: v }))} />
                        <NumberField label="y" value={devPose.y} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, y: v }))} />
                        <NumberField label="z" value={devPose.z} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, z: v }))} />
                      </div>
                      <div className="insp-label">Rotation°</div>
                      <div className="insp-grid-3">
                        <NumberField label="rx" step={2} value={devPose.rx} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, rx: v }))} />
                        <NumberField label="ry" step={2} value={devPose.ry} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, ry: v }))} />
                        <NumberField label="rz" step={2} value={devPose.rz} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, rz: v }))} />
                      </div>
                      <div className="insp-label">Scale</div>
                      <div className="insp-grid-3">
                        <NumberField label="sx" step={0.05} min={0.2} max={3} value={devPose.sx} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, sx: v }))} />
                        <NumberField label="sy" step={0.05} min={0.2} max={3} value={devPose.sy} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, sy: v }))} />
                        <NumberField label="sz" step={0.05} min={0.2} max={3} value={devPose.sz} onChange={(v) => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, sz: v }))} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Device Footer Actions */}
                <div className="insp-grid-2">
                  <button
                    type="button"
                    className="shots-pill-btn"
                    title="Align device cleanly to floor plane (ported from DemoStage)"
                    onClick={() => onUpdateDevicePoseLive(selectedDevice.uid, (p) => ({ ...p, x: 0, y: 0, rx: 0, ry: 0, rz: 0 }))}
                  >
                    <Icon name="check" size={12} />
                    <span>Align Floor</span>
                  </button>
                  <button type="button" className="shots-pill-btn" onClick={() => onDuplicateDevice(selectedDevice.uid)}>
                    <Icon name="copy" size={12} />
                    <span>Duplicate</span>
                  </button>
                  {slide.devices.length > 1 ? (
                    <button
                      type="button"
                      className="shots-pill-btn"
                      style={{ color: 'var(--danger)' }}
                      onClick={() => onDeleteDevice(selectedDevice.uid)}
                    >
                      <Icon name="trash" size={12} />
                      <span>Delete</span>
                    </button>
                  ) : (
                    <button type="button" className="shots-pill-btn" onClick={() => onOpenDevicePicker('replace')}>
                      <span>Replace</span>
                    </button>
                  )}
                </div>
              </>
            )}
            {/* Device-free slide: the Device section must still appear, with
                an empty state + a way to add the first device (W3 dogfood:
                on a slide with no device the whole section vanished, so the
                only way back in was buried in Multi-Device Presets). */}
            {!selectedDevice && (
              <div>
                <div className="shots-section-label">
                  <span>Device</span>
                </div>
                <div className="shots-well">
                  <div style={{ fontSize: 11.5, lineHeight: 1.5, color: 'var(--primary-60)' }}>
                    No device on this slide yet — add one to show your product in a phone, laptop or browser frame.
                  </div>
                  <button
                    type="button"
                    className="shots-pill-btn cta-white"
                    style={{ width: '100%' }}
                    onClick={() => onOpenDevicePicker('add')}
                  >
                    <Icon name="plus" size={13} />
                    <span>Add device</span>
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ================= TAB 3: LAYERS (Motion Recipes, Kinetic Type, Bento, Charts, Cards, Demo FX) ================= */}
        {activeTab === 'text' && (
          <>
            {/* Anti-Creative-Block 1-Click Motion Recipes Bar (Crisp Single-Line!) */}
            <div style={{ display: 'flex', gap: 5 }}>
              <button
                type="button"
                className="shots-pill-btn accent-grad"
                style={{ flex: 1, height: 32, fontSize: 11.5, fontWeight: 700 }}
                onClick={onOpenRecipesModal}
              >
                <Icon name="sparkles" size={12} />
                <span>Recipes (50)</span>
              </button>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ height: 32, fontSize: 11, padding: '0 10px', flexShrink: 0 }}
                title="Shuffle an award-winning motion recipe instantly!"
                onClick={onInspireMe}
              >
                <span>Shuffle</span>
              </button>
            </div>

            <div className="insp-grid-2">
              <button type="button" className="shots-pill-btn cta-white" style={{ height: 30, fontSize: 11 }} onClick={onAddTextOverlay}>
                <Icon name="text" size={12} />
                <span>+ Text</span>
              </button>
              <button type="button" className="shots-pill-btn" style={{ height: 30, fontSize: 11 }} onClick={onOpenShapesSvgModal}>
                <Icon name="wand" size={12} />
                <span>+ Shapes</span>
              </button>
              <button type="button" className="shots-pill-btn" style={{ height: 30, fontSize: 11 }} onClick={() => onAddDemoLayer?.('bento')}>
                <Icon name="card" size={12} />
                <span>+ Bento</span>
              </button>
              <button
                type="button"
                className={`shots-pill-btn ${openEffectPop === 'morefx' ? 'active' : ''}`}
                style={{ height: 30, fontSize: 11 }}
                onClick={() => togglePop('morefx')}
              >
                <Icon name="sparkles" size={12} />
                <span>+ More FX</span>
              </button>
            </div>

            {openEffectPop === 'morefx' && (
              <div className="shots-well" style={{ gap: 6 }}>
                <div className="shots-section-label" style={{ marginBottom: 0 }}>
                  <span>Add Pro Motion &amp; Demo Layer</span>
                  <button type="button" className="icon-btn-xs" onClick={() => setOpenEffectPop(null)}>
                    <Icon name="close" size={12} />
                  </button>
                </div>
                <div className="insp-grid-2">
                  {[
                    { type: 'chart', label: 'Data Chart', icon: 'sparkles' },
                    { type: 'callout', label: 'Metric Card', icon: 'card', cb: onAddCalloutOverlay },
                    { type: 'cursor', label: 'Click Cursor', icon: 'cursor', cb: onAddCursorOverlay },
                    { type: 'captions', label: 'Captions', icon: 'captions' },
                    { type: 'loupe', label: 'Loupe Zoom', icon: 'loupe' },
                    { type: 'highlight', label: 'Spotlight', icon: 'spotlight' },
                    { type: 'redact', label: 'Privacy Blur', icon: 'blur' },
                    { type: 'keystroke', label: 'Keystroke', icon: 'keyboard' },
                    { type: 'arrow', label: 'Arrow', icon: 'arrowCurve' },
                    { type: 'chapter', label: 'Progress HUD', icon: 'flag' },
                    { type: 'webcam', label: 'Webcam PiP', icon: 'webcam' },
                  ].map((item) => (
                    <button
                      key={item.type}
                      type="button"
                      className="shots-pill-btn"
                      style={{ height: 28, fontSize: 11, justifyContent: 'flex-start', padding: '0 8px' }}
                      onClick={() => {
                        if (item.cb) item.cb();
                        else onAddDemoLayer?.(item.type);
                        setOpenEffectPop(null);
                      }}
                    >
                      <Icon name={item.icon} size={12} />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="shots-pill-btn"
                  style={{ width: '100%', height: 28, fontSize: 11 }}
                  onClick={() => {
                    setOpenEffectPop(null);
                    onTriggerAddImageOverlay();
                  }}
                >
                  <Icon name="image" size={12} />
                  <span>Upload Brand Logo / Image</span>
                </button>
              </div>
            )}

            {/* Active Layers Stack (Front of 3D → 3D Device Plane → Behind 3D) with Z-Order & Right-Click */}
            {(slide.overlays || []).length > 0 && (() => {
              const allOvs = slide.overlays || [];
              const frontOvs = allOvs.filter((o) => !o.behind).slice().reverse();
              const behindOvs = allOvs.filter((o) => o.behind).slice().reverse();
              const iconMap = {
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
                bento: 'card',
                chart: 'sparkles',
                shape: 'sparkles',
                svg: 'wand',
                drawn: 'wand',
                'mdtbmw-rig': 'sparkles',
              };
              const getLayerTitle = (ov) =>
                ov.type === 'mdtbmw-rig'
                  ? ov.name || `Rig · ${ov.rigId}`
                  : ov.type === 'callout'
                    ? `${ov.value || '+148%'} · ${ov.title || 'Card'}`
                    : ov.type === 'keystroke'
                      ? ov.keys || '⌘ + K'
                      : ov.type === 'captions'
                        ? 'Captions'
                        : ov.type === 'shape'
                          ? ov.name || `Shape`
                          : ov.type === 'svg'
                            ? ov.name || 'Vector'
                            : ov.type === 'drawn'
                              ? ov.label || 'Drawn'
                              : ov.type === 'text'
                                ? String(ov.text || 'Text').replace(/\n/g, ' ')
                                : ov.name || ov.label || ov.type;

              const renderRow = (ov) => {
                const isSel = selectedOverlay?.id === ov.id;
                const layerIcon = iconMap[ov.type] || 'text';
                return (
                  <div
                    key={ov.id}
                    role="button"
                    tabIndex={0}
                    draggable
                    onDragStart={(e) => {
                      e.dataTransfer.setData('text/plain', ov.id);
                      e.dataTransfer.effectAllowed = 'move';
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      e.dataTransfer.dropEffect = 'move';
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const draggedId = e.dataTransfer.getData('text/plain');
                      if (draggedId && draggedId !== ov.id) {
                        onReorderOverlay?.(draggedId, { targetId: ov.id, behind: Boolean(ov.behind) });
                      }
                    }}
                    className={`layer-row ${isSel ? 'active' : ''}`}
                    style={{ opacity: ov.hidden ? 0.45 : 1, cursor: 'grab' }}
                    onClick={() => onSelectOverlay(ov.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectOverlay(ov.id);
                      }
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onSelectOverlay(ov.id);
                      onLayerContextMenu?.(e, ov);
                    }}
                  >
                    <span style={{ opacity: 0.45, fontSize: 10, letterSpacing: -1, flexShrink: 0, cursor: 'grab' }} title="Drag to reorder layer">⋮⋮</span>
                    <Icon name={layerIcon} size={12} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0, flex: 1 }}>
                      {getLayerTitle(ov)}
                    </span>
                    <div className="layer-row-actions" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        className="layer-mini-btn"
                        title="Bring Forward (])"
                        aria-label="Bring Forward"
                        onClick={() => onReorderOverlay?.(ov.id, 'forward')}
                      >
                        <Icon name="chevronUp" size={11} />
                      </button>
                      <button
                        type="button"
                        className="layer-mini-btn"
                        title="Send Backward ([)"
                        aria-label="Send Backward"
                        onClick={() => onReorderOverlay?.(ov.id, 'backward')}
                      >
                        <Icon name="chevronDown" size={11} />
                      </button>
                      <button
                        type="button"
                        className="layer-mini-btn"
                        title={ov.behind ? 'Move In Front of 3D' : 'Move Behind 3D'}
                        aria-label={ov.behind ? 'Move In Front of 3D' : 'Move Behind 3D'}
                        onClick={() => onUpdateOverlay(ov.id, { behind: !ov.behind })}
                        style={{ width: 'auto', padding: '0 4px', fontSize: 9, fontWeight: 700 }}
                      >
                        {ov.behind ? 'Back' : 'Front'}
                      </button>
                      <button
                        type="button"
                        className="layer-mini-btn"
                        title={ov.hidden ? 'Show Layer' : 'Hide Layer'}
                        aria-label={ov.hidden ? 'Show Layer' : 'Hide Layer'}
                        onClick={() => onUpdateOverlay(ov.id, { hidden: !ov.hidden })}
                      >
                        <Icon name={ov.hidden ? 'eyeOff' : 'eye'} size={11} />
                      </button>
                    </div>
                  </div>
                );
              };

              return (
                <div className="shots-well" style={{ gap: 4 }}>
                  <div className="shots-section-label" style={{ marginBottom: 2 }}>
                    <span>Layers ({allOvs.length})</span>
                    <span style={{ fontSize: 9.5, fontWeight: 500 }}>Right-click to order</span>
                  </div>
                  {frontOvs.map(renderRow)}
                  <div className="layer-plane-divider">3D Device</div>
                  {behindOvs.length > 0 ? (
                    behindOvs.map(renderRow)
                  ) : (
                    <div style={{ fontSize: 10, color: 'var(--primary-36)', textAlign: 'center', padding: '2px 0' }}>
                      No layers behind 3D
                    </div>
                  )}
                </div>
              );
            })()}

            {selectedOverlay ? (
              leftSubMode === 'animate' && isTimeline ? (
                /* Layer Motion Controls: Enter + Emphasis + Animate By + Timing */
                <div className="shots-well" data-selected-inspector>
                  <div className="shots-section-label">Enter Animation</div>
                  {/* Plan 2: for kinetic text the entrance preset is a
                      no-op — the kinetic engine owns the motion and the
                      preset branch never runs — so the picker is disabled
                      rather than letting the user pick a dead option. The
                      kinetic entrance lives in Kinetic Motion (Style tab).
                      Setting Kinetic Motion to None re-enables this picker
                      (and picking an entrance then decomposes it into
                      editable keyframes). */}
                  {selectedOverlay.kineticPreset && selectedOverlay.kineticPreset !== 'none' ? (
                    <div style={{ fontSize: 10.5, color: 'var(--primary-60)', lineHeight: 1.45 }}>
                      Kinetic text drives its own entrance — change it in Kinetic Motion (Style tab), or set Kinetic
                      Motion to Classic Flat to use an enter animation instead.
                    </div>
                  ) : (
                    <StudioSelect
                      ariaLabel="Enter Animation"
                      value={selectedOverlay.animation || 'fadeUp'}
                      onChange={(val) => onUpdateOverlay(selectedOverlay.id, { animation: val })}
                      options={TEXT_ENTER_ANIMATIONS.map((an) => ({ value: an.id, label: an.label }))}
                    />
                  )}
                  {/* Plan 2 editability rule: picking an entrance converts
                      it to keyframe clips on the timeline — the preset
                      itself holds no hidden values any more. */}
                  {(selectedOverlay.animations || []).length > 0 && (
                    <div style={{ fontSize: 10.5, color: 'var(--primary-60)', lineHeight: 1.45, marginTop: 2 }}>
                      {(selectedOverlay.animations || []).length} keyframe clip{(selectedOverlay.animations || []).length > 1 ? 's' : ''} on
                      this layer — click one on the timeline to change its from/to, easing and timing.
                    </div>
                  )}

                  <div className="shots-section-label" style={{ marginTop: 4 }}>Emphasis Loop</div>
                  <div className="shots-style-grid">
                    {TEXT_EMPHASIS_ANIMATIONS.map((em) => (
                      <button
                        key={em.id}
                        type="button"
                        className={`shots-pill-btn ${(selectedOverlay.emphasis || 'none') === em.id ? 'active' : ''}`}
                        style={{ height: 27, fontSize: 10.5, padding: '0 4px' }}
                        onClick={() => onUpdateOverlay(selectedOverlay.id, { emphasis: em.id })}
                      >
                        {em.label}
                      </button>
                    ))}
                  </div>

                  {selectedOverlay.type === 'text' && (
                    <>
                      <div className="shots-section-label" style={{ marginTop: 4 }}>Animate By</div>
                      <div className="shots-segmented">
                        {[
                          { id: 'character', label: 'Letter' },
                          { id: 'word', label: 'Word' },
                          { id: 'line', label: 'Line' },
                        ].map((ab) => (
                          <button
                            key={ab.id}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.animateBy || 'line') === ab.id ? 'active' : ''}`}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { animateBy: ab.id })}
                          >
                            {ab.label}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <PillSlider
                    label="Speed"
                    value={selectedOverlay.speed ?? 0.55}
                    min={0.15}
                    max={2.5}
                    step={0.05}
                    unit="s"
                    onChange={(v) => onUpdateOverlay(selectedOverlay.id, { speed: v })}
                  />
                  <div className="insp-grid-2">
                    <NumberField
                      label="Start (s)"
                      value={selectedOverlay.startTime}
                      step={0.1}
                      min={0}
                      max={slide.duration}
                      onChange={(v) => onUpdateOverlay(selectedOverlay.id, { startTime: v })}
                    />
                    <NumberField
                      label="Duration (s)"
                      value={selectedOverlay.duration}
                      step={0.1}
                      min={0.2}
                      max={slide.duration}
                      onChange={(v) => onUpdateOverlay(selectedOverlay.id, { duration: v })}
                    />
                  </div>
                  <div className="insp-row">
                    <span className="insp-label">Animate Out</span>
                    <ToggleSwitch
                      checked={Boolean(selectedOverlay.animateOut)}
                      onChange={(v) => onUpdateOverlay(selectedOverlay.id, { animateOut: v })}
                    />
                  </div>
                  {selectedOverlay.type === 'text' && (
                    <div className="insp-row">
                      <span className="insp-label">Clip Reveal</span>
                      <ToggleSwitch
                        checked={Boolean(selectedOverlay.clip)}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { clip: v })}
                      />
                    </div>
                  )}
                </div>
              ) : (
                /* Layer Style Editors: Text | Kinetic Metric Card | Animated Cursor | Logo */
                /* data-selected-inspector: the auto-scroll target (W3) — a
                   flex column with the same 10px gap as the scroll area,
                   so wrapping the wells changes no spacing. */
                <div data-selected-inspector style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {selectedOverlay.type === 'text' ? (
                    <div className="shots-well">
                      <textarea
                        ref={textAreaRef}
                        className="insp-textarea"
                        value={selectedOverlay.text}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { text: e.target.value })}
                      />
                      {/* Kinetic Motion Engine Picker */}
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>
                        <span>Kinetic Motion</span>
                      </div>
                      <StudioSelect
                        ariaLabel="Kinetic Typography Preset"
                        value={selectedOverlay.kineticPreset || 'none'}
                        onChange={(nextPreset) => {
                          const meta = KINETIC_TEXT_PRESETS.find((p) => p.id === nextPreset);
                          onUpdateOverlay(selectedOverlay.id, {
                            kineticPreset: nextPreset,
                            kineticGranularity: meta?.granularity || selectedOverlay.kineticGranularity || 'char',
                          });
                        }}
                        options={KINETIC_TEXT_PRESETS.map((kp) => ({ value: kp.id, label: `${kp.label} · ${kp.category}` }))}
                      />

                      {selectedOverlay.kineticPreset && selectedOverlay.kineticPreset !== 'none' && (
                        <>
                          <div className="shots-segmented">
                            {KINETIC_GRANULARITIES.map((gr) => (
                              <button
                                key={gr.id}
                                type="button"
                                className={`shots-seg-btn ${(selectedOverlay.kineticGranularity || 'char') === gr.id ? 'active' : ''}`}
                                style={{ fontSize: 10.5 }}
                                onClick={() => onUpdateOverlay(selectedOverlay.id, { kineticGranularity: gr.id })}
                              >
                                {gr.label}
                              </button>
                            ))}
                          </div>
                          <div className="insp-grid-2">
                            <StudioSelect
                              compact
                              ariaLabel="Stagger Direction"
                              title="Stagger Direction"
                              value={selectedOverlay.kineticOrder || 'forward'}
                              onChange={(val) => onUpdateOverlay(selectedOverlay.id, { kineticOrder: val })}
                              options={KINETIC_STAGGER_ORDERS.map((so) => ({ value: so.id, label: so.label }))}
                            />
                            <StudioSelect
                              compact
                              ariaLabel="Loop Motion"
                              title="Loop Motion"
                              value={selectedOverlay.kineticLoop || 'none'}
                              onChange={(val) => onUpdateOverlay(selectedOverlay.id, { kineticLoop: val })}
                              options={KINETIC_LOOP_MODES.map((lm) => ({ value: lm.id, label: `Loop: ${lm.label}` }))}
                            />
                          </div>
                          <StudioSelect
                            compact
                            ariaLabel="Exit Transition"
                            title="Exit Transition"
                            value={selectedOverlay.kineticOut || 'none'}
                            onChange={(val) => onUpdateOverlay(selectedOverlay.id, { kineticOut: val })}
                            options={KINETIC_OUT_MODES.map((om) => ({ value: om.id, label: `Exit: ${om.label}` }))}
                          />
                          <div className="insp-label" style={{ marginTop: 2 }}>Accent Color</div>
                          <ColorField
                            value={selectedOverlay.accentColor || '#09090B'}
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })}
                          />
                        </>
                      )}

                      <StudioSelect
                        ariaLabel="Font Family"
                        value={selectedOverlay.fontFamily || 'Geist'}
                        onChange={(val) => onUpdateOverlay(selectedOverlay.id, { fontFamily: val })}
                        options={FONT_OPTIONS.map((f) => ({ value: f.id, label: f.label }))}
                      />

                      <PillSlider
                        label="Size"
                        value={selectedOverlay.fontSize || 108}
                        min={16}
                        max={280}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { fontSize: v })}
                      />

                      {/* Align L/C/R + Italic Quick Bar */}
                      <div style={{ display: 'flex', gap: 5 }}>
                        <div className="shots-segmented" style={{ flex: 1 }}>
                          {[
                            { id: 'left', icon: 'alignLeft' },
                            { id: 'center', icon: 'alignCenter' },
                            { id: 'right', icon: 'alignRight' },
                          ].map((al) => (
                            <button
                              key={al.id}
                              type="button"
                              className={`shots-seg-btn ${(selectedOverlay.align || 'center') === al.id ? 'active' : ''}`}
                              aria-label={`Align ${al.id}`}
                              onClick={() => onUpdateOverlay(selectedOverlay.id, { align: al.id })}
                            >
                              <Icon name={al.icon} size={13} />
                            </button>
                          ))}
                        </div>
                        <button
                          type="button"
                          className={`shots-pill-btn icon-only ${selectedOverlay.italic ? 'active' : ''}`}
                          style={{ fontStyle: 'italic', fontFamily: 'Georgia, serif', fontWeight: 700 }}
                          title="Toggle Italic"
                          aria-label="Toggle Italic"
                          onClick={() => onUpdateOverlay(selectedOverlay.id, { italic: !selectedOverlay.italic })}
                        >
                          I
                        </button>
                      </div>

                      <div className="insp-grid-2">
                        <NumberField
                          label="Weight"
                          value={selectedOverlay.fontWeight || 700}
                          step={100}
                          min={300}
                          max={900}
                          decimals={0}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { fontWeight: v })}
                        />
                        <NumberField
                          label="Spacing"
                          value={selectedOverlay.letterSpacing || 0}
                          step={0.5}
                          min={-10}
                          max={24}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { letterSpacing: v })}
                        />
                      </div>

                      {/* Magic Text Fills */}
                      <div className="shots-section-label" style={{ marginBottom: 0, marginTop: 2 }}>
                        Magic Text Fill
                      </div>
                      <div className="shots-swatch-row">
                        {MAGIC_TEXT_FILLS.map((mf) => (
                          <button
                            key={mf.id}
                            type="button"
                            className={`shots-swatch-btn ${(selectedOverlay.fillPreset || 'solid') === mf.id ? 'active' : ''}`}
                            title={mf.label}
                            style={{
                              height: 28,
                              background: mf.stops ? `linear-gradient(120deg, ${mf.stops.join(', ')})` : selectedOverlay.color || '#fff',
                            }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { fillPreset: mf.id })}
                          />
                        ))}
                      </div>

                      {(selectedOverlay.fillPreset || 'solid') === 'solid' && (
                        <>
                          <div className="insp-label" style={{ marginTop: 2 }}>Text Ink Color</div>
                          <ColorField
                            value={selectedOverlay.color}
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { color: v, autoContrast: false })}
                          />
                        </>
                      )}

                      <div className="insp-row">
                        <span className="insp-label">Badge Pill Fill</span>
                        <input
                          type="number"
                          min={0}
                          max={100}
                          value={selectedOverlay.bgOpacity ?? 0}
                          onChange={(e) => onUpdateOverlay(selectedOverlay.id, { bgOpacity: Number(e.target.value) || 0 })}
                          className="insp-num-input"
                          style={{ width: 56 }}
                        />
                      </div>
                      {(selectedOverlay.bgOpacity || 0) > 0 && (
                        <ColorField
                          value={selectedOverlay.bgColor}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { bgColor: v })}
                        />
                      )}

                      {/* S1 (b): Dashed-outline text mode — stroke width,
                          dash style, and hollow (outline only). The style
                          only matters while the stroke is on; turning
                          Hollow on with no stroke sets a visible 2px
                          stroke so the text cannot vanish. */}
                      <div className="shots-section-label" style={{ marginBottom: 0, marginTop: 2 }}>
                        Outline
                      </div>
                      <PillSlider
                        label="Outline Width"
                        value={selectedOverlay.strokeWidth ?? 0}
                        min={0}
                        max={12}
                        step={0.5}
                        unit="px"
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeWidth: v })}
                      />
                      {(selectedOverlay.strokeWidth || 0) > 0 && (
                        <>
                          <div className="shots-segmented">
                            {['solid', 'dashed', 'dotted'].map((os) => (
                              <button
                                key={os}
                                type="button"
                                className={`shots-seg-btn ${(selectedOverlay.outlineStyle || 'solid') === os ? 'active' : ''}`}
                                style={{ textTransform: 'capitalize', fontSize: 10.5 }}
                                onClick={() => onUpdateOverlay(selectedOverlay.id, { outlineStyle: os })}
                              >
                                {os}
                              </button>
                            ))}
                          </div>
                          <div className="insp-label" style={{ marginTop: 2 }}>Outline Color</div>
                          <ColorField
                            value={selectedOverlay.strokeColor || '#09090B'}
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeColor: v, autoContrast: false })}
                          />
                        </>
                      )}
                      <div className="insp-row">
                        <span className="insp-label">Hollow (outline only)</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.hollowText)}
                          onChange={(v) =>
                            onUpdateOverlay(selectedOverlay.id, {
                              hollowText: v,
                              strokeWidth: v && !(selectedOverlay.strokeWidth > 0) ? 2 : selectedOverlay.strokeWidth,
                            })
                          }
                        />
                      </div>

                      {/* S1 (g): Inflated balloon-letter primitive — every
                          parameter editable here. Inflation = puffiness,
                          Depth = 3D side-wall extrude, Shading =
                          highlight / bottom-shade strength. */}
                      <div className="shots-section-label" style={{ marginBottom: 0, marginTop: 2 }}>
                        Balloon Letters
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Balloon (inflated 3D)</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.balloonText)}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { balloonText: v })}
                        />
                      </div>
                      {Boolean(selectedOverlay.balloonText) && (
                        <>
                          <PillSlider
                            label="Inflation"
                            value={Math.round((selectedOverlay.balloonInflation ?? 0.35) * 100)}
                            min={0}
                            max={100}
                            step={5}
                            unit="%"
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { balloonInflation: v / 100 })}
                          />
                          <PillSlider
                            label="Depth"
                            value={Math.round((selectedOverlay.balloonDepth ?? 0.3) * 100)}
                            min={0}
                            max={100}
                            step={5}
                            unit="%"
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { balloonDepth: v / 100 })}
                          />
                          <PillSlider
                            label="Shading"
                            value={Math.round((selectedOverlay.balloonShading ?? 0.6) * 100)}
                            min={0}
                            max={100}
                            step={5}
                            unit="%"
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { balloonShading: v / 100 })}
                          />
                        </>
                      )}

                      {/* Expandable Fine Typography Controls (Line Height, Scale, Opacity, Blur) */}
                      <button
                        type="button"
                        className="shots-pill-btn"
                        style={{ height: 26, fontSize: 10.5, justifyContent: 'space-between' }}
                        onClick={() => setShowTextMore((v) => !v)}
                      >
                        <span>Fine Tuning (Line Height, Opacity, Blur)</span>
                        <Icon name={showTextMore ? 'chevronUp' : 'chevronDown'} size={12} />
                      </button>
                      {showTextMore && (
                        <>
                          <PillSlider
                            label="Line Height"
                            value={selectedOverlay.lineHeight ?? 1.12}
                            min={0.75}
                            max={2.2}
                            step={0.05}
                            onChange={(v) => onUpdateOverlay(selectedOverlay.id, { lineHeight: v })}
                          />
                          <PillSlider
                            label="Scale"
                            value={Math.round(liveOverlayScale * 100)}
                            min={40}
                            max={220}
                            unit="%"
                            onChange={(v) => updateOverlayPose(selectedOverlay.id, { scale: v / 100 })}
                          />
                          <PillSlider
                            label="Opacity"
                            value={Math.round(liveOverlayOpacity * 100)}
                            min={5}
                            max={100}
                            unit="%"
                            onChange={(v) => updateOverlayPose(selectedOverlay.id, { opacity: v / 100 })}
                          />
                          <PillSlider
                            label="Blur"
                            value={liveOverlayBlur}
                            min={0}
                            max={20}
                            onChange={(v) => updateOverlayPose(selectedOverlay.id, { blur: v })}
                          />
                        </>
                      )}
                    </div>
                  ) : selectedOverlay.type === 'callout' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Kinetic Metric Card</div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px' }}
                        placeholder="Label (e.g. Monthly ARR)"
                        value={selectedOverlay.title || ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { title: e.target.value })}
                      />
                      <div className="insp-grid-2">
                        <input
                          className="insp-num-input"
                          style={{ textAlign: 'left', padding: '7px 9px', fontWeight: 700 }}
                          placeholder="+148%"
                          value={selectedOverlay.value || ''}
                          onChange={(e) => onUpdateOverlay(selectedOverlay.id, { value: e.target.value })}
                        />
                        <input
                          className="insp-num-input"
                          style={{ textAlign: 'left', padding: '7px 9px' }}
                          placeholder="LIVE"
                          value={selectedOverlay.badge || ''}
                          onChange={(e) => onUpdateOverlay(selectedOverlay.id, { badge: e.target.value })}
                        />
                      </div>
                      <div className="shots-segmented">
                        {['dark', 'light'].map((tn) => (
                          <button
                            key={tn}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.tone || 'dark') === tn ? 'active' : ''}`}
                            style={{ textTransform: 'capitalize' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { tone: tn })}
                          >
                            {tn} Glass
                          </button>
                        ))}
                      </div>
                      <ColorField
                        value={selectedOverlay.accentColor || '#129e69'}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })}
                      />
                      <div style={{ display: 'flex', gap: 6 }}>
                        {['#129e69', '#38bdf8', '#a855f7', '#ff0065', '#f59e0b'].map((hex) => (
                          <button
                            key={hex}
                            type="button"
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: 99,
                              background: hex,
                              border: selectedOverlay.accentColor === hex ? '2px solid var(--primary)' : '1px solid var(--glass-rim-hard)',
                            }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { accentColor: hex })}
                          />
                        ))}
                      </div>
                      <PillSlider
                        label="Scale"
                        value={Math.round(liveOverlayScale * 100)}
                        min={50}
                        max={180}
                        unit="%"
                        onChange={(v) => updateOverlayPose(selectedOverlay.id, { scale: v / 100 })}
                      />
                    </div>
                  ) : selectedOverlay.type === 'cursor' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Animated Cursor + Click</div>
                      <div className="shots-segmented">
                        {[
                          { id: 'pointer', label: 'Pointer' },
                          { id: 'circle', label: 'Touch Ring' },
                        ].map((cs) => (
                          <button
                            key={cs.id}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.cursorStyle || 'pointer') === cs.id ? 'active' : ''}`}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { cursorStyle: cs.id })}
                          >
                            {cs.label}
                          </button>
                        ))}
                      </div>
                      <div className="insp-label">Start Point (%)</div>
                      <div className="insp-grid-2">
                        <NumberField
                          label="Start X"
                          value={selectedOverlay.startX ?? -20}
                          step={1}
                          min={-50}
                          max={50}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { startX: v })}
                        />
                        <NumberField
                          label="Start Y"
                          value={selectedOverlay.startY ?? 18}
                          step={1}
                          min={-50}
                          max={50}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { startY: v })}
                        />
                      </div>
                      <div className="insp-label">Click Target (%) — or drag cursor on canvas</div>
                      <div className="insp-grid-2">
                        <NumberField
                          label="Target X"
                          value={selectedOverlay.endX ?? selectedOverlay.x ?? 5}
                          step={1}
                          min={-50}
                          max={50}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { endX: v, x: v })}
                        />
                        <NumberField
                          label="Target Y"
                          value={selectedOverlay.endY ?? selectedOverlay.y ?? -3}
                          step={1}
                          min={-50}
                          max={50}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { endY: v, y: v })}
                        />
                      </div>
                      <PillSlider
                        label="Click At"
                        value={Math.round((selectedOverlay.clickAt ?? 0.58) * 100)}
                        min={15}
                        max={90}
                        unit="%"
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { clickAt: v / 100 })}
                      />
                      <div className="insp-row">
                        <span className="insp-label">Click Ripple Ring</span>
                        <ToggleSwitch
                          checked={selectedOverlay.clickRipple !== false}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { clickRipple: v })}
                        />
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Focus Spotlight</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.spotlight)}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { spotlight: v })}
                        />
                      </div>
                      <ColorField
                        value={selectedOverlay.accentColor || '#ff0065'}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })}
                      />
                      <PillSlider
                        label="Cursor Size"
                        value={Math.round((selectedOverlay.scale ?? 1) * 100)}
                        min={50}
                        max={200}
                        unit="%"
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { scale: v / 100 })}
                      />
                    </div>
                  ) : selectedOverlay.type === 'loupe' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Crystal Magnifier Loupe</div>
                      <div className="shots-segmented">
                        {[
                          { id: 'circle', label: 'Circle Lens' },
                          { id: 'rect', label: 'Rounded Card' },
                        ].map((sh) => (
                          <button
                            key={sh.id}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.shape || 'circle') === sh.id ? 'active' : ''}`}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { shape: sh.id })}
                          >
                            {sh.label}
                          </button>
                        ))}
                      </div>
                      <PillSlider
                        label="Zoom"
                        value={selectedOverlay.zoom ?? 2.2}
                        min={1.3}
                        max={3.8}
                        step={0.1}
                        unit="×"
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { zoom: v })}
                      />
                      <PillSlider
                        label="Lens Size"
                        value={selectedOverlay.radius ?? 118}
                        min={55}
                        max={220}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { radius: v })}
                      />
                      <ColorField
                        value={selectedOverlay.accentColor || '#ffffff'}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })}
                      />
                    </div>
                  ) : selectedOverlay.type === 'highlight' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Feature Spotlight Box</div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px' }}
                        placeholder="Badge label (optional)"
                        value={selectedOverlay.label || ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { label: e.target.value })}
                      />
                      <PillSlider label="Width" value={selectedOverlay.boxW ?? 270} min={80} max={680} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { boxW: v })} />
                      <PillSlider label="Height" value={selectedOverlay.boxH ?? 120} min={50} max={480} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { boxH: v })} />
                      <PillSlider label="Backdrop Dim" value={selectedOverlay.dimOpacity ?? 50} min={0} max={85} unit="%" onChange={(v) => onUpdateOverlay(selectedOverlay.id, { dimOpacity: v })} />
                      <ColorField value={selectedOverlay.accentColor || '#38bdf8'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'redact' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Privacy PII Redaction</div>
                      <div className="shots-segmented">
                        {['blur', 'pixelate', 'solid'].map((rs) => (
                          <button
                            key={rs}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.redactStyle || 'blur') === rs ? 'active' : ''}`}
                            style={{ textTransform: 'capitalize' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { redactStyle: rs })}
                          >
                            {rs}
                          </button>
                        ))}
                      </div>
                      <PillSlider label="Width" value={selectedOverlay.boxW ?? 220} min={50} max={650} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { boxW: v })} />
                      <PillSlider label="Height" value={selectedOverlay.boxH ?? 56} min={24} max={320} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { boxH: v })} />
                      <PillSlider label="Strength" value={selectedOverlay.strength ?? 16} min={4} max={32} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strength: v })} />
                    </div>
                  ) : selectedOverlay.type === 'keystroke' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Keyboard Shortcut HUD</div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px', fontWeight: 700 }}
                        placeholder="⌘ + Shift + K"
                        value={selectedOverlay.keys || '⌘ + K'}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { keys: e.target.value })}
                      />
                      <div className="shots-segmented">
                        {['dark', 'light'].map((tn) => (
                          <button
                            key={tn}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.tone || 'dark') === tn ? 'active' : ''}`}
                            style={{ textTransform: 'capitalize' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { tone: tn })}
                          >
                            {tn} Keycaps
                          </button>
                        ))}
                      </div>
                      <ColorField value={selectedOverlay.accentColor || '#ff0065'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'arrow' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Curved Callout Arrow</div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px' }}
                        placeholder="Tail label (e.g. Click here)"
                        value={selectedOverlay.label || ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { label: e.target.value })}
                      />
                      <div className="insp-grid-2">
                        <NumberField label="Start X" value={selectedOverlay.startX ?? -24} step={1} min={-50} max={50} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { startX: v })} />
                        <NumberField label="Start Y" value={selectedOverlay.startY ?? -26} step={1} min={-50} max={50} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { startY: v })} />
                      </div>
                      <div className="insp-grid-2">
                        <NumberField label="Tip X" value={selectedOverlay.endX ?? 5} step={1} min={-50} max={50} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { endX: v, x: v })} />
                        <NumberField label="Tip Y" value={selectedOverlay.endY ?? -4} step={1} min={-50} max={50} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { endY: v, y: v })} />
                      </div>
                      <PillSlider label="Curve Bend" value={Math.round((selectedOverlay.bend ?? -0.28) * 100)} min={-80} max={80} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { bend: v / 100 })} />
                      <div className="insp-row">
                        <span className="insp-label">Dashed Line</span>
                        <ToggleSwitch checked={Boolean(selectedOverlay.dashed)} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { dashed: v })} />
                      </div>
                      <ColorField value={selectedOverlay.accentColor || '#ffd700'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'captions' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Kinetic Word-Synced Captions</div>
                      <textarea
                        className="insp-textarea"
                        placeholder="Paste narration or subtitle text — words auto-sync across the slide…"
                        value={selectedOverlay.text || ''}
                        onChange={(e) =>
                          onUpdateOverlay(selectedOverlay.id, {
                            text: e.target.value,
                            cues: buildTimedCaptionCues(e.target.value, selectedOverlay.startTime ?? 0, selectedOverlay.duration ?? slide.duration),
                          })
                        }
                      />
                      <div className="shots-segmented">
                        {['pill', 'keynote', 'karaoke', 'glass'].map((cs) => (
                          <button
                            key={cs}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.captionStyle || 'pill') === cs ? 'active' : ''}`}
                            style={{ fontSize: 10, textTransform: 'capitalize' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { captionStyle: cs })}
                          >
                            {cs}
                          </button>
                        ))}
                      </div>
                      <PillSlider label="Font Size" value={selectedOverlay.fontSize ?? 40} min={22} max={76} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { fontSize: v })} />
                      <ColorField value={selectedOverlay.accentColor || '#ff0065'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'chapter' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Chapter &amp; Progress HUD</div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px' }}
                        value={selectedOverlay.label || '01 · LIVE DEMO'}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { label: e.target.value })}
                      />
                      <div className="shots-segmented">
                        <button type="button" className={`shots-seg-btn ${(selectedOverlay.y ?? 44) < 0 ? 'active' : ''}`} onClick={() => onUpdateOverlay(selectedOverlay.id, { y: -44 })}>
                          Top Rail
                        </button>
                        <button type="button" className={`shots-seg-btn ${(selectedOverlay.y ?? 44) >= 0 ? 'active' : ''}`} onClick={() => onUpdateOverlay(selectedOverlay.id, { y: 44 })}>
                          Bottom Rail
                        </button>
                      </div>
                      <ColorField value={selectedOverlay.accentColor || '#ff0065'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'webcam' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Presenter Webcam PiP</div>
                      <div className="shots-segmented">
                        {['circle', 'squircle', 'rect'].map((sh) => (
                          <button
                            key={sh}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.shape || 'circle') === sh ? 'active' : ''}`}
                            style={{ textTransform: 'capitalize' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { shape: sh })}
                          >
                            {sh}
                          </button>
                        ))}
                      </div>
                      <PillSlider label="Bubble Size" value={selectedOverlay.size ?? 185} min={90} max={340} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { size: v })} />
                      <div className="insp-row">
                        <span className="insp-label">Auto-Shrink on Smart Zoom</span>
                        <ToggleSwitch checked={selectedOverlay.autoShrink !== false} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { autoShrink: v })} />
                      </div>
                      <ColorField value={selectedOverlay.accentColor || '#ff0065'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'bento' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Animated Bento Grid</div>
                      <div className="shots-segmented">
                        {BENTO_LAYOUTS.map((bl) => (
                          <button
                            key={bl.id}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.layout || 'hero-3') === bl.id ? 'active' : ''}`}
                            style={{ fontSize: 10.5 }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { layout: bl.id })}
                          >
                            {bl.label}
                          </button>
                        ))}
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Match-Cut Hero Zoom</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.matchCutZoom)}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { matchCutZoom: v })}
                        />
                      </div>
                      <div className="shots-segmented">
                        {['dark', 'light'].map((tm) => (
                          <button
                            key={tm}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.theme || 'dark') === tm ? 'active' : ''}`}
                            style={{ textTransform: 'capitalize' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { theme: tm })}
                          >
                            {tm} Glass
                          </button>
                        ))}
                      </div>
                      <ColorField value={selectedOverlay.accentColor || '#818cf8'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                      <PillSlider label="Width" value={selectedOverlay.boxW ?? 760} min={380} max={1100} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { boxW: v })} />
                      <PillSlider label="Height" value={selectedOverlay.boxH ?? 410} min={220} max={760} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { boxH: v })} />
                    </div>
                  ) : selectedOverlay.type === 'chart' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Animated Data Chart</div>
                      <div className="shots-segmented">
                        {CHART_TYPES.map((ct) => (
                          <button
                            key={ct.id}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.chartType || 'bar') === ct.id ? 'active' : ''}`}
                            style={{ fontSize: 10 }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { chartType: ct.id })}
                          >
                            {ct.label.split(' ')[0]}
                          </button>
                        ))}
                      </div>
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '7px 10px' }}
                        placeholder="Chart Title"
                        value={selectedOverlay.title || ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { title: e.target.value })}
                      />
                      <textarea
                        className="insp-textarea"
                        style={{ minHeight: 54 }}
                        placeholder="Values (e.g. 24,42,68,95,120 or CSV rows)"
                        value={selectedOverlay.values || ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { values: e.target.value })}
                      />
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '6px 9px', fontSize: 11 }}
                        placeholder="Labels (e.g. Q1,Q2,Q3,Q4,Now)"
                        value={selectedOverlay.labels || ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { labels: e.target.value })}
                      />
                      <ColorField value={selectedOverlay.accentColor || '#34d399'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })} />
                    </div>
                  ) : selectedOverlay.type === 'shape' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Motion Shape</div>
                      {/* W3 findability: there was no way to swap a shape
                          once added — the picker modal only creates new
                          layers. This select replaces the shape in place. */}
                      <div className="insp-label">Shape</div>
                      <StudioSelect
                        ariaLabel="Replace Shape"
                        value={selectedOverlay.shapeId || 'sharp-rect'}
                        onChange={(val) => {
                          const def = FEATURE_SHAPES_CATALOG.find((s) => s.id === val);
                          onUpdateOverlay(selectedOverlay.id, { shapeId: val, name: def?.name || selectedOverlay.name });
                        }}
                        options={FEATURE_SHAPES_CATALOG.map((s) => ({ value: s.id, label: `${s.name} · ${s.category}` }))}
                      />
                      <StudioSelect
                        ariaLabel="Shape Animation Style"
                        value={selectedOverlay.animStyle || 'outline-draw'}
                        onChange={(val) => onUpdateOverlay(selectedOverlay.id, { animStyle: val })}
                        options={[
                          { value: 'outline-draw', label: 'Outline Draw' },
                          { value: 'ink-splash', label: 'Outline + Splash' },
                          { value: 'sharp-mechanical', label: 'Sharp Snap' },
                          { value: 'squash-pop', label: 'Squash & Pop' },
                          { value: 'whiteboard-draw', label: 'Whiteboard Ink' },
                          { value: 'morph-breathe', label: 'Morph Breathe' },
                        ]}
                      />
                      <PillSlider label="Stroke Width" value={selectedOverlay.strokeWidth ?? 2} min={0} max={12} step={0.5} unit="px" onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeWidth: v })} />
                      <div className="shots-segmented">
                        {['solid', 'dashed', 'dotted'].map((bs) => (
                          <button
                            key={bs}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.borderStyle || 'solid') === bs ? 'active' : ''}`}
                            style={{ textTransform: 'capitalize', fontSize: 10.5 }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { borderStyle: bs })}
                          >
                            {bs}
                          </button>
                        ))}
                      </div>
                      <div className="insp-label" style={{ marginTop: 2 }}>Stroke Color</div>
                      <ColorField value={selectedOverlay.strokeColor || '#09090B'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeColor: v, autoContrast: false })} />
                      {/* W1 (d): the shape editor had NO fill-colour control — only
                          stroke colour + a Fill Opacity slider — so recolouring a
                          shape's fill was impossible from the panel. Picking a fill
                          colour also lifts Fill Opacity off 0 (fresh outline-only
                          shapes carry fillOpacity 0, so a colour pick alone would
                          silently show nothing). */}
                      <div className="insp-label" style={{ marginTop: 2 }}>Fill Color</div>
                      <ColorField
                        value={selectedOverlay.fillColor && selectedOverlay.fillColor !== 'transparent' ? selectedOverlay.fillColor : selectedOverlay.strokeColor || '#09090B'}
                        onChange={(v) =>
                          onUpdateOverlay(selectedOverlay.id, {
                            fillColor: v,
                            fillOpacity: (selectedOverlay.fillOpacity ?? 0) > 0 ? selectedOverlay.fillOpacity : 100,
                          })
                        }
                      />
                      <PillSlider label="Fill Opacity" value={selectedOverlay.fillOpacity ?? 0} min={0} max={100} unit="%" onChange={(v) => onUpdateOverlay(selectedOverlay.id, { fillOpacity: v, fillColor: selectedOverlay.fillColor === 'transparent' ? selectedOverlay.strokeColor || '#09090B' : selectedOverlay.fillColor })} />
                      {/* Image Fill (creative freedom): a shape overlay can already
                          clip an image inside itself in the engine
                          (clipImageUrl, cover-fit, centred) but no UI exposed
                          it. Set/Change opens the vault upload flow and stores
                          the vault URI as clipImageUrl; Remove clears it back
                          to null and the shape returns to its fill colour. */}
                      <div className="insp-label" style={{ marginTop: 2 }}>Image Fill</div>
                      {selectedOverlay.clipImageUrl ? (
                        <>
                          <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                            <img
                              data-testid="shape-image-thumb"
                              src={getResolvedVaultUrlSync(selectedOverlay.clipImageUrl)}
                              alt="Shape image fill"
                              style={{ width: 56, height: 40, objectFit: 'cover', borderRadius: 6, border: '1px solid var(--hatch-widget-border, #e4e4e7)', flexShrink: 0 }}
                            />
                            <div style={{ fontSize: 11, lineHeight: 1.35, opacity: 0.75 }}>
                              Image fills this shape (cover fit). The fill colour is hidden while an image is set.
                            </div>
                          </div>
                          <div className="insp-grid-2">
                            <button type="button" data-testid="shape-image-change-btn" className="shots-pill-btn cta-white" style={{ height: 30, fontSize: 11 }} onClick={() => onTriggerSetShapeImage?.()}>
                              <Icon name="image" size={12} />
                              <span>Change image…</span>
                            </button>
                            <button type="button" data-testid="shape-image-remove-btn" className="shots-pill-btn" style={{ height: 30, fontSize: 11 }} onClick={() => onUpdateOverlay(selectedOverlay.id, { clipImageUrl: null })}>
                              <span>Remove image</span>
                            </button>
                          </div>
                        </>
                      ) : (
                        <button type="button" data-testid="shape-image-set-btn" className="shots-pill-btn cta-white" style={{ width: '100%', height: 30, fontSize: 11 }} onClick={() => onTriggerSetShapeImage?.()}>
                          <Icon name="image" size={12} />
                          <span>Set image…</span>
                        </button>
                      )}
                      <PillSlider label="Corner Radius" value={selectedOverlay.cornerRadius ?? 6} min={0} max={80} unit="px" onChange={(v) => onUpdateOverlay(selectedOverlay.id, { cornerRadius: v })} />
                      <button type="button" className="shots-pill-btn" style={{ height: 28, fontSize: 11 }} onClick={() => onSaveMotionAsset?.(selectedOverlay)}>
                        Save Animation
                      </button>
                    </div>
                  ) : selectedOverlay.type === 'svg' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Vector Motion</div>
                      {/* W3 findability: the only way to change the vector
                          was delete + re-add. Replace keeps position, size
                          and timing and just swaps the artwork. */}
                      <button
                        type="button"
                        className="shots-pill-btn cta-white"
                        style={{ width: '100%', height: 30, fontSize: 11 }}
                        onClick={() => onTriggerReplaceVectorOverlay?.()}
                      >
                        <Icon name="wand" size={12} />
                        <span>Replace Vector…</span>
                      </button>
                      <StudioSelect
                        ariaLabel="SVG Animation Style"
                        value={selectedOverlay.animStyle || 'whiteboard-draw'}
                        onChange={(val) => onUpdateOverlay(selectedOverlay.id, { animStyle: val })}
                        options={SVG_AUTO_ANIMATIONS.map((a) => ({ value: a.id, label: `${a.label} · ${a.badge}` }))}
                      />
                      <PillSlider label="Ink Stroke" value={selectedOverlay.strokeWidth ?? 2.4} min={0.5} max={8} step={0.2} unit="px" onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeWidth: v })} />
                      <ColorField value={selectedOverlay.color || '#09090B'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { color: v, overrideColor: true, autoContrast: false })} />
                      <div className="insp-row">
                        <span className="insp-label">Rough Ink</span>
                        <ToggleSwitch checked={Boolean(selectedOverlay.roughify)} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { roughify: v })} />
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Line Boil</span>
                        <ToggleSwitch checked={Boolean(selectedOverlay.lineBoil)} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { lineBoil: v })} />
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Marker Nib</span>
                        <ToggleSwitch checked={Boolean(selectedOverlay.showPenNib)} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { showPenNib: v })} />
                      </div>
                      <button type="button" className="shots-pill-btn cta-white" style={{ height: 30, fontSize: 11 }} onClick={() => onSaveMotionAsset?.(selectedOverlay)}>
                        Save Vector
                      </button>
                    </div>
                  ) : selectedOverlay.type === 'mdtbmw-rig' ? (
                    <div className="shots-well" style={{ gap: 7 }}>
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Motion Rig</div>
                      <StudioSelect
                        ariaLabel="Motion Rig Type"
                        value={selectedOverlay.rigId || 'iso-keycap'}
                        onChange={(val) => onUpdateOverlay(selectedOverlay.id, { rigId: val })}
                        options={MDTBMW_RIG_CATALOG.map((r) => ({ value: r.id, label: `${r.name} · ${r.category}` }))}
                      />
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '6px 9px' }}
                        placeholder="Legend (e.g. CTRL)"
                        value={selectedOverlay.legend ?? ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { legend: e.target.value })}
                      />
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '6px 9px' }}
                        placeholder="Headline"
                        value={selectedOverlay.label ?? ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { label: e.target.value })}
                      />
                      <input
                        className="insp-num-input"
                        style={{ textAlign: 'left', padding: '6px 9px' }}
                        placeholder="Sublabel"
                        value={selectedOverlay.sublabel ?? ''}
                        onChange={(e) => onUpdateOverlay(selectedOverlay.id, { sublabel: e.target.value })}
                      />
                      <div className="shots-segmented">
                        {['dark', 'light', 'glass', 'hollow'].map((sm) => (
                          <button
                            key={sm}
                            type="button"
                            className={`shots-seg-btn ${(selectedOverlay.surfaceMode || 'dark') === sm ? 'active' : ''}`}
                            style={{ fontSize: 10, textTransform: 'uppercase' }}
                            onClick={() => onUpdateOverlay(selectedOverlay.id, { surfaceMode: sm, hollowOnly: sm === 'hollow' })}
                          >
                            {sm}
                          </button>
                        ))}
                      </div>
                      <ColorField
                        value={selectedOverlay.accentColor || '#F5C518'}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { accentColor: v })}
                      />
                      <div className="insp-row">
                        <span className="insp-label">Hollow Outline</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.hollowOnly)}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { hollowOnly: v })}
                        />
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Speed-Ramp Exit</span>
                        <ToggleSwitch
                          checked={selectedOverlay.speedRampExit !== false}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { speedRampExit: v })}
                        />
                      </div>
                    </div>
                  ) : selectedOverlay.type === 'drawn' ? (
                    <div className="shots-well">
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Drawn ({selectedOverlay.shapeKind})</div>
                      <div className="shots-segmented">
                        <button type="button" className={`shots-seg-btn ${selectedOverlay.snapClean ? 'active' : ''}`} onClick={() => onUpdateOverlay(selectedOverlay.id, { snapClean: true })}>Clean Vector</button>
                        <button type="button" className={`shots-seg-btn ${!selectedOverlay.snapClean ? 'active' : ''}`} onClick={() => onUpdateOverlay(selectedOverlay.id, { snapClean: false })}>Hand Sketch</button>
                      </div>
                      <StudioSelect
                        ariaLabel="Drawn Motion Style"
                        value={selectedOverlay.animStyle || 'draw-on'}
                        onChange={(val) => onUpdateOverlay(selectedOverlay.id, { animStyle: val })}
                        options={[
                          { value: 'draw-on', label: 'Draw-On Trim Path' },
                          { value: 'loop-dash', label: 'Marching Dash' },
                          { value: 'pulse', label: 'Pulse Ring' },
                        ]}
                      />
                      <PillSlider label="Stroke Width" value={selectedOverlay.strokeWidth ?? 3} min={1} max={14} step={0.5} unit="px" onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeWidth: v })} />
                      <ColorField value={selectedOverlay.strokeColor || '#09090B'} onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeColor: v, autoContrast: false })} />
                      <button type="button" className="shots-pill-btn" style={{ height: 28, fontSize: 11 }} onClick={() => onSaveMotionAsset?.(selectedOverlay)}>
                        Save Drawn
                      </button>
                    </div>
                  ) : (
                    <div className="shots-well">
                      <div style={{ fontWeight: 600 }}>{selectedOverlay.name || 'Image / Logo'}</div>
                      {/* W3 findability: the only way to change the picture
                          was delete + re-add. Replace keeps position, size
                          and timing and just swaps the file. */}
                      <button
                        type="button"
                        className="shots-pill-btn cta-white"
                        style={{ width: '100%', height: 30, fontSize: 11 }}
                        onClick={() => onTriggerReplaceImageOverlay?.()}
                      >
                        <Icon name="image" size={12} />
                        <span>Replace Image…</span>
                      </button>
                      <div className="shots-section-label" style={{ marginBottom: 0 }}>Clipping Mask</div>
                      <StudioSelect
                        ariaLabel="Clipping Mask Shape"
                        value={selectedOverlay.clipMask?.shapeId || 'none'}
                        onChange={(val) =>
                          onUpdateOverlay(selectedOverlay.id, {
                            clipMask:
                              val === 'none'
                                ? null
                                : { shapeId: val, animateMask: 'scale-pop', strokeWidth: selectedOverlay.strokeWidth ?? 2, strokeColor: selectedOverlay.strokeColor || '#09090B' },
                          })
                        }
                        options={CLIPPING_MASK_SHAPES.map((cm) => ({ value: cm.id, label: cm.label }))}
                      />
                      <PillSlider
                        label="Width"
                        value={selectedOverlay.width || 240}
                        min={50}
                        max={750}
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { width: v })}
                      />
                      <PillSlider
                        label="Stroke Width"
                        value={selectedOverlay.strokeWidth || 0}
                        min={0}
                        max={12}
                        unit="px"
                        onChange={(v) => onUpdateOverlay(selectedOverlay.id, { strokeWidth: v })}
                      />
                    </div>
                  )}

                  {/* Position & 3D Depth (Text / Callout / Logo) */}
                  {selectedOverlay.type !== 'cursor' && (
                    <div className="shots-well">
                      <div className="insp-row">
                        <span style={{ fontSize: 12, fontWeight: 600 }}>Place Behind 3D Device</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.behind)}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { behind: v })}
                        />
                      </div>
                      <div className="shots-segmented">
                        {['left', 'top', 'center', 'right', 'bottom'].map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className="shots-seg-btn"
                            style={{ fontSize: 10, textTransform: 'capitalize' }}
                            onClick={() => applyTextPositionSlot(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                      <div className="insp-grid-2">
                        <NumberField
                          label="X (%)"
                          value={selectedOverlay.x}
                          step={1}
                          min={-50}
                          max={50}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { x: v })}
                        />
                        <NumberField
                          label="Y (%)"
                          value={selectedOverlay.y}
                          step={1}
                          min={-50}
                          max={50}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { y: v })}
                        />
                      </div>
                      <div className="insp-row">
                        <span className="insp-label">Drop Shadow</span>
                        <ToggleSwitch
                          checked={Boolean(selectedOverlay.shadow)}
                          onChange={(v) => onUpdateOverlay(selectedOverlay.id, { shadow: v })}
                        />
                      </div>
                    </div>
                  )}

                  <div className="insp-grid-3">
                    <button
                      type="button"
                      className="shots-pill-btn"
                      style={{ fontSize: 11 }}
                      onClick={() => onDuplicateOverlay(selectedOverlay.id)}
                    >
                      <Icon name="copy" size={11} />
                      <span>Dup</span>
                    </button>
                    <button
                      type="button"
                      className="shots-pill-btn"
                      style={{ fontSize: 11 }}
                      onClick={() => onUpdateOverlay(selectedOverlay.id, { hidden: !selectedOverlay.hidden })}
                    >
                      <span>{selectedOverlay.hidden ? 'Show' : 'Hide'}</span>
                    </button>
                    <button
                      type="button"
                      className="shots-pill-btn"
                      style={{ color: 'var(--danger)', fontSize: 11 }}
                      onClick={() => onDeleteOverlay(selectedOverlay.id)}
                    >
                      <Icon name="trash" size={11} />
                      <span>Del</span>
                    </button>
                  </div>
                </div>
              )
            ) : (
              <div className="shots-well" style={{ textAlign: 'center', padding: '18px 12px', color: 'var(--primary-60)' }}>
                Add <strong>+ Text</strong>, <strong>+ Card</strong> (metric toast), <strong>+ Cursor</strong> (click ripple), or <strong>+ Logo</strong> — or pick presets on the right!
              </div>
            )}
          </>
        )}

        {/* ================= TAB 4: AUDIO (Auto-SFX Foley, Procedural Music Beds & User Tracks) ================= */}
        {activeTab === 'audio' && (
          <>
            <div className="shots-well">
              <div className="insp-row">
                <div>
                  <div style={{ fontSize: 12, fontWeight: 700 }}>Auto-SFX Studio Foley</div>
                  <div style={{ fontSize: 10.5, color: 'var(--primary-60)' }}>Synced clicks, whooshes &amp; card pops</div>
                </div>
                <ToggleSwitch checked={project.autoSfx !== false} onChange={(v) => onToggleAutoSfx?.(v)} />
              </div>
              <div className="shots-style-grid">
                {SFX_TYPES.map((sf) => (
                  <button
                    key={sf.id}
                    type="button"
                    className="shots-pill-btn"
                    style={{ height: 26, fontSize: 10, padding: '0 4px' }}
                    title={`Preview ${sf.label}`}
                    onClick={() => playSfxPreview(sf.id, 0.45)}
                  >
                    {sf.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="shots-well">
              <div className="shots-section-label" style={{ marginBottom: 0 }}>Procedural Studio Music Beds</div>
              <div style={{ fontSize: 10.5, color: 'var(--primary-60)' }}>
                100% local royalty-free synth beds with automatic voiceover ducking.
              </div>
              {PROCEDURAL_MUSIC_BEDS.map((bed) => (
                <button
                  key={bed.id}
                  type="button"
                  disabled={generatingBed === bed.id}
                  className="shots-pill-btn"
                  style={{ height: 'auto', padding: '7px 9px', justifyContent: 'space-between', textAlign: 'left' }}
                  onClick={async () => {
                    setGeneratingBed(bed.id);
                    try {
                      await onGenerateMusicBed?.(bed.id);
                    } finally {
                      setGeneratingBed(null);
                    }
                  }}
                >
                  <div>
                    <div style={{ fontSize: 11.5, fontWeight: 600 }}>{bed.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--primary-60)' }}>{bed.bpm} BPM · {bed.desc}</div>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700 }}>{generatingBed === bed.id ? '…' : '+ Add'}</span>
                </button>
              ))}
            </div>

            <div className="shots-well">
              <button
                type="button"
                className="shots-pill-btn cta-white"
                style={{ width: '100%', whiteSpace: 'nowrap' }}
                onClick={onTriggerAddAudio}
              >
                <Icon name="music" size={14} />
                <span>Add Audio (MP3 / WAV)</span>
              </button>
              {(slide.audioTracks || []).length === 0 ? (
                <div style={{ fontSize: 11.5, color: 'var(--primary-60)', textAlign: 'center', padding: '10px 4px' }}>
                  No audio tracks yet. Upload MP3/WAV or generate a procedural music bed above.
                </div>
              ) : (
                slide.audioTracks.map((au) => (
                  <div key={au.id} style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: '6px 2px', borderTop: '1px solid var(--glass-border)' }}>
                    <div className="insp-row">
                      <span style={{ fontSize: 12, fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {au.isVoiceover ? '🎙 ' : '♪ '}{au.name}
                      </span>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button type="button" className="shots-pill-btn" style={{ height: 24, fontSize: 10 }} onClick={() => onToggleAudioMute(au.id)}>
                          {au.muted ? 'Unmute' : 'Mute'}
                        </button>
                        <button type="button" className="icon-btn-xs" onClick={() => onDeleteAudio(au.id)}>
                          <Icon name="trash" size={12} />
                        </button>
                      </div>
                    </div>
                    <PillSlider
                      label="Volume"
                      value={Math.round((au.volume ?? 0.9) * 100)}
                      min={0}
                      max={140}
                      unit="%"
                      onChange={(v) => onUpdateAudioTrack?.(au.id, { volume: v / 100 })}
                    />
                  </div>
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* Bottom Left Style | Animate Toggle when in Timeline Mode & Text Tab */}
      {isTimeline && activeTab === 'text' && (
        <div className="shots-panel-footer">
          <div className="shots-segmented">
            <button
              type="button"
              className={`shots-seg-btn ${leftSubMode === 'style' ? 'active' : ''}`}
              onClick={() => onSetLeftSubMode('style')}
            >
              <Icon name="sparkles" size={12} />
              <span>Style</span>
            </button>
            <button
              type="button"
              className={`shots-seg-btn ${leftSubMode === 'animate' ? 'active' : ''}`}
              onClick={() => onSetLeftSubMode('animate')}
            >
              <Icon name="play" size={11} />
              <span>Animate</span>
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
