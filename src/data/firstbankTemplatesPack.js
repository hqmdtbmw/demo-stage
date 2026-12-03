/**
 * FirstBank 3D Presentation Complete Template Pack for Living Rotate (LvnRotate)
 * Includes:
 *   - 10 signature FirstBank 3D camera animation presets (`FIRSTBANK_ANIMATION_PRESETS`)
 *   - 1 complete 1m 50s (110s, 10-slide multi-scene) editable 3D Presentation Template (`FIRSTBANK_FULL_TEMPLATES`)
 *   - 16 standalone per-frame / per-scene 3D Templates (`FIRSTBANK_CLIP_TEMPLATES`), each pre-wired
 *     with real live FirstBank MP4 screen footage, pure Royal Navy (#03286A) or Ice-Blue Porcelain
 *     White (#E9F1FC) zero-haze stages, Plus Jakarta Sans kinetic typography, and ZERO shadows/slop.
 */

const FB_NAVY = '#03286A';
const FB_LIGHT = '#E9F1FC';
const FB_GOLD = '#F6B800';
const FB_GOLD_BRIGHT = '#FFCE14';
const FB_TITANIUM = '#182A4D';

export const FIRSTBANK_ANIMATION_PRESETS = [
  {
    id: 'anim-fb-titanium-rise',
    name: 'FirstBank · Titanium Edge Rise',
    tags: ['FirstBank', 'Rotate', 'Slow'],
    duration: 5.9,
    cameraAnimations: [
      {
        label: 'Titanium Profile Rise',
        startTime: 0.0,
        endTime: 2.8,
        easing: 'outExpo',
        from: { posX: 0, posY: -3.2, posZ: 12.2, rotX: 16, rotY: -46, rotZ: -4 },
        to: { posX: 0, posY: -0.35, posZ: 10.2, rotX: 4, rotY: -12, rotZ: -1 },
      },
      {
        label: 'Hero Settle Creep',
        startTime: 2.8,
        endTime: 5.9,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.35, posZ: 10.2, rotX: 4, rotY: -12, rotZ: -1 },
        to: { posX: 0, posY: -0.35, posZ: 9.8, rotX: 3, rotY: 8, rotZ: 1 },
      },
    ],
  },
  {
    id: 'anim-fb-silk-pull-arc',
    name: 'FirstBank · Silk Pull Orbit',
    tags: ['FirstBank', 'Rotate', 'Zoom'],
    duration: 6.5,
    cameraAnimations: [
      {
        label: 'Pull Down Lean-In',
        startTime: 0.0,
        endTime: 3.4,
        easing: 'inOutCubic',
        from: { posX: 0, posY: -0.35, posZ: 10.4, rotX: 5, rotY: -16, rotZ: -2 },
        to: { posX: 0, posY: -0.38, posZ: 9.4, rotX: 2, rotY: 14, rotZ: 2 },
      },
      {
        label: 'Elastic Rebound Settle',
        startTime: 3.4,
        endTime: 6.5,
        easing: 'outExpo',
        from: { posX: 0, posY: -0.38, posZ: 9.4, rotX: 2, rotY: 14, rotZ: 2 },
        to: { posX: 0, posY: -0.34, posZ: 10.0, rotX: 4, rotY: -8, rotZ: -1 },
      },
    ],
  },
  {
    id: 'anim-fb-currency-glide',
    name: 'FirstBank · Multi-Currency Pan',
    tags: ['FirstBank', 'Pan', 'Slow'],
    duration: 6.2,
    cameraAnimations: [
      {
        label: 'Currency Glide Sweep',
        startTime: 0.0,
        endTime: 6.2,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.36, posZ: 10.0, rotX: 4, rotY: 16, rotZ: 2 },
        to: { posX: 0, posY: -0.36, posZ: 9.7, rotX: 3, rotY: -16, rotZ: -2 },
      },
    ],
  },
  {
    id: 'anim-fb-payment-push',
    name: 'FirstBank · Payment Focus Push',
    tags: ['FirstBank', 'Zoom', 'Multi-anim'],
    duration: 6.0,
    cameraAnimations: [
      {
        label: 'Authorize Intimate Push',
        startTime: 0.0,
        endTime: 3.2,
        easing: 'outExpo',
        from: { posX: 0, posY: -0.36, posZ: 10.4, rotX: 5, rotY: -14, rotZ: -1.5 },
        to: { posX: 0, posY: -0.36, posZ: 9.1, rotX: 2, rotY: 4, rotZ: 0.5 },
      },
      {
        label: 'Triumph Poise Hold',
        startTime: 3.2,
        endTime: 6.0,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.36, posZ: 9.1, rotX: 2, rotY: 4, rotZ: 0.5 },
        to: { posX: 0, posY: -0.34, posZ: 9.6, rotX: 3, rotY: -6, rotZ: -0.5 },
      },
    ],
  },
  {
    id: 'anim-fb-emv-light-dance',
    name: 'FirstBank · 3D EMV Light Dance',
    tags: ['FirstBank', 'Rotate', 'Multi-anim'],
    duration: 7.2,
    cameraAnimations: [
      {
        label: 'Left Specular Catch',
        startTime: 0.0,
        endTime: 3.6,
        easing: 'inOutCubic',
        from: { posX: 0, posY: -0.35, posZ: 10.1, rotX: 5, rotY: -22, rotZ: -2 },
        to: { posX: 0, posY: -0.35, posZ: 9.5, rotX: 3, rotY: 22, rotZ: 2 },
      },
      {
        label: 'Cryo-Lock Return',
        startTime: 3.6,
        endTime: 7.2,
        easing: 'inOutCubic',
        from: { posX: 0, posY: -0.35, posZ: 9.5, rotX: 3, rotY: 22, rotZ: 2 },
        to: { posX: 0, posY: -0.35, posZ: 10.0, rotX: 4, rotY: -12, rotZ: -1 },
      },
    ],
  },
  {
    id: 'anim-fb-executive-poise',
    name: 'FirstBank · Executive Upright Drift',
    tags: ['FirstBank', 'Slow', 'Simple'],
    duration: 6.5,
    cameraAnimations: [
      {
        label: 'Upright Poise Glide',
        startTime: 0.0,
        endTime: 6.5,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.35, posZ: 10.1, rotX: 3, rotY: 14, rotZ: 1.5 },
        to: { posX: 0, posY: -0.35, posZ: 9.6, rotX: 3, rotY: -14, rotZ: -1.5 },
      },
    ],
  },
  {
    id: 'anim-fb-wealth-float',
    name: 'FirstBank · Wealth Serene Float',
    tags: ['FirstBank', 'Slow', 'Pan'],
    duration: 6.5,
    cameraAnimations: [
      {
        label: 'Serene Upward Float',
        startTime: 0.0,
        endTime: 6.5,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.5, posZ: 10.1, rotX: 5, rotY: -16, rotZ: -1.5 },
        to: { posX: 0, posY: -0.25, posZ: 9.6, rotX: 3, rotY: 14, rotZ: 1.5 },
      },
    ],
  },
  {
    id: 'anim-fb-dark-morph-exit',
    name: 'FirstBank · Nightfall Morph & Exit',
    tags: ['FirstBank', 'Pan', 'Slow'],
    duration: 9.0,
    cameraAnimations: [
      {
        label: 'Obsidian Transform Glide',
        startTime: 0.0,
        endTime: 7.4,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.35, posZ: 10.0, rotX: 4, rotY: 14, rotZ: 1.5 },
        to: { posX: 0, posY: -0.35, posZ: 9.7, rotX: 3, rotY: -10, rotZ: -1 },
      },
      {
        label: 'Smooth Finale Exit',
        startTime: 7.4,
        endTime: 9.0,
        easing: 'inOutCubic',
        from: { posX: 0, posY: -0.35, posZ: 9.7, rotX: 3, rotY: -10, rotZ: -1 },
        to: { posX: 0, posY: -3.6, posZ: 11.4, rotX: 12, rotY: -16, rotZ: -2 },
      },
    ],
  },
  {
    id: 'anim-fb-brand-title-hold',
    name: 'FirstBank · Standalone Brand Stage',
    tags: ['FirstBank', 'Simple', 'Slow'],
    duration: 5.6,
    staticCamera: { posX: 0, posY: 0, posZ: 11.0, rotX: 0, rotY: 0, rotZ: 0 },
    cameraAnimations: [],
  },
  {
    id: 'anim-fb-author-finale-hold',
    name: 'FirstBank · Author Signature Stage',
    tags: ['FirstBank', 'Simple', 'Slow'],
    duration: 4.0,
    staticCamera: { posX: 0, posY: 0, posZ: 11.0, rotX: 0, rotY: 0, rotZ: 0 },
    cameraAnimations: [],
  },
];

const FB_PRESET_MAP = Object.fromEntries(FIRSTBANK_ANIMATION_PRESETS.map((p) => [p.id, p]));

function fbPhoneDevice(clipFile = null, overrides = {}) {
  return {
    uid: 'dev-fb-1',
    deviceId: 'iphone-18-pro',
    caseColor: FB_TITANIUM,
    browserStyle: 'safari-dark',
    screenPreset: 'fintech',
    customScreenUrl: clipFile ? `/firstbank-pack/clips/${clipFile}` : null,
    customScreenType: clipFile ? 'video' : null,
    landscape: false,
    shadowPreset: 'none',
    shadowIntensity: 0,
    shadowWeight: 0,
    reflectionIntensity: 0.42,
    position: { x: 0, y: -0.36, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
    animations: [],
    ...overrides,
  };
}

function fbText({
  id,
  text,
  fontSize = 78,
  fontWeight = 800,
  fontFamily = 'Plus Jakarta Sans',
  color = '#FFFFFF',
  accentColor = FB_GOLD_BRIGHT,
  bgColor = '#03286A',
  bgOpacity = 0,
  y = -34,
  x = 0,
  startTime = 0.08,
  duration = 5.4,
  kineticPreset = 'mask-slice-up',
  kineticGranularity = 'word',
  letterSpacing = -2.2,
}) {
  return {
    id,
    type: 'text',
    text,
    fontFamily,
    fontSize,
    fontWeight,
    italic: false,
    lineHeight: 1.04,
    letterSpacing,
    align: 'center',
    color,
    colorOpacity: 100,
    fillPreset: 'solid',
    accentColor,
    autoContrast: false,
    bgColor,
    bgOpacity,
    behind: false,
    hidden: false,
    x,
    y,
    scale: 1,
    opacity: 1,
    blur: 0,
    rotation: 0,
    startTime,
    duration,
    easing: 'outBack',
    animation: 'fadeUp',
    kineticPreset,
    kineticGranularity,
    kineticOrder: 'forward',
    kineticLoop: 'none',
    kineticOut: 'none',
    animateBy: 'line',
    speed: 0.52,
    stagger: 0.1,
    delay: 0,
    lastWordDelay: 0,
    animateOut: false,
    clip: true,
    shadow: false,
  };
}

function fbSceneSlide({
  slideTitle,
  duration,
  isNavy,
  clipFile,
  presetId,
  subText,
  headlineText,
  includePhone = true,
  extraOverlays = [],
}) {
  const preset = FB_PRESET_MAP[presetId] || FIRSTBANK_ANIMATION_PRESETS[0];
  const camAnims = (preset.cameraAnimations || []).map((c, idx) => ({
    ...c,
    id: `cam-fb-${slideTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${idx}`,
  }));
  const inkMain = isNavy ? '#FFFFFF' : FB_NAVY;
  const inkSub = isNavy ? '#BBD6FB' : '#4C6180';

  const overlays = [];
  if (subText) {
    overlays.push(
      fbText({
        id: `sub-${slideTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        text: subText,
        fontSize: 24,
        fontWeight: 600,
        color: inkSub,
        y: includePhone ? -41.5 : -10,
        startTime: 0.05,
        duration: Math.max(1.5, duration - 0.1),
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'line',
        letterSpacing: -0.4,
      })
    );
  }
  if (headlineText) {
    overlays.push(
      fbText({
        id: `head-${slideTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
        text: headlineText,
        fontSize: includePhone ? 76 : 92,
        fontWeight: 800,
        color: inkMain,
        accentColor: isNavy ? FB_GOLD_BRIGHT : FB_GOLD,
        y: includePhone ? -34 : 0,
        startTime: 0.12,
        duration: Math.max(1.5, duration - 0.15),
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'word',
        letterSpacing: -2.6,
      })
    );
  }
  overlays.push(...extraOverlays);

  return {
    title: slideTitle,
    duration,
    background: {
      type: 'color',
      color: isNavy ? FB_NAVY : FB_LIGHT,
      fade: false,
      surfaceId: isNavy ? 'pure-black' : 'pure-white',
    },
    environment: { mode: 'preset', presetId: 'studio', intensity: isNavy ? 1.25 : 1.08, rotation: 22 },
    camera: camAnims.length
      ? { ...camAnims[0].from, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false }
      : { posX: 0, posY: 0, posZ: 11.0, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: camAnims,
    devices: includePhone ? [fbPhoneDevice(clipFile)] : [],
    overlays,
  };
}

// ============================================================================
// 1. ALL 16 STANDALONE PER-FRAME / PER-SCENE TEMPLATES (100% Editable!)
// ============================================================================
const SCENE_DEFS = [
  {
    id: 'tpl-fb-01-brand-intro',
    name: 'FirstBank 01 · Brand Emblem Intro',
    badge: 'FirstBank · 5.6s',
    thumb: '/firstbank-pack/thumbs/qc_00_002.4s.jpg',
    duration: 5.6,
    isNavy: true,
    includePhone: false,
    clipFile: null,
    presetId: 'anim-fb-brand-title-hold',
    subText: 'SINCE 1894',
    headlineText: 'FirstBank',
    extraOverlays: [
      fbText({
        id: 'fb01-tagline',
        text: 'Trust had a name. Now it has a feeling.',
        fontSize: 32,
        fontWeight: 600,
        color: FB_GOLD_BRIGHT,
        y: 11,
        startTime: 0.35,
        duration: 5.1,
        letterSpacing: -0.6,
      }),
    ],
  },
  {
    id: 'tpl-fb-02-onboarding-hero',
    name: 'FirstBank 02 · Sculpted Onboarding Reveal',
    badge: 'FirstBank · 5.9s',
    thumb: '/firstbank-pack/thumbs/qc_01_008.2s.jpg',
    duration: 5.9,
    isNavy: true,
    clipFile: 'clip_intro.mp4',
    presetId: 'anim-fb-titanium-rise',
    subText: 'A new standard',
    headlineText: 'Meet FirstBank.',
  },
  {
    id: 'tpl-fb-03-pull-down-silk',
    name: 'FirstBank 03 · Pull Down Silk Gesture',
    badge: 'FirstBank · 5.5s',
    thumb: '/firstbank-pack/thumbs/qc_02_014.8s.jpg',
    duration: 5.5,
    isNavy: false,
    clipFile: 'clip_ptr.mp4',
    presetId: 'anim-fb-silk-pull-arc',
    subText: 'Fluid silk physics',
    headlineText: 'Pull down.',
  },
  {
    id: 'tpl-fb-04-feel-it-breathe',
    name: 'FirstBank 04 · Feel It Breathe Rebound',
    badge: 'FirstBank · 7.0s',
    thumb: '/firstbank-pack/thumbs/qc_03_019.2s.jpg',
    duration: 7.0,
    isNavy: false,
    clipFile: 'clip_ptr.mp4',
    presetId: 'anim-fb-silk-pull-arc',
    subText: 'Built to respond',
    headlineText: 'Feel it breathe.',
  },
  {
    id: 'tpl-fb-05-every-account',
    name: 'FirstBank 05 · Multi-Currency Deck',
    badge: 'FirstBank · 6.0s',
    thumb: '/firstbank-pack/thumbs/qc_04_028.5s.jpg',
    duration: 6.0,
    isNavy: true,
    clipFile: 'clip_home_swipe.mp4',
    presetId: 'anim-fb-currency-glide',
    subText: 'Naira · Current · USD',
    headlineText: 'Every account.',
  },
  {
    id: 'tpl-fb-06-fluid-glide',
    name: 'FirstBank 06 · Real-Time Balance Roll',
    badge: 'FirstBank · 6.5s',
    thumb: '/firstbank-pack/thumbs/qc_05_034.0s.jpg',
    duration: 6.5,
    isNavy: true,
    clipFile: 'clip_home_swipe.mp4',
    presetId: 'anim-fb-currency-glide',
    subText: 'Real-time balance roll',
    headlineText: 'One fluid glide.',
  },
  {
    id: 'tpl-fb-07-tap-verify',
    name: 'FirstBank 07 · Instant NIP Account Verify',
    badge: 'FirstBank · 5.9s',
    thumb: '/firstbank-pack/thumbs/qc_06_040.8s.jpg',
    duration: 5.9,
    isNavy: false,
    clipFile: 'clip_transfer_pay.mp4',
    presetId: 'anim-fb-payment-push',
    subText: 'Instant NIP lookup',
    headlineText: 'Tap. Verify.',
  },
  {
    id: 'tpl-fb-08-authorize-pin',
    name: 'FirstBank 08 · Clipped-Notch PIN Authorize',
    badge: 'FirstBank · 5.8s',
    thumb: '/firstbank-pack/thumbs/qc_07_046.6s.jpg',
    duration: 5.8,
    isNavy: false,
    clipFile: 'clip_transfer_pay.mp4',
    presetId: 'anim-fb-payment-push',
    subText: 'Clipped-notch security',
    headlineText: 'Quietly authorized.',
  },
  {
    id: 'tpl-fb-09-payment-instant',
    name: 'FirstBank 09 · Payment Success Triumph',
    badge: 'FirstBank · 5.8s',
    thumb: '/firstbank-pack/thumbs/qc_08_050.8s.jpg',
    duration: 5.8,
    isNavy: true,
    clipFile: 'clip_transfer_pay.mp4',
    presetId: 'anim-fb-payment-push',
    subText: 'Weightless settlement',
    headlineText: 'Sent in an instant.',
  },
  {
    id: 'tpl-fb-10-emv-card-flip',
    name: 'FirstBank 10 · 3D Flipping EMV Card',
    badge: 'FirstBank · 7.0s',
    thumb: '/firstbank-pack/thumbs/qc_09_058.2s.jpg',
    duration: 7.0,
    isNavy: true,
    clipFile: 'clip_cards_3d.mp4',
    presetId: 'anim-fb-emv-light-dance',
    subText: 'Interactive EMV craft',
    headlineText: 'Sculpted in light.',
  },
  {
    id: 'tpl-fb-11-cryo-lock-shield',
    name: 'FirstBank 11 · Instant Cryo-Lock Shield',
    badge: 'FirstBank · 7.5s',
    thumb: '/firstbank-pack/thumbs/qc_10_065.4s.jpg',
    duration: 7.5,
    isNavy: true,
    clipFile: 'clip_cards_3d.mp4',
    presetId: 'anim-fb-emv-light-dance',
    subText: 'Instant Cryo-Lock',
    headlineText: 'Freeze in a heartbeat.',
  },
  {
    id: 'tpl-fb-12-scan-and-settle',
    name: 'FirstBank 12 · Scan & Settle Payments Hub',
    badge: 'FirstBank · 6.5s',
    thumb: '/firstbank-pack/thumbs/qc_11_074.8s.jpg',
    duration: 6.5,
    isNavy: false,
    clipFile: 'clip_payments_qr.mp4',
    presetId: 'anim-fb-executive-poise',
    subText: 'Optical QR & bills',
    headlineText: 'Scan and settle.',
  },
  {
    id: 'tpl-fb-13-global-clarity-fx',
    name: 'FirstBank 13 · Global Wealth & FX Clarity',
    badge: 'FirstBank · 12.0s',
    thumb: '/firstbank-pack/thumbs/qc_12_085.5s.jpg',
    duration: 12.0,
    isNavy: true,
    clipFile: 'clip_wealth_fx.mp4',
    presetId: 'anim-fb-wealth-float',
    subText: 'Investments & FX',
    headlineText: 'Global clarity.',
  },
  {
    id: 'tpl-fb-14-crafted-for-light',
    name: 'FirstBank 14 · Adaptive Light Mode Hub',
    badge: 'FirstBank · 4.0s',
    thumb: '/firstbank-pack/thumbs/qc_13_095.4s.jpg',
    duration: 4.0,
    isNavy: false,
    clipFile: 'clip_dark_mode.mp4',
    presetId: 'anim-fb-executive-poise',
    subText: 'Adaptive elegance',
    headlineText: 'Crafted for light.',
  },
  {
    id: 'tpl-fb-15-born-for-the-night',
    name: 'FirstBank 15 · Obsidian Royal Navy Night',
    badge: 'FirstBank · 5.5s',
    thumb: '/firstbank-pack/thumbs/qc_14_099.6s.jpg',
    duration: 5.5,
    isNavy: true,
    clipFile: 'clip_dark_mode.mp4',
    presetId: 'anim-fb-dark-morph-exit',
    subText: 'Obsidian Royal Navy',
    headlineText: 'Born for the night.',
  },
  {
    id: 'tpl-fb-16-author-finale',
    name: 'FirstBank 16 · Standalone Author Finale',
    badge: 'FirstBank · 4.0s',
    thumb: '/firstbank-pack/thumbs/qc_15_108.2s.jpg',
    duration: 4.0,
    isNavy: true,
    includePhone: false,
    clipFile: null,
    presetId: 'anim-fb-author-finale-hold',
    subText: 'Reimagined & Engineered by',
    headlineText: 'Daniel Innocent',
    extraOverlays: [
      fbText({
        id: 'fb16-handle-pill',
        text: '@mdtbmw',
        fontFamily: 'DM Mono',
        fontSize: 26,
        fontWeight: 700,
        color: '#01143A',
        bgColor: FB_GOLD,
        bgOpacity: 100,
        y: 12,
        startTime: 0.3,
        duration: 3.6,
        letterSpacing: 1.5,
      }),
    ],
  },
];

export const FIRSTBANK_CLIP_TEMPLATES = SCENE_DEFS.map((def) => {
  const slide = fbSceneSlide({
    slideTitle: def.name,
    duration: def.duration,
    isNavy: def.isNavy,
    clipFile: def.clipFile,
    presetId: def.presetId,
    subText: def.subText,
    headlineText: def.headlineText,
    includePhone: def.includePhone !== false,
    extraOverlays: def.extraOverlays || [],
  });
  return {
    id: def.id,
    name: def.name,
    category: 'Clip',
    pack: 'firstbank-3d',
    designStyle: 'minimal-flat',
    deviceType: 'Phone',
    brand: 'FirstBank',
    movements: ['FirstBank', 'Rotate', 'Zoom'],
    popular: true,
    badge: def.badge,
    previewImage: def.thumb,
    duration: def.duration,
    aspectRatio: 'ig-reel',
    background: slide.background,
    environment: slide.environment,
    camera: slide.camera,
    cameraAnimations: slide.cameraAnimations,
    devices: slide.devices,
    overlays: slide.overlays,
  };
});

// ============================================================================
// 2. COMPLETE FULL 1 MINUTE 50 SECOND (110s) MULTI-SLIDE MASTER TEMPLATE
// ============================================================================
export const FIRSTBANK_FULL_TEMPLATES = [
  {
    id: 'full-firstbank-1m50s-presentation',
    name: 'FirstBank Mobile · Full 1:50 3D Presentation',
    category: 'Full',
    pack: 'firstbank-3d',
    designStyle: 'minimal-flat',
    deviceType: 'Phone',
    brand: 'FirstBank',
    movements: ['FirstBank', 'Multi-anim', 'Rotate'],
    popular: true,
    badge: '1:50 · 16 Scenes',
    previewImage: '/firstbank-pack/thumbs/qc_08_050.8s.jpg',
    duration: 110.0,
    aspectRatio: 'ig-reel',
    background: { type: 'color', color: FB_NAVY, fade: false, surfaceId: 'pure-black' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.2, rotation: 22 },
    camera: { posX: 0, posY: -0.36, posZ: 10.0, rotX: 4, rotY: -12, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: FIRSTBANK_ANIMATION_PRESETS[0].cameraAnimations,
    devices: [fbPhoneDevice('clip_transfer_pay.mp4')],
    overlays: [],
    // Complete ordered 16-scene timeline summing to 110.0s!
    slides: SCENE_DEFS.map((def, idx) =>
      fbSceneSlide({
        slideTitle: `${String(idx + 1).padStart(2, '0')} · ${def.name.replace(/^FirstBank \d+ · /, '')}`,
        duration: def.duration,
        isNavy: def.isNavy,
        clipFile: def.clipFile,
        presetId: def.presetId,
        subText: def.subText,
        headlineText: def.headlineText,
        includePhone: def.includePhone !== false,
        extraOverlays: def.extraOverlays || [],
      })
    ),
  },
];
