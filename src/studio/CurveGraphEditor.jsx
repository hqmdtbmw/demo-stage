import React, { useRef } from 'react';
import { BEZIER_PRESETS, buildEasingSvgPath, SPRING_PRESETS } from './easing';

/**
 * Interactive SVG Cubic-Bezier & Physical Spring Curve Editor.
 * Allows dragging control handles (x1, y1) and (x2, y2) directly or sculpting spring physics.
 */
export default function CurveGraphEditor({ clip, onChange }) {
  const svgRef = useRef(null);
  const mode = clip.easingMode || 'preset';
  const bezier = Array.isArray(clip.bezier) && clip.bezier.length === 4 ? clip.bezier : [0.22, 1.0, 0.36, 1.0];
  const spring = { stiffness: 220, damping: 18, mass: 1, ...(clip.spring || {}) };

  const W = 216;
  const H = 136;
  const PAD_X = 18;
  const PAD_Y = 24;
  const innerW = W - PAD_X * 2;
  const innerH = H - PAD_Y * 2;

  const toX = (nx) => PAD_X + nx * innerW;
  const toY = (ny) => H - PAD_Y - ny * innerH;

  const startDragHandle = (idx) => (e) => {
    e.preventDefault();
    const update = (clientX, clientY) => {
      if (!svgRef.current) return;
      const rect = svgRef.current.getBoundingClientRect();
      const nx = Math.max(0, Math.min(1, ((clientX - rect.left) / Math.max(1, rect.width) * W - PAD_X) / innerW));
      const ny = Math.max(-0.45, Math.min(1.55, (H - PAD_Y - ((clientY - rect.top) / Math.max(1, rect.height)) * H) / innerH));
      const next = [...bezier];
      if (idx === 0) {
        next[0] = Number(nx.toFixed(2));
        next[1] = Number(ny.toFixed(2));
      } else {
        next[2] = Number(nx.toFixed(2));
        next[3] = Number(ny.toFixed(2));
      }
      onChange({ easingMode: 'bezier', bezier: next });
    };
    update(e.clientX, e.clientY);
    const onMove = (ev) => update(ev.clientX, ev.clientY);
    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const curvePath = buildEasingSvgPath(
    mode === 'bezier'
      ? { easingMode: 'bezier', bezier }
      : mode === 'spring'
        ? { easingMode: 'spring', spring }
        : clip.easing || 'inOutCubic',
    W,
    H,
    PAD_X
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div className="shots-segmented">
        {[
          { id: 'preset', label: 'Presets' },
          { id: 'bezier', label: 'Bezier' },
          { id: 'spring', label: 'Spring' },
        ].map((m) => (
          <button
            key={m.id}
            type="button"
            className={`shots-seg-btn ${mode === m.id ? 'active' : ''}`}
            style={{ fontSize: 10.5 }}
            onClick={() =>
              onChange({
                easingMode: m.id,
                ...(m.id === 'bezier' ? { bezier } : {}),
                ...(m.id === 'spring' ? { spring } : {}),
              })
            }
          >
            {m.label}
          </button>
        ))}
      </div>

      {mode !== 'preset' && (
        <>
          <div className="curve-graph-box">
            <svg ref={svgRef} viewBox={`0 0 ${W} ${H}`} width="100%" height={H} style={{ display: 'block', userSelect: 'none' }}>
              {/* Reference box */}
              <rect
                x={PAD_X}
                y={PAD_Y}
                width={innerW}
                height={innerH}
                rx="6"
                fill="none"
                stroke="var(--glass-border)"
                strokeDasharray="3 3"
              />
              {/* Diagonal linear baseline */}
              <line
                x1={toX(0)}
                y1={toY(0)}
                x2={toX(1)}
                y2={toY(1)}
                stroke="var(--glass-border)"
                strokeWidth="1"
              />
              {/* Curve Path */}
              <path d={curvePath} fill="none" stroke="url(#lvnCurveGrad)" strokeWidth="2.4" strokeLinecap="round" />
              <defs>
                <linearGradient id="lvnCurveGrad" x1="0%" y1="100%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ff6432" />
                  <stop offset="50%" stopColor="#ff0065" />
                  <stop offset="100%" stopColor="#7b2eff" />
                </linearGradient>
              </defs>

              {/* Draggable Bezier Control Handles */}
              {mode === 'bezier' && (
                <>
                  <line x1={toX(0)} y1={toY(0)} x2={toX(bezier[0])} y2={toY(bezier[1])} stroke="#ff6432" strokeWidth="1.2" strokeOpacity="0.8" />
                  <line x1={toX(1)} y1={toY(1)} x2={toX(bezier[2])} y2={toY(bezier[3])} stroke="#7b2eff" strokeWidth="1.2" strokeOpacity="0.8" />
                  <circle
                    cx={toX(bezier[0])}
                    cy={toY(bezier[1])}
                    r="6.5"
                    fill="#ff6432"
                    stroke="#ffffff"
                    strokeWidth="2"
                    style={{ cursor: 'grab' }}
                    onPointerDown={startDragHandle(0)}
                  />
                  <circle
                    cx={toX(bezier[2])}
                    cy={toY(bezier[3])}
                    r="6.5"
                    fill="#7b2eff"
                    stroke="#ffffff"
                    strokeWidth="2"
                    style={{ cursor: 'grab' }}
                    onPointerDown={startDragHandle(1)}
                  />
                </>
              )}
            </svg>
          </div>

          {mode === 'bezier' ? (
            <>
              <div style={{ fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'var(--primary-60)', textAlign: 'center' }}>
                cubic-bezier({bezier.join(', ')})
              </div>
              <div className="insp-grid-2">
                {BEZIER_PRESETS.map((bp) => (
                  <button
                    key={bp.id}
                    type="button"
                    className="shots-pill-btn"
                    style={{ height: 26, fontSize: 10.5 }}
                    onClick={() => onChange({ easingMode: 'bezier', bezier: bp.bezier })}
                  >
                    {bp.label}
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="insp-grid-2">
                {SPRING_PRESETS.map((sp) => (
                  <button
                    key={sp.id}
                    type="button"
                    className="shots-pill-btn"
                    style={{ height: 26, fontSize: 10.5 }}
                    onClick={() =>
                      onChange({
                        easingMode: 'spring',
                        spring: { stiffness: sp.stiffness, damping: sp.damping, mass: sp.mass },
                      })
                    }
                  >
                    {sp.label}
                  </button>
                ))}
              </div>
              <div className="shots-slider-row">
                <div className="shots-slider-fill" style={{ width: `${((spring.stiffness - 40) / 360) * 100}%` }} />
                <span className="shots-slider-text">Stiffness</span>
                <span className="shots-slider-val">{spring.stiffness}</span>
                <input
                  type="range"
                  min={40}
                  max={400}
                  step={5}
                  value={spring.stiffness}
                  onChange={(e) => onChange({ easingMode: 'spring', spring: { ...spring, stiffness: Number(e.target.value) } })}
                />
              </div>
              <div className="shots-slider-row">
                <div className="shots-slider-fill" style={{ width: `${((spring.damping - 6) / 34) * 100}%` }} />
                <span className="shots-slider-text">Damping</span>
                <span className="shots-slider-val">{spring.damping}</span>
                <input
                  type="range"
                  min={6}
                  max={40}
                  step={1}
                  value={spring.damping}
                  onChange={(e) => onChange({ easingMode: 'spring', spring: { ...spring, damping: Number(e.target.value) } })}
                />
              </div>
              <div className="shots-slider-row">
                <div className="shots-slider-fill" style={{ width: `${((spring.mass - 0.4) / 2.2) * 100}%` }} />
                <span className="shots-slider-text">Mass</span>
                <span className="shots-slider-val">{spring.mass.toFixed(1)}</span>
                <input
                  type="range"
                  min={0.4}
                  max={2.6}
                  step={0.1}
                  value={spring.mass}
                  onChange={(e) => onChange({ easingMode: 'spring', spring: { ...spring, mass: Number(e.target.value) } })}
                />
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
