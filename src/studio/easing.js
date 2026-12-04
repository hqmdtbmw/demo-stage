/**
 * DemoPage v3.0 Animation Easing, Physical Damped Spring & Custom Cubic-Bezier Engine
 * Supports all 20 precision easing curves, interactive cubic-bezier handles (x1, y1, x2, y2),
 * physical spring dynamics (stiffness, damping, mass), SVG preview paths, and track evaluation.
 */

export const EASING_LIST = [
  { id: 'linear', label: 'Linear', fn: (t) => t },
  { id: 'inQuad', label: 'In Quad', fn: (t) => t * t },
  { id: 'outQuad', label: 'Out Quad', fn: (t) => 1 - (1 - t) * (1 - t) },
  {
    id: 'inOutQuad',
    label: 'In Out Quad',
    fn: (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2),
  },
  { id: 'inCubic', label: 'In Cubic', fn: (t) => t * t * t },
  { id: 'outCubic', label: 'Out Cubic', fn: (t) => 1 - Math.pow(1 - t, 3) },
  {
    id: 'inOutCubic',
    label: 'In Out Cubic',
    fn: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
  },
  { id: 'inQuart', label: 'In Quart', fn: (t) => t * t * t * t },
  { id: 'outQuart', label: 'Out Quart', fn: (t) => 1 - Math.pow(1 - t, 4) },
  { id: 'inSine', label: 'In Sine', fn: (t) => 1 - Math.cos((t * Math.PI) / 2) },
  { id: 'outSine', label: 'Out Sine', fn: (t) => Math.sin((t * Math.PI) / 2) },
  { id: 'inOutSine', label: 'In Out Sine', fn: (t) => -(Math.cos(Math.PI * t) - 1) / 2 },
  { id: 'inExpo', label: 'In Expo', fn: (t) => (t === 0 ? 0 : Math.pow(2, 10 * t - 10)) },
  { id: 'outExpo', label: 'Out Expo', fn: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)) },
  { id: 'inCirc', label: 'In Circ', fn: (t) => 1 - Math.sqrt(Math.max(0, 1 - t * t)) },
  { id: 'outCirc', label: 'Out Circ', fn: (t) => Math.sqrt(Math.max(0, 1 - Math.pow(t - 1, 2))) },
  {
    id: 'inBack',
    label: 'In Back',
    fn: (t) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return c3 * t * t * t - c1 * t * t;
    },
  },
  {
    id: 'outBack',
    label: 'Out Back',
    fn: (t) => {
      const c1 = 1.70158;
      const c3 = c1 + 1;
      return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
    },
  },
  {
    id: 'inOutBack',
    label: 'In Out Back',
    fn: (t) => {
      const c1 = 1.70158;
      const c2 = c1 * 1.525;
      return t < 0.5
        ? (Math.pow(2 * t, 2) * ((c2 + 1) * 2 * t - c2)) / 2
        : (Math.pow(2 * t - 2, 2) * ((c2 + 1) * (t * 2 - 2) + c2) + 2) / 2;
    },
  },
  { id: 'outQuint', label: 'Out Quint', fn: (t) => 1 - Math.pow(1 - t, 5) },
];

export const EASING_MAP = Object.fromEntries(EASING_LIST.map((e) => [e.id, e]));

export const BEZIER_PRESETS = [
  { id: 'apple-smooth', label: 'Apple Smooth', bezier: [0.22, 1.0, 0.36, 1.0] },
  { id: 'snappy-ui', label: 'Snappy UI', bezier: [0.16, 1.0, 0.3, 1.0] },
  { id: 'dramatic', label: 'Cinema Whip', bezier: [0.85, 0.0, 0.15, 1.0] },
  { id: 'overshoot', label: 'Soft Pop', bezier: [0.34, 1.56, 0.64, 1.0] },
];

export const SPRING_PRESETS = [
  { id: 'snappy', label: 'Snappy', stiffness: 260, damping: 24, mass: 1 },
  { id: 'bouncy', label: 'Bouncy Pop', stiffness: 220, damping: 14, mass: 1 },
  { id: 'silky', label: 'Silky Smooth', stiffness: 120, damping: 22, mass: 1 },
  { id: 'heavy', label: 'Heavy Studio', stiffness: 160, damping: 26, mass: 1.6 },
];

/**
 * Evaluates a CSS/After-Effects cubic-bezier curve (x1, y1, x2, y2) at normalized time t in [0, 1]
 * using Newton-Raphson root finding with bisection fallback for guaranteed stability.
 */
export function evalCubicBezier(x1, y1, x2, y2, t) {
  const x = Math.max(0, Math.min(1, t));
  if (x <= 0) return 0;
  if (x >= 1) return 1;

  const cx = 3 * x1;
  const bx = 3 * (x2 - x1) - cx;
  const ax = 1 - cx - bx;

  const cy = 3 * y1;
  const by = 3 * (y2 - y1) - cy;
  const ay = 1 - cy - by;

  const sampleX = (u) => ((ax * u + bx) * u + cx) * u;
  const sampleDX = (u) => (3 * ax * u + 2 * bx) * u + cx;
  const sampleY = (u) => ((ay * u + by) * u + cy) * u;

  let u = x;
  for (let i = 0; i < 6; i++) {
    const err = sampleX(u) - x;
    if (Math.abs(err) < 1e-5) break;
    const dx = sampleDX(u);
    if (Math.abs(dx) < 1e-6) break;
    u -= err / dx;
  }

  // Bisection fallback if Newton stepped outside [0, 1]
  if (u < 0 || u > 1 || Math.abs(sampleX(u) - x) > 1e-4) {
    let lo = 0;
    let hi = 1;
    u = x;
    for (let i = 0; i < 14; i++) {
      const mid = (lo + hi) * 0.5;
      const val = sampleX(mid);
      if (Math.abs(val - x) < 1e-5) {
        u = mid;
        break;
      }
      if (val < x) lo = mid;
      else hi = mid;
      u = mid;
    }
  }
  return sampleY(u);
}

/**
 * Evaluates an analytical damped harmonic spring at normalized t in [0, 1],
 * normalized cleanly so f(0) = 0 and f(1) = 1.
 */
export function evalSpring(t, { stiffness = 220, damping = 18, mass = 1 } = {}) {
  const clamped = Math.max(0, Math.min(1, t));
  if (clamped <= 0) return 0;
  if (clamped >= 1) return 1;

  const k = Math.max(20, stiffness);
  const c = Math.max(2, damping);
  const m = Math.max(0.2, mass);
  const w0 = Math.sqrt(k / m);
  const zeta = c / (2 * Math.sqrt(k * m));

  const rawSpring = (tau) => {
    if (zeta < 0.999) {
      const wd = w0 * Math.sqrt(1 - zeta * zeta);
      const env = Math.exp(-zeta * w0 * tau);
      return 1 - env * (Math.cos(wd * tau) + ((zeta * w0) / wd) * Math.sin(wd * tau));
    }
    if (Math.abs(zeta - 1) <= 0.001) {
      return 1 - Math.exp(-w0 * tau) * (1 + w0 * tau);
    }
    const r1 = -w0 * (zeta - Math.sqrt(zeta * zeta - 1));
    const r2 = -w0 * (zeta + Math.sqrt(zeta * zeta - 1));
    const c2 = -r1 / (r2 - r1);
    const c1 = 1 - c2;
    return 1 - (c1 * Math.exp(r1 * tau) + c2 * Math.exp(r2 * tau));
  };

  // Map normalized t in [0, 1] onto physical settling horizon (~1.15s) and endpoint-correct
  const horizon = 1.15;
  const endVal = rawSpring(horizon);
  const val = rawSpring(clamped * horizon);
  return Math.abs(endVal) > 1e-5 ? val / endVal : val;
}

export function evalEasing(easingId, t, customConfig = null) {
  const clamped = Math.max(0, Math.min(1, t));
  if (
    (customConfig?.easingMode === 'bezier' || easingId === 'custom') &&
    Array.isArray(customConfig?.bezier) &&
    customConfig.bezier.length === 4
  ) {
    const [x1, y1, x2, y2] = customConfig.bezier;
    return evalCubicBezier(x1, y1, x2, y2, clamped);
  }
  if (customConfig?.easingMode === 'spring') {
    return evalSpring(clamped, customConfig.spring || {});
  }
  if (easingId === 'spring') {
    return evalSpring(clamped, customConfig?.spring || {});
  }
  const entry = EASING_MAP[easingId] || EASING_MAP.inOutCubic;
  return entry.fn(clamped);
}

export function buildEasingSvgPath(easingIdOrClip, width = 44, height = 34, pad = 5) {
  const isObj = typeof easingIdOrClip === 'object' && easingIdOrClip !== null;
  const easingId = isObj ? easingIdOrClip.easing || 'inOutCubic' : easingIdOrClip;
  const customCfg = isObj ? easingIdOrClip : null;
  const steps = 28;
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const v = evalEasing(easingId, u, customCfg);
    const x = pad + u * (width - pad * 2);
    const y = height - pad - v * (height - pad * 2);
    pts.push(`${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${Math.max(2, Math.min(height - 2, y)).toFixed(1)}`);
  }
  return pts.join(' ');
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}

export function lerpPose(from, to, t) {
  const out = {};
  const keys = new Set([...Object.keys(from || {}), ...Object.keys(to || {})]);
  for (const k of keys) {
    const a = typeof from?.[k] === 'number' ? from[k] : 0;
    const b = typeof to?.[k] === 'number' ? to[k] : a;
    out[k] = lerp(a, b, t);
  }
  return out;
}

// Preserve the original easing curve over each trimmed interval, including
// spring overshoots where two endpoints may have the same value.
function sampleClip(clip, t) {
  const range = clip.curveRange;
  const ease = (u) => evalEasing(clip.easing || 'inOutCubic', u, clip);
  if (!range) return lerpPose(clip.from, clip.to, ease(t));
  const { start, end, delta } = range;
  const pose = lerpPose(clip.from, clip.to, t);
  const residual = ease(lerp(start, end, t)) - lerp(ease(start), ease(end), t);
  for (const key of Object.keys(pose)) pose[key] += (delta[key] || 0) * residual;
  return pose;
}

export function splitMotionClip(clip, time, id) {
  const t = (time - clip.startTime) / (clip.endTime - clip.startTime);
  const mid = sampleClip(clip, t);
  const delta = Object.fromEntries(Object.keys(mid).map(key =>
    [key, (clip.to?.[key] ?? clip.from?.[key] ?? 0) - (clip.from?.[key] ?? 0)]));
  const range = clip.curveRange || { start: 0, end: 1, delta };
  const cut = lerp(range.start, range.end, t);
  return [
    { ...clip, endTime: time, to: mid, curveRange: { ...range, end: cut } },
    { ...clip, id, label: `${clip.label || 'Move'} (2)`, startTime: time, from: mid,
      curveRange: { ...range, start: cut } },
  ];
}

/**
 * Evaluates a sorted list of animation clips (each with startTime, endTime, easing, from, to,
 * plus optional easingMode 'preset'|'bezier'|'spring', bezier, spring) at time `t`.
 */
export function evaluateAnimationTrack(basePose, clips, time) {
  if (!clips || clips.length === 0) return { ...basePose };
  const sorted = [...clips].sort((a, b) => a.startTime - b.startTime);

  // Before the first clip starts, the static/base pose rules: the clip's
  // `from` pose must NOT leak backwards in time (it used to, so editing the
  // base pose visibly did nothing before the first clip). The clip itself is
  // unaffected — AT its startTime it still begins from its `from` pose
  // (strict `<` here, so the exact start instant belongs to the clip).
  if (time < sorted[0].startTime) {
    return { ...basePose };
  }

  // Overlap rule: when two clips cover time `t`, the LATER-starting clip
  // wins — it is the one the user most recently placed. Timeline collision
  // prevention should stop overlaps occurring, but playback must stay
  // deterministic and honest when they do: never silently ignore the later
  // clip. Ties on startTime resolve to the later entry in the track.
  const containing = sorted.filter(
    (c) => time >= c.startTime && time <= Math.max(c.startTime + 0.001, c.endTime)
  );
  if (containing.length > 0) {
    const clip = containing[containing.length - 1];
    const start = clip.startTime;
    const end = Math.max(start + 0.001, clip.endTime);
    const rawT = (time - start) / (end - start);
    return {
      ...basePose,
      ...sampleClip(clip, rawT),
    };
  }

  let current = { ...basePose };
  for (let i = 0; i < sorted.length; i++) {
    const clip = sorted[i];
    const start = clip.startTime;
    const end = Math.max(start + 0.001, clip.endTime);

    if (time < start) {
      return current;
    }
    if (time >= start && time <= end) {
      const rawT = (time - start) / (end - start);
      return {
        ...basePose,
        ...sampleClip(clip, rawT),
      };
    }
    current = { ...basePose, ...clip.to };
  }
  return current;
}
