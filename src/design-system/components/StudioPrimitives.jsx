import React, { useState } from 'react';
import { Icon } from './Icons';

export function AccordionCard({ title, defaultOpen = true, rightSlot = null, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="insp-card">
      <div className="insp-card-head" onClick={() => setOpen((o) => !o)} role="button" tabIndex={0}>
        <span>{title}</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          {rightSlot && <div onClick={(e) => e.stopPropagation()}>{rightSlot}</div>}
          <Icon name={open ? 'chevronUp' : 'chevronDown'} size={14} />
        </div>
      </div>
      {open && <div className="insp-card-body">{children}</div>}
    </div>
  );
}

export function Button({ variant = 'secondary', size = 'md', type = 'button', className = '', children, ...props }) {
  // Variants/sizes are the .btn-* classes in design-system.css. Unknown
  // values fall back to the defaults instead of rendering unstyled.
  const safeVariant = ['primary', 'secondary', 'ghost', 'danger'].includes(variant) ? variant : 'secondary';
  const safeSize = ['sm', 'md'].includes(size) ? size : 'md';
  const classes = ['btn', `btn-${safeVariant}`, `btn-${safeSize}`, className].filter(Boolean).join(' ');
  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export function NumberField({ value, onChange, label, step = 0.1, min = -999, max = 999, decimals = 2 }) {
  const display = typeof value === 'number' && !Number.isNaN(value) ? Number(value.toFixed(decimals)) : 0;
  return (
    <div>
      <input
        type="number"
        className="insp-num-input"
        value={display}
        step={step}
        min={min}
        max={max}
        onChange={(e) => {
          const parsed = parseFloat(e.target.value);
          if (!Number.isNaN(parsed)) {
            onChange(Math.max(min, Math.min(max, parsed)));
          }
        }}
      />
      {label && <div className="insp-sub-label">{label}</div>}
    </div>
  );
}

export function ToggleSwitch({ checked, onChange, ariaLabel = 'Toggle' }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      className={`toggle-switch ${checked ? 'on' : ''}`}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-knob" />
    </button>
  );
}

export function ColorField({ value, onChange, suffix = null }) {
  return (
    <div className="insp-color-box">
      <div className="insp-color-swatch" style={{ background: value || '#ffffff' }}>
        <input
          type="color"
          value={/^#[0-9a-f]{6}$/i.test(value || '') ? value : '#ffffff'}
          onChange={(e) => onChange(e.target.value)}
        />
      </div>
      <input
        type="text"
        className="insp-hex-input"
        value={(value || '#FFFFFF').toUpperCase()}
        onChange={(e) => {
          const v = e.target.value.trim();
          onChange(v.startsWith('#') ? v : `#${v}`);
        }}
      />
      {suffix}
    </div>
  );
}
