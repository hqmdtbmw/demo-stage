import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BUILTIN_SVGS, CHARACTER_STYLES, ICONIFY_SETS } from '../data/svgBuiltInCatalog';
import { FEATURE_SHAPES_CATALOG } from './shapesAndClippingEngine';
import {
  buildCharacterSvgItems,
  deleteSavedMotionAsset,
  fetchAndCacheSvgXml,
  listSavedMotionAssets,
  searchOnlineSvgs,
} from './svgLibraryEngine';
import { SVG_AUTO_ANIMATIONS } from './svgMathAnimator';
import { Icon } from '../design-system/components/Icons';
import StudioSelect from '../design-system/components/StudioSelect';

/**
 * DemoPage v5.0 Unified Shapes, Clipping Masks, 200k+ SVG Icons,
 * Millions-Scale Hand-Drawn Characters & Saved Animations Browser!
 * Automatically prioritizes assets matching the project's active Design System.
 */
function ShapeMiniPreview({ shapeId }) {
  const stroke = 'currentColor';
  const map = {
    'sharp-rect': <rect x="10" y="14" width="44" height="36" fill="none" stroke={stroke} strokeWidth="2.6" />,
    squircle: <rect x="10" y="14" width="44" height="36" rx="14" fill="none" stroke={stroke} strokeWidth="2.6" />,
    pill: <rect x="8" y="20" width="48" height="24" rx="12" fill="none" stroke={stroke} strokeWidth="2.6" />,
    circle: <circle cx="32" cy="32" r="20" fill="none" stroke={stroke} strokeWidth="2.6" />,
    'arch-portal': <path d="M14 52 V30 A18 18 0 0 1 50 30 V52 Z" fill="none" stroke={stroke} strokeWidth="2.6" />,
    'sharp-diagonal': <polygon points="18,14 54,14 46,50 10,50" fill="none" stroke={stroke} strokeWidth="2.6" />,
    'brutalist-notch': <polygon points="18,12 52,12 52,44 44,52 12,52 12,18" fill="none" stroke={stroke} strokeWidth="2.6" />,
    hexagon: <polygon points="32,10 52,21 52,43 32,54 12,43 12,21" fill="none" stroke={stroke} strokeWidth="2.6" />,
    diamond: <polygon points="32,10 54,32 32,54 10,32" fill="none" stroke={stroke} strokeWidth="2.6" />,
    starburst: <polygon points="32,8 37,22 52,18 42,32 52,46 37,42 32,56 27,42 12,46 22,32 12,18 27,22" fill="none" stroke={stroke} strokeWidth="2.4" />,
    'blob-morph': <path d="M32 11 C46 10,55 22,52 36 C49 49,34 55,21 50 C10 45,9 26,18 16 C23 11,28 11,32 11 Z" fill="none" stroke={stroke} strokeWidth="2.6" />,
    'heart-badge': <path d="M32 12 C42 12,48 20,48 32 C48 44,42 52,32 52 C22 52,16 44,16 32 C16 20,22 12,32 12 Z" fill="none" stroke={stroke} strokeWidth="2.6" />,
    'split-stripes': <g stroke={stroke} strokeWidth="2.6" fill="none"><rect x="10" y="12" width="44" height="8" /><rect x="10" y="28" width="44" height="8" /><rect x="10" y="44" width="44" height="8" /></g>,
    'window-frame': <g stroke={stroke} strokeWidth="2.4" fill="none"><rect x="8" y="14" width="48" height="36" rx="5" /><line x1="8" y1="24" x2="56" y2="24" /></g>,
    'tech-brackets': <path d="M12 22 V12 H22 M42 12 H52 V22 M52 42 V52 H42 M22 52 H12 V42" fill="none" stroke={stroke} strokeWidth="2.8" />,
    crosshair: <g stroke={stroke} strokeWidth="2.4" fill="none"><circle cx="32" cy="32" r="14" /><line x1="32" y1="8" x2="32" y2="22" /><line x1="32" y1="42" x2="32" y2="56" /><line x1="8" y1="32" x2="22" y2="32" /><line x1="42" y1="32" x2="56" y2="32" /></g>,
    'wavy-divider': <path d="M8 32 Q 16 18 24 32 T 40 32 T 56 32" fill="none" stroke={stroke} strokeWidth="2.8" strokeLinecap="round" />,
    'hand-underline': <path d="M10 38 Q 32 24 54 34" fill="none" stroke={stroke} strokeWidth="3.2" strokeLinecap="round" />,
    'speech-bubble': <path d="M10 14 H54 V42 H28 L16 52 V42 H10 Z" fill="none" stroke={stroke} strokeWidth="2.6" strokeLinejoin="round" />,
    'curved-badge': <g stroke={stroke} strokeWidth="2.4" fill="none"><circle cx="32" cy="32" r="20" strokeDasharray="4 3" /><circle cx="32" cy="32" r="10" /></g>,
  };
  return (
    <svg viewBox="0 0 64 64" width="44" height="44" style={{ color: 'var(--primary)', flexShrink: 0 }}>
      {map[shapeId] || <rect x="10" y="14" width="44" height="36" rx="6" fill="none" stroke={stroke} strokeWidth="2.6" />}
    </svg>
  );
}

const TRANSPARENT_TILE_BG = {
  backgroundImage: 'repeating-conic-gradient(var(--checker-a) 0% 25%, var(--checker-b) 0% 50%)',
  backgroundSize: '14px 14px',
};

export default function ShapesAndSvgModal({
  open,
  designSystem,
  replaceMode = false,
  replaceName = null,
  onAddShape,
  onAddSvg,
  onAddSavedAsset,
  onClose,
  onNotify,
}) {
  const sysId = designSystem?.systemId || 'minimal-flat';
  const [tab, setTab] = useState(sysId === 'whiteboard' || sysId === 'playful' ? 'builtin' : 'shapes'); // 'shapes' | 'builtin' | 'iconify' | 'characters' | 'saved'
  const [showAllStyles, setShowAllStyles] = useState(designSystem?.filterStrictMode === false);
  const [animPreset, setAnimPreset] = useState(
    sysId === 'whiteboard'
      ? 'whiteboard-draw'
      : sysId === 'playful'
        ? 'squash-stretch-pop'
        : sysId === 'brutalist'
          ? 'sharp-mechanical'
          : 'whiteboard-draw'
  );
  const [roughify, setRoughify] = useState(Boolean(designSystem?.roughifyDefault));
  const [searchQ, setSearchQ] = useState(sysId === 'whiteboard' ? 'arrow' : sysId === 'tech-graphics' ? 'chip' : 'spark');
  const [iconifyPrefix, setIconifyPrefix] = useState(designSystem?.svgPrefixes?.[0] || 'streamline-freehand');
  const [onlineItems, setOnlineItems] = useState([]);
  const [loadingOnline, setLoadingOnline] = useState(false);

  const [charStyle, setCharStyle] = useState(designSystem?.characterStyle || 'open-peeps');
  const [charSeed, setCharSeed] = useState('studio');
  const [savedAssets, setSavedAssets] = useState([]);
  const [busyId, setBusyId] = useState(null);

  const svgUploadRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    if (tab === 'saved') {
      listSavedMotionAssets().then(setSavedAssets);
    }
    if (tab === 'iconify' && onlineItems.length === 0) {
      runOnlineSearch(searchQ, iconifyPrefix);
    }
  }, [open, tab]);

  const runOnlineSearch = async (q, pfx) => {
    setLoadingOnline(true);
    try {
      const results = await searchOnlineSvgs(q, { prefix: pfx, limit: 36 });
      setOnlineItems(results);
    } finally {
      setLoadingOnline(false);
    }
  };

  const filteredShapes = useMemo(() => {
    if (showAllStyles || sysId === 'gradient-cinema') return FEATURE_SHAPES_CATALOG;
    const exact = FEATURE_SHAPES_CATALOG.filter((s) => s.designStyle === sysId);
    const rest = FEATURE_SHAPES_CATALOG.filter((s) => s.designStyle !== sysId);
    return [...exact, ...rest.slice(0, 6)];
  }, [showAllStyles, sysId]);

  const filteredBuiltins = useMemo(() => {
    if (showAllStyles || sysId === 'gradient-cinema') return BUILTIN_SVGS;
    const exact = BUILTIN_SVGS.filter((s) => s.designStyle === sysId);
    const rest = BUILTIN_SVGS.filter((s) => s.designStyle !== sysId);
    return [...exact, ...rest];
  }, [showAllStyles, sysId]);

  const characterItems = useMemo(() => buildCharacterSvgItems(charStyle, charSeed, 12), [charStyle, charSeed]);

  if (!open) return null;

  const handlePickRemoteSvg = async (item) => {
    setBusyId(item.id);
    try {
      const svgXml = await fetchAndCacheSvgXml(item);
      if (!svgXml) throw new Error('Could not parse SVG');
      onAddSvg?.({
        svgXml,
        name: item.name,
        sourceId: item.id,
        animStyle: item.source === 'dicebear' ? (sysId === 'whiteboard' ? 'whiteboard-draw' : 'character-alive') : animPreset,
        roughify,
        showPenNib: sysId === 'whiteboard',
        overrideColor: item.source !== 'dicebear',
      });
      onClose();
    } catch (err) {
      onNotify?.(`SVG load failed (offline?): ${err?.message || ''}`);
    } finally {
      setBusyId(null);
    }
  };

  const handleUploadCustomSvg = async (file) => {
    if (!file) return;
    const text = await file.text();
    if (!text.includes('<svg')) {
      onNotify?.('Please select a valid .svg vector file');
      return;
    }
    onAddSvg?.({
      svgXml: text,
      name: file.name.replace(/\.svg$/i, ''),
      sourceId: `upload:${file.name}`,
      animStyle: animPreset,
      roughify,
      showPenNib: sysId === 'whiteboard',
      overrideColor: false,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Shapes, SVGs & Characters Studio" onClick={onClose}>
      <input
        ref={svgUploadRef}
        type="file"
        accept=".svg,image/svg+xml"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0]) handleUploadCustomSvg(e.target.files[0]);
          e.target.value = '';
        }}
      />
      <div
        className="modal-sheet"
        style={{ width: 'min(920px, 95vw)', maxHeight: '88vh', display: 'flex', flexDirection: 'column', gap: 12 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexShrink: 0 }}>
          <div style={{ fontSize: 15.5, fontWeight: 800 }}>Shapes &amp; Vectors</div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 30, fontSize: 11 }}
              onClick={() => svgUploadRef.current?.click()}
            >
              <Icon name="upload" size={12} />
              <span>Upload .SVG</span>
            </button>
            <button type="button" className="shots-pill-btn icon-only" style={{ height: 30, width: 30 }} aria-label="Close" onClick={onClose}>
              <Icon name="close" size={14} />
            </button>
          </div>
        </div>

        {/* W3 replace mode: picking here swaps the selected layer in place
            instead of adding a new one — say so, or the user expects a new
            layer and thinks the pick did nothing. */}
        {replaceMode && (
          <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--mockup-accent)', flexShrink: 0 }}>
            Replacing “{replaceName || 'selected layer'}” — your pick swaps it in place, nothing new is added.
          </div>
        )}

        {/* Navigation Tabs + Auto-Animation Style Picker */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
          <div className="shots-segmented" style={{ flex: '1 1 420px' }}>
            {[
              { id: 'shapes', label: 'Shapes & Clips' },
              { id: 'builtin', label: 'Hand-Drawn (Offline)' },
              { id: 'iconify', label: '200k+ SVGs' },
              { id: 'characters', label: 'Characters' },
              { id: 'saved', label: 'Saved Anims' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`shots-seg-btn ${tab === t.id ? 'active' : ''}`}
                style={{ fontSize: 11 }}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div style={{ minWidth: 174 }}>
              <StudioSelect
                compact
                ariaLabel="Animation Mode"
                value={animPreset}
                onChange={setAnimPreset}
                options={SVG_AUTO_ANIMATIONS.map((a) => ({ value: a.id, label: `Anim: ${a.label}` }))}
              />
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, cursor: 'pointer', whiteSpace: 'nowrap' }}>
              <input type="checkbox" checked={roughify} onChange={(e) => setRoughify(e.target.checked)} />
              <span>Rough Ink</span>
            </label>
          </div>
        </div>

        {/* TAB 1: FEATURE & CLIPPING SHAPES */}
        {tab === 'shapes' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
                {designSystem?.name || 'Flat Vector'}
              </span>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ height: 24, fontSize: 10.5 }}
                onClick={() => setShowAllStyles((v) => !v)}
              >
                {showAllStyles ? 'Project Style' : 'Show All 20'}
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(144px, 1fr))', gap: 8, alignContent: 'start' }}>
              {filteredShapes.map((sh) => (
                <button
                  key={sh.id}
                  type="button"
                  className="shots-well"
                  style={{ cursor: 'pointer', padding: '12px 10px', alignItems: 'center', textAlign: 'center', gap: 6 }}
                  onClick={() => {
                    onAddShape?.({ shapeId: sh.id, name: sh.name, animStyle: animPreset, roughify });
                    onClose();
                  }}
                >
                  <div
                    style={{
                      width: 60,
                      height: 52,
                      borderRadius: 9,
                      display: 'grid',
                      placeItems: 'center',
                      border: '1px solid var(--glass-border)',
                      ...TRANSPARENT_TILE_BG,
                    }}
                  >
                    <ShapeMiniPreview shapeId={sh.id} />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', width: '100%' }}>
                    {sh.name}
                  </div>
                  <div style={{ fontSize: 10, color: 'var(--primary-60)' }}>{sh.category}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: BUILT-IN OFFLINE HAND-DRAWN & VECTOR SVGS */}
        {tab === 'builtin' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(142px, 1fr))', gap: 8, overflowY: 'auto', alignContent: 'start', flex: 1 }}>
            {filteredBuiltins.map((item) => (
              <button
                key={item.id}
                type="button"
                className="shots-well"
                style={{ cursor: 'pointer', padding: 10, alignItems: 'center', gap: 6 }}
                onClick={() => {
                  onAddSvg?.({
                    svgXml: item.svgXml,
                    name: item.name,
                    sourceId: item.id,
                    animStyle: item.defaultAnim || animPreset,
                    roughify: roughify || item.designStyle === 'whiteboard',
                    showPenNib: sysId === 'whiteboard',
                    overrideColor: true,
                  });
                  onClose();
                }}
              >
                <div
                  style={{ width: 52, height: 52, color: 'var(--primary)', display: 'grid', placeItems: 'center' }}
                  dangerouslySetInnerHTML={{ __html: item.svgXml }}
                />
                <div style={{ fontSize: 11.5, fontWeight: 700, textAlign: 'center', color: 'var(--primary)' }}>{item.name}</div>
                <div style={{ fontSize: 9.5, color: 'var(--primary-60)' }}>{item.category}</div>
              </button>
            ))}
          </div>
        )}

        {/* TAB 3: LIVE 200,000+ ICONIFY SVG SEARCH */}
        {tab === 'iconify' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', flex: 1 }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <input
                className="insp-num-input"
                style={{ flex: 1, minWidth: 180, textAlign: 'left', padding: '7px 10px', fontSize: 12 }}
                placeholder="Search 200,000+ SVGs (arrow, rocket, user, chart, hand, sparkle)…"
                value={searchQ}
                onChange={(e) => setSearchQ(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') runOnlineSearch(searchQ, iconifyPrefix);
                }}
              />
              <div style={{ width: 178 }}>
                <StudioSelect
                  ariaLabel="SVG Pack Filter"
                  value={iconifyPrefix}
                  onChange={(val) => {
                    setIconifyPrefix(val);
                    runOnlineSearch(searchQ, val);
                  }}
                  options={[
                    { value: '', label: 'All 150+ SVG Packs' },
                    ...ICONIFY_SETS.map((s) => ({ value: s.prefix, label: `${s.label} (${s.prefix})` })),
                  ]}
                />
              </div>
              <button
                type="button"
                className="shots-pill-btn cta-white"
                style={{ height: 32, padding: '0 14px' }}
                onClick={() => runOnlineSearch(searchQ, iconifyPrefix)}
              >
                {loadingOnline ? 'Searching…' : 'Search'}
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(122px, 1fr))', gap: 8, alignContent: 'start' }}>
              {onlineItems.map((it) => (
                <button
                  key={it.id}
                  type="button"
                  disabled={busyId === it.id}
                  className="shots-well"
                  style={{ cursor: 'pointer', padding: 10, alignItems: 'center', gap: 6 }}
                  onClick={() => handlePickRemoteSvg(it)}
                >
                  {it.previewUrl ? (
                    <img
                      src={it.previewUrl}
                      alt={it.name}
                      style={{ width: 38, height: 38, objectFit: 'contain', filter: 'var(--svg-preview-filter, invert(0.88))' }}
                    />
                  ) : (
                    <div style={{ width: 38, height: 38 }} dangerouslySetInnerHTML={{ __html: it.svgXml || '' }} />
                  )}
                  <span style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--primary)', textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', width: '100%' }}>
                    {busyId === it.id ? 'Analyzing…' : it.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: TRANSPARENT HAND-DRAWN CHARACTERS (BUILT-IN OFFLINE + DICEBEAR V9 TRANSPARENT) */}
        {tab === 'characters' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, overflowY: 'auto', flex: 1 }}>
            <div style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
              <strong>100% Transparent Background Characters</strong> — place cleanly over any light, dark, or surface canvas with auto-contrast outlines!
            </div>

            {/* Built-In Instant Offline Transparent Characters */}
            <div className="shots-section-label" style={{ marginBottom: 0 }}>
              <span>Studio Hand-Drawn Characters (Instant Offline · Transparent)</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(126px, 1fr))', gap: 8 }}>
              {BUILTIN_SVGS.filter((item) => item.category === 'Characters').map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className="shots-well"
                  style={{ cursor: 'pointer', padding: 10, alignItems: 'center', gap: 6 }}
                  onClick={() => {
                    onAddSvg?.({
                      svgXml: item.svgXml,
                      name: item.name,
                      sourceId: item.id,
                      animStyle: item.defaultAnim || 'character-alive',
                      roughify: roughify || item.designStyle === 'whiteboard',
                      showPenNib: sysId === 'whiteboard',
                      overrideColor: true,
                    });
                    onClose();
                  }}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 10,
                      border: '1px solid var(--glass-border)',
                      color: 'var(--primary)',
                      display: 'grid',
                      placeItems: 'center',
                      padding: 6,
                      ...TRANSPARENT_TILE_BG,
                    }}
                    dangerouslySetInnerHTML={{ __html: item.svgXml }}
                  />
                  <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--primary)', textAlign: 'center' }}>{item.name}</span>
                </button>
              ))}
            </div>

            {/* Live DiceBear v9 Transparent Character Generator */}
            <div className="shots-section-label" style={{ marginBottom: 0, marginTop: 4 }}>
              <span>Infinite SVG Character Generator (Transparent · Online)</span>
            </div>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
              {CHARACTER_STYLES.map((cs) => (
                <button
                  key={cs.id}
                  type="button"
                  className={`shots-pill-btn ${charStyle === cs.id ? 'active' : ''}`}
                  style={{ height: 28, fontSize: 11 }}
                  onClick={() => setCharStyle(cs.id)}
                >
                  {cs.name}
                </button>
              ))}
              <button
                type="button"
                className="shots-pill-btn cta-white"
                style={{ height: 28, fontSize: 11, marginLeft: 'auto' }}
                onClick={() => setCharSeed(`seed-${Math.random().toString(36).slice(2, 6)}`)}
              >
                Shuffle
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(126px, 1fr))', gap: 8, alignContent: 'start' }}>
              {characterItems.map((ch) => (
                <button
                  key={ch.id}
                  type="button"
                  disabled={busyId === ch.id}
                  className="shots-well"
                  style={{ cursor: 'pointer', padding: 10, alignItems: 'center', gap: 6 }}
                  onClick={() => handlePickRemoteSvg(ch)}
                >
                  <div
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: 10,
                      border: '1px solid var(--glass-border)',
                      display: 'grid',
                      placeItems: 'center',
                      overflow: 'hidden',
                      ...TRANSPARENT_TILE_BG,
                    }}
                  >
                    <img
                      src={ch.previewUrl}
                      alt={ch.name}
                      style={{ width: 62, height: 62, objectFit: 'contain' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        if (e.currentTarget.nextElementSibling) e.currentTarget.nextElementSibling.style.display = 'flex';
                      }}
                    />
                    <div style={{ display: 'none', width: 62, height: 62, alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
                      <svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="24" cy="14" r="7" />
                        <path d="M12 40 C12 28 36 28 36 40" />
                      </svg>
                    </div>
                  </div>
                  <span style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--primary)' }}>
                    {busyId === ch.id ? 'Loading…' : ch.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: USER SAVED ANIMATIONS VAULT */}
        {tab === 'saved' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, overflowY: 'auto', flex: 1 }}>
            {savedAssets.length === 0 ? (
              <div style={{ padding: 28, textAlign: 'center', color: 'var(--primary-60)', fontSize: 12.5 }}>
                No saved animations yet. Select any animated SVG, Shape, or Drawn Path on canvas and click <strong>Save Anim</strong> to store it here forever!
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(165px, 1fr))', gap: 8, alignContent: 'start' }}>
                {savedAssets.map((sa) => (
                  <div key={sa.id} className="shots-well" style={{ padding: 10, gap: 6 }}>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{sa.name}</div>
                    <div style={{ fontSize: 10, color: 'var(--primary-60)' }}>
                      {sa.kind.toUpperCase()} · {sa.payload?.animStyle || 'animated'}
                    </div>
                    <div style={{ display: 'flex', gap: 6, marginTop: 4 }}>
                      <button
                        type="button"
                        className="shots-pill-btn cta-white"
                        style={{ flex: 1, height: 26, fontSize: 10.5 }}
                        onClick={() => {
                          onAddSavedAsset?.(sa.payload);
                          onClose();
                        }}
                      >
                        Insert
                      </button>
                      <button
                        type="button"
                        className="shots-pill-btn icon-only"
                        style={{ height: 26, width: 26, color: 'var(--danger)' }}
                        onClick={async () => {
                          await deleteSavedMotionAsset(sa.id);
                          setSavedAssets((cur) => cur.filter((x) => x.id !== sa.id));
                        }}
                      >
                        <Icon name="trash" size={11} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
