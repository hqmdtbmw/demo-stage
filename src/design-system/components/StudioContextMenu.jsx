import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from './Icons';

/**
 * Unified Monochrome Right-Click Context Menu for LvnRotate Stage & Layers
 * Portal-rendered with automatic viewport clamping, keyboard dismissal, and shortcut badges.
 */
export default function StudioContextMenu({ open, x = 0, y = 0, title, items = [], onClose }) {
  const menuRef = useRef(null);
  const [pos, setPos] = useState({ left: x, top: y });

  useLayoutEffect(() => {
    if (!open) return;
    const el = menuRef.current;
    const mw = el?.offsetWidth || 216;
    const mh = el?.offsetHeight || 280;
    const left = Math.max(8, Math.min(window.innerWidth - mw - 8, x));
    const top = Math.max(8, Math.min(window.innerHeight - mh - 8, y));
    setPos({ left, top });
  }, [open, x, y, items.length]);

  useEffect(() => {
    if (!open) return undefined;
    const onDown = (e) => {
      if (menuRef.current?.contains(e.target)) return;
      onClose?.();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      }
    };
    const onScroll = () => onClose?.();
    window.addEventListener('pointerdown', onDown, true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('wheel', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onDown, true);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('wheel', onScroll);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      ref={menuRef}
      className="studio-ctx-menu"
      role="menu"
      aria-label={title || 'Context Menu'}
      style={{ left: pos.left, top: pos.top }}
      onContextMenu={(e) => e.preventDefault()}
    >
      {title && <div className="studio-ctx-header">{title}</div>}
      {items.map((item, idx) => {
        if (item.divider) {
          return <div key={`div-${idx}`} className="studio-ctx-divider" role="separator" />;
        }
        return (
          <button
            key={item.id || `item-${idx}`}
            type="button"
            role="menuitem"
            disabled={item.disabled}
            className={`studio-ctx-item ${item.danger ? 'danger' : ''}`}
            onClick={() => {
              item.onClick?.();
              onClose?.();
            }}
          >
            <span className="studio-ctx-left">
              {item.icon && <Icon name={item.icon} size={13} />}
              <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.label}</span>
            </span>
            {item.shortcut && <span className="studio-ctx-kbd">{item.shortcut}</span>}
          </button>
        );
      })}
    </div>,
    document.body
  );
}
