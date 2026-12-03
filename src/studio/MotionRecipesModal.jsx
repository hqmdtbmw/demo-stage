import React, { useMemo, useState } from 'react';
import {
  MOTION_RECIPE_CATEGORIES,
  MOTION_RECIPES,
  pickRandomMotionRecipe,
} from '../data/motionRecipesCatalog';
import { Icon } from '../design-system/components/Icons';

export default function MotionRecipesModal({ open, designSystem = null, onClose, onApplyRecipe }) {
  const sysId = designSystem?.systemId || 'minimal-flat';
  const defaultCat =
    sysId === 'whiteboard' || sysId === 'playful'
      ? 'Whiteboard & Playful'
      : sysId === 'brutalist' || sysId === 'tech-graphics'
        ? 'Brutalist & Tech'
        : sysId === 'gradient-cinema'
          ? 'All'
          : 'Minimal Flat';
  const [category, setCategory] = useState(defaultCat);
  const [query, setQuery] = useState('');
  const [customHeadline, setCustomHeadline] = useState('');
  const [lastPickedId, setLastPickedId] = useState(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MOTION_RECIPES.filter((r) => {
      if (category !== 'All' && r.category !== category) return false;
      if (!q) return true;
      return (
        r.name.toLowerCase().includes(q) ||
        r.tagline.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  if (!open) return null;

  const handleApply = (recipe) => {
    setLastPickedId(recipe.id);
    onApplyRecipe(recipe, { headline: customHeadline.trim() || undefined });
    onClose();
  };

  const handleInspireMe = () => {
    const picked = pickRandomMotionRecipe(lastPickedId);
    handleApply(picked);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Motion Intelligence Recipes" onClick={onClose}>
      <div
        className="modal-sheet"
        style={{ width: 'min(920px, 94vw)', maxHeight: '86vh', display: 'flex', flexDirection: 'column', gap: 12 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <div style={{ fontSize: 15.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="sparkles" size={16} />
            <span>Motion Recipes ({MOTION_RECIPES.length})</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="shots-pill-btn cta-white"
              style={{ height: 32, padding: '0 13px', fontWeight: 700 }}
              onClick={handleInspireMe}
            >
              <Icon name="sparkles" size={13} />
              <span>Inspire Me</span>
            </button>
            <button type="button" className="shots-pill-btn icon-only" aria-label="Close Motion Recipes" onClick={onClose}>
              <Icon name="close" size={14} />
            </button>
          </div>
        </div>

        {/* Custom Headline Override + Search */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.35fr 1fr', gap: 8, flexShrink: 0 }}>
          <input
            className="insp-num-input"
            style={{ textAlign: 'left', padding: '8px 12px', fontSize: 12.5 }}
            placeholder="Optional: Type your headline (e.g. Ship [Faster|Smarter|Locally])…"
            value={customHeadline}
            onChange={(e) => setCustomHeadline(e.target.value)}
          />
          <input
            className="insp-num-input"
            style={{ textAlign: 'left', padding: '8px 12px', fontSize: 12.5 }}
            placeholder="Search recipes (Bento, Dolly Zoom, Stomp, Code)…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, flexShrink: 0 }}>
          {MOTION_RECIPE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`shots-pill-btn ${category === cat ? 'active' : ''}`}
              style={{ height: 28, fontSize: 11.5, padding: '0 11px' }}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Recipe Card Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gridAutoRows: 'max-content',
            alignContent: 'start',
            gap: 10,
            overflowY: 'auto',
            paddingRight: 4,
            flex: 1,
            minHeight: 340,
          }}
        >
          {filtered.map((rec) => (
            <button
              key={rec.id}
              type="button"
              className="shots-well"
              style={{
                textAlign: 'left',
                cursor: 'pointer',
                padding: 0,
                overflow: 'hidden',
                minHeight: 134,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                border: '1px solid var(--glass-border)',
                transition: 'transform 140ms ease, border-color 140ms ease',
              }}
              onClick={() => handleApply(rec)}
            >
              <div
                style={{
                  height: 76,
                  flexShrink: 0,
                  background: rec.previewGradient,
                  padding: '10px 12px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  borderBottom: rec.lightCard ? '1px solid rgba(9,9,11,0.08)' : 'none',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                  <span
                    style={{
                      fontSize: 9.5,
                      fontWeight: 700,
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                      color: '#fff',
                      background: 'rgba(9,9,11,0.72)',
                      padding: '2px 7px',
                      borderRadius: 99,
                    }}
                  >
                    {rec.category}
                  </span>
                  <span style={{ fontSize: 10, fontWeight: 700, color: rec.lightCard ? '#09090B' : 'rgba(255,255,255,0.88)' }}>
                    {rec.duration}s
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 14,
                    fontWeight: 800,
                    color: rec.lightCard ? '#09090B' : '#ffffff',
                    textShadow: rec.lightCard ? 'none' : '0 2px 10px rgba(0,0,0,0.45)',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {rec.name}
                </div>
              </div>
              <div style={{ padding: '9px 11px', fontSize: 11, color: 'var(--primary-60)', lineHeight: 1.35 }}>
                {rec.tagline}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
