import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './Icons';

/**
 * Unified Monochrome Theme-Aware StudioSelect Dropdown
 * Replaces every native HTML <select> across LvnRotate with a tactile Shots-style
 * portal-positioned menu that renders crisply in both Dark & Light mode.
 */
export default function StudioSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Select…',
  ariaLabel,
  title,
  searchable,
  disabled = false,
  style,
  compact = false,
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [focusIdx, setFocusIdx] = useState(-1);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0, width: 200, openUp: false });

  const triggerRef = useRef(null);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  const normalized = useMemo(
    () =>
      (options || []).map((opt) => {
        if (typeof opt === 'string' || typeof opt === 'number') {
          return { value: String(opt), label: String(opt) };
        }
        return {
          value: String(opt.value ?? opt.id ?? ''),
          label: String(opt.label ?? opt.name ?? opt.value ?? opt.id ?? ''),
          sublabel: opt.sublabel || '',
          disabled: Boolean(opt.disabled),
        };
      }),
    [options]
  );

  const selectedOpt = useMemo(
    () => normalized.find((o) => o.value === String(value ?? '')) || null,
    [normalized, value]
  );

  const showSearch = searchable ?? normalized.length >= 12;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return normalized;
    return normalized.filter(
      (o) => o.label.toLowerCase().includes(q) || (o.sublabel && o.sublabel.toLowerCase().includes(q))
    );
  }, [normalized, query]);

  const computePosition = () => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const menuMaxH = showSearch ? 286 : 244;
    const spaceBelow = window.innerHeight - rect.bottom - 10;
    const spaceAbove = rect.top - 10;
    const openUp = spaceBelow < Math.min(200, menuMaxH) && spaceAbove > spaceBelow;
    const width = Math.max(rect.width, 168);
    const left = Math.max(8, Math.min(window.innerWidth - width - 8, rect.left));
    const top = openUp ? Math.max(8, rect.top - Math.min(menuMaxH, spaceAbove) - 5) : rect.bottom + 5;
    setMenuPos({ top, left, width, openUp });
  };

  useEffect(() => {
    if (!open) return undefined;
    computePosition();
    setQuery('');
    const selIdx = normalized.findIndex((o) => o.value === String(value ?? ''));
    setFocusIdx(selIdx >= 0 ? selIdx : 0);

    const onPointerDown = (e) => {
      if (triggerRef.current?.contains(e.target) || menuRef.current?.contains(e.target)) return;
      setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onResize = () => computePosition();

    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    if (showSearch) {
      requestAnimationFrame(() => searchRef.current?.focus());
    }
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [open, showSearch]);

  const handleSelect = (opt) => {
    if (!opt || opt.disabled) return;
    onChange?.(opt.value);
    setOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyNav = (e) => {
    if (!open) {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
        e.preventDefault();
        setOpen(true);
      }
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setFocusIdx((i) => Math.min(filtered.length - 1, i + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setFocusIdx((i) => Math.max(0, i - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filtered[focusIdx]) handleSelect(filtered[focusIdx]);
    }
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-label={ariaLabel || title}
        aria-haspopup="listbox"
        aria-expanded={open}
        title={title || selectedOpt?.label}
        className={`studio-select-trigger ${open ? 'open' : ''}`}
        style={{
          ...(compact ? { minHeight: 28, padding: '0 8px', fontSize: 11.5 } : {}),
          ...style,
        }}
        onClick={() => !disabled && setOpen((v) => !v)}
        onKeyDown={handleKeyNav}
      >
        <span className="studio-select-trigger-label">{selectedOpt ? selectedOpt.label : placeholder}</span>
        <span className="studio-select-chevron" aria-hidden="true">
          <Icon name="chevronDown" size={12} />
        </span>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={menuRef}
            className="studio-select-menu"
            role="listbox"
            aria-label={ariaLabel || title || 'Options'}
            style={{
              top: menuPos.top,
              left: menuPos.left,
              width: menuPos.width,
            }}
            onKeyDown={handleKeyNav}
          >
            {showSearch && (
              <input
                ref={searchRef}
                type="text"
                className="studio-select-search"
                placeholder="Filter…"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setFocusIdx(0);
                }}
              />
            )}
            <div className="studio-select-list">
              {filtered.length === 0 ? (
                <div style={{ padding: '8px 10px', fontSize: 11.5, color: 'var(--primary-36)' }}>No matches</div>
              ) : (
                filtered.map((opt, idx) => {
                  const isSel = opt.value === String(value ?? '');
                  return (
                    <button
                      key={`${opt.value}-${idx}`}
                      type="button"
                      role="option"
                      aria-selected={isSel}
                      disabled={opt.disabled}
                      className={`studio-select-option ${isSel ? 'selected' : ''} ${idx === focusIdx ? 'focused' : ''}`}
                      onMouseEnter={() => setFocusIdx(idx)}
                      onClick={() => handleSelect(opt)}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', minWidth: 0 }}>
                        {opt.label}
                      </span>
                      {isSel && <Icon name="check" size={12} />}
                    </button>
                  );
                })
              )}
            </div>
          </div>,
          document.body
        )}
    </>
  );
}
