/**
 * DemoPage Design Tokens — MIRROR of the live CSS `:root` in
 * `design-system.css`. NOT the source of truth on its own.
 *
 * The live source of truth is the `:root` block in
 * `src/design-system/design-system.css` (dark values) plus its
 * `:root[data-theme='light']` override block. This file mirrors those
 * values so JS can read the same numbers. The two MUST be kept in sync:
 * if you change a value here, change the matching `:root` var too (and
 * vice versa). Reconciled 2026-12-03 (audit §6.2): the previous version
 * of this file contradicted `:root` on radii, colours, fonts and layout
 * widths, and nothing imported TOKENS, so edits here changed nothing.
 *
 * Only FONT_OPTIONS is imported anywhere today (5 files). TOKENS itself
 * still has zero importers — before wiring JS to it, confirm the value
 * you need matches `:root` (this file is dark-theme only; the light
 * overrides live in the CSS and are NOT mirrored here).
 *
 * Keys with no `:root` counterpart are marked as such below; a few
 * legacy keys were removed in the reconciliation because they described
 * values the live app never renders (radii xs/sm/md/lg 6/8/12/16px —
 * live geometry is the 4-tier shell/card/control/pill scale;
 * layout.dashboardRailWidth 232 — nothing in the live layout is 232px;
 * accentGreenHover/accentAmber/accentOrange — no live counterpart).
 */
export const TOKENS = {
  brand: {
    name: 'DemoPage',
    tagline: '3D Device Mockup & Motion Video Studio',
    tier: 'Pro Local',
    badgeText: 'DemoPage Studio',
  },
  colors: {
    // Dark theme — mirrors :root in design-system.css
    primary: '#fafafa', // --primary (was #f4f4f6)
    primary60: '#a1a1aa', // --primary-60 (was #a0a0aa)
    primary36: '#71717a', // --primary-36 (was #686872)
    secondary: '#09090b', // --secondary
    body: '#09090b', // --body
    void: '#09090b', // no --void in :root; mirrors --body (was #000000 — the studio never renders pure black)
    rail: '#1c1c23', // no --rail in :root; mirrors --panel-dim (was #111112)
    panel: '#141419', // --panel (was #161618)
    panelActive: '#2b2b35', // --panel-active (was #1d1d20)
    panelDim: '#1c1c23', // --panel-dim
    panelHover: '#24242d', // --panel-hover (was #26262a)
    modal: '#15151b', // --modal
    toolbar: '#16161d', // --toolbar
    toolbarElevated: '#23232d', // --toolbar-elevated
    btnBg: '#202028', // --btn-bg
    btnHover: '#2a2a35', // --btn-hover
    btnActive: '#32323f', // --btn-active
    btnCtaBg: '#ffffff', // --btn-cta-bg
    btnCtaInk: '#09090b', // --btn-cta-ink (was #0a0a0b)
    accent: '#fafafa', // --accent (single accent; --accent-grad/--slide-accent/--mockup-accent/--text-accent/--audio-accent are aliases of it)
    success: '#22c55e', // --success
    danger: '#ef4444', // --danger
    playhead: '#ef4444', // --playhead — documented alias of --danger (same value, two names)
    // Live borders are translucent white, not hex — mirrors --glass-border / --glass-rim-hard
    border: 'rgba(255, 255, 255, 0.09)', // was #242428
    borderStrong: 'rgba(255, 255, 255, 0.28)', // was #34343a
    // Legacy accent names — kept for compat, values corrected to the live green/red
    accentGreen: '#22c55e', // was #129e69; the live green is --success
    accentDanger: '#ef4444', // == --danger
    // No :root counterpart — blue/purple are used ad-hoc in JSX, not tokenised in CSS
    accentBlue: '#3b82f6',
    accentPurple: '#8b5cf6',
    ctaBg: '#ffffff', // == --btn-cta-bg
    ctaText: '#09090b', // == --btn-cta-ink (was #0a0a0b)
    // Legacy surface/input aliases — values corrected to their live counterparts
    surface: '#141419', // == --panel (was #161618)
    surfaceElevated: '#2b2b35', // == --panel-active (was #1d1d20)
    surfaceHover: '#24242d', // == --panel-hover (was #26262a)
    inputBg: '#1c1c23', // == --panel-dim (was #0b0b0c)
  },
  radii: {
    // Live 4-tier squircle geometry — mirrors :root. The old
    // xs 6 / sm 8 / md 12 / lg 16 scale had no :root counterpart.
    shell: '20px', // --r-shell
    card: '14px', // --r-card
    control: '11px', // --r-control
    pill: '999px', // --r-pill
  },
  fonts: {
    ui: "'Geist', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif", // --font-ui (was Inter-first)
    display: "'Archivo', 'Inter', sans-serif",
    editorial: "'Playfair Display', Georgia, serif",
    humanist: "'Onest', 'Inter', sans-serif",
    mono: "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace", // --font-mono (was JetBrains-first)
  },
  layout: {
    railWidth: 92, // .drawer-rail (was 64 — nothing in the live layout is 64px)
    inspectorWidth: 260, // .shots-panel (was 256)
  },
};

export const FONT_OPTIONS = [
  { id: 'Flux Variable', label: 'Flux Variable (MDTBMW Hero)', stack: "'Flux Variable', 'Inter Display', sans-serif" },
  { id: 'Inter Display', label: 'Inter Display (MDTBMW Sans)', stack: "'Inter Display', 'Inter', sans-serif" },
  { id: 'DM Mono', label: 'DM Mono (MDTBMW Technical)', stack: "'DM Mono', 'Geist Mono', monospace" },
  { id: 'Just Me Again Down Here', label: 'Just Me Again (MDTBMW Hand)', stack: "'Just Me Again Down Here', cursive" },
  { id: 'Geist', label: 'Geist (Minimal Sans)', stack: "'Geist', 'Inter', sans-serif" },
  { id: 'Inter', label: 'Inter (Neutral UI)', stack: "'Inter', sans-serif" },
  { id: 'Instrument Serif', label: 'Instrument Serif (Editorial)', stack: "'Instrument Serif', 'Playfair Display', Georgia, serif" },
  { id: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans (Warm)', stack: "'Plus Jakarta Sans', 'Inter', sans-serif" },
  { id: 'Space Grotesk', label: 'Space Grotesk (Kinetic)', stack: "'Space Grotesk', 'Inter', sans-serif" },
  { id: 'Geist Mono', label: 'Geist Mono (Tech)', stack: "'Geist Mono', 'JetBrains Mono', monospace" },
  { id: 'Archivo', label: 'Archivo (Brutalist Display)', stack: "'Archivo', sans-serif" },
  { id: 'Onest', label: 'Onest Clean', stack: "'Onest', sans-serif" },
  { id: 'Playfair Display', label: 'Playfair Serif', stack: "'Playfair Display', Georgia, serif" },
  { id: 'JetBrains Mono', label: 'JetBrains Mono', stack: "'JetBrains Mono', monospace" },
];
