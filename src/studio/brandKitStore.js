/**
 * LvnRotate v3.0 Brand Kit Vault & Custom Font Loader
 * Lets founders save brand palettes, logos, URLs, display fonts, and signature wallpapers —
 * and rebrand any multi-slide demo project in 1 click.
 */

import { getResolvedVaultUrlSync } from './storageEngine';
import { makeId } from './projectStore';

const registeredFonts = new Set();

export const DEFAULT_BRAND_KITS = [
  {
    id: 'kit-mdtbmw-official',
    name: 'MDTBMW Official',
    brandName: 'MDTBMW',
    websiteUrl: 'demopage.app',
    tagline: 'Control the Signal. Own the Market.',
    primaryColor: '#F5C518',
    secondaryColor: '#FEEC80',
    accentColor: '#F5C518',
    wallpaperId: 'obsidian-mesh',
    fontFamily: 'Flux Variable',
    customFontName: null,
    customFontUrl: null,
    logoUrl: null,
  },
  {
    id: 'kit-lvnrotate',
    name: 'LvnRotate Studio',
    brandName: 'LvnRotate',
    websiteUrl: 'lvnrotate.studio',
    tagline: 'Ship Product Demos Faster',
    primaryColor: '#ff0065',
    secondaryColor: '#7b2eff',
    accentColor: '#129e69',
    wallpaperId: 'shots-coral-violet',
    fontFamily: 'Archivo',
    customFontName: null,
    customFontUrl: null,
    logoUrl: null,
  },
  {
    id: 'kit-nordic-emerald',
    name: 'Nordic Emerald',
    brandName: 'Northstar',
    websiteUrl: 'northstar.app',
    tagline: 'Precision Financial Cloud',
    primaryColor: '#129e69',
    secondaryColor: '#0ea5e9',
    accentColor: '#34d399',
    wallpaperId: 'emerald-aurora',
    fontFamily: 'Inter',
    customFontName: null,
    customFontUrl: null,
    logoUrl: null,
  },
  {
    id: 'kit-minimal-mono',
    name: 'Monochrome Pro',
    brandName: 'Linearis',
    websiteUrl: 'linearis.dev',
    tagline: 'Built for High-Velocity Teams',
    primaryColor: '#ffffff',
    secondaryColor: '#a1a1aa',
    accentColor: '#38bdf8',
    wallpaperId: 'obsidian-mesh',
    fontFamily: 'JetBrains Mono',
    customFontName: null,
    customFontUrl: null,
    logoUrl: null,
  },
];

export function createBrandKit(overrides = {}) {
  return {
    id: makeId('kit'),
    name: 'My Brand Kit',
    brandName: 'MyProduct',
    websiteUrl: 'myproduct.io',
    tagline: 'Built for modern teams',
    primaryColor: '#ff0065',
    secondaryColor: '#7b2eff',
    accentColor: '#129e69',
    wallpaperId: 'shots-electric-violet',
    fontFamily: 'Inter',
    customFontName: null,
    customFontUrl: null,
    logoUrl: null,
    ...overrides,
  };
}

export async function registerBrandCustomFont(fontName, fontUrl) {
  if (!fontName || !fontUrl || typeof FontFace === 'undefined') return false;
  const key = `${fontName}:${fontUrl}`;
  if (registeredFonts.has(key)) return true;
  try {
    const resolved = getResolvedVaultUrlSync(fontUrl) || fontUrl;
    const face = new FontFace(fontName, `url(${resolved})`);
    await face.load();
    document.fonts.add(face);
    registeredFonts.add(key);
    return true;
  } catch {
    return false;
  }
}

/**
 * 1-Click applies a saved Brand Kit across EVERY slide of a project (browser URL,
 * screen brand text, wallpaper, typography family, metric card & caption/cursor accents, watermark text).
 */
export function applyBrandKitToProject(project, kit) {
  if (!project || !kit) return project;
  const fontFam = kit.customFontName || kit.fontFamily || 'Inter';
  return {
    ...project,
    slides: (project.slides || []).map((sl) => ({
      ...sl,
      background: {
        ...sl.background,
        type: 'image',
        wallpaperId: kit.wallpaperId || sl.background?.wallpaperId || 'shots-coral-violet',
        customImageUrl: null,
      },
      watermark: {
        ...(sl.watermark || {}),
        text: kit.brandName || sl.watermark?.text || 'LvnRotate',
      },
      devices: (sl.devices || []).map((d) => ({
        ...d,
        screenBrandText: kit.brandName || d.screenBrandText,
        browserUrl: kit.websiteUrl || d.browserUrl,
      })),
      overlays: (sl.overlays || []).map((ov) => {
        if (ov.type === 'text') {
          return {
            ...ov,
            fontFamily: fontFam,
            ...(ov.bgOpacity > 20 ? { bgColor: kit.primaryColor } : {}),
          };
        }
        if (ov.type === 'callout' || ov.type === 'cursor' || ov.type === 'captions' || ov.type === 'keystroke' || ov.type === 'chapter' || ov.type === 'highlight' || ov.type === 'webcam') {
          return {
            ...ov,
            accentColor: ov.type === 'callout' ? kit.accentColor || kit.primaryColor : kit.primaryColor,
          };
        }
        return ov;
      }),
    })),
  };
}
