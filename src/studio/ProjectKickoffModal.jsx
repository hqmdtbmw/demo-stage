import React, { useState } from 'react';
import {
  ANIMATION_STYLES,
  buildProjectDesignSystem,
  CORNER_STYLES,
  DESIGN_SYSTEMS,
} from '../data/designSystemsRegistry';
import { FONT_OPTIONS } from '../design-system/tokens';
import { Icon, LvnLogoMark } from '../design-system/components/Icons';
import StudioSelect from '../design-system/components/StudioSelect';

const FLAT_BG_SWATCHES = ['#FFFFFF', '#F7F6F2', '#F4F4F0', '#0A0A0B', '#090B10', '#FAFF00'];

// §1.7 — the New Project dialog offered no aspect choice, so every project
// started 4:3 and portrait had to be flipped after launch. Four ids from
// db.aspectRatios; the default matches createBlankShotProject (screen-4-3).
const KICKOFF_ASPECTS = [
  { id: 'youtube-16-9', label: '16:9 Landscape', aspect: 16 / 9 },
  { id: 'ig-reel', label: '9:16 Portrait', aspect: 9 / 16 },
  { id: 'ig-post', label: '1:1 Square', aspect: 1 },
  { id: 'screen-4-3', label: '4:3 Standard', aspect: 4 / 3 },
];

/**
 * DemoPage v5.0 Clean Flat Per-Project Branding & Design System Kickoff Pop-Up
 * Appears cleanly on first launch OR when starting a new project / customizing project style.
 * Tailors the entire studio (surfaces, shapes, SVG libraries, templates, animation defaults)
 * strictly to this project's brand & design system!
 */
export default function ProjectKickoffModal({
  open,
  mode = 'new-project', // 'onboarding' | 'new-project' | 'edit-project'
  initialDesignSystem = null,
  brandKits = [],
  onConfirm,
  onSkipFlat,
  onClose,
}) {
  const initDs = buildProjectDesignSystem(initialDesignSystem?.systemId || 'minimal-flat', initialDesignSystem || {});
  const [systemId, setSystemId] = useState(initDs.systemId);
  const [brandName, setBrandName] = useState(initDs.brandName || 'My Product');
  const [canvasBg, setCanvasBg] = useState(initDs.palette?.canvasBg || '#FFFFFF');
  const [accent, setAccent] = useState(initDs.palette?.accent || '#09090B');
  const [cornerStyle, setCornerStyle] = useState(initDs.cornerStyle || 'crisp');
  const [animationStyle, setAnimationStyle] = useState(initDs.animationStyle || 'mask-slice');
  const [headingFont, setHeadingFont] = useState(initDs.typography?.headingFont || 'Geist');
  const [strictTailor, setStrictTailor] = useState(initDs.filterStrictMode !== false);
  const [selectedBrandKitId, setSelectedBrandKitId] = useState(initDs.brandKitId || null);
  const [aspectId, setAspectId] = useState('screen-4-3');

  if (!open) return null;

  const selectSystem = (sys) => {
    setSystemId(sys.id);
    setCanvasBg(sys.palette.canvasBg);
    setAccent(sys.palette.accent);
    setCornerStyle(sys.cornerStyle);
    setAnimationStyle(sys.animationStyle);
    setHeadingFont(sys.typography.headingFont);
  };

  const applySavedBrandKit = (kit) => {
    setSelectedBrandKitId(kit.id);
    setBrandName(kit.brandName || kit.name);
    setAccent(kit.primaryColor || '#09090B');
    if (kit.canvasBg) setCanvasBg(kit.canvasBg);
    if (kit.systemId) setSystemId(kit.systemId);
    if (kit.fontFamily) setHeadingFont(kit.fontFamily);
  };

  const handleSubmit = () => {
    const isDarkCanvas = canvasBg === '#0A0A0B' || canvasBg === '#090B10' || canvasBg === '#090A12';
    const baseSys = DESIGN_SYSTEMS.find((s) => s.id === systemId) || DESIGN_SYSTEMS[0];
    const built = buildProjectDesignSystem(systemId, {
      brandKitId: selectedBrandKitId,
      brandName: brandName.trim() || 'My Project',
      cornerStyle,
      animationStyle,
      filterStrictMode: strictTailor,
      shadowsEnabled: false,
      background:
        systemId === 'gradient-cinema'
          ? baseSys.background
          : {
              ...baseSys.background,
              type: baseSys.background?.type === 'surface' ? 'surface' : 'color',
              color: canvasBg,
              fade: false,
            },
      palette: {
        ...baseSys.palette,
        canvasBg,
        accent,
        inkPrimary: isDarkCanvas ? '#FAFAFA' : '#09090B',
        inkInverse: isDarkCanvas ? '#09090B' : '#FFFFFF',
        strokeColor:
          systemId === 'brutalist'
            ? '#09090B'
            : isDarkCanvas
              ? '#27272A'
              : '#E4E4E7',
      },
      typography: {
        ...baseSys.typography,
        headingFont,
      },
    });
    onConfirm?.(built, aspectId);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Project Design System & Branding"
      onClick={mode === 'onboarding' ? undefined : onClose}
    >
      <div
        className="modal-sheet"
        style={{
          width: 'min(760px, 94vw)',
          maxHeight: '90vh',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Clean Minimal Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <LvnLogoMark size={26} />
            <div style={{ fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.02em' }}>
              {mode === 'edit-project' ? 'Project Style' : 'New Project'}
            </div>
          </div>
          <button type="button" className="shots-pill-btn icon-only" aria-label="Close" onClick={onSkipFlat || onClose}>
            <Icon name="close" size={14} />
          </button>
        </div>

        {/* Optional 1-Click Saved Brand Kit Loader */}
        {brandKits.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary-60)' }}>Use Saved Brand:</span>
            <button
              type="button"
              className={`shots-pill-btn ${!selectedBrandKitId ? 'active' : ''}`}
              style={{ height: 25, fontSize: 10.5, padding: '0 9px' }}
              onClick={() => setSelectedBrandKitId(null)}
            >
              Project-Only Custom
            </button>
            {brandKits.map((bk) => (
              <button
                key={bk.id}
                type="button"
                className={`shots-pill-btn ${selectedBrandKitId === bk.id ? 'active' : ''}`}
                style={{ height: 25, fontSize: 10.5, padding: '0 9px', gap: 6 }}
                onClick={() => applySavedBrandKit(bk)}
              >
                <span style={{ width: 9, height: 9, borderRadius: 99, background: bk.primaryColor || '#09090B' }} />
                <span>{bk.brandName || bk.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Step 1: Design Systems */}
        <div>
          <div className="shots-section-label" style={{ marginBottom: 6 }}>
            1. Design System
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(195px, 1fr))', gap: 8 }}>
            {DESIGN_SYSTEMS.map((sys) => {
              const active = systemId === sys.id;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => selectSystem(sys)}
                  style={{
                    textAlign: 'left',
                    padding: '10px 11px',
                    borderRadius: 'var(--r-card)',
                    background: active ? 'var(--panel-active)' : 'var(--panel-dim)',
                    border: active ? '1.5px solid var(--primary)' : '1px solid var(--glass-border)',
                    boxShadow: active ? 'var(--btn-shadow)' : 'none',
                    cursor: 'pointer',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                      <span
                        style={{
                          width: 18,
                          height: 18,
                          borderRadius: 6,
                          background: sys.previewBg,
                          border: `1.5px solid ${sys.previewAccent}`,
                          flexShrink: 0,
                        }}
                      />
                      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--primary)' }}>{sys.name}</span>
                    </div>
                    <span style={{ fontSize: 9.5, fontWeight: 700, color: 'var(--primary-60)' }}>{sys.badge}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Step 2: Project Identity, Flat Canvas & Geometry */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
          <div className="shots-well" style={{ gap: 8 }}>
            <div className="shots-section-label" style={{ marginBottom: 0 }}>2. Project Brand &amp; Flat Surface</div>
            <input
              className="insp-num-input"
              style={{ textAlign: 'left', padding: '7px 10px', fontSize: 12 }}
              placeholder="Project / Brand Name"
              value={brandName}
              onChange={(e) => setBrandName(e.target.value)}
            />
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 11, color: 'var(--primary-60)', marginRight: 2 }}>Canvas:</span>
              {FLAT_BG_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  title={hex}
                  onClick={() => setCanvasBg(hex)}
                  style={{
                    width: 22,
                    height: 22,
                    borderRadius: 6,
                    background: hex,
                    border: canvasBg === hex ? '2px solid var(--primary)' : '1px solid var(--glass-rim-hard)',
                    cursor: 'pointer',
                  }}
                />
              ))}
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, marginLeft: 'auto' }}>
                <span>Accent</span>
                <input
                  type="color"
                  value={accent}
                  onChange={(e) => setAccent(e.target.value)}
                  style={{ width: 24, height: 22, border: 'none', background: 'none', cursor: 'pointer' }}
                />
              </label>
            </div>
            <StudioSelect
              ariaLabel="Project Display Font"
              value={headingFont}
              onChange={setHeadingFont}
              options={FONT_OPTIONS.map((f) => ({ value: f.id, label: `Font: ${f.label}` }))}
            />
          </div>

          <div className="shots-well" style={{ gap: 8 }}>
            <div className="shots-section-label" style={{ marginBottom: 0 }}>3. Edges &amp; Motion</div>
            <div className="shots-segmented">
              {CORNER_STYLES.map((cs) => (
                <button
                  key={cs.id}
                  type="button"
                  className={`shots-seg-btn ${cornerStyle === cs.id ? 'active' : ''}`}
                  style={{ fontSize: 10 }}
                  onClick={() => setCornerStyle(cs.id)}
                >
                  {cs.label.split(' ')[0]}
                </button>
              ))}
            </div>
            <StudioSelect
              ariaLabel="Default Animation Style"
              value={animationStyle}
              onChange={setAnimationStyle}
              options={ANIMATION_STYLES.map((a) => ({ value: a.id, label: `Motion: ${a.label}` }))}
            />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, color: 'var(--primary-60)', cursor: 'pointer' }}>
              <input
                type="checkbox"
                checked={strictTailor}
                onChange={(e) => setStrictTailor(e.target.checked)}
              />
              <span>Flat-first mode</span>
            </label>
          </div>
        </div>

        {/* Step 4: Canvas Aspect — new projects only (edit-project keeps its
            existing framing; reframing a live project is the flipper's job) */}
        {mode !== 'edit-project' && (
          <div>
            <div className="shots-section-label" style={{ marginBottom: 6 }}>
              4. Canvas Aspect
            </div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {KICKOFF_ASPECTS.map((a) => {
                const active = aspectId === a.id;
                const w = Math.round(28 * Math.min(1, a.aspect));
                const h = Math.round(28 * Math.min(1, 1 / a.aspect));
                return (
                  <button
                    key={a.id}
                    type="button"
                    className={`shots-pill-btn ${active ? 'active' : ''}`}
                    style={{ height: 40, padding: '0 12px', gap: 8 }}
                    onClick={() => setAspectId(a.id)}
                  >
                    <span
                      style={{
                        width: w,
                        height: h,
                        borderRadius: 3,
                        background: 'var(--accent)',
                        opacity: active ? 1 : 0.45,
                        flexShrink: 0,
                      }}
                    />
                    <span>{a.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer CTA */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, paddingTop: 4 }}>
          <button
            type="button"
            className="shots-pill-btn"
            style={{ height: 34, padding: '0 14px', fontSize: 12 }}
            onClick={onSkipFlat || onClose}
          >
            Start Blank Flat (#FFFFFF)
          </button>
          <button
            type="button"
            className="shots-pill-btn cta-white"
            style={{ height: 36, padding: '0 20px', fontSize: 12.5, fontWeight: 700 }}
            onClick={handleSubmit}
          >
            <span>{mode === 'edit-project' ? 'Apply to Project' : 'Launch Tailored Studio →'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
