/**
 * LvnRotate Design Tokens — Single Source of Truth
 * Dark pro-studio palette calibrated for high-contrast 3D viewport inspection.
 */
export const TOKENS = {
  brand: {
    name: 'LvnRotate',
    tagline: '3D Device Mockup & Motion Video Studio',
    tier: 'Pro Local',
    badgeText: 'LvnRotate Studio',
  },
  colors: {
    void: '#000000',
    rail: '#111112',
    surface: '#161618',
    surfaceElevated: '#1d1d20',
    surfaceHover: '#26262a',
    inputBg: '#0b0b0c',
    border: '#242428',
    borderStrong: '#34343a',
    textPrimary: '#f4f4f6',
    textSecondary: '#a0a0aa',
    textMuted: '#686872',
    accentGreen: '#129e69',
    accentGreenHover: '#15b578',
    accentAmber: '#b47b11',
    accentOrange: '#e55a2b',
    accentBlue: '#3b82f6',
    accentPurple: '#8b5cf6',
    accentDanger: '#ef4444',
    ctaBg: '#ffffff',
    ctaText: '#0a0a0b',
  },
  radii: {
    xs: '6px',
    sm: '8px',
    md: '12px',
    lg: '16px',
    pill: '999px',
  },
  fonts: {
    ui: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
    display: "'Archivo', 'Inter', sans-serif",
    editorial: "'Playfair Display', Georgia, serif",
    humanist: "'Onest', 'Inter', sans-serif",
    mono: "'JetBrains Mono', ui-monospace, monospace",
  },
  layout: {
    railWidth: 64,
    inspectorWidth: 256,
    dashboardRailWidth: 232,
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
