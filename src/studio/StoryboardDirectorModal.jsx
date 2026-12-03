import React, { useState } from 'react';
import { Icon } from '../design-system/components/Icons';
import { ToggleSwitch } from '../design-system/components/StudioPrimitives';
import StudioSelect from '../design-system/components/StudioSelect';
import { buildDirectorStoryboard, DIRECTOR_ARCHETYPES, splitScriptIntoBeats } from './directorEngine';

const ARCHETYPE_ICONS = {
  'saas-launch': 'sparkles',
  'mobile-showcase': 'smartphone',
  'feature-spotlight': 'wand',
  'kinetic-stomp': 'type',
};

/**
 * Script-to-Demo Director Modal — Visual-first, zero prose clutter.
 */
export default function StoryboardDirectorModal({
  projectName,
  brandKits = [],
  assets = [],
  activeDevice,
  onApplyStoryboard,
  onClose,
}) {
  const [archetypeId, setArchetypeId] = useState('saas-launch');
  const [brandKitId, setBrandKitId] = useState(brandKits[0]?.id || '');
  const [brandName, setBrandName] = useState(brandKits[0]?.brandName || projectName || 'LvnRotate');
  const [script, setScript] = useState(DIRECTOR_ARCHETYPES[0].defaultScript);
  const [includeCaptions, setIncludeCaptions] = useState(true);
  const [includeChapterHud, setIncludeChapterHud] = useState(false);
  const [includeAutoSfx, setIncludeAutoSfx] = useState(true);

  const selectedKit = brandKits.find((k) => k.id === brandKitId) || null;
  const beats = splitScriptIntoBeats(script);
  const usableMedia = (assets || []).filter((a) => a.kind === 'image' || a.kind === 'video');

  const handleSelectArchetype = (id) => {
    setArchetypeId(id);
    const arch = DIRECTOR_ARCHETYPES.find((a) => a.id === id);
    if (arch) setScript(arch.defaultScript);
  };

  const handleGenerate = () => {
    const result = buildDirectorStoryboard({
      archetypeId,
      script,
      brandName,
      brandKit: selectedKit,
      mediaItems: usableMedia,
      includeCaptions,
      includeChapterHud,
      activeDevice,
    });
    onApplyStoryboard({ ...result, autoSfx: includeAutoSfx });
    onClose();
  };

  const kitOptions = [
    { value: '', label: 'Default Style' },
    ...brandKits.map((bk) => ({ value: bk.id, label: `${bk.name} · ${bk.brandName}` })),
  ];

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 580 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="wand" size={16} />
            <h3 className="modal-title">Director</h3>
          </div>
          <button type="button" className="shots-pill-btn icon-only" onClick={onClose} aria-label="Close">
            <Icon name="close" size={15} />
          </button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* Visual Style Grid */}
          <div>
            <div className="shots-section-label">Style</div>
            <div className="insp-grid-2" style={{ gap: 8 }}>
              {DIRECTOR_ARCHETYPES.map((arch) => {
                const active = archetypeId === arch.id;
                return (
                  <button
                    key={arch.id}
                    type="button"
                    className={`shots-well ${active ? 'director-card-active' : ''}`}
                    style={{
                      textAlign: 'left',
                      cursor: 'pointer',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      background: active ? 'var(--panel-active)' : 'var(--panel-dim)',
                    }}
                    onClick={() => handleSelectArchetype(arch.id)}
                  >
                    <div
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: 10,
                        background: active ? 'var(--primary)' : 'var(--btn-bg)',
                        color: active ? 'var(--secondary)' : 'var(--primary)',
                        border: '1px solid var(--glass-border)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      <Icon name={ARCHETYPE_ICONS[arch.id] || 'sparkles'} size={15} />
                    </div>
                    <strong style={{ fontSize: 12.5, color: 'var(--primary)' }}>{arch.name}</strong>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="insp-grid-2" style={{ gap: 8 }}>
            <div>
              <div className="shots-section-label">Brand</div>
              <StudioSelect
                value={brandKitId}
                options={kitOptions}
                ariaLabel="Brand Kit"
                onChange={(val) => {
                  setBrandKitId(val);
                  const k = brandKits.find((b) => b.id === val);
                  if (k) setBrandName(k.brandName);
                }}
              />
            </div>
            <div>
              <div className="shots-section-label">Title</div>
              <input
                className="insp-num-input"
                style={{ textAlign: 'left', padding: '7px 10px', height: 32 }}
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Product name"
              />
            </div>
          </div>

          <div>
            <div className="shots-section-label">
              <span>Lines</span>
              <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)' }}>{beats.length} slides</span>
            </div>
            <textarea
              className="insp-textarea"
              style={{ minHeight: 96, fontSize: 12.5, lineHeight: 1.5 }}
              value={script}
              onChange={(e) => setScript(e.target.value)}
              placeholder="One scene per line…"
            />
          </div>

          <div className="shots-well" style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '8px 12px' }}>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 600 }}>
              <span>Captions</span>
              <ToggleSwitch checked={includeCaptions} onChange={setIncludeCaptions} />
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 600 }}>
              <span>Progress</span>
              <ToggleSwitch checked={includeChapterHud} onChange={setIncludeChapterHud} />
            </label>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 600 }}>
              <span>SFX</span>
              <ToggleSwitch checked={includeAutoSfx} onChange={setIncludeAutoSfx} />
            </label>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--primary-60)' }}>
              {usableMedia.length > 0 ? `${usableMedia.length} media linked` : ''}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="shots-pill-btn" onClick={onClose}>
                Cancel
              </button>
              <button type="button" className="shots-pill-btn cta-white" style={{ height: 34, padding: '0 16px' }} onClick={handleGenerate}>
                <Icon name="wand" size={13} />
                <span>Generate ({beats.length})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
