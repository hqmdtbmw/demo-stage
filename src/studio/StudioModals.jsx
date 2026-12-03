import React, { useMemo, useState } from 'react';
import db from '../data/db.json';
import { UNIFIED_BACKGROUNDS } from '../data/shotsPresets';
import { DeviceSilhouette, Icon, LvnLogoMark } from '../design-system/components/Icons';
import { getWallpaperDataUrl } from './proceduralTextures';

export function DevicePickerModal({ title = 'Choose Device', onSelect, onClose }) {
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('All');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return db.devices.filter((d) => {
      if (tab !== 'All' && d.type !== tab) return false;
      if (q && !d.name.toLowerCase().includes(q) && !d.brand.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, tab]);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 710 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button type="button" className="icon-btn-xs" onClick={onClose} aria-label="Close modal">
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="modal-body">
          <div className="dash-search-bar">
            <Icon name="search" size={15} />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Screenshot, Browser, iPhone, MacBook, Watch…"
            />
          </div>
          <div className="dash-tabs-row">
            {['All', 'Essentials', 'Phone', 'Tablet', 'Laptop', 'Monitor', 'Watch', 'Universal'].map((t) => (
              <button
                key={t}
                type="button"
                className={`dash-tab-pill ${tab === t ? 'active' : ''}`}
                onClick={() => setTab(t)}
              >
                {t}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            {items.map((spec) => (
              <button
                key={spec.id}
                type="button"
                className="dash-device-card"
                onClick={() => onSelect(spec.id)}
              >
                <DeviceSilhouette spec={spec} size={58} />
                <div style={{ fontWeight: 600, fontSize: 12.5, textAlign: 'center' }}>{spec.name}</div>
                <div style={{ fontSize: 10.5, color: 'var(--primary-60)' }}>
                  {spec.isScreenshot
                    ? '10 Glass & Bezel Styles'
                    : spec.isBrowser
                      ? 'Safari · Chrome · Arc'
                      : `${spec.screenW} × ${spec.screenH}`}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function WallpaperPickerModal({ activeId, onSelect, onClose }) {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');

  const list = UNIFIED_BACKGROUNDS.filter((w) => {
    if (cat !== 'All' && w.category !== cat) return false;
    return w.name.toLowerCase().includes(query.trim().toLowerCase());
  });

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 700 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Unified Background Gallery ({UNIFIED_BACKGROUNDS.length})</h3>
          <button type="button" className="icon-btn-xs" onClick={onClose} aria-label="Close modal">
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="modal-body">
          <div className="dash-search-bar">
            <Icon name="search" size={15} />
            <input autoFocus value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search backgrounds" />
          </div>
          <div className="dash-tabs-row">
            {['All', 'Gradient', 'Cosmic', 'Mystic', 'Radiant', 'Studio'].map((c) => (
              <button
                key={c}
                type="button"
                className={`dash-tab-pill ${cat === c ? 'active' : ''}`}
                onClick={() => setCat(c)}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 10 }}>
            {list.map((wp) => (
              <button
                key={wp.id}
                type="button"
                onClick={() => onSelect(wp.id)}
                style={{
                  borderRadius: 13,
                  overflow: 'hidden',
                  border: activeId === wp.id ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                  background: 'var(--panel-dim)',
                  padding: 0,
                  textAlign: 'left',
                }}
              >
                <img
                  src={getWallpaperDataUrl(wp.id, 240, 140)}
                  alt={wp.name}
                  style={{ width: '100%', height: 86, objectFit: 'cover', display: 'block' }}
                />
                <div style={{ padding: '6px 8px', fontSize: 11, fontWeight: 600 }}>{wp.name}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function EnvironmentPickerModal({ activeId, onSelect, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 620 }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title">Studio Lighting Environments</h3>
          <button type="button" className="icon-btn-xs" onClick={onClose} aria-label="Close modal">
            <Icon name="close" size={16} />
          </button>
        </div>
        <div className="modal-body">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 10 }}>
            {db.environments.map((env) => (
              <button
                key={env.id}
                type="button"
                onClick={() => onSelect(env.id)}
                style={{
                  height: 82,
                  borderRadius: 13,
                  background: `linear-gradient(180deg, ${env.top} 0%, ${env.mid} 55%, ${env.bot} 100%)`,
                  border: activeId === env.id ? '2px solid var(--primary)' : '1px solid var(--glass-border)',
                  display: 'flex',
                  alignItems: 'flex-end',
                  padding: 10,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 12, color: '#fff', textShadow: '0 1px 4px rgba(0,0,0,0.9)' }}>
                  {env.label}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function CommandPaletteModal({ commands, onClose }) {
  const [query, setQuery] = useState('');
  const filtered = commands.filter((c) => c.label.toLowerCase().includes(query.trim().toLowerCase()));

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" style={{ width: 490 }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '14px 16px', borderBottom: '1px solid var(--glass-border)' }}>
          <LvnLogoMark size={20} />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search LvnRotate commands…"
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              color: 'var(--primary)',
              fontSize: 14,
            }}
          />
          <span style={{ fontSize: 11, color: 'var(--primary-36)' }}>ESC</span>
        </div>
        <div className="modal-body" style={{ padding: '10px 10px 14px', maxHeight: 370 }}>
          {filtered.map((cmd) => (
            <button
              key={cmd.id}
              type="button"
              className="dash-filter-btn"
              style={{ padding: '9px 12px', gap: 10 }}
              onClick={() => {
                onClose();
                cmd.run();
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <Icon name={cmd.icon || 'sparkles'} size={14} />
                <span>{cmd.label}</span>
              </span>
              {cmd.hint && <span style={{ fontSize: 11, color: 'var(--primary-36)' }}>{cmd.hint}</span>}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
