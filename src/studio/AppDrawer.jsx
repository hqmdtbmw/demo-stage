import React, { useEffect, useMemo, useRef, useState } from 'react';
import db from '../data/db.json';
import { ALL_TEMPLATES, CLIP_TEMPLATES, FULL_TEMPLATES } from '../data/templatesCatalog';
import { UNIFIED_BACKGROUNDS } from '../data/shotsPresets';
import { FONT_OPTIONS } from '../design-system/tokens';
import { DeviceSilhouette, Icon, LvnLogoMark } from '../design-system/components/Icons';
import { ColorField, ToggleSwitch } from '../design-system/components/StudioPrimitives';
import StudioSelect from '../design-system/components/StudioSelect';
import { getWallpaperDataUrl } from './proceduralTextures';
import { formatRelativeTime } from './projectStore';
import { createBrandKit, registerBrandCustomFont } from './brandKitStore';
import { getResolvedVaultUrlSync, saveMediaToVault } from './storageEngine';

const DEVICE_MAP = Object.fromEntries(db.devices.map((d) => [d.id, d]));

function MiniTemplateThumb({ item }) {
  if (item.previewImage) {
    return (
      <div
        className="dash-card-thumb"
        style={{
          background: '#03286A',
          overflow: 'hidden',
          padding: 0,
        }}
      >
        <img
          src={item.previewImage}
          alt={item.name}
          loading="lazy"
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 35%',
            display: 'block',
          }}
        />
        {item.badge && (
          <span
            style={{
              position: 'absolute',
              top: 8,
              right: 8,
              padding: '2px 7px',
              borderRadius: 99,
              background: 'rgba(1,20,58,0.88)',
              color: '#FFCE14',
              fontSize: 9.5,
              fontWeight: 700,
            }}
          >
            {item.badge}
          </span>
        )}
      </div>
    );
  }
  const slide = item.slides ? item.slides[0] : item;
  const firstDev = slide.devices?.[0];
  const spec = DEVICE_MAP[firstDev?.deviceId] || db.devices[0];
  const bg = slide.background || { type: 'color', color: '#FFFFFF' };
  const isFlat = bg.type === 'color' || bg.type === 'surface';
  const bgStyle =
    bg.type === 'image'
      ? {
          backgroundImage: `url(${getWallpaperDataUrl(bg.wallpaperId || 'shots-coral-violet', 280, 170)})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }
      : { background: bg.color || '#FFFFFF' };

  return (
    <div className="dash-card-thumb" style={bgStyle}>
      <div
        style={{
          transform: 'perspective(360px) rotateY(-12deg) rotateX(6deg)',
          filter: isFlat ? 'none' : 'drop-shadow(0 10px 16px rgba(0,0,0,0.4))',
        }}
      >
        <DeviceSilhouette spec={spec} size={64} />
      </div>
      {item.badge && (
        <span
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            padding: '2px 7px',
            borderRadius: 99,
            background: 'rgba(10,10,12,0.82)',
            color: '#fff',
            fontSize: 9.5,
            fontWeight: 700,
          }}
        >
          {item.badge}
        </span>
      )}
    </div>
  );
}

function getTemplateDesignStyle(tpl) {
  if (tpl.designStyle) return tpl.designStyle;
  if (tpl.background?.type === 'surface') return 'minimal-flat';
  if (tpl.background?.type === 'color' && !tpl.background?.fade) return 'minimal-flat';
  return 'gradient-cinema';
}

export default function AppDrawer({
  initialTab = 'projects',
  projects,
  activeProjectId,
  activeDesignSystemId = 'minimal-flat',
  assets,
  brandKits = [],
  appearance,
  resolvedTheme = 'dark',
  onClose,
  onOpenProject,
  onNewBlankShot,
  onCreateFromTemplate,
  onDuplicateProject,
  onDeleteProject,
  onUploadAssets,
  onApplyAssetToScreen,
  onDeleteAsset,
  onSaveBrandKit,
  onDeleteBrandKit,
  onApplyBrandKit,
  onImportProjectFile,
  onExportProjectJson,
  onUpdateAppearance,
  onNotify,
}) {
  const [tab, setTab] = useState(initialTab);
  const [query, setQuery] = useState('');
  const [tplStyleFilter, setTplStyleFilter] = useState('All Styles');
  const [tplFilter, setTplFilter] = useState('All');
  const [assetTab, setAssetTab] = useState('All');
  const [editingKit, setEditingKit] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const assetInputRef = useRef(null);
  const importInputRef = useRef(null);
  const fontInputRef = useRef(null);

  const filteredTemplates = useMemo(() => {
    const q = query.trim().toLowerCase();
    const pool =
      tplFilter === 'FirstBank 3D'
        ? ALL_TEMPLATES.filter((t) => t.pack === 'firstbank-3d')
        : tplFilter === 'Full Promos'
          ? FULL_TEMPLATES
          : tplFilter === 'All'
            ? ALL_TEMPLATES
            : CLIP_TEMPLATES.filter((t) => t.deviceType === tplFilter);
    return pool.filter((t) => {
      if (q && !t.name.toLowerCase().includes(q)) return false;
      const ds = getTemplateDesignStyle(t);
      if (tplStyleFilter === 'Minimal Flat') return ds === 'minimal-flat' || ds === 'swiss-editorial';
      if (tplStyleFilter === 'Brutalist & Tech') return ds === 'brutalist' || ds === 'tech-graphics';
      if (tplStyleFilter === 'Whiteboard') return ds === 'whiteboard' || ds === 'playful';
      if (tplStyleFilter === 'Gradients') return ds === 'gradient-cinema';
      return true;
    });
  }, [tplFilter, tplStyleFilter, query]);

  const filteredAssets = useMemo(() => {
    if (assetTab === 'Images') return assets.filter((a) => a.kind === 'image');
    if (assetTab === 'Videos') return assets.filter((a) => a.kind === 'video');
    if (assetTab === 'Exports') return assets.filter((a) => a.kind === 'export');
    return assets;
  }, [assets, assetTab]);

  return (
    <div className="drawer-backdrop" onClick={onClose}>
      <input
        ref={assetInputRef}
        type="file"
        accept="image/*,video/*"
        multiple
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.length) onUploadAssets(Array.from(e.target.files));
          e.target.value = '';
        }}
      />
      <input
        ref={importInputRef}
        type="file"
        accept=".zip,.json,.lvnrotate.json"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0]) {
            onImportProjectFile(e.target.files[0]);
            onClose();
          }
          e.target.value = '';
        }}
      />

      <div className="drawer-shell" onClick={(e) => e.stopPropagation()}>
        <nav className="drawer-rail" aria-label="App workspace menu">
          <div style={{ marginBottom: 10 }}>
            <LvnLogoMark size={28} />
          </div>
          {[
            { id: 'projects', label: 'Shots', icon: 'folder' },
            { id: 'templates', label: 'Templates', icon: 'grid' },
            { id: 'brandkits', label: 'Brands', icon: 'palette' },
            { id: 'assets', label: 'Assets', icon: 'image' },
            { id: 'settings', label: 'Settings', icon: 'settings' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              className={`drawer-rail-btn ${tab === item.id ? 'active' : ''}`}
              onClick={() => setTab(item.id)}
            >
              <Icon name={item.icon} size={18} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="drawer-content">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
                {tab === 'projects'
                  ? 'Your DemoPage Shots'
                  : tab === 'templates'
                    ? `Ready-Made Templates (${filteredTemplates.length} of ${ALL_TEMPLATES.length})`
                    : tab === 'brandkits'
                      ? 'Brand Kit Vault'
                      : tab === 'assets'
                        ? 'Local Binary Media Vault'
                        : 'Appearance & Studio Settings'}
              </h2>
              <div style={{ fontSize: 12, color: 'var(--primary-60)', marginTop: 2 }}>
                {tab === 'projects'
                  ? 'All shots & 3D timeline projects saved locally — zero cloud login needed.'
                  : tab === 'templates'
                    ? `${CLIP_TEMPLATES.length} animated Clip Templates + ${FULL_TEMPLATES.length} Full Multi-Track Promo Reels.`
                    : tab === 'brandkits'
                      ? 'Save logos, palettes, URLs & custom fonts — rebrand any demo reel in 1 click.'
                      : tab === 'assets'
                        ? 'Stored in IndexedDB + local disk vault — click any item to apply to screen.'
                        : 'System, Light & Dark themes, glass transparency, and pro NLE shortcuts.'}
              </div>
            </div>
            <button type="button" className="shots-pill-btn icon-only" onClick={onClose} aria-label="Close drawer">
              <Icon name="close" size={16} />
            </button>
          </div>

          {tab === 'projects' && (
            <>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
                <button
                  type="button"
                  className="shots-pill-btn accent-grad"
                  onClick={() => {
                    onNewBlankShot();
                    onClose();
                  }}
                >
                  <Icon name="plus" size={14} />
                  <span>New Blank Shot</span>
                </button>
                <button type="button" className="shots-pill-btn" onClick={() => importInputRef.current?.click()}>
                  <Icon name="upload" size={14} />
                  <span>Import Project</span>
                </button>
                <button type="button" className="shots-pill-btn" onClick={onExportProjectJson}>
                  <Icon name="download" size={14} />
                  <span>Backup Active Shot</span>
                </button>
              </div>

              <div className="dash-cards-grid">
                {projects.map((p) => (
                  <div
                    key={p.id}
                    className="dash-project-card"
                    style={p.id === activeProjectId ? { borderColor: 'var(--primary)' } : {}}
                    onClick={() => {
                      onOpenProject(p.id);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <MiniTemplateThumb item={p} />
                    <div className="dash-card-body">
                      <div style={{ minWidth: 0 }}>
                        <div className="dash-card-title">{p.name}</div>
                        <div className="dash-card-sub">
                          {p.mode === 'timeline' ? '3D Timeline' : 'Mockup'} · {p.slides?.length || 1} slide(s) ·{' '}
                          {formatRelativeTime(p.updatedAt)}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 2 }} onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="icon-btn-xs"
                          title="Duplicate"
                          onClick={() => onDuplicateProject(p.id)}
                        >
                          <Icon name="copy" size={13} />
                        </button>
                        {projects.length > 1 && (
                          <button
                            type="button"
                            className="icon-btn-xs"
                            title="Delete"
                            onClick={() => onDeleteProject(p.id)}
                          >
                            <Icon name="trash" size={13} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'templates' && (
            <>
              <div className="dash-search-bar">
                <Icon name="search" size={15} />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={`Search ${ALL_TEMPLATES.length} ready-made flat & gradient templates…`}
                />
              </div>

              <div className="dash-tabs-row" style={{ marginBottom: 6 }}>
                {['Minimal Flat', 'Brutalist & Tech', 'Whiteboard', 'Gradients', 'All Styles'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    className={`dash-tab-pill ${tplStyleFilter === st ? 'active' : ''}`}
                    onClick={() => setTplStyleFilter(st)}
                  >
                    {st}
                  </button>
                ))}
              </div>

              <div className="dash-tabs-row">
                {['All', 'FirstBank 3D', 'Full Promos', 'Phone', 'Laptop', 'Tablet', 'Monitor', 'Watch', 'Universal'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`dash-tab-pill ${tplFilter === cat ? 'active' : ''}`}
                    onClick={() => setTplFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="dash-cards-grid">
                {filteredTemplates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="dash-project-card"
                    onClick={() => {
                      onCreateFromTemplate(tpl.id);
                      onClose();
                    }}
                    role="button"
                    tabIndex={0}
                  >
                    <MiniTemplateThumb item={tpl} />
                    <div className="dash-card-body">
                      <div style={{ minWidth: 0 }}>
                        <div className="dash-card-title">{tpl.name}</div>
                        <div className="dash-card-sub">
                          {tpl.deviceType} · {tpl.movements?.slice(0, 2).join(', ')} · {tpl.duration}s
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'brandkits' && (
            <>
              <input
                ref={fontInputRef}
                type="file"
                accept=".woff2,.ttf,.otf"
                style={{ display: 'none' }}
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (file && editingKit) {
                    const saved = await saveMediaToVault(file, file.name);
                    const famName = file.name.replace(/\.[^.]+$/, '').replace(/[^a-zA-Z0-9 ]/g, '').trim() || 'CustomBrandFont';
                    await registerBrandCustomFont(famName, saved.vaultUri);
                    setEditingKit((k) => ({ ...k, customFontName: famName, customFontUrl: saved.vaultUri, fontFamily: famName }));
                    onNotify?.(`Loaded custom brand font: ${famName}`);
                  }
                  e.target.value = '';
                }}
              />

              <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
                <button
                  type="button"
                  className="shots-pill-btn accent-grad"
                  onClick={() => setEditingKit(createBrandKit())}
                >
                  <Icon name="plus" size={14} />
                  <span>New Brand Kit</span>
                </button>
              </div>

              {editingKit && (
                <div className="shots-well" style={{ marginBottom: 18, padding: 14, gap: 10 }}>
                  <div className="shots-section-label">Edit Brand Kit</div>
                  <div className="insp-grid-3">
                    <input
                      className="insp-num-input"
                      style={{ textAlign: 'left', padding: '7px 10px' }}
                      placeholder="Kit Name"
                      value={editingKit.name}
                      onChange={(e) => setEditingKit({ ...editingKit, name: e.target.value })}
                    />
                    <input
                      className="insp-num-input"
                      style={{ textAlign: 'left', padding: '7px 10px' }}
                      placeholder="Brand Name"
                      value={editingKit.brandName}
                      onChange={(e) => setEditingKit({ ...editingKit, brandName: e.target.value })}
                    />
                    <input
                      className="insp-num-input"
                      style={{ textAlign: 'left', padding: '7px 10px' }}
                      placeholder="Website URL"
                      value={editingKit.websiteUrl}
                      onChange={(e) => setEditingKit({ ...editingKit, websiteUrl: e.target.value })}
                    />
                  </div>
                  <div className="insp-grid-3">
                    <div>
                      <div className="insp-label" style={{ marginBottom: 4 }}>Primary Accent</div>
                      <ColorField value={editingKit.primaryColor} onChange={(v) => setEditingKit({ ...editingKit, primaryColor: v })} />
                    </div>
                    <div>
                      <div className="insp-label" style={{ marginBottom: 4 }}>Metric Accent</div>
                      <ColorField value={editingKit.accentColor} onChange={(v) => setEditingKit({ ...editingKit, accentColor: v })} />
                    </div>
                    <div>
                      <div className="insp-label" style={{ marginBottom: 4 }}>Signature Backdrop</div>
                      <StudioSelect
                        ariaLabel="Signature Backdrop"
                        value={editingKit.wallpaperId}
                        onChange={(v) => setEditingKit({ ...editingKit, wallpaperId: v })}
                        options={UNIFIED_BACKGROUNDS.map((wp) => ({ value: wp.id, label: wp.name }))}
                      />
                    </div>
                  </div>
                  <div className="insp-grid-2">
                    <StudioSelect
                      ariaLabel="Brand Font Family"
                      value={editingKit.fontFamily}
                      onChange={(v) => setEditingKit({ ...editingKit, fontFamily: v, customFontName: null })}
                      options={[
                        ...FONT_OPTIONS.map((f) => ({ value: f.id, label: f.label })),
                        ...(editingKit.customFontName ? [{ value: editingKit.customFontName, label: `${editingKit.customFontName} (Custom)` }] : []),
                      ]}
                    />
                    <button type="button" className="shots-pill-btn" onClick={() => fontInputRef.current?.click()}>
                      <Icon name="upload" size={13} />
                      <span>{editingKit.customFontName ? `Font: ${editingKit.customFontName}` : 'Upload Custom Font (.woff2/.ttf)'}</span>
                    </button>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button type="button" className="shots-pill-btn" onClick={() => setEditingKit(null)}>
                      Cancel
                    </button>
                    <button
                      type="button"
                      className="shots-pill-btn cta-white"
                      onClick={() => {
                        onSaveBrandKit?.(editingKit);
                        setEditingKit(null);
                      }}
                    >
                      Save Brand Kit
                    </button>
                  </div>
                </div>
              )}

              <div className="dash-cards-grid">
                {brandKits.map((bk) => (
                  <div key={bk.id} className="dash-project-card" style={{ cursor: 'default' }}>
                    <div
                      className="dash-card-thumb"
                      style={{
                        backgroundImage: `url(${getWallpaperDataUrl(bk.wallpaperId || 'shots-coral-violet', 280, 150)})`,
                        backgroundSize: 'cover',
                        flexDirection: 'column',
                        gap: 6,
                      }}
                    >
                      <div style={{ fontWeight: 800, fontSize: 18, color: '#ffffff', textShadow: '0 2px 10px rgba(0,0,0,0.65)', fontFamily: bk.fontFamily }}>
                        {bk.brandName}
                      </div>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <span style={{ width: 16, height: 16, borderRadius: 99, background: bk.primaryColor, border: '2px solid #fff' }} />
                        <span style={{ width: 16, height: 16, borderRadius: 99, background: bk.accentColor, border: '2px solid #fff' }} />
                      </div>
                    </div>
                    <div className="dash-card-body">
                      <div style={{ minWidth: 0 }}>
                        <div className="dash-card-title">{bk.name}</div>
                        <div className="dash-card-sub">{bk.websiteUrl} · {bk.customFontName || bk.fontFamily}</div>
                      </div>
                      <div style={{ display: 'flex', gap: 4 }}>
                        <button
                          type="button"
                          className="shots-pill-btn cta-white"
                          style={{ height: 26, fontSize: 10.5, padding: '0 9px' }}
                          onClick={() => {
                            onApplyBrandKit?.(bk);
                            onClose();
                          }}
                        >
                          Apply
                        </button>
                        <button type="button" className="icon-btn-xs" title="Edit Kit" onClick={() => setEditingKit({ ...bk })}>
                          <Icon name="settings" size={12} />
                        </button>
                        {brandKits.length > 1 && (
                          <button type="button" className="icon-btn-xs" title="Delete Kit" onClick={() => onDeleteBrandKit?.(bk.id)}>
                            <Icon name="trash" size={12} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {tab === 'assets' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div className="dash-tabs-row" style={{ marginBottom: 0 }}>
                  {['All', 'Images', 'Videos', 'Exports'].map((at) => (
                    <button
                      key={at}
                      type="button"
                      className={`dash-tab-pill ${assetTab === at ? 'active' : ''}`}
                      onClick={() => setAssetTab(at)}
                    >
                      {at}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="shots-pill-btn cta-white"
                  onClick={() => assetInputRef.current?.click()}
                >
                  <Icon name="upload" size={14} />
                  <span>Upload Media</span>
                </button>
              </div>

              {filteredAssets.length === 0 ? (
                <div className="shots-well" style={{ alignItems: 'center', padding: '44px 20px', textAlign: 'center' }}>
                  <div style={{ fontWeight: 700, fontSize: 14 }}>No assets in {assetTab} yet</div>
                  <div style={{ fontSize: 12, color: 'var(--primary-60)', marginBottom: 8 }}>
                    Upload screenshots, app recordings, logos, or export a shot to populate your local library.
                  </div>
                  <button
                    type="button"
                    className="shots-pill-btn cta-white"
                    onClick={() => assetInputRef.current?.click()}
                  >
                    <Icon name="upload" size={14} />
                    <span>Upload Images or Videos</span>
                  </button>
                </div>
              ) : (
                <div className="dash-cards-grid">
                  {filteredAssets.map((a) => (
                    <div
                      key={a.id}
                      className="dash-project-card"
                      onClick={() => {
                        if (a.kind !== 'export') {
                          onApplyAssetToScreen(a);
                          onClose();
                        }
                      }}
                    >
                      <div className="dash-card-thumb" style={{ background: '#0e0e11' }}>
                        {a.kind === 'video' ? (
                          <video src={getResolvedVaultUrlSync(a.url)} muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        ) : (
                          <img src={getResolvedVaultUrlSync(a.url)} alt={a.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        )}
                      </div>
                      <div className="dash-card-body">
                        <div style={{ minWidth: 0 }}>
                          <div className="dash-card-title">{a.name}</div>
                          <div className="dash-card-sub">{a.kind.toUpperCase()}</div>
                        </div>
                        <button
                          type="button"
                          className="icon-btn-xs"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteAsset(a.id);
                          }}
                        >
                          <Icon name="trash" size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {tab === 'settings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14, maxWidth: 480 }}>
              <div
                style={{
                  borderRadius: 18,
                  padding: 18,
                  background: 'var(--btn-cta-bg)',
                  color: 'var(--btn-cta-ink)',
                }}
              >
                <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 4 }}>DemoPage · Minimalist Motion Studio</div>
                <div style={{ fontSize: 12.5, opacity: 0.9 }}>
                  Zero-Shadow Flat-First Design Systems, WCAG Local Auto-Contrast, 200k+ SVG &amp; Character Auto-Animator, 8-Handle Canvas, Draw-to-Animate, Smart Zoom, and Deterministic 4K/60fps Export — 100% local.
                </div>
              </div>

              <div className="shots-well">
                <div className="shots-section-label" style={{ marginBottom: 4 }}>
                  <span>Theme</span>
                  <span style={{ fontSize: 10.5, color: 'var(--primary-60)' }}>
                    Active: {resolvedTheme === 'light' ? 'Light Studio' : 'Dark Studio'}
                  </span>
                </div>
                <div className="shots-segmented">
                  {[
                    { id: 'system', label: 'System (Auto)' },
                    { id: 'light', label: 'Light' },
                    { id: 'dark', label: 'Dark' },
                  ].map((th) => (
                    <button
                      key={th.id}
                      type="button"
                      className={`shots-seg-btn ${appearance.theme === th.id ? 'active' : ''}`}
                      onClick={() => onUpdateAppearance({ theme: th.id })}
                    >
                      {th.label}
                    </button>
                  ))}
                </div>

                <div className="insp-row" style={{ marginTop: 6 }}>
                  <div>
                    <div style={{ fontSize: 12.5, fontWeight: 600 }}>Reduce transparency</div>
                    <div style={{ fontSize: 11, color: 'var(--primary-60)' }}>Keeps glass blur minimal for ultra-fast editing</div>
                  </div>
                  <ToggleSwitch
                    checked={!appearance.transparency}
                    onChange={(v) => onUpdateAppearance({ transparency: !v })}
                  />
                </div>
              </div>

              <div className="shots-well">
                <div className="shots-section-label">Keyboard Shortcuts</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '6px 12px', fontSize: 12 }}>
                  <span>Play / Pause Timeline</span><code>Space</code>
                  <span>Nudge Playhead ±0.1s</span><code>← / →</code>
                  <span>Razor Split Clip / Layer at Playhead</span><code>B</code>
                  <span>Add Beat Marker</span><code>M</code>
                  <span>Duplicate Selected Layer</span><code>Ctrl + D</code>
                  <span>Mark Smart Zoom (Recording)</span><code>Ctrl + Shift + M</code>
                  <span>Command Palette</span><code>Ctrl + K</code>
                  <span>Undo / Redo</span><code>Ctrl + Z / Shift + Z</code>
                  <span>Paste Screenshot onto Device</span><code>Ctrl + V</code>
                  <span>Toggle Full-Screen Focus</span><code>F</code>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
