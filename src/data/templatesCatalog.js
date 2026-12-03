/**
 * DemoPage Ready-Made Animation Presets & Complete Template Library
 * Every template and animation preset drives real 3D camera + device keyframes & optional Text Behind / Front overlays.
 * NOTE: do not put counts in this comment — they go stale. The live counts
 * are ALL_TEMPLATES.length (clips + full) in the app; the command-palette
 * label reads it dynamically. (Was "92: 58 + 34" — the real count was 101:
 * 66 clips + 35 full. The FirstBank pack's SCENE_DEFS.map entries were
 * missed by the hand count.)
 */

import {
  FIRSTBANK_ANIMATION_PRESETS,
  FIRSTBANK_CLIP_TEMPLATES,
  FIRSTBANK_FULL_TEMPLATES,
} from './firstbankTemplatesPack';

export const ANIMATION_PRESETS = [
  ...FIRSTBANK_ANIMATION_PRESETS,
  {
    id: 'anim-tilted-zoom-out',
    name: 'Tilted Zoom Out',
    tags: ['Zoom', 'Rotate'],
    duration: 4.0,
    cameraAnimations: [
      {
        label: 'Tilted Zoom Out',
        startTime: 0.3,
        endTime: 2.3,
        easing: 'outCubic',
        from: { posX: -0.35, posY: -0.3, posZ: 6.2, rotX: 20, rotY: -32, rotZ: -7 },
        to: { posX: 0, posY: 0, posZ: 9.6, rotX: 0, rotY: 0, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-spin-up',
    name: 'Spin Up Hero',
    tags: ['Spin', 'Fast'],
    duration: 3.8,
    cameraAnimations: [
      {
        label: 'Spin Rise',
        startTime: 0.2,
        endTime: 2.4,
        easing: 'outQuint',
        from: { posX: 0, posY: -2.2, posZ: 12.2, rotX: 26, rotY: -180, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.2, rotX: 4, rotY: 12, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-360-turntable',
    name: '360° Full Showcase',
    tags: ['Spin', 'Rotate'],
    duration: 5.0,
    cameraAnimations: [
      {
        label: '360 Turntable',
        startTime: 0.15,
        endTime: 4.85,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0, posZ: 9.6, rotX: 8, rotY: -180, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.6, rotX: 8, rotY: 180, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-back-to-front-flip',
    name: 'Back-to-Front Flip',
    tags: ['Spin', 'Fast'],
    duration: 4.0,
    cameraAnimations: [
      {
        label: 'Rear Reveal Flip',
        startTime: 0.25,
        endTime: 2.2,
        easing: 'outExpo',
        from: { posX: 0, posY: 0, posZ: 8.6, rotX: 12, rotY: 195, rotZ: -5 },
        to: { posX: 0, posY: 0, posZ: 9.4, rotX: 4, rotY: -10, rotZ: 0 },
      },
      {
        label: 'Gentle Hold Drift',
        startTime: 2.2,
        endTime: 3.9,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0, posZ: 9.4, rotX: 4, rotY: -10, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.0, rotX: -2, rotY: 8, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-dramatic-flyby',
    name: 'Dramatic Flyby',
    tags: ['Fast', 'Pan', 'Zoom'],
    duration: 4.2,
    cameraAnimations: [
      {
        label: 'Low Swoop',
        startTime: 0.15,
        endTime: 2.1,
        easing: 'outExpo',
        from: { posX: -2.2, posY: -1.4, posZ: 5.4, rotX: -28, rotY: -54, rotZ: 14 },
        to: { posX: 0, posY: 0, posZ: 9.4, rotX: 6, rotY: 16, rotZ: 0 },
      },
      {
        label: 'Settle Pan',
        startTime: 2.1,
        endTime: 4.0,
        easing: 'inOutQuad',
        from: { posX: 0, posY: 0, posZ: 9.4, rotX: 6, rotY: 16, rotZ: 0 },
        to: { posX: 0.2, posY: 0.1, posZ: 9.9, rotX: 2, rotY: -8, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-bottom-rise',
    name: 'Rise From Bottom',
    tags: ['Pan', 'Slow'],
    duration: 4.0,
    cameraAnimations: [
      {
        label: 'Vertical Entrance',
        startTime: 0.2,
        endTime: 2.1,
        easing: 'outQuint',
        from: { posX: 0, posY: 4.2, posZ: 10.2, rotX: 16, rotY: -18, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.4, rotX: 3, rotY: 0, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-flat-lay-glide',
    name: 'Flat Lay Top Glide',
    tags: ['Slow', 'Pan'],
    duration: 4.5,
    cameraAnimations: [
      {
        label: 'Overhead Sweep',
        startTime: 0.15,
        endTime: 4.3,
        easing: 'inOutCubic',
        from: { posX: -1.1, posY: 0.5, posZ: 10.4, rotX: 48, rotY: -16, rotZ: -26 },
        to: { posX: 0.8, posY: -0.3, posZ: 8.8, rotX: 34, rotY: 14, rotZ: -12 },
      },
    ],
  },
  {
    id: 'anim-slow-studio-drift',
    name: 'Slow Studio Drift',
    tags: ['Slow', 'Simple'],
    duration: 4.5,
    cameraAnimations: [
      {
        label: 'Studio Drift',
        startTime: 0.1,
        endTime: 4.4,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0, posZ: 9.8, rotX: 5, rotY: -18, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.2, rotX: -4, rotY: 18, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-whip-pan',
    name: 'Fast Whip Pan',
    tags: ['Fast', 'Pan'],
    duration: 3.4,
    cameraAnimations: [
      {
        label: 'Whip Entrance',
        startTime: 0.1,
        endTime: 1.1,
        easing: 'outExpo',
        from: { posX: -4.8, posY: 0, posZ: 11.4, rotX: 0, rotY: -68, rotZ: 8 },
        to: { posX: 0, posY: 0, posZ: 9.0, rotX: 4, rotY: 12, rotZ: 0 },
      },
      {
        label: 'Micro Push',
        startTime: 1.1,
        endTime: 3.3,
        easing: 'outQuad',
        from: { posX: 0, posY: 0, posZ: 9.0, rotX: 4, rotY: 12, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 8.4, rotX: 0, rotY: -6, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-corner-peek',
    name: 'Corner Peek Zoom',
    tags: ['Zoom', 'Slow'],
    duration: 4.0,
    cameraAnimations: [
      {
        label: 'Macro Corner Pull',
        startTime: 0.2,
        endTime: 2.6,
        easing: 'outCubic',
        from: { posX: 0.9, posY: 1.4, posZ: 4.8, rotX: -14, rotY: 28, rotZ: -8 },
        to: { posX: 0, posY: 0, posZ: 9.5, rotX: 4, rotY: -12, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-low-angle-power',
    name: 'Low-Angle Hero',
    tags: ['Zoom', 'Rotate'],
    duration: 4.2,
    cameraAnimations: [
      {
        label: 'Monumental Rise',
        startTime: 0.2,
        endTime: 3.8,
        easing: 'inOutCubic',
        from: { posX: 0, posY: -0.9, posZ: 7.4, rotX: -26, rotY: -26, rotZ: 4 },
        to: { posX: 0, posY: 0.1, posZ: 9.6, rotX: 6, rotY: 18, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-vertigo-pull',
    name: 'Vertigo Zoom Punch',
    tags: ['Zoom', 'Fast'],
    duration: 3.6,
    cameraAnimations: [
      {
        label: 'Punch Pull',
        startTime: 0.15,
        endTime: 1.65,
        easing: 'outBack',
        from: { posX: 0.2, posY: -0.4, posZ: 5.2, rotX: -18, rotY: 34, rotZ: 9 },
        to: { posX: 0, posY: 0, posZ: 9.5, rotX: 2, rotY: -8, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-floating-levitate',
    name: 'Floating Levitate',
    tags: ['Slow', 'Multi-anim'],
    duration: 5.0,
    cameraAnimations: [
      {
        label: 'Float Up',
        startTime: 0.0,
        endTime: 2.5,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0.35, posZ: 9.4, rotX: 8, rotY: -20, rotZ: -4 },
        to: { posX: 0, posY: -0.35, posZ: 8.9, rotX: -6, rotY: 16, rotZ: 4 },
      },
      {
        label: 'Float Return',
        startTime: 2.5,
        endTime: 5.0,
        easing: 'inOutSine',
        from: { posX: 0, posY: -0.35, posZ: 8.9, rotX: -6, rotY: 16, rotZ: 4 },
        to: { posX: 0, posY: 0.35, posZ: 9.4, rotX: 8, rotY: -20, rotZ: -4 },
      },
    ],
  },
  {
    id: 'anim-bounce-pop',
    name: 'Spring Bounce Pop',
    tags: ['Fast', 'Zoom'],
    duration: 3.5,
    cameraAnimations: [
      {
        label: 'Spring Pop',
        startTime: 0.15,
        endTime: 1.5,
        easing: 'outBack',
        from: { posX: 0, posY: 0, posZ: 16.5, rotX: 16, rotY: -45, rotZ: -12 },
        to: { posX: 0, posY: 0, posZ: 9.2, rotX: 2, rotY: 8, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-swing-lr',
    name: 'Orbit Left to Right',
    tags: ['Rotate', 'Slow'],
    duration: 4.6,
    cameraAnimations: [
      {
        label: 'Wide Orbit',
        startTime: 0.15,
        endTime: 4.4,
        easing: 'inOutCubic',
        from: { posX: 0, posY: 0.2, posZ: 10.2, rotX: 12, rotY: -46, rotZ: 0 },
        to: { posX: 0, posY: 0.2, posZ: 10.2, rotX: 12, rotY: 46, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-laptop-unfold',
    name: 'Laptop Lid Unfold',
    tags: ['Slow', 'Multi-anim'],
    duration: 4.5,
    cameraAnimations: [
      {
        label: 'Hero Orbit',
        startTime: 0.2,
        endTime: 4.2,
        easing: 'inOutCubic',
        from: { posX: 0, posY: 0.45, posZ: 11.4, rotX: 20, rotY: -32, rotZ: 0 },
        to: { posX: 0, posY: 0.2, posZ: 9.8, rotX: 9, rotY: 18, rotZ: 0 },
      },
    ],
    deviceLidAnimation: { startTime: 0.2, endTime: 1.9, easing: 'outExpo', fromLid: 16, toLid: 108 },
  },
  {
    id: 'anim-laptop-close-open',
    name: 'Laptop Open & Push-In',
    tags: ['Zoom', 'Multi-anim'],
    duration: 4.8,
    cameraAnimations: [
      {
        label: 'Push To Screen',
        startTime: 0.4,
        endTime: 4.2,
        easing: 'outCubic',
        from: { posX: 0, posY: 0.6, posZ: 12.6, rotX: 26, rotY: -22, rotZ: 0 },
        to: { posX: 0, posY: 0.25, posZ: 8.6, rotX: 5, rotY: 6, rotZ: 0 },
      },
    ],
    deviceLidAnimation: { startTime: 0.15, endTime: 2.1, easing: 'outQuint', fromLid: 8, toLid: 106 },
  },
  {
    id: 'anim-macro-pullback',
    name: 'Macro Detail Pullback',
    tags: ['Zoom', 'Slow'],
    duration: 4.4,
    cameraAnimations: [
      {
        label: 'Macro Pullback',
        startTime: 0.15,
        endTime: 3.8,
        easing: 'outQuart',
        from: { posX: -0.45, posY: 0.85, posZ: 4.2, rotX: 14, rotY: -24, rotZ: -5 },
        to: { posX: 0, posY: 0, posZ: 9.8, rotX: 4, rotY: 10, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-diagonal-roll',
    name: 'Diagonal Dutch Roll',
    tags: ['Rotate', 'Fast'],
    duration: 4.0,
    cameraAnimations: [
      {
        label: 'Dutch Sweep',
        startTime: 0.2,
        endTime: 2.6,
        easing: 'inOutExpo',
        from: { posX: -0.6, posY: 0.3, posZ: 7.4, rotX: 22, rotY: -38, rotZ: -22 },
        to: { posX: 0, posY: 0, posZ: 9.5, rotX: -4, rotY: 14, rotZ: 6 },
      },
    ],
  },
  {
    id: 'anim-reels-hook',
    name: 'Vertical Reels Hook',
    tags: ['Fast', 'Zoom', 'Spin'],
    duration: 3.6,
    cameraAnimations: [
      {
        label: 'Hook Snap',
        startTime: 0.08,
        endTime: 1.25,
        easing: 'outExpo',
        from: { posX: 0, posY: -1.4, posZ: 6.0, rotX: -22, rotY: -65, rotZ: 10 },
        to: { posX: 0, posY: 0, posZ: 9.2, rotX: 4, rotY: 8, rotZ: 0 },
      },
      {
        label: 'Slow Drift Out',
        startTime: 1.25,
        endTime: 3.5,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0, posZ: 9.2, rotX: 4, rotY: 8, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.8, rotX: -2, rotY: -10, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-isometric-showcase',
    name: 'Isometric Presentation',
    tags: ['Rotate', 'Slow'],
    duration: 4.5,
    cameraAnimations: [
      {
        label: 'Iso Glide',
        startTime: 0.2,
        endTime: 4.2,
        easing: 'inOutQuad',
        from: { posX: 0, posY: 0.2, posZ: 10.6, rotX: 22, rotY: -35, rotZ: -6 },
        to: { posX: 0, posY: 0.1, posZ: 9.4, rotX: 16, rotY: -22, rotZ: -2 },
      },
    ],
  },
  {
    id: 'anim-push-in',
    name: 'Cinematic Push-In',
    tags: ['Zoom', 'Slow'],
    duration: 4.5,
    cameraAnimations: [
      {
        label: 'Slow Push',
        startTime: 0.15,
        endTime: 4.3,
        easing: 'outCubic',
        from: { posX: 0, posY: 0, posZ: 12.4, rotX: 8, rotY: -14, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 7.8, rotX: 2, rotY: 6, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-double-spin',
    name: 'Double Action Spin',
    tags: ['Spin', 'Fast', 'Multi-anim'],
    duration: 4.4,
    cameraAnimations: [
      {
        label: 'Quick Spin In',
        startTime: 0.15,
        endTime: 1.9,
        easing: 'outBack',
        from: { posX: 0, posY: 0, posZ: 11.8, rotX: 18, rotY: -210, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 8.8, rotX: 4, rotY: 14, rotZ: 0 },
      },
      {
        label: 'Counter Glide',
        startTime: 2.1,
        endTime: 4.2,
        easing: 'inOutCubic',
        from: { posX: 0, posY: 0, posZ: 8.8, rotX: 4, rotY: 14, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.6, rotX: -4, rotY: -22, rotZ: 0 },
      },
    ],
  },
  {
    id: 'anim-still-hero',
    name: 'Clean Still Angle',
    tags: ['Still', 'Simple'],
    duration: 3.5,
    cameraAnimations: [],
    staticCamera: { posX: 0, posY: 0, posZ: 9.4, rotX: 8, rotY: -22, rotZ: 0 },
  },
];

const PRESET_MAP = Object.fromEntries(ANIMATION_PRESETS.map((a) => [a.id, a]));

function makeDevice({
  uid = 'dev-1',
  deviceId = 'iphone-18-pro',
  caseColor = '#1d1d1f',
  screenPreset = 'placeholder',
  landscape = false,
  shadowPreset = 'long-smooth',
  shadowWeight = 0.6,
  reflectionIntensity = 0.14,
  position = { x: 0, y: 0, z: 0 },
  rotation = { x: 0, y: 0, z: 0 },
  scale = { x: 1, y: 1, z: 1 },
  lidAngle = 108,
  animations = [],
}) {
  return {
    uid,
    deviceId,
    caseColor,
    screenPreset,
    landscape,
    shadowIntensity: 1.0,
    reflectionIntensity,
    shadowPreset,
    shadowWeight,
    shadowPos: { x: 0, y: 0, z: 0, wScale: 1, hScale: 1 },
    position,
    rotation,
    scale,
    lidAngle,
    animations,
  };
}

function makeClipTemplate({
  id,
  name,
  deviceId,
  deviceType,
  brand,
  caseColor,
  screenPreset = 'placeholder',
  presetId,
  aspectRatio = 'screen-4-3',
  bgType = 'color',
  bgColor = '#FFFFFF',
  fade = false,
  wallpaperId = 'nordic-wave-light',
  envId = 'studio',
  envIntensity = 1.05,
  shadowPreset = 'long-smooth',
  popular = false,
  landscape = false,
  extraDevices = null,
}) {
  const anim = PRESET_MAP[presetId] || ANIMATION_PRESETS[0];
  const camAnims = (anim.cameraAnimations || []).map((c, idx) => ({
    ...c,
    id: `${id}-cam-${idx + 1}`,
  }));
  const devAnims = anim.deviceLidAnimation
    ? [
        {
          id: `${id}-lid-1`,
          label: 'Lid Unfold',
          startTime: anim.deviceLidAnimation.startTime,
          endTime: anim.deviceLidAnimation.endTime,
          easing: anim.deviceLidAnimation.easing,
          from: { x: 0, y: -0.25, z: 0, rx: 0, ry: 0, rz: 0, lidAngle: anim.deviceLidAnimation.fromLid },
          to: { x: 0, y: -0.25, z: 0, rx: 0, ry: 0, rz: 0, lidAngle: anim.deviceLidAnimation.toLid },
        },
      ]
    : [];

  const isWide = deviceType === 'Laptop' || deviceType === 'Monitor' || deviceType === 'Universal';
  const scaledCamAnims = camAnims.map((c) =>
    isWide
      ? {
          ...c,
          from: { ...c.from, posZ: Math.max(7.2, (c.from.posZ || 9.6) + 1.5) },
          to: { ...c.to, posZ: Math.max(8.5, (c.to.posZ || 9.6) + 1.5) },
        }
      : c
  );

  const devices = extraDevices
    ? extraDevices
    : [
        makeDevice({
          uid: 'dev-1',
          deviceId,
          caseColor,
          screenPreset,
          landscape,
          shadowPreset,
          position: { x: 0, y: deviceType === 'Laptop' ? -0.25 : 0, z: 0 },
          animations: devAnims,
        }),
      ];

  const baseCam = anim.staticCamera
    ? { ...anim.staticCamera, posZ: isWide ? anim.staticCamera.posZ + 1.5 : anim.staticCamera.posZ, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false }
    : { posX: 0, posY: 0, posZ: isWide ? 11.0 : 9.6, rotX: 4, rotY: -12, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false };

  const designStyle =
    bgType === 'surface'
      ? 'minimal-flat'
      : bgType === 'color' && !fade
        ? 'minimal-flat'
        : 'gradient-cinema';

  return {
    id,
    name,
    category: 'Clip',
    designStyle,
    deviceType,
    brand,
    movements: anim.tags,
    popular,
    duration: anim.duration,
    aspectRatio,
    background: { type: bgType, color: bgColor, fade, wallpaperId },
    environment: { mode: 'preset', presetId: envId, intensity: envIntensity, rotation: 20 },
    camera: baseCam,
    cameraAnimations: scaledCamAnims,
    devices,
    overlays: [],
  };
}

function makeTextOv(opts) {
  return {
    id: opts.id,
    type: 'text',
    text: opts.text,
    fontFamily: opts.fontFamily || 'Geist',
    fontSize: opts.fontSize || 120,
    fontWeight: opts.fontWeight || 800,
    italic: Boolean(opts.italic),
    lineHeight: opts.lineHeight || 1.04,
    letterSpacing: opts.letterSpacing ?? -1.5,
    align: opts.align || 'center',
    color: opts.color || '#09090B',
    colorOpacity: opts.colorOpacity ?? 100,
    strokeWidth: opts.strokeWidth ?? 0,
    strokeColor: opts.strokeColor || '#000000',
    fillPreset: opts.fillPreset || 'solid',
    accentColor: opts.accentColor || '#09090B',
    autoContrast: opts.autoContrast ?? true,
    bgColor: opts.bgColor || '#09090B',
    bgOpacity: opts.bgOpacity ?? 0,
    behind: Boolean(opts.behind),
    hidden: false,
    x: opts.x || 0,
    y: opts.y || 0,
    scale: opts.scale ?? 1,
    opacity: opts.opacity ?? 1,
    blur: 0,
    rotation: opts.rotation || 0,
    startTime: opts.startTime ?? 0,
    duration: opts.duration ?? 4.2,
    easing: opts.easing || 'outCubic',
    animation: opts.animation || 'fadeUp',
    kineticPreset: opts.kineticPreset || 'none',
    kineticGranularity: opts.kineticGranularity || 'word',
    kineticOrder: opts.kineticOrder || 'forward',
    kineticLoop: opts.kineticLoop || 'none',
    kineticOut: opts.kineticOut || 'none',
    animateBy: opts.animateBy || 'line',
    speed: opts.speed ?? 0.55,
    stagger: opts.stagger ?? 0.14,
    delay: opts.delay ?? 0,
    lastWordDelay: 0,
    animateOut: opts.animateOut ?? false,
    clip: opts.clip ?? true,
    shadow: opts.shadow ?? false,
    // Plan 2: position keyframes for the overlay (x/y drift clips), e.g. the
    // dolly-out on the HyperFrames balloon-type clone. Defaults to none.
    animations: opts.animations || [],
  };
}

// Plan 2 (HyperFrames clone, Scene 2 "Desk + Comments Burst"): the camera
// pushes in slowly over the whole scene, but 2D desk props don't see the
// 3D camera — so each prop carries this scale clip to grow with the push-in
// (1 -> 1.12, matching posZ 10.2 -> 9.0). Keys scale only; x/y stay at base.
function pushInClip(id, label, startTime = 0, endTime = 6.3) {
  return {
    id, label, startTime, endTime, easing: 'outSine',
    from: { scale: 1 }, to: { scale: 1.12 },
  };
}

// Plan 2 (HyperFrames clone, Scene 3 "Effects Fan"): the dot backgrounds
// are SVG overlays of explicit <circle> elements — the SVG layer's simple
// path handles circles/paths, but a <pattern> fill would not survive it.
// dotGridSvg builds a uniform grid; dotClustersSvg scatters a few loose
// clusters (a tiny seeded RNG so the layout is stable across loads).
function dotGridSvg(gap = 30, r = 10, color = '#10B981', w = 1280, h = 720, whiteSpec = null) {
  // whiteSpec { xMax, yMin, p, seed }: dots inside the region (x < xMax*w,
  // y > yMin*h) turn white with probability p (seeded) — the reference
  // halftone has white dots forming soft shapes over the green field.
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`;
  let v = whiteSpec ? whiteSpec.seed : 1;
  const rnd = () => { v = (v * 16807) % 2147483647; return v / 2147483647; };
  for (let y = gap / 2; y < h; y += gap) {
    for (let x = gap / 2; x < w; x += gap) {
      let c = color;
      if (whiteSpec && x < whiteSpec.xMax * w && y > whiteSpec.yMin * h && rnd() < whiteSpec.p) c = '#F4F4F5';
      s += `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
    }
  }
  return s + '</svg>';
}
function dotClustersSvg(seed = 7, count = 42, w = 1280, h = 720) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`;
  let v = seed;
  const rnd = () => { v = (v * 16807) % 2147483647; return v / 2147483647; };
  for (let i = 0; i < count; i++) {
    // Clusters hug the frame edges (the reference dots gather at the edges
    // while the strip scrolls); each cluster is 2-4 dots around a centre.
    const edge = rnd();
    const cx = edge < 0.5 ? rnd() * 220 : w - rnd() * 220;
    const cy = rnd() * h;
    const n = 2 + Math.floor(rnd() * 3);
    for (let j = 0; j < n; j++) {
      const dx = (rnd() - 0.5) * 44, dy = (rnd() - 0.5) * 44;
      const c = rnd() < 0.72 ? '#34D399' : '#F4F4F5';
      s += `<circle cx="${(cx + dx).toFixed(0)}" cy="${(cy + dy).toFixed(0)}" r="${(5 + rnd() * 3).toFixed(0)}" fill="${c}"/>`;
    }
  }
  return s + '</svg>';
}

// Plan 2 (HyperFrames clone, Scene 4 "Generate · Bloom"): the flower is a
// Venn bloom — 5 overlapping circles on a ring, fill-opacity 0.85 so the
// overlaps blend into petals. `rotation` rotates the whole ring (the turn
// is a crossfade between 3 variants at 0/25/50 deg — overlay clips cannot
// key rotation). The emblem is the same palette as one circle with 5 petal
// circles inside. The gradient background is a linearGradient rect.
//
// Re-verification (3 Dec 2026): the ref circles are NOT flat solids — each
// is a vertical gradient (measured from ref frame 0251), so each circle
// gets its own linearGradient (top → mid → bottom). Ring order, clockwise
// from top: magenta, green, mint, orange→green→purple, purple-magenta.
// The centre is the ref's small pink diamond (a pink circle here).
const FLOWER_COLORS = ['#34D399', '#A7F3D0', '#7C3AED', '#DB2777', '#581C87'];
const FLOWER_GRADIENTS = [
  ['#921161', '#B13E61', '#D4608F'],
  ['#196643', '#1BA460', '#56D290'],
  ['#796A76', '#69F399', '#51F8A4'],
  ['#B5B07A', '#83D48F', '#731E94'],
  ['#A12A60', '#B34665', '#9A7974'],
];
function flowerSvg(rotation = 0, size = 720) {
  const c = size / 2, R = size * 0.30, r = size * 0.20;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><defs>`;
  for (let i = 0; i < 5; i++) {
    const g = FLOWER_GRADIENTS[i];
    s += `<linearGradient id="fg${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="0.5" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient>`;
  }
  s += `</defs><g transform="rotate(${rotation} ${c} ${c})">`;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    s += `<circle cx="${(c + R * Math.cos(a)).toFixed(0)}" cy="${(c + R * Math.sin(a)).toFixed(0)}" r="${r.toFixed(0)}" fill="url(#fg${i})" fill-opacity="0.85"/>`;
  }
  s += `<circle cx="${c}" cy="${c}" r="${(r * 0.62).toFixed(0)}" fill="#EC4899" fill-opacity="0.9"/>`;
  return s + '</g></svg>';
}
function emblemSvg(size = 720) {
  const c = size / 2, R = size * 0.26, r = size * 0.17;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}"><defs><linearGradient id="eg0" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E7A4C"/><stop offset="1" stop-color="#4ADE80"/></linearGradient>`;
  for (let i = 0; i < 5; i++) {
    const g = FLOWER_GRADIENTS[(i + 2) % 5];
    s += `<linearGradient id="eg${i + 1}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${g[0]}"/><stop offset="0.5" stop-color="${g[1]}"/><stop offset="1" stop-color="${g[2]}"/></linearGradient>`;
  }
  s += `</defs><circle cx="${c}" cy="${c}" r="${(size * 0.42).toFixed(0)}" fill="url(#eg0)" fill-opacity="0.9"/>`;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    s += `<circle cx="${(c + R * Math.cos(a)).toFixed(0)}" cy="${(c + R * Math.sin(a)).toFixed(0)}" r="${r.toFixed(0)}" fill="url(#eg${i + 1})" fill-opacity="0.85"/>`;
  }
  return s + '</svg>';
}
function gradientBgSvg(w = 1280, h = 720, stops = ['#A855F7', '#EC4899', '#22C55E']) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${stops[0]}"/><stop offset="0.45" stop-color="${stops[1]}"/><stop offset="1" stop-color="${stops[2]}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#g)"/></svg>`;
}

// Plan 2 (HyperFrames clone, Scene 5 "Tunnel"): the nested-frame zoom-out
// needs a line grid and a stroke-only Venn flower. gridSvg draws uniform
// vertical + horizontal lines; flowerOutlineSvg draws the same 5-circle
// ring as flowerSvg but as outlines (no fill) so it reads as a wireframe.
function gridSvg(gap = 60, color = '#34D399', w = 1280, h = 720, dash = '') {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`;
  const da = dash ? ` stroke-dasharray="${dash}"` : '';
  for (let x = 0; x <= w; x += gap) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-width="2"${da}/>`;
  for (let y = 0; y <= h; y += gap) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${color}" stroke-width="2"${da}/>`;
  return s + '</svg>';
}
// Plan 2 re-verify (HyperFrames Scene 5 fix): the reference tunnel's white
// card has a black grid WINDOW cut into it — the grid is visible only
// inside that window, not across the whole white card. gridWindowSvg is
// that window: a black rect + the same grid lines, as one overlay that
// sits above the white card and shrinks with the grid. The rect carries
// stroke="#000000" (its fill) so the renderer's auto-outline does not
// draw a green border around the window (SVG stroke trap, fomo lesson).
function gridWindowSvg(gap = 60, color = '#34D399', w = 1280, h = 720) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`
    + `<rect width="${w}" height="${h}" fill="#000000" stroke="#000000" stroke-width="2"/>`;
  for (let x = 0; x <= w; x += gap) s += `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="${color}" stroke-width="2"/>`;
  for (let y = 0; y <= h; y += gap) s += `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="${color}" stroke-width="2"/>`;
  return s + '</svg>';
}
function flowerOutlineSvg(size = 720) {
  const c = size / 2, R = size * 0.30, r = size * 0.20;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">`;
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    s += `<circle cx="${(c + R * Math.cos(a)).toFixed(0)}" cy="${(c + R * Math.sin(a)).toFixed(0)}" r="${r.toFixed(0)}" fill="none" stroke="#34D399" stroke-width="6"/>`;
  }
  return s + '</svg>';
}

// Plan 2 (HyperFrames clone, Scene 7): the photo card's grow-in
// (3.2-3.7s) and the two blur pulses (5.3-5.8s, 6.2-6.4s). A single
// clip cannot blur in then out, so each pulse is an in-clip + an out-clip.
function hf7Grow(prefix, x, y) {
  return [
    { id: prefix + '-grow', label: 'Grow In', startTime: 3.2, endTime: 3.7, easing: 'outBack', from: { x, y, scale: 0.3, opacity: 0, blur: 0 }, to: { x, y, scale: 1, opacity: 1, blur: 0 } },
  ];
}
function hf7Blur(prefix, x, y, scale = 1) {
  return [
    { id: prefix + '-blur1-in', label: 'Blur In', startTime: 5.3, endTime: 5.5, easing: 'inCubic', from: { x, y, scale, opacity: 1, blur: 0 }, to: { x, y, scale, opacity: 1, blur: 6 } },
    { id: prefix + '-blur1-out', label: 'Blur Out', startTime: 5.5, endTime: 5.8, easing: 'outCubic', from: { x, y, scale, opacity: 1, blur: 6 }, to: { x, y, scale, opacity: 1, blur: 0 } },
    { id: prefix + '-blur2-in', label: 'Blur In', startTime: 6.2, endTime: 6.3, easing: 'inCubic', from: { x, y, scale, opacity: 1, blur: 0 }, to: { x, y, scale, opacity: 1, blur: 6 } },
    { id: prefix + '-blur2-out', label: 'Blur Out', startTime: 6.3, endTime: 6.4, easing: 'outCubic', from: { x, y, scale, opacity: 1, blur: 6 }, to: { x, y, scale, opacity: 1, blur: 0 } },
  ];
}

// Plan 2 (HyperFrames clone, Scene 7 "Desktop App · Hyper Effects"):
// the app window's parts share one dive-in (0.5-1.0s, from above at
// scale 1.3 with a blur — the frame-0007 close-up) and one shrink-out
// (3.0-3.6s) as the photo card takes over.
function hf7InOut(prefix, x, y) {
  return [
    { id: prefix + '-in', label: 'Dive In', startTime: 0.5, endTime: 1.0, easing: 'outCubic', from: { x, y: y - 50, scale: 1.3, opacity: 0, blur: 6 }, to: { x, y, scale: 1, opacity: 1, blur: 0 } },
    { id: prefix + '-out', label: 'Shrink Out', startTime: 3.0, endTime: 3.6, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1, blur: 0 }, to: { x, y, scale: 0.3, opacity: 0, blur: 0 } },
  ];
}

// Plan 2 (video #3 "Referral Mosaic · Follow Every Move", 0.0-4.0s):
// a single continuous 2x3 mosaic scrolling upward one row (33.33%) per
// scroll beat. fomoIn rises a card one row from below (blurred, scale
// 1.12); fomoOutUp scrolls it out the top; fomoFade is a plain fade;
// fomoPanelIn slides a full-cell panel in from below (no blur/scale).
// fomoPanelSvg is the periwinkle gradient panel (gradientBgSvg is
// purple->pink->green and cannot be reused); fomoCandlesSvg /
// fomoCandlesTallSvg / fomoBarsSvg / fomoDottedLineSvg are deterministic
// M/L-rect charts (no A arcs).
// ---- Plan 2, video #3 Scene 1 "Referral Mosaic · Follow Every Move" (0.0-4.0s) ----
// A single continuous 2x3 mosaic (1920x1620 source, no hard cuts): one tall
// collage scrolling upward with eased dwells. The grid never moves; content
// cards rise one row (33.33%) per scroll beat and fade at the cell edges.
// Screen-space: no camera clips; every pose is stage % = frame %.
// Design canvas for aspectRatio 'fb-post' (1428x1200) is 1190x1000 design px
// (scaleUnit = min(w,h)/1000 = 1.2; x/y are % of full stage width/height).
// Phones are FLAT overlays, not 3D devices: a real iPhone's screen is the
// baked 'placeholder' preset, which would lock all screen content — here the
// screen UI *is* the content, so every line is its own editable overlay.
// Spec: .reanimate/fomo/scene1-spec.md. All copy is generic ("pulse").
// ENGINE ADDITIONS (place in src/data/templatesCatalog.js near hf7InOut /
// gradientBgSvg / earthBgSvg): fomoIn, fomoOutUp, fomoPanelSvg,
// fomoCandlesSvg, fomoBarsSvg — all defined at the top of this file.
function fomoIn(prefix, x, y, t0, t1) {
  return [
    { id: prefix + '-in', label: 'Rise In', startTime: t0, endTime: t1, easing: 'outCubic', from: { x, y: y + 33.33, scale: 1.12, opacity: 0, blur: 4 }, to: { x, y, scale: 1, opacity: 1, blur: 0 } },
  ];
}
function fomoOutUp(prefix, x, y, t0, t1) {
  return [
    { id: prefix + '-out', label: 'Scroll Out', startTime: t0, endTime: t1, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1, blur: 0 }, to: { x, y: y - 33.33, scale: 1, opacity: 0, blur: 0 } },
  ];
}
function fomoPanelIn(prefix, x, y, t0, t1) {
  // Slide a full-cell panel in from one row below (no blur/scale: a panel
  // is a background, and the mosaic scroll carries it across the cell edge).
  return [
    { id: prefix + '-in', label: 'Panel In', startTime: t0, endTime: t1, easing: 'outCubic', from: { x, y: y + 33.33, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
  ];
}
function fomoFade(prefix, x, y, t0, t1, out) {
  return out
    ? [{ id: prefix + '-out', label: 'Fade Out', startTime: t0, endTime: t1, easing: 'outCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 0 } }]
    : [{ id: prefix + '-in', label: 'Fade In', startTime: t0, endTime: t1, easing: 'outCubic', from: { x, y, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } }];
}
function fomoPanelSvg(w = 595, h = 333) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="fp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B3BB0"/><stop offset="0.45" stop-color="#6E70E8"/><stop offset="0.8" stop-color="#A9ABF5"/><stop offset="1" stop-color="#D9DBFF"/></linearGradient><radialGradient id="fg" cx="0.5" cy="1" r="0.9"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.85"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#fp)"/><ellipse cx="${w / 2}" cy="${h}" rx="${w * 0.7}" ry="${h * 0.7}" fill="url(#fg)"/></svg>`;
}
function fomoCandlesSvg(w = 560, h = 300) {
  // Deterministic green/red candlesticks sized to the given viewBox
  // (REFIT 3 Dec: the old body hard-coded 560x300 coordinates but was
  // called as (200,150), so only the top-left corner rendered — mostly
  // green bodies, 9.0:1 green:red on canvas vs 1.47:1 in the reference).
  // Pattern follows the reference HYPE chart: a V-drop, a rally, a drop,
  // a green recovery; the dashed line sits ~41% down, matching the ref.
  // seq: 1 = green, 0 = red (12 green / 8 red ≈ 1.5:1, ref ~1.47:1).
  const seq = [0, 0, 1, 1, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1, 1];
  const tops = [0.05, 0.12, 0.08, 0.15, 0.35, 0.45, 0.55, 0.65, 0.30, 0.25, 0.20, 0.28, 0.50, 0.55, 0.45, 0.60, 0.55, 0.50, 0.45, 0.55];
  const hts = [0.25, 0.30, 0.35, 0.25, 0.30, 0.25, 0.20, 0.15, 0.25, 0.30, 0.35, 0.25, 0.20, 0.25, 0.30, 0.20, 0.25, 0.30, 0.25, 0.20];
  const n = 20, step = w / n, bw = step * 0.55, wick = step * 0.12;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`;
  for (let i = 0; i < n; i++) {
    const x = step * (i + 0.5), up = seq[i] === 1;
    const col = up ? '#22C55E' : '#EF4444';
    const top = tops[i] * h, ht = hts[i] * h;
    s += `<rect x="${(x - wick / 2).toFixed(1)}" y="${(top - 0.06 * h).toFixed(1)}" width="${wick.toFixed(1)}" height="${(ht + 0.12 * h).toFixed(1)}" fill="${col}" stroke="${col}"/>`;
    s += `<rect x="${(x - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${ht.toFixed(1)}" fill="${col}" stroke="${col}"/>`;
  }
  s += `<line x1="0" y1="${(0.41 * h).toFixed(1)}" x2="${w}" y2="${(0.41 * h).toFixed(1)}" stroke="#22C55E" stroke-width="2" stroke-dasharray="6 4" stroke-opacity="0.5"/>`;
  return s + '</svg>';
}
function fomoCandlesTallSvg(w = 200, h = 300) {
  // Portrait candlestick chart (the ML BTC chart: FEW FAT candles with
  // long wicks spanning the full cell height). Sized to the given viewBox.
  // REFIT 3 Dec: the old body drew 14 thin candles in a 200x300 viewBox
  // but the overlay box was 150x300 (non-uniform 0.75x squeeze) and only
  // 12.6% wide vs the reference chart's 15.1% spanning the full cell
  // height; the analysis's "draws to y≈420" was wrong (max bottom 285).
  // seq: 1 = green, 0 = red; green bodies are taller, so the area ratio
  // is ~1.3:1 (ref ~1.29:1).
  const seq = [1, 0, 1, 0, 0, 1, 0, 1];
  const tops = [0.15, 0.0, 0.25, 0.10, 0.35, 0.20, 0.30, 0.45];
  const hts = [0.55, 0.40, 0.50, 0.60, 0.30, 0.45, 0.35, 0.25];
  const n = 8, step = w / n, bw = step * 0.62, wick = step * 0.14;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`;
  for (let i = 0; i < n; i++) {
    const x = step * (i + 0.5), up = seq[i] === 1;
    const col = up ? '#22C55E' : '#EF4444';
    const top = tops[i] * h, ht = hts[i] * h;
    s += `<rect x="${(x - wick / 2).toFixed(1)}" y="${(top - 0.08 * h).toFixed(1)}" width="${wick.toFixed(1)}" height="${(ht + 0.16 * h).toFixed(1)}" fill="${col}" stroke="${col}"/>`;
    s += `<rect x="${(x - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw.toFixed(1)}" height="${ht.toFixed(1)}" fill="${col}" stroke="${col}"/>`;
  }
  return s + '</svg>';
}
function fomoDottedLineSvg(w = 560) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 8"><line x1="0" y1="4" x2="${w}" y2="4" stroke="#22C55E" stroke-width="2" stroke-dasharray="4 6" stroke-opacity="0.6"/></svg>`;
}
function fomoBarsSvg(w = 120, h = 60) {
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`;
  for (let i = 0; i < 10; i++) {
    const bh = 10 + i * 5;
    s += `<rect x="${4 + i * 12}" y="${h - bh}" width="8" height="${bh}" rx="2" fill="#6D6DF0"/>`;
  }
  return s + '</svg>';
}

// Plan 2 (video #1 crypto spot, 0.0-5.7s): jagged B&W rock silhouette
// for quadrant bottoms, the orbit-ring + star wordmark, the black swirl
// backdrop, the 3-segment red chart line, and the procedural globe.
function csRocksSvg() {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 120">'
    + '<polygon points="0,120 0,100 70,82 130,96 200,74 290,92 370,68 450,88 530,72 640,90 640,120" fill="#383838"/>'
    + '<polygon points="0,120 0,95 40,70 75,86 115,60 155,80 200,52 245,75 282,8 320,62 355,45 400,78 445,55 490,82 535,60 580,78 640,64 640,120" fill="#161616"/>'
    + '<polygon points="282,8 320,62 300,95" fill="#5C5C5C"/>'
    + '<polygon points="115,60 155,80 140,100" fill="#4A4A4A"/>'
    + '<polygon points="445,55 490,82 470,105" fill="#545454"/>'
    + '<polygon points="245,75 282,8 265,90" fill="#0A0A0A"/>'
    + '<polygon points="355,45 400,78 380,100" fill="#0A0A0A"/>'
    + '<polygon points="200,52 245,75 225,100" fill="#2E2E2E" fill-opacity="0.8"/>'
    + '<polygon points="535,60 580,78 560,102" fill="#2E2E2E" fill-opacity="0.7"/>'
    + '</svg>';
}

function csOrbitSvg() {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100">'
    + '<g transform="rotate(-30 50 50)"><ellipse cx="50" cy="50" rx="38" ry="14" fill="none" stroke="#111111" stroke-width="3"/></g>'
    + '<path d="M50 22 L56 44 L78 50 L56 56 L50 78 L44 56 L22 50 L44 44 Z" fill="#111111"/>'
    + '</svg>';
}

function csSwirlSvg() {
  // Rebuilt 3 Dec 2026 (Plan 2 re-verification): the first-pass swirl was
  // a flat grey ring + a big dark-navy blob. The reference (frame 0025)
  // is a bright chrome sweep — wide soft band + thin white core streak,
  // arcing diagonally from the top edge to the right edge, with a soft
  // blue glow in the corner. No dark blob. Arcs are ellipses centred
  // off-frame upper-right (720,-120), so the visible sweep runs
  // top-edge -> right-edge. S2-only helper (TR + BL quadrants).
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
    + '<defs><radialGradient id="swglow" cx="0.85" cy="0.08" r="0.9">'
    + '<stop offset="0" stop-color="#8FB4DD" stop-opacity="0.5"/>'
    + '<stop offset="1" stop-color="#8FB4DD" stop-opacity="0"/>'
    + '</radialGradient>'
    + '<linearGradient id="sw" x1="0" y1="0" x2="1" y2="1">'
    + '<stop offset="0" stop-color="#FFFFFF" stop-opacity="0.95"/>'
    + '<stop offset="0.55" stop-color="#B9D2F0" stop-opacity="0.7"/>'
    + '<stop offset="1" stop-color="#5B7FA6" stop-opacity="0.35"/>'
    + '</linearGradient></defs>'
    + '<rect width="640" height="360" fill="#050505"/>'
    + '<rect width="640" height="360" fill="url(#swglow)"/>'
    + '<ellipse cx="720" cy="-120" rx="560" ry="450" fill="none" stroke="#5B7FA6" stroke-width="60" opacity="0.35"/>'
    + '<ellipse cx="720" cy="-120" rx="520" ry="420" fill="none" stroke="url(#sw)" stroke-width="28" opacity="0.85"/>'
    + '<ellipse cx="720" cy="-120" rx="480" ry="390" fill="none" stroke="#FFFFFF" stroke-width="8" opacity="0.95"/>'
    + '</svg>';
}

function csChartSvg(seg) {
  // Settled geometry re-traced from ref frame 0030 (PIL, 3 Dec 2026):
  // start (135,250) -> (200,227) -> dip (322,284) -> (400,176) ->
  // (450,90) -> flat (480,90) -> tip flick up (497,63). The first-pass
  // path started at x=0, dipped 40px too deep at x=300, and ran off to
  // (640,10). The mid-draw overshoot (wild dip + spike off the top in
  // frame 0025) is a path morph the fade-based draw cannot do — the
  // settled geometry is what the viewer sees; documented as residual.
  const paths = {
    1: 'M135 250 L160 242 L180 224 L200 227',
    2: 'M200 227 L260 228 L300 220 L322 284 L350 210 L360 220',
    3: 'M360 220 L380 192 L400 176 L420 102 L450 90 L480 90 L497 63',
  };
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360">'
    + '<path d="' + paths[seg] + '" fill="none" stroke="#FF0000" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>'
    + '</svg>';
}

// Small dots MUST be SVG: shape overlays are floored to 36x28 canvas px
// (shapesAndClippingEngine.js), so an 8px circle renders ~69 design px.
// Tick dots are 6px in the reference (crypto-spot Scene 2 spec rows 13/20);
// the draw head is ~17 design px. Dot positions are stage coords converted
// to the 640x360 quadrant viewBox (TR: vbX = sx*12.8, vbY = (sy+50)*7.2;
// BL: vbX = (sx+50)*12.8, vbY = sy*7.2).
function csTicksSvg(quad) {
  const dots = {
    tr: [[230, 187], [380, 187], [230, 220], [380, 220]],
    bl: [[58, 149], [506, 149], [58, 191], [506, 191]],
  }[quad];
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
    + dots.map(([x, y]) => '<circle cx="' + x + '" cy="' + y + '" r="3" fill="#FFFFFF"/>').join('')
    + '</svg>';
}
function csDotSvg(color) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40" width="40" height="40">'
    + '<circle cx="20" cy="20" r="18" fill="' + color + '"/></svg>';
}

function csGlobeSvg() {
  // Lit landmass is Europe at the sphere's UPPER-RIGHT (measured from
  // ref frame 0045: the pale region's visible centre sits ~+2.4 right,
  // ~-11.8 up from the globe centre). The first-pass blobs sat near
  // the sphere's centre, ~9% left and ~10% low.
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 560" width="560" height="560">'
    + '<circle cx="280" cy="280" r="250" fill="#0B1220"/>'
    + '<ellipse cx="350" cy="190" rx="140" ry="120" fill="#D7E6F7" opacity="0.95"/>'
    + '<ellipse cx="290" cy="130" rx="55" ry="40" fill="#EAF2FB" opacity="0.95"/>'
    + '<ellipse cx="410" cy="250" rx="70" ry="55" fill="#C9DDF2" opacity="0.9"/>'
    + '<ellipse cx="360" cy="320" rx="90" ry="45" fill="#0B1220" opacity="0.85"/>'
    + '<ellipse cx="170" cy="310" rx="60" ry="80" fill="#0B1220" opacity="0.9"/>'
    + '<ellipse cx="280" cy="280" rx="120" ry="250" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.15"/>'
    + '<ellipse cx="280" cy="280" rx="200" ry="250" fill="none" stroke="#FFFFFF" stroke-width="1.5" opacity="0.12"/>'
    + '<line x1="30" y1="280" x2="530" y2="280" stroke="#FFFFFF" stroke-width="1.5" opacity="0.15"/>'
    + '<line x1="30" y1="180" x2="530" y2="180" stroke="#FFFFFF" stroke-width="1.5" opacity="0.1"/>'
    + '<circle cx="280" cy="280" r="250" fill="none" stroke="#7FB3F0" stroke-width="6" opacity="0.8"/>'
    + '</svg>';
}

// Flag dots are 6 SEPARATE overlays now (the 1px SVG floor fix means a
// 22x15 dot no longer needs the full-quadrant group workaround). Each
// dot is its own small SVG so it can be moved, recoloured, re-timed or
// swapped individually. Positions are the ref flag icons' centres
// (measured from frame 0048 + the enlarged landmass crop): Portugal,
// UK, Spain, France, Germany, Denmark.
function csFlagDotSvg(color) {
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 22 15" width="22" height="15">'
    + `<rect x="0" y="0" width="22" height="15" rx="2" fill="${color}"/></svg>`;
}
function csCoinSvg() {
  // Coin dot for the S3 closing pill. Stage (-30.2, +24.9), measured
  // from ref frame 0057 (the S1 coin is a separate shape overlay).
  // ViewBox coords from stage coords (BL quadrant centre -25, +25):
  // vbX = (sx+50)*12.8, vbY = sy*7.2.
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="640" height="360">'
    + '<circle cx="253.4" cy="179.3" r="12" fill="#1D7FD6"/></svg>';
}

// ---- Plan 2, video #2 Island helpers ----
function islLogoSvg(fg, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">`
    + `<circle cx="30" cy="30" r="26" fill="${fg}"/>`
    + `<rect x="4" y="30" width="52" height="26" fill="${bg}"/>`
    + `<circle cx="30" cy="30" r="26" fill="none" stroke="${fg}" stroke-width="3"/></svg>`;
}

function pastoralSvg(w = 1280, h = 720) {
  const P = (fx, fy) => `${(fx * w).toFixed(0)} ${(fy * h).toFixed(0)}`;
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`
    + `<defs><linearGradient id="islsky" x1="0" y1="0" x2="0" y2="1">`
    + `<stop offset="0" stop-color="#7E9BB0"/><stop offset="0.55" stop-color="#C7D2D2"/>`
    + `<stop offset="1" stop-color="#DDE3DE"/></linearGradient></defs>`
    + `<rect width="${w}" height="${h}" fill="url(#islsky)"/>`
    + `<ellipse cx="${(0.68 * w).toFixed(0)}" cy="${(0.2 * h).toFixed(0)}" rx="${(0.2 * w).toFixed(0)}" ry="${(0.08 * h).toFixed(0)}" fill="#FFFFFF" fill-opacity="0.14"/>`
    + `<path d="M ${P(0, 0.66)} L ${P(0.16, 0.58)} L ${P(0.35, 0.64)} L ${P(0.55, 0.57)} L ${P(0.7, 0.63)} L ${P(1, 0.58)} L ${P(1, 1)} L ${P(0, 1)} Z" fill="#7A8B74"/>`
    + `<path d="M ${P(0, 0.72)} L ${P(0.23, 0.67)} L ${P(0.5, 0.72)} L ${P(0.78, 0.67)} L ${P(1, 0.71)} L ${P(1, 1)} L ${P(0, 1)} Z" fill="#5F7355"/>`
    + `<rect x="0" y="${(0.78 * h).toFixed(0)}" width="${w}" height="${(0.22 * h).toFixed(0)}" fill="#2E4630"/>`
    + `<rect x="0" y="${(0.9 * h).toFixed(0)}" width="${w}" height="${(0.1 * h).toFixed(0)}" fill="#1C2F20"/>`
    + `<ellipse cx="${(0.5 * w).toFixed(0)}" cy="${(0.62 * h).toFixed(0)}" rx="${(0.3 * w).toFixed(0)}" ry="${(0.05 * h).toFixed(0)}" fill="#FFFFFF" fill-opacity="0.12"/>`;
  // Tree clusters, left and right.
  const trees = [[0.07, 0.6, 0.055, '#3A5A3C'], [0.13, 0.63, 0.045, '#55703F'], [0.04, 0.66, 0.04, '#6B7F45'], [0.9, 0.58, 0.06, '#3A5A3C'], [0.96, 0.63, 0.045, '#55703F'], [0.84, 0.64, 0.04, '#6B7F45']];
  for (const [fx, fy, fr, c] of trees) {
    s += `<rect x="${(fx * w - 2).toFixed(0)}" y="${(fy * h).toFixed(0)}" width="4" height="${(0.09 * h).toFixed(0)}" fill="#4A3524"/>`;
    s += `<circle cx="${(fx * w).toFixed(0)}" cy="${(fy * h).toFixed(0)}" r="${(fr * w).toFixed(0)}" fill="${c}"/>`;
  }
  // Desk + chair + laptop at the centre of the meadow.
  s += `<rect x="${(0.44 * w).toFixed(0)}" y="${(0.76 * h).toFixed(0)}" width="${(0.12 * w).toFixed(0)}" height="${(0.012 * h).toFixed(0)}" fill="#8A5A33"/>`
    + `<rect x="${(0.45 * w).toFixed(0)}" y="${(0.77 * h).toFixed(0)}" width="${(0.008 * w).toFixed(0)}" height="${(0.1 * h).toFixed(0)}" fill="#6B4423"/>`
    + `<rect x="${(0.542 * w).toFixed(0)}" y="${(0.77 * h).toFixed(0)}" width="${(0.008 * w).toFixed(0)}" height="${(0.1 * h).toFixed(0)}" fill="#6B4423"/>`
    + `<ellipse cx="${(0.52 * w).toFixed(0)}" cy="${(0.73 * h).toFixed(0)}" rx="${(0.02 * w).toFixed(0)}" ry="${(0.028 * h).toFixed(0)}" fill="#4E7A6B"/>`
    + `<rect x="${(0.5 * w).toFixed(0)}" y="${(0.75 * h).toFixed(0)}" width="${(0.04 * w).toFixed(0)}" height="${(0.012 * h).toFixed(0)}" fill="#4E7A6B"/>`
    + `<rect x="${(0.518 * w).toFixed(0)}" y="${(0.76 * h).toFixed(0)}" width="${(0.004 * w).toFixed(0)}" height="${(0.06 * h).toFixed(0)}" fill="#3A3A3A"/>`
    + `<rect x="${(0.47 * w).toFixed(0)}" y="${(0.72 * h).toFixed(0)}" width="${(0.025 * w).toFixed(0)}" height="${(0.04 * h).toFixed(0)}" fill="#D8D8D8"/>`;
  return s + '</svg>';
}

const ISL_DOT_GLYPHS = {
  '$': ['.###.', '#...#', '.###.', '..#..', '.###.', '#...#', '.###.'],
  '6': ['.###.', '#....', '#.##.', '##..#', '#...#', '#...#', '.###.'],
  '.': ['..', '..', '..', '..', '..', '##', '##'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'],
  'B': ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
};

function islDotMatrixSvg() {
  const text = '$6.4B', pitch = 22, r = 8, color = '#3A3236';
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 572 154">`;
  let col = 0;
  for (const ch of text) {
    const g = ISL_DOT_GLYPHS[ch];
    for (let row = 0; row < g.length; row++) {
      for (let c = 0; c < g[row].length; c++) {
        if (g[row][c] === '#') s += `<circle cx="${(col + c) * pitch + pitch / 2}" cy="${row * pitch + pitch / 2}" r="${r}" fill="${color}"/>`;
      }
    }
    col += g[0].length + 1;
  }
  return s + '</svg>';
}

function islSkySvg(w = 1280, h = 720) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="islsky2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7E9BB0"/><stop offset="0.55" stop-color="#C7D2D2"/><stop offset="1" stop-color="#DDE3DE"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#islsky2)"/></svg>`;
}

// ROUND-2 FIX (3 Dec 2026): the first version used ONE long drift clip
// (0.4-6.0s, y only) overlapping short opacity-only fade clips. That
// breaks under the engine's overlap rule (easing.js evaluateAnimationTrack):
// when two clips cover time t the LATER-starting clip wins ENTIRELY, and
// any property it does not key falls back to the LITERAL. So during every
// fade the row's y snapped back to its undrifted literal, and between
// fades the opacity fell back to the literal (active texts, whose literal
// opacity defaults to 1, showed green for rows that had not activated;
// active cards, literal 0/1, never showed at the right time or place).
// Every clip below therefore keys BOTH y and opacity, and the clips are
// sequential (slide-in, then drift segments split at the fade windows).
// The literal opacity is 0 for every row overlay: before its slide-in
// starts no clip covers t, so the literal rules, and 0 keeps the row
// invisible until it slides in (otherwise rows would flash at their
// resting position for the 0-0.3s stagger).
// ROUND-2 FIX (3 Dec 2026): the first version used ONE long drift clip
// (0.4-6.0s, y only) overlapping short opacity-only fade clips. That
// breaks under the engine's overlap rule (easing.js evaluateAnimationTrack):
// when two clips cover time t the LATER-starting clip wins ENTIRELY, and
// any property it does not key falls back to the LITERAL. So during every
// fade the row's y snapped back to its undrifted literal, and between
// fades the opacity fell back to the literal (active texts, whose literal
// opacity defaults to 1, showed green for rows that had not activated;
// active cards, literal 0/1, never showed at the right time or place).
// Every clip below therefore keys BOTH y and opacity, and the clips are
// sequential (slide-in, then drift segments split at the fade windows).
// The literal opacity is 0 for every row overlay: before its slide-in
// starts no clip covers t, so the literal rules, and 0 keeps the row
// invisible until it slides in (otherwise rows would flash at their
// resting position for the 0-0.3s stagger).
// ROUND-2 FIX (3 Dec 2026): the first version used ONE long drift clip
// (0.4-6.0s, y only) overlapping short opacity-only fade clips. That
// breaks under the engine's overlap rule (easing.js evaluateAnimationTrack):
// when two clips cover time t the LATER-starting clip wins ENTIRELY, and
// any property it does not key falls back to the LITERAL. So during every
// fade the row's y snapped back to its undrifted literal, and between
// fades the opacity fell back to the literal (active texts, whose literal
// opacity defaults to 1, showed green for rows that had not activated;
// active cards, literal 0/1, never showed at the right time or place).
// Every clip below therefore keys BOTH y and opacity, and the clips are
// sequential (slide-in, then drift segments split at the fade windows).
// The literal opacity is 0 for every row overlay: before its slide-in
// starts no clip covers t, so the literal rules, and 0 keeps the row
// invisible until it slides in (otherwise rows would flash at their
// resting position for the 0-0.3s stagger).
function islStatRow(o) {
  const gy = o.gy ?? -3.5, wy = o.wy ?? 3;
  // Number x is the text-block centre: 2-digit numbers are ~13.2 units wide
  // at fontSize 250, 1-digit ~10, so the left edge lands on the ref's -47.5.
  const numX = o.num.length > 1 ? -43 : -44;
  const inOp = o.startsActive ? 0 : 1, acOp = o.startsActive ? 1 : 0;
  // Drift: the list scrolls up 126 stage units over 0.4-6.0s (linear).
  // NOTE: the drift is per-OVERLAY, not per-row — each overlay drifts from
  // its OWN base y (o.y0 + its gy/wy/dy offset). The first version keyed the
  // row's y0 for every overlay, so the offsets were silently dropped and
  // "of the largest" rendered on top of the label's 2nd line.
  const yDriftFor = (baseY) => (t) => (t <= 0.4 ? baseY : baseY - 126 * (t - 0.4) / 5.6);
  // Opacity timeline. Active copies are 1 only inside [a0, a1); inactive
  // copies are the complement. (r16b has a0 null: never active.)
  const actOp = (t) => ((o.a0 != null && o.a0 <= t && t < o.a1) ? 1 : 0);
  const inactOp = (t) => 1 - actOp(t);
  // Fade windows that actually occur: act-in at a0 (unless the row starts
  // active), act-out at a1 (unless the scene ends first); mirrored for the
  // inactive copies.
  const fadeWins = (isActive) => {
    const wins = [];
    if (o.a0 == null) return wins;
    if (isActive) {
      if (!o.startsActive) wins.push({ a: o.a0, from: 0, to: 1, label: 'Highlight In', id: 'act-in' });
      if (o.a1 < 6.0) wins.push({ a: o.a1, from: 1, to: 0, label: 'Highlight Out', id: 'act-out' });
    } else if (o.startsActive) {
      wins.push({ a: o.a1, from: 0, to: 1, label: 'Dim In', id: 'inact-in' });
    } else {
      wins.push({ a: o.a0, from: 1, to: 0, label: 'Dim Out', id: 'inact-out' });
      if (o.a1 < 6.0) wins.push({ a: o.a1, from: 0, to: 1, label: 'Dim In', id: 'inact-in' });
    }
    return wins;
  };
  // One overlay copy's full clip list: slide-in, then drift segments split
  // at the fade windows. The slide-in hands over to the first drift segment
  // exactly (its `to` y is the drifted y at the handover), so there is no
  // jump and no gap.
  const buildClips = (sfx, isActive, baseY) => {
    const op = isActive ? actOp : inactOp;
    const restOp = isActive ? acOp : inOp;
    const yDrift = yDriftFor(baseY);
    const driftStart = Math.max(o.intro + 0.35, 0.4);
    const clips = [
      { id: o.p + '-' + sfx + '-in', label: 'Slide In', startTime: o.intro, endTime: o.intro + 0.35, easing: 'outCubic', from: { x: -75, y: baseY, scale: 1, opacity: 0 }, to: { x: -32, y: yDrift(driftStart), scale: 1, opacity: restOp } },
    ];
    const wins = fadeWins(isActive).filter((w) => w.a + 0.25 > driftStart && w.a < 6.0);
    const pts = [...new Set([driftStart, 6.0, ...wins.flatMap((w) => [w.a, w.a + 0.25])].filter((b) => b >= driftStart && b <= 6.0))].sort((a, b) => a - b);
    let driftIdx = 0;
    for (let i = 0; i < pts.length - 1; i++) {
      const t1 = pts[i], t2 = pts[i + 1];
      if (t2 - t1 < 0.001) continue;
      const win = wins.find((w) => Math.abs(w.a - t1) < 0.001);
      if (win) {
        clips.push({ id: o.p + '-' + sfx + '-' + win.id, label: win.label, startTime: t1, endTime: t2, easing: 'outCubic', from: { y: yDrift(t1), opacity: win.from }, to: { y: yDrift(t2), opacity: win.to } });
      } else {
        clips.push({ id: o.p + '-' + sfx + '-drift' + (driftIdx++), label: 'Scroll Up', startTime: t1, endTime: t2, easing: 'linear', from: { y: yDrift(t1), opacity: op(t1) }, to: { y: yDrift(t2), opacity: op(t1) } });
      }
    }
    return clips;
  };
  const shape = (id, name, spec, anims) => ({ id, type: 'shape', name, shapeId: spec.shapeId, boxW: spec.boxW, boxH: spec.boxH, fillColor: spec.fillColor, fillOpacity: 100, strokeColor: spec.strokeColor ?? spec.fillColor, strokeWidth: spec.strokeWidth ?? 0, cornerRadius: spec.cornerRadius ?? 0, rotation: 0, animStyle: 'none', x: spec.x, y: spec.y, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 6.0, speed: 1, animations: anims });
  const out = [];
  out.push(shape(o.p + '-card', 'Stat · Card', { shapeId: 'sharp-rect', boxW: 628, boxH: 315, fillColor: '#F9F2F1', strokeColor: '#DDD6D2', strokeWidth: 1, x: -32, y: o.y0, cornerRadius: 12 }, buildClips('card', false, o.y0)));
  out.push(makeTextOv({ id: o.p + '-num', text: o.num, fontFamily: 'Geist', fontSize: 300, fontWeight: 500, color: '#C9C4C0', align: 'left', lineHeight: 1.15, x: numX, y: o.y0, opacity: 0, startTime: 0, duration: 6.0, animation: 'none', kineticPreset: 'none', autoContrast: false, animations: buildClips('num', false, o.y0) }));
  out.push(makeTextOv({ id: o.p + '-label', text: 'of the largest\n' + o.label, fontFamily: 'Geist', fontSize: 48, fontWeight: 400, color: '#C9C4C0', align: 'left', lineHeight: 1.25, x: -26, y: o.y0 + 1, opacity: 0, startTime: 0, duration: 6.0, animation: 'none', kineticPreset: 'none', autoContrast: false, animations: buildClips('label', false, o.y0 + 1) }));
  out.push(shape(o.p + '-acard', 'Stat · Active Card', { shapeId: 'sharp-rect', boxW: 628, boxH: 315, fillColor: '#26382A', x: -32, y: o.y0, cornerRadius: 12 }, buildClips('acard', true, o.y0)));
  (o.accent || []).forEach((a, i) => out.push(shape(o.p + '-acc' + i, 'Stat · Accent ' + (i + 1), { ...a, y: o.y0 + (a.dy ?? 6) }, buildClips('acc' + i, true, o.y0 + (a.dy ?? 6)))));
  out.push(makeTextOv({ id: o.p + '-anum', text: o.num, fontFamily: 'Geist', fontSize: 300, fontWeight: 500, color: '#3ED598', align: 'left', lineHeight: 1.15, x: numX, y: o.y0, opacity: 0, startTime: 0, duration: 6.0, animation: 'none', kineticPreset: 'none', autoContrast: false, animations: buildClips('anum', true, o.y0) }));
  out.push(makeTextOv({ id: o.p + '-agreen', text: 'of the largest', fontFamily: 'Geist', fontSize: 48, fontWeight: 700, color: '#3ED598', align: 'left', lineHeight: 1.25, x: -29.5, y: o.y0 + gy, opacity: 0, startTime: 0, duration: 6.0, animation: 'none', kineticPreset: 'none', autoContrast: false, animations: buildClips('agreen', true, o.y0 + gy) }));
  out.push(makeTextOv({ id: o.p + '-awhite', text: o.label, fontFamily: 'Geist', fontSize: 48, fontWeight: 400, color: '#FFFFFF', align: 'left', lineHeight: 1.25, x: -26, y: o.y0 + wy, opacity: 0, startTime: 0, duration: 6.0, animation: 'none', kineticPreset: 'none', autoContrast: false, animations: buildClips('awhite', true, o.y0 + wy) }));
  return out;
}

// Plan 2 (HyperFrames clone, Scene 6 "Globe · Browser · Earth Zoom"):
// a procedural Earth — a blue sphere with green continent blobs and
// white cloud swirls. earthSvg is the small globe (centred); earthBgSvg
// is the full-frame starfield + planet (the planet is offset left so the
// browser window sits over it and the edges show Earth). Only <circle>,
// <ellipse> and M/L <path> — the renderer mangles `A` arcs (Scene 5).
function earthSvg(size = 400) {
  const c = size / 2, r = size * 0.46;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}">`
    + `<circle cx="${c}" cy="${c}" r="${r}" fill="#2563EB"/>`
    + `<ellipse cx="${c - r * 0.35}" cy="${c - r * 0.3}" rx="${r * 0.34}" ry="${r * 0.26}" fill="#34D399"/>`
    + `<ellipse cx="${c + r * 0.4}" cy="${c + r * 0.25}" rx="${r * 0.3}" ry="${r * 0.24}" fill="#34D399"/>`
    + `<ellipse cx="${c + r * 0.1}" cy="${c - r * 0.55}" rx="${r * 0.2}" ry="${r * 0.14}" fill="#34D399"/>`
    + `<ellipse cx="${c - r * 0.45}" cy="${c + r * 0.45}" rx="${r * 0.22}" ry="${r * 0.16}" fill="#FFFFFF" fill-opacity="0.75"/>`
    + `<ellipse cx="${c + r * 0.35}" cy="${c - r * 0.05}" rx="${r * 0.3}" ry="${r * 0.1}" fill="#FFFFFF" fill-opacity="0.6"/>`
    + `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#FFFFFF" stroke-width="5"/></svg>`;
}
function earthBgSvg(w = 1280, h = 720) {
  // Deterministic starfield (seeded) + a large planet at the left edge.
  let seed = 42;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) % 4294967296; return seed / 4294967296; };
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">`
    + `<rect width="${w}" height="${h}" fill="#0B0B12"/>`;
  for (let i = 0; i < 160; i++) {
    const x = (rnd() * w).toFixed(0), y = (rnd() * h).toFixed(0), r = (0.8 + rnd() * 1.6).toFixed(1);
    s += `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" fill-opacity="${(0.3 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  // The planet: a big blue disc centred off-frame left, so its curved
  // limb shows at the left edge and its bulk fills the frame on zoom.
  const cx = w * 0.18, cy = h * 0.62, r = w * 0.62;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1D4ED8"/>`;
  s += `<ellipse cx="${cx - r * 0.3}" cy="${cy - r * 0.35}" rx="${r * 0.34}" ry="${r * 0.22}" fill="#22C55E" fill-opacity="0.85"/>`;
  s += `<ellipse cx="${cx + r * 0.35}" cy="${cy + r * 0.1}" rx="${r * 0.3}" ry="${r * 0.2}" fill="#22C55E" fill-opacity="0.8"/>`;
  s += `<ellipse cx="${cx - r * 0.05}" cy="${cy + r * 0.45}" rx="${r * 0.26}" ry="${r * 0.16}" fill="#15803D" fill-opacity="0.8"/>`;
  s += `<ellipse cx="${cx - r * 0.45}" cy="${cy + r * 0.05}" rx="${r * 0.3}" ry="${r * 0.09}" fill="#FFFFFF" fill-opacity="0.55"/>`;
  s += `<ellipse cx="${cx + r * 0.2}" cy="${cy - r * 0.55}" rx="${r * 0.36}" ry="${r * 0.1}" fill="#FFFFFF" fill-opacity="0.5"/>`;
  s += `<ellipse cx="${cx + r * 0.1}" cy="${cy + r * 0.3}" rx="${r * 0.28}" ry="${r * 0.08}" fill="#FFFFFF" fill-opacity="0.45"/>`;
  return s + '</svg>';
}

// Plan 2 (HyperFrames clone, Scene 4 "Generate · Bloom"): every part of
// the desktop editor slides in together (0.2-0.8s) and blurs/slides out
// together (3.1-3.4s). edInOut returns those two clips for a part whose
// resting pose is (x, y) — the slide is shared so the parts move as one
// window; each part still carries its own clips, so it stays editable.
// Plan 2 (HyperFrames clone, Scene 6 "Globe · Browser · Earth Zoom"):
// the browser window's parts share one slide-in (2.2-2.6s, from the right
// with a blur) and one blur-out (3.0-3.3s) as the close-up arrives.
function hf6InOut(prefix, x, y) {
  return [
    { id: prefix + '-in', label: 'Slide In', startTime: 2.2, endTime: 2.6, easing: 'outCubic', from: { x: x + 60, y, scale: 1, opacity: 0, blur: 6 }, to: { x, y, scale: 1, opacity: 1, blur: 0 } },
    { id: prefix + '-out', label: 'Blur Out', startTime: 3.0, endTime: 3.3, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1, blur: 0 }, to: { x, y, scale: 1.1, opacity: 0, blur: 6 } },
  ];
}
function edInOut(prefix, x, y) {
  return [
    { id: prefix + '-in', label: 'Editor In', startTime: 0.2, endTime: 0.8, easing: 'outCubic', from: { x: x + 8, y, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: prefix + '-out', label: 'Editor Out', startTime: 3.1, endTime: 3.4, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1, blur: 0 }, to: { x: x - 6, y, scale: 1, opacity: 0, blur: 4 } },
  ];
}

// (The Scene 2 rigid pull-back helper was removed in round 2: the reference
// panel is a tall card whose children reflow to the card column at full size,
// so each child carries its own explicit pull-back clip — see scene2-spec.md.)

// Plan 2 (Creator Studio, Scene 4 "Dock Strip · Make a Beat"): one dock
// icon = a rounded-square tile shape + a glyph SVG overlay, sharing the
// same pop (centre-out stagger) and collapse clips. Every clip repeats
// the full pose (x, y, scale, opacity) in from AND to — a clip that omits
// a key snaps it back to the literal (see evaluateAnimationTrack).
// SVG rendering rules (svgMathAnimator.js): simple SVGs go through the
// math path — XML fill colours are respected, but stroke WIDTH is always
// ov.strokeWidth x (viewBox width/100), so each glyph overlay sets its
// own strokeWidth; every filled element also carries an explicit stroke
// matching its fill, or the auto-outline (mainInk) shows. SVGs containing
// <linearGradient> take the raster path and render exactly (the ring).
// ENGINE RULE (compositor.js pro branch): a shape/svg overlay WITHOUT an
// explicit `animation: 'none'` gets its opacity multiplied by animP
// (the entrance easing over ov.speed after startTime) — so every overlay
// below sets animation: 'none' and lets its clips own the opacity. This
// bit Scene 4 round 3: the centre hole (startTime 1.3) rendered at 27%
// opacity at t=1.4 because animP was still ramping.
// The disc icon (index 4) is built separately in the template: its tile
// scales UP while the rest collapse, and its ring zooms to fill the frame.
const CS4_DOCK_X = [-39.5, -30.5, -21.1, -10.6, -2.8, 5.0, 12.3, 20.2, 28.0, 35.6];
const CS4_DOCK_Y = 0.7;
const CS4_GLYPHS = {
  bars: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="26" y="58" width="12" height="26" rx="3" fill="#22C55E" stroke="#22C55E"/><rect x="44" y="42" width="12" height="42" rx="3" fill="#22C55E" stroke="#22C55E"/><rect x="62" y="26" width="12" height="58" rx="3" fill="#22C55E" stroke="#22C55E"/><rect x="24" y="86" width="52" height="5" rx="2.5" fill="#22C55E" stroke="#22C55E"/></svg>`,
  lamp: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M30,56 L70,56 L62,28 L38,28 Z" fill="#60A5FA" stroke="#60A5FA"/><circle cx="50" cy="42" r="7" fill="#DBEAFE" stroke="#DBEAFE"/><rect x="47" y="56" width="6" height="22" fill="#60A5FA" stroke="#60A5FA"/><rect x="36" y="78" width="28" height="6" rx="3" fill="#60A5FA" stroke="#60A5FA"/></svg>`,
  squiggle: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M24,66 C34,36 44,78 54,48 C60,32 68,30 74,38" fill="none" stroke="#EC4899" stroke-width="6" stroke-linecap="round"/><circle cx="76" cy="32" r="6" fill="#EC4899" stroke="#EC4899"/></svg>`,
  clapper: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="24" y="42" width="52" height="34" rx="6" fill="none" stroke="#A855F7" stroke-width="5"/><path d="M24,42 L76,30" stroke="#A855F7" stroke-width="5" stroke-linecap="round"/><path d="M38,39 L42,31 M52,36 L56,28 M66,33 L70,25" stroke="#A855F7" stroke-width="4" stroke-linecap="round"/><circle cx="34" cy="60" r="3" fill="#A855F7" stroke="#A855F7"/><circle cx="50" cy="60" r="3" fill="#A855F7" stroke="#A855F7"/><circle cx="66" cy="60" r="3" fill="#A855F7" stroke="#A855F7"/></svg>`,
  diamond: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50,24 L78,44 L50,64 L22,44 Z" fill="none" stroke="#EF4444" stroke-width="5" stroke-linejoin="round"/><path d="M50,42 L78,60 L50,78 L22,60 Z" fill="none" stroke="#EF4444" stroke-width="5" stroke-linejoin="round"/></svg>`,
  pencil: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M28,72 L60,34 L70,44 L38,78 Z" fill="#F59E0B" stroke="#F59E0B"/><path d="M60,34 L70,44 L66,48 L56,38 Z" fill="#FBBF24" stroke="#FBBF24"/><rect x="26" y="82" width="48" height="5" rx="2.5" fill="#F59E0B" stroke="#F59E0B"/></svg>`,
  plus: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="24" y="44" width="52" height="12" rx="6" fill="#2DD4BF" stroke="#2DD4BF"/><rect x="44" y="24" width="12" height="52" rx="6" fill="#2DD4BF" stroke="#2DD4BF"/><circle cx="80" cy="30" r="2.5" fill="#2DD4BF" stroke="#2DD4BF"/><circle cx="80" cy="70" r="2.5" fill="#2DD4BF" stroke="#2DD4BF"/></svg>`,
  bowtie: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M26,30 L74,30 L58,50 L74,70 L26,70 L42,50 Z" fill="none" stroke="#FACC15" stroke-width="5" stroke-linejoin="round"/><path d="M42,70 A8,8 0 0 1 58,70 Z" fill="#FACC15" stroke="#FACC15"/></svg>`,
  wave: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M22,56 C32,36 42,72 52,50 C60,34 70,40 78,52" fill="none" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/></svg>`,
};
// The disc ring: a gradient band (raster path — see <linearGradient>
// detection). width/height 1000 so the 14x zoom stays crisp.
const CS4_RING_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="1000" height="1000"><defs><linearGradient id="cs4ring" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#EAF0FF"/><stop offset="1" stop-color="#7FA8F0"/></linearGradient></defs><circle cx="50" cy="50" r="43.5" fill="none" stroke="url(#cs4ring)" stroke-width="9"/></svg>`;
// Pop windows (centre-out): indices 3-6 are already full at t=0;
// 1, 2, 7, 8 pop 0.05-0.2; the ends 0, 9 pop 0.1-0.3 (ref 0058: only
// 4-7 full at t=0.1; ref 0059: 2-9 full, 1+10 ~60% at t=0.2).
function cs4Pop(i) {
  if (i >= 3 && i <= 6) return null;
  if (i === 0 || i === 9) return { start: 0.1, end: 0.3 };
  return { start: 0.05, end: 0.2 };
}
// One dock icon (not the disc): [tile shape, glyph svg]. Both share the
// pop + collapse clips; the collapse slides the icon to the centre and
// shrinks it away as the disc takes over.
function cs4DockIcon(i, key, name) {
  const x = CS4_DOCK_X[i];
  const y = CS4_DOCK_Y;
  const pop = cs4Pop(i);
  const startTime = pop ? pop.start : 0;
  const clips = [];
  if (pop) clips.push({ id: `cs4-${key}-pop`, label: 'Pop In', startTime: pop.start, endTime: pop.end, easing: 'outCubic', from: { x, y, scale: 0.3, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } });
  // Collapse is ease-IN (slow start, fast end): ref 0069 (t=1.2) still
  // shows the icons ~0.7 scale overlapping on their way to the centre.
  clips.push({ id: `cs4-${key}-collapse`, label: 'Collapse', startTime: 1.05, endTime: 1.25, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x: -2, y, scale: 0.25, opacity: 0 } });
  const tile = { id: `shp-cs4-${key}`, type: 'shape', name: `Dock Tile · ${name}`, shapeId: 'sharp-rect', boxW: 128, boxH: 128, fillColor: '#2C2C30', fillOpacity: 100, strokeColor: '#2C2C30', strokeWidth: 0, cornerRadius: 28, rotation: 0, animStyle: 'none', animation: 'none', x, y, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime, duration: 1.3 - startTime, speed: 1, animations: clips.map((c) => ({ ...c, id: c.id + '-t' })) };
  const glyph = { id: `svg-cs4-${key}`, type: 'svg', name: `Dock Glyph · ${name}`, svgXml: CS4_GLYPHS[key], boxW: 128, boxH: 128, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, strokeWidth: CS4_STROKE_W[key], animStyle: 'none', animation: 'none', rotation: 0, x, y, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime, duration: 1.3 - startTime, speed: 1, animations: clips.map((c) => ({ ...c, id: c.id + '-g' })) };
  return [tile, glyph];
}
// Stroke width per glyph (math path: one width per SVG): fill-only glyphs
// get the 1.2 minimum so the auto-outline (matching colour) does not
// fatten them; line-art glyphs get 6.5 (6 units x the 1.389 size factor,
// so the stroke lands at 6 reference px).
const CS4_STROKE_W = { bars: 1.2, lamp: 1.2, squiggle: 6.5, clapper: 6.5, diamond: 6.5, pencil: 1.2, plus: 1.2, bowtie: 6.5, wave: 6.5 };

// ---- Plan 2, video #5 Scene 5: "Sequencer Stack" (7.8-9.6s, 1.8s) ----
// A DAW sequencer: a green drum track brightens in, then purple bass,
// magenta harmony (waveform) and orange vox (waveform) tracks slide in
// below it. The stack is a centred column of equal-height rows — as
// each track arrives the whole stack shrinks and reflows upward so it
// stays centred at y ~342 ref px (see scene5-spec.md for the measured
// stage table). Every track is [body shape, content SVG(s), label
// text] sharing one pose timeline; the label keys its own x/y per
// stage so it stays glued to the track's top-left corner.
// RASTER PATH: every content SVG carries a <linearGradient> (used for
// its header band / sheen), so it renders exactly as the browser
// rasterizes it — thin grid lines and waveform bars stay exact, and
// the per-SVG stroke-width rule of the math path does not apply.
// ENGINE RULE (Scene 4): every shape/svg overlay sets
// `animation: 'none'` or the compositor's pro branch multiplies its
// opacity by animP after startTime.
// Deterministic PRNG (mulberry32) for the waveform envelopes — same
// seed, same bars, every load.
function cs5Prng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
// Green drum content: piano-roll grid cells + measured white note bars.
// Native viewBox 860x192 (see scene5-spec.md for the note positions,
// measured at 0096 and mapped back by /0.61).
function cs5GreenSvg() {
  let cells = '';
  for (let cx = 11; cx < 860; cx += 22) {
    for (let cy = 36; cy < 178; cy += 24) {
      cells += `<rect x="${cx}" y="${cy}" width="10" height="14" fill="#79CE4E" stroke="#79CE4E"/>`;
    }
  }
  const notes = [[118, 15, [66, 180, 295, 639]], [148, 13, [66, 121, 180, 295, 580, 695, 764]], [174, 15, [7, 36, 95, 151, 210, 266, 325, 380, 439, 554, 669, 738, 793, 852]]];
  let bars = '';
  for (const [y, h, xs] of notes) {
    for (const x of xs) bars += `<rect x="${x}" y="${y}" width="5" height="${h}" fill="#FFFFFF" stroke="#FFFFFF"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 860 192" width="860" height="192"><defs><linearGradient id="cs5g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#63C234" stop-opacity="0.05"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.06"/></linearGradient></defs><rect width="860" height="192" fill="url(#cs5g)"/>${cells}${bars}</svg>`;
}
// Purple bass content: lighter header band + measured step-melody bars
// (native 784x171; note positions from 0096 mapped back by /0.68).
function cs5PurpleSvg() {
  const rows = [[113, [1, 31, 56, 91, 387, 423, 446, 485, 545], [15, 40, 77, 112, 407, 432, 468, 506, 566]], [93, [176, 190, 250, 568, 581, 618, 644], [185, 212, 272, 577, 603, 628, 662]], [80, [285, 347, 669, 703, 727], [307, 369, 688, 712, 749]]];
  let bars = '';
  for (const [y, xs, xe] of rows) {
    for (let i = 0; i < xs.length; i++) bars += `<rect x="${xs[i]}" y="${y}" width="${xe[i] - xs[i]}" height="4" fill="#FFFFFF" stroke="#FFFFFF"/>`;
  }
  // Small vertical ticks at the left of several bars (the note stems).
  const ticks = [[53, 109], [126, 110], [151, 110], [224, 88], [324, 79], [518, 110], [568, 93], [668, 79]];
  for (const [x, y] of ticks) bars += `<rect x="${x}" y="${y}" width="2" height="10" fill="#FFFFFF" stroke="#FFFFFF"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 784 171" width="784" height="171"><defs><linearGradient id="cs5p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#AA76FB"/><stop offset="1" stop-color="#9B62F0"/></linearGradient></defs><rect x="0" y="0" width="784" height="30" fill="url(#cs5p)"/>${bars}</svg>`;
}
// Waveform content: header band + two rows of dense vertical bars whose
// heights follow a smoothed pseudo-random envelope (seeded, so the
// waveform is identical on every load and editable as SVG rects).
function cs5WaveSvg(w, h, rows, color, headerColor, seed) {
  const rnd = cs5Prng(seed);
  let bars = '';
  for (const [y0, y1] of rows) {
    const rowH = y1 - y0;
    const n = Math.floor(w / 6);
    const vals = [];
    for (let i = 0; i < n; i++) vals.push(rnd());
    for (let s = 0; s < 2; s++) {
      for (let i = 0; i < n; i++) vals[i] = (vals[Math.max(0, i - 1)] + vals[i] + vals[Math.min(n - 1, i + 1)]) / 3;
    }
    for (let i = 0; i < n; i++) {
      const bh = Math.max(3, rowH * (0.15 + 0.85 * vals[i]));
      bars += `<rect x="${i * 6}" y="${(y0 + (rowH - bh) / 2).toFixed(1)}" width="2" height="${bh.toFixed(1)}" fill="${color}" stroke="${color}"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs><linearGradient id="cs5w${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${headerColor}"/><stop offset="1" stop-color="${headerColor}" stop-opacity="0.85"/></linearGradient></defs><rect x="0" y="0" width="${w}" height="30" fill="url(#cs5w${seed})"/>${bars}</svg>`;
}
const CS5_GREEN_SVG = cs5GreenSvg();
const CS5_PURPLE_SVG = cs5PurpleSvg();
const CS5_MAGENTA_SVG = cs5WaveSvg(638, 154, [[33, 63], [94, 124]], '#9A7A92', '#A01D84', 7);
const CS5_ORANGE_SVG = cs5WaveSvg(544, 110, [[28, 53], [78, 103]], '#F0C9A0', '#DDB298', 21);
// One sequencer track: [body shape, content svg(s), label text]. The
// overlays share one pose timeline (fade/entrance + "make room" moves);
// the label keys its own x/y per stage so it stays glued to the track's
// top-left corner. cfg: { key, name, label, bodyColor, w, h (ref px),
// x, y (stage %), contents: [{ id, name, svg, color }], startTime,
// duration, fade: [t0,t1] | null, entrance: { t0, t1, y } | null,
// moves: [{ t0, t1, y, s }], labelXY: [[x,y], ...] (one per stage) }.
function cs5TrackOverlays(cfg) {
  const bw = Math.round(cfg.w * 1.389);
  const bh = Math.round(cfg.h * 1.389);
  const steps = [];
  if (cfg.fade) steps.push({ id: 'fade', label: 'Brighten In', t0: cfg.fade[0], t1: cfg.fade[1], y: cfg.y, s: 1, o: 1, fromO: 0, easing: 'outCubic' });
  if (cfg.entrance) steps.push({ id: 'enter', label: 'Slide In', t0: cfg.entrance.t0, t1: cfg.entrance.t1, y: cfg.y, s: 1, o: 1, fromY: cfg.entrance.y, fromS: 0.9, fromO: 0, easing: 'outCubic', labelFromY: cfg.labelXY[0][1] + (cfg.entrance.y - cfg.y) });
  cfg.moves.forEach((m, i) => steps.push({ id: `room${i + 1}`, label: 'Make Room', t0: m.t0, t1: m.t1, y: m.y, s: m.s, o: 1, easing: 'outCubic', stage: i }));
  // Hold: keep the settled pose explicitly keyed to the template end. An
  // overlay whose last clip ends before the template end can vanish on
  // the exact final frame (the orange track did at t=1.8); a hold clip
  // to the end keeps it visible and is itself editable.
  if (cfg.hold) {
    const lastMove = cfg.moves[cfg.moves.length - 1];
    steps.push({ id: 'hold', label: 'Hold', t0: cfg.hold[0], t1: cfg.hold[1], y: lastMove ? lastMove.y : cfg.y, s: lastMove ? lastMove.s : 1, o: 1, easing: 'linear', hold: true });
  }
  const bodyClips = [];
  const labelClips = [];
  let py = cfg.y, ps = 1, po = (cfg.fade || cfg.entrance) ? 0 : 1;
  for (const st of steps) {
    const fromY = st.fromY ?? py, fromS = st.fromS ?? ps, fromO = st.fromO ?? po;
    bodyClips.push({ id: `cs5-${cfg.key}-${st.id}`, label: st.label, startTime: st.t0, endTime: st.t1, easing: st.easing, from: { x: cfg.x, y: fromY, scale: fromS, opacity: fromO }, to: { x: cfg.x, y: st.y, scale: st.s, opacity: st.o } });
    let lFromX, lFromY, lToX, lToY;
    if (st.hold) {
      const last = cfg.labelXY[cfg.labelXY.length - 1];
      lFromX = lToX = last[0]; lFromY = lToY = last[1];
    } else if (st.stage != null) {
      lFromX = cfg.labelXY[st.stage][0]; lFromY = cfg.labelXY[st.stage][1];
      lToX = cfg.labelXY[st.stage + 1][0]; lToY = cfg.labelXY[st.stage + 1][1];
    } else {
      lFromX = lToX = cfg.labelXY[0][0];
      lFromY = st.labelFromY ?? cfg.labelXY[0][1]; lToY = cfg.labelXY[0][1];
    }
    labelClips.push({ id: `cs5-${cfg.key}-label-${st.id}`, label: st.label, startTime: st.t0, endTime: st.t1, easing: st.easing, from: { x: lFromX, y: lFromY, scale: 1, opacity: fromO }, to: { x: lToX, y: lToY, scale: 1, opacity: st.o } });
    py = st.y; ps = st.s; po = st.o;
  }
  const body = { id: `shp-cs5-${cfg.key}`, type: 'shape', name: `Track · ${cfg.name}`, shapeId: 'sharp-rect', boxW: bw, boxH: bh, fillColor: cfg.bodyColor, fillOpacity: 100, strokeColor: cfg.bodyColor, strokeWidth: 0, cornerRadius: 19, rotation: 0, animStyle: 'none', animation: 'none', x: cfg.x, y: cfg.y, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: cfg.startTime, duration: cfg.duration, speed: 1, animations: bodyClips.map((c) => ({ ...c, id: c.id + '-b' })) };
  const contents = cfg.contents.map((ct) => ({ id: `svg-cs5-${cfg.key}-${ct.id}`, type: 'svg', name: `Track · ${cfg.name} · ${ct.name}`, svgXml: ct.svg, boxW: bw, boxH: bh, color: ct.color, accentColor: ct.color, overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: cfg.x, y: cfg.y, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: cfg.startTime, duration: cfg.duration, speed: 1, animations: bodyClips.map((c) => ({ ...c, id: c.id + `-${ct.id}` })) }));
  const label = makeTextOv({
    id: `txt-cs5-${cfg.key}-label`, text: cfg.label,
    fontFamily: 'Geist', fontSize: 17, fontWeight: 600, color: '#FFFFFF', align: 'left',
    lineHeight: 1, x: cfg.labelXY[0][0], y: cfg.labelXY[0][1], startTime: cfg.startTime, duration: cfg.duration,
    animation: 'none', kineticPreset: 'none', autoContrast: false,
    animations: labelClips,
  });
  return [body, ...contents, label];
}
// The intro strip at t=0: a dark vertical piano-roll strip (x 105-190,
// y 205-425 ref px) that fades out as the green track fades in.
const CS5_STRIP_SVG = (() => {
  let cells = '';
  for (let cx = 8; cx < 80; cx += 20) {
    for (let cy = 10; cy < 200; cy += 26) {
      cells += `<rect x="${cx}" y="${cy}" width="12" height="18" fill="#4A554A" stroke="#4A554A"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85 220" width="85" height="220"><defs><linearGradient id="cs5s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E241E"/><stop offset="1" stop-color="#141814"/></linearGradient></defs><rect width="85" height="220" fill="url(#cs5s)"/>${cells}</svg>`;
})();
// One floating note bar: falls straight down, then fades as it lands.
// An SVG overlay (not a shape): shapes floor at 36x28 canvas px, which
// would fatten these 8x30 ref-px bars into 40x30 blocks (seen in r1).
const CS5_FLOAT_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8 30" width="8" height="30"><rect x="0" y="0" width="8" height="30" fill="#FFFFFF" stroke="#FFFFFF"/></svg>';
function cs5FloatNote(key, x, y0, y1, t0, t1, fadeT) {
  return { id: `svg-cs5-float-${key}`, type: 'svg', name: `Floating Note · ${key}`, svgXml: CS5_FLOAT_SVG, boxW: 11, boxH: 42, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x, y: y0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: t0, duration: t1 + 0.1 - t0, speed: 1, animations: [
    { id: `cs5-float-${key}-fall`, label: 'Fall In', startTime: t0, endTime: t1, easing: 'linear', from: { x, y: y0, scale: 1, opacity: 1 }, to: { x, y: y1, scale: 1, opacity: 1 } },
    { id: `cs5-float-${key}-fade`, label: 'Land · Fade', startTime: fadeT, endTime: fadeT + 0.1, easing: 'outCubic', from: { x, y: y1, scale: 1, opacity: 1 }, to: { x, y: y1, scale: 1, opacity: 0 } },
  ] };
}

// ---- Plan 2, video #5 Scene 6: "Edit a Video · Filmstrip" (9.7-11.7s, 2.0s) ----
// The line "Edit a video." swaps its words, "Edit a" rises into a purple
// glow with a typing cursor, the line settles, a filmstrip grows between
// the words and pushes them apart, the words fly off, the clip changes,
// and the strip morphs into a laptop playing the video.
// Measured geometry (scene6-spec.md): settled line fontSize ~100 ref px
// (catalog 139); glow "Edit a" is scale 1.3 of that; strip panel
// 505x160 ref px; laptop lid 535x340, base 732x42.
// The three photo scenes are stylised flat SVG scenes, not the reference's
// real photos — a baked image would violate the editability rule.
// The strip -> laptop morph is a crossfade + scale-in, not a continuous
// panel morph (the engine cannot key scaleX/scaleY separately).

// One filmstrip frame: a drummer under a bridge (stylised flat shapes).
// i = 0,1,2 varies the figure/drum slightly so the three frames are not
// identical (the reference clip is playing).
function cs6BridgeFrame(i) {
  const ox = i * 168;
  const hx = 84 + (i === 1 ? 4 : i === 2 ? -3 : 0);
  const dy = i === 1 ? 3 : 0;
  return `<g transform="translate(${ox},0)">`
    + `<rect x="0" y="0" width="168" height="90" fill="#B8B0A4" stroke="#B8B0A4"/>`
    + `<rect x="0" y="0" width="168" height="18" fill="#D8D2C4" stroke="#D8D2C4"/>`
    + `<rect x="0" y="0" width="16" height="90" fill="#6B655C" stroke="#6B655C"/>`
    + `<rect x="152" y="0" width="16" height="90" fill="#6B655C" stroke="#6B655C"/>`
    + `<ellipse cx="40" cy="46" rx="14" ry="3" fill="#C9C9C9" stroke="#C9C9C9"/>`
    + `<rect x="${hx - 16}" y="42" width="32" height="48" rx="8" fill="#111111" stroke="#111111"/>`
    + `<rect x="${hx - 6}" y="55" width="12" height="15" fill="#FFFFFF" stroke="#FFFFFF"/>`
    + `<circle cx="${hx}" cy="32" r="9" fill="#D9A986" stroke="#D9A986"/>`
    + `<rect x="${hx - 22}" y="48" width="7" height="26" rx="3" fill="#111111" stroke="#111111"/>`
    + `<rect x="${hx + 15}" y="48" width="7" height="26" rx="3" fill="#111111" stroke="#111111"/>`
    + `<ellipse cx="122" cy="${78 + dy}" rx="16" ry="10" fill="#A33327" stroke="#A33327"/>`
    + `<rect x="106" y="${66 + dy}" width="32" height="6" rx="3" fill="#7A7A7A" stroke="#7A7A7A"/>`
    + `</g>`;
}
const CS6_BRIDGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 505 90" width="505" height="90"><defs><linearGradient id="cs6b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFC8B8"/><stop offset="1" stop-color="#A8A094"/></linearGradient></defs><rect width="505" height="90" fill="url(#cs6b)"/>${cs6BridgeFrame(0)}${cs6BridgeFrame(1)}${cs6BridgeFrame(2)}</svg>`;
// The second clip: the drummer outdoors (tan ground, grey slab, dark figure).
function cs6OutdoorFrame(i) {
  const ox = i * 168;
  const hx = 84 + (i === 1 ? -5 : i === 2 ? 4 : 0);
  return `<g transform="translate(${ox},0)">`
    + `<rect x="0" y="0" width="168" height="90" fill="#C9B89A" stroke="#C9B89A"/>`
    + `<rect x="18" y="52" width="46" height="30" rx="3" fill="#8A8A8A" stroke="#8A8A8A"/>`
    + `<rect x="${hx - 17}" y="40" width="34" height="50" rx="9" fill="#111111" stroke="#111111"/>`
    + `<rect x="${hx - 6}" y="54" width="12" height="16" fill="#FFFFFF" stroke="#FFFFFF"/>`
    + `<circle cx="${hx}" cy="30" r="10" fill="#D9A986" stroke="#D9A986"/>`
    + `<ellipse cx="128" cy="76" rx="15" ry="9" fill="#A33327" stroke="#A33327"/>`
    + `</g>`;
}
const CS6_OUTDOOR_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 505 90" width="505" height="90"><defs><linearGradient id="cs6o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8C8A8"/><stop offset="1" stop-color="#B8A888"/></linearGradient></defs><rect width="505" height="90" fill="url(#cs6o)"/>${cs6OutdoorFrame(0)}${cs6OutdoorFrame(1)}${cs6OutdoorFrame(2)}</svg>`;
// The laptop screen: a close-up drummer (big figure, red drum, cymbal).
const CS6_SCREEN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 522 300" width="522" height="300"><defs><linearGradient id="cs6s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8C8A8"/><stop offset="1" stop-color="#B8A888"/></linearGradient></defs><rect width="522" height="300" fill="url(#cs6s)"/><rect x="60" y="180" width="150" height="100" rx="6" fill="#8A8A8A" stroke="#8A8A8A"/><ellipse cx="430" cy="90" rx="52" ry="10" fill="#D8D8D8" stroke="#D8D8D8"/><ellipse cx="250" cy="215" rx="62" ry="42" fill="#A33327" stroke="#A33327"/><ellipse cx="250" cy="185" rx="62" ry="18" fill="#C9C9C9" stroke="#C9C9C9"/><rect x="300" y="130" width="110" height="170" rx="24" fill="#111111" stroke="#111111"/><rect x="330" y="180" width="50" height="60" fill="#FFFFFF" stroke="#FFFFFF"/><circle cx="355" cy="100" r="30" fill="#D9A986" stroke="#D9A986"/><circle cx="344" cy="96" r="4" fill="#111111" stroke="#111111"/><circle cx="366" cy="96" r="4" fill="#111111" stroke="#111111"/><rect x="346" y="114" width="18" height="4" rx="2" fill="#111111" stroke="#111111"/><rect x="292" y="150" width="18" height="70" rx="8" fill="#111111" stroke="#111111"/><rect x="400" y="150" width="18" height="70" rx="8" fill="#111111" stroke="#111111"/></svg>`;
// The waveform strip at the bottom of the filmstrip panel (seeded bars).
const CS6_WAVE_SVG = (() => {
  const rng = cs5Prng(11);
  let bars = '';
  for (let x = 6; x < 500; x += 6) {
    const h = 4 + Math.floor(rng() * 24);
    bars += `<rect x="${x}" y="${35 - h}" width="2" height="${h}" fill="#3B4A6B" stroke="#3B4A6B"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 505 35" width="505" height="35"><defs><linearGradient id="cs6w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1E2A4A"/><stop offset="1" stop-color="#16203A"/></linearGradient></defs><rect width="505" height="35" fill="url(#cs6w)"/>${bars}</svg>`;
})();
// The typing cursor: a thin purple bar. An SVG, not a shape — the shape
// floor (36x28 canvas px) would fatten a 2px-wide bar into a 36px block.
const CS6_CURSOR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 90" width="2" height="90"><rect x="0" y="0" width="2" height="90" fill="#A855F7" stroke="#A855F7"/></svg>';

// "Edit a" as three text overlays sharing one pose timeline: a blurred
// violet copy behind (the glow halo), a lavender copy (the glowing text),
// and a white copy that crossfades in as the line settles — the reference
// line is all white once settled, and a text colour cannot be keyframed,
// so the colour change is a crossfade between two editable overlays.
// The glow copy's clips carry opacity 0.7 and blur 6; the lavender copy
// fades out at settle (settleOp 0); the white copy fades in at settle.
function cs6EditA() {
  const base = { text: 'Edit a', fontFamily: 'Geist', fontSize: 139, fontWeight: 600, letterSpacing: -1.5, color: '#D8B4FE', autoContrast: false, animation: 'none', kineticPreset: 'none', x: 6.8, y: 0, scale: 1, opacity: 1, startTime: 0, duration: 1.7 };
  const clips = (op, blur, settleOp) => [
    { id: 'cs6-edita-flyin', label: 'Fly In · Cross', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: 30, y: 0, scale: 1, opacity: 0, blur }, to: { x: 6.8, y: 0, scale: 1, opacity: op, blur } },
    { id: 'cs6-edita-rise', label: 'Rise · Glow', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: 6.8, y: 0, scale: 1, opacity: op, blur }, to: { x: 3.7, y: -10.4, scale: 1.3, opacity: op, blur } },
    { id: 'cs6-edita-settle', label: 'Settle Into Line', startTime: 0.8, endTime: 1.1, easing: 'inOutCubic', from: { x: 3.7, y: -10.4, scale: 1.3, opacity: op, blur }, to: { x: -8.5, y: 0, scale: 1, opacity: settleOp, blur } },
    { id: 'cs6-edita-push', label: 'Pushed Left', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: -8.5, y: 0, scale: 1, opacity: settleOp, blur }, to: { x: -31.1, y: 0, scale: 1, opacity: settleOp, blur } },
    { id: 'cs6-edita-flyoff', label: 'Fly Off Left', startTime: 1.3, endTime: 1.7, easing: 'inCubic', from: { x: -31.1, y: 0, scale: 1, opacity: settleOp, blur }, to: { x: -55, y: 0, scale: 1, opacity: 0, blur } },
  ];
  // The glow copy fades to 0 as the line settles (settleOp 0); the lavender
  // copy does the same. No separate glow-fade clip — two clips on one
  // overlay over the same range would fight each other.
  const glow = makeTextOv({ ...base, id: 'txt-cs6-edita-glow', name: 'Edit a · Glow', color: '#A855F7', opacity: 0.7, animations: clips(0.7, 6, 0).map((c) => ({ ...c, id: c.id + '-g' })) });
  glow.blur = 6;
  const lavender = makeTextOv({ ...base, id: 'txt-cs6-edita', name: 'Edit a', animations: clips(1, 0, 0).map((c) => ({ ...c, id: c.id + '-m' })) });
  // The white copy is visible at the swap (ref 0098 is all white), fades
  // out as the glow takes over (0.1-0.3), then fades back in at settle.
  const white = makeTextOv({ ...base, id: 'txt-cs6-edita-white', name: 'Edit a · White', color: '#FFFFFF', opacity: 0, animations: [
    { id: 'cs6-edita-white-flyin', label: 'Fly In · Cross', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: 30, y: 0, scale: 1, opacity: 0 }, to: { x: 6.8, y: 0, scale: 1, opacity: 1 } },
    { id: 'cs6-edita-white-glowout', label: 'Glow Takes Over', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: 6.8, y: 0, scale: 1, opacity: 1 }, to: { x: 3.7, y: -10.4, scale: 1.3, opacity: 0 } },
    { id: 'cs6-edita-white-settle', label: 'Settle Into Line · White', startTime: 0.8, endTime: 1.1, easing: 'inOutCubic', from: { x: 3.7, y: -10.4, scale: 1.3, opacity: 0 }, to: { x: -8.5, y: 0, scale: 1, opacity: 1 } },
    { id: 'cs6-edita-white-push', label: 'Pushed Left', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: -8.5, y: 0, scale: 1, opacity: 1 }, to: { x: -31.1, y: 0, scale: 1, opacity: 1 } },
    { id: 'cs6-edita-white-flyoff', label: 'Fly Off Left', startTime: 1.3, endTime: 1.7, easing: 'inCubic', from: { x: -31.1, y: 0, scale: 1, opacity: 1 }, to: { x: -55, y: 0, scale: 1, opacity: 0 } },
  ] });
  return [glow, lavender, white];
}
// "video." — flies in from the left, drops + fades grey, then brightens
// and moves into the settled line, is pushed right by the strip, flies off.
function cs6Video() {
  return makeTextOv({ id: 'txt-cs6-video', name: 'video.', text: 'video.', fontFamily: 'Geist', fontSize: 139, fontWeight: 600, letterSpacing: -1.5, color: '#FFFFFF', autoContrast: false, animation: 'none', kineticPreset: 'none', x: -13.3, y: 0, scale: 1, opacity: 1, startTime: 0, duration: 1.7, animations: [
    { id: 'cs6-video-flyin', label: 'Fly In · Cross', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: -30, y: 0, scale: 1, opacity: 0 }, to: { x: -13.3, y: 0, scale: 1, opacity: 1 } },
    { id: 'cs6-video-drop', label: 'Drop · Grey', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: -13.3, y: 0, scale: 1, opacity: 1 }, to: { x: -9.4, y: 0.3, scale: 1, opacity: 0.35 } },
    { id: 'cs6-video-settle', label: 'Settle Into Line', startTime: 0.8, endTime: 1.1, easing: 'inOutCubic', from: { x: -9.4, y: 0.3, scale: 1, opacity: 0.35 }, to: { x: 11.3, y: 0, scale: 1, opacity: 1 } },
    { id: 'cs6-video-push', label: 'Pushed Right', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: 11.3, y: 0, scale: 1, opacity: 1 }, to: { x: 30.9, y: 0, scale: 1, opacity: 1 } },
    { id: 'cs6-video-flyoff', label: 'Fly Off Right', startTime: 1.3, endTime: 1.7, easing: 'inCubic', from: { x: 30.9, y: 0, scale: 1, opacity: 1 }, to: { x: 55, y: 0, scale: 1, opacity: 0 } },
  ] });
}
// The typing cursor: appears after "a", blinks, moves to before "video.",
// vanishes when the line settles.
function cs6Cursor() {
  return { id: 'svg-cs6-cursor', type: 'svg', name: 'Typing Cursor', svgXml: CS6_CURSOR_SVG, boxW: 3, boxH: 125, color: '#A855F7', accentColor: '#A855F7', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 4.7, y: 1.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.3, duration: 0.8, speed: 1, animations: [
    { id: 'cs6-cursor-in', label: 'Appear', startTime: 0.3, endTime: 0.35, easing: 'linear', from: { x: 4.7, y: 1.4, scale: 1, opacity: 0 }, to: { x: 4.7, y: 1.4, scale: 1, opacity: 1 } },
    { id: 'cs6-cursor-blink1', label: 'Blink Off', startTime: 0.35, endTime: 0.45, easing: 'linear', from: { x: 4.7, y: 1.4, scale: 1, opacity: 1 }, to: { x: 4.7, y: 1.4, scale: 1, opacity: 0 } },
    { id: 'cs6-cursor-blink2', label: 'Blink On', startTime: 0.45, endTime: 0.55, easing: 'linear', from: { x: 4.7, y: 1.4, scale: 1, opacity: 0 }, to: { x: 4.7, y: 1.4, scale: 1, opacity: 1 } },
    { id: 'cs6-cursor-blink3', label: 'Blink Off', startTime: 0.55, endTime: 0.65, easing: 'linear', from: { x: 4.7, y: 1.4, scale: 1, opacity: 1 }, to: { x: 4.7, y: 1.4, scale: 1, opacity: 0 } },
    { id: 'cs6-cursor-blink4', label: 'Blink On', startTime: 0.65, endTime: 0.75, easing: 'linear', from: { x: 4.7, y: 1.4, scale: 1, opacity: 0 }, to: { x: 4.7, y: 1.4, scale: 1, opacity: 1 } },
    { id: 'cs6-cursor-move', label: 'Move to video.', startTime: 0.8, endTime: 0.9, easing: 'linear', from: { x: 4.7, y: 1.4, scale: 1, opacity: 1 }, to: { x: -7.8, y: 5.1, scale: 1, opacity: 1 } },
    { id: 'cs6-cursor-out', label: 'Vanish', startTime: 1.05, endTime: 1.1, easing: 'linear', from: { x: -7.8, y: 5.1, scale: 1, opacity: 1 }, to: { x: -7.8, y: 5.1, scale: 1, opacity: 0 } },
  ] };
}
// The filmstrip group shares two clips: grow from the centre (1.1-1.3)
// and fade out as the laptop comes in (1.8-1.9). The photo overlays add
// the crossfade between the two clips (1.4-1.6). op is the overlay's
// working opacity (the glow border runs at 0.6, the rest at 1).
function cs6StripClips(idPrefix, x, y, op = 1) {
  return [
    { id: `${idPrefix}-grow`, label: 'Grow From Centre', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x, y, scale: 0.05, opacity: 0 }, to: { x, y, scale: 1, opacity: op } },
    { id: `${idPrefix}-fade`, label: 'Fade For Laptop', startTime: 1.8, endTime: 1.9, easing: 'outCubic', from: { x, y, scale: 1, opacity: op }, to: { x, y, scale: 0.85, opacity: 0 } },
  ];
}
// The laptop group shares two clips: scale in from the strip's centre
// (1.8-2.0) and hold to the template end (2.0-2.1, final-frame rule).
function cs6LaptopClips(idPrefix, x, y) {
  return [
    { id: `${idPrefix}-in`, label: 'Scale In', startTime: 1.8, endTime: 2.0, easing: 'outCubic', from: { x, y, scale: 0.6, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${idPrefix}-hold`, label: 'Hold', startTime: 2.0, endTime: 2.1, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 1 } },
  ];
}

// ---- Plan 2, video #5 Scene 14: "App Stack · Lockup" (27.3-29.9s, 2.6s) ----
// The app stack cascades in (four generic DemoPage apps, each
// with a rounded-square icon and its own colour, the middle
// row the largest — a carousel), then resolves into the final
// lockup (the white circle mark + "Creator Studio", exactly
// Scene 1's lockup). Measured geometry (scene14-spec.md):
// "Motion" purple #781A67, "Pixelmator Pro" red #FD003C,
// "Pages" orange, the lockup fontSize 118.
// The app names are genericised to DemoPage app names (the
// product UI stays free of cloned-source references).
// Each icon SVG has a unique `id` on its root `<svg>` (the
// raster cache collision rule — Scene 7 lesson).

// One app icon: a dark rounded square with a coloured glyph.
// `glyph` is one of 'play' | 'wave' | 'layers' | 'pencil'.
function cs14IconSvg(uid, glyph, color) {
  const glyphs = {
    play: `<polygon points="42,32 42,68 72,50" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`,
    wave: `<path d="M28 50 Q36 30 44 50 T60 50 T76 50" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round"/>`,
    layers: `<polygon points="50,28 76,42 50,56 24,42" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/><polygon points="28,56 50,68 72,56 50,44" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round" opacity="0.6"/>`,
    pencil: `<path d="M30 70 L38 52 L62 28 L72 38 L48 62 Z" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/><path d="M62 28 L72 38" fill="none" stroke="${color}" stroke-width="4" stroke-linecap="round"/>`,
  };
  return `<svg id="cs14-${uid}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="4" y="4" width="92" height="92" rx="22" fill="#1C1C1E" stroke="#1C1C1E" stroke-width="2"/>${glyphs[glyph]}</svg>`;
}

// One app row: an icon + a name that slide in from the right
// together (tIn, 0.3s), then fade out together at 1.5s.
// Returns [iconOverlay, textOverlay].
// The name is centred on its own x (text is always centred on x
// — compositor.js:818), so each row gets its own textX: the
// names have different widths, and a shared centre x lets the
// widest name ("Pixel Studio") overlap its icon. Each textX is
// chosen so the name's left edge sits just right of the icon
// (icon right edge x -16.1), matching the reference's tight
// icon-to-text gap.
function cs14AppRow(iconId, glyph, name, color, fontSize, iconBox, y, tIn, textX) {
  const iconX = -20;
  const slideIn = { startTime: tIn, endTime: tIn + 0.3, easing: 'outCubic' };
  const fadeOut = { startTime: 1.5, endTime: 1.7, easing: 'linear' };
  const icon = { id: iconId, type: 'svg', name: `App Icon · ${name}`, svgXml: cs14IconSvg(iconId, glyph, color), boxW: iconBox, boxH: iconBox, color, accentColor: color, overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: iconX, y, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [
    { id: `${iconId}-in`, label: 'Slides In', ...slideIn, from: { x: iconX + 30, y, scale: 1, opacity: 0 }, to: { x: iconX, y, scale: 1, opacity: 1 } },
    { id: `${iconId}-out`, label: 'Stack Fades Out', ...fadeOut, from: { x: iconX, y, scale: 1, opacity: 1 }, to: { x: iconX, y, scale: 1, opacity: 0 } },
  ] };
  const text = makeTextOv({ id: `txt-cs14-${iconId}`, name: `App · ${name}`, text: name, fontSize, fontWeight: 600, color, autoContrast: false, x: textX, y, opacity: 0, startTime: 0, duration: 1.7, animations: [
    { id: `cs14-${iconId}-in`, label: 'Slides In', startTime: tIn, endTime: tIn + 0.3, easing: 'outCubic', from: { x: textX + 30, y, scale: 1, opacity: 0 }, to: { x: textX, y, scale: 1, opacity: 1 } },
    { id: `cs14-${iconId}-out`, label: 'Stack Fades Out', startTime: 1.5, endTime: 1.7, easing: 'linear', from: { x: textX, y, scale: 1, opacity: 1 }, to: { x: textX, y, scale: 1, opacity: 0 } },
  ] });
  return [icon, text];
}

// ---- Plan 2, video #5 Scene 13: "Get It · Price" (25.9-27.2s, 1.3s) ----
// "Get it for " appears white; the price "$12.99/mo." types in
// one rainbow colour per glyph, then settles to white. Measured
// geometry (scene13-spec.md): the full line spans x -29.5 to
// +31.0, centre +0.75%, y +0.3%, fontSize 132. The rainbow is
// one colour per glyph (sampled: red/yellow at 26.4, blue at
// 26.5); by 27.2 the whole line is white.
// A text colour cannot be keyframed (Scene 6 lesson), so each
// price glyph has a rainbow copy and a white copy that
// crossfades over it. The copies share the same x, so there is
// no ghosting (Scene 10 lesson).

// One letter of the price line: fades in at tIn, and (if tOut is
// given) fades out at tOut. `blur` gives the rainbow copies a
// soft glow edge (keep <= 2, Scene 9 lesson).
function cs13Letter(id, text, color, x, tIn, tOut, blur) {
  const y = 0.3;
  const clips = [
    { id: `${id}-in`, label: 'Types In', startTime: tIn, endTime: tIn + 0.1, easing: 'outCubic', from: { x, y, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
  ];
  if (tOut !== null && tOut !== undefined) {
    clips.push({ id: `${id}-out`, label: 'Settles To White', startTime: tOut, endTime: tOut + 0.1, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 0 } });
  }
  const ov = makeTextOv({ id, name: `Price · ${text}`, text, fontSize: 132, fontWeight: 600, color, autoContrast: false, x, y, opacity: 0, startTime: 0, duration: 1.4, animations: clips });
  if (blur) ov.blur = blur;
  return ov;
}

// ---- Plan 2, video #5 Scene 12: "Move · Upscale · Share" (23.4-25.8s, 2.4s) ----
// Three beats: "Move it." tumbles in scattered and settles (a
// crosshair flashes); "Upscale it." wipes in over it ("Ups" lime,
// a vertical edge sweeps L->R); "Share it." scatters in blue,
// then dissolves into blue paint strokes that fly apart.
// Measured geometry (scene12-spec.md): "Move it." centred
// (-0.5, -1.4), fontSize 139; "Upscale it." centred (+0.2, -1.1),
// fontSize 150, "Ups" lime #AFEB28; "Share it." centred (-0.2, 0),
// fontSize 160, blue #60A5FA.

// An elongated blue paint stroke (a rounded ellipse). `rot` is a
// literal rotation (the engine cannot key rotation).
function cs12StrokeSvg(id, color) {
  return `<svg id="cs12-stroke-${id}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 24" width="120" height="24"><ellipse cx="60" cy="12" rx="58" ry="11" fill="${color}" stroke="${color}"/></svg>`;
}
// A thin vertical wipe-edge bar (lime). An SVG, not a shape: the
// shape floor would fatten a 2px bar (Scene 5 lesson).
const CS12_EDGE_SVG = `<svg id="cs12-edge" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 365" width="4" height="365"><rect x="1" y="0" width="2" height="365" fill="#AFEB28" stroke="#AFEB28"/></svg>`;
// A faint grey crosshair (+) that flashes.
const CS12_CROSS_SVG = `<svg id="cs12-cross" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect x="0" y="48" width="100" height="4" fill="#888888" stroke="#888888"/><rect x="48" y="0" width="4" height="100" fill="#888888" stroke="#888888"/></svg>`;
// One "Move it." letter: tumbles in from a scattered offset (0-0.3),
// then fades out as the "Upscale" wipe covers it (0.9-1.0).
function cs12MoveLetter(id, text, x, dx, dy) {
  const y = -1.4;
  return makeTextOv({ id, name: `Move · ${text}`, text, fontSize: 139, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x, y, opacity: 0, startTime: 0, duration: 1, animations: [
    { id: `${id}-tumble`, label: 'Tumbles In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: x + dx, y: y + dy, scale: 0.7, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${id}-out`, label: 'Covered By Upscale', startTime: 0.9, endTime: 1, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 0 } },
  ] });
}
// One "Upscale it." letter: wipes in L->R (staggered), then fades
// out as the "Share" scatter covers it (1.6-1.7).
function cs12UpscaleLetter(id, text, color, x, i) {
  const y = -1.1;
  const ov = makeTextOv({ id, name: `Upscale · ${text}`, text, fontSize: 150, fontWeight: 600, color, autoContrast: false, x, y, opacity: 0, startTime: 0.9, duration: 0.8, animations: [
    { id: `${id}-wipe`, label: 'Wipes In', startTime: 0.9 + i * 0.04, endTime: 1 + i * 0.04, easing: 'outCubic', from: { x, y, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${id}-out`, label: 'Covered By Share', startTime: 1.6, endTime: 1.7, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 0 } },
  ] });
  if (color !== '#FFFFFF') ov.blur = 2;
  return ov;
}
// One "Share it." letter: scatters in blue (1.7-2.0), then
// dissolves (flies apart + fades, 2.1-2.4).
function cs12ShareLetter(id, text, x, dx, dy) {
  const y = 0;
  const ov = makeTextOv({ id, name: `Share · ${text}`, text, fontSize: 160, fontWeight: 600, color: '#60A5FA', autoContrast: false, x, y, opacity: 0, startTime: 1.7, duration: 0.8, animations: [
    { id: `${id}-scatter`, label: 'Scatters In Blue', startTime: 1.7, endTime: 2, easing: 'outCubic', from: { x: x + dx, y: y + dy, scale: 0.7, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${id}-dissolve`, label: 'Dissolves', startTime: 2.1, endTime: 2.4, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x: x + dx * 1.5, y: y + dy * 1.5, scale: 0.8, opacity: 0 } },
  ] });
  ov.blur = 2;
  return ov;
}
// One paint stroke: appears at the text (2.1-2.2), then flings
// outward and fades (2.2-2.5).
function cs12Stroke(id, color, dx, dy, rot) {
  return { id, type: 'svg', name: `Paint Stroke · ${id.slice(-1)}`, svgXml: cs12StrokeSvg(id.slice(-1), color), boxW: 167, boxH: 33, color, accentColor: color, overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: rot, x: 0, y: 0, scale: 0.5, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 2.1, duration: 0.4, speed: 1, animations: [
    { id: `${id}-in`, label: 'Stroke Appears', startTime: 2.1, endTime: 2.2, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.5, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
    { id: `${id}-fling`, label: 'Stroke Flies Apart', startTime: 2.2, endTime: 2.5, easing: 'inCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: dx, y: dy, scale: 1, opacity: 0.15 } },
  ] };
}

// ---- Plan 2, video #5 Scene 11: "Scrap It · Trash Bin" (21.3-23.3s, 2.0s) ----
// "Scrap it." + a trash bin fade in; a crumpled paper ball hops
// up and drops into the bin; the bin fills with colourful
// crumpled paper. Measured geometry (scene11-spec.md): "Scrap
// it." centred (-0.1, +0.8), fontSize 139; bin 210x220 ref px
// centred (0, +25.8); paper ball ~132x109 ref px.
// The bin is an SVG trapezoid (a shape cannot be a trapezoid).

// A trash bin: trapezoid body (wider at the top) + rim.
const CS11_BIN_SVG = `<svg id="cs11-bin" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 210 220" width="210" height="220"><polygon points="10,20 200,20 175,210 35,210" fill="#3A3A3E" stroke="#3A3A3E"/><rect x="0" y="0" width="210" height="30" rx="8" fill="#4A4A4E" stroke="#4A4A4E"/></svg>`;
// A crumpled paper ball: a light circle with crumple lines.
const CS11_PAPER_SVG = `<svg id="cs11-paper" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 132 109" width="132" height="109"><circle cx="66" cy="54" r="50" fill="#E8E8E8" stroke="#E8E8E8"/><path d="M30,40 Q50,30 66,45 T100,40 M40,70 Q60,60 80,72 M55,25 Q66,40 60,60" fill="none" stroke="#B0B0B0" stroke-width="3"/></svg>`;
// A small coloured crumpled-paper blob for the bin fill.
function cs11FillSvg(id, color) {
  return `<svg id="cs11-fill-${id}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="30" r="26" fill="${color}" stroke="${color}"/><path d="M15,25 Q30,15 45,28 M20,42 Q32,32 44,40" fill="none" stroke="#00000033" stroke-width="3"/></svg>`;
}

// ---- Plan 2, video #5 Scene 10: "Select It · Write It Arc" (19.5-21.2s, 1.7s) ----
// "Select it." fades in grey, lights up lime L->R, then cuts to a
// cursor line; "Write it." types in warm white with an orange
// glow, bends into an arc, and flies off up-right, leaving a
// squiggle. Measured geometry (scene10-spec.md): "Select it."
// centred (-0.6, -0.1), fontSize 186, lime #C0FF2F; cursor
// circle 56px at (-17.3, -11.0); cursor line 2x162 at (-1.0,
// -2.9); "Write it." centred (-1.8, -2.9), warm white #FFF8E8.
// The arc is a parabola: each letter's y offset is
// -10 x (1 - ((x - centre)/halfWidth)^2), so the middle letters
// rise 10% and the ends stay.

// A thin white ring (the cursor circle).
const CS10_CIRCLE_SVG = `<svg id="cs10-circle" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" width="60" height="60"><circle cx="30" cy="30" r="26" fill="none" stroke="#FFFFFF" stroke-width="3"/></svg>`;
// A thin purple bar (the text cursor line). An SVG, not a shape:
// the shape floor would fatten a 2px bar to 36px (Scene 5 lesson).
const CS10_CURSOR_SVG = `<svg id="cs10-cursor" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 4 162" width="4" height="162"><rect x="1" y="0" width="2" height="162" fill="#A855F7" stroke="#A855F7"/></svg>`;
// A wavy teal squiggle left behind after the fly-off.
const CS10_SQUIGGLE_SVG = `<svg id="cs10-squiggle" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 60" width="400" height="60"><path d="M0,30 Q25,5 50,30 T100,30 T150,30 T200,30 T250,30 T300,30 T350,30 T400,30" fill="none" stroke="#2DD4BF" stroke-width="4"/></svg>`;
// One "Select it." letter in grey. It fades in at 0 (with the
// line) and fades out at the 0.6 cut. It shares its x with the
// lime copy, so the lime letter exactly covers it when it lights
// up — a single grey line would ghost against the per-letter lime
// copies (font kerning vs measured x).
function cs10SelectGrey(id, text, x) {
  return makeTextOv({ id, name: `Select Grey · ${text}`, text, fontSize: 186, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x, y: -0.1, opacity: 0, startTime: 0, duration: 0.7, animations: [
    { id: `${id}-in`, label: 'Fades In Grey', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x, y: -0.1, scale: 1, opacity: 0 }, to: { x, y: -0.1, scale: 1, opacity: 0.4 } },
    { id: `${id}-out`, label: 'Cut To Cursor', startTime: 0.6, endTime: 0.7, easing: 'linear', from: { x, y: -0.1, scale: 1, opacity: 0.4 }, to: { x, y: -0.1, scale: 1, opacity: 0 } },
  ] });
}
// One "Select it." letter lighting up lime. It fades in at tIn
// (L->R) and fades out at the 0.6 cut.
function cs10SelectLetter(id, text, x, tIn) {
  const ov = makeTextOv({ id, name: `Select · ${text}`, text, fontSize: 186, fontWeight: 600, color: '#C0FF2F', autoContrast: false, x, y: -0.1, opacity: 0, startTime: 0, duration: 0.7, animations: [
    { id: `${id}-lit`, label: 'Lights Up Lime', startTime: tIn, endTime: tIn + 0.1, easing: 'outCubic', from: { x, y: -0.1, scale: 1, opacity: 0 }, to: { x, y: -0.1, scale: 1, opacity: 1 } },
    { id: `${id}-out`, label: 'Cut To Cursor', startTime: 0.6, endTime: 0.7, easing: 'linear', from: { x, y: -0.1, scale: 1, opacity: 1 }, to: { x, y: -0.1, scale: 1, opacity: 0 } },
  ] });
  ov.blur = 2;
  return ov;
}
// One "Write it." letter: types in, bends into the arc (y offset
// arcDy), then flies off up-right (dx, dy) and fades out.
function cs10WriteLetter(id, text, x, arcDy, i) {
  const y = -2.9;
  const arcY = y + arcDy;
  const flyX = x + 20 + i * 3;
  const flyY = arcY - 20;
  const ov = makeTextOv({ id, name: `Write · ${text}`, text, fontSize: 186, fontWeight: 600, color: '#FFF8E8', autoContrast: false, x, y, opacity: 0, startTime: 0.7, duration: 1.1, animations: [
    { id: `${id}-type`, label: 'Types In', startTime: 0.7 + i * 0.05, endTime: 0.8 + i * 0.05, easing: 'outCubic', from: { x, y, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${id}-arc`, label: 'Bends Into Arc', startTime: 1.1, endTime: 1.5, easing: 'inOutCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x, y: arcY, scale: 1, opacity: 1 } },
    { id: `${id}-fly`, label: 'Flies Off Up-Right', startTime: 1.5, endTime: 1.7, easing: 'inCubic', from: { x, y: arcY, scale: 1, opacity: 1 }, to: { x: flyX, y: flyY, scale: 1, opacity: 0 } },
  ] });
  ov.blur = 2;
  return ov;
}

// ---- Plan 2, video #5 Scene 9: "Perform It · Launchpad" (17.8-19.4s, 1.6s) ----
// Hands press launchpad pads and "Perform it." types in letter by
// letter, each glowing in its own colour, settling to white; then a
// cut to "Loop it.", which scatters and re-forms twice before
// settling. Measured geometry (scene9-spec.md): "Perform it."
// centred (-0.6, 0), fontSize 181; pads 141x114 ref px, y +16.9;
// "Loop it." centred (+3.4, +1.3), fontSize 186.
// The hands are stylised flat SVGs (skin #6B4226), not the
// reference's real photos. A text colour cannot be keyframed
// (Scene 6 lesson), so each "Perform it." letter is its own
// coloured text overlay with a blur halo, crossfading to a white
// "Perfor" line as it settles.

// A stylised reaching hand: a broad palm with four spread fingers
// (the index longest, pressing the pad) and a thumb on the side.
// `flip` mirrors it.
function cs9HandSvg(flip) {
  const t = flip ? ' transform="translate(200 0) scale(-1 1)"' : '';
  return `<svg id="cs9-hand-${flip ? 'r' : 'l'}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200"><g${t}><g transform="translate(0 0)"><rect x="40" y="120" width="120" height="80" rx="25" fill="#6B4226" stroke="#6B4226"/><rect x="58" y="35" width="26" height="95" rx="13" fill="#6B4226" stroke="#6B4226"/><rect x="88" y="55" width="26" height="75" rx="13" fill="#6B4226" stroke="#6B4226"/><rect x="118" y="60" width="26" height="70" rx="13" fill="#6B4226" stroke="#6B4226"/><rect x="148" y="72" width="22" height="58" rx="11" fill="#6B4226" stroke="#6B4226"/><ellipse cx="38" cy="128" rx="16" ry="30" fill="#6B4226" stroke="#6B4226" transform="rotate(-30 38 128)"/></g></g></svg>`;
}
const CS9_HAND_L = cs9HandSvg(false);
const CS9_HAND_R = cs9HandSvg(true);
// One glowing "Perform it." letter: a coloured text overlay with
// a blur halo. It fades in at tIn and either settles (fades out
// as the white line covers it) or holds to the cut at 0.9.
function cs9Letter(id, text, color, x, tIn, tOut) {
  const ov = makeTextOv({ id, name: `Perform · ${text}`, text, fontSize: 181, fontWeight: 600, color, autoContrast: false, x, y: 0, opacity: 0, startTime: 0, duration: 1, animations: [
    { id: `${id}-in`, label: 'Types In · Glow', startTime: tIn, endTime: tIn + 0.1, easing: 'outCubic', from: { x, y: 0, scale: 1, opacity: 0 }, to: { x, y: 0, scale: 1, opacity: 1 } },
    { id: `${id}-out`, label: 'Settles / Cut', startTime: tOut, endTime: tOut + 0.1, easing: 'linear', from: { x, y: 0, scale: 1, opacity: 1 }, to: { x, y: 0, scale: 1, opacity: 0 } },
  ] });
  // Blur 2 is a soft glow edge that keeps the glyph readable.
  // Blur 4 blurred the whole letter into a blob (found in round 1).
  ov.blur = 2;
  return ov;
}
// One "Loop it." letter: it appears scattered at the 0.9 cut,
// re-forms (1.0-1.2), scatters again (1.2-1.3), re-forms and
// settles (1.3-1.6), holds to 1.7. (dx, dy) is its scatter offset.
function cs9LoopLetter(id, text, x, dx, dy) {
  const y = 1.3;
  return makeTextOv({ id, name: `Loop · ${text}`, text, fontSize: 186, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x, y, opacity: 1, startTime: 0.9, duration: 0.8, animations: [
    { id: `${id}-reform1`, label: 'Re-forms', startTime: 1, endTime: 1.2, easing: 'outCubic', from: { x: x + dx, y: y + dy, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${id}-scatter2`, label: 'Scatters Again', startTime: 1.2, endTime: 1.3, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x: x + dx, y: y + dy, scale: 1, opacity: 1 } },
    { id: `${id}-reform2`, label: 'Re-forms · Settles', startTime: 1.3, endTime: 1.6, easing: 'outCubic', from: { x: x + dx, y: y + dy, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `${id}-hold`, label: 'Hold', startTime: 1.6, endTime: 1.7, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 1 } },
  ] });
}
// A launchpad pad: grey rounded rect that scale-dips when pressed.
function cs9Pad(id, x, tPress) {
  return { id, type: 'shape', name: `Launchpad Pad ${id.slice(-1)}`, shapeId: 'sharp-rect', boxW: 196, boxH: 158, fillColor: '#4A4A4A', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 11, rotation: 0, animStyle: 'none', animation: 'none', x, y: 16.9, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1, speed: 1, animations: [
    { id: `${id}-in`, label: 'Pad Fades In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x, y: 16.9, scale: 1, opacity: 0 }, to: { x, y: 16.9, scale: 1, opacity: 1 } },
    { id: `${id}-press`, label: 'Pad Pressed', startTime: tPress, endTime: tPress + 0.05, easing: 'inCubic', from: { x, y: 16.9, scale: 1, opacity: 1 }, to: { x, y: 16.9, scale: 0.94, opacity: 1 } },
    { id: `${id}-release`, label: 'Pad Released', startTime: tPress + 0.05, endTime: tPress + 0.1, easing: 'outCubic', from: { x, y: 16.9, scale: 0.94, opacity: 1 }, to: { x, y: 16.9, scale: 1, opacity: 1 } },
    { id: `${id}-out`, label: 'Cut To Loop', startTime: 0.9, endTime: 1, easing: 'linear', from: { x, y: 16.9, scale: 1, opacity: 1 }, to: { x, y: 16.9, scale: 1, opacity: 0 } },
  ] };
}

// ---- Plan 2, video #5 Scene 8: "Prompt It · Pixel Dissolve" (16.1-17.7s, 1.6s) ----
// The tablet from Scene 7 falls away and "Prompt it." fades in white,
// then dissolves through three materials — daisies, water, stone —
// each a stylised, editable SVG build (the reference's real flowers /
// water / stone are photos, which would be baked and uneditable).
// The "pixel dissolve" is a particle flare + crossfade (the engine
// cannot dissolve per pixel). Measured geometry (scene8-spec.md):
// "Prompt it." centred (0,0), cap height ~96px -> fontSize 186.
// The daisy/water/stone states share the same centre, so the
// material crossfades happen in place.
// Raster-path note (Scene 7 lesson): the daisy/bubble/crack SVGs
// carry a <g transform> so they render exactly (the math path
// would fatten their thin strokes), and each root <svg> carries a
// unique id so the raster cache keys cannot collide. All of them
// are pre-warmed (startTime 0 + literal opacity 0).

// One daisy: 8 white petals around a yellow centre. Petals are
// ellipses rotated around the centre; the whole flower is one
// <g transform> so the raster path renders it exactly.
function cs8Daisy(cx, cy, r, rot) {
  let s = `<g transform="translate(${cx} ${cy}) rotate(${rot})">`;
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * 360;
    s += `<ellipse cx="0" cy="${(-r * 0.55).toFixed(1)}" rx="${(r * 0.32).toFixed(1)}" ry="${(r * 0.55).toFixed(1)}" fill="#FFFFFF" stroke="#E5E5E5" transform="rotate(${a})"/>`;
  }
  s += `<circle cx="0" cy="0" r="${(r * 0.34).toFixed(1)}" fill="#F5C518" stroke="#E5A800"/>`;
  return s + '</g>';
}
// ~35 daisies placed along the measured "Prompt it." letter
// skeletons (scene8-spec.md). Positions are absolute ref px; the
// viewBox is the daisy bbox (323,283)-(959,455), so subtract the
// origin. Each entry is [x, y, radius, rotation] — plain numbers,
// fully editable.
const CS8_DAISY_SPOTS = [
  [380, 320, 30, 0], [415, 315, 28, 20], [425, 350, 26, 40], [380, 380, 28, 10], [370, 395, 24, 30],
  [450, 340, 24, 0], [470, 350, 22, 25], [455, 380, 24, 15], [470, 395, 20, 35],
  [495, 345, 26, 0], [530, 340, 26, 20], [515, 385, 26, 10], [490, 380, 24, 30], [540, 375, 22, 45],
  [575, 340, 26, 0], [610, 335, 28, 15], [645, 340, 26, 30], [580, 380, 24, 10], [615, 385, 24, 25], [650, 380, 22, 40],
  [690, 345, 26, 0], [725, 340, 26, 20], [700, 385, 26, 10], [730, 380, 22, 30], [700, 410, 22, 15],
  [763, 325, 26, 0], [755, 360, 24, 20], [770, 390, 22, 10],
  [830, 310, 20, 0], [830, 350, 22, 15], [830, 385, 20, 30],
  [865, 325, 26, 0], [858, 360, 24, 20], [872, 390, 22, 10],
  [907, 390, 18, 0],
];
const CS8_DAISY_SVG = (() => {
  let s = '<svg id="cs8-daisy" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 636 172" width="636" height="172"><g transform="translate(0 0)">';
  for (const [x, y, r, rot] of CS8_DAISY_SPOTS) s += cs8Daisy(x - 323, y - 283, r, rot);
  return s + '</g></svg>';
})();
// Water bubbles: deterministic seeded circles (cs5Prng seed 31) —
// a cluster around the letters plus a few scattered wide, like the
// reference's droplets (0172: x 77-1046, y 164-470).
const CS8_BUBBLE_SVG = (() => {
  const rnd = cs5Prng(31);
  let s = '<svg id="cs8-bubbles" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><g transform="translate(0 0)">';
  for (let i = 0; i < 22; i++) {
    const x = 300 + rnd() * 660, y = 280 + rnd() * 170, r = 3 + rnd() * 7;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#7AB8E8" fill-opacity="0.7" stroke="#FFFFFF" stroke-opacity="0.6"/>`;
  }
  for (let i = 0; i < 10; i++) {
    const x = 77 + rnd() * 969, y = 164 + rnd() * 306, r = 2 + rnd() * 6;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#7AB8E8" fill-opacity="0.6" stroke="#FFFFFF" stroke-opacity="0.5"/>`;
  }
  return s + '</g></svg>';
})();
// Stone cracks: thin dark jagged polylines across the letters
// (viewBox 636x172, same as the daisy). Each polyline is a plain
// point list — editable.
const CS8_CRACKS = [
  '45,20 60,35 55,55 70,70', '120,15 135,30 125,50', '180,40 195,55 190,75 205,90',
  '250,25 265,45 255,65', '300,60 315,75 310,95', '350,30 365,50 355,70',
  '420,45 435,60 430,80', '470,20 485,40 475,60', '520,55 535,70 530,90',
  '560,30 575,45 565,65', '600,70 615,85 610,105', '40,120 55,135 50,155',
];
const CS8_CRACK_SVG = (() => {
  let s = '<svg id="cs8-cracks" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 636 172" width="636" height="172"><g transform="translate(0 0)">';
  for (const pts of CS8_CRACKS) s += `<polyline points="${pts}" fill="none" stroke="#3A2A1E" stroke-width="2"/>`;
  return s + '</g></svg>';
})();
// Stone dust: a soft brown haze behind the letters (radial
// gradient, raster path). Full stage.
const CS8_DUST_SVG = '<svg id="cs8-dust" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><defs><radialGradient id="cs8dust" cx="0.5" cy="0.5" r="0.55"><stop offset="0" stop-color="#6A4A32" stop-opacity="0.55"/><stop offset="1" stop-color="#6A4A32" stop-opacity="0"/></radialGradient></defs><rect width="1280" height="720" fill="url(#cs8dust)"/></svg>';
// A dissolve burst: small dots in one colour, scattered across
// the text bbox (viewBox 636x172). One clip scales it up + fades
// it out — the particle flare of the "pixel dissolve".
function cs8BurstSvg(id, color, seed) {
  const rnd = cs5Prng(seed);
  let s = `<svg id="${id}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 636 172" width="636" height="172"><g transform="translate(0 0)">`;
  for (let i = 0; i < 20; i++) {
    const x = rnd() * 636, y = rnd() * 172, r = 2 + rnd() * 5;
    s += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${color}" fill-opacity="0.9" stroke="${color}"/>`;
  }
  return s + '</g></svg>';
}
const CS8_BURST_WHITE = cs8BurstSvg('cs8-burst-white', '#FFFFFF', 41);
const CS8_BURST_DAISY = cs8BurstSvg('cs8-burst-daisy', '#F5C518', 43);
const CS8_BURST_WATER = cs8BurstSvg('cs8-burst-water', '#7AB8E8', 47);
// The tablet outro: every tablet-group overlay falls away together
// (0-0.25s, accelerating, shrinking + fading). The tablet starts at
// its Scene 7 end state (lifted, y -0.6).
function cs8Fall(idPrefix, x, y) {
  return [
    { id: `${idPrefix}-fall`, label: 'Tablet Falls Away', startTime: 0, endTime: 0.25, easing: 'inCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x, y: y + 35, scale: 0.8, opacity: 0 } },
  ];
}
// A material crossfade: one clip, opacity from -> to.
function cs8Fade(id, label, t0, t1, x, y, fromOp, toOp) {
  return { id, label, startTime: t0, endTime: t1, easing: 'linear', from: { x, y, scale: 1, opacity: fromOp }, to: { x, y, scale: 1, opacity: toOp } };
}

// ---- Plan 2, video #5 Scene 7: "Take Your Design Anywhere" (11.8-16.0s, 4.2s) ----
// The laptop from Scene 6 stays; its screen becomes a design app and
// "Take your design anywhere." is typed inside it with a weight pulse
// (bold-huge -> thin-huge -> small-bold + selection box), the screen
// colour-shifts (dark -> red -> magenta -> green), the laptop morphs
// into a tablet, the text reflows into a 4-line cascade, a stylus
// drops on top, and a hand grabs + lifts the tablet.
// Measured geometry (scene7-spec.md): laptop lid 615x390, tablet
// 600x460, cascade fontSize ~117 ref px (catalog 163).
// A font weight cannot be keyframed (like a colour, Scene 6 lesson),
// so the weight pulse is a crossfade between three "Take" copies.
// The tablet tilt is faked as a lift — the engine cannot key rotation
// (compositor reads only the literal ov.rotation).

// One screen state: a base gradient + an optional soft radial blob.
// The <linearGradient>/<radialGradient> force the raster path, so the
// blob renders exactly. All screens are pre-warmed (startTime 0,
// literal opacity 0 except the dark screen) so their raster images are
// cached before their fade-in clips (Scene 6 raster pre-warm lesson).
// The `id` on the root <svg> is REQUIRED, not cosmetic: the raster
// cache key is `inkColor::length::first-120-chars` (svgMathAnimator.js
// getTransparentSvgRaster), and these five screens share the same
// structure and length — without a unique id early in the string the
// purple and green screens (and dark and red-laptop) collide and the
// later one renders the earlier one's image. Proven 2026-12-03: the
// green screen rendered the purple image at t>=3.4.
function cs7ScreenSvg(id, w, h, c1, c2, blob) {
  const gid = `cs7g${w}x${h}${c1.slice(1)}`;
  const blobSvg = blob
    ? `<defs><radialGradient id="${gid}b" cx="0.55" cy="0.4" r="0.55"><stop offset="0" stop-color="${blob}" stop-opacity="0.85"/><stop offset="1" stop-color="${blob}" stop-opacity="0"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#${gid}b)"/>`
    : '';
  return `<svg id="${id}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#${gid})"/>${blobSvg}</svg>`;
}
const CS7_SCREEN_DARK = cs7ScreenSvg('cs7-screen-dark', 595, 340, '#0A0A0A', '#141414', null);
const CS7_SCREEN_RED_LAPTOP = cs7ScreenSvg('cs7-screen-red-laptop', 595, 340, '#2A0A12', '#1E0810', null);
const CS7_SCREEN_RED_TABLET = cs7ScreenSvg('cs7-screen-red-tablet', 563, 432, '#2A0A12', '#1E0810', null);
const CS7_SCREEN_PURPLE = cs7ScreenSvg('cs7-screen-purple', 563, 432, '#7A1E6E', '#5A1452', '#D86AB8');
const CS7_SCREEN_GREEN = cs7ScreenSvg('cs7-screen-green', 563, 432, '#5A7A1E', '#3E5A12', '#D8E86A');
// A selection box: white outline + 4 square corner handles, sized to
// its word. strokeWidth is 200/w so the math path lands a 2px stroke
// (stroke = ov.strokeWidth x viewBoxWidth/100).
function cs7SelBoxSvg(w, h) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><rect x="1" y="1" width="${w - 2}" height="${h - 2}" fill="none" stroke="#FFFFFF"/><rect x="-4" y="-4" width="8" height="8" fill="#FFFFFF" stroke="#FFFFFF"/><rect x="${w - 4}" y="-4" width="8" height="8" fill="#FFFFFF" stroke="#FFFFFF"/><rect x="-4" y="${h - 4}" width="8" height="8" fill="#FFFFFF" stroke="#FFFFFF"/><rect x="${w - 4}" y="${h - 4}" width="8" height="8" fill="#FFFFFF" stroke="#FFFFFF"/></svg>`;
}
function cs7SelBox(key, w, h, x, y, tIn, tOut) {
  const bw = Math.round(w * 1.389), bh = Math.round(h * 1.389);
  return { id: `svg-cs7-sel-${key}`, type: 'svg', name: `Selection Box · ${key}`, svgXml: cs7SelBoxSvg(w, h), boxW: bw, boxH: bh, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, strokeWidth: 200 / w, animStyle: 'none', animation: 'none', rotation: 0, x, y, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: tIn, duration: tOut + 0.1 - tIn, speed: 1, animations: [
    { id: `cs7-sel-${key}-in`, label: 'Select', startTime: tIn, endTime: tIn + 0.1, easing: 'linear', from: { x, y, scale: 1, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
    { id: `cs7-sel-${key}-out`, label: 'Deselect', startTime: tOut, endTime: tOut + 0.1, easing: 'linear', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 1, opacity: 0 } },
  ] };
}
// The design-app toolbar: a thin dark pill at the screen's right edge
// with tiny tool icons (dots, squares, a star). Fades out at 2.5-3.0s.
const CS7_TOOLBAR_SVG = (() => {
  let icons = '';
  const kinds = ['c', 's', 'c', 't', 's', 'c', 's', 'c', 't', 's', 'c', 's'];
  kinds.forEach((k, i) => {
    const cy = 18 + i * 26;
    if (k === 'c') icons += `<circle cx="12" cy="${cy}" r="4" fill="#FFFFFF" stroke="#FFFFFF"/>`;
    else if (k === 's') icons += `<rect x="8" y="${cy - 4}" width="8" height="8" fill="#FFFFFF" stroke="#FFFFFF"/>`;
    else icons += `<path d="M12 ${cy - 5} L14 ${cy + 1} L20 ${cy + 1} L15 ${cy + 4} L17 ${cy + 9} L12 ${cy + 6} L7 ${cy + 9} L9 ${cy + 4} L4 ${cy + 1} L10 ${cy + 1} Z" fill="#FFFFFF" stroke="#FFFFFF"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 25 340" width="25" height="340"><defs><linearGradient id="cs7t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1A1A1A"/><stop offset="1" stop-color="#111111"/></linearGradient></defs><rect x="0" y="0" width="25" height="340" rx="12" fill="url(#cs7t)"/>${icons}</svg>`;
})();
// A thin teal guide line (the design app's baseline). An SVG with a
// <linearGradient> (raster path) — the math path would fatten a 2px
// line (stroke = ov.strokeWidth x viewBoxWidth/100) and a shape would
// hit the 36x28 floor.
const CS7_GUIDE_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595 2" width="595" height="2"><defs><linearGradient id="cs7gl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2DD4BF"/><stop offset="1" stop-color="#2DD4BF"/></linearGradient></defs><rect x="0" y="0" width="595" height="2" fill="url(#cs7gl)"/></svg>';
// The typing cursor: a tall thin white bar (2x360 ref px). An SVG, not
// a shape — the shape floor would fatten it to 36px wide.
const CS7_CURSOR_SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 360" width="2" height="360"><rect x="0" y="0" width="2" height="360" fill="#FFFFFF" stroke="#FFFFFF"/></svg>';
// A stylised hand gripping the tablet's right edge (skin #C89A7A):
// palm + 4 fingers wrapping the edge + thumb on the front + wrist.
// A flat stand-in for the reference's real photo (see residuals).
const CS7_HAND_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 390" width="200" height="390"><defs><linearGradient id="cs7h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C89A7A"/><stop offset="1" stop-color="#B8896A"/></linearGradient></defs><rect x="118" y="180" width="82" height="150" rx="30" fill="url(#cs7h)"/><rect x="70" y="170" width="20" height="120" rx="10" fill="#C89A7A" stroke="#C89A7A"/><rect x="92" y="160" width="20" height="135" rx="10" fill="#B8896A" stroke="#B8896A"/><rect x="114" y="165" width="20" height="130" rx="10" fill="#C89A7A" stroke="#C89A7A"/><rect x="136" y="180" width="20" height="110" rx="10" fill="#B8896A" stroke="#B8896A"/><ellipse cx="92" cy="200" rx="16" ry="42" fill="#C89A7A" stroke="#C89A7A" transform="rotate(-18 92 200)"/><rect x="138" y="310" width="62" height="80" rx="18" fill="url(#cs7h)"/></svg>`;
// The tablet-group lift (3.5-4.2s) + hold (4.2-4.3s): every tablet-group
// overlay gets the same y shift (-2.0) and scale (1 -> 1.02) so the
// whole tablet moves together as the hand grabs it. The tilt itself
// cannot be keyed (no rotation keys in the engine) — see the spec.
function cs7Lift(idPrefix, x, y) {
  return [
    { id: `${idPrefix}-lift`, label: 'Hand Lift', startTime: 3.5, endTime: 4.2, easing: 'outCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x, y: y - 2, scale: 1.02, opacity: 1 } },
    { id: `${idPrefix}-hold`, label: 'Hold', startTime: 4.2, endTime: 4.3, easing: 'linear', from: { x, y: y - 2, scale: 1.02, opacity: 1 }, to: { x, y: y - 2, scale: 1.02, opacity: 1 } },
  ];
}
// A laptop-group fade/scale-out (1.5-1.7s) as the tablet morphs in.
function cs7LaptopOut(idPrefix, x, y) {
  return [
    { id: `${idPrefix}-out`, label: 'Morph To Tablet', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x, y, scale: 1, opacity: 1 }, to: { x, y, scale: 0.9, opacity: 0 } },
  ];
}
// A tablet-group scale-in (1.5-1.7s) as the laptop morphs out.
function cs7TabletIn(idPrefix, x, y) {
  return [
    { id: `${idPrefix}-in`, label: 'Morph From Laptop', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x, y, scale: 0.9, opacity: 0 }, to: { x, y, scale: 1, opacity: 1 } },
  ];
}

// ---- Plan 2, video #6 "Nothing Ear" (25.1s product film) ----
// The product is a dark metal earbuds case + two buds, built as
// procedural SVG art (the earbuds/case are not in DemoPage's 3D
// device library). All lines are filled polygons: the SVG math path
// computes stroke width from ov.strokeWidth × (viewBox/100), so every
// SVG overlay carries strokeWidth 0.1 and every element an explicit
// stroke matching its fill. Each SVG root carries a unique id (raster
// cache collision lesson, Scene 7). Dynamic parts (LEDs, TALK pill,
// red dot) are SEPARATE overlays, never baked into the body SVG.

// Scene 1 "Case Corner · LED Pulse" (0.0-1.2s): the case corner fills
// the frame — front corner vertex (590,420) ref px, bottom corner
// (590,640); lid seam across at y ~210-215; top face gradient,
// right face lit, left face near-black. Spec:
// .reanimate/nothing-ear/scene1-spec.md.
function ne1CaseSvg() {
  return `<svg id="ne1-case" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><defs><linearGradient id="ne1top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6E747B"/><stop offset="0.55" stop-color="#484D53"/><stop offset="1" stop-color="#26292D"/></linearGradient><linearGradient id="ne1right" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A5F66"/><stop offset="1" stop-color="#1D2023"/></linearGradient><linearGradient id="ne1left" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101112"/><stop offset="1" stop-color="#050506"/></linearGradient></defs><polygon points="0,0 1280,0 1280,215 590,420 0,210" fill="url(#ne1top)" stroke="#484D53" stroke-width="1"/><polygon points="590,420 1280,215 1280,470 590,640" fill="url(#ne1right)" stroke="#1D2023" stroke-width="1"/><polygon points="0,210 590,420 590,640 0,470" fill="url(#ne1left)" stroke="#050506" stroke-width="1"/><polygon points="0,210 590,420 1280,215 1280,222 590,427 0,217" fill="#0A0B0C" stroke="#0A0B0C" stroke-width="1"/><polygon points="0,206 590,416 1280,211 1280,214 590,419 0,209" fill="#8A9096" fill-opacity="0.5" stroke="#8A9096" stroke-width="1"/><polygon points="588,420 592,420 592,640 588,640" fill="#7A8087" fill-opacity="0.55" stroke="#7A8087" stroke-width="1"/><polygon points="0,470 590,640 1280,470 1280,476 590,646 0,476" fill="#3A3E44" fill-opacity="0.8" stroke="#3A3E44" stroke-width="1"/></svg>`;
}

// Scene 2 "Case Edge · LED Strip" (1.3-2.5s): two vertical
// brushed-metal panels, full height, with a dark seam between
// them, a silver edge strip on the left, and a 3-dot LED strip
// that fades out (measured: strip-box mean 169 -> 97 over the
// scene). The panels do not move (seam/edges constant). Spec:
// .reanimate/nothing-ear/scene2-spec.md.
function ne2BgSvg() {
  return `<svg id="ne2-bg" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><defs><linearGradient id="ne2bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000000"/><stop offset="0.5" stop-color="#0A0A0C"/><stop offset="0.75" stop-color="#3A3E44"/><stop offset="1" stop-color="#767A81"/></linearGradient></defs><rect x="0" y="0" width="1280" height="720" fill="url(#ne2bg)" stroke="#000000" stroke-width="1"/></svg>`;
}
function ne2PanelsSvg() {
  return `<svg id="ne2-panels" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1280 720" width="1280" height="720"><defs><linearGradient id="ne2pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8A8F96"/><stop offset="0.15" stop-color="#6A6E73"/><stop offset="0.5" stop-color="#4A4E54"/><stop offset="1" stop-color="#2A2E33"/></linearGradient><linearGradient id="ne2pr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#92979E"/><stop offset="0.15" stop-color="#71767D"/><stop offset="0.5" stop-color="#565B62"/><stop offset="1" stop-color="#30343A"/></linearGradient><linearGradient id="ne2edge" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#B8BDC4"/><stop offset="1" stop-color="#6A6E73"/></linearGradient></defs><rect x="280" y="0" width="33" height="720" fill="url(#ne2edge)" stroke="#6A6E73" stroke-width="1"/><rect x="313" y="0" width="317" height="720" fill="url(#ne2pl)" stroke="#4A4E54" stroke-width="1"/><rect x="640" y="0" width="286" height="720" fill="url(#ne2pr)" stroke="#565B62" stroke-width="1"/><rect x="313" y="40" width="317" height="55" fill="#A8ADB4" fill-opacity="0.35" stroke="#A8ADB4" stroke-width="1"/><rect x="640" y="40" width="286" height="55" fill="#A8ADB4" fill-opacity="0.35" stroke="#A8ADB4" stroke-width="1"/><rect x="630" y="0" width="10" height="720" fill="#0A0B0C" stroke="#0A0B0C" stroke-width="1"/><rect x="905" y="0" width="10" height="720" fill="#1A1C1F" stroke="#1A1C1F" stroke-width="1"/></svg>`;
}

export const CLIP_TEMPLATES = [
  // FirstBank 3D Presentation — All 16 Standalone Frame & Animation Templates
  ...FIRSTBANK_CLIP_TEMPLATES,
  // v5.0 Flat-First Zero-Shadow Minimalist Templates (Prioritized First!)
  {
    ...makeClipTemplate({
      id: 'tpl-v5-pure-white-flat',
      name: 'Minimal Flat · Pure White Phone',
      deviceId: 'iphone-18-pro',
      deviceType: 'Phone',
      brand: 'Apple',
      caseColor: '#1d1d1f',
      screenPreset: 'fintech',
      presetId: 'anim-slow-studio-drift',
      aspectRatio: 'youtube-16-9',
      bgType: 'color',
      bgColor: '#FFFFFF',
      fade: false,
      shadowPreset: 'none',
      popular: true,
    }),
    designStyle: 'minimal-flat',
    badge: 'Flat · Zero Shadow',
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-18-pro', caseColor: '#1d1d1f', screenPreset: 'fintech', shadowPreset: 'none', shadowWeight: 0, reflectionIntensity: 0 })],
  },
  {
    ...makeClipTemplate({
      id: 'tpl-v5-pure-black-flat',
      name: 'Minimal Flat · Pure Obsidian Browser',
      deviceId: 'safari-browser',
      deviceType: 'Universal',
      brand: 'Apple',
      caseColor: '#18181b',
      screenPreset: 'saas-dash',
      presetId: 'anim-tilted-zoom-out',
      aspectRatio: 'youtube-16-9',
      bgType: 'color',
      bgColor: '#0A0A0B',
      fade: false,
      shadowPreset: 'none',
      popular: true,
    }),
    designStyle: 'minimal-flat',
    badge: 'Flat Dark · Zero Shadow',
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'safari-browser', caseColor: '#18181b', screenPreset: 'saas-dash', shadowPreset: 'none', shadowWeight: 0, reflectionIntensity: 0 })],
  },
  {
    ...makeClipTemplate({
      id: 'tpl-v5-swiss-grid-laptop',
      name: 'Swiss Grid · Editorial Laptop',
      deviceId: 'macbook-pro-14',
      deviceType: 'Laptop',
      brand: 'Apple',
      caseColor: '#1e1f22',
      screenPreset: 'saas-dash',
      presetId: 'anim-laptop-unfold',
      aspectRatio: 'youtube-16-9',
      bgType: 'surface',
      bgColor: '#F7F6F2',
      fade: false,
      shadowPreset: 'none',
      popular: true,
    }),
    designStyle: 'swiss-editorial',
    badge: 'Swiss Grid',
    background: { type: 'surface', surfaceId: 'swiss-grid', color: '#F7F6F2', fade: false },
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'macbook-pro-14', caseColor: '#1e1f22', screenPreset: 'saas-dash', shadowPreset: 'none', shadowWeight: 0, reflectionIntensity: 0, position: { x: 0, y: -0.25, z: 0 } })],
  },
  {
    ...makeClipTemplate({
      id: 'tpl-v5-brutalist-signal',
      name: 'Brutalist Signal · Acid Yellow',
      deviceId: 'iphone-18-pro',
      deviceType: 'Phone',
      brand: 'Apple',
      caseColor: '#09090b',
      screenPreset: 'launch-card',
      presetId: 'anim-whip-pan',
      aspectRatio: 'ig-reel',
      bgType: 'surface',
      bgColor: '#FAFF00',
      fade: false,
      shadowPreset: 'none',
      popular: true,
    }),
    designStyle: 'brutalist',
    badge: 'Brutalist',
    background: { type: 'surface', surfaceId: 'brutalist-paper', color: '#FAFF00', fade: false },
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-18-pro', caseColor: '#09090b', screenPreset: 'launch-card', shadowPreset: 'none', shadowWeight: 0, reflectionIntensity: 0 })],
  },
  {
    ...makeClipTemplate({
      id: 'tpl-v5-tech-blueprint',
      name: 'Tech Graphics · HUD Blueprint',
      deviceId: 'safari-browser',
      deviceType: 'Universal',
      brand: 'Apple',
      caseColor: '#18181b',
      screenPreset: 'ai-studio',
      presetId: 'anim-push-in',
      aspectRatio: 'youtube-16-9',
      bgType: 'surface',
      bgColor: '#090B10',
      fade: false,
      shadowPreset: 'none',
      popular: true,
    }),
    designStyle: 'tech-graphics',
    badge: 'Tech HUD',
    background: { type: 'surface', surfaceId: 'tech-blueprint', color: '#090B10', fade: false },
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'safari-browser', caseColor: '#18181b', screenPreset: 'ai-studio', shadowPreset: 'none', shadowWeight: 0, reflectionIntensity: 0 })],
  },
  {
    ...makeClipTemplate({
      id: 'tpl-v5-whiteboard-explainer',
      name: 'Whiteboard Studio · Hand-Drawn Explainer',
      deviceId: 'iphone-air',
      deviceType: 'Phone',
      brand: 'Apple',
      caseColor: '#18181b',
      screenPreset: 'commerce',
      presetId: 'anim-still-hero',
      aspectRatio: 'youtube-16-9',
      bgType: 'surface',
      bgColor: '#FFFFFF',
      fade: false,
      shadowPreset: 'none',
      popular: true,
    }),
    designStyle: 'whiteboard',
    badge: 'Whiteboard',
    background: { type: 'surface', surfaceId: 'whiteboard-clean', color: '#FFFFFF', fade: false },
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-air', caseColor: '#18181b', screenPreset: 'commerce', shadowPreset: 'none', shadowWeight: 0, reflectionIntensity: 0 })],
  },
  // Phones (Apple, Samsung, Android, Generic)
  makeClipTemplate({ id: 'tpl-phone-tilted-zoom', name: 'Phone Tilted Zoom Out', deviceId: 'iphone-15-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#1d1d1f', screenPreset: 'placeholder', presetId: 'anim-tilted-zoom-out', popular: true }),
  makeClipTemplate({ id: 'tpl-phone-spin-up', name: 'Phone Spin Up', deviceId: 'iphone-18-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#2a292e', screenPreset: 'fintech', presetId: 'anim-spin-up', bgColor: '#F7F8FA', fade: true, shadowPreset: 'standing', popular: true }),
  makeClipTemplate({ id: 'tpl-simple-phone', name: 'Simple Phone Drift', deviceId: 'iphone-16-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#534b42', screenPreset: 'ai-studio', presetId: 'anim-slow-studio-drift', popular: true }),
  makeClipTemplate({ id: 'tpl-notchless-zoom', name: 'Notchless Zoom & Freeze', deviceId: 'iphone-bezelless', deviceType: 'Phone', brand: 'Apple', caseColor: '#18181b', screenPreset: 'ai-studio', presetId: 'anim-vertigo-pull', aspectRatio: 'ig-reel', bgType: 'image', wallpaperId: 'violet-petals', envId: 'night', popular: true }),
  makeClipTemplate({ id: 'tpl-phone-360-spin', name: 'iPhone 18 Pro 360° Spin', deviceId: 'iphone-18-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#3b3630', screenPreset: 'fintech', presetId: 'anim-360-turntable', bgType: 'image', wallpaperId: 'obsidian-mesh', envId: 'studio', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-phone-rear-flip', name: 'Back-to-Front Camera Flip', deviceId: 'iphone-18-pro-max', deviceType: 'Phone', brand: 'Apple', caseColor: '#534b42', screenPreset: 'commerce', presetId: 'anim-back-to-front-flip', bgColor: '#F4F1EA', fade: true, shadowPreset: 'long-smooth' }),
  makeClipTemplate({ id: 'tpl-phone-flyby', name: 'Dramatic Low-Angle Flyby', deviceId: 'iphone-17-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#1e1f22', screenPreset: 'ai-studio', presetId: 'anim-dramatic-flyby', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'cobalt-petals', envId: 'city' }),
  makeClipTemplate({ id: 'tpl-phone-bottom-rise', name: 'Phone Rise From Bottom', deviceId: 'iphone-air', deviceType: 'Phone', brand: 'Apple', caseColor: '#d4d4d8', screenPreset: 'fintech', presetId: 'anim-bottom-rise', bgColor: '#FFFFFF', shadowPreset: 'flat' }),
  makeClipTemplate({ id: 'tpl-phone-flat-lay', name: 'Editorial Flat Lay Glide', deviceId: 'iphone-17', deviceType: 'Phone', brand: 'Apple', caseColor: '#3b526b', screenPreset: 'commerce', presetId: 'anim-flat-lay-glide', bgType: 'image', wallpaperId: 'arctic-mist', shadowPreset: 'diagonal-fade' }),
  makeClipTemplate({ id: 'tpl-phone-whip-pan', name: 'Fast Whip Pan Hook', deviceId: 'iphone-18-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#18181b', screenPreset: 'fintech', presetId: 'anim-whip-pan', aspectRatio: 'tiktok', bgType: 'image', wallpaperId: 'emerald-aurora', envId: 'studio' }),
  makeClipTemplate({ id: 'tpl-phone-corner-peek', name: 'Macro Corner Peek Pull', deviceId: 'iphone-16-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#534b42', screenPreset: 'ai-studio', presetId: 'anim-corner-peek', bgColor: '#0E0E11', fade: true, envId: 'night' }),
  makeClipTemplate({ id: 'tpl-phone-levitate', name: 'Zero-Gravity Float Loop', deviceId: 'glass-phone', deviceType: 'Phone', brand: 'Generic', caseColor: '#e4e4e7', screenPreset: 'ai-studio', presetId: 'anim-floating-levitate', bgType: 'image', wallpaperId: 'monterey-dusk', envId: 'dawn', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-phone-spring-pop', name: 'Spring Bounce Pop-In', deviceId: 'iphone-17-pro-max', deviceType: 'Phone', brand: 'Apple', caseColor: '#403932', screenPreset: 'commerce', presetId: 'anim-bounce-pop', aspectRatio: 'ig-post', bgType: 'image', wallpaperId: 'ventura-bloom', envId: 'sunset' }),
  makeClipTemplate({ id: 'tpl-phone-landscape-game', name: 'Landscape Cinema Tilt', deviceId: 'iphone-18-pro-max', deviceType: 'Phone', brand: 'Apple', caseColor: '#18181b', screenPreset: 'saas-dash', presetId: 'anim-isometric-showcase', aspectRatio: 'youtube-16-9', landscape: true, bgType: 'image', wallpaperId: 'cyber-grid', envId: 'night' }),
  makeClipTemplate({ id: 'tpl-phone-alpha-spin', name: 'Transparent Alpha Spin', deviceId: 'iphone-18-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#27272a', screenPreset: 'fintech', presetId: 'anim-double-spin', bgType: 'transparent', shadowPreset: 'long-smooth' }),
  makeClipTemplate({ id: 'tpl-phone-still-clean', name: 'Minimal Still App Store', deviceId: 'iphone-18-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#e5e5e7', screenPreset: 'commerce', presetId: 'anim-still-hero', aspectRatio: 'portrait-4-5', bgColor: '#F6F4EF', fade: true }),
  makeClipTemplate({
    id: 'tpl-dual-phones-split',
    name: 'Dual iPhone V-Showcase',
    deviceId: 'iphone-18-pro',
    deviceType: 'Phone',
    brand: 'Apple',
    caseColor: '#1d1d1f',
    presetId: 'anim-slow-studio-drift',
    aspectRatio: 'youtube-16-9',
    bgType: 'image',
    wallpaperId: 'nordic-wave-light',
    popular: true,
    extraDevices: [
      makeDevice({ uid: 'dev-l', deviceId: 'iphone-18-pro', caseColor: '#1d1d1f', screenPreset: 'fintech', position: { x: -1.55, y: 0.1, z: 0.2 }, rotation: { x: 0, y: 18, z: 4 }, shadowPreset: 'long-smooth' }),
      makeDevice({ uid: 'dev-r', deviceId: 'iphone-air', caseColor: '#e4e4e7', screenPreset: 'ai-studio', position: { x: 1.55, y: -0.1, z: -0.2 }, rotation: { x: 0, y: -18, z: -4 }, shadowPreset: 'long-smooth' }),
    ],
  }),
  makeClipTemplate({ id: 'tpl-galaxy-clay', name: 'Galaxy S26 Clay Minimal', deviceId: 'galaxy-s26', deviceType: 'Phone', brand: 'Samsung', caseColor: '#d6d3cb', screenPreset: 'commerce', presetId: 'anim-slow-studio-drift', aspectRatio: 'portrait-4-5', bgColor: '#EFECE6', fade: true, envId: 'apartment' }),
  makeClipTemplate({ id: 'tpl-galaxy-fold-sweep', name: 'Galaxy Z Fold8 Wide Sweep', deviceId: 'galaxy-z-fold8', deviceType: 'Phone', brand: 'Samsung', caseColor: '#1f242d', screenPreset: 'saas-dash', presetId: 'anim-swing-lr', aspectRatio: 'square-1-1', bgType: 'image', wallpaperId: 'midnight-wave', envId: 'city' }),
  makeClipTemplate({ id: 'tpl-pixel-hero-zoom', name: 'Pixel 10 Pro Low-Angle Hero', deviceId: 'pixel-10-pro', deviceType: 'Phone', brand: 'Android', caseColor: '#363b38', screenPreset: 'ai-studio', presetId: 'anim-low-angle-power', bgType: 'image', wallpaperId: 'sonoma-horizon', envId: 'park' }),
  makeClipTemplate({ id: 'tpl-generic-dutch', name: 'Minimal Phone Dutch Roll', deviceId: 'generic-phone', deviceType: 'Phone', brand: 'Generic', caseColor: '#18181b', screenPreset: 'launch-card', presetId: 'anim-diagonal-roll', bgColor: '#111112', fade: true, envId: 'warehouse' }),

  // Laptops (Apple, Microsoft)
  makeClipTemplate({ id: 'tpl-laptop-subtle-turn', name: 'Laptop Subtle Turn & Open', deviceId: 'macbook-pro-14', deviceType: 'Laptop', brand: 'Apple', caseColor: '#1e1f22', screenPreset: 'saas-dash', presetId: 'anim-laptop-unfold', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'midnight-wave', shadowPreset: 'standing', popular: true }),
  makeClipTemplate({ id: 'tpl-macbook-neo-push', name: 'MacBook Neo Open & Push-In', deviceId: 'macbook-neo', deviceType: 'Laptop', brand: 'Apple', caseColor: '#27272c', screenPreset: 'saas-dash', presetId: 'anim-laptop-close-open', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'obsidian-mesh', shadowPreset: 'standing', popular: true }),
  makeClipTemplate({ id: 'tpl-macbook-air-clean', name: 'MacBook Air Studio Sweep', deviceId: 'macbook-air-13', deviceType: 'Laptop', brand: 'Apple', caseColor: '#c7cbd1', screenPreset: 'commerce', presetId: 'anim-swing-lr', aspectRatio: 'screen-4-3', bgColor: '#F5F5F7', fade: true, shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-macbook-16-macro', name: 'MacBook Pro 16 Macro Pullback', deviceId: 'macbook-pro-16', deviceType: 'Laptop', brand: 'Apple', caseColor: '#222326', screenPreset: 'saas-dash', presetId: 'anim-macro-pullback', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'emerald-aurora', envId: 'studio', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-macbook-flat-top', name: 'MacBook Top Isometric Glide', deviceId: 'macbook-pro-14', deviceType: 'Laptop', brand: 'Apple', caseColor: '#1e1f22', screenPreset: 'ai-studio', presetId: 'anim-isometric-showcase', aspectRatio: 'landscape-5-4', bgType: 'image', wallpaperId: 'cobalt-petals', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-macbook-still', name: 'MacBook Clean Still Hero', deviceId: 'macbook-air-13', deviceType: 'Laptop', brand: 'Apple', caseColor: '#d4d4d8', screenPreset: 'saas-dash', presetId: 'anim-still-hero', aspectRatio: 'youtube-16-9', bgColor: '#FFFFFF', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-surface-reveal', name: 'Surface Laptop Dramatic Reveal', deviceId: 'surface-laptop-4', deviceType: 'Laptop', brand: 'Microsoft', caseColor: '#9ca3af', screenPreset: 'saas-dash', presetId: 'anim-laptop-unfold', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'arctic-mist', envId: 'lobby', shadowPreset: 'standing' }),

  // Tablets (Apple, Android)
  makeClipTemplate({ id: 'tpl-ipad-pro-tilt', name: 'iPad Pro M1 Tilt Zoom Out', deviceId: 'ipad-pro-m1', deviceType: 'Tablet', brand: 'Apple', caseColor: '#27272a', screenPreset: 'saas-dash', presetId: 'anim-tilted-zoom-out', aspectRatio: 'screen-4-3', bgType: 'image', wallpaperId: 'nordic-wave-light', shadowPreset: 'long-smooth' }),
  makeClipTemplate({ id: 'tpl-ipad-11-float', name: 'iPad Pro 11 Levitate Loop', deviceId: 'ipad-pro-11', deviceType: 'Tablet', brand: 'Apple', caseColor: '#d4d4d8', screenPreset: 'commerce', presetId: 'anim-floating-levitate', aspectRatio: 'square-1-1', bgColor: '#F3F1EC', fade: true, shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-ipad-mini-spin', name: 'iPad Mini Quick Spin Up', deviceId: 'ipad-mini-6', deviceType: 'Tablet', brand: 'Apple', caseColor: '#3f3f46', screenPreset: 'ai-studio', presetId: 'anim-spin-up', aspectRatio: 'portrait-4-5', bgType: 'image', wallpaperId: 'sunset-dunes', envId: 'sunset' }),
  makeClipTemplate({ id: 'tpl-pixel-tablet-orbit', name: 'Pixel Tablet Smooth Orbit', deviceId: 'pixel-tablet', deviceType: 'Tablet', brand: 'Android', caseColor: '#d6d3cb', screenPreset: 'commerce', presetId: 'anim-swing-lr', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'coral-glass', envId: 'apartment' }),

  // Monitors & Displays
  makeClipTemplate({ id: 'tpl-studio-display-pan', name: 'Studio Display Showcase Glide', deviceId: 'studio-display', deviceType: 'Monitor', brand: 'Apple', caseColor: '#d1d5db', screenPreset: 'saas-dash', presetId: 'anim-push-in', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'arctic-mist', shadowPreset: 'standing', popular: true }),
  makeClipTemplate({ id: 'tpl-pro-xdr-orbit', name: 'Pro Display XDR Dark Orbit', deviceId: 'pro-display-xdr', deviceType: 'Monitor', brand: 'Apple', caseColor: '#b8bec6', screenPreset: 'saas-dash', presetId: 'anim-swing-lr', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'obsidian-mesh', envId: 'studio', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-imac-color-pop', name: 'iMac 24 Colorful Reveal', deviceId: 'imac-24', deviceType: 'Monitor', brand: 'Apple', caseColor: '#3b82f6', screenPreset: 'commerce', presetId: 'anim-bounce-pop', aspectRatio: 'screen-4-3', bgType: 'image', wallpaperId: 'nordic-wave-light', shadowPreset: 'standing' }),

  // Watches (Apple, Android)
  makeClipTemplate({ id: 'tpl-watch-hero', name: 'Watch Ultra 3D Sweep', deviceId: 'watch-ultra-3', deviceType: 'Watch', brand: 'Apple', caseColor: '#a8a29e', screenPreset: 'fintech', presetId: 'anim-swing-lr', aspectRatio: 'square-1-1', bgType: 'image', wallpaperId: 'copper-cinema', envId: 'sunset', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-watch-360', name: 'Watch Series 7 360° Turn', deviceId: 'watch-series-7', deviceType: 'Watch', brand: 'Apple', caseColor: '#1e293b', screenPreset: 'ai-studio', presetId: 'anim-360-turntable', aspectRatio: 'ig-post', bgType: 'image', wallpaperId: 'ocean-twilight', envId: 'night', shadowPreset: 'standing' }),
  makeClipTemplate({ id: 'tpl-pixel-watch-pop', name: 'Pixel Watch 4 Macro Zoom', deviceId: 'pixel-watch-4', deviceType: 'Watch', brand: 'Android', caseColor: '#27272a', screenPreset: 'fintech', presetId: 'anim-macro-pullback', aspectRatio: 'square-1-1', bgColor: '#141417', fade: true, envId: 'studio' }),

  // Browser & Universal Glass Cards
  makeClipTemplate({ id: 'tpl-safari-saas-zoom', name: 'Safari Browser SaaS Reveal', deviceId: 'safari-browser', deviceType: 'Universal', brand: 'Apple', caseColor: '#1f1f24', screenPreset: 'saas-dash', presetId: 'anim-tilted-zoom-out', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'cobalt-petals', shadowPreset: 'diagonal-fade', popular: true }),
  makeClipTemplate({ id: 'tpl-safari-whip', name: 'Browser Fast Whip Pan', deviceId: 'safari-browser', deviceType: 'Universal', brand: 'Apple', caseColor: '#1f1f24', screenPreset: 'saas-dash', presetId: 'anim-whip-pan', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'cyber-grid', shadowPreset: 'long-smooth' }),
  makeClipTemplate({ id: 'tpl-universal-card-float', name: 'Universal Floating UI Card', deviceId: 'simple-universal', deviceType: 'Universal', brand: 'Generic', caseColor: '#18181b', screenPreset: 'ai-studio', presetId: 'anim-floating-levitate', aspectRatio: 'youtube-16-9', bgType: 'image', wallpaperId: 'monterey-dusk', shadowPreset: 'diagonal-fade' }),
  makeClipTemplate({ id: 'tpl-universal-alpha', name: 'Transparent UI Card Push', deviceId: 'simple-universal', deviceType: 'Universal', brand: 'Generic', caseColor: '#18181b', screenPreset: 'saas-dash', presetId: 'anim-push-in', aspectRatio: 'youtube-16-9', bgType: 'transparent', shadowPreset: 'long-smooth' }),
  makeClipTemplate({ id: 'tpl-iphone-duo-fold', name: 'iPhone Duo Studio Orbit', deviceId: 'iphone-duo', deviceType: 'Phone', brand: 'Apple', caseColor: '#27272a', screenPreset: 'saas-dash', presetId: 'anim-isometric-showcase', aspectRatio: 'screen-4-3', bgType: 'image', wallpaperId: 'alabaster-soft', shadowPreset: 'long-smooth' }),
  makeClipTemplate({ id: 'tpl-reels-app-launch', name: 'Reels 9:16 Quick Hook', deviceId: 'iphone-18-pro', deviceType: 'Phone', brand: 'Apple', caseColor: '#18181b', screenPreset: 'fintech', presetId: 'anim-reels-hook', aspectRatio: 'ig-reel', bgType: 'image', wallpaperId: 'emerald-aurora', envId: 'studio', shadowPreset: 'standing' }),
];

export const FULL_TEMPLATES = [
  // FirstBank Mobile · Complete 1m 50s Multi-Scene 3D Presentation Template
  ...FIRSTBANK_FULL_TEMPLATES,
  // Plan 2 — Motion Clone Library, Scene 1 (motion-faithful): balloon-type
  // dolly-out + iPhone rise + screen swap + tilted spin-out. Spec:
  // .reanimate/hyperframes-ad/spec.md. The visible name/brand are generic
  // (no reference to the cloned source in the product UI); the screens are
  // neutral placeholders the user swaps for their own app screenshots.
  {
    id: 'full-clone-balloon-type-phone-rise',
    name: 'Balloon Type + Phone Rise',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Generic',
    movements: ['Zoom', 'Rise', 'Spin'],
    popular: true,
    badge: '5.4s · Motion Clone',
    duration: 5.4,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 9.8, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'hf-cam-push',
        label: 'Slow Push-In',
        startTime: 1.4,
        endTime: 4.7,
        easing: 'outSine',
        from: { posX: 0, posY: 0, posZ: 9.8, rotX: 0, rotY: 0, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 8.6, rotX: 0, rotY: 0, rotZ: 0 },
      },
      // Re-verification fix (Stage 2, S1): the old 'Dive Into Type'
      // camera clip (posZ 8.6 -> 4.5) doubled the 3D phone while the
      // reference phone stays the same size 2.5s -> 4.8s (height ~82%
      // -> ~86%, i.e. only the push-in's ~7%). The dive into the type
      // is the text scale clips below, not the camera. Deleted.
    ],
    devices: [
      makeDevice({
        uid: 'dev-a',
        deviceId: 'iphone-18-pro',
        caseColor: '#c9c9cd',
        screenPreset: 'placeholder',
        shadowPreset: 'none',
        shadowWeight: 0,
        reflectionIntensity: 0,
        // Base pose is OFF-FRAME below (y -6.5): before its rise clip the
        // device must not be visible — evaluateAnimationTrack returns the
        // base pose before the first clip, so a centred base would show
        // the phone from t=0.
        position: { x: 0, y: -6.5, z: 0 },
        animations: [
          { id: 'hf-a-rise', label: 'Phone Rise', startTime: 1.5, endTime: 2.5, easing: 'outCubic', from: { x: 0, y: -6.5, z: 0, rx: 0, ry: 0, rz: -2 }, to: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 } },
          { id: 'hf-a-exit', label: 'Screen Swap Out', startTime: 3.2, endTime: 3.32, easing: 'outCubic', from: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 }, to: { x: 0, y: -6.5, z: 0, rx: 0, ry: 0, rz: 0 } },
        ],
      }),
      makeDevice({
        uid: 'dev-b',
        deviceId: 'iphone-18-pro',
        caseColor: '#c9c9cd',
        screenPreset: 'placeholder',
        shadowPreset: 'none',
        shadowWeight: 0,
        reflectionIntensity: 0,
        position: { x: 0, y: -6.5, z: 0 },
        animations: [
          { id: 'hf-b-enter', label: 'Screen Swap In', startTime: 3.2, endTime: 3.32, easing: 'outCubic', from: { x: 0, y: -6.5, z: 0, rx: 0, ry: 0, rz: 0 }, to: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 } },
          // Re-verification fix (Stage 2, S1): the reference phone stays
          // upright and centred until ~4.3s, then leans top-RIGHT (the old
          // rz -12 leaned it top-left, the wrong way) and turns about its
          // vertical axis — edge-on ~5.0s, full back (camera module,
          // Apple mark) by ~5.2s, centre ~(47%, 46%). The old spin ran
          // 5.0-5.4s to ry 75 (a quarter turn, still face-on at 5.0) and
          // the tilt dragged it to x -2.0 (canvas centre ~19.5% vs ref
          // ~47%). New: lean 4.3-4.7s to rz +12 at x -0.3, then a linear
          // half-turn 4.7-5.3s (ry 0 -> 180: ~30 deg at 4.8, ~90 at 5.0,
          // ~150 at 5.2), lean deepening to +18.
          { id: 'hf-b-tilt', label: 'Tilt + Drift Out', startTime: 4.3, endTime: 4.7, easing: 'outCubic', from: { x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0 }, to: { x: -0.3, y: 1.0, z: 0, rx: 0, ry: 0, rz: 12 } },
          { id: 'hf-b-spin', label: 'Spin To Back + Sweep', startTime: 4.7, endTime: 5.3, easing: 'linear', from: { x: -0.3, y: 1.0, z: 0, rx: 0, ry: 0, rz: 12 }, to: { x: -0.5, y: 1.0, z: 0, rx: 0, ry: 180, rz: 18 } },
        ],
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-hf-hyper',
        text: 'HYPER',
        fontFamily: 'Geist',
        fontSize: 440,
        fontWeight: 900,
        color: '#00B368',
        y: -23,
        // Behind the 3D device: the phone rises IN FRONT of the type.
        behind: true,
        startTime: 0,
        duration: 5.4,
        // Plan 2 editability rule: the dolly-out is NOT a baked `zoomOut`
        // preset any more — the scale lives in the Dolly Out keyframe clip
        // below (2.5 -> 1, outQuint, 0-1s), exactly the values the preset
        // used to hide in code. Open the clip on the timeline to change it.
        animation: 'none',
        easing: 'outQuint',
        speed: 1.0,
        kineticPreset: 'none',
        // The drift clip's `to` MUST be the overlay's base position:
        // evaluateAnimationTrack spreads `to` over the base pose, so a
        // `to: {x: 0, y: 0}` would drag the line to the stage centre and
        // both lines would stack on top of each other.
        // Re-verification fix (Stage 2, S1): fontSize 220 -> 440, y -17 ->
        // -20. Measured against ref frames 1.0/2.5s: the balloon letters
        // fill the frame edge-to-edge (green 0-100% x and y, cropped all
        // sides) while the clone at 220 spanned only 54% wide x 48%
        // tall. 440 puts EFFECTS at ~109% wide (edges cropped like the
        // ref); the lines sit at +/-23, the ref's own line centres. Total
        // span ~77% vs the ref's ~100% — the remaining height gap is the
        // Geist-vs-balloon-face aspect difference (ref letters are ~53%
        // tall but only ~13% wide each; no single Geist size matches both
        // width and height), a documented residual, not a size error.
        animations: [
          { id: 'hf-ov-hyper', label: 'Dolly Out', startTime: 0, endTime: 1.0, easing: 'outQuint', from: { x: -22, y: -27, scale: 2.5 }, to: { x: 0, y: -23, scale: 1 } },
          // Outro: the camera dives back into the type, so the title grows
          // 1 -> 2.2x as the phone sweeps out (reference 4.7-5.4s).
          { id: 'hf-ov-hyper-dive', label: 'Dive Into Type', startTime: 4.7, endTime: 5.4, easing: 'outCubic', from: { scale: 1 }, to: { scale: 2.2 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf-effects',
        text: 'EFFECTS',
        fontFamily: 'Geist',
        fontSize: 440,
        fontWeight: 900,
        color: '#00B368',
        y: 23,
        behind: true,
        startTime: 0,
        duration: 5.4,
        // Plan 2 editability rule: see HYPER above — the dolly-out scale
        // lives in the keyframe clip, not in a baked preset.
        animation: 'none',
        easing: 'outQuint',
        speed: 1.0,
        kineticPreset: 'none',
        // Re-verification fix (Stage 2, S1): fontSize 220 -> 440, y 15 ->
        // 20 (same measurement as HYPER above).
        animations: [
          { id: 'hf-ov-effects', label: 'Dolly Out', startTime: 0, endTime: 1.0, easing: 'outQuint', from: { x: -22, y: 19, scale: 2.5 }, to: { x: 0, y: 23, scale: 1 } },
          { id: 'hf-ov-effects-dive', label: 'Dive Into Type', startTime: 4.7, endTime: 5.4, easing: 'outCubic', from: { scale: 1 }, to: { scale: 2.2 } },
        ],
      }),
    ],
  },
  // Plan 2: HyperFrames ad Scene 2 "Desk + Comments Burst" (5.4-12.5s) —
  // motion-faithful clone. Spec: .reanimate/hyperframes-ad/scene2-spec.md.
  // The phone lands flat on the green desk, its screen lights up green,
  // comment pills burst out and fan across the desk, a white Comments panel
  // slides in, scrolls, a reply types in, and the panel pulls back to a
  // floating card. Copy/handles are generic placeholders (no reference to
  // the cloned source in the UI); the reference's green triangle mascot is
  // replaced by a generic share plane for the same reason.
  {
    id: 'full-clone-desk-comments-burst',
    name: 'Desk + Comments Burst',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Generic',
    movements: ['Land', 'Burst', 'Panel'],
    popular: true,
    badge: '7.1s · Motion Clone',
    duration: 7.1,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#57A077', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'hf2-cam-push',
        label: 'Slow Push-In',
        startTime: 0,
        endTime: 6.3,
        easing: 'outSine',
        from: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 9.0, rotX: 0, rotY: 0, rotZ: 0 },
      },
      {
        id: 'hf2-cam-pull',
        label: 'Pull Back',
        startTime: 6.3,
        endTime: 7.1,
        easing: 'outCubic',
        from: { posX: 0, posY: 0, posZ: 9.0, rotX: 0, rotY: 0, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-a',
        deviceId: 'iphone-18-pro',
        caseColor: '#c9c9cd',
        screenPreset: 'screen-off',
        shadowPreset: 'long-smooth',
        shadowWeight: 0.5,
        reflectionIntensity: 0,
        // Round-2 calibration (probe r1): the phone rendered ~1.3x too big and
        // ~13% too low, so both devices were scaled 0.78. Stage-2 fix: scale
        // 0.75, settled pose (-0.35, -0.47, rx -45, rz 50) — re-measured
        // from ref frames 6.0/7.2s (see the land/settle clips below).
        scale: { x: 0.75, y: 0.75, z: 0.75 },
        position: { x: 3.2, y: -0.2, z: 0 },
        rotation: { x: 0, y: 75, z: -12 },
        animations: [
          // Re-verification fix (Stage 2, S2): re-measured from ref frames
          // 6.0/7.2s — the old settled pose (-1.5, +0.1, rx -55, rz 44)
          // rendered centre (34%, 50%), length 35%, tilt 41 deg, while the
          // ref phone sits at centre (48%, 38%), length 37%, tilt 47 deg
          // (0.6s: centre (46%, 31%), length 42%, tilt 42 deg). The spec's
          // own target (-8%, -13%) -> (42%, 37%) is NOT 12% off in y as the
          // analysis claimed — my frame measurement puts the ref centre at
          // y 38%, matching the spec; the error was mostly in x (+6%) and
          // in the settle (rx -55 swung the phone down ~12% and flattened
          // its tilt). Scale 0.78 -> 0.75 (true length then lands 42% at
          // 0.6s and ~37% at 1.8s); case titanium (the ref frame is silver).
          // Re-verification fix (Stage 2, S2-b): phone pose re-measured from
          // ref frames 6.0/7.2s. Tilt mapping resolved by zoomed edge
          // measurement: apparent = atan(cos(rx)/tan(rz)) — rz 20/rx 0 renders
          // ~70 deg (model 70), rz 60/rx -45 renders ~29 deg (model 22). The
          // earlier 67-deg reading at rz 36 was a screen-gradient mask
          // artifact, not a real offset. Positions use the empirical scales
          // (x ~8%/unit, y ~10%/unit — NOT the 16.9%/unit the FOV math
          // suggests): land-end centre (47%, 32%), settled (47%, 42%).
          { id: 'hf2-a-land', label: 'Flip Down Flat', startTime: 0, endTime: 0.6, easing: 'outCubic', from: { x: 3.2, y: -0.2, z: 0, rx: 0, ry: 75, rz: -12 }, to: { x: 0.04, y: 1.08, z: 0, rx: 0, ry: 0, rz: 52 } },
          { id: 'hf2-a-settle', label: 'Tilt Back + Settle', startTime: 0.6, endTime: 1.6, easing: 'outCubic', from: { x: 0.04, y: 1.08, z: 0, rx: 0, ry: 0, rz: 52 }, to: { x: -0.36, y: 0.65, z: 0, rx: -45, ry: 0, rz: 30 } },
          { id: 'hf2-a-exit', label: 'Screen Swap Out', startTime: 1.6, endTime: 1.72, easing: 'outCubic', from: { x: -0.36, y: 0.65, z: 0, rx: -45, ry: 0, rz: 30 }, to: { x: -0.36, y: -6.5, z: 0, rx: -45, ry: 0, rz: 30 } },
        ],
      }),
      makeDevice({
        uid: 'dev-b',
        deviceId: 'iphone-18-pro',
        caseColor: '#c9c9cd',
        screenPreset: 'lock-green',
        shadowPreset: 'long-smooth',
        shadowWeight: 0.5,
        reflectionIntensity: 0,
        scale: { x: 0.75, y: 0.75, z: 0.75 },
        position: { x: -0.36, y: -6.5, z: 0 },
        rotation: { x: -45, y: 0, z: 30 },
        animations: [
          { id: 'hf2-b-enter', label: 'Screen Swap In', startTime: 1.6, endTime: 1.72, easing: 'outCubic', from: { x: -0.36, y: -6.5, z: 0, rx: -45, ry: 0, rz: 30 }, to: { x: -0.36, y: 0.65, z: 0, rx: -45, ry: 0, rz: 30 } },
          // Re-verification fix (Stage 2, S2-e): the phone drops off-frame
          // as the card pulls back (6.3-6.5s). It sits behind the panel
          // from 4.2s, so the drop is invisible; without it a corner
          // peeked out at the card's left edge at 6.9-7.1s, which the
          // reference does not show (verified in ref frame 12.3s).
          { id: 'hf2-b-exit', label: 'Hide Behind Card', startTime: 6.3, endTime: 6.5, easing: 'outCubic', from: { x: -0.36, y: 0.65, z: 0, rx: -45, ry: 0, rz: 30 }, to: { x: -0.36, y: -6.5, z: 0, rx: -45, ry: 0, rz: 30 } },
        ],
      }),
    ],
    overlays: [
      // ---- Desk props (behind the phone) ----
      // The laptop is a corner sliver. Stage-2 fix: re-measured from ref
      // frame 6.0s (x 84-100%, y 0-22%) — 280x220 at (42, -39).
      {
        id: 'shp-hf2-laptop', type: 'shape', name: 'Laptop Corner', shapeId: 'sharp-rect',
        boxW: 280, boxH: 220, fillColor: '#6E6E69', fillOpacity: 100, strokeColor: '#6E6E69',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 42, y: -39, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 7.1, speed: 0.85,
        animations: [pushInClip('hf2-laptop-push', 'Push-In')],
      },
      // Headphones drift down as the camera pushes in and pulls back (they
      // are a real 3D prop on the desk in the reference: top-left at 0.6s,
      // bottom-left at 7.1s). Two sequential clips — never overlapping, so
      // the later clip never resets the earlier one's keys (evaluateAnimationTrack).
      // Stage-2 fix: the drift path is re-measured (ref 6.0/7.2/12.3s) —
      // centre (17%, 34%) at 0.6s, (11%, 48%) at 1.8s, (13%, 69%) at 7.1s.
      {
        id: 'svg-hf2-phones', type: 'svg', name: 'Headphones',
        // Re-verification fix (Stage 2, S2-d): redrawn tall. Measured from
        // ref frames 6.0/7.2s: the headphones span x 0-33%, y 3-65% at 0.6s
        // (two tall cups + a high arc band); the old SVG was a wide flat
        // 400x260 that rendered as one small cup at mid-left, mostly
        // off-frame. New viewBox 400x420, cups 110x120, band arcing to y 30.
        // Stage-2 fix: cups redrawn bigger (ref cups are ~200px wide each,
        // 16% of frame; the old 110-wide cups rendered as one small 80px cup)
        // and the drift re-measured (ref centres (16.5%, 34%) -> (17%, 59%)
        // -> (13%, 69%); the old drift ended at (11%, 49%), ~20% too high).
        svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 420"><path d="M90 400 C90 20 310 20 310 400" fill="none" stroke="#D8C6B4" stroke-width="26" stroke-linecap="round"/><rect x="10" y="200" width="150" height="220" rx="60" fill="#C4B096"/><rect x="240" y="200" width="150" height="220" rx="60" fill="#C4B096"/><rect x="55" y="250" width="16" height="30" rx="8" fill="#A98F76"/><rect x="330" y="250" width="16" height="30" rx="8" fill="#A98F76"/></svg>',
        boxW: 620, boxH: 620, color: '#C4B096', accentColor: '#D8C6B4', overrideColor: false,
        strokeWidth: 2.2, animStyle: 'none', rotation: 0,
        x: -33, y: -16, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 7.1, speed: 1.1,
        animations: [
          { id: 'hf2-phones-drift1', label: 'Drift Down · Push-In', startTime: 0, endTime: 6.3, easing: 'outCubic', from: { x: -33, y: -16, scale: 1 }, to: { x: -36, y: 14, scale: 1.3 } },
          { id: 'hf2-phones-drift2', label: 'Drift Down · Pull-Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -36, y: 14, scale: 1.3 }, to: { x: -37, y: 19, scale: 1 } },
        ],
      },
      {
        id: 'shp-hf2-pen', type: 'shape', name: 'Pen', shapeId: 'sharp-rect',
        boxW: 400, boxH: 21, fillColor: '#F5F5F0', fillOpacity: 100, strokeColor: '#F5F5F0',
        strokeWidth: 0, cornerRadius: 10, rotation: -2, animStyle: 'none',
        x: -27, y: 21, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 7.1, speed: 0.85,
        animations: [pushInClip('hf2-pen-push', 'Push-In')],
      },
      // Paper drifts with the camera like the headphones: bottom-right at
      // 0.6s, still low at 1.8s, higher at 3.6s, bottom-right corner at
      // 6.9s. The title and body ride the same drift clips (same deltas)
      // so the text stays on the page.
      // Re-verification fix (Stage 2, S2-c): paper 520x430 -> 700x560 and a
      // new drift path. The old paper was too small and its drift1 hauled it
      // to the top-right by 3.6s (title cut off at the right frame edge) and
      // drift2 to the top-left by 7.1s (text sliced mid-word at the card
      // edge) — both wrong: ref frames 6.0/7.2/9.0/12.3s keep the paper in
      // the bottom-right quadrant throughout (centres (70%, 78%) -> (75%,
      // 82%) -> (77%, 66%) -> bottom-right corner only at 6.9s). The drift
      // is split so the paper holds low until ~2.5s, then rises to 66%.
      {
        id: 'shp-hf2-paper', type: 'shape', name: 'Paper', shapeId: 'sharp-rect',
        boxW: 700, boxH: 560, fillColor: '#EFE9DC', fillOpacity: 100, strokeColor: '#EFE9DC',
        strokeWidth: 0, cornerRadius: 3, rotation: -1, animStyle: 'none',
        x: 20, y: 28, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 7.1, speed: 0.85,
        animations: [
          { id: 'hf2-paper-drift1a', label: 'Drift · Hold Low', startTime: 0, endTime: 2.5, easing: 'outSine', from: { x: 20, y: 28, scale: 1 }, to: { x: 23, y: 31, scale: 1.05 } },
          { id: 'hf2-paper-drift1b', label: 'Drift · Rise', startTime: 2.5, endTime: 6.3, easing: 'outCubic', from: { x: 23, y: 31, scale: 1.05 }, to: { x: 27, y: 16, scale: 1.12 } },
          { id: 'hf2-paper-drift2', label: 'Drift · Pull-Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 27, y: 16, scale: 1.12 }, to: { x: 35, y: 20, scale: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf2-paper-title', text: 'How to write better hooks',
        fontFamily: 'Geist', fontSize: 38, fontWeight: 800, color: '#1F2937',
        x: 20, y: 20, behind: true, startTime: 0, duration: 7.1,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-ptitle-drift1a', label: 'Drift · Hold Low', startTime: 0, endTime: 2.5, easing: 'outSine', from: { x: 20, y: 20, scale: 1 }, to: { x: 23, y: 23, scale: 1.05 } },
          { id: 'hf2-ptitle-drift1b', label: 'Drift · Rise', startTime: 2.5, endTime: 6.3, easing: 'outCubic', from: { x: 23, y: 23, scale: 1.05 }, to: { x: 27, y: 8, scale: 1.12 } },
          { id: 'hf2-ptitle-drift2', label: 'Drift · Pull-Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 27, y: 8, scale: 1.12 }, to: { x: 35, y: 12, scale: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-paper-body',
        text: 'Notes before the next shoot.\n\nOpen strong\n• Start on the result, then show how you got there.\n• Put the payoff in the first line, not the last.\n• Cut every word before the hook.\n\nBefore you post\n• Read the first line out loud. Would you keep watching?',
        fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#4B5563', align: 'left',
        lineHeight: 1.5, x: 19, y: 41, behind: true, startTime: 0, duration: 7.1,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pbody-drift1a', label: 'Drift · Hold Low', startTime: 0, endTime: 2.5, easing: 'outSine', from: { x: 19, y: 41, scale: 1 }, to: { x: 22, y: 44, scale: 1.05 } },
          { id: 'hf2-pbody-drift1b', label: 'Drift · Rise', startTime: 2.5, endTime: 6.3, easing: 'outCubic', from: { x: 22, y: 44, scale: 1.05 }, to: { x: 26, y: 29, scale: 1.12 } },
          { id: 'hf2-pbody-drift2', label: 'Drift · Pull-Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 26, y: 29, scale: 1.12 }, to: { x: 34, y: 33, scale: 1 } },
        ],
      }),
      // ---- Comment pills (burst out of the phone, 3.0s, staggered 0.08s) ----
      // The burst `from` is the phone centre at burst time, stage (-2, -12)
      // (re-measured from ref frame 7.2s); each pill's `to` is its own
      // static x/y (the Scene 1 rule: a clip's `to` must be the overlay's
      // base pose or the drift overwrites it). End positions are the
      // reference pill centres (ref frame 9.0s).
      makeTextOv({
        id: 'txt-hf2-pill-1', text: 'Instagram · now\nrohan.k_ commented: bro this is insane',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: -17, y: -26, rotation: -30, startTime: 3.08, duration: 1.12,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-1-burst', label: 'Burst', startTime: 3.08, endTime: 3.58, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: -17, y: -26, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-pill-2', text: 'Instagram · now\nsam.cuts commented: so clean',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: 14, y: -22, rotation: 45, startTime: 3.16, duration: 1.04,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-2-burst', label: 'Burst', startTime: 3.16, endTime: 3.66, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: 14, y: -22, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-pill-3', text: 'Instagram · now\nmia.edits commented: wait how??',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: -26, y: 2, rotation: -20, startTime: 3.24, duration: 0.96,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-3-burst', label: 'Burst', startTime: 3.24, endTime: 3.74, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: -26, y: 2, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-pill-4', text: 'Instagram · now\nleo.cuts commented: this is insane',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: -16, y: 12, rotation: -10, startTime: 3.32, duration: 0.88,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-4-burst', label: 'Burst', startTime: 3.32, endTime: 3.82, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: -16, y: 12, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-pill-5', text: 'Instagram · now\nnia.posts commented: teach me how',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: 17, y: 8, rotation: 25, startTime: 3.4, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-5-burst', label: 'Burst', startTime: 3.4, endTime: 3.9, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: 17, y: 8, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-pill-6', text: 'Instagram · now\nzara.films commented: love this sm',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: 18, y: -2, rotation: 35, startTime: 3.48, duration: 0.72,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-6-burst', label: 'Burst', startTime: 3.48, endTime: 3.98, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: 18, y: -2, scale: 1, opacity: 1 } },
        ],
      }),
      // The hero pill renders AFTER the other pills (on top of the fan),
      // as in the reference — the fan pills peek out from behind it.
      // Re-verification fix (Stage 2, S2-a): hero pill fontSize 36 -> 50,
      // rotation -8 -> 0, centre (-2, -4) -> (-1, -8). Measured from ref
      // frame 9.0s: the hero pill is 38.6% wide x 20.7% tall, centre (49%,
      // 42%), horizontal and readable; the old pill rendered 26% wide,
      // tilted, centre (43%, 55%). Copy corrected to priya.films (the
      // analysis quotes it, and it is the panel's own first comment). The
      // burst `from` is the re-measured phone centre (-2, -12).
      makeTextOv({
        id: 'txt-hf2-pill-hero', text: 'Instagram · now\npriya.films commented:\nHow did you get that hook?',
        fontFamily: 'Geist', fontSize: 50, fontWeight: 500, color: '#111827', align: 'left',
        bgColor: '#FFFFFF', bgOpacity: 100, shadow: true,
        x: 1, y: -8, rotation: 0, startTime: 3.0, duration: 1.2,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-pill-hero-burst', label: 'Burst', startTime: 3.0, endTime: 3.5, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: 1, y: -8, scale: 1, opacity: 1 } },
        ],
      }),
      // Hero avatar (the ref hero pill carries priya's photo at its left).
      {
        id: 'shp-hf2-pill-hero-av', type: 'shape', name: 'Hero Pill Avatar', shapeId: 'circle',
        boxW: 80, boxH: 80, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#F59E0B',
        strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none',
        x: -18.5, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.0, duration: 1.2, speed: 1,
        animations: [
          { id: 'hf2-pill-hero-av-burst', label: 'Burst', startTime: 3.0, endTime: 3.5, easing: 'outBack', from: { x: -2, y: -12, scale: 0.2, opacity: 0 }, to: { x: -18.5, y: -8, scale: 1, opacity: 1 } },
        ],
      },
      // ---- Comments panel (tall card, not a full sheet) ----
      // Round-2 reframe (frames 0048/0072): the panel is a TALL card — 1100px
      // wide (86%) at 4.7s, 610px wide (48%) at 7.1s, full height (cut off
      // top and bottom) at both times. So it is a portrait shape (850x1100)
      // at scale 1.8 when full, scaling to 1.0 as the card. The comments do
      // NOT scale with it (the reference text stays full size) — each child
      // carries its own explicit pull-back clip to the card column.
      {
        id: 'shp-hf2-panel', type: 'shape', name: 'Comments Panel', shapeId: 'sharp-rect',
        boxW: 850, boxH: 1100, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF',
        strokeWidth: 0, cornerRadius: 8, rotation: -2, animStyle: 'none',
        x: 1.6, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.2, duration: 2.9, speed: 0.85,
        animations: [
          { id: 'hf2-panel-in', label: 'Slide In', startTime: 4.2, endTime: 4.8, easing: 'outCubic', from: { x: 1.6, y: 150, scale: 1.8 }, to: { x: 1.6, y: 0, scale: 1.8 } },
          { id: 'hf2-panel-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 1.6, y: 0, scale: 1.8 }, to: { x: -0.6, y: 0, scale: 1 } },
        ],
      },
      // ---- Comment rows, one overlay per comment (Stage 2 creative-freedom
      // split): the 7 comments used to live in 2 fused text overlays
      // (`txt-hf2-rows-top` / `txt-hf2-rows-rest`) and the hearts in 2 fused
      // overlays, so a single comment could not be clicked, swapped or moved
      // alone. Each comment is now its own text overlay (+ its own heart),
      // replicating the fused scroll (4.8-5.4s, y -93.6) and pull-back
      // (6.3-7.1s, scale 0.6 to the card column) clips per row. Poses are
      // derived from the per-comment avatars (already split): text y =
      // avatar y + 7 at full size, avatar pull y + 4 at scale 0.6 — the same
      // offsets the fused blocks rendered with, verified against the ref
      // name lines at 7.1s (frame 0072: priya 26, marisol 137, kevin 232,
      // amara 347, arjun 457, mei 574, conor 690). The final card size and
      // positions are unchanged by this split.
      makeTextOv({
        id: 'txt-hf2-row-priya',
        text: 'priya.films  1m\nHow did you get that hook?\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -15, y: -36.8, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-row-priya-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -15, y: -36.8 }, to: { x: -15, y: -130.4 } },
          { id: 'hf2-row-priya-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -15, y: -130.4, scale: 1 }, to: { x: -11.2, y: -42.5, scale: 0.6 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-row-kevin',
        text: 'kevin.lim_  2m\nWhoa, this is insane.\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -15, y: -9, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-row-kevin-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -15, y: -9 }, to: { x: -15, y: -102.6 } },
          { id: 'hf2-row-kevin-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -15, y: -102.6, scale: 1 }, to: { x: -11.2, y: -13.4, scale: 0.6 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-row-amara',
        text: 'amara.jpg  now\nwait how\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -15, y: 17.4, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-row-amara-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -15, y: 17.4 }, to: { x: -15, y: -76.2 } },
          { id: 'hf2-row-amara-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -15, y: -76.2, scale: 1 }, to: { x: -11.2, y: 2.6, scale: 0.6 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-row-arjun',
        text: 'arjun_mehta.v  now\nneed a tutorial on this asap\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -15, y: 43, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-row-arjun-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -15, y: 43 }, to: { x: -15, y: -50.6 } },
          { id: 'hf2-row-arjun-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -15, y: -50.6, scale: 1 }, to: { x: -11.2, y: 17.9, scale: 0.6 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-row-mei',
        text: 'mei.ling.c  now\nwhat app is this??\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -15, y: 69.5, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-row-mei-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -15, y: 69.5 }, to: { x: -15, y: -24.1 } },
          { id: 'hf2-row-mei-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -15, y: -24.1, scale: 1 }, to: { x: -11.2, y: 33.2, scale: 0.6 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-row-conor',
        text: 'conor.walsh_  now\nthe outline is so clean\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -15, y: 95.9, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-row-conor-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -15, y: 95.9 }, to: { x: -15, y: 2.3 } },
          { id: 'hf2-row-conor-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -15, y: 2.3, scale: 1 }, to: { x: -11.2, y: 49.8, scale: 0.6 } },
        ],
      }),
      // Hearts, one per comment (same split; each heart rides its comment's
      // scroll/pull-back: scroll y -93.6, pull to x 19.5, scale 0.8).
      makeTextOv({
        id: 'txt-hf2-heart-priya', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 39, y: -43.8, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-heart-priya-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: 39, y: -43.8 }, to: { x: 39, y: -137.4 } },
          { id: 'hf2-heart-priya-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 39, y: -137.4, scale: 1 }, to: { x: 19.5, y: -46.5, scale: 0.8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-heart-kevin', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 39, y: -16, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-heart-kevin-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: 39, y: -16 }, to: { x: 39, y: -109.6 } },
          { id: 'hf2-heart-kevin-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 39, y: -109.6, scale: 1 }, to: { x: 19.5, y: -17.4, scale: 0.8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-heart-amara', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 39, y: 10.4, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-heart-amara-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: 39, y: 10.4 }, to: { x: 39, y: -83.2 } },
          { id: 'hf2-heart-amara-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 39, y: -83.2, scale: 1 }, to: { x: 19.5, y: -1.4, scale: 0.8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-heart-arjun', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 39, y: 36, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-heart-arjun-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: 39, y: 36 }, to: { x: 39, y: -57.6 } },
          { id: 'hf2-heart-arjun-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 39, y: -57.6, scale: 1 }, to: { x: 19.5, y: 13.9, scale: 0.8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-heart-mei', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 39, y: 62.5, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-heart-mei-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: 39, y: 62.5 }, to: { x: 39, y: -31.1 } },
          { id: 'hf2-heart-mei-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 39, y: -31.1, scale: 1 }, to: { x: 19.5, y: 29.2, scale: 0.8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf2-heart-conor', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 39, y: 88.9, rotation: -2, startTime: 4.7, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-heart-conor-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: 39, y: 88.9 }, to: { x: 39, y: -4.7 } },
          { id: 'hf2-heart-conor-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 39, y: -4.7, scale: 1 }, to: { x: 19.5, y: 45.8, scale: 0.8 } },
        ],
      }),
      // Avatar dots: shape circles (the '●' text glyph renders black in
      // every font — colour emoji path ignores fillStyle — so the coloured
      // placeholders are real circle shapes). One per name line; they scroll
      // and pull back with the rows. Colours are placeholders for photos.
      {
        id: 'shp-hf2-av-priya', type: 'shape', name: 'Avatar · priya.films', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#F59E0B',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -35.5, y: -43.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.7, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf2-av-priya-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -35.5, y: -43.8 }, to: { x: -35.5, y: -137.4 } },
          { id: 'hf2-av-priya-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -35.5, y: -137.4 }, to: { x: -24.2, y: -46.5 } },
        ],
      },
      {
        id: 'shp-hf2-av-kevin', type: 'shape', name: 'Avatar · kevin.lim_', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#3B82F6', fillOpacity: 100, strokeColor: '#3B82F6',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -35.5, y: -16, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.7, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf2-av-kevin-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -35.5, y: -16 }, to: { x: -35.5, y: -109.6 } },
          { id: 'hf2-av-kevin-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -35.5, y: -109.6 }, to: { x: -24.2, y: -17.4 } },
        ],
      },
      {
        id: 'shp-hf2-av-amara', type: 'shape', name: 'Avatar · amara.jpg', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#EF4444', fillOpacity: 100, strokeColor: '#EF4444',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -35.5, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.7, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf2-av-amara-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -35.5, y: 10.4 }, to: { x: -35.5, y: -83.2 } },
          { id: 'hf2-av-amara-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -35.5, y: -83.2 }, to: { x: -24.2, y: -1.4 } },
        ],
      },
      {
        id: 'shp-hf2-av-arjun', type: 'shape', name: 'Avatar · arjun_mehta.v', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#10B981', fillOpacity: 100, strokeColor: '#10B981',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -35.5, y: 36, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.7, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf2-av-arjun-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -35.5, y: 36 }, to: { x: -35.5, y: -57.6 } },
          { id: 'hf2-av-arjun-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -35.5, y: -57.6 }, to: { x: -24.2, y: 13.9 } },
        ],
      },
      {
        id: 'shp-hf2-av-mei', type: 'shape', name: 'Avatar · mei.ling.c', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#8B5CF6', fillOpacity: 100, strokeColor: '#8B5CF6',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -35.5, y: 62.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.7, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf2-av-mei-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -35.5, y: 62.5 }, to: { x: -35.5, y: -31.1 } },
          { id: 'hf2-av-mei-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -35.5, y: -31.1 }, to: { x: -24.2, y: 29.2 } },
        ],
      },
      {
        id: 'shp-hf2-av-conor', type: 'shape', name: 'Avatar · conor.walsh_', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#F97316', fillOpacity: 100, strokeColor: '#F97316',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -35.5, y: 88.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.7, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf2-av-conor-scroll', label: 'Scroll Up', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -35.5, y: 88.9 }, to: { x: -35.5, y: -4.7 } },
          { id: 'hf2-av-conor-pull', label: 'Pull Back', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: -35.5, y: -4.7 }, to: { x: -24.2, y: 45.8 } },
        ],
      },
      // ---- Share plane (generic; replaces the source's brand mascot) ----
      // Path from the frames: pops in at the phone (3.8s), drifts to the
      // panel centre (4.7s, frame 0048), slides to the right edge (5.4s,
      // frame 0055), drops to the bottom-right corner (6.3s, frame 0064),
      // then flies off and fades as the card forms (6.3-7.1s).
      {
        id: 'svg-hf2-mascot', type: 'svg', name: 'Share Plane',
        svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M50 8 L86 76 Q90 88 78 90 L22 90 Q10 88 14 76 Z" fill="#34D399"/><polygon points="30,52 72,40 58,62 52,74 46,60" fill="#FFFFFF"/><circle cx="42" cy="38" r="3.5" fill="#0F766E"/><circle cx="58" cy="38" r="3.5" fill="#0F766E"/></svg>',
        boxW: 280, boxH: 220, color: '#34D399', accentColor: '#FFFFFF', overrideColor: false,
        strokeWidth: 2.2, animStyle: 'none', rotation: 0,
        x: 4.7, y: 9.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: true,
        startTime: 3.8, duration: 3.3, speed: 1.1,
        animations: [
          { id: 'hf2-mascot-pop', label: 'Pop In', startTime: 3.8, endTime: 4.2, easing: 'outBack', from: { x: 4.7, y: 9.7, scale: 0, opacity: 0 }, to: { x: 4.7, y: 9.7, scale: 1, opacity: 1 } },
          { id: 'hf2-mascot-drift', label: 'Drift To Panel', startTime: 4.2, endTime: 4.8, easing: 'outCubic', from: { x: 4.7, y: 9.7 }, to: { x: -13.3, y: -12.5 } },
          { id: 'hf2-mascot-right', label: 'Slide Right', startTime: 4.8, endTime: 5.4, easing: 'outCubic', from: { x: -13.3, y: -12.5 }, to: { x: 28.9, y: -12.5 } },
          { id: 'hf2-mascot-down', label: 'Drop To Corner', startTime: 5.4, endTime: 6.3, easing: 'outCubic', from: { x: 28.9, y: -12.5 }, to: { x: 34.4, y: 40.3 } },
          { id: 'hf2-mascot-off', label: 'Fly Off + Fade', startTime: 6.3, endTime: 7.1, easing: 'outCubic', from: { x: 34.4, y: 40.3, scale: 1, opacity: 1 }, to: { x: 45, y: 60, scale: 0.8, opacity: 0 } },
        ],
      },
      // Emoji reaction row above the composer (frame 0055/0064).
      makeTextOv({
        id: 'txt-hf2-emoji', text: '❤️  🙌  🔥  👏  😢  😍  😮  😂',
        fontFamily: 'Geist', fontSize: 64, fontWeight: 400, color: '#18181B', align: 'left',
        x: -6, y: 15, rotation: -2, startTime: 4.8, duration: 2.0,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-emoji-in', label: 'Fade In', startTime: 4.8, endTime: 5.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf2-emoji-out', label: 'Fade Out', startTime: 6.3, endTime: 6.8, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      // Composer input box (rounded field the reply types into).
      {
        id: 'shp-hf2-input', type: 'shape', name: 'Reply Input', shapeId: 'pill',
        boxW: 1280, boxH: 100, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#E4E4E7',
        strokeWidth: 2, cornerRadius: 50, rotation: -2, animStyle: 'none',
        x: -4, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.8, duration: 2.0, speed: 1,
        animations: [
          { id: 'hf2-input-in', label: 'Fade In', startTime: 4.8, endTime: 5.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf2-input-out', label: 'Fade Out', startTime: 6.3, endTime: 6.8, easing: 'outCubic', from: { x: -2.75, y: 44, opacity: 1 }, to: { x: -6, y: 44, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf2-replying', text: 'Replying to priya.films',
        fontFamily: 'Geist', fontSize: 25, fontWeight: 500, color: '#71717A', align: 'left',
        x: -32, y: 30, rotation: -2, startTime: 4.8, duration: 2.0,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-replying-in', label: 'Fade In', startTime: 4.8, endTime: 5.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf2-replying-out', label: 'Fade Out + Pull', startTime: 6.3, endTime: 6.8, easing: 'outCubic', from: { x: -32, y: 30, opacity: 1 }, to: { x: -6, y: 30, opacity: 0 } },
        ],
      }),
      // The reply types fast (6.4-6.8s, frame 0064 still shows the empty
      // placeholder, frame 0070 already shows it posted) and the overlay
      // ends the moment it posts. `speed` is the typewriter's duration in
      // seconds (compositor: animP = localT / speed), so 0.4 types all 35
      // chars in 0.4s. `typewriter` is the documented exception to the
      // decomposition rule: per-character rendering, not a pose.
      makeTextOv({
        id: 'txt-hf2-reply', text: 'Oh, I just used DemoPage Studio',
        fontFamily: 'Geist', fontSize: 33, fontWeight: 500, color: '#18181B', align: 'left',
        x: -25, y: 44, rotation: -2, startTime: 6.4, duration: 0.4,
        animation: 'typewriter', animateBy: 'character', speed: 0.4,
        kineticPreset: 'none',
        animations: [],
      }),
      // ---- The posted reply (lands as the 2nd comment at 6.4s) ----
      // Fades in at its final card position while the reply types; the
      // rows-rest pull-back already leaves a one-comment gap for it.
      makeTextOv({
        id: 'txt-hf2-rows-marisol',
        text: 'marisol.makes  now\nOh, I just used DemoPage Studio\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -8.8, y: -27, scale: 0.6, rotation: -2, startTime: 6.8, duration: 0.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-marisol-in', label: 'Fade In', startTime: 6.8, endTime: 7.1, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        ],
      }),
      {
        id: 'shp-hf2-av-marisol', type: 'shape', name: 'Avatar · marisol.makes', shapeId: 'circle',
        boxW: 75, boxH: 75, fillColor: '#EC4899', fillOpacity: 100, strokeColor: '#EC4899',
        strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none',
        x: -24.2, y: -31.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 6.8, duration: 0.3, speed: 1,
        animations: [
          { id: 'hf2-av-marisol-in', label: 'Fade In', startTime: 6.8, endTime: 7.1, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf2-hearts-marisol', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: -31.2, scale: 0.8, rotation: -2, startTime: 6.8, duration: 0.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf2-hearts-marisol-in', label: 'Fade In', startTime: 6.8, endTime: 7.1, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        ],
      }),
    ],
  },
  // ---- Plan 2, video #4 Scene 3 "Effects Fan" (12.5-20.5s) ----
  // The comments card pushes in, the desktop app crossfades in, the camera
  // dives into the effects grid, the thumbnail strip scrolls left and
  // accelerates into a blur, the cards fan out into an arc under "100+
  // effects", the fan slowly turns, then collapses into a single "go viral"
  // card on a dense green dot grid. Spec:
  // .reanimate/hyperframes-ad/scene3-spec.md. All copy is generic
  // placeholder (DemoPage brand, "Motion Effects", "Studio Assistant") —
  // the product UI stays free of the source's identity.
  //
  // KEY MODEL FACT (learned in probe round 3): the 2D overlay canvas is
  // SCREEN-SPACE — the 3D camera (posX/posY/posZ) does NOT move, scale or
  // zoom 2D overlays (Scene 2 proved the same for the desk props). So this
  // template has NO camera clips: the card push-in, the dive into the grid
  // and the fan are all faked with scale + position clips on the overlays
  // themselves, and every position/size below is in screen space (stage %
  // = frame %). A clip that does not key a property leaves the STATIC
  // literal value (compositor.js) — so every overlay's literal opacity is
  // its resting value (1 = visible) and visibility before a fade-in is
  // controlled by startTime, never by a literal opacity of 0 (a later clip
  // that does not key opacity would reset it to invisible).
  {
    id: 'full-clone-effects-fan',
    name: 'Effects Fan · App to Viral Card',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Pan', 'Multi-anim'],
    popular: true,
    badge: '8.0s · Editable',
    duration: 8.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#1A1A1A', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true, // No device in this scene — without this, normalizeSlide
    // substitutes a default Screenshot device (the MetricOS dashboard image)
    // for the empty devices array, and it renders behind the overlays.
    devices: [],
    overlays: [
      // ---- Comments card (Scene 2's end state, reused verbatim) ----
      // The card zooms 612px -> 1278px (x2.09) in 0.4s — faked with a scale
      // + position clip on every element (the camera cannot zoom 2D
      // overlays). The zoom centre is the panel centre (-0.6, 0), so each
      // element's zoomed pose is its base pose scaled x2.09 about that
      // point. Then the group fades + slides out (0.6-0.9s) as the desktop
      // window arrives. Base poses are Scene 2's 7.1s pull-back poses.
      {
        id: 'shp-hf3-panel', type: 'shape', name: 'Comments Panel', shapeId: 'sharp-rect',
        boxW: 850, boxH: 1100, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF',
        strokeWidth: 0, cornerRadius: 8, rotation: -2, animStyle: 'none',
        x: -0.6, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.0, speed: 0.85,
        animations: [
          { id: 'hf3-panel-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -0.6, y: 0, scale: 1, opacity: 1 }, to: { x: -0.6, y: 0, scale: 2.09, opacity: 1 } },
          { id: 'hf3-panel-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -0.6, y: 0, scale: 2.09, opacity: 1 }, to: { x: 7.4, y: 0, scale: 2.09, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf3-row-priya',
        text: 'priya.films  1m\nHow did you get that hook?\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -11.5, y: -42.5, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-row-priya-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -11.5, y: -42.5, scale: 0.6, opacity: 1 }, to: { x: -23.38, y: -88.83, scale: 1.254, opacity: 1 } },
          { id: 'hf3-row-priya-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -23.38, y: -88.83, scale: 1.254, opacity: 1 }, to: { x: -15.38, y: -88.83, scale: 1.254, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-row-kevin',
        text: 'kevin.lim_  2m\nWhoa, this is insane.\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -10.8, y: -13.4, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-row-kevin-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -10.8, y: -13.4, scale: 0.6, opacity: 1 }, to: { x: -21.92, y: -28.01, scale: 1.254, opacity: 1 } },
          { id: 'hf3-row-kevin-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -21.92, y: -28.01, scale: 1.254, opacity: 1 }, to: { x: -13.92, y: -28.01, scale: 1.254, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-row-amara',
        text: 'amara.jpg  now\nwait how\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -10.8, y: 2.6, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-row-amara-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -10.8, y: 2.6, scale: 0.6, opacity: 1 }, to: { x: -21.92, y: 5.43, scale: 1.254, opacity: 1 } },
          { id: 'hf3-row-amara-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -21.92, y: 5.43, scale: 1.254, opacity: 1 }, to: { x: -13.92, y: 5.43, scale: 1.254, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-row-arjun',
        text: 'arjun_mehta.v  now\nneed a tutorial on this asap\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -10.8, y: 17.9, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-row-arjun-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -10.8, y: 17.9, scale: 0.6, opacity: 1 }, to: { x: -21.92, y: 37.41, scale: 1.254, opacity: 1 } },
          { id: 'hf3-row-arjun-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -21.92, y: 37.41, scale: 1.254, opacity: 1 }, to: { x: -13.92, y: 37.41, scale: 1.254, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-row-mei',
        text: 'mei.ling.c  now\nwhat app is this??\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -10.8, y: 33.2, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-row-mei-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -10.8, y: 33.2, scale: 0.6, opacity: 1 }, to: { x: -21.92, y: 69.39, scale: 1.254, opacity: 1 } },
          { id: 'hf3-row-mei-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -21.92, y: 69.39, scale: 1.254, opacity: 1 }, to: { x: -13.92, y: 69.39, scale: 1.254, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-row-conor',
        text: 'conor.walsh_  now\nthe outline is so clean\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -10.8, y: 49.8, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-row-conor-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -10.8, y: 49.8, scale: 0.6, opacity: 1 }, to: { x: -21.92, y: 104.08, scale: 1.254, opacity: 1 } },
          { id: 'hf3-row-conor-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -21.92, y: 104.08, scale: 1.254, opacity: 1 }, to: { x: -13.92, y: 104.08, scale: 1.254, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-heart-priya', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: -46.5, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-heart-priya-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: -46.5, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: -97.19, scale: 1.672, opacity: 1 } },
          { id: 'hf3-heart-priya-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: -97.19, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: -97.19, scale: 1.672, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-heart-kevin',
        text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: -17.4, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-heart-kevin-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: -17.4, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: -36.37, scale: 1.672, opacity: 1 } },
          { id: 'hf3-heart-kevin-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: -36.37, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: -36.37, scale: 1.672, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-heart-amara',
        text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: -1.4, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-heart-amara-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: -1.4, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: -2.93, scale: 1.672, opacity: 1 } },
          { id: 'hf3-heart-amara-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: -2.93, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: -2.93, scale: 1.672, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-heart-arjun',
        text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: 13.9, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-heart-arjun-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: 13.9, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: 29.05, scale: 1.672, opacity: 1 } },
          { id: 'hf3-heart-arjun-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: 29.05, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: 29.05, scale: 1.672, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-heart-mei',
        text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: 29.2, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-heart-mei-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: 29.2, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: 61.03, scale: 1.672, opacity: 1 } },
          { id: 'hf3-heart-mei-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: 61.03, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: 61.03, scale: 1.672, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-heart-conor',
        text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: 45.8, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-heart-conor-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: 45.8, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: 95.72, scale: 1.672, opacity: 1 } },
          { id: 'hf3-heart-conor-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: 95.72, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: 95.72, scale: 1.672, opacity: 0 } },
        ],
      }),
      // Avatar dots ride the same zoom + fade-out (Scene 2 end poses; colours
      // are placeholders for photos, same as Scene 2).
      { id: 'shp-hf3-av-priya', type: 'shape', name: 'Avatar · priya.films', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#F59E0B', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: -46.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-priya-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: -46.5, scale: 1, opacity: 1 }, to: { x: -49.92, y: -97.19, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-priya-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: -97.19, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: -97.19, scale: 2.09, opacity: 0 } },
      ] },
      { id: 'shp-hf3-av-kevin', type: 'shape', name: 'Avatar · kevin.lim_', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#3B82F6', fillOpacity: 100, strokeColor: '#3B82F6', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: -17.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-kevin-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: -17.4, scale: 1, opacity: 1 }, to: { x: -49.92, y: -36.37, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-kevin-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: -36.37, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: -36.37, scale: 2.09, opacity: 0 } },
      ] },
      { id: 'shp-hf3-av-amara', type: 'shape', name: 'Avatar · amara.jpg', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#EF4444', fillOpacity: 100, strokeColor: '#EF4444', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: -1.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-amara-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: -1.4, scale: 1, opacity: 1 }, to: { x: -49.92, y: -2.93, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-amara-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: -2.93, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: -2.93, scale: 2.09, opacity: 0 } },
      ] },
      { id: 'shp-hf3-av-arjun', type: 'shape', name: 'Avatar · arjun_mehta.v', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#10B981', fillOpacity: 100, strokeColor: '#10B981', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: 13.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-arjun-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: 13.9, scale: 1, opacity: 1 }, to: { x: -49.92, y: 29.05, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-arjun-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: 29.05, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: 29.05, scale: 2.09, opacity: 0 } },
      ] },
      { id: 'shp-hf3-av-mei', type: 'shape', name: 'Avatar · mei.ling.c', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#8B5CF6', fillOpacity: 100, strokeColor: '#8B5CF6', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: 29.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-mei-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: 29.2, scale: 1, opacity: 1 }, to: { x: -49.92, y: 61.03, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-mei-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: 61.03, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: 61.03, scale: 2.09, opacity: 0 } },
      ] },
      { id: 'shp-hf3-av-conor', type: 'shape', name: 'Avatar · conor.walsh_', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#F97316', fillOpacity: 100, strokeColor: '#F97316', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: 45.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-conor-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: 45.8, scale: 1, opacity: 1 }, to: { x: -49.92, y: 95.72, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-conor-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: 95.72, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: 95.72, scale: 2.09, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf3-rows-marisol',
        text: 'marisol.makes  now\nOh, I just used DemoPage Studio\nReply',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 500, color: '#18181B', align: 'left',
        lineHeight: 1.5, x: -8.8, y: -27, scale: 0.6, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-marisol-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -8.8, y: -27, scale: 0.6, opacity: 1 }, to: { x: -17.74, y: -56.43, scale: 1.254, opacity: 1 } },
          { id: 'hf3-marisol-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -17.74, y: -56.43, scale: 1.254, opacity: 1 }, to: { x: -9.74, y: -56.43, scale: 1.254, opacity: 0 } },
        ],
      }),
      { id: 'shp-hf3-av-marisol', type: 'shape', name: 'Avatar · marisol.makes', shapeId: 'circle', boxW: 75, boxH: 75, fillColor: '#EC4899', fillOpacity: 100, strokeColor: '#EC4899', strokeWidth: 0, cornerRadius: 0, rotation: -2, animStyle: 'none', x: -24.2, y: -31.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'hf3-av-marisol-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -24.2, y: -31.2, scale: 1, opacity: 1 }, to: { x: -49.92, y: -65.21, scale: 2.09, opacity: 1 } },
        { id: 'hf3-av-marisol-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: -49.92, y: -65.21, scale: 2.09, opacity: 1 }, to: { x: -41.92, y: -65.21, scale: 2.09, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf3-hearts-marisol', text: '♡',
        fontFamily: 'Geist', fontSize: 42, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.5, x: 19.5, y: -31.2, scale: 0.8, rotation: -2, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        autoContrast: false,
        animations: [
          { id: 'hf3-hearts-marisol-zoom', label: 'Push-In · Zoom', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 19.5, y: -31.2, scale: 0.8, opacity: 1 }, to: { x: 41.41, y: -65.21, scale: 1.672, opacity: 1 } },
          { id: 'hf3-hearts-marisol-out', label: 'Fade + Slide Out', startTime: 0.6, endTime: 1.0, easing: 'linear', from: { x: 41.41, y: -65.21, scale: 1.672, opacity: 1 }, to: { x: 49.41, y: -65.21, scale: 1.672, opacity: 0 } },
        ],
      }),
      // ---- Desktop window (0.7-1.6s) ----
      // A flat dark panel + text overlays — the app UI is static text, not a
      // live UI. Every part fades in 0.7-1.0s and out 1.0-1.6s as the camera
      // dives into the grid row; the strip cards below stay.
      {
        id: 'shp-hf3-window', type: 'shape', name: 'Desktop Window', shapeId: 'sharp-rect',
        boxW: 1700, boxH: 980, fillColor: '#1E1E1E', fillOpacity: 100, strokeColor: '#1E1E1E',
        strokeWidth: 0, cornerRadius: 16, rotation: 0, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.7, duration: 0.9, speed: 0.85,
        animations: [
          { id: 'hf3-window-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 0, y: 0, scale: 1.05, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf3-window-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf3-logo', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 24, fontWeight: 800, color: '#F4F4F5', align: 'left',
        lineHeight: 1.15, x: -44, y: -46, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-logo-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-logo-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-tabs', text: 'Motion Effects      Effects Lab      Viral Lab',
        fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 28, y: -46, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-tabs-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-tabs-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf3-sidebar', type: 'shape', name: 'Sidebar', shapeId: 'sharp-rect',
        boxW: 260, boxH: 820, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -38, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.7, duration: 0.9, speed: 0.85,
        animations: [
          { id: 'hf3-sidebar-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-sidebar-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf3-sidebar',
        text: 'Home\nCreative DNA\nProjects\nLaunch film\nEffects test\nAll projects\n\nTeam space\nFree\nSettings\n\nAlex Rivera',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 500, color: '#A1A1AA', align: 'left',
        lineHeight: 1.9, x: -38, y: -2, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-sidebar-txt-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-sidebar-txt-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf3-chat', type: 'shape', name: 'Chat Column', shapeId: 'sharp-rect',
        boxW: 430, boxH: 820, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -11, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.7, duration: 0.9, speed: 0.85,
        animations: [
          { id: 'hf3-chat-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-chat-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf3-chat',
        text: 'Studio Assistant\n\nWelcome back, Alex. What should we\nmake next? Describe a new video, or\n@ one of yours to change it.\n\n\nAsk the assistant, or @ a video…\n+ Add      Budget      Send',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 500, color: '#D4D4D8', align: 'left',
        lineHeight: 1.6, x: -11, y: -8, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-chat-txt-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-chat-txt-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf3-hero', type: 'shape', name: 'Hero Card', shapeId: 'sharp-rect',
        boxW: 560, boxH: 230, fillColor: '#111111', fillOpacity: 100, strokeColor: '#111111',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 22, y: -27, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.7, duration: 0.9, speed: 0.85,
        animations: [
          { id: 'hf3-hero-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-hero-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf3-hero', text: 'REVERSE ANY VIDEO',
        fontFamily: 'Geist', fontSize: 30, fontWeight: 800, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 22, y: -33, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-hero-txt-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-hero-txt-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-hero-sub', text: 'Remix any trending video',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 500, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 22, y: -28, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-hero-sub-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-hero-sub-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf3-hero-btn', type: 'shape', name: 'Reverse Button', shapeId: 'pill',
        boxW: 200, boxH: 52, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF',
        strokeWidth: 0, cornerRadius: 26, rotation: 0, animStyle: 'none',
        x: 10, y: -16, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.7, duration: 0.9, speed: 0.85,
        animations: [
          { id: 'hf3-hero-btn-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-hero-btn-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf3-hero-btn', text: 'Reverse a video →',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 700, color: '#18181B', align: 'left',
        lineHeight: 1.15, x: 10, y: -16, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-hero-btn-txt-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-hero-btn-txt-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-fx-head', text: 'Motion Effects',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 800, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 22, y: -2, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-fx-head-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-fx-head-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-fx-sub', text: 'Pick an effect and the assistant edits your footage like a pro.',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 500, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 22, y: 3, startTime: 0.7, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-fx-sub-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
          { id: 'hf3-fx-sub-out', label: 'Fade Out · Dive', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { opacity: 1 }, to: { opacity: 0 } },
        ],
      }),
      // ---- Thumbnail strip (0.7-3.9s) ----
      // Nine vertical cards in the window's grid row (base x = -26.75 + i*10.5,
      // pitch 10.5 stage-%). The "dive" (1.0-1.6s) is faked with a scale clip
      // (1 -> 1.93) + a move to the zoomed row (pitch 18 stage-%, centres
      // -34.4 + i*18, y -3.5) — the camera cannot zoom 2D overlays. Then the
      // strip scrolls left 100 stage-% (5.5 pitches; measured ~89 stage-%/s
      // at 2.0s, ~110 at 2.4s — linear fits the measured positions best),
      // blurs to 6 while accelerating left 15 more (2.7-3.1s), then fades
      // out under the fan (3.1-3.9s). Every clip keys x, y, scale and
      // opacity (and blur where it changes) — a clip that omits a key lets
      // it fall back to the static literal, which would hide the card.
      { id: 'shp-hf3-strip0', type: 'shape', name: 'Effect Card · Voice note', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#2E7D9E', fillOpacity: 100, strokeColor: '#2E7D9E', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -26.75, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s0-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -26.75, y: 14.6, opacity: 0 }, to: { x: -26.75, y: 14.6, opacity: 1 } },
        { id: 'hf3-s0-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: -26.75, y: 14.6, scale: 1, opacity: 1 }, to: { x: -34.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s0-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: -34.4, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -134.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s0-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -134.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -149.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s0-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -149.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -149.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip1', type: 'shape', name: 'Effect Card · Camcorder zoom', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#7A9B7A', fillOpacity: 100, strokeColor: '#7A9B7A', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -16.25, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s1-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -16.25, y: 14.6, opacity: 0 }, to: { x: -16.25, y: 14.6, opacity: 1 } },
        { id: 'hf3-s1-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: -16.25, y: 14.6, scale: 1, opacity: 1 }, to: { x: -16.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s1-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: -16.4, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -116.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s1-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -116.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -131.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s1-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -131.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -131.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip2', type: 'shape', name: 'Effect Card · Hand-grabbed paper title', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#C9A227', fillOpacity: 100, strokeColor: '#C9A227', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -5.75, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s2-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -5.75, y: 14.6, opacity: 0 }, to: { x: -5.75, y: 14.6, opacity: 1 } },
        { id: 'hf3-s2-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: -5.75, y: 14.6, scale: 1, opacity: 1 }, to: { x: 1.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s2-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 1.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -98.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s2-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -98.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -113.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s2-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -113.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -113.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip3', type: 'shape', name: 'Effect Card · Scrapbook sticker', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#8B7CB8', fillOpacity: 100, strokeColor: '#8B7CB8', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 4.75, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s3-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 4.75, y: 14.6, opacity: 0 }, to: { x: 4.75, y: 14.6, opacity: 1 } },
        { id: 'hf3-s3-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 4.75, y: 14.6, scale: 1, opacity: 1 }, to: { x: 19.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s3-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 19.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -80.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s3-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -80.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -95.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s3-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -95.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -95.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip4', type: 'shape', name: 'Effect Card · Ticking clock behind you', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#4A6B8A', fillOpacity: 100, strokeColor: '#4A6B8A', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 15.25, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s4-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 15.25, y: 14.6, opacity: 0 }, to: { x: 15.25, y: 14.6, opacity: 1 } },
        { id: 'hf3-s4-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 15.25, y: 14.6, scale: 1, opacity: 1 }, to: { x: 37.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s4-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 37.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -62.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s4-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -62.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -77.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s4-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -77.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -77.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip5', type: 'shape', name: 'Effect Card · Typed title in the room', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#B85C5C', fillOpacity: 100, strokeColor: '#B85C5C', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 25.75, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s5-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 25.75, y: 14.6, opacity: 0 }, to: { x: 25.75, y: 14.6, opacity: 1 } },
        { id: 'hf3-s5-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 25.75, y: 14.6, scale: 1, opacity: 1 }, to: { x: 55.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s5-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 55.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -44.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s5-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -44.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -59.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s5-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -59.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -59.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip6', type: 'shape', name: 'Effect Card · Body-throw title', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#5C8A6B', fillOpacity: 100, strokeColor: '#5C8A6B', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 36.25, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s6-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 36.25, y: 14.6, opacity: 0 }, to: { x: 36.25, y: 14.6, opacity: 1 } },
        { id: 'hf3-s6-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 36.25, y: 14.6, scale: 1, opacity: 1 }, to: { x: 73.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s6-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 73.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -26.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s6-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -26.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -41.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s6-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -41.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -41.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip7', type: 'shape', name: 'Effect Card · Glass chat counter', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#D9A441', fillOpacity: 100, strokeColor: '#34D399', strokeWidth: 3, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 46.75, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s7-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 46.75, y: 14.6, opacity: 0 }, to: { x: 46.75, y: 14.6, opacity: 1 } },
        { id: 'hf3-s7-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 46.75, y: 14.6, scale: 1, opacity: 1 }, to: { x: 91.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s7-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 91.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: -8.4, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s7-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -8.4, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -23.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s7-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -23.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -23.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      { id: 'shp-hf3-strip8', type: 'shape', name: 'Effect Card · Predictive cut', shapeId: 'sharp-rect', boxW: 145, boxH: 330, fillColor: '#3B3B3B', fillOpacity: 100, strokeColor: '#3B3B3B', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 57.25, y: 14.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 3.2, speed: 0.85, animations: [
        { id: 'hf3-s8-in', label: 'Fade In · Window', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 57.25, y: 14.6, opacity: 0 }, to: { x: 57.25, y: 14.6, opacity: 1 } },
        { id: 'hf3-s8-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 57.25, y: 14.6, scale: 1, opacity: 1 }, to: { x: 109.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s8-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 109.6, y: -3.5, scale: 1.93, opacity: 1 }, to: { x: 9.6, y: -3.5, scale: 1.93, opacity: 1 } },
        { id: 'hf3-s8-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: 9.6, y: -3.5, scale: 1.93, blur: 0, opacity: 1 }, to: { x: -5.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 } },
        { id: 'hf3-s8-out', label: 'Fade Out · Fan', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -5.4, y: -3.5, scale: 1.93, blur: 6, opacity: 1 }, to: { x: -5.4, y: -3.5, scale: 1.93, blur: 6, opacity: 0 } },
      ] },
      // Strip labels ride the same dive + scroll (scale 1.5, not 1.93 — the
      // reference labels stay ~20px at the zoomed framing), then fade out.
      makeTextOv({ id: 'txt-hf3-lab0', text: 'Voice note', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: -26.75, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l0-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l0-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: -26.75, y: 33, scale: 1, opacity: 1 }, to: { x: -34.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l0-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: -34.4, y: 33, scale: 1.5, opacity: 1 }, to: { x: -134.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l0-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -134.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -149.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l0-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -149.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -149.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab1', text: 'Camcorder zoom', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: -16.25, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l1-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l1-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: -16.25, y: 33, scale: 1, opacity: 1 }, to: { x: -16.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l1-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: -16.4, y: 33, scale: 1.5, opacity: 1 }, to: { x: -116.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l1-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -116.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -131.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l1-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -131.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -131.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab2', text: 'Hand-grabbed paper title', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: -5.75, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l2-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l2-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: -5.75, y: 33, scale: 1, opacity: 1 }, to: { x: 1.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l2-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 1.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: -98.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l2-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -98.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -113.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l2-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -113.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -113.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab3', text: 'Scrapbook sticker', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: 4.75, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l3-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l3-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 4.75, y: 33, scale: 1, opacity: 1 }, to: { x: 19.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l3-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 19.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: -80.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l3-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -80.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -95.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l3-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -95.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -95.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab4', text: 'Ticking clock behind you', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: 15.25, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l4-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l4-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 15.25, y: 33, scale: 1, opacity: 1 }, to: { x: 37.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l4-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 37.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: -62.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l4-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -62.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -77.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l4-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -77.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -77.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab5', text: 'Typed title in the room', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: 25.75, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l5-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l5-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 25.75, y: 33, scale: 1, opacity: 1 }, to: { x: 55.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l5-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 55.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: -44.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l5-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -44.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -59.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l5-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -59.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -59.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab6', text: 'Body-throw title', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: 36.25, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l6-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l6-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 36.25, y: 33, scale: 1, opacity: 1 }, to: { x: 73.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l6-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 73.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: -26.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l6-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -26.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -41.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l6-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -41.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -41.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab7', text: 'Glass chat counter', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: 46.75, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l7-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l7-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 46.75, y: 33, scale: 1, opacity: 1 }, to: { x: 91.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l7-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 91.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: -8.4, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l7-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: -8.4, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -23.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l7-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -23.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -23.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-hf3-lab8', text: 'Predictive cut', fontFamily: 'Geist', fontSize: 18, fontWeight: 500, color: '#D4D4D8', align: 'left', lineHeight: 1.15, x: 57.25, y: 33, startTime: 0.7, duration: 3.2, animation: 'none', kineticPreset: 'none', animations: [
        { id: 'hf3-l8-in', label: 'Fade In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        { id: 'hf3-l8-dive', label: 'Dive · Zoom In', startTime: 1.0, endTime: 1.6, easing: 'outCubic', from: { x: 57.25, y: 33, scale: 1, opacity: 1 }, to: { x: 109.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l8-scroll', label: 'Scroll Left', startTime: 1.6, endTime: 2.7, easing: 'linear', from: { x: 109.6, y: 33, scale: 1.5, opacity: 1 }, to: { x: 9.6, y: 33, scale: 1.5, opacity: 1 } },
        { id: 'hf3-l8-blur', label: 'Blur · Accelerate', startTime: 2.7, endTime: 3.1, easing: 'inCubic', from: { x: 9.6, y: 33, scale: 1.5, blur: 0, opacity: 1 }, to: { x: -5.4, y: 33, scale: 1.5, blur: 6, opacity: 1 } },
        { id: 'hf3-l8-out', label: 'Fade Out', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -5.4, y: 33, scale: 1.5, blur: 6, opacity: 1 }, to: { x: -5.4, y: 33, scale: 1.5, blur: 6, opacity: 0 } },
      ] }),
      // ---- Dot backgrounds (behind the cards) ----
      // Sparse clusters gather at the edges while the strip scrolls (1.8s),
      // then give way to the dense grid as the fan turns (5.0-6.5s). The
      // dense grid is sparse enough (gap 34, r 7) that the dark stage shows
      // through between the dots, like the reference halftone.
      {
        id: 'svg-hf3-dots-sparse', type: 'svg', name: 'Dot Clusters', svgXml: dotClustersSvg(7, 42),
        boxW: 1780, boxH: 1000, color: '#34D399', accentColor: '#F4F4F5', overrideColor: false,
        strokeWidth: 0, animStyle: 'none', rotation: 0,
        x: 0, y: 0, scale: 1, opacity: 0.8, behind: false, hidden: false, shadow: false,
        startTime: 1.8, duration: 4.7, speed: 1,
        animations: [
          { id: 'hf3-dots-sparse-in', label: 'Fade In', startTime: 1.8, endTime: 2.5, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 0.8 } },
          { id: 'hf3-dots-sparse-out', label: 'Fade Out · Dense Grid', startTime: 5.0, endTime: 6.5, easing: 'outCubic', from: { opacity: 0.8 }, to: { opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf3-dots-dense', type: 'svg', name: 'Dot Grid', svgXml: dotGridSvg(20, 8.5, '#10B981', 1280, 720, { xMax: 0.45, yMin: 0.45, p: 0.85, seed: 11 }),
        boxW: 1780, boxH: 1000, color: '#10B981', accentColor: '#10B981', overrideColor: false,
        strokeWidth: 0, animStyle: 'none', rotation: 0,
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 5.0, duration: 3.0, speed: 1,
        animations: [
          { id: 'hf3-dots-dense-in', label: 'Fill In', startTime: 5.0, endTime: 6.5, easing: 'outCubic', from: { opacity: 0 }, to: { opacity: 1 } },
        ],
      },
      // ---- Fan cards (3.1-7.6s) ----
      // Screen-space poses from frame 0046 (fan) and 0071 (rotated fan):
      // stage % = frame % - 50. Overlay clips cannot key rotation, so each
      // card's tilt is its fan-pose tilt and the fan-out crossfades under
      // the blur: the strip fades out 3.1-3.9s while the fan resolves out of
      // blur 6->0 at its arc poses. Then each card drifts ~2 positions
      // rightward along the arc (3.9-7.2s, linear) and the fan collapses
      // 7.2-7.6s. The two rightmost cards exit first (fade 6.5-7.2s); the
      // hook card enters from the left (fade 3.9-4.6s).
      { id: 'shp-hf3-fan0', type: 'shape', name: 'Fan Card · Hook', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#1E40AF', fillOpacity: 100, strokeColor: '#1E40AF', strokeWidth: 0, cornerRadius: 10, rotation: -35, animStyle: 'none', x: -58, y: 30, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.9, duration: 3.7, speed: 0.85, animations: [
        { id: 'hf3-f0-in', label: 'Resolve · Enter Left', startTime: 3.9, endTime: 4.6, easing: 'outCubic', from: { x: -58, y: 30, scale: 0.7, blur: 6, opacity: 0 }, to: { x: -58, y: 30, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f0-drift', label: 'Drift Along Arc', startTime: 4.6, endTime: 7.2, easing: 'linear', from: { x: -58, y: 30, scale: 1, blur: 0, opacity: 1 }, to: { x: -32.4, y: 5.6, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f0-out', label: 'Collapse', startTime: 7.2, endTime: 7.6, easing: 'inCubic', from: { x: -32.4, y: 5.6, scale: 1, blur: 0, opacity: 1 }, to: { x: -32.4, y: 35.6, scale: 0.3, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan1', type: 'shape', name: 'Fan Card · Boring intros', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#C9A227', fillOpacity: 100, strokeColor: '#C9A227', strokeWidth: 0, cornerRadius: 10, rotation: -28, animStyle: 'none', x: -42.2, y: 16.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.5, speed: 0.85, animations: [
        { id: 'hf3-f1-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -42.2, y: 16.7, scale: 0.7, blur: 6, opacity: 0 }, to: { x: -42.2, y: 16.7, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f1-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 7.2, easing: 'linear', from: { x: -42.2, y: 16.7, scale: 1, blur: 0, opacity: 1 }, to: { x: -19.9, y: 2.8, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f1-out', label: 'Collapse', startTime: 7.2, endTime: 7.6, easing: 'inCubic', from: { x: -19.9, y: 2.8, scale: 1, blur: 0, opacity: 1 }, to: { x: -19.9, y: 32.8, scale: 0.3, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan2', type: 'shape', name: 'Fan Card · Dark Blue Man', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#2E7D9E', fillOpacity: 100, strokeColor: '#2E7D9E', strokeWidth: 0, cornerRadius: 10, rotation: -15, animStyle: 'none', x: -32.4, y: 5.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.5, speed: 0.85, animations: [
        { id: 'hf3-f2-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -32.4, y: 5.6, scale: 0.7, blur: 6, opacity: 0 }, to: { x: -32.4, y: 5.6, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f2-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 7.2, easing: 'linear', from: { x: -32.4, y: 5.6, scale: 1, blur: 0, opacity: 1 }, to: { x: -6.25, y: 2.8, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f2-out', label: 'Collapse', startTime: 7.2, endTime: 7.6, easing: 'inCubic', from: { x: -6.25, y: 2.8, scale: 1, blur: 0, opacity: 1 }, to: { x: -6.25, y: 32.8, scale: 0.3, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan3', type: 'shape', name: 'Fan Card · Pink Woman', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#D8A7B1', fillOpacity: 100, strokeColor: '#D8A7B1', strokeWidth: 0, cornerRadius: 10, rotation: -5, animStyle: 'none', x: -19.9, y: 2.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.5, speed: 0.85, animations: [
        { id: 'hf3-f3-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -19.9, y: 2.8, scale: 0.7, blur: 6, opacity: 0 }, to: { x: -19.9, y: 2.8, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f3-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 7.2, easing: 'linear', from: { x: -19.9, y: 2.8, scale: 1, blur: 0, opacity: 1 }, to: { x: 8.6, y: 5.6, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f3-out', label: 'Collapse', startTime: 7.2, endTime: 7.6, easing: 'inCubic', from: { x: 8.6, y: 5.6, scale: 1, blur: 0, opacity: 1 }, to: { x: 8.6, y: 35.6, scale: 0.3, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan4', type: 'shape', name: 'Fan Card · I Posted', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#E8DCC8', fillOpacity: 100, strokeColor: '#E8DCC8', strokeWidth: 0, cornerRadius: 10, rotation: 5, animStyle: 'none', x: -6.25, y: 2.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.5, speed: 0.85, animations: [
        { id: 'hf3-f4-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: -6.25, y: 2.8, scale: 0.7, blur: 6, opacity: 0 }, to: { x: -6.25, y: 2.8, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f4-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 7.2, easing: 'linear', from: { x: -6.25, y: 2.8, scale: 1, blur: 0, opacity: 1 }, to: { x: 24.2, y: 12.5, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f4-out', label: 'Collapse', startTime: 7.2, endTime: 7.6, easing: 'inCubic', from: { x: 24.2, y: 12.5, scale: 1, blur: 0, opacity: 1 }, to: { x: 24.2, y: 42.5, scale: 0.3, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan5', type: 'shape', name: 'Fan Card · Red-Haired Woman', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#C9B8A3', fillOpacity: 100, strokeColor: '#C9B8A3', strokeWidth: 0, cornerRadius: 10, rotation: 15, animStyle: 'none', x: 8.6, y: 5.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.5, speed: 0.85, animations: [
        { id: 'hf3-f5-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: 8.6, y: 5.6, scale: 0.7, blur: 6, opacity: 0 }, to: { x: 8.6, y: 5.6, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f5-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 7.2, easing: 'linear', from: { x: 8.6, y: 5.6, scale: 1, blur: 0, opacity: 1 }, to: { x: 42.2, y: 26.4, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f5-out', label: 'Collapse', startTime: 7.2, endTime: 7.6, easing: 'inCubic', from: { x: 42.2, y: 26.4, scale: 1, blur: 0, opacity: 1 }, to: { x: 42.2, y: 56.4, scale: 0.3, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan6', type: 'shape', name: 'Fan Card · Dark Blue Man 2', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#3B4A5C', fillOpacity: 100, strokeColor: '#3B4A5C', strokeWidth: 0, cornerRadius: 10, rotation: 25, animStyle: 'none', x: 24.2, y: 12.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.1, speed: 0.85, animations: [
        { id: 'hf3-f6-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: 24.2, y: 12.5, scale: 0.7, blur: 6, opacity: 0 }, to: { x: 24.2, y: 12.5, scale: 1, blur: 0, opacity: 1 } },
        // Drift stops at 6.5s (pose 50.8, 26.3 = 78.8% of the way to P8), then
        // the fade-out continues the same line to P8 while fading to 0 —
        // the two clips must be sequential, never overlapping, or the later
        // clip would reset x/y to the base pose.
        { id: 'hf3-f6-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 6.5, easing: 'linear', from: { x: 24.2, y: 12.5, scale: 1, blur: 0, opacity: 1 }, to: { x: 50.8, y: 26.3, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f6-out', label: 'Exit Right · Fade', startTime: 6.5, endTime: 7.2, easing: 'outCubic', from: { x: 50.8, y: 26.3, scale: 1, blur: 0, opacity: 1 }, to: { x: 58, y: 30, scale: 1, blur: 0, opacity: 0 } },
      ] },
      { id: 'shp-hf3-fan7', type: 'shape', name: 'Fan Card · White Sliver', shapeId: 'sharp-rect', boxW: 278, boxH: 556, fillColor: '#F4F4F5', fillOpacity: 100, strokeColor: '#F4F4F5', strokeWidth: 0, cornerRadius: 10, rotation: 35, animStyle: 'none', x: 42.2, y: 26.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.1, duration: 4.1, speed: 0.85, animations: [
        { id: 'hf3-f7-in', label: 'Resolve From Blur', startTime: 3.1, endTime: 3.9, easing: 'outCubic', from: { x: 42.2, y: 26.4, scale: 0.7, blur: 6, opacity: 0 }, to: { x: 42.2, y: 26.4, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f7-drift', label: 'Drift Along Arc', startTime: 3.9, endTime: 6.5, easing: 'linear', from: { x: 42.2, y: 26.4, scale: 1, blur: 0, opacity: 1 }, to: { x: 65.7, y: 33.2, scale: 1, blur: 0, opacity: 1 } },
        { id: 'hf3-f7-out', label: 'Exit Right · Fade', startTime: 6.5, endTime: 7.2, easing: 'outCubic', from: { x: 65.7, y: 33.2, scale: 1, blur: 0, opacity: 1 }, to: { x: 72, y: 35, scale: 1, blur: 0, opacity: 0 } },
      ] },
      // ---- "100+ effects" title ----
      makeTextOv({
        id: 'txt-hf3-title', text: '100+ effects',
        fontFamily: 'Archivo', fontSize: 144, fontWeight: 900, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 0, y: -37.5, startTime: 3.9, duration: 3.6,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-title-in', label: 'Pop In', startTime: 3.9, endTime: 4.2, easing: 'outBack', from: { x: 0, y: -37.5, scale: 0.8, opacity: 0 }, to: { x: 0, y: -37.5, scale: 1, opacity: 1 } },
          { id: 'hf3-title-out', label: 'Fade Out', startTime: 7.2, endTime: 7.5, easing: 'outCubic', from: { x: 0, y: -37.5, scale: 1, opacity: 1 }, to: { x: 0, y: -37.5, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- Viral card (7.2-8.0s) ----
      // Rises out of the collapsing fan to the centre of the dense dot grid.
      // The portrait is a minimal placeholder (head + shoulders) — the user
      // swaps in a real screenshot.
      {
        id: 'shp-hf3-viral', type: 'shape', name: 'Viral Card', shapeId: 'sharp-rect',
        boxW: 417, boxH: 667, fillColor: '#1E40AF', fillOpacity: 100, strokeColor: '#1E40AF',
        strokeWidth: 0, cornerRadius: 14, rotation: 0, animStyle: 'none',
        x: -6.25, y: -12.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 7.2, duration: 0.8, speed: 0.85,
        animations: [
          { id: 'hf3-viral-in', label: 'Rise to Centre', startTime: 7.2, endTime: 7.9, easing: 'outBack', from: { x: -6.25, y: -6.25, scale: 0.3, opacity: 0 }, to: { x: -6.25, y: -12.5, scale: 1, opacity: 1 } },
        ],
      },
      { id: 'shp-hf3-viral-head', type: 'shape', name: 'Viral Portrait · Head', shapeId: 'circle', boxW: 125, boxH: 125, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -6.25, y: -22.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.2, duration: 0.8, speed: 1, animations: [
        { id: 'hf3-viral-head-in', label: 'Rise to Centre', startTime: 7.2, endTime: 7.9, easing: 'outBack', from: { x: -6.25, y: -15.95, scale: 0.3, opacity: 0 }, to: { x: -6.25, y: -22.2, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf3-viral-body', type: 'shape', name: 'Viral Portrait · Shoulders', shapeId: 'pill', boxW: 278, boxH: 153, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -6.25, y: 5.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.2, duration: 0.8, speed: 1, animations: [
        { id: 'hf3-viral-body-in', label: 'Rise to Centre', startTime: 7.2, endTime: 7.9, easing: 'outBack', from: { x: -6.25, y: 11.85, scale: 0.3, opacity: 0 }, to: { x: -6.25, y: 5.6, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-hf3-viral-go', text: 'go',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 600, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -6.25, y: -42, startTime: 7.2, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-viral-go-in', label: 'Rise to Centre', startTime: 7.2, endTime: 7.9, easing: 'outBack', from: { x: -6.25, y: -35.75, scale: 0.3, opacity: 0 }, to: { x: -6.25, y: -42, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf3-viral-viral', text: 'viral',
        fontFamily: 'Geist', fontSize: 64, fontWeight: 800, color: '#34D399', align: 'left',
        lineHeight: 1.15, x: -6.25, y: -37.5, startTime: 7.2, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf3-viral-viral-in', label: 'Rise to Centre', startTime: 7.2, endTime: 7.9, easing: 'outBack', from: { x: -6.25, y: -31.25, scale: 0.3, opacity: 0 }, to: { x: -6.25, y: -37.5, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- Cursor (1.2-2.7s) ----
      // The big white arrow rides the hovered strip card (frames 0013/0017/
      // 0021/0025), then fades out as the strip accelerates into the blur.
      // Positions are screen-space (frame % - 50).
      {
        id: 'svg-hf3-cursor', type: 'svg', name: 'Cursor',
        svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><path d="M6 2 L50 32 L32 38 L42 62 L33 66 L23 42 L6 56 Z" fill="#FFFFFF" stroke="#111111" stroke-width="2" stroke-linejoin="round"/></svg>',
        boxW: 80, boxH: 80, color: '#FFFFFF', accentColor: '#111111', overrideColor: false,
        strokeWidth: 2.2, animStyle: 'none', rotation: 0,
        x: -19.5, y: 4.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.2, duration: 1.5, speed: 1,
        animations: [
          { id: 'hf3-cursor-1', label: 'Track Card', startTime: 1.2, endTime: 2.0, easing: 'linear', from: { x: -19.5, y: 4.2 }, to: { x: 6.25, y: 2.8 } },
          { id: 'hf3-cursor-2', label: 'Track Card', startTime: 2.0, endTime: 2.5, easing: 'linear', from: { x: 6.25, y: 2.8 }, to: { x: 18.75, y: 4.2 } },
          { id: 'hf3-cursor-out', label: 'Fade Out · Blur', startTime: 2.5, endTime: 2.7, easing: 'outCubic', from: { x: 18.75, y: 4.2, opacity: 1 }, to: { x: 18.75, y: 4.2, opacity: 0 } },
        ],
      },
    ],
  },
  // ---- Plan 2, video #4 Scene 4 "Generate · Bloom · Three Cards" (20.5-29.9s) ----
  // Screen-space (Scene 3): no camera clips; every pose is stage % = frame %.
  // The viral card + dot grid dissolve into the desktop "Apply edits" editor;
  // the cursor drags a clip into the preview; the prompt screen generates a
  // Venn flower that blooms, turns (3 crossfaded rotation variants — clips
  // cannot key rotation), resolves into an emblem, splits into orbs; an
  // "okay" card rises over a gradient; two more cards slide in to form a
  // 3-card row; a green frame appears and the composition shrinks to a
  // centred card. Spec: .reanimate/hyperframes-ad/scene4-spec.md. All copy
  // is generic ("DemoPage", "Studio Assistant", "Motion Effects") — the
  // product UI stays free of the source's identity.
  {
    id: 'full-clone-generate-bloom-cards',
    name: 'Generate · Bloom · Three Cards',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Pan', 'Multi-anim'],
    popular: true,
    badge: '9.4s · Editable',
    duration: 9.4,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#1A1A1A', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Viral card + dot grid (Scene 3's end state, dissolving) ----
      {
        id: 'svg-hf4-grid', type: 'svg', name: 'Dot Grid · Dissolving', svgXml: dotGridSvg(68, 14, '#10B981'),
        boxW: 1780, boxH: 1000, color: '#10B981', accentColor: '#10B981', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf4-grid-out', label: 'Dissolve', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1.1, opacity: 0 } },
        ],
      },
      {
        id: 'shp-hf4-viral', type: 'shape', name: 'Viral Card · Leaving', shapeId: 'sharp-rect',
        boxW: 417, boxH: 667, fillColor: '#1E40AF', fillOpacity: 100, strokeColor: '#1E40AF',
        strokeWidth: 0, cornerRadius: 14, rotation: 0, animStyle: 'none',
        x: -6.25, y: -12.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 0.4, speed: 0.85,
        animations: [
          { id: 'hf4-viral-out', label: 'Dissolve', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -6.25, y: -12.5, scale: 1, opacity: 1 }, to: { x: -6.25, y: -12.5, scale: 1.1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf4-viral-head', type: 'shape', name: 'Viral Portrait · Head · Leaving', shapeId: 'circle', boxW: 125, boxH: 125, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -6.25, y: -22.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.4, speed: 1, animations: [
        { id: 'hf4-viral-head-out', label: 'Dissolve', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -6.25, y: -22.2, scale: 1, opacity: 1 }, to: { x: -6.25, y: -22.2, scale: 1.1, opacity: 0 } },
      ] },
      { id: 'shp-hf4-viral-body', type: 'shape', name: 'Viral Portrait · Shoulders · Leaving', shapeId: 'pill', boxW: 278, boxH: 153, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -6.25, y: 5.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.4, speed: 1, animations: [
        { id: 'hf4-viral-body-out', label: 'Dissolve', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -6.25, y: 5.6, scale: 1, opacity: 1 }, to: { x: -6.25, y: 5.6, scale: 1.1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf4-viral-go', text: 'go',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 600, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -6.25, y: -42, startTime: 0, duration: 0.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-viral-go-out', label: 'Dissolve', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -6.25, y: -42, scale: 1, opacity: 1 }, to: { x: -6.25, y: -42, scale: 1.1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf4-viral-viral', text: 'viral',
        fontFamily: 'Geist', fontSize: 64, fontWeight: 800, color: '#34D399', align: 'left',
        lineHeight: 1.15, x: -6.25, y: -37.5, startTime: 0, duration: 0.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-viral-viral-out', label: 'Dissolve', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -6.25, y: -37.5, scale: 1, opacity: 1 }, to: { x: -6.25, y: -37.5, scale: 1.1, opacity: 0 } },
        ],
      }),
      // ---- Editor window (0.2-3.4s) ----
      // Layout from reference frame 0011: top bar, sidebar, centre "Apply
      // edits" panel, right drop zone + prompt box + Continue button. Every
      // part carries the same edInOut slide+fade so the window moves as one.
      {
        id: 'shp-hf4-ed-window', type: 'shape', name: 'Editor · Window', shapeId: 'sharp-rect',
        boxW: 1700, boxH: 980, fillColor: '#1E1E1E', fillOpacity: 100, strokeColor: '#1E1E1E',
        strokeWidth: 0, cornerRadius: 16, rotation: 0, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-window', 0, 0),
      },
      makeTextOv({
        id: 'txt-hf4-ed-logo', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 24, fontWeight: 800, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -39.8, y: -46.5, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-logo', -39.8, -46.5),
      }),
      makeTextOv({
        id: 'txt-hf4-ed-tab1', text: 'Motion Effects',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 600, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 18, y: -46.5, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-tab1', 18, -46.5),
      }),
      makeTextOv({
        id: 'txt-hf4-ed-tab2', text: 'Effects Lab',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 28, y: -46.5, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-tab2', 28, -46.5),
      }),
      makeTextOv({
        id: 'txt-hf4-ed-tab3', text: 'Viral Lab',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 37, y: -46.5, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-tab3', 37, -46.5),
      }),
      {
        id: 'shp-hf4-ed-sidebar', type: 'shape', name: 'Editor · Sidebar', shapeId: 'sharp-rect',
        boxW: 230, boxH: 890, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -38.1, y: 2.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-sidebar', -38.1, 2.1),
      },
      makeTextOv({
        id: 'txt-hf4-ed-sidebar', text: 'Home\nCreative DNA\nProjects\nLaunch film\nEffects test\nAll projects\n\nTeam space\nFree\nSettings\nJake Moran',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'left',
        lineHeight: 1.9, x: -38.1, y: 2.1, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-sidebar-txt', -38.1, 2.1),
      }),
      {
        id: 'shp-hf4-ed-centre', type: 'shape', name: 'Editor · Centre Panel', shapeId: 'sharp-rect',
        boxW: 430, boxH: 890, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -18.4, y: 2.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-centre', -18.4, 2.1),
      },
      makeTextOv({
        id: 'txt-hf4-ed-heading', text: '< Home / Apply edits',
        fontFamily: 'Geist', fontSize: 22, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -18.4, y: -38.9, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-heading', -18.4, -38.9),
      }),
      {
        id: 'shp-hf4-ed-orig', type: 'shape', name: 'Editor · ORIGINAL Card', shapeId: 'sharp-rect',
        boxW: 146, boxH: 348, fillColor: '#2E7D9E', fillOpacity: 100, strokeColor: '#2E7D9E',
        strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none',
        x: -24.1, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-orig', -24.1, 0.7),
      },
      makeTextOv({
        id: 'txt-hf4-ed-orig', text: 'ORIGINAL',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -24.1, y: 15, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-orig-txt', -24.1, 15),
      }),
      {
        id: 'shp-hf4-ed-yours', type: 'shape', name: 'Editor · YOURS Card', shapeId: 'sharp-rect',
        boxW: 146, boxH: 348, fillColor: '#1E40AF', fillOpacity: 100, strokeColor: '#1E40AF',
        strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none',
        x: -13.9, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-yours', -13.9, 0.7),
      },
      makeTextOv({
        id: 'txt-hf4-ed-yours-top', text: "and it's",
        fontFamily: 'Geist', fontSize: 14, fontWeight: 400, color: '#FFFFFF', align: 'left', italic: true,
        lineHeight: 1.15, x: -13.9, y: -18, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-yours-top', -13.9, -18),
      }),
      makeTextOv({
        id: 'txt-hf4-ed-yours', text: 'YOURS',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#34D399', align: 'left',
        lineHeight: 1.15, x: -13.9, y: 15, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-yours-txt', -13.9, 15),
      }),
      makeTextOv({
        id: 'txt-hf4-ed-arrow', text: '→',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -18.75, y: 0, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-arrow', -18.75, 0),
      }),
      {
        id: 'shp-hf4-ed-pick', type: 'shape', name: 'Editor · Pick Effect Pill', shapeId: 'pill',
        boxW: 340, boxH: 56, fillColor: '#333333', fillOpacity: 100, strokeColor: '#333333',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: -18.4, y: 38.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-pick', -18.4, 38.2),
      },
      makeTextOv({
        id: 'txt-hf4-ed-pick', text: 'Pick a different effect',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 500, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -18.4, y: 38.2, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-pick-txt', -18.4, 38.2),
      }),
      {
        id: 'shp-hf4-ed-drop', type: 'shape', name: 'Editor · Drop Zone', shapeId: 'sharp-rect',
        boxW: 772, boxH: 550, fillColor: '#242424', fillOpacity: 100, strokeColor: '#555555',
        strokeWidth: 2, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 18.5, y: -12.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-drop', 18.5, -12.2),
      },
      makeTextOv({
        id: 'txt-hf4-ed-drop', text: 'Drop your footage',
        fontFamily: 'Geist', fontSize: 24, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 18.5, y: -13.9, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-drop-txt', 18.5, -13.9),
      }),
      makeTextOv({
        id: 'txt-hf4-ed-drop-sub', text: "The edits land on it. Pick the part to edit once it's in.",
        fontFamily: 'Geist', fontSize: 14, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 18.5, y: -9.7, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-drop-sub', 18.5, -9.7),
      }),
      {
        id: 'shp-hf4-ed-browse', type: 'shape', name: 'Editor · Browse Files Pill', shapeId: 'pill',
        boxW: 222, boxH: 61, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: 18.5, y: -3.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-browse', 18.5, -3.5),
      },
      makeTextOv({
        id: 'txt-hf4-ed-browse', text: 'Browse files',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 600, color: '#111111', align: 'left',autoContrast: false,
        
        lineHeight: 1.15, x: 18.5, y: -3.5, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-browse-txt', 18.5, -3.5),
      }),
      {
        id: 'shp-hf4-ed-prompt', type: 'shape', name: 'Editor · Prompt Box', shapeId: 'sharp-rect',
        boxW: 772, boxH: 195, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 18.5, y: 26.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-prompt', 18.5, 26.4),
      },
      makeTextOv({
        id: 'txt-hf4-ed-prompt', text: 'Tell Studio what you have in mind...',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 18.5, y: 20.1, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-prompt-txt', 18.5, 20.1),
      }),
      {
        id: 'shp-hf4-ed-add', type: 'shape', name: 'Editor · Add Chip', shapeId: 'pill',
        boxW: 125, boxH: 47, fillColor: '#333333', fillOpacity: 100, strokeColor: '#333333',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: -0.6, y: 31.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-add', -0.6, 31.9),
      },
      makeTextOv({
        id: 'txt-hf4-ed-add', text: '+ Add',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 500, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -0.6, y: 31.9, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-add-txt', -0.6, 31.9),
      }),
      {
        id: 'shp-hf4-ed-budget', type: 'shape', name: 'Editor · Budget Chip', shapeId: 'pill',
        boxW: 153, boxH: 47, fillColor: '#333333', fillOpacity: 100, strokeColor: '#333333',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: 6.1, y: 31.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-budget', 6.1, 31.9),
      },
      makeTextOv({
        id: 'txt-hf4-ed-budget', text: 'Budget',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 500, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 6.1, y: 31.9, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-budget-txt', 6.1, 31.9),
      }),
      {
        id: 'shp-hf4-ed-continue', type: 'shape', name: 'Editor · Continue Button', shapeId: 'sharp-rect',
        boxW: 842, boxH: 63, fillColor: '#34D399', fillOpacity: 100, strokeColor: '#34D399',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 18.5, y: 42.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 3.2, speed: 1,
        animations: edInOut('hf4-ed-continue', 18.5, 42.6),
      },
      makeTextOv({
        id: 'txt-hf4-ed-continue', text: 'Continue',
        fontFamily: 'Geist', fontSize: 18, fontWeight: 700, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 18.5, y: 42.6, startTime: 0.2, duration: 3.2,
        animation: 'none', kineticPreset: 'none',
        animations: edInOut('hf4-ed-continue-txt', 18.5, 42.6),
      }),
      // ---- Cursor + dragged clip (0.8-3.4s) ----
      // The cursor appears bottom-right, drags a small clip into the drop
      // zone (it grows to fill it), then moves down to Continue.
      {
        id: 'svg-hf4-cursor', type: 'svg', name: 'Cursor', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><path d="M6 2 L50 32 L32 38 L42 62 L33 66 L23 42 L6 56 Z" fill="#FFFFFF" stroke="#111111" stroke-width="3"/></svg>',
        boxW: 80, boxH: 107, color: '#FFFFFF', accentColor: '#111111', overrideColor: false, animStyle: 'none',
        x: 40, y: 36, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.8, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf4-cursor-in', label: 'Fade In', startTime: 0.8, endTime: 1.0, easing: 'outCubic', from: { x: 40, y: 36, scale: 1, opacity: 0 }, to: { x: 40, y: 36, scale: 1, opacity: 1 } },
          { id: 'hf4-cursor-drag', label: 'Drag to Preview', startTime: 1.2, endTime: 2.3, easing: 'linear', from: { x: 40, y: 36, scale: 1, opacity: 1 }, to: { x: 18.5, y: -12.5, scale: 1, opacity: 1 } },
          { id: 'hf4-cursor-down', label: 'Move to Continue', startTime: 2.3, endTime: 3.1, easing: 'linear', from: { x: 18.5, y: -12.5, scale: 1, opacity: 1 }, to: { x: 18.5, y: 42.6, scale: 1, opacity: 1 } },
          { id: 'hf4-cursor-out', label: 'Fade Out', startTime: 3.1, endTime: 3.2, easing: 'outCubic', from: { x: 18.5, y: 42.6, scale: 1, opacity: 1 }, to: { x: 18.5, y: 42.6, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'shp-hf4-drag', type: 'shape', name: 'Dragged Clip', shapeId: 'sharp-rect',
        boxW: 417, boxH: 626, fillColor: '#D9A441', fillOpacity: 100, strokeColor: '#D9A441',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 40, y: 36, scale: 0.2, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.2, duration: 2.2, speed: 0.85,
        animations: [
          { id: 'hf4-drag-in', label: 'Drag + Grow', startTime: 1.2, endTime: 2.3, easing: 'outCubic', from: { x: 40, y: 36, scale: 0.2, opacity: 0 }, to: { x: 18.5, y: -12.5, scale: 1, opacity: 1 } },
          { id: 'hf4-drag-out', label: 'Fade Out · Editor', startTime: 3.1, endTime: 3.4, easing: 'inCubic', from: { x: 18.5, y: -12.5, scale: 1, opacity: 1, blur: 0 }, to: { x: 12.5, y: -12.5, scale: 1, opacity: 0, blur: 4 } },
        ],
      },
      { id: 'shp-hf4-drag-play', type: 'shape', name: 'Dragged Clip · Play Dot', shapeId: 'circle', boxW: 84, boxH: 84, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 40, y: 36, scale: 0.2, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.2, duration: 2.2, speed: 1, animations: [
        { id: 'hf4-drag-play-in', label: 'Drag + Grow', startTime: 1.2, endTime: 2.3, easing: 'outCubic', from: { x: 40, y: 36, scale: 0.2, opacity: 0 }, to: { x: 18.5, y: -12.5, scale: 1, opacity: 1 } },
        { id: 'hf4-drag-play-out', label: 'Fade Out · Editor', startTime: 3.1, endTime: 3.4, easing: 'inCubic', from: { x: 18.5, y: -12.5, scale: 1, opacity: 1, blur: 0 }, to: { x: 12.5, y: -12.5, scale: 1, opacity: 0, blur: 4 } },
      ] },
      // ---- Prompt screen (3.2-4.5s) ----
      // Centred prompt box + Generate button; the flower blooms over it.
      {
        id: 'shp-hf4-prompt-box', type: 'shape', name: 'Prompt · Box', shapeId: 'sharp-rect',
        boxW: 973, boxH: 222, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 0, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.2, duration: 0.8, speed: 1,
        animations: [
          { id: 'hf4-prompt-box-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 0 }, to: { x: 0, y: -8, scale: 1, opacity: 1 } },
          { id: 'hf4-prompt-box-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 1 }, to: { x: 0, y: -8, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf4-prompt', text: 'Tell Studio what you have in mind...',
        fontFamily: 'Geist', fontSize: 18, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 0, y: -14, startTime: 3.2, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-prompt-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: 0, y: -14, scale: 1, opacity: 0 }, to: { x: 0, y: -14, scale: 1, opacity: 1 } },
          { id: 'hf4-prompt-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: 0, y: -14, scale: 1, opacity: 1 }, to: { x: 0, y: -14, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf4-prompt-add', type: 'shape', name: 'Prompt · Add Chip', shapeId: 'pill',
        boxW: 125, boxH: 47, fillColor: '#333333', fillOpacity: 100, strokeColor: '#333333',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: -8, y: 2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.2, duration: 0.8, speed: 1,
        animations: [
          { id: 'hf4-prompt-add-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: -8, y: 2, scale: 1, opacity: 0 }, to: { x: -8, y: 2, scale: 1, opacity: 1 } },
          { id: 'hf4-prompt-add-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: -8, y: 2, scale: 1, opacity: 1 }, to: { x: -8, y: 2, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf4-prompt-add', text: '+ Add',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 500, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -8, y: 2, startTime: 3.2, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-prompt-add-txt-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: -8, y: 2, scale: 1, opacity: 0 }, to: { x: -8, y: 2, scale: 1, opacity: 1 } },
          { id: 'hf4-prompt-add-txt-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: -8, y: 2, scale: 1, opacity: 1 }, to: { x: -8, y: 2, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf4-prompt-budget', type: 'shape', name: 'Prompt · Budget Chip', shapeId: 'pill',
        boxW: 153, boxH: 47, fillColor: '#333333', fillOpacity: 100, strokeColor: '#333333',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: 2, y: 2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.2, duration: 0.8, speed: 1,
        animations: [
          { id: 'hf4-prompt-budget-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: 2, y: 2, scale: 1, opacity: 0 }, to: { x: 2, y: 2, scale: 1, opacity: 1 } },
          { id: 'hf4-prompt-budget-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: 2, y: 2, scale: 1, opacity: 1 }, to: { x: 2, y: 2, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf4-prompt-budget', text: 'Budget',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 500, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 2, y: 2, startTime: 3.2, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-prompt-budget-txt-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: 2, y: 2, scale: 1, opacity: 0 }, to: { x: 2, y: 2, scale: 1, opacity: 1 } },
          { id: 'hf4-prompt-budget-txt-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: 2, y: 2, scale: 1, opacity: 1 }, to: { x: 2, y: 2, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf4-generate', type: 'shape', name: 'Prompt · Generate Button', shapeId: 'sharp-rect',
        boxW: 973, boxH: 78, fillColor: '#34D399', fillOpacity: 100, strokeColor: '#34D399',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 0, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.2, duration: 0.8, speed: 1,
        animations: [
          { id: 'hf4-generate-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: 0, y: 12, scale: 1, opacity: 0 }, to: { x: 0, y: 12, scale: 1, opacity: 1 } },
          { id: 'hf4-generate-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: 0, y: 12, scale: 1, opacity: 1 }, to: { x: 0, y: 12, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf4-generate', text: 'Generate',
        fontFamily: 'Geist', fontSize: 20, fontWeight: 700, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 0, y: 12, startTime: 3.2, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-generate-txt-in', label: 'Fade In', startTime: 3.2, endTime: 3.5, easing: 'outCubic', from: { x: 0, y: 12, scale: 1, opacity: 0 }, to: { x: 0, y: 12, scale: 1, opacity: 1 } },
          { id: 'hf4-generate-txt-out', label: 'Fade Out · Bloom', startTime: 3.7, endTime: 4.0, easing: 'outCubic', from: { x: 0, y: 12, scale: 1, opacity: 1 }, to: { x: 0, y: 12, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- Gradient backgrounds (4.0-9.4s): the ref gradient ROTATES hues
      // over time, so three crossfading gradients approximate it (measured
      // from ref frames 0251/0257/0265): A mint-top/pink/dark (4.5), B
      // green-top/purple-bottom (5.1), C purple/pink/green (5.9-7.4, the
      // held state). All three sit BEFORE the flowers in the array so they
      // paint UNDER them — the old single gradient sat after the emblem and
      // covered the flower + emblem almost completely (re-verification
      // finding, 3 Dec 2026). C shrinks with the composition at the end. ----
      {
        id: 'svg-hf4-gradient-a', type: 'svg', name: 'Gradient A · Mint/Pink/Dark', svgXml: gradientBgSvg(1280, 720, ['#A4E9D1', '#E360A2', '#3D0422']),
        boxW: 1780, boxH: 1000, color: '#A4E9D1', accentColor: '#3D0422', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.8, duration: 1.6, speed: 1,
        animations: [
          { id: 'hf4-gradient-a-in', label: 'Fade In', startTime: 3.8, endTime: 4.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-gradient-a-out', label: 'Fade Out · B', startTime: 4.9, endTime: 5.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf4-gradient-b', type: 'svg', name: 'Gradient B · Green/Purple', svgXml: gradientBgSvg(1280, 720, ['#66B854', '#43706D', '#AD39AF']),
        boxW: 1780, boxH: 1000, color: '#66B854', accentColor: '#AD39AF', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.8, duration: 1.4, speed: 1,
        animations: [
          { id: 'hf4-gradient-b-in', label: 'Fade In', startTime: 4.8, endTime: 5.1, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-gradient-b-out', label: 'Fade Out · C', startTime: 5.6, endTime: 6.0, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf4-gradient-c', type: 'svg', name: 'Gradient C · Purple/Pink/Green', svgXml: gradientBgSvg(1280, 720, ['#923FA7', '#BD62A1', '#49C34A']),
        boxW: 1780, boxH: 1000, color: '#923FA7', accentColor: '#49C34A', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 5.6, duration: 3.8, speed: 1,
        animations: [
          { id: 'hf4-gradient-c-in', label: 'Fade In', startTime: 5.6, endTime: 5.9, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-gradient-c-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 0.35, opacity: 1 } },
        ],
      },
      // ---- Flower (3.6-5.8s): bloom, then a stepped turn via 3 crossfaded
      // rotation variants, then the emblem takes over. ----
      {
        id: 'svg-hf4-flower0', type: 'svg', name: 'Flower · 0°', svgXml: flowerSvg(0),
        boxW: 1250, boxH: 1250, color: '#34D399', accentColor: '#7C3AED', overrideColor: false, animStyle: 'none',
        x: -2, y: -1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.6, duration: 1.6, speed: 1,
        animations: [
          { id: 'hf4-flower0-bloom', label: 'Bloom', startTime: 3.6, endTime: 4.0, easing: 'outBack', from: { x: -2, y: -1, scale: 0, opacity: 0 }, to: { x: -2, y: -1, scale: 1, opacity: 1 } },
          { id: 'hf4-flower0-out', label: 'Turn · Out', startTime: 4.8, endTime: 5.2, easing: 'outCubic', from: { x: -2, y: -1, scale: 1, opacity: 1 }, to: { x: -2, y: -1, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf4-flower25', type: 'svg', name: 'Flower · 25°', svgXml: flowerSvg(25),
        boxW: 1250, boxH: 1250, color: '#34D399', accentColor: '#7C3AED', overrideColor: false, animStyle: 'none',
        x: -2, y: -1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.5, duration: 0.9, speed: 1,
        animations: [
          { id: 'hf4-flower25-in', label: 'Turn · In', startTime: 4.5, endTime: 4.8, easing: 'outCubic', from: { x: -2, y: -1, scale: 1, opacity: 0 }, to: { x: -2, y: -1, scale: 1, opacity: 1 } },
          { id: 'hf4-flower25-out', label: 'Turn · Out', startTime: 5.0, endTime: 5.4, easing: 'outCubic', from: { x: -2, y: -1, scale: 1, opacity: 1 }, to: { x: -2, y: -1, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf4-flower50', type: 'svg', name: 'Flower · 50°', svgXml: flowerSvg(50),
        boxW: 1250, boxH: 1250, color: '#34D399', accentColor: '#7C3AED', overrideColor: false, animStyle: 'none',
        x: -2, y: -1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 5.0, duration: 0.8, speed: 1,
        animations: [
          { id: 'hf4-flower50-in', label: 'Turn · In', startTime: 5.0, endTime: 5.3, easing: 'outCubic', from: { x: -2, y: -1, scale: 1, opacity: 0 }, to: { x: -2, y: -1, scale: 1, opacity: 1 } },
          { id: 'hf4-flower50-out', label: 'Turn · Out', startTime: 5.5, endTime: 5.8, easing: 'outCubic', from: { x: -2, y: -1, scale: 1, opacity: 1 }, to: { x: -2, y: -1, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf4-emblem', type: 'svg', name: 'Emblem', svgXml: emblemSvg(),
        boxW: 420, boxH: 420, color: '#34D399', accentColor: '#7C3AED', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.8, duration: 1.0, speed: 1,
        animations: [
          { id: 'hf4-emblem-in', label: 'Resolve In', startTime: 4.8, endTime: 5.5, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.6, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-emblem-out', label: 'Split Out', startTime: 5.6, endTime: 5.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      // ---- Orbs ×4 (5.6-9.4s): the emblem splits into circles that drift
      // apart and grow soft behind the "okay" card, then shrink with the
      // composition. Positions from reference frame 0060. ----
      { id: 'shp-hf4-orb-green', type: 'shape', name: 'Orb · Green', shapeId: 'circle', boxW: 470, boxH: 470, fillColor: '#34D399', fillOpacity: 60, strokeColor: '#34D399', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', blur: 3, x: -8.2, y: -31.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 5.6, duration: 3.8, speed: 1, animations: [
        { id: 'hf4-orb-green-split', label: 'Split', startTime: 5.6, endTime: 5.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.3, opacity: 0 }, to: { x: -8.2, y: -31.9, scale: 1, opacity: 0.7 } },
        { id: 'hf4-orb-green-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -8.2, y: -31.9, scale: 1, opacity: 0.7 }, to: { x: -2.87, y: -11.17, scale: 0.35, opacity: 0.7 } },
      ] },
      { id: 'shp-hf4-orb-mint', type: 'shape', name: 'Orb · Mint', shapeId: 'circle', boxW: 470, boxH: 470, fillColor: '#A7F3D0', fillOpacity: 60, strokeColor: '#A7F3D0', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', blur: 3, x: 24, y: -22, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 5.6, duration: 3.8, speed: 1, animations: [
        { id: 'hf4-orb-mint-split', label: 'Split', startTime: 5.6, endTime: 5.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.3, opacity: 0 }, to: { x: 24, y: -22, scale: 1, opacity: 0.7 } },
        { id: 'hf4-orb-mint-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 24, y: -22, scale: 1, opacity: 0.7 }, to: { x: 8.4, y: -7.7, scale: 0.35, opacity: 0.7 } },
      ] },
      { id: 'shp-hf4-orb-purple', type: 'shape', name: 'Orb · Purple', shapeId: 'circle', boxW: 470, boxH: 470, fillColor: '#7C3AED', fillOpacity: 60, strokeColor: '#7C3AED', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', blur: 3, x: -16, y: 19, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 5.6, duration: 3.8, speed: 1, animations: [
        { id: 'hf4-orb-purple-split', label: 'Split', startTime: 5.6, endTime: 5.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.3, opacity: 0 }, to: { x: -16, y: 19, scale: 1, opacity: 0.7 } },
        { id: 'hf4-orb-purple-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -16, y: 19, scale: 1, opacity: 0.7 }, to: { x: -5.6, y: 6.65, scale: 0.35, opacity: 0.7 } },
      ] },
      { id: 'shp-hf4-orb-dark', type: 'shape', name: 'Orb · Dark Purple', shapeId: 'circle', boxW: 470, boxH: 470, fillColor: '#581C87', fillOpacity: 60, strokeColor: '#581C87', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', blur: 3, x: 20, y: 26, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 5.6, duration: 3.8, speed: 1, animations: [
        { id: 'hf4-orb-dark-split', label: 'Split', startTime: 5.6, endTime: 5.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.3, opacity: 0 }, to: { x: 20, y: 26, scale: 1, opacity: 0.7 } },
        { id: 'hf4-orb-dark-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 20, y: 26, scale: 1, opacity: 0.7 }, to: { x: 7, y: 9.1, scale: 0.35, opacity: 0.7 } },
      ] },
      // ---- "okay" card (5.8-7.4s): rises over the gradient + orbs, then
      // crossfades to the centre row card at 7.0s. ----
      {
        id: 'shp-hf4-okay', type: 'shape', name: 'Okay Card', shapeId: 'sharp-rect',
        boxW: 515, boxH: 640, fillColor: '#D9A441', fillOpacity: 100, strokeColor: '#D9A441',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 5.8, duration: 1.6, speed: 0.85,
        animations: [
          { id: 'hf4-okay-rise', label: 'Rise', startTime: 5.8, endTime: 6.0, easing: 'outBack', from: { x: 0, y: 8, scale: 0.8, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-okay-out', label: 'Fade Out · Row', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf4-okay-head', type: 'shape', name: 'Okay Card · Head', shapeId: 'circle', boxW: 209, boxH: 209, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: -12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 5.8, duration: 1.6, speed: 1, animations: [
        { id: 'hf4-okay-head-rise', label: 'Rise', startTime: 5.8, endTime: 6.0, easing: 'outBack', from: { x: 0, y: -4, scale: 0.8, opacity: 0 }, to: { x: 0, y: -12, scale: 1, opacity: 1 } },
        { id: 'hf4-okay-head-out', label: 'Fade Out · Row', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: -12, scale: 1, opacity: 1 }, to: { x: 0, y: -12, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf4-okay-body', type: 'shape', name: 'Okay Card · Shoulders', shapeId: 'pill', boxW: 500, boxH: 278, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 0, y: 14, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 5.8, duration: 1.6, speed: 1, animations: [
        { id: 'hf4-okay-body-rise', label: 'Rise', startTime: 5.8, endTime: 6.0, easing: 'outBack', from: { x: 0, y: 22, scale: 0.8, opacity: 0 }, to: { x: 0, y: 14, scale: 1, opacity: 1 } },
        { id: 'hf4-okay-body-out', label: 'Fade Out · Row', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: 14, scale: 1, opacity: 1 }, to: { x: 0, y: 14, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf4-okay', text: 'okay',
        fontFamily: 'Geist', fontSize: 147, fontWeight: 800, color: '#111111', align: 'center',autoContrast: false,

        lineHeight: 1.15, x: 0, y: -28.8, startTime: 5.8, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-okay-txt-rise', label: 'Rise', startTime: 5.8, endTime: 6.0, easing: 'outBack', from: { x: 0, y: -20, scale: 0.8, opacity: 0 }, to: { x: 0, y: -28.8, scale: 1, opacity: 1 } },
          { id: 'hf4-okay-txt-out', label: 'Fade Out · Edited', startTime: 6.7, endTime: 6.9, easing: 'outCubic', from: { x: 0, y: -28.8, scale: 1, opacity: 1 }, to: { x: 0, y: -28.8, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf4-edited-okay', text: 'edited this',
        fontFamily: 'Georgia', fontSize: 28, fontWeight: 400, color: '#111111', align: 'center', italic: true,
        autoContrast: false,
        lineHeight: 1.15, x: 0, y: -28, startTime: 6.7, duration: 0.7,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-edited-okay-in', label: 'Fade In', startTime: 6.7, endTime: 6.9, easing: 'outCubic', from: { x: 0, y: -28, scale: 1, opacity: 0 }, to: { x: 0, y: -28, scale: 1, opacity: 1 } },
          { id: 'hf4-edited-okay-out', label: 'Fade Out · Row', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: -28, scale: 1, opacity: 1 }, to: { x: 0, y: -28, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- 3-card row (7.0-9.4s): three 180×540px cards, pitch 415px.
      // The centre card is a fresh overlay (the "okay" card cannot scale
      // 370×460 into 180×540 — a uniform scale cannot change aspect). ----
      {
        id: 'shp-hf4-row-left', type: 'shape', name: 'Row Card · Left', shapeId: 'sharp-rect',
        boxW: 250, boxH: 751, fillColor: '#8B7355', fillOpacity: 100, strokeColor: '#8B7355',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -32.4, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 7.0, duration: 2.4, speed: 0.85,
        animations: [
          { id: 'hf4-row-left-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: 0, scale: 1, opacity: 0 }, to: { x: -32.4, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-row-left-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: 0, scale: 1, opacity: 1 }, to: { x: -11.3, y: 0, scale: 0.35, opacity: 1 } },
        ],
      },
      { id: 'shp-hf4-row-left-head', type: 'shape', name: 'Row Card · Left · Head', shapeId: 'circle', boxW: 111, boxH: 111, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -32.4, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.4, speed: 1, animations: [
        { id: 'hf4-row-left-head-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: -8, scale: 1, opacity: 0 }, to: { x: -32.4, y: -8, scale: 1, opacity: 1 } },
        { id: 'hf4-row-left-head-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: -8, scale: 1, opacity: 1 }, to: { x: -11.3, y: -2.8, scale: 0.35, opacity: 1 } },
      ] },
      {
        id: 'shp-hf4-row-left-profile', type: 'shape', name: 'Row Card · Left · Profile Card', shapeId: 'sharp-rect',
        boxW: 195, boxH: 153, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF',
        strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none',
        x: -32.4, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 7.0, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf4-row-left-profile-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: 18, scale: 1, opacity: 0 }, to: { x: -32.4, y: 18, scale: 1, opacity: 1 } },
          { id: 'hf4-row-left-profile-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: 18, scale: 1, opacity: 1 }, to: { x: -11.3, y: 6.3, scale: 0.35, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf4-row-left-name', text: 'ruby.cuts',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#111111', align: 'center',autoContrast: false,
        
        lineHeight: 1.15, x: -32.4, y: 14, startTime: 7.0, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-row-left-name-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: 14, scale: 1, opacity: 0 }, to: { x: -32.4, y: 14, scale: 1, opacity: 1 } },
          { id: 'hf4-row-left-name-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: 14, scale: 1, opacity: 1 }, to: { x: -11.3, y: 4.9, scale: 0.35, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf4-row-left-sub', text: 'Suggested for you',
        fontFamily: 'Geist', fontSize: 11, fontWeight: 400, color: '#71717A', align: 'center',autoContrast: false,
        // Re-verification (3 Dec 2026): the text engine floors small type at
        // 14 canvas px, so at fontSize 11 this line renders ~16% wide and
        // overflows its 195px card on both sides. Scale 0.55 in the clips
        // brings it to ~8.8% wide — inside the card, matching the ref.
        lineHeight: 1.15, x: -32.4, y: 18, startTime: 7.0, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-row-left-sub-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: 18, scale: 1, opacity: 0 }, to: { x: -32.4, y: 18, scale: 0.55, opacity: 1 } },
          { id: 'hf4-row-left-sub-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: 18, scale: 0.55, opacity: 1 }, to: { x: -11.3, y: 6.3, scale: 0.19, opacity: 1 } },
        ],
      }),
      {
        id: 'shp-hf4-row-left-follow', type: 'shape', name: 'Row Card · Left · Follow Pill', shapeId: 'pill',
        boxW: 111, boxH: 39, fillColor: '#2563EB', fillOpacity: 100, strokeColor: '#2563EB',
        strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none',
        x: -32.4, y: 24, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 7.0, duration: 2.4, speed: 1,
        animations: [
          { id: 'hf4-row-left-follow-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: 24, scale: 1, opacity: 0 }, to: { x: -32.4, y: 24, scale: 1, opacity: 1 } },
          { id: 'hf4-row-left-follow-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: 24, scale: 1, opacity: 1 }, to: { x: -11.3, y: 8.4, scale: 0.35, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf4-row-left-follow', text: 'Follow',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -32.4, y: 24, startTime: 7.0, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-row-left-follow-txt-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -50, y: 24, scale: 1, opacity: 0 }, to: { x: -32.4, y: 24, scale: 1, opacity: 1 } },
          { id: 'hf4-row-left-follow-txt-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: -32.4, y: 24, scale: 1, opacity: 1 }, to: { x: -11.3, y: 8.4, scale: 0.35, opacity: 1 } },
        ],
      }),
      {
        id: 'shp-hf4-row-centre', type: 'shape', name: 'Row Card · Centre', shapeId: 'sharp-rect',
        boxW: 250, boxH: 751, fillColor: '#D9A441', fillOpacity: 100, strokeColor: '#D9A441',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 7.0, duration: 2.4, speed: 0.85,
        animations: [
          { id: 'hf4-row-centre-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-row-centre-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 0.35, opacity: 1 } },
        ],
      },
      { id: 'shp-hf4-row-centre-head', type: 'shape', name: 'Row Card · Centre · Head', shapeId: 'circle', boxW: 111, boxH: 111, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.4, speed: 1, animations: [
        { id: 'hf4-row-centre-head-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 0 }, to: { x: 0, y: -8, scale: 1, opacity: 1 } },
        { id: 'hf4-row-centre-head-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 0, y: -8, scale: 1, opacity: 1 }, to: { x: 0, y: -2.8, scale: 0.35, opacity: 1 } },
      ] },
      { id: 'shp-hf4-row-centre-body', type: 'shape', name: 'Row Card · Centre · Shoulders', shapeId: 'pill', boxW: 180, boxH: 110, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 0, y: 14, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.4, speed: 1, animations: [
        { id: 'hf4-row-centre-body-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: 14, scale: 1, opacity: 0 }, to: { x: 0, y: 14, scale: 1, opacity: 1 } },
        { id: 'hf4-row-centre-body-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 0, y: 14, scale: 1, opacity: 1 }, to: { x: 0, y: 4.9, scale: 0.35, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-hf4-edited-centre', text: 'edited this',
        fontFamily: 'Georgia', fontSize: 28, fontWeight: 400, color: '#111111', align: 'center', italic: true,
        autoContrast: false,
        lineHeight: 1.15, x: 0, y: -28, startTime: 7.0, duration: 1.2,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-edited-centre-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: -28, scale: 1, opacity: 0 }, to: { x: 0, y: -28, scale: 1, opacity: 1 } },
          { id: 'hf4-edited-centre-out', label: 'Fade Out · Video', startTime: 8.0, endTime: 8.2, easing: 'outCubic', from: { x: 0, y: -28, scale: 1, opacity: 1 }, to: { x: 0, y: -28, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf4-video', text: 'video',
        fontFamily: 'Geist', fontSize: 64, fontWeight: 800, color: '#111111', align: 'center',autoContrast: false,
        
        lineHeight: 1.15, x: 0, y: -28, startTime: 8.0, duration: 1.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-video-in', label: 'Fade In', startTime: 8.0, endTime: 8.2, easing: 'outCubic', from: { x: 0, y: -28, scale: 1, opacity: 0 }, to: { x: 0, y: -28, scale: 1, opacity: 1 } },
          { id: 'hf4-video-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 0, y: -28, scale: 1, opacity: 1 }, to: { x: 0, y: -9.8, scale: 0.35, opacity: 1 } },
        ],
      }),
      {
        id: 'shp-hf4-row-right', type: 'shape', name: 'Row Card · Right', shapeId: 'sharp-rect',
        boxW: 250, boxH: 751, fillColor: '#DC2626', fillOpacity: 100, strokeColor: '#DC2626',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 32.4, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 7.0, duration: 2.4, speed: 0.85,
        animations: [
          { id: 'hf4-row-right-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 50, y: 0, scale: 1, opacity: 0 }, to: { x: 32.4, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf4-row-right-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 32.4, y: 0, scale: 1, opacity: 1 }, to: { x: 11.3, y: 0, scale: 0.35, opacity: 1 } },
        ],
      },
      { id: 'shp-hf4-row-right-head', type: 'shape', name: 'Row Card · Right · Head', shapeId: 'circle', boxW: 111, boxH: 111, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 32.4, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.4, speed: 1, animations: [
        { id: 'hf4-row-right-head-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 50, y: -8, scale: 1, opacity: 0 }, to: { x: 32.4, y: -8, scale: 1, opacity: 1 } },
        { id: 'hf4-row-right-head-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 32.4, y: -8, scale: 1, opacity: 1 }, to: { x: 11.3, y: -2.8, scale: 0.35, opacity: 1 } },
      ] },
      { id: 'shp-hf4-row-right-body', type: 'shape', name: 'Row Card · Right · Shoulders', shapeId: 'pill', boxW: 180, boxH: 110, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 32.4, y: 14, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.4, speed: 1, animations: [
        { id: 'hf4-row-right-body-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 50, y: 14, scale: 1, opacity: 0 }, to: { x: 32.4, y: 14, scale: 1, opacity: 1 } },
        { id: 'hf4-row-right-body-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 32.4, y: 14, scale: 1, opacity: 1 }, to: { x: 11.3, y: 4.9, scale: 0.35, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-hf4-row-right-nova', text: 'NOVA',
        fontFamily: 'Geist', fontSize: 56, fontWeight: 800, color: '#DC2626', align: 'center',
        // Re-verification (3 Dec 2026): the ref NOVA is OUTLINED (hollow)
        // white, not solid. Fill = the card's own red (invisible against
        // it) + white stroke via the text engine's strokeWidth path.
        // (colorOpacity 0 was tried first — it made the whole glyph vanish.)
        strokeWidth: 3, strokeColor: '#FFFFFF', autoContrast: false,
        lineHeight: 1.15, x: 32.4, y: -28, startTime: 7.0, duration: 2.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf4-row-right-nova-in', label: 'Slide In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 50, y: -28, scale: 1, opacity: 0 }, to: { x: 32.4, y: -28, scale: 1, opacity: 1 } },
          { id: 'hf4-row-right-nova-shrink', label: 'Shrink', startTime: 9.0, endTime: 9.4, easing: 'inCubic', from: { x: 32.4, y: -28, scale: 1, opacity: 1 }, to: { x: 11.3, y: -9.8, scale: 0.35, opacity: 1 } },
        ],
      }),
      // ---- Composition grid (7.0-9.0s): thin rule-of-thirds guides that
      // appear with the row and vanish when the shrink starts. ----
      { id: 'shp-hf4-grid-v1', type: 'shape', name: 'Grid · Vertical Left', shapeId: 'sharp-rect', boxW: 4, boxH: 1000, fillColor: '#FFFFFF', fillOpacity: 25, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -16.8, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.0, speed: 1, animations: [
        { id: 'hf4-grid-v1-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: -16.8, y: 0, scale: 1, opacity: 0 }, to: { x: -16.8, y: 0, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf4-grid-v2', type: 'shape', name: 'Grid · Vertical Right', shapeId: 'sharp-rect', boxW: 4, boxH: 1000, fillColor: '#FFFFFF', fillOpacity: 25, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 16.8, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.0, speed: 1, animations: [
        { id: 'hf4-grid-v2-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 16.8, y: 0, scale: 1, opacity: 0 }, to: { x: 16.8, y: 0, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf4-grid-h1', type: 'shape', name: 'Grid · Horizontal Top', shapeId: 'sharp-rect', boxW: 1780, boxH: 4, fillColor: '#FFFFFF', fillOpacity: 25, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: -37.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.0, speed: 1, animations: [
        { id: 'hf4-grid-h1-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: -37.5, scale: 1, opacity: 0 }, to: { x: 0, y: -37.5, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf4-grid-h2', type: 'shape', name: 'Grid · Horizontal Bottom', shapeId: 'sharp-rect', boxW: 1780, boxH: 4, fillColor: '#FFFFFF', fillOpacity: 25, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: 37.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 7.0, duration: 2.0, speed: 1, animations: [
        { id: 'hf4-grid-h2-in', label: 'Fade In', startTime: 7.0, endTime: 7.4, easing: 'outCubic', from: { x: 0, y: 37.5, scale: 1, opacity: 0 }, to: { x: 0, y: 37.5, scale: 1, opacity: 1 } },
      ] },
      // ---- End frame (9.0-9.4s, ref frame 0300): the composition shrinks
      // into a small centred card inside a big MINT frame — a filled mint
      // rect (x 2.5-97.5%, y 3-97%), a black inner rect (x 21-84%, y
      // 19-81%), a tilted dark-green blob behind the strip, and two dark
      // green side circles. All behind:true so they paint under the
      // shrinking gradient strip + cards. The old green outline frame +
      // side diamonds do not exist in the ref and are gone. ----
      {
        id: 'shp-hf4-mint-frame', type: 'shape', name: 'End Frame · Mint', shapeId: 'sharp-rect',
        boxW: 1690, boxH: 940, fillColor: '#3BE4AB', fillOpacity: 100, strokeColor: '#3BE4AB',
        strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 9.0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf4-mint-frame-in', label: 'Fade In', startTime: 9.0, endTime: 9.2, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'shp-hf4-black-rect', type: 'shape', name: 'End Frame · Black Rect', shapeId: 'sharp-rect',
        boxW: 1120, boxH: 620, fillColor: '#0A0A0A', fillOpacity: 100, strokeColor: '#0A0A0A',
        strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 9.0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf4-black-rect-in', label: 'Fade In', startTime: 9.0, endTime: 9.2, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'shp-hf4-end-blob', type: 'shape', name: 'End Frame · Blob', shapeId: 'sharp-rect',
        boxW: 560, boxH: 560, fillColor: '#1B6B45', fillOpacity: 100, strokeColor: '#1B6B45',
        strokeWidth: 0, cornerRadius: 140, rotation: 25, animStyle: 'none',
        x: 4, y: 2, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 9.0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf4-end-blob-in', label: 'Fade In', startTime: 9.0, endTime: 9.2, easing: 'outCubic', from: { x: 4, y: 2, scale: 1, opacity: 0 }, to: { x: 4, y: 2, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'shp-hf4-end-circle-l', type: 'shape', name: 'End Frame · Circle Left', shapeId: 'circle',
        boxW: 250, boxH: 250, fillColor: '#1E7A4C', fillOpacity: 100, strokeColor: '#1E7A4C',
        strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none',
        x: -22, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 9.0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf4-end-circle-l-in', label: 'Fade In', startTime: 9.0, endTime: 9.2, easing: 'outCubic', from: { x: -22, y: 0, scale: 1, opacity: 0 }, to: { x: -22, y: 0, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'shp-hf4-end-circle-r', type: 'shape', name: 'End Frame · Circle Right', shapeId: 'circle',
        boxW: 250, boxH: 250, fillColor: '#1E7A4C', fillOpacity: 100, strokeColor: '#1E7A4C',
        strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none',
        x: 30, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 9.0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf4-end-circle-r-in', label: 'Fade In', startTime: 9.0, endTime: 9.2, easing: 'outCubic', from: { x: 30, y: 0, scale: 1, opacity: 0 }, to: { x: 30, y: 0, scale: 1, opacity: 1 } },
        ],
      },
    ],
  },
  // ---- Plan 2, video #4 Scene 5 "Tunnel · Built From Viral" (29.9-35.9s) ----
  // Screen-space (Scene 3): no camera clips; every pose is stage % = frame %.
  // The shrunken composition collapses through nested frames (green frame,
  // grid, white frame, green circle outlines) to a point; "Built from
  // videos that went viral" types in with generic social glyphs; six
  // creator cards rise, hold, then the text curls off and the cards sink.
  // Spec: .reanimate/hyperframes-ad/scene5-spec.md. All copy is generic —
  // the icons are plain SVG glyphs, NOT brand logos.
  {
    id: 'full-clone-tunnel-built-viral',
    name: 'Tunnel · Built From Viral',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Pan', 'Multi-anim'],
    popular: true,
    badge: '6.0s · Editable',
    duration: 6.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#1A1A1A', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Tunnel frames ----
      {
        id: 'shp-hf5-frame-green', type: 'shape', name: 'Tunnel · Green Frame', shapeId: 'sharp-rect',
        boxW: 1780, boxH: 1000, fillColor: '#10B981', fillOpacity: 0, strokeColor: '#10B981',
        strokeWidth: 12, cornerRadius: 0, rotation: 0, animStyle: 'none', autoContrast: false,
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 0.4, speed: 1,
        animations: [
          { id: 'hf5-frame-green-hold', label: 'Hold', startTime: 0, endTime: 0.25, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf5-frame-green-out', label: 'Fade Out', startTime: 0.25, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf5-grid', type: 'svg', name: 'Tunnel · Grid', svgXml: gridSvg(60, '#34D399'),
        boxW: 1780, boxH: 1000, color: '#34D399', accentColor: '#34D399', overrideColor: false, animStyle: 'none',
        strokeWidth: 0.25,
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.1, duration: 0.9, speed: 1,
        animations: [
          { id: 'hf5-grid-in', label: 'Fade In', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          // Re-verify fix: the reference grid window shrinks near-linearly
          // 1 -> 0.22 over 0.3-0.7s (60% wide at 0.5s, 42% at 0.6s, 22% at
          // 0.7s), then eases to a point by 1.0s — the old outCubic 1 -> 0.2
          // front-loaded it (49% at 0.5s, still 20% at 0.9s vs ref 12%).
          { id: 'hf5-grid-out', label: 'Shrink', startTime: 0.3, endTime: 0.7, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 0.22, opacity: 1 } },
          { id: 'hf5-grid-out2', label: 'Shrink + Fade', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.22, opacity: 1 }, to: { x: 0, y: 0, scale: 0.08, opacity: 0 } },
        ],
      },
      {
        // Re-verify fix: the reference circles are HUGE by 0.6s — their arcs
        // reach the frame edges (~95% span) and pass BEHIND the white card
        // (this overlay now sits below it). The old clips grew them from
        // scale 0.5 over 0.8-1.7s, so at 0.7s they were a small faint flower
        // (~28% span). They now start at scale 1.7 and fade in 0.55-0.75s.
        id: 'svg-hf5-circles', type: 'svg', name: 'Tunnel · Circle Outlines', svgXml: flowerOutlineSvg(),
        boxW: 1000, boxH: 1000, color: '#34D399', accentColor: '#34D399', overrideColor: false, animStyle: 'none',
        // Measured: the reference circle strokes are ~6px on the 1280 frame
        // (0.5% of width); with no strokeWidth the renderer defaulted to 2.4
        // (17.3 viewBox units), rendering ~29px strokes at 0.7s — 5x too
        // thick. strokeWidth 0.5 -> ~3.5 units -> ~8 design px at scale 1.7.
        strokeWidth: 0.5,
        // SVG literal x clip scale (see grid-window note): the literal MUST
        // be 1.0 — the first version had literal 1.7 and rendered the flower
        // at 1.7x the clip scale (2.89 at 0.7s, far too big/flat). The old
        // clips (literal 0.5, clips 0.5-2.0) likewise rendered 0.25-1.0.
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.55, duration: 1.15, speed: 1,
        animations: [
          { id: 'hf5-circles-in', label: 'Fade In', startTime: 0.55, endTime: 0.75, easing: 'outCubic', from: { x: 0, y: 0, scale: 1.7, opacity: 0 }, to: { x: 0, y: 0, scale: 1.7, opacity: 1 } },
          { id: 'hf5-circles-grow', label: 'Grow', startTime: 0.75, endTime: 1.1, easing: 'outCubic', from: { x: 0, y: 0, scale: 1.7, opacity: 1 }, to: { x: 0, y: 0, scale: 2.2, opacity: 1 } },
          { id: 'hf5-circles-out', label: 'Fade Out', startTime: 1.1, endTime: 1.7, easing: 'outCubic', from: { x: 0, y: 0, scale: 2.2, opacity: 1 }, to: { x: 0, y: 0, scale: 2.3, opacity: 0 } },
        ],
      },
      {
        // Re-verify fix: the reference is a FILLED white card, not a border
        // outline — a large white area with the grid visible in a central
        // window (see svg-hf5-grid-window below). Measured scale curve:
        // 0.94 at 0.5s, 0.86 at 0.6s, 0.68 at 0.7s, 0.45 at 0.8s, 0.32 at
        // 0.9s, 0.23 at 1.0s, 0.17 at 1.1s, 0.12 at 1.2s — slow, then fast,
        // then slow, so the shrink is piecewise linear + outCubic tail,
        // not the old outCubic 1 -> 0.12 (which was already at 0.38 by 0.7s).
        id: 'shp-hf5-frame-white', type: 'shape', name: 'Tunnel · White Frame', shapeId: 'sharp-rect',
        boxW: 1780, boxH: 1000, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF',
        strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', autoContrast: false,
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.4, duration: 1.15, speed: 1,
        animations: [
          { id: 'hf5-frame-white-in', label: 'Fade In', startTime: 0.4, endTime: 0.5, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 0.94, opacity: 1 } },
          { id: 'hf5-frame-white-shrink1', label: 'Shrink', startTime: 0.5, endTime: 0.6, easing: 'linear', from: { x: 0, y: 0, scale: 0.94, opacity: 1 }, to: { x: 0, y: 0, scale: 0.86, opacity: 1 } },
          { id: 'hf5-frame-white-shrink2', label: 'Shrink', startTime: 0.6, endTime: 0.9, easing: 'linear', from: { x: 0, y: 0, scale: 0.86, opacity: 1 }, to: { x: 0, y: 0, scale: 0.32, opacity: 1 } },
          { id: 'hf5-frame-white-shrink3', label: 'Shrink', startTime: 0.9, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.32, opacity: 1 }, to: { x: 0, y: 0, scale: 0.08, opacity: 1 } },
          { id: 'hf5-frame-white-out', label: 'Fade Out', startTime: 1.3, endTime: 1.55, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.08, opacity: 1 }, to: { x: 0, y: 0, scale: 0.05, opacity: 0 } },
        ],
      },
      {
        // The grid window inside the white card (see gridWindowSvg): a black
        // rect + grid lines, above the card, shrinking on the grid's curve
        // (0.80 at 0.4s, 0.61 at 0.5s, 0.22 at 0.7s, ~0.09 at 0.9s).
        id: 'svg-hf5-grid-window', type: 'svg', name: 'Tunnel · Grid Window', svgXml: gridWindowSvg(60, '#34D399'),
        boxW: 1780, boxH: 1000, color: '#34D399', accentColor: '#34D399', overrideColor: false, animStyle: 'none',
        strokeWidth: 0.25,
        // SVG literal x clip scale: an SVG overlay renders at literal scale
        // TIMES the clip scale (measured: rect 64.2% at 0.4s, 40.8% at
        // 0.55s, 32.9% at 0.6s = 0.8 x clip). The literal MUST be 1.0 or the
        // clips are shrunk by it — the first version had literal 0.8 and
        // rendered the window at 0.8x its intended size.
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.4, duration: 0.6, speed: 1,
        animations: [
          { id: 'hf5-gridwin-shrink', label: 'Shrink', startTime: 0.4, endTime: 0.7, easing: 'linear', from: { x: 0, y: 0, scale: 0.8, opacity: 1 }, to: { x: 0, y: 0, scale: 0.22, opacity: 1 } },
          { id: 'hf5-gridwin-out', label: 'Shrink + Fade', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.22, opacity: 1 }, to: { x: 0, y: 0, scale: 0.08, opacity: 0 } },
        ],
      },
      // ---- Mini composition (Scene 4's end state, simplified) ----
      // A small gradient rect + 3 tiny cards + 1 orb, all near the centre,
      // shrinking 0.35 -> 0.03 over the tunnel. Each keys scale only.
      {
        id: 'svg-hf5-mini-bg', type: 'svg', name: 'Tunnel · Mini Gradient', svgXml: gradientBgSvg(),
        boxW: 1780, boxH: 1000, color: '#A855F7', accentColor: '#22C55E', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 0.35, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.8, speed: 1,
        animations: [
          { id: 'hf5-mini-bg-shrink', label: 'Shrink to Point', startTime: 0, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.35, opacity: 1 }, to: { x: 0, y: 0, scale: 0.03, opacity: 1 } },
          { id: 'hf5-mini-bg-fade', label: 'Fade Out', startTime: 1.5, endTime: 1.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.03, opacity: 1 }, to: { x: 0, y: 0, scale: 0.03, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-mini-c1', type: 'shape', name: 'Tunnel · Mini Card Left', shapeId: 'sharp-rect', boxW: 125, boxH: 223, fillColor: '#8B7355', fillOpacity: 100, strokeColor: '#8B7355', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: -11, y: 0, scale: 0.35, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'hf5-mini-c1-shrink', label: 'Shrink to Point', startTime: 0, endTime: 1.5, easing: 'outCubic', from: { x: -11, y: 0, scale: 0.35, opacity: 1 }, to: { x: -0.94, y: 0, scale: 0.03, opacity: 1 } },
          { id: 'hf5-mini-c1-fade', label: 'Fade Out', startTime: 1.5, endTime: 1.8, easing: 'outCubic', from: { x: -0.94, y: 0, scale: 0.03, opacity: 1 }, to: { x: -0.94, y: 0, scale: 0.03, opacity: 0 } },
      ] },
      { id: 'shp-hf5-mini-c2', type: 'shape', name: 'Tunnel · Mini Card Centre', shapeId: 'sharp-rect', boxW: 125, boxH: 223, fillColor: '#D9A441', fillOpacity: 100, strokeColor: '#D9A441', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: 0, scale: 0.35, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'hf5-mini-c2-shrink', label: 'Shrink to Point', startTime: 0, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.35, opacity: 1 }, to: { x: 0, y: 0, scale: 0.03, opacity: 1 } },
          { id: 'hf5-mini-c2-fade', label: 'Fade Out', startTime: 1.5, endTime: 1.8, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.03, opacity: 1 }, to: { x: 0, y: 0, scale: 0.03, opacity: 0 } },
      ] },
      { id: 'shp-hf5-mini-c3', type: 'shape', name: 'Tunnel · Mini Card Right', shapeId: 'sharp-rect', boxW: 125, boxH: 223, fillColor: '#DC2626', fillOpacity: 100, strokeColor: '#DC2626', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 11, y: 0, scale: 0.35, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'hf5-mini-c3-shrink', label: 'Shrink to Point', startTime: 0, endTime: 1.5, easing: 'outCubic', from: { x: 11, y: 0, scale: 0.35, opacity: 1 }, to: { x: 0.94, y: 0, scale: 0.03, opacity: 1 } },
          { id: 'hf5-mini-c3-fade', label: 'Fade Out', startTime: 1.5, endTime: 1.8, easing: 'outCubic', from: { x: 0.94, y: 0, scale: 0.03, opacity: 1 }, to: { x: 0.94, y: 0, scale: 0.03, opacity: 0 } },
      ] },
      { id: 'shp-hf5-mini-orb', type: 'shape', name: 'Tunnel · Mini Orb', shapeId: 'circle', boxW: 140, boxH: 140, fillColor: '#34D399', fillOpacity: 70, strokeColor: '#34D399', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 8, y: -10, scale: 0.35, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'hf5-mini-orb-shrink', label: 'Shrink to Point', startTime: 0, endTime: 1.5, easing: 'outCubic', from: { x: 8, y: -10, scale: 0.35, opacity: 1 }, to: { x: 0.69, y: -0.86, scale: 0.03, opacity: 1 } },
          { id: 'hf5-mini-orb-fade', label: 'Fade Out', startTime: 1.5, endTime: 1.8, easing: 'outCubic', from: { x: 0.69, y: -0.86, scale: 0.03, opacity: 1 }, to: { x: 0.69, y: -0.86, scale: 0.03, opacity: 0 } },
      ] },
      // ---- "Built from videos that went viral" (typewriter, 2.0-2.5s) ----
      makeTextOv({
        id: 'txt-hf5-built', text: 'Built from videos that went viral',
        fontFamily: 'Geist', fontSize: 80, fontWeight: 700, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 0, y: 0, startTime: 2.0, duration: 4.0,
        animation: 'typewriter', animateBy: 'word', kineticPreset: 'none', speed: 0.5,
        animations: [
          { id: 'hf5-built-up', label: 'Slide Up', startTime: 3.9, endTime: 4.2, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: -22.9, scale: 1, opacity: 1 } },
          { id: 'hf5-built-out', label: 'Curl Off', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 0, y: -22.9, scale: 1, opacity: 1 }, to: { x: 12, y: -30, scale: 0.7, opacity: 0 } },
        ],
      }),
      // ---- Generic social glyphs (SVG outlines, NOT brand logos) ----
      // Camera (Instagram-like), play-in-rect (video), music note, X letter.
      {
        id: 'svg-hf5-ico-camera', type: 'svg', name: 'Icon · Camera', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="12" y="12" width="76" height="76" rx="18" fill="none" stroke="#FFFFFF" stroke-width="5"/><circle cx="50" cy="50" r="20" fill="none" stroke="#FFFFFF" stroke-width="5"/><circle cx="74" cy="26" r="5" fill="#FFFFFF"/></svg>',
        boxW: 70, boxH: 70, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 0, y: -28.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 2.0, duration: 4.0, speed: 1,
        animations: [
          { id: 'hf5-ico-camera-in', label: 'Fade In', startTime: 2.0, endTime: 2.4, easing: 'outCubic', from: { x: 0, y: -28.5, scale: 1, opacity: 0 }, to: { x: 0, y: -28.5, scale: 1, opacity: 1 } },
          { id: 'hf5-ico-camera-corner', label: 'To Corner', startTime: 4.0, endTime: 4.3, easing: 'outCubic', from: { x: 0, y: -28.5, scale: 1, opacity: 1 }, to: { x: 47, y: -42, scale: 2.2, opacity: 1 } },
          // Re-verify fix: the reference camera icon flies off the top-right
          // corner by ~4.4s (only a sliver at 4.3s) — it must NOT sit at the
          // corner until 5.6s. Exit 4.3-4.6s, drifting further out + fading.
          { id: 'hf5-ico-camera-out', label: 'Fly Off + Fade', startTime: 4.3, endTime: 4.6, easing: 'outCubic', from: { x: 47, y: -42, scale: 2.2, opacity: 1 }, to: { x: 55, y: -48, scale: 2.2, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf5-ico-play', type: 'svg', name: 'Icon · Play', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="10" y="22" width="80" height="56" rx="14" fill="none" stroke="#FFFFFF" stroke-width="5"/><path d="M42 36 L66 50 L42 64 Z" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/></svg>',
        boxW: 70, boxH: 70, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -35.2, y: -31.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 2.1, duration: 3.9, speed: 1,
        animations: [
          { id: 'hf5-ico-play-in', label: 'Fade In', startTime: 2.1, endTime: 2.5, easing: 'outCubic', from: { x: -35.2, y: -31.9, scale: 1, opacity: 0 }, to: { x: -35.2, y: -31.9, scale: 1, opacity: 1 } },
          { id: 'hf5-ico-play-corner', label: 'Grow', startTime: 4.0, endTime: 4.3, easing: 'outCubic', from: { x: -35.2, y: -31.9, scale: 1, opacity: 1 }, to: { x: -35.2, y: -31.9, scale: 2.2, opacity: 1 } },
          { id: 'hf5-ico-play-out', label: 'Fade Out', startTime: 5.6, endTime: 6.0, easing: 'outCubic', from: { x: -35.2, y: -31.9, scale: 2.2, opacity: 1 }, to: { x: -35.2, y: -31.9, scale: 2.2, opacity: 0 } },
        ],
      },
      {
        id: 'svg-hf5-ico-note', type: 'svg', name: 'Icon · Music Note', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M58 12 L58 64" fill="none" stroke="#FFFFFF" stroke-width="5"/><path d="M58 12 L82 20 L82 30 L58 22 Z" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/><ellipse cx="48" cy="68" rx="12" ry="9" fill="none" stroke="#FFFFFF" stroke-width="5"/></svg>',
        boxW: 70, boxH: 70, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 38, y: -10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 2.2, duration: 3.8, speed: 1,
        animations: [
          { id: 'hf5-ico-note-in', label: 'Fade In', startTime: 2.2, endTime: 2.6, easing: 'outCubic', from: { x: 38, y: -10, scale: 1, opacity: 0 }, to: { x: 38, y: -10, scale: 1, opacity: 1 } },
          { id: 'hf5-ico-note-corner', label: 'To Corner', startTime: 4.0, endTime: 4.3, easing: 'outCubic', from: { x: 38, y: -10, scale: 1, opacity: 1 }, to: { x: 47, y: 5, scale: 2.2, opacity: 1 } },
          // Re-verify fix: the reference note icon is half off the right edge
          // at 4.3s and gone by 4.5s — it must NOT sit at (90%, 50%) at 4.7s.
          // Exit 4.3-4.6s, drifting further right + fading.
          { id: 'hf5-ico-note-out', label: 'Fly Off + Fade', startTime: 4.3, endTime: 4.6, easing: 'outCubic', from: { x: 47, y: 5, scale: 2.2, opacity: 1 }, to: { x: 55, y: 8, scale: 2.2, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-hf5-ico-x', text: 'X',
        fontFamily: 'Geist', fontSize: 56, fontWeight: 700, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 0, y: 31.25, startTime: 2.3, duration: 3.7,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-ico-x-in', label: 'Fade In', startTime: 2.3, endTime: 2.7, easing: 'outCubic', from: { x: 0, y: 31.25, scale: 1, opacity: 0 }, to: { x: 0, y: 31.25, scale: 1, opacity: 1 } },
          { id: 'hf5-ico-x-corner', label: 'To Corner', startTime: 4.0, endTime: 4.3, easing: 'outCubic', from: { x: 0, y: 31.25, scale: 1, opacity: 1 }, to: { x: -35, y: 2, scale: 2.2, opacity: 1 } },
          // Re-verify fix: the reference X flies up-left — huge at (15%, 52%)
          // at 4.3s, gone by 4.5s — it must NOT sit half-clipped at the
          // bottom-left at 4.7s. (The spec's (-38, +35) corner was wrong:
          // the X never goes down-left.) Exit 4.3-4.6s, drifting up-left + fading.
          { id: 'hf5-ico-x-out', label: 'Fly Off + Fade', startTime: 4.3, endTime: 4.6, easing: 'outCubic', from: { x: -35, y: 2, scale: 2.2, opacity: 1 }, to: { x: -48, y: -2, scale: 2.2, opacity: 0 } },
        ],
      }),
      // ---- Creator cards ×6 + labels (4.0-6.0s): rise staggered, hold,
      // sink away. 155×290px cards, pitch 170px, labels below each. ----
      {
        id: 'shp-hf5-card1', type: 'shape', name: 'Creator Card · Ticking Clock', shapeId: 'sharp-rect',
        boxW: 215, boxH: 403, fillColor: '#3B4A5C', fillOpacity: 100, strokeColor: '#3B4A5C',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -35, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.0, duration: 2.0, speed: 0.85,
        animations: [
          { id: 'hf5-card1-rise', label: 'Rise', startTime: 4.0, endTime: 4.5, easing: 'outCubic', from: { x: -35, y: 50, scale: 1, opacity: 0 }, to: { x: -35, y: 10.4, scale: 1, opacity: 1 } },
          { id: 'hf5-card1-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -35, y: 10.4, scale: 1, opacity: 1 }, to: { x: -35, y: 80.4, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-card1-head', type: 'shape', name: 'Creator Card · Ticking Clock · Head', shapeId: 'circle', boxW: 100, boxH: 100, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -35, y: 2.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.0, duration: 2.0, speed: 1, animations: [
        { id: 'hf5-card1-head-rise', label: 'Rise', startTime: 4.0, endTime: 4.5, easing: 'outCubic', from: { x: -35, y: 42, scale: 1, opacity: 0 }, to: { x: -35, y: 2.4, scale: 1, opacity: 1 } },
        { id: 'hf5-card1-head-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -35, y: 2.4, scale: 1, opacity: 1 }, to: { x: -35, y: 72.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf5-card1-body', type: 'shape', name: 'Creator Card · Ticking Clock · Shoulders', shapeId: 'pill', boxW: 160, boxH: 90, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -35, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.0, duration: 2.0, speed: 1, animations: [
        { id: 'hf5-card1-body-rise', label: 'Rise', startTime: 4.0, endTime: 4.5, easing: 'outCubic', from: { x: -35, y: 57.6, scale: 1, opacity: 0 }, to: { x: -35, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf5-card1-body-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -35, y: 18, scale: 1, opacity: 1 }, to: { x: -35, y: 88, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf5-card1-label', text: 'Ticking clock behind you',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'center',
        lineHeight: 1.15, x: -35, y: 33.3, startTime: 4.0, duration: 2.0,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-card1-label-rise', label: 'Rise', startTime: 4.0, endTime: 4.5, easing: 'outCubic', from: { x: -35, y: 72.9, scale: 1, opacity: 0 }, to: { x: -35, y: 33.3, scale: 1, opacity: 1 } },
          { id: 'hf5-card1-label-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -35, y: 33.3, scale: 1, opacity: 1 }, to: { x: -35, y: 103.3, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf5-card2', type: 'shape', name: 'Creator Card · Sticker Outline', shapeId: 'sharp-rect',
        boxW: 215, boxH: 403, fillColor: '#D8A7B1', fillOpacity: 100, strokeColor: '#D8A7B1',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -21.7, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.05, duration: 1.95, speed: 0.85,
        animations: [
          { id: 'hf5-card2-rise', label: 'Rise', startTime: 4.05, endTime: 4.55, easing: 'outCubic', from: { x: -21.7, y: 50, scale: 1, opacity: 0 }, to: { x: -21.7, y: 10.4, scale: 1, opacity: 1 } },
          { id: 'hf5-card2-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -21.7, y: 10.4, scale: 1, opacity: 1 }, to: { x: -21.7, y: 80.4, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-card2-head', type: 'shape', name: 'Creator Card · Sticker Outline · Head', shapeId: 'circle', boxW: 100, boxH: 100, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -21.7, y: 2.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.05, duration: 1.95, speed: 1, animations: [
        { id: 'hf5-card2-head-rise', label: 'Rise', startTime: 4.05, endTime: 4.55, easing: 'outCubic', from: { x: -21.7, y: 42, scale: 1, opacity: 0 }, to: { x: -21.7, y: 2.4, scale: 1, opacity: 1 } },
        { id: 'hf5-card2-head-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -21.7, y: 2.4, scale: 1, opacity: 1 }, to: { x: -21.7, y: 72.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf5-card2-body', type: 'shape', name: 'Creator Card · Sticker Outline · Shoulders', shapeId: 'pill', boxW: 160, boxH: 90, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -21.7, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.05, duration: 1.95, speed: 1, animations: [
        { id: 'hf5-card2-body-rise', label: 'Rise', startTime: 4.05, endTime: 4.55, easing: 'outCubic', from: { x: -21.7, y: 57.6, scale: 1, opacity: 0 }, to: { x: -21.7, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf5-card2-body-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -21.7, y: 18, scale: 1, opacity: 1 }, to: { x: -21.7, y: 88, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf5-card2-label', text: 'Sticker outline',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'center',
        lineHeight: 1.15, x: -21.7, y: 33.3, startTime: 4.05, duration: 1.95,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-card2-label-rise', label: 'Rise', startTime: 4.05, endTime: 4.55, easing: 'outCubic', from: { x: -21.7, y: 72.9, scale: 1, opacity: 0 }, to: { x: -21.7, y: 33.3, scale: 1, opacity: 1 } },
          { id: 'hf5-card2-label-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -21.7, y: 33.3, scale: 1, opacity: 1 }, to: { x: -21.7, y: 103.3, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf5-card3', type: 'shape', name: 'Creator Card · Headline Wall', shapeId: 'sharp-rect',
        boxW: 215, boxH: 403, fillColor: '#2E7D9E', fillOpacity: 100, strokeColor: '#2E7D9E',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: -8.4, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.1, duration: 1.9, speed: 0.85,
        animations: [
          { id: 'hf5-card3-rise', label: 'Rise', startTime: 4.1, endTime: 4.6, easing: 'outCubic', from: { x: -8.4, y: 50, scale: 1, opacity: 0 }, to: { x: -8.4, y: 10.4, scale: 1, opacity: 1 } },
          { id: 'hf5-card3-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -8.4, y: 10.4, scale: 1, opacity: 1 }, to: { x: -8.4, y: 80.4, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-card3-head', type: 'shape', name: 'Creator Card · Headline Wall · Head', shapeId: 'circle', boxW: 100, boxH: 100, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -8.4, y: 2.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.1, duration: 1.9, speed: 1, animations: [
        { id: 'hf5-card3-head-rise', label: 'Rise', startTime: 4.1, endTime: 4.6, easing: 'outCubic', from: { x: -8.4, y: 42, scale: 1, opacity: 0 }, to: { x: -8.4, y: 2.4, scale: 1, opacity: 1 } },
        { id: 'hf5-card3-head-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -8.4, y: 2.4, scale: 1, opacity: 1 }, to: { x: -8.4, y: 72.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf5-card3-body', type: 'shape', name: 'Creator Card · Headline Wall · Shoulders', shapeId: 'pill', boxW: 160, boxH: 90, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -8.4, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.1, duration: 1.9, speed: 1, animations: [
        { id: 'hf5-card3-body-rise', label: 'Rise', startTime: 4.1, endTime: 4.6, easing: 'outCubic', from: { x: -8.4, y: 57.6, scale: 1, opacity: 0 }, to: { x: -8.4, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf5-card3-body-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -8.4, y: 18, scale: 1, opacity: 1 }, to: { x: -8.4, y: 88, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf5-card3-label', text: 'Headline wall',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'center',
        lineHeight: 1.15, x: -8.4, y: 33.3, startTime: 4.1, duration: 1.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-card3-label-rise', label: 'Rise', startTime: 4.1, endTime: 4.6, easing: 'outCubic', from: { x: -8.4, y: 72.9, scale: 1, opacity: 0 }, to: { x: -8.4, y: 33.3, scale: 1, opacity: 1 } },
          { id: 'hf5-card3-label-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: -8.4, y: 33.3, scale: 1, opacity: 1 }, to: { x: -8.4, y: 103.3, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf5-card4', type: 'shape', name: 'Creator Card · Frame Break', shapeId: 'sharp-rect',
        boxW: 215, boxH: 403, fillColor: '#5C8A6B', fillOpacity: 100, strokeColor: '#5C8A6B',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 4.8, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.15, duration: 1.85, speed: 0.85,
        animations: [
          { id: 'hf5-card4-rise', label: 'Rise', startTime: 4.15, endTime: 4.65, easing: 'outCubic', from: { x: 4.8, y: 50, scale: 1, opacity: 0 }, to: { x: 4.8, y: 10.4, scale: 1, opacity: 1 } },
          { id: 'hf5-card4-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 4.8, y: 10.4, scale: 1, opacity: 1 }, to: { x: 4.8, y: 80.4, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-card4-head', type: 'shape', name: 'Creator Card · Frame Break · Head', shapeId: 'circle', boxW: 100, boxH: 100, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 4.8, y: 2.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.15, duration: 1.85, speed: 1, animations: [
        { id: 'hf5-card4-head-rise', label: 'Rise', startTime: 4.15, endTime: 4.65, easing: 'outCubic', from: { x: 4.8, y: 42, scale: 1, opacity: 0 }, to: { x: 4.8, y: 2.4, scale: 1, opacity: 1 } },
        { id: 'hf5-card4-head-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 4.8, y: 2.4, scale: 1, opacity: 1 }, to: { x: 4.8, y: 72.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf5-card4-body', type: 'shape', name: 'Creator Card · Frame Break · Shoulders', shapeId: 'pill', boxW: 160, boxH: 90, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 4.8, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.15, duration: 1.85, speed: 1, animations: [
        { id: 'hf5-card4-body-rise', label: 'Rise', startTime: 4.15, endTime: 4.65, easing: 'outCubic', from: { x: 4.8, y: 57.6, scale: 1, opacity: 0 }, to: { x: 4.8, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf5-card4-body-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 4.8, y: 18, scale: 1, opacity: 1 }, to: { x: 4.8, y: 88, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf5-card4-label', text: 'Frame break',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'center',
        lineHeight: 1.15, x: 4.8, y: 33.3, startTime: 4.15, duration: 1.85,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-card4-label-rise', label: 'Rise', startTime: 4.15, endTime: 4.65, easing: 'outCubic', from: { x: 4.8, y: 72.9, scale: 1, opacity: 0 }, to: { x: 4.8, y: 33.3, scale: 1, opacity: 1 } },
          { id: 'hf5-card4-label-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 4.8, y: 33.3, scale: 1, opacity: 1 }, to: { x: 4.8, y: 103.3, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf5-card5', type: 'shape', name: 'Creator Card · Letter Dive', shapeId: 'sharp-rect',
        boxW: 215, boxH: 403, fillColor: '#E8DCC8', fillOpacity: 100, strokeColor: '#E8DCC8',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 18.1, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.2, duration: 1.8, speed: 0.85,
        animations: [
          { id: 'hf5-card5-rise', label: 'Rise', startTime: 4.2, endTime: 4.7, easing: 'outCubic', from: { x: 18.1, y: 50, scale: 1, opacity: 0 }, to: { x: 18.1, y: 10.4, scale: 1, opacity: 1 } },
          { id: 'hf5-card5-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 18.1, y: 10.4, scale: 1, opacity: 1 }, to: { x: 18.1, y: 80.4, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-card5-head', type: 'shape', name: 'Creator Card · Letter Dive · Head', shapeId: 'circle', boxW: 100, boxH: 100, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 18.1, y: 2.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.2, duration: 1.8, speed: 1, animations: [
        { id: 'hf5-card5-head-rise', label: 'Rise', startTime: 4.2, endTime: 4.7, easing: 'outCubic', from: { x: 18.1, y: 42, scale: 1, opacity: 0 }, to: { x: 18.1, y: 2.4, scale: 1, opacity: 1 } },
        { id: 'hf5-card5-head-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 18.1, y: 2.4, scale: 1, opacity: 1 }, to: { x: 18.1, y: 72.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf5-card5-body', type: 'shape', name: 'Creator Card · Letter Dive · Shoulders', shapeId: 'pill', boxW: 160, boxH: 90, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 18.1, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.2, duration: 1.8, speed: 1, animations: [
        { id: 'hf5-card5-body-rise', label: 'Rise', startTime: 4.2, endTime: 4.7, easing: 'outCubic', from: { x: 18.1, y: 57.6, scale: 1, opacity: 0 }, to: { x: 18.1, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf5-card5-body-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 18.1, y: 18, scale: 1, opacity: 1 }, to: { x: 18.1, y: 88, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf5-card5-label', text: 'Letter dive',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'center',
        lineHeight: 1.15, x: 18.1, y: 33.3, startTime: 4.2, duration: 1.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-card5-label-rise', label: 'Rise', startTime: 4.2, endTime: 4.7, easing: 'outCubic', from: { x: 18.1, y: 72.9, scale: 1, opacity: 0 }, to: { x: 18.1, y: 33.3, scale: 1, opacity: 1 } },
          { id: 'hf5-card5-label-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 18.1, y: 33.3, scale: 1, opacity: 1 }, to: { x: 18.1, y: 103.3, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'shp-hf5-card6', type: 'shape', name: 'Creator Card · Scrapbook Sticker', shapeId: 'sharp-rect',
        boxW: 215, boxH: 403, fillColor: '#C9A227', fillOpacity: 100, strokeColor: '#C9A227',
        strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none',
        x: 31.4, y: 10.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 4.25, duration: 1.75, speed: 0.85,
        animations: [
          { id: 'hf5-card6-rise', label: 'Rise', startTime: 4.25, endTime: 4.75, easing: 'outCubic', from: { x: 31.4, y: 50, scale: 1, opacity: 0 }, to: { x: 31.4, y: 10.4, scale: 1, opacity: 1 } },
          { id: 'hf5-card6-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 31.4, y: 10.4, scale: 1, opacity: 1 }, to: { x: 31.4, y: 80.4, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-hf5-card6-head', type: 'shape', name: 'Creator Card · Scrapbook Sticker · Head', shapeId: 'circle', boxW: 100, boxH: 100, fillColor: '#E8C39E', fillOpacity: 100, strokeColor: '#E8C39E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 31.4, y: 2.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.25, duration: 1.75, speed: 1, animations: [
        { id: 'hf5-card6-head-rise', label: 'Rise', startTime: 4.25, endTime: 4.75, easing: 'outCubic', from: { x: 31.4, y: 42, scale: 1, opacity: 0 }, to: { x: 31.4, y: 2.4, scale: 1, opacity: 1 } },
        { id: 'hf5-card6-head-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 31.4, y: 2.4, scale: 1, opacity: 1 }, to: { x: 31.4, y: 72.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf5-card6-body', type: 'shape', name: 'Creator Card · Scrapbook Sticker · Shoulders', shapeId: 'pill', boxW: 160, boxH: 90, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 31.4, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.25, duration: 1.75, speed: 1, animations: [
        { id: 'hf5-card6-body-rise', label: 'Rise', startTime: 4.25, endTime: 4.75, easing: 'outCubic', from: { x: 31.4, y: 57.6, scale: 1, opacity: 0 }, to: { x: 31.4, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf5-card6-body-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 31.4, y: 18, scale: 1, opacity: 1 }, to: { x: 31.4, y: 88, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf5-card6-label', text: 'Scrapbook sticker',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#D4D4D8', align: 'center',
        lineHeight: 1.15, x: 31.4, y: 33.3, startTime: 4.25, duration: 1.75,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf5-card6-label-rise', label: 'Rise', startTime: 4.25, endTime: 4.75, easing: 'outCubic', from: { x: 31.4, y: 72.9, scale: 1, opacity: 0 }, to: { x: 31.4, y: 33.3, scale: 1, opacity: 1 } },
          { id: 'hf5-card6-label-sink', label: 'Sink', startTime: 5.6, endTime: 6.0, easing: 'inCubic', from: { x: 31.4, y: 33.3, scale: 1, opacity: 1 }, to: { x: 31.4, y: 103.3, scale: 1, opacity: 0 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #4 Scene 6 "Globe · Browser · Earth Zoom" (35.9-40.9s) ----
  // Screen-space (Scene 3): no camera clips; every pose is stage % = frame %.
  // "around the" curls off; a globe grows and morphs into an app icon; a
  // browser window with the web app slides in over an Earth photo; the
  // camera dives into the browser's top-left (a crossfade to a close-up);
  // the browser shrinks away and the camera zooms into Earth with a Dock.
  // Spec: .reanimate/hyperframes-ad/scene6-spec.md. All copy is generic.
  {
    id: 'full-clone-globe-browser-earth',
    name: 'Globe · Browser · Earth Zoom',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Pan', 'Multi-anim'],
    popular: true,
    badge: '5.0s · Editable',
    duration: 5.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#1A1A1A', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- "around the" tail (0.0-1.4s) ----
      makeTextOv({
        id: 'txt-hf6-around', text: 'around the',
        fontFamily: 'Geist', fontSize: 24, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -30, y: -30, startTime: 0, duration: 1.4,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf6-around-out', label: 'Curl Off', startTime: 0, endTime: 1.4, easing: 'inCubic', from: { x: -30, y: -30, scale: 1, opacity: 1 }, to: { x: -45, y: -20, scale: 0.6, opacity: 0 } },
        ],
      }),
      // ---- Play button (1.1-1.4s) ----
      {
        id: 'svg-hf6-play', type: 'svg', name: 'Play Button', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x="14" y="22" width="72" height="56" rx="12" fill="none" stroke="#FFFFFF" stroke-width="5"/><path d="M42 36 L66 50 L42 64 Z" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linejoin="round"/></svg>',
        boxW: 120, boxH: 120, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 0.5, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.1, duration: 0.3, speed: 1,
        animations: [
          { id: 'hf6-play-in', label: 'Pop In', startTime: 1.1, endTime: 1.2, easing: 'outBack', from: { x: 0, y: 0, scale: 0.5, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf6-play-out', label: 'Fade Out', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      // ---- Globe (1.2-2.2s) ----
      {
        id: 'svg-hf6-globe', type: 'svg', name: 'Globe', svgXml: earthSvg(),
        boxW: 200, boxH: 200, color: '#2563EB', accentColor: '#34D399', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 0.3, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.2, duration: 1.0, speed: 1,
        animations: [
          { id: 'hf6-globe-grow', label: 'Grow', startTime: 1.2, endTime: 2.0, easing: 'outBack', from: { x: 0, y: 0, scale: 0.3, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf6-globe-out', label: 'Morph Out', startTime: 2.0, endTime: 2.2, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 0.9, opacity: 0 } },
        ],
      },
      // ---- App icon (2.0-2.3s): dark rounded square + small globe ----
      { id: 'shp-hf6-icon', type: 'shape', name: 'App Icon', shapeId: 'sharp-rect', boxW: 200, boxH: 200, fillColor: '#1E1E1E', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 0, y: 0, scale: 0.8, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.0, duration: 0.3, speed: 1, animations: [
        { id: 'hf6-icon-in', label: 'Pop In', startTime: 2.0, endTime: 2.1, easing: 'outBack', from: { x: 0, y: 0, scale: 0.8, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
        { id: 'hf6-icon-out', label: 'Fade Out', startTime: 2.2, endTime: 2.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-hf6-icon-globe', type: 'svg', name: 'App Icon · Globe', svgXml: earthSvg(),
        boxW: 120, boxH: 120, color: '#2563EB', accentColor: '#34D399', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 0.8, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 2.0, duration: 0.3, speed: 1,
        animations: [
          { id: 'hf6-icon-globe-in', label: 'Pop In', startTime: 2.0, endTime: 2.1, easing: 'outBack', from: { x: 0, y: 0, scale: 0.8, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf6-icon-globe-out', label: 'Fade Out', startTime: 2.2, endTime: 2.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      // ---- Earth background (2.2-5.0s): fades in behind the browser,
      // then zooms 1 -> 2.2 (4.4-5.0s). ----
      {
        id: 'svg-hf6-earthbg', type: 'svg', name: 'Earth Background', svgXml: earthBgSvg(),
        boxW: 1780, boxH: 1000, color: '#1D4ED8', accentColor: '#22C55E', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 2.2, duration: 2.8, speed: 1,
        animations: [
          { id: 'hf6-earthbg-in', label: 'Fade In', startTime: 2.2, endTime: 2.6, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'hf6-earthbg-zoom', label: 'Zoom In', startTime: 4.4, endTime: 5.0, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 2.2, opacity: 1 } },
        ],
      },
      // ---- Browser window (2.2-3.3s): flat panel + static text.
      // Every part shares hf6InOut (slide-in 2.2-2.6s, blur-out 3.0-3.3s).
      { id: 'shp-hf6-win', type: 'shape', name: 'Browser · Window', shapeId: 'sharp-rect', boxW: 1500, boxH: 880, fillColor: '#1E1E1E', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 16, rotation: 0, animStyle: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-win', 0, 0) },
      { id: 'shp-hf6-dot-r', type: 'shape', name: 'Browser · Close Dot', shapeId: 'circle', boxW: 24, boxH: 24, fillColor: '#FF5F57', fillOpacity: 100, strokeColor: '#FF5F57', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -39, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-dot-r', -39, -40) },
      { id: 'shp-hf6-dot-y', type: 'shape', name: 'Browser · Minimise Dot', shapeId: 'circle', boxW: 24, boxH: 24, fillColor: '#FEBC2E', fillOpacity: 100, strokeColor: '#FEBC2E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -36.5, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-dot-y', -36.5, -40) },
      { id: 'shp-hf6-dot-g', type: 'shape', name: 'Browser · Maximise Dot', shapeId: 'circle', boxW: 24, boxH: 24, fillColor: '#28C840', fillOpacity: 100, strokeColor: '#28C840', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -34, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-dot-g', -34, -40) },
      makeTextOv({
        id: 'txt-hf6-tab', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 600, color: '#E4E4E7', align: 'left',
        lineHeight: 1.15, x: -28, y: -40, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-tab', -28, -40),
      }),
      { id: 'shp-hf6-urlbar', type: 'shape', name: 'Browser · URL Bar', shapeId: 'pill', boxW: 400, boxH: 40, fillColor: '#2A2A2A', fillOpacity: 100, strokeColor: '#2A2A2A', strokeWidth: 0, cornerRadius: 20, rotation: 0, animStyle: 'none', x: 0, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-urlbar', 0, -40) },
      makeTextOv({
        id: 'txt-hf6-url', text: 'demopage.studio',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 400, color: '#A1A1AA', align: 'center',
        lineHeight: 1.15, x: 0, y: -40, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-url', 0, -40),
      }),
      { id: 'shp-hf6-sidebar', type: 'shape', name: 'Browser · Sidebar', shapeId: 'sharp-rect', boxW: 240, boxH: 760, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: -32, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-sidebar', -32, 0) },
      makeTextOv({
        id: 'txt-hf6-logo', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 24, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -39, y: -34, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-logo', -39, -34),
      }),
      makeTextOv({
        id: 'txt-hf6-nav', text: 'Home\nCreative DNA\nProjects\nTeam space\nFree\nSettings',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.9, x: -35.7, y: -10, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-nav', -35.7, -10),
      }),
      makeTextOv({
        id: 'txt-hf6-user', text: 'Alex Rivera',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 600, color: '#E4E4E7', align: 'left',
        lineHeight: 1.15, x: -36, y: 35, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-user', -36, 35),
      }),
      { id: 'shp-hf6-chat', type: 'shape', name: 'Browser · Chat Panel', shapeId: 'sharp-rect', boxW: 400, boxH: 760, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: -8, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-chat', -8, 0) },
      makeTextOv({
        id: 'txt-hf6-agent', text: 'Studio Assistant',
        fontFamily: 'Geist', fontSize: 18, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -12.75, y: -28, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-agent', -12.75, -28),
      }),
      makeTextOv({
        id: 'txt-hf6-welcome', text: 'Welcome back, Alex. What should we\nmake next? Describe a new video, or\none of yours to change it.',
        fontFamily: 'Geist', fontSize: 16, fontWeight: 400, color: '#D4D4D8', align: 'left',
        lineHeight: 1.5, x: -8.05, y: -18, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-welcome', -8.05, -18),
      }),
      makeTextOv({
        id: 'txt-hf6-prompt', text: 'Ask the assistant, or @ a video...',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.15, x: -9.1, y: 30, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-prompt', -9.1, 30),
      }),
      { id: 'shp-hf6-hero', type: 'shape', name: 'Browser · Hero Card', shapeId: 'sharp-rect', boxW: 520, boxH: 220, fillColor: '#111111', fillOpacity: 100, strokeColor: '#111111', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 20, y: -24, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-hero', 20, -24) },
      makeTextOv({
        id: 'txt-hf6-hero-title', text: 'REVERSE ANY VIDEO',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 15.2, y: -30, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-hero-title', 15.2, -30),
      }),
      makeTextOv({
        id: 'txt-hf6-hero-sub', text: 'Remix any trending video',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 12.8, y: -25, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-hero-sub', 12.8, -25),
      }),
      { id: 'shp-hf6-cta', type: 'shape', name: 'Browser · CTA Button', shapeId: 'pill', boxW: 200, boxH: 52, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 26, rotation: 0, animStyle: 'none', x: 14, y: -17, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.2, duration: 1.1, speed: 1, animations: hf6InOut('hf6-cta', 14, -17) },
      makeTextOv({
        id: 'txt-hf6-cta', text: 'Reverse a video →',
        fontFamily: 'Geist', fontSize: 15, fontWeight: 600, color: '#09090B', align: 'center',
        lineHeight: 1.15, x: 14, y: -17, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: hf6InOut('hf6-cta-t', 14, -17),
      }),
      makeTextOv({
        id: 'txt-hf6-fx', text: 'Motion Effects',
        fontFamily: 'Geist', fontSize: 26, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 13, y: -2, startTime: 2.2, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf6InOut('hf6-fx', 13, -2),
      }),
      // ---- Thumbnails ×4 in the browser's right panel (pop in 2.5-2.9s,
      // blur out with the window 3.0-3.3s). ----
      { id: 'shp-hf6-th1', type: 'shape', name: 'Browser · Thumb 1', shapeId: 'sharp-rect', boxW: 120, boxH: 170, fillColor: '#2E7D9E', fillOpacity: 100, strokeColor: '#2E7D9E', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 8.5, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.5, duration: 0.8, speed: 1, animations: [
        { id: 'hf6-th1-in', label: 'Pop In', startTime: 2.5, endTime: 2.7, easing: 'outBack', from: { x: 8.5, y: 18, scale: 0.8, opacity: 0 }, to: { x: 8.5, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf6-th1-out', label: 'Blur Out', startTime: 3.0, endTime: 3.3, easing: 'inCubic', from: { x: 8.5, y: 18, scale: 1, opacity: 1, blur: 0 }, to: { x: 8.5, y: 18, scale: 1.1, opacity: 0, blur: 6 } },
      ] },
      { id: 'shp-hf6-th2', type: 'shape', name: 'Browser · Thumb 2', shapeId: 'sharp-rect', boxW: 120, boxH: 170, fillColor: '#7A9B7A', fillOpacity: 100, strokeColor: '#7A9B7A', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 16, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.6, duration: 0.7, speed: 1, animations: [
        { id: 'hf6-th2-in', label: 'Pop In', startTime: 2.6, endTime: 2.8, easing: 'outBack', from: { x: 16, y: 18, scale: 0.8, opacity: 0 }, to: { x: 16, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf6-th2-out', label: 'Blur Out', startTime: 3.0, endTime: 3.3, easing: 'inCubic', from: { x: 16, y: 18, scale: 1, opacity: 1, blur: 0 }, to: { x: 16, y: 18, scale: 1.1, opacity: 0, blur: 6 } },
      ] },
      { id: 'shp-hf6-th3', type: 'shape', name: 'Browser · Thumb 3', shapeId: 'sharp-rect', boxW: 120, boxH: 170, fillColor: '#C9A227', fillOpacity: 100, strokeColor: '#C9A227', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 23.5, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.7, duration: 0.6, speed: 1, animations: [
        { id: 'hf6-th3-in', label: 'Pop In', startTime: 2.7, endTime: 2.9, easing: 'outBack', from: { x: 23.5, y: 18, scale: 0.8, opacity: 0 }, to: { x: 23.5, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf6-th3-out', label: 'Blur Out', startTime: 3.0, endTime: 3.3, easing: 'inCubic', from: { x: 23.5, y: 18, scale: 1, opacity: 1, blur: 0 }, to: { x: 23.5, y: 18, scale: 1.1, opacity: 0, blur: 6 } },
      ] },
      { id: 'shp-hf6-th4', type: 'shape', name: 'Browser · Thumb 4', shapeId: 'sharp-rect', boxW: 120, boxH: 170, fillColor: '#B85C5C', fillOpacity: 100, strokeColor: '#B85C5C', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 31, y: 18, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.8, duration: 0.5, speed: 1, animations: [
        { id: 'hf6-th4-in', label: 'Pop In', startTime: 2.8, endTime: 3.0, easing: 'outBack', from: { x: 31, y: 18, scale: 0.8, opacity: 0 }, to: { x: 31, y: 18, scale: 1, opacity: 1 } },
        { id: 'hf6-th4-out', label: 'Blur Out', startTime: 3.0, endTime: 3.3, easing: 'inCubic', from: { x: 31, y: 18, scale: 1, opacity: 1, blur: 0 }, to: { x: 31, y: 18, scale: 1.1, opacity: 0, blur: 6 } },
      ] },
      // ---- Browser close-up (3.2-4.4s): the top-left at ~1.8x, placed
      // large for the close-up framing (frame 0035). Fades in 3.2-3.4s,
      // holds, fades out 4.3-4.4s. ----
      { id: 'shp-hf6-cu-bg', type: 'shape', name: 'Close-up · Background', shapeId: 'sharp-rect', boxW: 1780, boxH: 700, fillColor: '#1E1E1E', fillOpacity: 100, strokeColor: '#1E1E1E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: -15, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 1.2, speed: 1, animations: [
        { id: 'hf6-cu-bg-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: 0, y: -15, scale: 0.95, opacity: 0 }, to: { x: 0, y: -15, scale: 1, opacity: 1 } },
        { id: 'hf6-cu-bg-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: 0, y: -15, scale: 1, opacity: 1 }, to: { x: 0, y: -15, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf6-cu-r', type: 'shape', name: 'Close-up · Close Dot', shapeId: 'circle', boxW: 60, boxH: 60, fillColor: '#FF5F57', fillOpacity: 100, strokeColor: '#FF5F57', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -41, y: -21, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 1.2, speed: 1, animations: [
        { id: 'hf6-cu-r-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: -41, y: -21, scale: 0.95, opacity: 0 }, to: { x: -41, y: -21, scale: 1, opacity: 1 } },
        { id: 'hf6-cu-r-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: -41, y: -21, scale: 1, opacity: 1 }, to: { x: -41, y: -21, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf6-cu-y', type: 'shape', name: 'Close-up · Minimise Dot', shapeId: 'circle', boxW: 60, boxH: 60, fillColor: '#FEBC2E', fillOpacity: 100, strokeColor: '#FEBC2E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -37, y: -21, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 1.2, speed: 1, animations: [
        { id: 'hf6-cu-y-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: -37, y: -21, scale: 0.95, opacity: 0 }, to: { x: -37, y: -21, scale: 1, opacity: 1 } },
        { id: 'hf6-cu-y-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: -37, y: -21, scale: 1, opacity: 1 }, to: { x: -37, y: -21, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf6-cu-g', type: 'shape', name: 'Close-up · Maximise Dot', shapeId: 'circle', boxW: 60, boxH: 60, fillColor: '#28C840', fillOpacity: 100, strokeColor: '#28C840', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -33, y: -21, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 1.2, speed: 1, animations: [
        { id: 'hf6-cu-g-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: -33, y: -21, scale: 0.95, opacity: 0 }, to: { x: -33, y: -21, scale: 1, opacity: 1 } },
        { id: 'hf6-cu-g-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: -33, y: -21, scale: 1, opacity: 1 }, to: { x: -33, y: -21, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf6-cu-tab', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 600, color: '#E4E4E7', align: 'left',
        lineHeight: 1.15, x: -27.5, y: -21, startTime: 3.2, duration: 1.2,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf6-cu-tab-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: -25, y: -21, scale: 0.95, opacity: 0 }, to: { x: -25, y: -21, scale: 1, opacity: 1 } },
          { id: 'hf6-cu-tab-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: -25, y: -21, scale: 1, opacity: 1 }, to: { x: -25, y: -21, scale: 1, opacity: 0 } },
        ],
      }),
      { id: 'shp-hf6-cu-url', type: 'shape', name: 'Close-up · URL Bar', shapeId: 'pill', boxW: 700, boxH: 70, fillColor: '#2A2A2A', fillOpacity: 100, strokeColor: '#2A2A2A', strokeWidth: 0, cornerRadius: 35, rotation: 0, animStyle: 'none', x: 0, y: -6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 1.2, speed: 1, animations: [
        { id: 'hf6-cu-url-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: 0, y: -6, scale: 0.95, opacity: 0 }, to: { x: 0, y: -6, scale: 1, opacity: 1 } },
        { id: 'hf6-cu-url-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: 0, y: -6, scale: 1, opacity: 1 }, to: { x: 0, y: -6, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf6-cu-url', text: 'demopage.studio',
        fontFamily: 'Geist', fontSize: 24, fontWeight: 400, color: '#A1A1AA', align: 'center',
        lineHeight: 1.15, x: 0, y: -6, startTime: 3.2, duration: 1.2,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf6-cu-url-t-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: 0, y: -6, scale: 0.95, opacity: 0 }, to: { x: 0, y: -6, scale: 1, opacity: 1 } },
          { id: 'hf6-cu-url-t-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: 0, y: -6, scale: 1, opacity: 1 }, to: { x: 0, y: -6, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf6-cu-logo', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 48, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -22.15, y: 15, startTime: 3.2, duration: 1.2,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf6-cu-logo-in', label: 'Fade In', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: -28, y: 15, scale: 0.95, opacity: 0 }, to: { x: -28, y: 15, scale: 1, opacity: 1 } },
          { id: 'hf6-cu-logo-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: -28, y: 15, scale: 1, opacity: 1 }, to: { x: -28, y: 15, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- Cursor (3.6-5.0s): across the close-up, then along the Dock. ----
      // ---- Dock (4.7-5.0s): dark pill + 8 tiny app icons. ----
      { id: 'shp-hf6-dock', type: 'shape', name: 'Dock', shapeId: 'pill', boxW: 800, boxH: 70, fillColor: '#2A2A2A', fillOpacity: 90, strokeColor: '#2A2A2A', strokeWidth: 0, cornerRadius: 35, rotation: 0, animStyle: 'none', x: 0, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.7, duration: 0.3, speed: 1, animations: [
        { id: 'hf6-dock-in', label: 'Fade In', startTime: 4.7, endTime: 5.0, easing: 'outCubic', from: { x: 0, y: 44, scale: 1, opacity: 0 }, to: { x: 0, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock1', type: 'shape', name: 'Dock · Icon 1', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#2563EB', fillOpacity: 100, strokeColor: '#2563EB', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -19.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.7, duration: 0.3, speed: 1, animations: [
        { id: 'hf6-dock1-in', label: 'Fade In', startTime: 4.7, endTime: 4.9, easing: 'outCubic', from: { x: -19.25, y: 44, scale: 1, opacity: 0 }, to: { x: -19.25, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock2', type: 'shape', name: 'Dock · Icon 2', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#34D399', fillOpacity: 100, strokeColor: '#34D399', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -13.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.72, duration: 0.28, speed: 1, animations: [
        { id: 'hf6-dock2-in', label: 'Fade In', startTime: 4.72, endTime: 4.92, easing: 'outCubic', from: { x: -13.75, y: 44, scale: 1, opacity: 0 }, to: { x: -13.75, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock3', type: 'shape', name: 'Dock · Icon 3', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#F59E0B', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -8.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.74, duration: 0.26, speed: 1, animations: [
        { id: 'hf6-dock3-in', label: 'Fade In', startTime: 4.74, endTime: 4.94, easing: 'outCubic', from: { x: -8.25, y: 44, scale: 1, opacity: 0 }, to: { x: -8.25, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock4', type: 'shape', name: 'Dock · Icon 4', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#EF4444', fillOpacity: 100, strokeColor: '#EF4444', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -2.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.76, duration: 0.24, speed: 1, animations: [
        { id: 'hf6-dock4-in', label: 'Fade In', startTime: 4.76, endTime: 4.96, easing: 'outCubic', from: { x: -2.75, y: 44, scale: 1, opacity: 0 }, to: { x: -2.75, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock5', type: 'shape', name: 'Dock · Icon 5', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#8B5CF6', fillOpacity: 100, strokeColor: '#8B5CF6', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 2.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.78, duration: 0.22, speed: 1, animations: [
        { id: 'hf6-dock5-in', label: 'Fade In', startTime: 4.78, endTime: 4.98, easing: 'outCubic', from: { x: 2.75, y: 44, scale: 1, opacity: 0 }, to: { x: 2.75, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock6', type: 'shape', name: 'Dock · Icon 6', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#EC4899', fillOpacity: 100, strokeColor: '#EC4899', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 8.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.8, duration: 0.2, speed: 1, animations: [
        { id: 'hf6-dock6-in', label: 'Fade In', startTime: 4.8, endTime: 5.0, easing: 'outCubic', from: { x: 8.25, y: 44, scale: 1, opacity: 0 }, to: { x: 8.25, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock7', type: 'shape', name: 'Dock · Icon 7', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#10B981', fillOpacity: 100, strokeColor: '#10B981', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 13.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.82, duration: 0.18, speed: 1, animations: [
        { id: 'hf6-dock7-in', label: 'Fade In', startTime: 4.82, endTime: 5.0, easing: 'outCubic', from: { x: 13.75, y: 44, scale: 1, opacity: 0 }, to: { x: 13.75, y: 44, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-hf6-dock8', type: 'shape', name: 'Dock · Icon 8', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 19.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 4.84, duration: 0.16, speed: 1, animations: [
        { id: 'hf6-dock8-in', label: 'Fade In', startTime: 4.84, endTime: 5.0, easing: 'outCubic', from: { x: 19.25, y: 44, scale: 1, opacity: 0 }, to: { x: 19.25, y: 44, scale: 1, opacity: 1 } },
      ] },
      {
        id: 'svg-hf6-cursor', type: 'svg', name: 'Cursor', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><path d="M6 2 L50 32 L32 38 L42 62 L33 66 L23 42 L6 56 Z" fill="#FFFFFF" stroke="#111111" stroke-width="3" stroke-linejoin="round"/></svg>',
        boxW: 80, boxH: 80, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 3.6, duration: 1.4, speed: 1,
        animations: [
          { id: 'hf6-cursor-move1', label: 'Move', startTime: 3.6, endTime: 4.2, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: -38, y: -30, scale: 1, opacity: 1 } },
          { id: 'hf6-cursor-out', label: 'Fade Out', startTime: 4.3, endTime: 4.4, easing: 'outCubic', from: { x: -38, y: -30, scale: 1, opacity: 1 }, to: { x: -38, y: -30, scale: 1, opacity: 0 } },
          { id: 'hf6-cursor-dock-in', label: 'Fade In', startTime: 4.7, endTime: 4.8, easing: 'outCubic', from: { x: -13.75, y: 44, scale: 1, opacity: 0 }, to: { x: -13.75, y: 44, scale: 1, opacity: 1 } },
          { id: 'hf6-cursor-move2', label: 'Move', startTime: 4.8, endTime: 5.0, easing: 'linear', from: { x: -13.75, y: 44, scale: 1, opacity: 1 }, to: { x: 10, y: 44, scale: 1, opacity: 1 } },
        ],
      },
    ],
  },

  // ---- Plan 2, video #4 Scene 7 "Desktop App · Hyper Effects" (41.0-48.1s) ----
  // Screen-space (Scene 3): no camera clips; every pose is stage % = frame %.
  // The macOS desktop over Earth; the app window dives in from the top
  // (a scale 1.3 -> 1.0 dive-in, frame 0007 close-up), "and in the
  // desktop app" slides up below it; the window shrinks into a photo
  // card, "Hyper Effects" slides in, two blur pulses, fade to black.
  // The video's last 3.2s (48.1-51.3s) are black — there is no Scene 8.
  // Spec: .reanimate/hyperframes-ad/scene7-spec.md. All copy is generic.
  {
    id: 'full-clone-desktop-app-hyper-effects',
    name: 'Desktop App · Hyper Effects',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Pan', 'Multi-anim'],
    popular: true,
    badge: '7.1s · Editable',
    duration: 7.1,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#1A1A1A', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Earth background (0.0-3.3s): starts zoomed in (Scene 6's end,
      // scale 2.2), pulls back to 1.5 as the window arrives, fades out. ----
      {
        id: 'svg-hf7-earthbg', type: 'svg', name: 'Earth Background', svgXml: earthBgSvg(),
        boxW: 1780, boxH: 1000, color: '#1D4ED8', accentColor: '#22C55E', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 2.2, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 3.3, speed: 1,
        animations: [
          { id: 'hf7-earthbg-pull', label: 'Pull Back', startTime: 0.5, endTime: 1.0, easing: 'outCubic', from: { x: 0, y: 0, scale: 2.2, opacity: 1 }, to: { x: 0, y: 0, scale: 1.5, opacity: 1 } },
          { id: 'hf7-earthbg-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 1.5, opacity: 1 }, to: { x: 0, y: 0, scale: 1.5, opacity: 0 } },
        ],
      },
      // ---- Menu bar (0.0-3.3s) ----
      { id: 'shp-hf7-menubar', type: 'shape', name: 'Menu Bar', shapeId: 'sharp-rect', boxW: 1780, boxH: 30, fillColor: '#1A1A1A', fillOpacity: 100, strokeColor: '#1A1A1A', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: -48.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-menubar-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 0, y: -48.5, scale: 1, opacity: 0 }, to: { x: 0, y: -48.5, scale: 1, opacity: 1 } },
        { id: 'hf7-menubar-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 0, y: -48.5, scale: 1, opacity: 1 }, to: { x: 0, y: -48.5, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-hf7-menuleft', text: 'DemoPage  File  Edit  View  Window  Help',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: -36, y: -48.5, startTime: 0, duration: 3.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf7-menuleft-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -36, y: -48.5, scale: 1, opacity: 0 }, to: { x: -36, y: -48.5, scale: 1, opacity: 1 } },
          { id: 'hf7-menuleft-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: -36, y: -48.5, scale: 1, opacity: 1 }, to: { x: -36, y: -48.5, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-hf7-menuright', text: 'Tue Dec 1  9:41 AM',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'center',
        lineHeight: 1.15, x: 42, y: -48.5, startTime: 0, duration: 3.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf7-menuright-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 42, y: -48.5, scale: 1, opacity: 0 }, to: { x: 42, y: -48.5, scale: 1, opacity: 1 } },
          { id: 'hf7-menuright-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 42, y: -48.5, scale: 1, opacity: 1 }, to: { x: 42, y: -48.5, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- Dock (0.0-3.3s): reused from Scene 6 (pill + 8 icons). ----
      { id: 'shp-hf7-dock', type: 'shape', name: 'Dock', shapeId: 'pill', boxW: 800, boxH: 70, fillColor: '#2A2A2A', fillOpacity: 90, strokeColor: '#2A2A2A', strokeWidth: 0, cornerRadius: 35, rotation: 0, animStyle: 'none', x: 0, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 0, y: 44, scale: 1, opacity: 0 }, to: { x: 0, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 0, y: 44, scale: 1, opacity: 1 }, to: { x: 0, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock1', type: 'shape', name: 'Dock · Icon 1', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#2563EB', fillOpacity: 100, strokeColor: '#2563EB', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -19.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock1-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -19.25, y: 44, scale: 1, opacity: 0 }, to: { x: -19.25, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock1-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: -19.25, y: 44, scale: 1, opacity: 1 }, to: { x: -19.25, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock2', type: 'shape', name: 'Dock · Icon 2', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#34D399', fillOpacity: 100, strokeColor: '#34D399', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -13.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock2-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -13.75, y: 44, scale: 1, opacity: 0 }, to: { x: -13.75, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock2-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: -13.75, y: 44, scale: 1, opacity: 1 }, to: { x: -13.75, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock3', type: 'shape', name: 'Dock · Icon 3', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#F59E0B', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -8.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock3-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -8.25, y: 44, scale: 1, opacity: 0 }, to: { x: -8.25, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock3-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: -8.25, y: 44, scale: 1, opacity: 1 }, to: { x: -8.25, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock4', type: 'shape', name: 'Dock · Icon 4', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#EF4444', fillOpacity: 100, strokeColor: '#EF4444', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -2.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock4-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -2.75, y: 44, scale: 1, opacity: 0 }, to: { x: -2.75, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock4-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: -2.75, y: 44, scale: 1, opacity: 1 }, to: { x: -2.75, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock5', type: 'shape', name: 'Dock · Icon 5', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#8B5CF6', fillOpacity: 100, strokeColor: '#8B5CF6', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 2.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock5-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 2.75, y: 44, scale: 1, opacity: 0 }, to: { x: 2.75, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock5-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 2.75, y: 44, scale: 1, opacity: 1 }, to: { x: 2.75, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock6', type: 'shape', name: 'Dock · Icon 6', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#EC4899', fillOpacity: 100, strokeColor: '#EC4899', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 8.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock6-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 8.25, y: 44, scale: 1, opacity: 0 }, to: { x: 8.25, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock6-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 8.25, y: 44, scale: 1, opacity: 1 }, to: { x: 8.25, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock7', type: 'shape', name: 'Dock · Icon 7', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#10B981', fillOpacity: 100, strokeColor: '#10B981', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 13.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock7-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 13.75, y: 44, scale: 1, opacity: 0 }, to: { x: 13.75, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock7-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 13.75, y: 44, scale: 1, opacity: 1 }, to: { x: 13.75, y: 44, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-hf7-dock8', type: 'shape', name: 'Dock · Icon 8', shapeId: 'sharp-rect', boxW: 40, boxH: 40, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 19.25, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: [
        { id: 'hf7-dock8-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 19.25, y: 44, scale: 1, opacity: 0 }, to: { x: 19.25, y: 44, scale: 1, opacity: 1 } },
        { id: 'hf7-dock8-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 19.25, y: 44, scale: 1, opacity: 1 }, to: { x: 19.25, y: 44, scale: 1, opacity: 0 } },
      ] },
      // ---- Cursor (0.0-3.3s): holds over the green Dock icon, fades out
      // with the desktop. Placed AFTER the Dock so it renders on top. ----
      {
        id: 'svg-hf7-cursor', type: 'svg', name: 'Cursor', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 80"><path d="M6 2 L50 32 L32 38 L42 62 L33 66 L23 42 L6 56 Z" fill="#FFFFFF" stroke="#111111" stroke-width="3" stroke-linejoin="round"/></svg>',
        boxW: 80, boxH: 80, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -13.75, y: 44, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 3.3, speed: 1,
        animations: [
          { id: 'hf7-cursor-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -13.75, y: 44, scale: 1, opacity: 0 }, to: { x: -13.75, y: 44, scale: 1, opacity: 1 } },
          { id: 'hf7-cursor-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: -13.75, y: 44, scale: 1, opacity: 1 }, to: { x: -13.75, y: 44, scale: 1, opacity: 0 } },
        ],
      },
      // ---- "and in the desktop app" (1.0-3.3s) ----
      makeTextOv({
        id: 'txt-hf7-desktop', text: 'and in the desktop app',
        fontFamily: 'Geist', fontSize: 55, fontWeight: 700, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 0, y: 35, startTime: 1.0, duration: 2.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf7-desktop-in', label: 'Slide Up', startTime: 1.0, endTime: 1.4, easing: 'outCubic', from: { x: 0, y: 50, scale: 1, opacity: 0 }, to: { x: 0, y: 35, scale: 1, opacity: 1 } },
          { id: 'hf7-desktop-out', label: 'Fade Out', startTime: 3.0, endTime: 3.3, easing: 'outCubic', from: { x: 0, y: 35, scale: 1, opacity: 1 }, to: { x: 0, y: 35, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- App window (0.5-3.6s): Scene 6's browser layout, scaled x0.76,
      // centred at (0, -10). Every part shares hf7InOut (dive-in + shrink-out).
      { id: 'shp-hf7-win', type: 'shape', name: 'App · Window', shapeId: 'sharp-rect', boxW: 1150, boxH: 670, fillColor: '#1E1E1E', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 12, rotation: 0, animStyle: 'none', x: 0, y: -10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-win', 0, -10) },
      { id: 'shp-hf7-dot-r', type: 'shape', name: 'App · Close Dot', shapeId: 'circle', boxW: 18, boxH: 18, fillColor: '#FF5F57', fillOpacity: 100, strokeColor: '#FF5F57', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -30, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-dot-r', -30, -40) },
      { id: 'shp-hf7-dot-y', type: 'shape', name: 'App · Minimise Dot', shapeId: 'circle', boxW: 18, boxH: 18, fillColor: '#FEBC2E', fillOpacity: 100, strokeColor: '#FEBC2E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -28, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-dot-y', -28, -40) },
      { id: 'shp-hf7-dot-g', type: 'shape', name: 'App · Maximise Dot', shapeId: 'circle', boxW: 18, boxH: 18, fillColor: '#28C840', fillOpacity: 100, strokeColor: '#28C840', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -26, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-dot-g', -26, -40) },
      makeTextOv({
        id: 'txt-hf7-tab', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#E4E4E7', align: 'left',
        lineHeight: 1.15, x: -23, y: -40, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-tab', -23, -40),
      }),
      { id: 'shp-hf7-sidebar', type: 'shape', name: 'App · Sidebar', shapeId: 'sharp-rect', boxW: 185, boxH: 580, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: -24, y: -10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-sidebar', -24, -10) },
      makeTextOv({
        id: 'txt-hf7-logo', text: 'DemoPage',
        fontFamily: 'Geist', fontSize: 18, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -25.8, y: -36, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-logo', -25.8, -36),
      }),
      makeTextOv({
        id: 'txt-hf7-nav', text: 'Home\nCreative DNA\nProjects\nTeam space\nFree\nSettings',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.9, x: -25.8, y: -18, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-nav', -25.8, -18),
      }),
      makeTextOv({
        id: 'txt-hf7-user', text: 'Alex Rivera',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#E4E4E7', align: 'left',
        lineHeight: 1.15, x: -25.95, y: 17, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-user', -25.95, 17),
      }),
      { id: 'shp-hf7-chat', type: 'shape', name: 'App · Chat Panel', shapeId: 'sharp-rect', boxW: 305, boxH: 580, fillColor: '#242424', fillOpacity: 100, strokeColor: '#242424', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: -6, y: -10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-chat', -6, -10) },
      makeTextOv({
        id: 'txt-hf7-agent', text: 'Studio Assistant',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -9.55, y: -31, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-agent', -9.55, -31),
      }),
      makeTextOv({
        id: 'txt-hf7-welcome', text: 'Welcome back, Alex. What should we\nmake next? Describe a new video, or\none of yours to change it.',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#D4D4D8', align: 'left',
        lineHeight: 1.5, x: -6.15, y: -24, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-welcome', -6.15, -24),
      }),
      makeTextOv({
        id: 'txt-hf7-prompt', text: 'Ask the assistant, or @ a video...',
        fontFamily: 'Geist', fontSize: 11, fontWeight: 400, color: '#71717A', align: 'left',
        lineHeight: 1.15, x: -7.05, y: 13, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-prompt', -7.05, 13),
      }),
      { id: 'shp-hf7-hero', type: 'shape', name: 'App · Hero Card', shapeId: 'sharp-rect', boxW: 400, boxH: 170, fillColor: '#111111', fillOpacity: 100, strokeColor: '#111111', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 15, y: -28, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-hero', 15, -28) },
      makeTextOv({
        id: 'txt-hf7-hero-title', text: 'REVERSE ANY VIDEO',
        fontFamily: 'Geist', fontSize: 21, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 11.35, y: -33, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-hero-title', 11.35, -33),
      }),
      makeTextOv({
        id: 'txt-hf7-hero-sub', text: 'Remix any trending video',
        fontFamily: 'Geist', fontSize: 11, fontWeight: 400, color: '#A1A1AA', align: 'left',
        lineHeight: 1.15, x: 9.75, y: -29, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-hero-sub', 9.75, -29),
      }),
      { id: 'shp-hf7-cta', type: 'shape', name: 'App · CTA Button', shapeId: 'pill', boxW: 150, boxH: 40, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 20, rotation: 0, animStyle: 'none', x: 11, y: -22, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-cta', 11, -22) },
      makeTextOv({
        id: 'txt-hf7-cta', text: 'Reverse a video →',
        fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#09090B', align: 'center',
        lineHeight: 1.15, x: 11, y: -22, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: hf7InOut('hf7-cta-t', 11, -22),
      }),
      makeTextOv({
        id: 'txt-hf7-fx', text: 'Motion Effects',
        fontFamily: 'Geist', fontSize: 20, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 9.85, y: -12, startTime: 0.5, duration: 3.1,
        animation: 'none', kineticPreset: 'none',
        animations: hf7InOut('hf7-fx', 9.85, -12),
      }),
      // ---- Thumbnails ×4 in the app's right panel (hf7InOut). ----
      { id: 'shp-hf7-th1', type: 'shape', name: 'App · Thumb 1', shapeId: 'sharp-rect', boxW: 90, boxH: 130, fillColor: '#2E7D9E', fillOpacity: 100, strokeColor: '#2E7D9E', strokeWidth: 0, cornerRadius: 6, rotation: 0, animStyle: 'none', x: 6, y: 4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-th1', 6, 4) },
      { id: 'shp-hf7-th2', type: 'shape', name: 'App · Thumb 2', shapeId: 'sharp-rect', boxW: 90, boxH: 130, fillColor: '#7A9B7A', fillOpacity: 100, strokeColor: '#7A9B7A', strokeWidth: 0, cornerRadius: 6, rotation: 0, animStyle: 'none', x: 12, y: 4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-th2', 12, 4) },
      { id: 'shp-hf7-th3', type: 'shape', name: 'App · Thumb 3', shapeId: 'sharp-rect', boxW: 90, boxH: 130, fillColor: '#C9A227', fillOpacity: 100, strokeColor: '#C9A227', strokeWidth: 0, cornerRadius: 6, rotation: 0, animStyle: 'none', x: 18, y: 4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-th3', 18, 4) },
      { id: 'shp-hf7-th4', type: 'shape', name: 'App · Thumb 4', shapeId: 'sharp-rect', boxW: 90, boxH: 130, fillColor: '#B85C5C', fillOpacity: 100, strokeColor: '#B85C5C', strokeWidth: 0, cornerRadius: 6, rotation: 0, animStyle: 'none', x: 24, y: 4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 3.1, speed: 1, animations: hf7InOut('hf7-th4', 24, 4) },
      // ---- Photo card (3.2-7.1s): sky-blue "photo" + green border, with
      // 5 person placeholders (head circles + shoulder pills). Grows in
      // 3.2-3.7s; two blur pulses (5.3-5.8s, 6.2-6.4s). ----
      { id: 'shp-hf7-photo', type: 'shape', name: 'Photo Card', shapeId: 'sharp-rect', boxW: 700, boxH: 440, fillColor: '#7EB6E8', fillOpacity: 100, strokeColor: '#10B981', strokeWidth: 8, cornerRadius: 4, rotation: 0, animStyle: 'none', x: -3.9, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-photo', -3.9, 0), ...hf7Blur('hf7-photo', -3.9, 0)] },
      { id: 'shp-hf7-p1h', type: 'shape', name: 'Photo · Person 1 Head', shapeId: 'circle', boxW: 70, boxH: 70, fillColor: '#8D5524', fillOpacity: 100, strokeColor: '#8D5524', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -19.5, y: -5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p1h', -19.5, -5), ...hf7Blur('hf7-p1h', -19.5, -5)] },
      { id: 'shp-hf7-p1s', type: 'shape', name: 'Photo · Person 1 Body', shapeId: 'pill', boxW: 110, boxH: 60, fillColor: '#E8E8E8', fillOpacity: 100, strokeColor: '#E8E8E8', strokeWidth: 0, cornerRadius: 30, rotation: 0, animStyle: 'none', x: -19.5, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p1s', -19.5, 12), ...hf7Blur('hf7-p1s', -19.5, 12)] },
      { id: 'shp-hf7-p2h', type: 'shape', name: 'Photo · Person 2 Head', shapeId: 'circle', boxW: 70, boxH: 70, fillColor: '#C68642', fillOpacity: 100, strokeColor: '#C68642', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -12.9, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p2h', -12.9, -8), ...hf7Blur('hf7-p2h', -12.9, -8)] },
      { id: 'shp-hf7-p2s', type: 'shape', name: 'Photo · Person 2 Body', shapeId: 'pill', boxW: 110, boxH: 60, fillColor: '#5C8A6B', fillOpacity: 100, strokeColor: '#5C8A6B', strokeWidth: 0, cornerRadius: 30, rotation: 0, animStyle: 'none', x: -12.9, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p2s', -12.9, 12), ...hf7Blur('hf7-p2s', -12.9, 12)] },
      { id: 'shp-hf7-p3h', type: 'shape', name: 'Photo · Person 3 Head', shapeId: 'circle', boxW: 70, boxH: 70, fillColor: '#E0AC69', fillOpacity: 100, strokeColor: '#E0AC69', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -3.9, y: -5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p3h', -3.9, -5), ...hf7Blur('hf7-p3h', -3.9, -5)] },
      { id: 'shp-hf7-p3s', type: 'shape', name: 'Photo · Person 3 Body', shapeId: 'pill', boxW: 110, boxH: 60, fillColor: '#D8A7B1', fillOpacity: 100, strokeColor: '#D8A7B1', strokeWidth: 0, cornerRadius: 30, rotation: 0, animStyle: 'none', x: -3.9, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p3s', -3.9, 12), ...hf7Blur('hf7-p3s', -3.9, 12)] },
      { id: 'shp-hf7-p4h', type: 'shape', name: 'Photo · Person 4 Head', shapeId: 'circle', boxW: 70, boxH: 70, fillColor: '#8D5524', fillOpacity: 100, strokeColor: '#8D5524', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 5.1, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p4h', 5.1, -8), ...hf7Blur('hf7-p4h', 5.1, -8)] },
      { id: 'shp-hf7-p4s', type: 'shape', name: 'Photo · Person 4 Body', shapeId: 'pill', boxW: 110, boxH: 60, fillColor: '#3B4A5C', fillOpacity: 100, strokeColor: '#3B4A5C', strokeWidth: 0, cornerRadius: 30, rotation: 0, animStyle: 'none', x: 5.1, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p4s', 5.1, 12), ...hf7Blur('hf7-p4s', 5.1, 12)] },
      { id: 'shp-hf7-p5h', type: 'shape', name: 'Photo · Person 5 Head', shapeId: 'circle', boxW: 70, boxH: 70, fillColor: '#C68642', fillOpacity: 100, strokeColor: '#C68642', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 11.5, y: -5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p5h', 11.5, -5), ...hf7Blur('hf7-p5h', 11.5, -5)] },
      { id: 'shp-hf7-p5s', type: 'shape', name: 'Photo · Person 5 Body', shapeId: 'pill', boxW: 110, boxH: 60, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 30, rotation: 0, animStyle: 'none', x: 11.5, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.2, duration: 3.9, speed: 1, animations: [...hf7Grow('hf7-p5s', 11.5, 12), ...hf7Blur('hf7-p5s', 11.5, 12)] },
      // ---- "Hyper Effects" (3.8-7.1s): slides in from the left, two blur
      // pulses with the photo card. ----
      makeTextOv({
        id: 'txt-hf7-hyper', text: 'Hyper Effects',
        fontFamily: 'Geist', fontSize: 110, fontWeight: 700, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -2.2, y: 5.6, startTime: 3.8, duration: 3.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'hf7-hyper-in', label: 'Slide In', startTime: 3.8, endTime: 4.1, easing: 'outCubic', from: { x: -60, y: 5.6, scale: 1, opacity: 0, blur: 0 }, to: { x: -2.2, y: 5.6, scale: 1, opacity: 1, blur: 0 } },
          ...hf7Blur('hf7-hyper', -2.2, 5.6),
        ],
      }),
      // ---- Fade to black (6.8-7.1s): full-frame black rect. ----
      { id: 'shp-hf7-black', type: 'shape', name: 'Fade to Black', shapeId: 'sharp-rect', boxW: 1780, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 6.8, duration: 0.3, speed: 1, animations: [
        { id: 'hf7-black-in', label: 'Fade In', startTime: 6.8, endTime: 7.1, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
      ] },
    ],
  },

  // v6.1 Flagship 100% Editable Flat-First Kinetic Motion Templates (Zero Shadows!)
  {
    id: 'full-v61-saas-launch-hero',
    name: 'Minimal SaaS Launch Hero',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Multi-anim'],
    popular: true,
    badge: '4.5s · Editable Kinetic',
    duration: 4.5,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#FFFFFF', fade: false, surfaceId: 'pure-white' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.05, rotation: 20 },
    camera: { posX: 0, posY: -0.2, posZ: 9.8, rotX: 6, rotY: -10, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-v61-saas-1',
        label: 'Hero Glide',
        startTime: 0.1,
        endTime: 2.3,
        easing: 'outExpo',
        from: { posX: -0.6, posY: -0.6, posZ: 7.4, rotX: 16, rotY: -24, rotZ: -3 },
        to: { posX: 0, posY: -0.25, posZ: 9.8, rotX: 4, rotY: 6, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'safari-browser',
        caseColor: '#18181b',
        browserStyle: 'safari-light',
        screenPreset: 'saas-dash',
        shadowPreset: 'none',
        shadowIntensity: 0,
        shadowWeight: 0,
        position: { x: 0, y: -1.05, z: 0 },
        scale: { x: 0.86, y: 0.86, z: 0.86 },
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-v61-saas-badge',
        text: 'NEW RELEASE · v2.0',
        fontFamily: 'Geist Mono',
        fontSize: 20,
        fontWeight: 700,
        color: '#FFFFFF',
        bgColor: '#09090B',
        bgOpacity: 100,
        autoContrast: false,
        y: -43,
        startTime: 0,
        duration: 4.5,
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'line',
        shadow: false,
      }),
      makeTextOv({
        id: 'txt-v61-saas-head',
        text: 'Ship Faster. Zero Clutter.',
        fontFamily: 'Geist',
        fontSize: 74,
        fontWeight: 800,
        color: '#09090B',
        y: -31,
        startTime: 0,
        duration: 4.5,
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'word',
        shadow: false,
      }),
      {
        id: 'card-v61-saas-1',
        type: 'callout',
        title: 'Conversion Lift',
        value: '+148%',
        badge: 'LIVE',
        tone: 'light',
        accentColor: '#09090B',
        x: 31,
        y: 26,
        scale: 0.88,
        opacity: 1,
        behind: false,
        hidden: false,
        startTime: 0.4,
        duration: 4.1,
        animation: 'pop',
        easing: 'outBack',
        speed: 0.45,
        shadow: false,
      },
    ],
  },
  {
    id: 'full-v61-word-swapper-reel',
    name: 'Kinetic Word-Swapper Promo',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Slow', 'Multi-anim'],
    popular: true,
    badge: '4.8s · Morph Pill',
    duration: 4.8,
    aspectRatio: 'youtube-16-9',
    background: { type: 'surface', color: '#F7F6F2', fade: false, surfaceId: 'warm-paper' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.0, rotation: 15 },
    camera: { posX: 0, posY: 0, posZ: 9.4, rotX: 4, rotY: 14, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-v61-ws-1',
        label: 'Warm Orbit',
        startTime: 0.1,
        endTime: 4.6,
        easing: 'inOutSine',
        from: { posX: 0.2, posY: 0, posZ: 9.6, rotX: 8, rotY: -18, rotZ: 0 },
        to: { posX: -0.2, posY: 0, posZ: 9.0, rotX: -2, rotY: 16, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'iphone-18-pro',
        caseColor: '#18181b',
        screenPreset: 'fintech',
        shadowPreset: 'none',
        shadowIntensity: 0,
        shadowWeight: 0,
        position: { x: 2.1, y: 0, z: 0 },
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-v61-ws-1',
        text: 'Design [Faster|Cleaner|Locally]',
        fontFamily: 'Geist',
        fontSize: 66,
        fontWeight: 800,
        align: 'left',
        color: '#09090B',
        accentColor: '#09090B',
        x: -18,
        y: -4,
        startTime: 0,
        duration: 4.8,
        kineticPreset: 'word-swapper-pill',
        kineticGranularity: 'word',
        shadow: false,
      }),
      makeTextOv({
        id: 'txt-v61-ws-2',
        text: 'Click any word to customize your launch reel.',
        fontFamily: 'Inter',
        fontSize: 28,
        fontWeight: 500,
        align: 'left',
        color: '#52525B',
        x: -18,
        y: 12,
        startTime: 0.2,
        duration: 4.6,
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'line',
        shadow: false,
      }),
    ],
  },
  {
    id: 'full-v61-editorial-behind-3d',
    name: 'Editorial Serif · Behind 3D',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Zoom', 'Slow'],
    popular: true,
    badge: '4.5s · Behind 3D',
    duration: 4.5,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#FFFFFF', fade: false, surfaceId: 'pure-white' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.08, rotation: 25 },
    camera: { posX: 0, posY: 0, posZ: 9.0, rotX: 6, rotY: -12, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-v61-ed-1',
        label: 'Editorial Push',
        startTime: 0.1,
        endTime: 4.2,
        easing: 'outQuart',
        from: { posX: 0, posY: 0.15, posZ: 10.6, rotX: 12, rotY: -22, rotZ: -4 },
        to: { posX: 0, posY: 0, posZ: 8.6, rotX: 2, rotY: 10, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'iphone-18-pro',
        caseColor: '#18181b',
        screenPreset: 'launch-card',
        shadowPreset: 'none',
        shadowIntensity: 0,
        shadowWeight: 0,
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-v61-ed-bg',
        text: 'CRAFTED',
        fontFamily: 'Instrument Serif',
        fontSize: 210,
        fontWeight: 400,
        color: '#09090B',
        colorOpacity: 90,
        y: -2,
        behind: true,
        startTime: 0,
        duration: 4.5,
        kineticPreset: 'split-curtain',
        kineticGranularity: 'line',
        shadow: false,
      }),
      makeTextOv({
        id: 'txt-v61-ed-sub',
        text: 'DESIGNED FOR MODERN PRODUCT TEAMS',
        fontFamily: 'Geist Mono',
        fontSize: 22,
        fontWeight: 600,
        letterSpacing: 3,
        color: '#52525B',
        y: 41,
        behind: false,
        startTime: 0.25,
        duration: 4.25,
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'word',
        shadow: false,
      }),
    ],
  },
  {
    id: 'full-v61-obsidian-kpi-proof',
    name: 'Obsidian Metric Proof Reel',
    category: 'Full',
    deviceType: 'Laptop',
    brand: 'Apple',
    movements: ['Zoom', 'Multi-anim'],
    popular: true,
    badge: '4.6s · KPI Surge',
    duration: 4.6,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#0A0A0B', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.15, rotation: 35 },
    camera: { posX: 0, posY: -0.1, posZ: 10.2, rotX: 8, rotY: -14, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-v61-kpi-1',
        label: 'Dark Reveal',
        startTime: 0.1,
        endTime: 2.4,
        easing: 'outExpo',
        from: { posX: -0.9, posY: 0.4, posZ: 7.8, rotX: 18, rotY: -28, rotZ: 0 },
        to: { posX: 0, posY: -0.2, posZ: 10.4, rotX: 6, rotY: 8, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'macbook-pro-14',
        caseColor: '#1e1f22',
        screenPreset: 'saas-dash',
        shadowPreset: 'none',
        shadowIntensity: 0,
        shadowWeight: 0,
        position: { x: 0, y: -0.55, z: 0 },
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-v61-kpi-kicker',
        text: 'SERIES A MILESTONE',
        fontFamily: 'Geist Mono',
        fontSize: 24,
        fontWeight: 700,
        fillPreset: 'siri',
        autoContrast: false,
        y: -40,
        startTime: 0,
        duration: 4.6,
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'word',
        shadow: false,
      }),
      makeTextOv({
        id: 'txt-v61-kpi-num',
        text: '$1.4M ARR · 99.9% UPTIME',
        fontFamily: 'Geist',
        fontSize: 66,
        fontWeight: 800,
        color: '#FAFAFA',
        y: -29,
        startTime: 0,
        duration: 4.6,
        kineticPreset: 'kpi-counter-surge',
        kineticGranularity: 'word',
        shadow: false,
      }),
    ],
  },
  {
    id: 'full-v61-swiss-grid-reels',
    name: 'Swiss Grid 9:16 Launch Hook',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Fast', 'Multi-anim'],
    popular: true,
    badge: '4.2s · 9:16 Vertical',
    duration: 4.2,
    aspectRatio: 'ig-reel',
    background: { type: 'surface', color: '#FFFFFF', fade: false, surfaceId: 'swiss-grid' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.05, rotation: 20 },
    camera: { posX: 0, posY: 0, posZ: 10.6, rotX: 4, rotY: -12, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-v61-sg-1',
        label: 'Vertical Snap',
        startTime: 0.1,
        endTime: 1.8,
        easing: 'outExpo',
        from: { posX: 0, posY: -1.2, posZ: 8.4, rotX: 20, rotY: -36, rotZ: -6 },
        to: { posX: 0, posY: 0.1, posZ: 10.6, rotX: 3, rotY: 8, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'iphone-18-pro',
        caseColor: '#18181b',
        screenPreset: 'ai-studio',
        shadowPreset: 'none',
        shadowIntensity: 0,
        shadowWeight: 0,
        position: { x: 0, y: 0.1, z: 0 },
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-v61-sg-head',
        text: 'MEET THE\nNEW STUDIO',
        fontFamily: 'Space Grotesk',
        fontSize: 78,
        fontWeight: 700,
        color: '#09090B',
        y: -36,
        startTime: 0,
        duration: 4.2,
        kineticPreset: 'elastic-pop',
        kineticGranularity: 'word',
        shadow: false,
      }),
      makeTextOv({
        id: 'txt-v61-sg-cta',
        text: 'START FREE TODAY →',
        fontFamily: 'Geist Mono',
        fontSize: 28,
        fontWeight: 700,
        color: '#FFFFFF',
        bgColor: '#09090B',
        bgOpacity: 100,
        autoContrast: false,
        y: 39,
        startTime: 0.35,
        duration: 3.85,
        kineticPreset: 'mask-slice-up',
        kineticGranularity: 'line',
        shadow: false,
      }),
    ],
  },
  {
    id: 'full-v61-brutalist-splitflap',
    name: 'Brutalist Split-Flap Feature',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Fast', 'Rotate'],
    popular: true,
    badge: '4.4s · Split-Flap',
    duration: 4.4,
    aspectRatio: 'youtube-16-9',
    background: { type: 'surface', color: '#F4F4F0', fade: false, surfaceId: 'brutalist-acid' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.0, rotation: 15 },
    camera: { posX: 0, posY: -0.2, posZ: 9.8, rotX: 6, rotY: 10, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-v61-bf-1',
        label: 'Mechanical Snap',
        startTime: 0.1,
        endTime: 1.6,
        easing: 'outQuart',
        from: { posX: 0.9, posY: -0.5, posZ: 8.2, rotX: 14, rotY: 28, rotZ: 4 },
        to: { posX: 0, posY: -0.35, posZ: 9.8, rotX: 4, rotY: -6, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'safari-browser',
        caseColor: '#09090b',
        browserStyle: 'arc-dark',
        screenPreset: 'commerce',
        shadowPreset: 'none',
        shadowIntensity: 0,
        shadowWeight: 0,
        position: { x: 0, y: -0.55, z: 0 },
      }),
    ],
    overlays: [
      makeTextOv({
        id: 'txt-v61-bf-head',
        text: 'SHIPPED.',
        fontFamily: 'Space Grotesk',
        fontSize: 72,
        fontWeight: 800,
        color: '#FFFFFF',
        autoContrast: false,
        y: -34,
        startTime: 0,
        duration: 4.4,
        kineticPreset: 'split-flap',
        kineticGranularity: 'char',
        shadow: false,
      }),
    ],
  },
  {
    id: 'full-launch-promo',
    name: 'Launch Promo · Text Behind 3D',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Multi-anim', 'Zoom', 'Spin'],
    popular: true,
    badge: '5.5s · 3 Tracks',
    duration: 5.5,
    aspectRatio: 'youtube-16-9',
    background: { type: 'image', color: '#06080f', fade: false, wallpaperId: 'emerald-aurora' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.2, rotation: 20 },
    camera: { posX: 0, posY: 0, posZ: 9.5, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-f1',
        label: 'Dramatic Intro',
        startTime: 0.2,
        endTime: 2.4,
        easing: 'outExpo',
        from: { posX: 0, posY: -0.8, posZ: 6.2, rotX: 24, rotY: -48, rotZ: -10 },
        to: { posX: 0, posY: 0, posZ: 9.4, rotX: 4, rotY: 16, rotZ: 0 },
      },
      {
        id: 'cam-f2',
        label: 'Hero Settle',
        startTime: 2.4,
        endTime: 5.2,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0, posZ: 9.4, rotX: 4, rotY: 16, rotZ: 0 },
        to: { posX: 0, posY: 0, posZ: 8.8, rotX: -4, rotY: -14, rotZ: 2 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-18-pro', caseColor: '#1b1d22', screenPreset: 'fintech', shadowPreset: 'standing', shadowWeight: 0.65 })],
    overlays: [
      makeTextOv({ id: 'txt-behind-1', text: 'INTRODUCING\nLVNPAY 3.0', fontSize: 148, y: -6, behind: true, startTime: 0.35, duration: 4.9, animation: 'fadeUp', animateOut: true }),
      makeTextOv({ id: 'txt-badge-1', text: 'NEW · BUILT WITH LVNROTATE', fontFamily: 'JetBrains Mono', fontSize: 26, fontWeight: 600, letterSpacing: 2, color: '#ecfdf5', bgColor: '#129e69', bgOpacity: 88, y: 40, behind: false, startTime: 1.0, duration: 4.1, easing: 'outBack', animation: 'reveal', shadow: false }),
    ],
  },
  {
    id: 'full-dual-ecosystem',
    name: 'Dual Device · Laptop + Phone',
    category: 'Full',
    deviceType: 'Laptop',
    brand: 'Apple',
    movements: ['Multi-anim', 'Slow', 'Rotate'],
    popular: true,
    badge: '5.0s · Dual 3D',
    duration: 5.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'image', color: '#0a0a0c', fade: false, wallpaperId: 'cyber-grid' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.15, rotation: 35 },
    camera: { posX: 0, posY: 0.3, posZ: 12.2, rotX: 12, rotY: -18, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-dual',
        label: 'Ecosystem Sweep',
        startTime: 0.2,
        endTime: 4.6,
        easing: 'inOutCubic',
        from: { posX: -0.5, posY: 0.5, posZ: 13.4, rotX: 16, rotY: -28, rotZ: 0 },
        to: { posX: 0.4, posY: 0.2, posZ: 11.4, rotX: 8, rotY: 16, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({ uid: 'dev-laptop', deviceId: 'macbook-pro-14', caseColor: '#1f2024', screenPreset: 'saas-dash', shadowPreset: 'standing', position: { x: -1.35, y: -0.25, z: -0.35 }, rotation: { x: 0, y: 12, z: 0 }, scale: { x: 0.94, y: 0.94, z: 0.94 } }),
      makeDevice({ uid: 'dev-phone', deviceId: 'iphone-18-pro', caseColor: '#27272c', screenPreset: 'fintech', shadowPreset: 'standing', position: { x: 2.85, y: -0.1, z: 0.65 }, rotation: { x: 0, y: -18, z: 0 }, scale: { x: 0.85, y: 0.85, z: 0.85 } }),
    ],
    overlays: [
      makeTextOv({ id: 'txt-dual-1', text: 'ONE PLATFORM. EVERY SCREEN.', fontFamily: 'Inter', fontSize: 54, fontWeight: 700, y: -40, behind: false, startTime: 0.25, duration: 4.5, animation: 'blurIn', animateBy: 'word' }),
    ],
  },
  {
    id: 'full-bright-clay',
    name: 'Bright Clay Editorial',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Multi-anim', 'Slow'],
    popular: true,
    badge: '4.8s · Editorial',
    duration: 4.8,
    aspectRatio: 'ig-reel',
    background: { type: 'image', color: '#f6f4ef', fade: false, wallpaperId: 'coral-glass' },
    environment: { mode: 'preset', presetId: 'dawn', intensity: 1.05, rotation: 10 },
    camera: { posX: 0, posY: 0, posZ: 9.8, rotX: 6, rotY: -16, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-clay',
        label: 'Editorial Drift',
        startTime: 0.2,
        endTime: 4.4,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0.2, posZ: 10.6, rotX: 14, rotY: -26, rotZ: -4 },
        to: { posX: 0, posY: -0.1, posZ: 9.2, rotX: -6, rotY: 20, rotZ: 3 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-air', caseColor: '#f4f2ec', screenPreset: 'commerce', shadowPreset: 'long-smooth', shadowWeight: 0.5, reflectionIntensity: 0.08, position: { x: 0, y: 0.15, z: 0 } })],
    overlays: [
      makeTextOv({ id: 'txt-clay-1', text: 'Designed\nFor Motion', fontFamily: 'Playfair Display', fontSize: 108, fontWeight: 700, lineHeight: 1.04, color: '#18181b', y: -28, behind: true, startTime: 0.2, duration: 4.4, animation: 'fadeUp', shadow: false }),
    ],
  },
  {
    id: 'full-3d-callouts',
    name: '3D Feature Callouts · SaaS',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Apple',
    movements: ['Multi-anim', 'Zoom', 'Fast'],
    popular: false,
    badge: '5.0s · SaaS Reel',
    duration: 5.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'image', color: '#090d24', fade: false, wallpaperId: 'cobalt-petals' },
    environment: { mode: 'preset', presetId: 'city', intensity: 1.15, rotation: 50 },
    camera: { posX: 0, posY: 0, posZ: 10.6, rotX: 10, rotY: -22, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-c1',
        label: 'Callout Zoom',
        startTime: 0.2,
        endTime: 2.5,
        easing: 'outQuint',
        from: { posX: -0.8, posY: 0.4, posZ: 8.2, rotX: 18, rotY: -36, rotZ: -4 },
        to: { posX: 0, posY: 0, posZ: 11.0, rotX: 5, rotY: 14, rotZ: 0 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'safari-browser', caseColor: '#1f2026', screenPreset: 'saas-dash', shadowPreset: 'diagonal-fade', shadowWeight: 0.65, position: { x: 0, y: -0.1, z: 0 } })],
    overlays: [
      makeTextOv({ id: 'txt-co-1', text: '60 FPS REALTIME WEBGL', fontFamily: 'Inter', fontSize: 32, fontWeight: 700, letterSpacing: 1, align: 'left', bgColor: '#2563eb', bgOpacity: 90, x: -24, y: -34, startTime: 0.45, duration: 4.3, easing: 'outBack', animation: 'slide' }),
      makeTextOv({ id: 'txt-co-2', text: 'ZERO WATERMARKS · 4K EXPORT', fontFamily: 'Inter', fontSize: 30, fontWeight: 700, letterSpacing: 1, align: 'right', color: '#052e16', bgColor: '#34d399', bgOpacity: 95, x: 22, y: 35, startTime: 1.1, duration: 3.6, easing: 'outBack', animation: 'shrinkIn' }),
    ],
  },
  {
    id: 'full-macbook-keynote',
    name: 'Keynote MacBook Unfold',
    category: 'Full',
    deviceType: 'Laptop',
    brand: 'Apple',
    movements: ['Multi-anim', 'Slow', 'Zoom'],
    popular: true,
    badge: '5.2s · Lid Open',
    duration: 5.2,
    aspectRatio: 'youtube-16-9',
    background: { type: 'image', color: '#09090b', fade: false, wallpaperId: 'obsidian-mesh' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.25, rotation: 30 },
    camera: { posX: 0, posY: 0.3, posZ: 10.6, rotX: 12, rotY: -18, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-kn-1',
        label: 'Keynote Glide',
        startTime: 0.2,
        endTime: 4.6,
        easing: 'outCubic',
        from: { posX: 0, posY: 0.55, posZ: 12.2, rotX: 24, rotY: -34, rotZ: 0 },
        to: { posX: 0, posY: 0.2, posZ: 9.6, rotX: 8, rotY: 14, rotZ: 0 },
      },
    ],
    devices: [
      makeDevice({
        uid: 'dev-1',
        deviceId: 'macbook-pro-16',
        caseColor: '#1c1d21',
        screenPreset: 'saas-dash',
        shadowPreset: 'standing',
        position: { x: 0, y: -0.35, z: 0 },
        animations: [
          { id: 'lid-kn', label: 'Lid Unfold', startTime: 0.2, endTime: 2.2, easing: 'outExpo', from: { x: 0, y: -0.35, z: 0, rx: 0, ry: 0, rz: 0, lidAngle: 12 }, to: { x: 0, y: -0.35, z: 0, rx: 0, ry: 0, rz: 0, lidAngle: 106 } },
        ],
      }),
    ],
    overlays: [
      makeTextOv({ id: 'txt-kn-1', text: 'POWER.\nREIMAGINED.', fontFamily: 'Archivo', fontSize: 136, y: -14, behind: true, startTime: 0.5, duration: 4.4, animation: 'fadeUp' }),
    ],
  },
  {
    id: 'full-appstore-reel',
    name: 'Vertical App Store Reel (9:16)',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Fast', 'Spin', 'Multi-anim'],
    popular: false,
    badge: '4.5s · Reels / Shorts',
    duration: 4.5,
    aspectRatio: 'ig-reel',
    background: { type: 'image', color: '#0c021c', fade: false, wallpaperId: 'violet-petals' },
    environment: { mode: 'preset', presetId: 'night', intensity: 1.25, rotation: 40 },
    camera: { posX: 0, posY: 0, posZ: 9.4, rotX: 4, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-reel-1',
        label: 'Reel Hook Spin',
        startTime: 0.1,
        endTime: 1.9,
        easing: 'outQuint',
        from: { posX: 0, posY: -1.6, posZ: 6.4, rotX: -20, rotY: -165, rotZ: 8 },
        to: { posX: 0, posY: 0.2, posZ: 9.6, rotX: 6, rotY: 12, rotZ: 0 },
      },
      {
        id: 'cam-reel-2',
        label: 'Hold Tilt',
        startTime: 1.9,
        endTime: 4.4,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0.2, posZ: 9.6, rotX: 6, rotY: 12, rotZ: 0 },
        to: { posX: 0, posY: 0.1, posZ: 9.1, rotX: -4, rotY: -12, rotZ: 0 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-18-pro', caseColor: '#1f1b2e', screenPreset: 'ai-studio', shadowPreset: 'standing', position: { x: 0, y: 0.15, z: 0 } })],
    overlays: [
      makeTextOv({ id: 'txt-rl-1', text: 'MEET PULSE AI', fontFamily: 'Archivo', fontSize: 74, y: -38, behind: false, startTime: 0.2, duration: 4.1, animation: 'reveal' }),
      makeTextOv({ id: 'txt-rl-2', text: 'DOWNLOAD FREE TODAY', fontFamily: 'Inter', fontSize: 28, fontWeight: 700, bgColor: '#ffffff', bgOpacity: 95, color: '#0a0a0b', y: 40, behind: false, startTime: 1.4, duration: 2.9, animation: 'shrinkIn', shadow: false }),
    ],
  },
  {
    id: 'full-watch-ad',
    name: 'Watch Ultra Sport Spot',
    category: 'Full',
    deviceType: 'Watch',
    brand: 'Apple',
    movements: ['Spin', 'Multi-anim'],
    popular: false,
    badge: '4.6s · Square 1:1',
    duration: 4.6,
    aspectRatio: 'square-1-1',
    background: { type: 'image', color: '#1c1917', fade: false, wallpaperId: 'copper-cinema' },
    environment: { mode: 'preset', presetId: 'sunset', intensity: 1.3, rotation: 25 },
    camera: { posX: 0, posY: 0, posZ: 7.8, rotX: 8, rotY: -16, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-wa-1',
        label: 'Wrist Spin',
        startTime: 0.15,
        endTime: 4.3,
        easing: 'inOutCubic',
        from: { posX: 0, posY: 0.2, posZ: 6.0, rotX: 24, rotY: -72, rotZ: -10 },
        to: { posX: 0, posY: -0.1, posZ: 8.2, rotX: -6, rotY: 36, rotZ: 6 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'watch-ultra-3', caseColor: '#a8a29e', screenPreset: 'fintech', shadowPreset: 'standing' })],
    overlays: [
      makeTextOv({ id: 'txt-wa-1', text: 'ULTRA\nPRECISION', fontFamily: 'Archivo', fontSize: 140, y: -4, behind: true, startTime: 0.3, duration: 4.1, animation: 'fadeUp' }),
    ],
  },
  {
    id: 'full-studio-monitor-tour',
    name: 'Studio Display Product Tour',
    category: 'Full',
    deviceType: 'Monitor',
    brand: 'Apple',
    movements: ['Zoom', 'Slow', 'Multi-anim'],
    popular: false,
    badge: '5.0s · 5K Showcase',
    duration: 5.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'image', color: '#e0f2fe', fade: false, wallpaperId: 'nordic-wave-light' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.1, rotation: 15 },
    camera: { posX: 0, posY: 0.2, posZ: 11.2, rotX: 6, rotY: -12, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-sd-1',
        label: 'Studio Pullback',
        startTime: 0.2,
        endTime: 4.4,
        easing: 'outQuart',
        from: { posX: -1.1, posY: 0.5, posZ: 7.4, rotX: 16, rotY: -32, rotZ: 0 },
        to: { posX: 0, posY: 0.1, posZ: 11.4, rotX: 4, rotY: 12, rotZ: 0 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'studio-display', caseColor: '#d1d5db', screenPreset: 'saas-dash', shadowPreset: 'standing', position: { x: 0, y: 0.15, z: 0 } })],
    overlays: [
      makeTextOv({ id: 'txt-sd-1', text: 'ANALYTICS AT 5K CLARITY', fontFamily: 'Onest', fontSize: 44, fontWeight: 700, color: '#0f172a', y: -40, behind: false, startTime: 0.4, duration: 4.2, animation: 'blurIn', shadow: false }),
    ],
  },
  {
    id: 'full-dark-typewriter',
    name: 'Minimal Noir Typewriter',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Apple',
    movements: ['Slow', 'Multi-anim'],
    popular: false,
    badge: '4.8s · Typewriter',
    duration: 4.8,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#09090B', fade: true, wallpaperId: 'obsidian-mesh' },
    environment: { mode: 'preset', presetId: 'night', intensity: 1.25, rotation: 60 },
    camera: { posX: 0, posY: 0, posZ: 9.2, rotX: 4, rotY: -16, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-tw-1',
        label: 'Noir Glide',
        startTime: 0.15,
        endTime: 4.5,
        easing: 'inOutSine',
        from: { posX: -1.4, posY: 0, posZ: 9.8, rotX: 10, rotY: -26, rotZ: 0 },
        to: { posX: -1.4, posY: 0, posZ: 8.8, rotX: -4, rotY: 12, rotZ: 0 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'iphone-18-pro', caseColor: '#18181b', screenPreset: 'launch-card', shadowPreset: 'standing', position: { x: -1.6, y: 0, z: 0 } })],
    overlays: [
      makeTextOv({ id: 'txt-tw-1', text: 'Ship faster.\nLook iconic.', fontFamily: 'JetBrains Mono', fontSize: 64, fontWeight: 700, align: 'left', x: 20, y: -4, behind: false, startTime: 0.35, duration: 4.2, animation: 'typewriter', speed: 1.4 }),
    ],
  },
  {
    id: 'full-tablet-studio',
    name: 'iPad Creative Suite Promo',
    category: 'Full',
    deviceType: 'Tablet',
    brand: 'Apple',
    movements: ['Rotate', 'Zoom', 'Multi-anim'],
    popular: false,
    badge: '5.0s · Tablet 3D',
    duration: 5.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'image', color: '#1e1b4b', fade: false, wallpaperId: 'sunset-dunes' },
    environment: { mode: 'preset', presetId: 'sunset', intensity: 1.15, rotation: 25 },
    camera: { posX: 0, posY: 0, posZ: 10.6, rotX: 10, rotY: -18, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [
      {
        id: 'cam-tb-1',
        label: 'Creative Sweep',
        startTime: 0.2,
        endTime: 4.5,
        easing: 'outCubic',
        from: { posX: 0, posY: -0.4, posZ: 7.6, rotX: 24, rotY: -40, rotZ: -8 },
        to: { posX: 0, posY: 0, posZ: 10.4, rotX: 4, rotY: 16, rotZ: 0 },
      },
    ],
    devices: [makeDevice({ uid: 'dev-1', deviceId: 'ipad-pro-m1', caseColor: '#27272a', screenPreset: 'commerce', shadowPreset: 'diagonal-fade' })],
    overlays: [
      makeTextOv({ id: 'txt-tb-1', text: 'CREATE\nWITHOUT LIMITS', fontFamily: 'Archivo', fontSize: 122, y: -8, behind: true, startTime: 0.4, duration: 4.3, animation: 'cascade' }),
    ],
  },
  // ---- Plan 2, video #3 Scene 1 "Referral Mosaic · Follow Every Move" (0.0-4.0s) ----
  // A single continuous 2x3 mosaic (1920x1620 source, no hard cuts): one tall
  // collage scrolling upward with eased dwells. The grid never moves; content
  // cards rise one row (33.33%) per scroll beat and fade at the cell edges.
  // Screen-space: no camera clips; every pose is stage % = frame %.
  // Design canvas for aspectRatio 'fb-post' (1428x1200) is 1190x1000 design px
  // (scaleUnit = min(w,h)/1000 = 1.2; x/y are % of full stage width/height).
  // Phones are FLAT overlays, not 3D devices: a real iPhone's screen is the
  // baked 'placeholder' preset, which would lock all screen content — here the
  // screen UI *is* the content, so every line is its own editable overlay.
  // Spec: .reanimate/fomo/scene1-spec.md. All copy is generic ("pulse").
{
  id: 'full-clone-referral-mosaic-follow',
  name: 'Referral Mosaic · Follow Every Move',
  category: 'Full',
  deviceType: 'Phone',
  brand: 'Generic',
  movements: ['Scroll', 'Count-Up', 'Multi-anim'],
  popular: true,
  badge: '4.0s · Editable',
  duration: 4.0,
  aspectRatio: 'fb-post',
  background: { type: 'color', color: '#0B0B12', fade: false, surfaceId: 'obsidian-flat' },
  environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
  camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
  cameraAnimations: [],
  hideDevices: true,
  devices: [],
  overlays: [
    // ============ CELL PANELS (behind everything) ============
    // Periwinkle gradient panels (TL / ML / BL rows, left column + TR).
    { id: 'svg-fomo-p-tl', type: 'svg', name: 'Panel · Top Left', svgXml: fomoPanelSvg(), boxW: 595, boxH: 333, color: '#6E70E8', accentColor: '#D9DBFF', overrideColor: false, animStyle: 'none', x: -25, y: -33.33, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [] },
    { id: 'svg-fomo-p-tr', type: 'svg', name: 'Panel · Top Right', svgXml: fomoPanelSvg(), boxW: 595, boxH: 333, color: '#6E70E8', accentColor: '#D9DBFF', overrideColor: false, animStyle: 'none', x: 25, y: -33.33, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 2.7, speed: 1, animations: fomoFade('fomo-p-tr', 25, -33.33, 2.6, 2.7, true) },
    { id: 'svg-fomo-p-ml', type: 'svg', name: 'Panel · Middle Left', svgXml: fomoPanelSvg(), boxW: 595, boxH: 333, color: '#6E70E8', accentColor: '#D9DBFF', overrideColor: false, animStyle: 'none', x: -25, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-p-ml', -25, 0, 0.3, 0.5) },
    { id: 'shp-fomo-p-mr', type: 'shape', name: 'Panel · Middle Right', shapeId: 'sharp-rect', boxW: 595, boxH: 333, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#0B0B12', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 25, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.6, speed: 1, animations: fomoFade('fomo-p-mr', 25, 0, 1.3, 1.6, true) },
    { id: 'svg-fomo-p-mr2', type: 'svg', name: 'Panel · Middle Right (gradient)', svgXml: fomoPanelSvg(), boxW: 595, boxH: 333, color: '#6E70E8', accentColor: '#D9DBFF', overrideColor: false, animStyle: 'none', x: 25, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 1.1, duration: 2.9, speed: 1, animations: fomoPanelIn('fomo-p-mr2', 25, 0, 1.1, 1.6) },
    { id: 'shp-fomo-p-bl', type: 'shape', name: 'Panel · Bottom Left', shapeId: 'sharp-rect', boxW: 595, boxH: 333, fillColor: '#14142E', fillOpacity: 100, strokeColor: '#14142E', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -25, y: 33.33, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [] },
    { id: 'svg-fomo-p-bl2', type: 'svg', name: 'Panel · Bottom Left (gradient)', svgXml: fomoPanelSvg(), boxW: 595, boxH: 333, color: '#6E70E8', accentColor: '#D9DBFF', overrideColor: false, animStyle: 'none', x: -25, y: 33.33, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 3.1, duration: 0.9, speed: 1, animations: fomoPanelIn('fomo-p-bl2', -25, 33.33, 3.1, 3.4) },
    { id: 'shp-fomo-p-br', type: 'shape', name: 'Panel · Bottom Right', shapeId: 'sharp-rect', boxW: 595, boxH: 333, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#0B0B12', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 25, y: 33.33, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [] },

    // ============ A. "pulse" logo card, TL (0.0-0.2s, exits up) ============
    makeTextOv({
      id: 'txt-fomo-logo-a', text: 'pulse',
      fontFamily: 'Geist', fontSize: 44, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -25, y: -33.33, startTime: 0, duration: 0.2,
      animation: 'none', kineticPreset: 'none',
      animations: fomoOutUp('fomo-logo-a', -25, -33.33, 0, 0.2),
    }),

    // ============ B. Rewards phone #1, TL (0.1-1.9s) ============
    // Phone body + screen. Every screen part shares fomoIn (0.1-0.4s) and
    // fomoOutUp (1.6-1.9s); the literal pose is the resting pose.
    { id: 'shp-fomo-r1-body', type: 'shape', name: 'Rewards Phone 1 · Body', shapeId: 'sharp-rect', boxW: 223, boxH: 380, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -25, y: -33.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.1, duration: 1.8, speed: 1, animations: [...fomoIn('fomo-r1-body', -25, -33.33, 0.1, 0.4), ...fomoOutUp('fomo-r1-body', -25, -33.33, 1.6, 1.9)] },
    makeTextOv({
      id: 'txt-fomo-r1-status', text: '9:41',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -31.5, y: -49.5, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-r1-status', -31.5, -49.5, 0.1, 0.4), ...fomoOutUp('fomo-r1-status', -31.5, -49.5, 1.6, 1.9)],
    }),
    makeTextOv({
      id: 'txt-fomo-r1-label', text: 'Total rewards earned',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'left',
      lineHeight: 1.15, x: -29.5, y: -44, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-r1-label', -29.5, -44, 0.1, 0.4), ...fomoOutUp('fomo-r1-label', -29.5, -44, 1.6, 1.9)],
    }),
    makeTextOv({
      id: 'txt-fomo-r1-total', text: '$1,623.45',
      fontFamily: 'Geist', fontSize: 38, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -24.6, y: -40.5, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-r1-total', -24.6, -40.5, 0.1, 0.4), ...fomoOutUp('fomo-r1-total', -24.6, -40.5, 1.6, 1.9)],
    }),
    makeTextOv({
      id: 'txt-fomo-r1-week', text: '+$423.45 this week',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#22C55E', align: 'left',
      lineHeight: 1.15, x: -29.5, y: -37, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoIn('fomo-r1-week', -29.5, -37, 0.1, 0.4), ...fomoOutUp('fomo-r1-week', -29.5, -37, 1.6, 1.9)],
    }),
    {
      id: 'svg-fomo-r1-bars', type: 'svg', name: 'Rewards Phone 1 · Bar Chart', svgXml: fomoBarsSvg(),
      boxW: 120, boxH: 60, strokeWidth: 0, color: '#6D6DF0', accentColor: '#6D6DF0', overrideColor: false, animStyle: 'none',
      x: -16, y: -40, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
      startTime: 0.1, duration: 1.8, speed: 1,
      animations: [...fomoIn('fomo-r1-bars', -16, -40, 0.1, 0.4), ...fomoOutUp('fomo-r1-bars', -16, -40, 1.6, 1.9)],
    },
    { id: 'shp-fomo-r1-link', type: 'shape', name: 'Rewards Phone 1 · Link Pill', shapeId: 'pill', boxW: 180, boxH: 28, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 14, rotation: 0, animStyle: 'none', x: -25, y: -33.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.1, duration: 1.8, speed: 1, animations: [...fomoIn('fomo-r1-link', -25, -33.5, 0.1, 0.4), ...fomoOutUp('fomo-r1-link', -25, -33.5, 1.6, 1.9)] },
    makeTextOv({
      id: 'txt-fomo-r1-link', text: 'pulse.app/leo',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'center',
      lineHeight: 1.15, x: -25, y: -33.5, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-r1-link-t', -25, -33.5, 0.1, 0.4), ...fomoOutUp('fomo-r1-link-t', -25, -33.5, 1.6, 1.9)],
    }),
    { id: 'shp-fomo-r1-ref', type: 'shape', name: 'Rewards Phone 1 · Referrals Card', shapeId: 'sharp-rect', boxW: 75, boxH: 55, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -28.6, y: -27.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.1, duration: 1.8, speed: 1, animations: [...fomoIn('fomo-r1-ref', -28.6, -27.4, 0.1, 0.4), ...fomoOutUp('fomo-r1-ref', -28.6, -27.4, 1.6, 1.9)] },
    makeTextOv({
      id: 'txt-fomo-r1-ref', text: 'Referrals\n$0.00',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.4, x: -29.6, y: -26.95, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-r1-ref-t', -29.6, -26.95, 0.1, 0.4), ...fomoOutUp('fomo-r1-ref-t', -29.6, -26.95, 1.6, 1.9)],
    }),
    { id: 'shp-fomo-r1-cre', type: 'shape', name: 'Rewards Phone 1 · Creator Card', shapeId: 'sharp-rect', boxW: 75, boxH: 55, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -21.9, y: -27.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.1, duration: 1.8, speed: 1, animations: [...fomoIn('fomo-r1-cre', -21.9, -27.4, 0.1, 0.4), ...fomoOutUp('fomo-r1-cre', -21.9, -27.4, 1.6, 1.9)] },
    makeTextOv({
      id: 'txt-fomo-r1-cre', text: 'Creator\n$1,623.45',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.4, x: -22.2, y: -26.95, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-r1-cre-t', -22.2, -26.95, 0.1, 0.4), ...fomoOutUp('fomo-r1-cre-t', -22.2, -26.95, 1.6, 1.9)],
    }),
    { id: 'shp-fomo-r1-claim', type: 'shape', name: 'Rewards Phone 1 · Claim Button', shapeId: 'pill', boxW: 120, boxH: 26, fillColor: '#5B5BD6', fillOpacity: 100, strokeColor: '#5B5BD6', strokeWidth: 0, cornerRadius: 13, rotation: 0, animStyle: 'none', x: -21.5, y: -23.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.1, duration: 1.8, speed: 1, animations: [...fomoIn('fomo-r1-claim', -21.5, -23.4, 0.1, 0.4), ...fomoOutUp('fomo-r1-claim', -21.5, -23.4, 1.6, 1.9)] },
    makeTextOv({
      id: 'txt-fomo-r1-claim', text: 'Claim rewards',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -21.5, y: -23.4, startTime: 0.1, duration: 1.8,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoIn('fomo-r1-claim-t', -21.5, -23.4, 0.1, 0.4), ...fomoOutUp('fomo-r1-claim-t', -21.5, -23.4, 1.6, 1.9)],
    }),
    // Coin logo floating left of rewards phone #1, drifting down-left.
    { id: 'shp-fomo-coin-a', type: 'shape', name: 'Coin · Logo', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#5B5BD6', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -38, y: -33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.1, duration: 1.5, speed: 1, animations: [
      { id: 'fomo-coin-a-in', label: 'Rise In', startTime: 0.1, endTime: 0.4, easing: 'outCubic', from: { x: -38, y: 0, scale: 1.12, opacity: 0, blur: 4 }, to: { x: -38, y: -33, scale: 1, opacity: 1, blur: 0 } },
      { id: 'fomo-coin-a-drift', label: 'Drift', startTime: 0.4, endTime: 1.6, easing: 'outSine', from: { x: -38, y: -33, scale: 1, opacity: 1 }, to: { x: -40, y: -28, scale: 1, opacity: 1 } },
    ] },
    makeTextOv({
      id: 'txt-fomo-coin-a', text: 'p',
      fontFamily: 'Geist', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -38, y: -33, startTime: 0.1, duration: 1.5,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [
        { id: 'fomo-coin-a-t-in', label: 'Rise In', startTime: 0.1, endTime: 0.4, easing: 'outCubic', from: { x: -38, y: 0, scale: 1.12, opacity: 0, blur: 4 }, to: { x: -38, y: -33, scale: 1, opacity: 1, blur: 0 } },
        { id: 'fomo-coin-a-t-drift', label: 'Drift', startTime: 0.4, endTime: 1.6, easing: 'outSine', from: { x: -38, y: -33, scale: 1, opacity: 1 }, to: { x: -40, y: -28, scale: 1, opacity: 1 } },
      ],
    }),

    // ============ C. Kain profile phone, TR (0.0-4.0s, holds) ============
    { id: 'shp-fomo-k-body', type: 'shape', name: 'Kain Phone · Body', shapeId: 'sharp-rect', boxW: 248, boxH: 395, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 27.6, y: -30.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.65, speed: 1, animations: fomoOutUp('fomo-k-body', 27.6, -30.9, 2.35, 2.65) },
    makeTextOv({
      id: 'txt-fomo-k-status', text: '9:41',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 19.2, y: -45.7, startTime: 0, duration: 2.65,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-k-status', 19.2, -45.7, 2.35, 2.65),
    }),
    { id: 'shp-fomo-k-av', type: 'shape', name: 'Kain Phone · Avatar', shapeId: 'circle', boxW: 40, boxH: 40, fillColor: '#7C3AED', fillOpacity: 100, strokeColor: '#7C3AED', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 18.4, y: -41.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.65, speed: 1, animations: fomoOutUp('fomo-k-av', 18.4, -41.2, 2.35, 2.65) },
    makeTextOv({
      id: 'txt-fomo-k-av', text: 'K',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 18.4, y: -41.2, startTime: 0, duration: 2.65,
      animation: 'none', kineticPreset: 'none', autoContrast: false, animations: fomoOutUp('fomo-k-av-t', 18.4, -41.2, 2.35, 2.65),
    }),
    { id: 'shp-fomo-k-rew', type: 'shape', name: 'Kain Phone · Rewards Pill', shapeId: 'pill', boxW: 62, boxH: 22, fillColor: '#5B5BD6', fillOpacity: 100, strokeColor: '#5B5BD6', strokeWidth: 0, cornerRadius: 11, rotation: 0, animStyle: 'none', x: 28.2, y: -40.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.65, speed: 1, animations: fomoOutUp('fomo-k-rew', 28.2, -40.4, 2.35, 2.65) },
    makeTextOv({
      id: 'txt-fomo-k-rew', text: 'Rewards',
      fontFamily: 'Geist', fontSize: 10, fontWeight: 600, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 28.2, y: -40.4, startTime: 0, duration: 2.65,
      animation: 'none', kineticPreset: 'none', autoContrast: false, animations: fomoOutUp('fomo-k-rew-t', 28.2, -40.4, 2.35, 2.65),
    }),
    makeTextOv({
      id: 'txt-fomo-k-name', text: 'Kain\n@BigTrades22',
      fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.4, x: 20.7, y: -37.85, startTime: 0, duration: 2.65,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-k-name', 20.7, -37.85, 2.35, 2.65),
    }),
    makeTextOv({
      id: 'txt-fomo-k-bio', text: 'Trading charts & chasing green candles',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 400, color: '#A1A1AA', align: 'left',
      lineHeight: 1.15, x: 25.2, y: -35.2, startTime: 0, duration: 2.65,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-k-bio', 25.2, -35.2, 2.35, 2.65),
    }),
    makeTextOv({
      id: 'txt-fomo-k-stats', text: '322 Following   12.8k Followers',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 23.1, y: -33.7, startTime: 0, duration: 2.65,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-k-stats', 23.1, -33.7, 2.35, 2.65),
    }),
    // Positions rows (0.0-1.4s, crossfade out) — inner screen scroll.
    makeTextOv({
      id: 'txt-fomo-k-pos', text: 'Positions (4)',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 20.15, y: -30.1, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos', 20.15, -30.1, 1.2, 1.4, true),
    }),
    makeTextOv({
      id: 'txt-fomo-k-pos1a', text: 'SpaceX  4x Long',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 22.6, y: -25.3, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos1a', 22.6, -25.3, 1.2, 1.4, true),
    }),
    makeTextOv({
      id: 'txt-fomo-k-pos1b', text: '$32,443.57',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 30.45, y: -25.3, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos1b', 30.45, -25.3, 1.2, 1.4, true),
    }),
    makeTextOv({
      id: 'txt-fomo-k-pos2a', text: 'GME  2x Short',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 22.65, y: -22, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos2a', 22.65, -22, 1.2, 1.4, true),
    }),
    makeTextOv({
      id: 'txt-fomo-k-pos2b', text: '$22,793.57',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 30.45, y: -22, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos2b', 30.45, -22, 1.2, 1.4, true),
    }),
    makeTextOv({
      id: 'txt-fomo-k-pos3a', text: 'BTC',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 21, y: -18.7, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos3a', 21, -18.7, 1.2, 1.4, true),
    }),
    makeTextOv({
      id: 'txt-fomo-k-pos3b', text: '$4,270.23',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 30.75, y: -18.7, startTime: 0, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-k-pos3b', 30.75, -18.7, 1.2, 1.4, true),
    }),
    // Activity rows (1.2-4.0s, crossfade in).
    makeTextOv({
      id: 'txt-fomo-k-act', text: 'Activity',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 19.65, y: -30.9, startTime: 1.2, duration: 1.45,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-k-act', 19.65, -30.9, 1.2, 1.4, false), ...fomoOutUp('fomo-k-act', 19.65, -30.9, 2.35, 2.65)],
    }),
    makeTextOv({
      id: 'txt-fomo-k-act1', text: 'alex opened a trade\nSPCX  +$212.04K',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.25, x: 22.4, y: -27.3, startTime: 1.2, duration: 1.45,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-k-act1', 22.4, -27.3, 1.2, 1.4, false), ...fomoOutUp('fomo-k-act1', 22.4, -27.3, 2.35, 2.65)],
    }),
    makeTextOv({
      id: 'txt-fomo-k-act2', text: 'alex traded\nBTC  +$224.37K',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.25, x: 22.4, y: -22.3, startTime: 1.2, duration: 1.45,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-k-act2', 22.4, -22.3, 1.2, 1.4, false), ...fomoOutUp('fomo-k-act2', 22.4, -22.3, 2.35, 2.65)],
    }),
    makeTextOv({
      id: 'txt-fomo-k-act3', text: 'alex Closed\nHYPE  +$227.00K',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.25, x: 22.4, y: -17.3, startTime: 1.2, duration: 1.45,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-k-act3', 22.4, -17.3, 1.2, 1.4, false), ...fomoOutUp('fomo-k-act3', 22.4, -17.3, 2.35, 2.65)],
    }),

    // ============ D. "refer users" card, ML (0.0-0.5s, exits up) ============
    makeTextOv({
      id: 'txt-fomo-refer-a', text: 'refer users',
      fontFamily: 'Geist', fontSize: 52, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -25, y: 0, startTime: 0, duration: 0.5,
      animation: 'none', kineticPreset: 'none',
      animations: fomoOutUp('fomo-refer-a', -25, 0, 0.3, 0.5),
    }),
    { id: 'shp-fomo-av-a1', type: 'shape', name: 'Refer Avatars · 1', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -40, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a1', -40, -8, 0.3, 0.5) },
    { id: 'shp-fomo-av-a2', type: 'shape', name: 'Refer Avatars · 2', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#22C55E', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -30, y: -12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a2', -30, -12, 0.3, 0.5) },
    { id: 'shp-fomo-av-a3', type: 'shape', name: 'Refer Avatars · 3', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#EC4899', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -20, y: -12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a3', -20, -12, 0.3, 0.5) },
    { id: 'shp-fomo-av-a4', type: 'shape', name: 'Refer Avatars · 4', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#8B5CF6', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -10, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a4', -10, -8, 0.3, 0.5) },
    { id: 'shp-fomo-av-a5', type: 'shape', name: 'Refer Avatars · 5', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#34D399', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -40, y: 8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a5', -40, 8, 0.3, 0.5) },
    { id: 'shp-fomo-av-a6', type: 'shape', name: 'Refer Avatars · 6', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#F97316', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -10, y: 8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a6', -10, 8, 0.3, 0.5) },
    { id: 'shp-fomo-av-a7', type: 'shape', name: 'Refer Avatars · 7', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#38BDF8', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -25, y: 12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.5, speed: 1, animations: fomoOutUp('fomo-av-a7', -25, 12, 0.3, 0.5) },

    // ============ E. "N referred" count, ML (0.4-2.6s, stepped) ============
    makeTextOv({
      id: 'txt-fomo-n1', text: '202 referred',
      fontFamily: 'Geist', fontSize: 55, fontWeight: 700, color: '#6B7280', align: 'center',
      lineHeight: 1.15, x: -32, y: 0, startTime: 0.4, duration: 0.4,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoFade('fomo-n1', -32, 0, 0.4, 0.5, false), ...fomoFade('fomo-n1', -32, 0, 0.7, 0.8, true)],
    }),
    makeTextOv({
      id: 'txt-fomo-n2', text: '212 referred',
      fontFamily: 'Geist', fontSize: 55, fontWeight: 700, color: '#6B7280', align: 'center',
      lineHeight: 1.15, x: -32, y: 0, startTime: 0.7, duration: 0.6,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoFade('fomo-n2', -32, 0, 0.7, 0.8, false), ...fomoFade('fomo-n2', -32, 0, 1.2, 1.3, true)],
    }),
    makeTextOv({
      id: 'txt-fomo-n3', text: '222 referred',
      fontFamily: 'Geist', fontSize: 55, fontWeight: 700, color: '#6B7280', align: 'center',
      lineHeight: 1.15, x: -32, y: 0, startTime: 1.2, duration: 0.6,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoFade('fomo-n3', -32, 0, 1.2, 1.3, false), ...fomoFade('fomo-n3', -32, 0, 1.7, 1.8, true)],
    }),
    makeTextOv({
      id: 'txt-fomo-n4', text: '232 referred',
      fontFamily: 'Geist', fontSize: 55, fontWeight: 700, color: '#6B7280', align: 'center',
      lineHeight: 1.15, x: -32, y: 0, startTime: 1.7, duration: 0.9,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoFade('fomo-n4', -32, 0, 1.7, 1.8, false), ...fomoOutUp('fomo-n4', -32, 0, 2.4, 2.6)],
    }),
    // Count avatars sliding in from the right (staggered).
    { id: 'shp-fomo-av-n1', type: 'shape', name: 'Count Avatars · 1', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#111827', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -20.1, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.3, duration: 1.3, speed: 1, animations: [
      { id: 'fomo-av-n1-in', label: 'Slide In', startTime: 1.3, endTime: 1.6, easing: 'outCubic', from: { x: 15, y: 0, scale: 1, opacity: 0 }, to: { x: -20.1, y: 0, scale: 1, opacity: 1 } },
      ...fomoOutUp('fomo-av-n1', -20.1, 0, 2.4, 2.6),
    ] },
    { id: 'shp-fomo-av-n2', type: 'shape', name: 'Count Avatars · 2', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -19.5, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.5, duration: 1.1, speed: 1, animations: [
      { id: 'fomo-av-n2-in', label: 'Slide In', startTime: 1.5, endTime: 1.8, easing: 'outCubic', from: { x: 15, y: 0, scale: 1, opacity: 0 }, to: { x: -19.5, y: 0, scale: 1, opacity: 1 } },
      ...fomoOutUp('fomo-av-n2', -19.5, 0, 2.4, 2.6),
    ] },
    { id: 'shp-fomo-av-n3', type: 'shape', name: 'Count Avatars · 3', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#38BDF8', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -19, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.6, duration: 1.0, speed: 1, animations: [
      { id: 'fomo-av-n3-in', label: 'Slide In', startTime: 1.6, endTime: 1.9, easing: 'outCubic', from: { x: 15, y: 0, scale: 1, opacity: 0 }, to: { x: -19, y: 0, scale: 1, opacity: 1 } },
      ...fomoOutUp('fomo-av-n3', -19, 0, 2.4, 2.6),
    ] },

    // ============ F. Activity feed card, MR (0.0-3.2s) ============
    { id: 'shp-fomo-f1', type: 'shape', name: 'Feed · Card 1', shapeId: 'sharp-rect', boxW: 278, boxH: 110, fillColor: '#111118', fillOpacity: 100, strokeColor: '#2A2A33', strokeWidth: 1, cornerRadius: 16, rotation: 0, animStyle: 'none', x: 26.8, y: -8.35, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: fomoFade('fomo-f1', 26.8, -8.35, 1.4, 1.7, true) },
    makeTextOv({
      id: 'txt-fomo-f1', text: 'kain  increased  4x Long  12m\nSPCX   $134.4K  at  $175.18',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 2.2, x: 22.1, y: -8.35, startTime: 0, duration: 1.7,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-f1-t', 22.1, -8.35, 1.4, 1.7, true),
    }),
    { id: 'shp-fomo-f2', type: 'shape', name: 'Feed · Card 2', shapeId: 'sharp-rect', boxW: 278, boxH: 110, fillColor: '#111118', fillOpacity: 100, strokeColor: '#2A2A33', strokeWidth: 1, cornerRadius: 16, rotation: 0, animStyle: 'none', x: 26.8, y: 4.0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: fomoFade('fomo-f2', 26.8, 4.0, 1.4, 1.7, true) },
    makeTextOv({
      id: 'txt-fomo-f2', text: 'kain  opened a trade  3h\nHYPE   5 buys, 10 sells   +$215.1K',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 2.2, x: 22.1, y: 4.0, startTime: 0, duration: 1.7,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-f2-t', 22.1, 4.0, 1.4, 1.7, true),
    }),

    // ============ G. Rewards phone #2, BL (0.0-4.0s, holds) ============
    { id: 'shp-fomo-r2-body', type: 'shape', name: 'Rewards Phone 2 · Body', shapeId: 'sharp-rect', boxW: 223, boxH: 380, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: -25, y: 33.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: fomoOutUp('fomo-r2-body', -25, 33.33, 3.0, 3.3) },
    makeTextOv({
      id: 'txt-fomo-r2-status', text: '9:41',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -31.5, y: 17.2, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-r2-status', -31.5, 17.2, 3.0, 3.3),
    }),
    makeTextOv({
      id: 'txt-fomo-r2-label', text: 'Total rewards earned',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'left',
      lineHeight: 1.15, x: -29.5, y: 22.7, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-r2-label', -29.5, 22.7, 3.0, 3.3),
    }),
    // Total steps: $1,623.45 (0.0-1.3) → $2,628.48 (1.3-1.6) → $3,920.67
    // (1.6-1.9) → $4,925.70 (1.9-4.0). Four stepped texts, one slot.
    makeTextOv({
      id: 'txt-fomo-r2-t1', text: '$1,623.45',
      fontFamily: 'Geist', fontSize: 38, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -24.6, y: 26.2, startTime: 0, duration: 1.38,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-r2-t1', -24.6, 26.2, 1.3, 1.38, true),
    }),
    makeTextOv({
      id: 'txt-fomo-r2-t2', text: '$2,628.48',
      fontFamily: 'Geist', fontSize: 38, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -24.6, y: 26.2, startTime: 1.3, duration: 0.38,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-r2-t2', -24.6, 26.2, 1.3, 1.38, false), ...fomoFade('fomo-r2-t2', -24.6, 26.2, 1.6, 1.68, true)],
    }),
    makeTextOv({
      id: 'txt-fomo-r2-t3', text: '$3,920.67',
      fontFamily: 'Geist', fontSize: 38, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -24.6, y: 26.2, startTime: 1.6, duration: 0.30,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-r2-t3', -24.6, 26.2, 1.6, 1.68, false), ...fomoFade('fomo-r2-t3', -24.6, 26.2, 1.82, 1.90, true)],
    }),
    makeTextOv({
      id: 'txt-fomo-r2-t4', text: '$4,925.70',
      fontFamily: 'Geist', fontSize: 38, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: -24.6, y: 26.2, startTime: 1.82, duration: 1.48,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoFade('fomo-r2-t4', -24.6, 26.2, 1.82, 1.90, false), ...fomoOutUp('fomo-r2-t4', -24.6, 26.2, 3.0, 3.3)],
    }),
    makeTextOv({
      id: 'txt-fomo-r2-week', text: '+$423.45 this week',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#22C55E', align: 'left',
      lineHeight: 1.15, x: -29.5, y: 29.7, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', autoContrast: false, animations: fomoOutUp('fomo-r2-week', -29.5, 29.7, 3.0, 3.3),
    }),
    {
      id: 'svg-fomo-r2-bars', type: 'svg', name: 'Rewards Phone 2 · Bar Chart', svgXml: fomoBarsSvg(),
      boxW: 120, boxH: 60, strokeWidth: 0, color: '#6D6DF0', accentColor: '#6D6DF0', overrideColor: false, animStyle: 'none',
      x: -16, y: 26.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
      startTime: 0, duration: 3.3, speed: 1, animations: fomoOutUp('fomo-r2-bars', -16, 26.7, 3.0, 3.3),
    },
    { id: 'shp-fomo-r2-link', type: 'shape', name: 'Rewards Phone 2 · Link Pill', shapeId: 'pill', boxW: 180, boxH: 28, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 14, rotation: 0, animStyle: 'none', x: -25, y: 33.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: fomoOutUp('fomo-r2-link', -25, 33.2, 3.0, 3.3) },
    makeTextOv({
      id: 'txt-fomo-r2-link', text: 'pulse.app/leo',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'center',
      lineHeight: 1.15, x: -25, y: 33.2, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-r2-link-t', -25, 33.2, 3.0, 3.3),
    }),
    { id: 'shp-fomo-r2-ref', type: 'shape', name: 'Rewards Phone 2 · Referrals Card', shapeId: 'sharp-rect', boxW: 75, boxH: 55, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -28.6, y: 39.25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: fomoOutUp('fomo-r2-ref', -28.6, 39.25, 3.0, 3.3) },
    makeTextOv({
      id: 'txt-fomo-r2-ref', text: 'Referrals\n$3,302.21',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.4, x: -29.6, y: 39.7, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-r2-ref-t', -29.6, 39.7, 3.0, 3.3),
    }),
    { id: 'shp-fomo-r2-cre', type: 'shape', name: 'Rewards Phone 2 · Creator Card', shapeId: 'sharp-rect', boxW: 75, boxH: 55, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -21.9, y: 39.25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: fomoOutUp('fomo-r2-cre', -21.9, 39.25, 3.0, 3.3) },
    makeTextOv({
      id: 'txt-fomo-r2-cre', text: 'Creator\n$1,623.45',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.4, x: -22.2, y: 39.7, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', animations: fomoOutUp('fomo-r2-cre-t', -22.2, 39.7, 3.0, 3.3),
    }),
    { id: 'shp-fomo-r2-claim', type: 'shape', name: 'Rewards Phone 2 · Claim Button', shapeId: 'pill', boxW: 120, boxH: 26, fillColor: '#5B5BD6', fillOpacity: 100, strokeColor: '#5B5BD6', strokeWidth: 0, cornerRadius: 13, rotation: 0, animStyle: 'none', x: -21.5, y: 43.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3.3, speed: 1, animations: fomoOutUp('fomo-r2-claim', -21.5, 43.5, 3.0, 3.3) },
    makeTextOv({
      id: 'txt-fomo-r2-claim', text: 'Claim rewards',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -21.5, y: 43.5, startTime: 0, duration: 3.3,
      animation: 'none', kineticPreset: 'none', autoContrast: false, animations: fomoOutUp('fomo-r2-claim-t', -21.5, 43.5, 3.0, 3.3),
    }),
    // History rows fade in at 1.9s (after the $4,925.70 step).
    makeTextOv({
      id: 'txt-fomo-r2-hist', text: 'History\nReward   +$3,302.21\nReward   +$150.00\nReward   +$450.75',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.35, x: -29.5, y: 49, startTime: 1.9, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: [
        { id: 'fomo-r2-hist-in', label: 'Fade In', startTime: 1.9, endTime: 2.2, easing: 'outCubic', from: { x: -29.5, y: 51, scale: 1, opacity: 0 }, to: { x: -29.5, y: 49, scale: 1, opacity: 1 } },
        { id: 'fomo-r2-hist-out', label: 'Scroll Out', startTime: 3.0, endTime: 3.3, easing: 'inCubic', from: { x: -29.5, y: 49, scale: 1, opacity: 1 }, to: { x: -29.5, y: 15.67, scale: 1, opacity: 0 } },
      ],
    }),

    // ============ H. HYPE chart phone, BR (0.0-2.0s, exits up) ============
    { id: 'shp-fomo-h-body', type: 'shape', name: 'HYPE Phone · Body', shapeId: 'sharp-rect', boxW: 223, boxH: 380, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 25, y: 33.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [...fomoIn('fomo-h-body', 25, 33.33, 0, 0.1), ...fomoOutUp('fomo-h-body', 25, 33.33, 1.8, 1.9)] },
    makeTextOv({
      id: 'txt-fomo-h-head', text: 'HYPE  10x',
      fontFamily: 'Geist', fontSize: 16, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 23.5, y: 22, startTime: 0, duration: 1.9,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-h-head', 23.5, 22, 0, 0.1), ...fomoOutUp('fomo-h-head', 23.5, 22, 1.8, 1.9)],
    }),
    makeTextOv({
      id: 'txt-fomo-h-price', text: '$84.949',
      fontFamily: 'Geist', fontSize: 30, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 19, y: 26.5, startTime: 0, duration: 1.9,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-h-price', 19, 26.5, 0, 0.1), ...fomoOutUp('fomo-h-price', 19, 26.5, 1.8, 1.9)],
    }),
    makeTextOv({
      id: 'txt-fomo-h-chg', text: '$2.73 (3.10%) 24h',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 600, color: '#EF4444', align: 'left',
      lineHeight: 1.15, x: 20.5, y: 29.5, startTime: 0, duration: 1.9,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoIn('fomo-h-chg', 20.5, 29.5, 0, 0.1), ...fomoOutUp('fomo-h-chg', 20.5, 29.5, 1.8, 1.9)],
    }),
    {
      id: 'svg-fomo-h-chart', type: 'svg', name: 'HYPE Phone · Candles', svgXml: fomoCandlesSvg(200, 150),
      boxW: 200, boxH: 150, strokeWidth: 0, color: '#22C55E', accentColor: '#EF4444', overrideColor: false, animStyle: 'none',
      x: 24.75, y: 38.75, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
      startTime: 0, duration: 1.9, speed: 1,
      animations: [...fomoIn('fomo-h-chart', 24.75, 38.75, 0, 0.1), ...fomoOutUp('fomo-h-chart', 24.75, 38.75, 1.8, 1.9)],
    },
    makeTextOv({
      id: 'txt-fomo-h-axis', text: '18:00    30    06:00    12:00',
      fontFamily: 'Geist', fontSize: 11, fontWeight: 400, color: '#A1A1AA', align: 'center',
      lineHeight: 1.15, x: 25, y: 47, startTime: 0, duration: 1.9,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-h-axis', 25, 47, 0, 0.1), ...fomoOutUp('fomo-h-axis', 25, 47, 1.8, 1.9)],
    }),

    // ============ I. Link pill card, TL (1.6-3.2s) ============
    { id: 'shp-fomo-pill', type: 'shape', name: 'Link Pill', shapeId: 'pill', boxW: 320, boxH: 56, fillColor: '#111118', fillOpacity: 100, strokeColor: '#2A2A33', strokeWidth: 1, cornerRadius: 28, rotation: 0, animStyle: 'none', x: -25, y: -33.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.6, duration: 1.9, speed: 1, animations: [...fomoIn('fomo-pill', -25, -33.33, 1.6, 1.9), ...fomoOutUp('fomo-pill', -25, -33.33, 3.2, 3.5)] },
    makeTextOv({
      id: 'txt-fomo-pill', text: 'pulse.app/pulse',
      fontFamily: 'Geist', fontSize: 22, fontWeight: 600, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -25, y: -33.33, startTime: 1.6, duration: 1.9,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-pill-t', -25, -33.33, 1.6, 1.9), ...fomoOutUp('fomo-pill-t', -25, -33.33, 3.2, 3.5)],
    }),
    // Shine dot sweeping the pill (2.7-3.1s).
    { id: 'shp-fomo-shine', type: 'shape', name: 'Link Pill · Shine', shapeId: 'circle', boxW: 40, boxH: 40, fillColor: '#8A8CF0', fillOpacity: 100, strokeColor: '#8A8CF0', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -32, y: -33.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.6, duration: 0.4, speed: 1, animations: [
      { id: 'fomo-shine-sweep', label: 'Sweep', startTime: 2.6, endTime: 2.8, easing: 'inOutSine', from: { x: -32, y: -33.33, scale: 1, opacity: 0 }, to: { x: -25, y: -33.33, scale: 1, opacity: 1 } },
      { id: 'fomo-shine-fade', label: 'Fade Out', startTime: 2.8, endTime: 3.0, easing: 'inOutSine', from: { x: -25, y: -33.33, scale: 1, opacity: 1 }, to: { x: -18, y: -33.33, scale: 1, opacity: 0 } },
    ] },
    { id: 'shp-fomo-coin-b', type: 'shape', name: 'Coin · Pill Coin', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#5B5BD6', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -38, y: -26, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.6, duration: 1.9, speed: 1, animations: [...fomoIn('fomo-coin-b', -38, -26, 1.6, 1.9), ...fomoOutUp('fomo-coin-b', -38, -26, 3.2, 3.5)] },
    makeTextOv({
      id: 'txt-fomo-coin-b', text: 'p',
      fontFamily: 'Geist', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -38, y: -26, startTime: 1.6, duration: 1.9,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoIn('fomo-coin-b-t', -38, -26, 1.6, 1.9), ...fomoOutUp('fomo-coin-b-t', -38, -26, 3.2, 3.5)],
    }),

    // ============ J. Kain phone #2 + coins, MR (1.9-2.8s) ============
    { id: 'shp-fomo-k2-body', type: 'shape', name: 'Kain Phone 2 · Body', shapeId: 'sharp-rect', boxW: 242, boxH: 380, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 25.5, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [...fomoIn('fomo-k2-body', 25.5, 0, 1.1, 1.6), ...fomoOutUp('fomo-k2-body', 25.5, 0, 2.5, 2.7)] },
    { id: 'shp-fomo-k2-av', type: 'shape', name: 'Kain Phone 2 · Avatar', shapeId: 'circle', boxW: 40, boxH: 40, fillColor: '#7C3AED', fillOpacity: 100, strokeColor: '#7C3AED', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 17.55, y: -13.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [...fomoIn('fomo-k2-av', 17.55, -13.4, 1.1, 1.6), ...fomoOutUp('fomo-k2-av', 17.55, -13.4, 2.5, 2.7)] },
    makeTextOv({
      id: 'txt-fomo-k2-av', text: 'K',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 17.55, y: -13.4, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoIn('fomo-k2-av-t', 17.55, -13.4, 1.1, 1.6), ...fomoOutUp('fomo-k2-av-t', 17.55, -13.4, 2.5, 2.7)],
    }),
    { id: 'shp-fomo-k2-rew', type: 'shape', name: 'Kain Phone 2 · Rewards Pill', shapeId: 'pill', boxW: 62, boxH: 22, fillColor: '#5B5BD6', fillOpacity: 100, strokeColor: '#5B5BD6', strokeWidth: 0, cornerRadius: 11, rotation: 0, animStyle: 'none', x: 31, y: -11.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [...fomoIn('fomo-k2-rew', 31, -11.2, 1.1, 1.6), ...fomoOutUp('fomo-k2-rew', 31, -11.2, 2.5, 2.7)] },
    makeTextOv({
      id: 'txt-fomo-k2-rew', text: 'Rewards',
      fontFamily: 'Geist', fontSize: 10, fontWeight: 600, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 31, y: -11.2, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoIn('fomo-k2-rew-t', 31, -11.2, 1.1, 1.6), ...fomoOutUp('fomo-k2-rew-t', 31, -11.2, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-k2-name', text: 'Kain',
      fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#FFFFFF', align: 'left',
      lineHeight: 1.25, x: 19.55, y: -9, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-k2-name', 19.55, -9, 1.1, 1.6), ...fomoOutUp('fomo-k2-name', 19.55, -9, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-k2-feed1', text: 'kain  increased  4x Long',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 24, y: -0.6, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-k2-feed1', 24, -0.6, 1.1, 1.6), ...fomoOutUp('fomo-k2-feed1', 24, -0.6, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-k2-feed2', text: 'SPCX   $134.4K  at  $198.23',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 25, y: 1.1, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-k2-feed2', 25, 1.1, 1.1, 1.6), ...fomoOutUp('fomo-k2-feed2', 25, 1.1, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-k2-feed3', text: 'kain  opened a trade',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 22.5, y: 4.9, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-k2-feed3', 22.5, 4.9, 1.1, 1.6), ...fomoOutUp('fomo-k2-feed3', 22.5, 4.9, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-k2-feed4', text: 'HYPE   +$223.6K',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.15, x: 25, y: 6.5, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-k2-feed4', 25, 6.5, 1.1, 1.6), ...fomoOutUp('fomo-k2-feed4', 25, 6.5, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-k2-thesis', text: 'alex  Thesis\nHYPE at these levels is the cleanest\nlarge-cap asymmetry on the board…',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#D4D4D8', align: 'left',
      lineHeight: 1.3, x: 25.6, y: 13.2, startTime: 1.1, duration: 1.6,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoIn('fomo-k2-thesis', 25.6, 13.2, 1.1, 1.6), ...fomoOutUp('fomo-k2-thesis', 25.6, 13.2, 2.5, 2.7)],
    }),
    // Floating coins around Kain phone #2 (drift outward 1.9-2.6s).
    { id: 'shp-fomo-coin-c1', type: 'shape', name: 'Coin · SOL', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#111827', fillOpacity: 100, strokeColor: '#14F195', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 8, y: -6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [
      { id: 'fomo-coin-c1-in', label: 'Rise In', startTime: 1.1, endTime: 1.6, easing: 'outCubic', from: { x: 20, y: 0, scale: 0.5, opacity: 0 }, to: { x: 8, y: -6, scale: 1, opacity: 1 } },
      { id: 'fomo-coin-c1-out', label: 'Scroll Out', startTime: 2.5, endTime: 2.7, easing: 'inCubic', from: { x: 8, y: -6, scale: 1, opacity: 1 }, to: { x: 8, y: -39.33, scale: 1, opacity: 0 } },
    ] },
    { id: 'shp-fomo-coin-c2', type: 'shape', name: 'Coin · BTC', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#F7931A', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 42, y: 6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [
      { id: 'fomo-coin-c2-in', label: 'Rise In', startTime: 1.1, endTime: 1.6, easing: 'outCubic', from: { x: 30, y: 0, scale: 0.5, opacity: 0 }, to: { x: 42, y: 6, scale: 1, opacity: 1 } },
      { id: 'fomo-coin-c2-out', label: 'Scroll Out', startTime: 2.5, endTime: 2.7, easing: 'inCubic', from: { x: 42, y: 6, scale: 1, opacity: 1 }, to: { x: 42, y: -27.33, scale: 1, opacity: 0 } },
    ] },
    { id: 'shp-fomo-coin-c3', type: 'shape', name: 'Coin · ETH', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#627EEA', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 44, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [
      { id: 'fomo-coin-c3-in', label: 'Rise In', startTime: 1.1, endTime: 1.6, easing: 'outCubic', from: { x: 30, y: 0, scale: 0.5, opacity: 0 }, to: { x: 44, y: -8, scale: 1, opacity: 1 } },
      { id: 'fomo-coin-c3-out', label: 'Scroll Out', startTime: 2.5, endTime: 2.7, easing: 'inCubic', from: { x: 44, y: -8, scale: 1, opacity: 1 }, to: { x: 44, y: -41.33, scale: 1, opacity: 0 } },
    ] },
    { id: 'shp-fomo-coin-c4', type: 'shape', name: 'Coin · Dice', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#22C55E', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 6, y: 8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 1.6, speed: 1, animations: [
      { id: 'fomo-coin-c4-in', label: 'Rise In', startTime: 1.1, endTime: 1.6, easing: 'outCubic', from: { x: 20, y: 0, scale: 0.5, opacity: 0 }, to: { x: 6, y: 8, scale: 1, opacity: 1 } },
      { id: 'fomo-coin-c4-out', label: 'Scroll Out', startTime: 2.5, endTime: 2.7, easing: 'inCubic', from: { x: 6, y: 8, scale: 1, opacity: 1 }, to: { x: 6, y: -25.33, scale: 1, opacity: 0 } },
    ] },

    // ============ K. Mark trade card + BTC candles, ML (2.6-4.0s) ============
    {
      id: 'svg-fomo-btc', type: 'svg', name: 'BTC Chart', svgXml: fomoCandlesTallSvg(180, 397),
      boxW: 180, boxH: 397, strokeWidth: 0, color: '#22C55E', accentColor: '#EF4444', overrideColor: false, animStyle: 'none',
      x: -42.45, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
      startTime: 3.0, duration: 1.0, speed: 1,
      animations: [
        { id: 'fomo-btc-in', label: 'Slide In', startTime: 3.0, endTime: 3.5, easing: 'outCubic', from: { x: -56.7, y: 0, scale: 1, opacity: 0 }, to: { x: -42.45, y: 0, scale: 1, opacity: 1 } },
      ],
    },
    {
      id: 'svg-fomo-btc-line', type: 'svg', name: 'BTC · Dotted Line', svgXml: fomoDottedLineSvg(560),
      boxW: 477, boxH: 8, color: '#22C55E', accentColor: '#22C55E', overrideColor: false, animStyle: 'none',
      x: -29.9, y: 4.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
      startTime: 3.0, duration: 1.0, speed: 1,
      animations: fomoFade('fomo-btc-line', -29.9, 4.9, 3.0, 3.1, false),
    },
    { id: 'shp-fomo-mark-glow', type: 'shape', name: 'Trade Card · Mark Glow', shapeId: 'circle', boxW: 150, boxH: 150, fillColor: '#3B82F6', fillOpacity: 30, strokeColor: '#3B82F6', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -30, y: -7.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.6, duration: 1.4, speed: 1, animations: [
      { id: 'fomo-mark-glow-in', label: 'Slide In', startTime: 2.6, endTime: 2.9, easing: 'outCubic', from: { x: -20, y: -7.6, scale: 1, opacity: 0, blur: 4 }, to: { x: -30, y: -7.6, scale: 1, opacity: 1, blur: 0 } },
    ] },
    { id: 'shp-fomo-mark', type: 'shape', name: 'Trade Card · Mark', shapeId: 'sharp-rect', boxW: 292, boxH: 90, fillColor: '#111118', fillOpacity: 100, strokeColor: '#2A2A33', strokeWidth: 1, cornerRadius: 14, rotation: 0, animStyle: 'none', x: -22.1, y: -7.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.6, duration: 1.4, speed: 1, animations: [
      { id: 'fomo-mark-in', label: 'Slide In', startTime: 2.6, endTime: 2.9, easing: 'outCubic', from: { x: -12.1, y: -7.6, scale: 1, opacity: 0, blur: 4 }, to: { x: -22.1, y: -7.6, scale: 1, opacity: 1, blur: 0 } },
    ] },
    makeTextOv({
      id: 'txt-fomo-mark', text: 'mark  Opened  4x Long  now\nBTC  $65.7K  at  $65,658',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.6, x: -21.75, y: -7.4, startTime: 2.6, duration: 1.4,
      animation: 'none', kineticPreset: 'none',
      animations: [
        { id: 'fomo-mark-t-in', label: 'Slide In', startTime: 2.6, endTime: 2.9, easing: 'outCubic', from: { x: -11.75, y: -7.4, scale: 1, opacity: 0, blur: 4 }, to: { x: -21.75, y: -7.4, scale: 1, opacity: 1, blur: 0 } },
      ],
    }),
    { id: 'shp-fomo-tag', type: 'shape', name: 'BTC · Price Tag', shapeId: 'sharp-rect', boxW: 80, boxH: 30, fillColor: '#22C55E', fillOpacity: 100, strokeColor: '#22C55E', strokeWidth: 0, cornerRadius: 4, rotation: 0, animStyle: 'none', x: -7.55, y: 4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.0, duration: 1.0, speed: 1, animations: fomoFade('fomo-tag', -7.55, 4, 3.0, 3.1, false) },
    makeTextOv({
      id: 'txt-fomo-tag1', text: '$64.4K',
      fontFamily: 'Geist', fontSize: 16, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -7.55, y: 4, startTime: 3.0, duration: 0.68,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: [...fomoFade('fomo-tag1', -7.55, 4, 3.0, 3.1, false), ...fomoFade('fomo-tag1', -7.55, 4, 3.6, 3.68, true)],
    }),
    makeTextOv({
      id: 'txt-fomo-tag2', text: '$63.6K',
      fontFamily: 'Geist', fontSize: 16, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -7.55, y: 4, startTime: 3.6, duration: 0.4,
      animation: 'none', kineticPreset: 'none', autoContrast: false,
      animations: fomoFade('fomo-tag2', -7.55, 4, 3.6, 3.68, false),
    }),

    // ============ L. Alex feed phone, MR (3.2-4.0s) ============
    { id: 'shp-fomo-a-body', type: 'shape', name: 'Alex Phone · Body', shapeId: 'sharp-rect', boxW: 223, boxH: 380, fillColor: '#0B0B12', fillOpacity: 100, strokeColor: '#3F3F46', strokeWidth: 2, cornerRadius: 40, rotation: 0, animStyle: 'none', x: 25, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [...fomoOutUp('fomo-a-body-open', 25, 33.33, 0, 0.1), ...fomoIn('fomo-a-body', 25, 0, 2.5, 2.7)] },
    makeTextOv({
      id: 'txt-fomo-a-post', text: 'alex  Thesis  3d\nHYPE at these levels is the cleanest\nlarge-cap asymmetry on the board,\nand I want the full argument\non the record…',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 400, color: '#D4D4D8', align: 'left',
      lineHeight: 1.4, x: 21, y: -6, startTime: 0, duration: 4.0,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoOutUp('fomo-a-post-open', 21, 27.33, 0, 0.1), ...fomoIn('fomo-a-post', 21, -6, 2.5, 2.7)],
    }),
    { id: 'shp-fomo-a-pos', type: 'shape', name: 'Alex Phone · Position Card', shapeId: 'sharp-rect', boxW: 190, boxH: 60, fillColor: '#1C1C28', fillOpacity: 100, strokeColor: '#1C1C28', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 25, y: 4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [...fomoOutUp('fomo-a-pos-open', 25, 37.33, 0, 0.1), ...fomoIn('fomo-a-pos', 25, 4, 2.5, 2.7)] },
    makeTextOv({
      id: 'txt-fomo-a-pos', text: 'Position   Lev. size  $233.3K\nHYPE  4x Long   +$21.48K',
      fontFamily: 'Geist', fontSize: 13, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 1.5, x: 20, y: 4, startTime: 0, duration: 4.0,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoOutUp('fomo-a-pos-t-open', 20, 37.33, 0, 0.1), ...fomoIn('fomo-a-pos-t', 20, 4, 2.5, 2.7)],
    }),
    makeTextOv({
      id: 'txt-fomo-a-next', text: 'kain  Buy  3d\nCATE  $725.37  at  $40.5M MC',
      fontFamily: 'Geist', fontSize: 12, fontWeight: 400, color: '#A1A1AA', align: 'left',
      lineHeight: 1.6, x: 21, y: 10, startTime: 0, duration: 4.0,
      animation: 'none', kineticPreset: 'none',
      animations: [...fomoOutUp('fomo-a-next-open', 21, 43.33, 0, 0.1), ...fomoIn('fomo-a-next', 21, 10, 2.5, 2.7)],
    }),
    { id: 'shp-fomo-coin-d1', type: 'shape', name: 'Coin · Edge 1', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#F7931A', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 44, y: 10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [...fomoOutUp('fomo-coin-d1-open', 44, 43.33, 0, 0.1), ...fomoIn('fomo-coin-d1', 44, 10, 2.5, 2.7)] },
    { id: 'shp-fomo-coin-d2', type: 'shape', name: 'Coin · Edge 2', shapeId: 'circle', boxW: 56, boxH: 56, fillColor: '#111827', fillOpacity: 100, strokeColor: '#14F195', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 3, y: -10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.0, speed: 1, animations: [...fomoOutUp('fomo-coin-d2-open', 3, 23.33, 0, 0.1), ...fomoIn('fomo-coin-d2', 3, -10, 2.5, 2.7)] },

    // ============ M. Loop wrap: "refer users" TL + activity TR (3.3-4.0s) ============
    makeTextOv({
      id: 'txt-fomo-refer-b', text: 'refer users',
      fontFamily: 'Geist', fontSize: 52, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -25, y: -33.33, startTime: 3.5, duration: 0.5,
      animation: 'none', kineticPreset: 'none',
      animations: fomoIn('fomo-refer-b', -25, -33.33, 3.5, 3.8),
    }),
    { id: 'shp-fomo-av-b1', type: 'shape', name: 'Refer Avatars B · 1', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -40, y: -41.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b1', -40, -41.33, 3.5, 3.8) },
    { id: 'shp-fomo-av-b2', type: 'shape', name: 'Refer Avatars B · 2', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#22C55E', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -30, y: -45.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b2', -30, -45.33, 3.5, 3.8) },
    { id: 'shp-fomo-av-b3', type: 'shape', name: 'Refer Avatars B · 3', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#EC4899', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -20, y: -45.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b3', -20, -45.33, 3.5, 3.8) },
    { id: 'shp-fomo-av-b4', type: 'shape', name: 'Refer Avatars B · 4', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#8B5CF6', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -10, y: -41.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b4', -10, -41.33, 3.5, 3.8) },
    { id: 'shp-fomo-av-b5', type: 'shape', name: 'Refer Avatars B · 5', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#34D399', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -40, y: -25.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b5', -40, -25.33, 3.5, 3.8) },
    { id: 'shp-fomo-av-b6', type: 'shape', name: 'Refer Avatars B · 6', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#F97316', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -10, y: -25.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b6', -10, -25.33, 3.5, 3.8) },
    { id: 'shp-fomo-av-b7', type: 'shape', name: 'Refer Avatars B · 7', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#38BDF8', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 3, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -25, y: -21.33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.5, speed: 1, animations: fomoIn('fomo-av-b7', -25, -21.33, 3.5, 3.8) },
    { id: 'shp-fomo-f3', type: 'shape', name: 'Feed · Card 3 (wrap)', shapeId: 'sharp-rect', boxW: 278, boxH: 110, fillColor: '#111118', fillOpacity: 100, strokeColor: '#2A2A33', strokeWidth: 1, cornerRadius: 16, rotation: 0, animStyle: 'none', x: 26.8, y: -42, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.8, duration: 1.2, speed: 1, animations: fomoIn('fomo-f3', 26.8, -42, 2.8, 3.1) },
    makeTextOv({
      id: 'txt-fomo-f3', text: 'kain  increased  4x Long  12m\nSPCX   $134.4K  at  $182.86',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 2.2, x: 22.1, y: -42, startTime: 2.8, duration: 1.2,
      animation: 'none', kineticPreset: 'none',
      animations: fomoIn('fomo-f3-t', 22.1, -42, 2.8, 3.1),
    }),
    { id: 'shp-fomo-f4', type: 'shape', name: 'Feed · Card 4 (wrap)', shapeId: 'sharp-rect', boxW: 278, boxH: 110, fillColor: '#111118', fillOpacity: 100, strokeColor: '#2A2A33', strokeWidth: 1, cornerRadius: 16, rotation: 0, animStyle: 'none', x: 26.8, y: -29, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 2.8, duration: 1.2, speed: 1, animations: fomoIn('fomo-f4', 26.8, -29, 2.8, 3.1) },
    makeTextOv({
      id: 'txt-fomo-f4', text: 'kain  opened a trade  3h\nHYPE   5 buys, 10 sells',
      fontFamily: 'Geist', fontSize: 20, fontWeight: 600, color: '#FFFFFF', align: 'left',
      lineHeight: 2.2, x: 22.1, y: -29, startTime: 2.8, duration: 1.2,
      animation: 'none', kineticPreset: 'none',
      animations: fomoIn('fomo-f4-t', 22.1, -29, 2.8, 3.1),
    }),

    // ============ N. "pulse" logo, BL (3.3-4.0s, loop wrap) ============
    makeTextOv({
      id: 'txt-fomo-logo-b', text: 'pulse',
      fontFamily: 'Geist', fontSize: 44, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: -25, y: 33.33, startTime: 3.1, duration: 0.9,
      animation: 'none', kineticPreset: 'none',
      animations: fomoIn('fomo-logo-b', -25, 33.33, 3.1, 3.4),
    }),

    // ============ O. "follow" → "follow every move", BR (1.9-3.2s) ============
    makeTextOv({
      id: 'txt-fomo-follow1', text: 'follow',
      fontFamily: 'Geist', fontSize: 45, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 25, y: 33.33, startTime: 1.8, duration: 0.7,
      animation: 'none', kineticPreset: 'none',
      animations: [
        { id: 'fomo-follow1-in', label: 'Slide Up', startTime: 1.8, endTime: 1.95, easing: 'outCubic', from: { x: 25, y: 38, scale: 1, opacity: 0 }, to: { x: 25, y: 33.33, scale: 1, opacity: 1 } },
        { id: 'fomo-follow1-out', label: 'Fade Out', startTime: 2.4, endTime: 2.5, easing: 'outCubic', from: { x: 25, y: 33.33, scale: 1, opacity: 1 }, to: { x: 25, y: 33.33, scale: 1, opacity: 0 } },
      ],
    }),
    makeTextOv({
      id: 'txt-fomo-follow2', text: 'follow every move',
      fontFamily: 'Geist', fontSize: 27, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 25, y: 33.33, startTime: 2.4, duration: 0.8,
      animation: 'none', kineticPreset: 'none',
      animations: [
        { id: 'fomo-follow2-in', label: 'Fade In', startTime: 2.4, endTime: 2.5, easing: 'outCubic', from: { x: 25, y: 33.33, scale: 1, opacity: 0 }, to: { x: 25, y: 33.33, scale: 1, opacity: 1 } },
        { id: 'fomo-follow2-out', label: 'Fade Out', startTime: 3.0, endTime: 3.2, easing: 'outCubic', from: { x: 25, y: 33.33, scale: 1, opacity: 1 }, to: { x: 25, y: 33.33, scale: 1, opacity: 0 } },
      ],
    }),

    // ============ P. "and the" → "and the thinking behind it", BR (3.3-4.0s) ============
    makeTextOv({
      id: 'txt-fomo-and1', text: 'and the',
      fontFamily: 'Geist', fontSize: 82, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 25, y: 33.33, startTime: 3.2, duration: 0.55,
      animation: 'none', kineticPreset: 'none',
      animations: [
        { id: 'fomo-and1-in', label: 'Slide Up', startTime: 3.2, endTime: 3.4, easing: 'outCubic', from: { x: 25, y: 38, scale: 1, opacity: 0 }, to: { x: 25, y: 33.33, scale: 1, opacity: 1 } },
        { id: 'fomo-and1-out', label: 'Fade Out', startTime: 3.6, endTime: 3.75, easing: 'outCubic', from: { x: 25, y: 33.33, scale: 1, opacity: 1 }, to: { x: 25, y: 33.33, scale: 1, opacity: 0 } },
      ],
    }),
    makeTextOv({
      id: 'txt-fomo-and2', text: 'and the thinking behind it',
      fontFamily: 'Geist', fontSize: 28, fontWeight: 700, color: '#FFFFFF', align: 'center',
      lineHeight: 1.15, x: 25, y: 33.33, startTime: 3.6, duration: 0.4,
      animation: 'none', kineticPreset: 'none',
      animations: fomoFade('fomo-and2', 25, 33.33, 3.6, 3.75, false),
    }),
  ],
},



  // ---- Plan 2, video #1 Scene 1 "Spend Your Crypto · Non-Custodial" (0.0-1.9s) ----
// A 2x2 quadrant mosaic (the whole 5.7s spot has no hard cuts; scenes split
// at the quadrant content-cycle boundaries). TL black 'You want to spend'
// scatters and reassembles as 'your crypto'; TR beige reward pill wipes to
// black 'Non custodial'; BL white card flips edge-on (Credit -> Cash Mode);
// BR white logo, then a hand-held iPhone rises from below (screen-off while
// rising, matching the reference dark screen). Screen-space: no camera
// clips; every pose is stage % = frame %. Spec:
// .reanimate/crypto-spot/scene1-spec.md. All copy is generic ('xpay').
// REFIT 3 Dec: sizes were source px (72% render) — boxW/boxH/fontSize/
// cornerRadius scaled to design px (1780x1000 full frame); dot grid +
// rocks strokeWidth 0 (the SVG layer's default 30.7-unit stroke merged
// the r=1.5 dots into a solid panel); logo strokeWidth 3. ROUND 2: pill
// group + logo shifted right to reference pixels; count-up swap 0.3-0.4s;
// card flip 0.8-1.0s, flip-back 1.2-1.4s; dot grid restricted to the TR
// quadrant (ref frame 0011); orbit/swirl SVGs given explicit width/height
// (the raster path's 300x150 default shrank them).
{
    id: 'full-clone-spend-your-crypto',
    name: 'Spend Your Crypto · Non-Custodial',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Generic',
    movements: ['Multi-anim', 'Pan', 'Zoom'],
    popular: true,
    badge: '1.9s · Editable',
    duration: 1.9,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: false,
    devices: [
      makeDevice({
        uid: 'dev-cs1-phone',
        deviceId: 'iphone-18-pro',
        caseColor: '#1d1d1f',
        screenPreset: 'slate-gradient',
        shadowPreset: 'none',
        shadowWeight: 0,
        reflectionIntensity: 0,
        // Base pose is OFF-FRAME below (y -6.5): before its rise clip the
        // device must not be visible (same trick as Scene 1, video #4).
        // Resting pose matches Scene 2's phone (2.65, -2.0, scale 0.4) so
        // the phone does not jump at the 1.9s scene boundary.
        position: { x: 2.65, y: -6.5, z: 0.3 },
        rotation: { x: 0, y: -10, z: 0 },
        scale: { x: 0.4, y: 0.4, z: 0.4 },
        animations: [
          { id: 'cs1-phone-rise', label: 'Phone Rise', startTime: 1.2, endTime: 1.9, easing: 'outCubic', from: { x: 2.65, y: -6.5, z: 0.3, rx: 0, ry: -10, rz: 0 }, to: { x: 2.65, y: -2.0, z: 0.3, rx: 0, ry: -10, rz: 0 } },
        ],
      }),
    ],
    overlays: [
      // ---- Quadrant backgrounds (each 640x360 design px) ----
      { id: 'shp-cs1-bg-tl', type: 'shape', name: 'BG · Top Left', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [] },
      { id: 'shp-cs1-bg-tr', type: 'shape', name: 'BG · Top Right Beige', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#EFEDE6', fillOpacity: 100, strokeColor: '#EFEDE6', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 0.8, speed: 1, animations: [
        { id: 'cs1-bgtr-out', label: 'Fade Out', startTime: 0.6, endTime: 0.8, easing: 'outCubic', from: { x: 25, y: -25, scale: 1, opacity: 1 }, to: { x: 25, y: -25, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-cs1-bg-tr-black', type: 'shape', name: 'BG · Top Right Black', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0.6, duration: 1.3, speed: 1, animations: [
        { id: 'cs1-bgtrb-in', label: 'Grow In', startTime: 0.6, endTime: 1.0, easing: 'outCubic', from: { x: 25, y: -25, scale: 0.05, opacity: 1 }, to: { x: 25, y: -25, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-cs1-bg-bl', type: 'shape', name: 'BG · Bottom Left', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [] },
      { id: 'shp-cs1-bg-br', type: 'shape', name: 'BG · Bottom Right', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [] },
      // ---- Dot grid over the black quadrants (0.8-1.9s) ----
      {
        id: 'svg-cs1-dots', type: 'svg', name: 'Dot Grid', svgXml: dotGridSvg(26, 1.5, '#2E2E2E', 640, 360),
        boxW: 890, boxH: 500, strokeWidth: 0, color: '#2E2E2E', accentColor: '#2E2E2E', overrideColor: false, animStyle: 'none',
        x: 25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.8, duration: 1.1, speed: 1,
        animations: [
          { id: 'cs1-dots-in', label: 'Fade In', startTime: 0.8, endTime: 1.0, easing: 'outCubic', from: { x: 25, y: -25, scale: 1, opacity: 0 }, to: { x: 25, y: -25, scale: 1, opacity: 1 } },
        ],
      },
      // ---- TL: "You want to spend" (0.0-1.1s) -> "your crypto" (1.0-1.9s) ----
      makeTextOv({
        id: 'txt-cs1-spend', text: 'You want to spend',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 400, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -25, y: -25, startTime: 0, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs1-spend-in', label: 'Fade In', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: -25, y: -28, scale: 1.15, opacity: 0 }, to: { x: -25, y: -25, scale: 1, opacity: 1 } },
          { id: 'cs1-spend-out', label: 'Scatter Out', startTime: 0.8, endTime: 1.1, easing: 'inCubic', from: { x: -25, y: -25, scale: 1, opacity: 1, blur: 0 }, to: { x: -25, y: -25, scale: 1.35, opacity: 0, blur: 3 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-crypto', text: 'your crypto',
        fontFamily: 'Geist', fontSize: 44.4, fontWeight: 400, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -25, y: -25, startTime: 1.0, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs1-crypto-in', label: 'Assemble In', startTime: 1.0, endTime: 1.4, easing: 'outCubic', from: { x: -25, y: -22, scale: 1.4, opacity: 0, blur: 2 }, to: { x: -25, y: -25, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      // ---- TR: "+ $35.16 -> $50.23" pill (0.0-0.8s) ----
      { id: 'shp-cs1-pill', type: 'shape', name: 'Pill · Reward', shapeId: 'sharp-rect', boxW: 333, boxH: 61, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 5.6, rotation: 0, animStyle: 'none', x: 26.1, y: -25.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.8, speed: 1, animations: [
        { id: 'cs1-pill-out', label: 'Fade Out', startTime: 0.6, endTime: 0.8, easing: 'outCubic', from: { x: 26.1, y: -25.6, scale: 1, opacity: 1 }, to: { x: 26.1, y: -25.6, scale: 1, opacity: 0 } },
      ] },
      // Pill sheen: the reference pill's right third is a metallic grey
      // gradient (white -> #9A9A9A), not a white band — an SVG gradient
      // clipped to the pill's rounded right edge.
      {
        id: 'shp-cs1-pill-sheen', type: 'svg', name: 'Pill · Sheen', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 61"><defs><linearGradient id="cs1sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#9A9A9A"/></linearGradient><clipPath id="cs1sheenClip"><path d="M0,0 H144.4 Q150,0 150,5.6 V55.4 Q150,61 144.4,61 H0 Z"/></clipPath></defs><rect width="150" height="61" fill="url(#cs1sheen)" clip-path="url(#cs1sheenClip)"/></svg>',
        boxW: 150, boxH: 61, strokeWidth: 0, color: '#FFFFFF', accentColor: '#9A9A9A', overrideColor: false, animStyle: 'none',
        x: 31.25, y: -25.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 0.8, speed: 1, animations: [
          { id: 'cs1-sheen-out', label: 'Fade Out', startTime: 0.6, endTime: 0.8, easing: 'outCubic', from: { x: 31.25, y: -25.6, scale: 1, opacity: 1 }, to: { x: 31.25, y: -25.6, scale: 1, opacity: 0 } },
        ],
      },
      { id: 'shp-cs1-coin', type: 'shape', name: 'Pill · Coin Dot', shapeId: 'circle', boxW: 33, boxH: 33, fillColor: '#1D7FD6', fillOpacity: 100, strokeColor: '#1D7FD6', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 20.8, y: -25.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.8, speed: 1, animations: [
        { id: 'cs1-coin-out', label: 'Fade Out', startTime: 0.6, endTime: 0.8, easing: 'outCubic', from: { x: 20.8, y: -25.3, scale: 1, opacity: 1 }, to: { x: 20.8, y: -25.3, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-cs1-amt1', text: '+ $35.16',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 24.6, y: -25.6, startTime: 0, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-amt1-out', label: 'Fade Out', startTime: 0.3, endTime: 0.4, easing: 'outCubic', from: { x: 24.6, y: -25.6, scale: 1, opacity: 1 }, to: { x: 24.6, y: -25.6, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-amt2', text: '+ $50.23',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 24.6, y: -25.6, startTime: 0.3, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-amt2-in', label: 'Fade In', startTime: 0.3, endTime: 0.4, easing: 'outCubic', from: { x: 24.6, y: -25.6, scale: 1, opacity: 0 }, to: { x: 24.6, y: -25.6, scale: 1, opacity: 1 } },
          { id: 'cs1-amt2-out', label: 'Fade Out', startTime: 0.6, endTime: 0.8, easing: 'outCubic', from: { x: 24.6, y: -25.6, scale: 1, opacity: 1 }, to: { x: 24.6, y: -25.6, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- TR: "Non custodial" (0.8-1.9s) — the reference reveals it
      // left-to-right ("Non" bright while "custodial" is still dim at 1.0),
      // so the two words are separate overlays with staggered fades.
      makeTextOv({
        id: 'txt-cs1-non', text: 'Non',
        fontFamily: 'Geist', fontSize: 36.1, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 22.7, y: -25.7, startTime: 0.8, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs1-non-in', label: 'Fade In', startTime: 0.8, endTime: 1.0, easing: 'outCubic', from: { x: 22.7, y: -25.7, scale: 1, opacity: 0 }, to: { x: 22.7, y: -25.7, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-custodial', text: 'custodial',
        fontFamily: 'Geist', fontSize: 36.1, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 28.7, y: -25.7, startTime: 1.0, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs1-custodial-in', label: 'Fade In', startTime: 1.0, endTime: 1.3, easing: 'outCubic', from: { x: 28.7, y: -25.7, scale: 1, opacity: 0 }, to: { x: 28.7, y: -25.7, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- BL: rocks + card + mode copy ----
      {
        id: 'svg-cs1-rocks', type: 'svg', name: 'Rocks', svgXml: csRocksSvg(),
        boxW: 890, boxH: 167, strokeWidth: 0, color: '#161616', accentColor: '#2E2E2E', overrideColor: false, animStyle: 'none',
        x: -25, y: 43.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.9, speed: 1, animations: [],
      },
      makeTextOv({
        id: 'txt-cs1-creditmode', text: 'Credit Mode',
        fontFamily: 'Geist', fontSize: 38.9, fontWeight: 600, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -40.5, y: 18, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-creditmode-out', label: 'Fade Out', startTime: 0.8, endTime: 1.0, easing: 'outCubic', from: { x: -40.5, y: 18, scale: 1, opacity: 1 }, to: { x: -40.5, y: 18, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-borrows', text: 'borrows against',
        fontFamily: 'Geist', fontSize: 22.2, fontWeight: 400, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -38.3, y: 21.5, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-borrows-out', label: 'Fade Out', startTime: 0.8, endTime: 1.0, easing: 'outCubic', from: { x: -38.3, y: 21.5, scale: 1, opacity: 1 }, to: { x: -38.3, y: 21.5, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-holdings', text: 'your holdings\nthe moment you tap',
        fontFamily: 'Geist', fontSize: 22.2, fontWeight: 400, color: '#111111', align: 'left',
        lineHeight: 1.4, x: -15.6, y: 14.6, startTime: 0.4, duration: 0.8,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-holdings-in', label: 'Fade In', startTime: 0.4, endTime: 0.8, easing: 'outCubic', from: { x: -15.6, y: 14.6, scale: 1, opacity: 0 }, to: { x: -15.6, y: 14.6, scale: 1, opacity: 1 } },
          { id: 'cs1-holdings-out', label: 'Fade Out', startTime: 0.8, endTime: 1.0, easing: 'outCubic', from: { x: -15.6, y: 14.6, scale: 1, opacity: 1 }, to: { x: -15.6, y: 14.6, scale: 1, opacity: 0 } },
        ],
      }),
      // Card front (0.0-1.9s): the reference flips front -> edge-on at
      // 1.0-1.2 -> FRONT face again at 1.2-1.4 (the first-pass "card back"
      // was a misread — frames 0011/0013/0015 show the front face with
      // VISA + xplace + Credit at the end). The edge-on slab stays
      // visible (opacity 1); the grey back is deleted. Rotation is a
      // static literal (clips cannot key rotation); the flip is faked by a
      // uniform scale 1 -> 0.08 about the centre + a flip back.
      { id: 'shp-cs1-card', type: 'shape', name: 'Card · Front', shapeId: 'sharp-rect', boxW: 132, boxH: 231, fillColor: '#F5F1EA', fillOpacity: 100, strokeColor: '#F5F1EA', strokeWidth: 0, cornerRadius: 16.7, rotation: 30, animStyle: 'none', x: -27.6, y: 33.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [
        { id: 'cs1-card-flip', label: 'Flip Edge-On', startTime: 1.0, endTime: 1.2, easing: 'inCubic', from: { x: -27.6, y: 33.5, scale: 1, opacity: 1 }, to: { x: -27.6, y: 33.5, scale: 0.08, opacity: 1 } },
        { id: 'cs1-card-flipback', label: 'Flip Back', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: -27.6, y: 33.5, scale: 0.08, opacity: 1 }, to: { x: -27.6, y: 33.5, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-cs1-visa', text: 'VISA',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 700, color: '#111111', align: 'center',
        lineHeight: 1.15, x: -21.8, y: 29.8, rotation: 30, startTime: 0, duration: 1.9,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-visa-flip', label: 'Flip Edge-On', startTime: 0.8, endTime: 1.0, easing: 'inCubic', from: { x: -21.8, y: 29.8, scale: 1, opacity: 1 }, to: { x: -21.8, y: 29.8, scale: 0.08, opacity: 0 } },
          { id: 'cs1-visa-flipback', label: 'Flip Back', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: -21.8, y: 29.8, scale: 0.08, opacity: 0 }, to: { x: -21.8, y: 29.8, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-cardmark', text: 'xpay',
        fontFamily: 'Geist', fontSize: 9.5, fontWeight: 600, color: '#555555', align: 'center',
        lineHeight: 1.15, x: -29.8, y: 35.4, rotation: 30, startTime: 0, duration: 1.9,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-cardmark-flip', label: 'Flip Edge-On', startTime: 0.8, endTime: 1.0, easing: 'inCubic', from: { x: -29.8, y: 35.4, scale: 1, opacity: 1 }, to: { x: -29.8, y: 35.4, scale: 0.08, opacity: 0 } },
          { id: 'cs1-cardmark-flipback', label: 'Flip Back', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: -29.8, y: 35.4, scale: 0.08, opacity: 0 }, to: { x: -29.8, y: 35.4, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-cardcredit', text: 'Credit',
        fontFamily: 'Geist', fontSize: 8, fontWeight: 400, color: '#777777', align: 'center',
        lineHeight: 1.15, x: -27.4, y: 39.7, rotation: 30, startTime: 0, duration: 1.9,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-cardcredit-flip', label: 'Flip Edge-On', startTime: 0.8, endTime: 1.0, easing: 'inCubic', from: { x: -27.4, y: 39.7, scale: 1, opacity: 1 }, to: { x: -27.4, y: 39.7, scale: 0.08, opacity: 0 } },
          { id: 'cs1-cardcredit-flipback', label: 'Flip Back', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: -27.4, y: 39.7, scale: 0.08, opacity: 0 }, to: { x: -27.4, y: 39.7, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- BL: "Cash Mode spends" reveals word-by-word in the reference
      // ("Cash" faint at 1.2, "Mode" by 1.4, "spends" last) — three
      // separate overlays with staggered fades.
      makeTextOv({
        id: 'txt-cs1-cash', text: 'Cash',
        fontFamily: 'Geist', fontSize: 30.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -43.2, y: 18, startTime: 1.2, duration: 0.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-cash-in', label: 'Fade In', startTime: 1.2, endTime: 1.35, easing: 'outCubic', from: { x: -43.2, y: 18, scale: 1, opacity: 0 }, to: { x: -43.2, y: 18, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-mode', text: 'Mode',
        fontFamily: 'Geist', fontSize: 30.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -39.2, y: 18, startTime: 1.3, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-mode-in', label: 'Fade In', startTime: 1.3, endTime: 1.45, easing: 'outCubic', from: { x: -39.2, y: 18, scale: 1, opacity: 0 }, to: { x: -39.2, y: 18, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-spends', text: 'spends',
        fontFamily: 'Geist', fontSize: 30.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -34.6, y: 18, startTime: 1.5, duration: 0.4,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-spends-in', label: 'Fade In', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: -34.6, y: 18, scale: 1, opacity: 0 }, to: { x: -34.6, y: 18, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- BL: "your stablecoins." — in the reference "your" is grey
      // while "stablecoins." is dark, so the two words are separate
      // overlays with their own colours.
      makeTextOv({
        id: 'txt-cs1-your', text: 'your',
        fontFamily: 'Geist', fontSize: 38.9, fontWeight: 400, color: '#8E8E8E', align: 'center',
        lineHeight: 1.15, x: -16.1, y: 11, startTime: 1.4, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-your-in', label: 'Fade In', startTime: 1.4, endTime: 1.7, easing: 'outCubic', from: { x: -23.35, y: 14, scale: 1, opacity: 0 }, to: { x: -16.1, y: 11, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-stablecoins', text: 'stablecoins.',
        fontFamily: 'Geist', fontSize: 38.9, fontWeight: 400, color: '#111111', align: 'center',
        lineHeight: 1.15, x: -7.5, y: 11, startTime: 1.4, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-stablecoins-in', label: 'Fade In', startTime: 1.4, endTime: 1.7, easing: 'outCubic', from: { x: -14.75, y: 14, scale: 1, opacity: 0 }, to: { x: -7.5, y: 11, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- BR: logo (0.0-1.3s) ----
      {
        id: 'svg-cs1-logo', type: 'svg', name: 'Logo Mark', svgXml: csOrbitSvg(),
        boxW: 125, boxH: 125, strokeWidth: 3, color: '#111111', accentColor: '#111111', overrideColor: false, animStyle: 'none',
        x: 21.5, y: 22.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.3, speed: 1,
        animations: [
          { id: 'cs1-logo-out', label: 'Fade Out', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: 21.5, y: 22.9, scale: 1, opacity: 1 }, to: { x: 21.5, y: 22.9, scale: 1, opacity: 0 } },
        ],
      },
      // ---- BR: wordmark assembles in the reference ("xp" at t=0, the
      // rest follows) — two overlays, "ay" fading in just after "xp".
      makeTextOv({
        id: 'txt-cs1-wordmark-xp', text: 'xp',
        fontFamily: 'Geist', fontSize: 55.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 23.3, y: 22.9, startTime: 0, duration: 1.3,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-wordmark-xp-out', label: 'Fade Out', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: 23.3, y: 22.9, scale: 1, opacity: 1 }, to: { x: 23.3, y: 22.9, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-wordmark-ay', text: 'ay',
        fontFamily: 'Geist', fontSize: 55.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 26.8, y: 22.9, startTime: 0.1, duration: 1.2,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-wordmark-ay-in', label: 'Fade In', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: 26.8, y: 22.9, scale: 1, opacity: 0 }, to: { x: 26.8, y: 22.9, scale: 1, opacity: 1 } },
          { id: 'cs1-wordmark-ay-out', label: 'Fade Out', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: 26.8, y: 22.9, scale: 1, opacity: 1 }, to: { x: 26.8, y: 22.9, scale: 1, opacity: 0 } },
        ],
      }),
    ],
  },



  // ---- Plan 2, video #1 Scene 2 "Chart Draw · You Hold Assets" (1.9-3.7s) ----
{
    id: 'full-clone-chart-you-hold-assets',
    name: 'Chart Draw · You Hold Assets',
    category: 'Full',
    deviceType: 'Phone',
    brand: 'Generic',
    movements: ['Multi-anim', 'Pan', 'Zoom'],
    popular: true,
    badge: '1.9s · Editable',
    duration: 1.9,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: false,
    devices: [
      makeDevice({
        uid: 'dev-cs2-phone',
        deviceId: 'iphone-18-pro',
        caseColor: '#1d1d1f',
        screenPreset: 'fintech-2975',
        shadowPreset: 'none',
        shadowWeight: 0,
        reflectionIntensity: 0,
        // Resting pose is Scene 1's end pose (BR quadrant). Drops out
        // below the frame 1.4-1.7s as "Borrow against them" lands.
        position: { x: 2.65, y: -2.0, z: 0.3 },
        rotation: { x: 0, y: -10, z: 0 },
        scale: { x: 0.4, y: 0.4, z: 0.4 },
        animations: [
          { id: 'cs2-phone-out', label: 'Phone Drop Out', startTime: 1.3, endTime: 1.6, easing: 'inCubic', from: { x: 2.65, y: -2.0, z: 0.3, rx: 0, ry: -10, rz: 0 }, to: { x: 2.65, y: -6.5, z: 0.3, rx: 0, ry: -10, rz: 0 } },
        ],
      }),
    ],
    overlays: [
      // ---- Quadrant backgrounds ----
      { id: 'shp-cs2-bg-tl', type: 'shape', name: 'BG · Top Left', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [] },
      { id: 'shp-cs2-bg-bl', type: 'shape', name: 'BG · Bottom Left', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'cs2-bgbl-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -25, y: 25, scale: 1, opacity: 1 }, to: { x: -25, y: 25, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-cs2-bg-br', type: 'shape', name: 'BG · Bottom Right', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 1.9, speed: 1, animations: [] },
      {
        id: 'svg-cs2-dots', type: 'svg', name: 'Dot Grid', svgXml: dotGridSvg(26, 1.5, '#2E2E2E', 640, 360),
        boxW: 890, boxH: 500, strokeWidth: 0, color: '#2E2E2E', accentColor: '#2E2E2E', overrideColor: false, animStyle: 'none',
        x: -25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 1.9, speed: 1, animations: [],
      },
      // ---- TL: red chart, drawn in 3 segments (0.0-0.7s) ----
      {
        id: 'svg-cs2-chart1', type: 'svg', name: 'Chart · Segment 1', svgXml: csChartSvg(1),
        boxW: 890, boxH: 500, strokeWidth: 0.66, color: '#FF0000', accentColor: '#FF0000', overrideColor: false, animStyle: 'none',
        x: -25, y: -25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.9, speed: 1,
        animations: [
          { id: 'cs2-chart1-in', label: 'Draw In', startTime: 0, endTime: 0.15, easing: 'outCubic', from: { x: -25, y: -25, scale: 1, opacity: 0 }, to: { x: -25, y: -25, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'svg-cs2-chart2', type: 'svg', name: 'Chart · Segment 2', svgXml: csChartSvg(2),
        boxW: 890, boxH: 500, strokeWidth: 0.66, color: '#FF0000', accentColor: '#FF0000', overrideColor: false, animStyle: 'none',
        x: -25, y: -25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.1, duration: 1.8, speed: 1,
        animations: [
          { id: 'cs2-chart2-in', label: 'Draw In', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: -25, y: -25, scale: 1, opacity: 0 }, to: { x: -25, y: -25, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'svg-cs2-chart3', type: 'svg', name: 'Chart · Segment 3', svgXml: csChartSvg(3),
        boxW: 890, boxH: 500, strokeWidth: 0.66, color: '#FF0000', accentColor: '#FF0000', overrideColor: false, animStyle: 'none',
        x: -25, y: -25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 1.7, speed: 1,
        animations: [
          { id: 'cs2-chart3-in', label: 'Draw In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: -25, y: -25, scale: 1, opacity: 0 }, to: { x: -25, y: -25, scale: 1, opacity: 1 } },
        ],
      },
      // Draw head: a red dot travelling the chart path in 3 hops. The
      // head is boxW 19 (circle r 18/40 -> ~17 design px, the ref size;
      // the old 42px render was the pre-fix 40px SVG floor). Hops end at
      // the settled tip (-11.2, -40.7), measured from ref frame 0030.
      {
        id: 'svg-cs2-drawhead', type: 'svg', name: 'Chart · Draw Head', svgXml: csDotSvg('#FF0000'),
        boxW: 19, boxH: 19, strokeWidth: 0, color: '#FF0000', accentColor: '#FF0000', overrideColor: false, animStyle: 'none',
        x: -11.2, y: -40.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 0.5, speed: 1, animations: [
        { id: 'cs2-head-1', label: 'Draw Hop 1', startTime: 0, endTime: 0.15, easing: 'linear', from: { x: -39.5, y: -15.3, scale: 1, opacity: 1 }, to: { x: -34.4, y: -18.5, scale: 1, opacity: 1 } },
        { id: 'cs2-head-2', label: 'Draw Hop 2', startTime: 0.1, endTime: 0.3, easing: 'linear', from: { x: -34.4, y: -18.5, scale: 1, opacity: 1 }, to: { x: -21.9, y: -19.4, scale: 1, opacity: 1 } },
        { id: 'cs2-head-3', label: 'Draw Hop 3', startTime: 0.2, endTime: 0.5, easing: 'linear', from: { x: -21.9, y: -19.4, scale: 1, opacity: 1 }, to: { x: -11.2, y: -40.7, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-cs2-selling', text: 'But selling\nmeans losing',
        fontFamily: 'Geist', fontSize: 36.1, fontWeight: 400, color: '#D4D4D8', align: 'left',
        lineHeight: 1.3, x: -34.8, y: -39.6, startTime: 0.6, duration: 1.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs2-selling-in', label: 'Fade In', startTime: 0.6, endTime: 1.0, easing: 'outCubic', from: { x: -34.8, y: -39.6, scale: 1, opacity: 0 }, to: { x: -34.8, y: -39.6, scale: 1, opacity: 1 } },
        ],
      }),
      { id: 'shp-cs2-1d', type: 'shape', name: 'Chart · 1D Pill', shapeId: 'sharp-rect', boxW: 70, boxH: 50, fillColor: '#D4D4D8', fillOpacity: 100, strokeColor: '#D4D4D8', strokeWidth: 0, cornerRadius: 8.3, rotation: 0, animStyle: 'none', x: -31.25, y: -6.25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.9, duration: 1.0, speed: 1, animations: [
        { id: 'cs2-1d-in', label: 'Fade In', startTime: 0.9, endTime: 1.1, easing: 'outCubic', from: { x: -31.25, y: -6.25, scale: 1, opacity: 0 }, to: { x: -31.25, y: -6.25, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-cs2-range', text: '● LIVE      1D      1W      1M      3M      YTD',
        fontFamily: 'Geist', fontSize: 18.1, fontWeight: 400, color: '#E4E4E7', align: 'center',
        lineHeight: 1.15, x: -23.9, y: -6.25, startTime: 0.9, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs2-range-in', label: 'Fade In', startTime: 0.9, endTime: 1.1, easing: 'outCubic', from: { x: -23.9, y: -6.25, scale: 1, opacity: 0 }, to: { x: -23.9, y: -6.25, scale: 1, opacity: 1 } },
        ],
      }),
      {
        id: 'svg-cs2-baseline', type: 'svg', name: 'Chart · Dashed Baseline',
        svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360"><line x1="110" y1="290" x2="470" y2="290" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 6" opacity="0.7"/></svg>',
        boxW: 890, boxH: 500, strokeWidth: 0.31, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -25, y: -25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.3, duration: 0.6, speed: 1,
        animations: [
          { id: 'cs2-base-in', label: 'Fade In', startTime: 1.3, endTime: 1.5, easing: 'outCubic', from: { x: -25, y: -25, scale: 1, opacity: 0 }, to: { x: -25, y: -25, scale: 1, opacity: 1 } },
        ],
      },
      // ---- TR: chrome swirl + "Your keys" -> "control" ----
      {
        id: 'svg-cs2-swirl-tr', type: 'svg', name: 'Swirl · Top Right', svgXml: csSwirlSvg(),
        boxW: 890, boxH: 500, strokeWidth: 5.6, color: '#050505', accentColor: '#DBEAFE', overrideColor: false, animStyle: 'none',
        x: 25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 1.9, speed: 1,
        animations: [
          { id: 'cs2-swirltr-in', label: 'Slide In', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 35, y: -25, scale: 1.1, opacity: 0 }, to: { x: 25, y: -25, scale: 1, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-cs2-keys', text: 'Your keys',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 25.5, y: -23.6, startTime: 0.1, duration: 1.3,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs2-keys-in', label: 'Fade In', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: 25.5, y: -23.6, scale: 1, opacity: 0 }, to: { x: 25.5, y: -23.6, scale: 1, opacity: 1 } },
          { id: 'cs2-keys-out', label: 'Fade Out', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: 25.5, y: -23.6, scale: 1, opacity: 1 }, to: { x: 25.5, y: -23.6, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-control', text: 'control',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 25.5, y: -23.6, startTime: 1.3, duration: 0.6,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs2-control-in', label: 'Fade In', startTime: 1.3, endTime: 1.5, easing: 'outCubic', from: { x: 25.5, y: -23.6, scale: 1, opacity: 0 }, to: { x: 25.5, y: -23.6, scale: 1, opacity: 1 } },
        ],
      }),
      // Corner ticks around the TR line (shared by "Your keys" / "control").
      {
        id: 'svg-cs2-ticks-tr', type: 'svg', name: 'Ticks TR', svgXml: csTicksSvg('tr'),
        boxW: 890, boxH: 500, strokeWidth: 0, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 25, y: -25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.1, duration: 1.7, speed: 1, animations: [
        { id: 'cs2-ticktr-in', label: 'Fade In', startTime: 0.1, endTime: 0.3, easing: 'outCubic', from: { x: 25, y: -25, scale: 1, opacity: 0 }, to: { x: 25, y: -25, scale: 1, opacity: 1 } },
      ] },
      // ---- BL: card quadrant (0.0-1.1s) wiping to chrome swirl ----
      {
        id: 'svg-cs2-rocks', type: 'svg', name: 'Rocks', svgXml: csRocksSvg(),
        boxW: 890, boxH: 167, strokeWidth: 0, color: '#161616', accentColor: '#2E2E2E', overrideColor: false, animStyle: 'none',
        x: -25, y: 43.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.0, speed: 1,
        animations: [
          { id: 'cs2-rocks-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -25, y: 43.1, scale: 1, opacity: 1 }, to: { x: -25, y: 43.1, scale: 1, opacity: 0 } },
        ],
      },
      // Card (0.0-1.0s): the SAME card S1 ends with, so it uses S1's
      // fixed geometry (132x231 at -27.6, +33.5) — the old 209x333 would
      // jump in size at the 1.9s scene boundary. xpay + Credit were
      // missing here although the ref shows them at S2's start.
      { id: 'shp-cs2-card', type: 'shape', name: 'Card · Front', shapeId: 'sharp-rect', boxW: 132, boxH: 231, fillColor: '#F5F1EA', fillOpacity: 100, strokeColor: '#F5F1EA', strokeWidth: 0, cornerRadius: 16.7, rotation: 30, animStyle: 'none', x: -27.6, y: 33.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'cs2-card-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -27.6, y: 33.5, scale: 1, opacity: 1 }, to: { x: -27.6, y: 33.5, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({
        id: 'txt-cs2-visa', text: 'VISA',
        fontFamily: 'Geist', fontSize: 12, fontWeight: 700, color: '#111111', align: 'center',
        lineHeight: 1.15, x: -21.8, y: 29.8, rotation: 30, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-visa-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -21.8, y: 29.8, scale: 1, opacity: 1 }, to: { x: -21.8, y: 29.8, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-cardmark', text: 'xpay',
        fontFamily: 'Geist', fontSize: 9.5, fontWeight: 600, color: '#555555', align: 'center',
        lineHeight: 1.15, x: -29.8, y: 35.4, rotation: 30, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-cardmark-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -29.8, y: 35.4, scale: 1, opacity: 1 }, to: { x: -29.8, y: 35.4, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-cardcredit', text: 'Credit',
        fontFamily: 'Geist', fontSize: 8, fontWeight: 400, color: '#777777', align: 'center',
        lineHeight: 1.15, x: -27.4, y: 39.7, rotation: 30, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-cardcredit-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -27.4, y: 39.7, scale: 1, opacity: 1 }, to: { x: -27.4, y: 39.7, scale: 1, opacity: 0 } },
        ],
      }),
      // "Cash Mode spends" + "your stablecoins." carried from S1's end
      // state — same three-word / two-word splits as S1, so nothing jumps
      // at the scene boundary. They wipe out with the BL quadrant.
      makeTextOv({
        id: 'txt-cs2-cash', text: 'Cash',
        fontFamily: 'Geist', fontSize: 30.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -43.2, y: 18, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-cash-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -43.2, y: 18, scale: 1, opacity: 1 }, to: { x: -43.2, y: 18, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-mode', text: 'Mode',
        fontFamily: 'Geist', fontSize: 30.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -39.2, y: 18, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-mode-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -39.2, y: 18, scale: 1, opacity: 1 }, to: { x: -39.2, y: 18, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-spends', text: 'spends',
        fontFamily: 'Geist', fontSize: 30.6, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -34.6, y: 18, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-spends-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -34.6, y: 18, scale: 1, opacity: 1 }, to: { x: -34.6, y: 18, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-your', text: 'your',
        fontFamily: 'Geist', fontSize: 38.9, fontWeight: 400, color: '#8E8E8E', align: 'center',
        lineHeight: 1.15, x: -16.1, y: 11, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-your-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -16.1, y: 11, scale: 1, opacity: 1 }, to: { x: -16.1, y: 11, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-stablecoins', text: 'stablecoins.',
        fontFamily: 'Geist', fontSize: 38.9, fontWeight: 400, color: '#111111', align: 'center',
        lineHeight: 1.15, x: -7.5, y: 11, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-stablecoins-out', label: 'Fade Out', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -7.5, y: 11, scale: 1, opacity: 1 }, to: { x: -7.5, y: 11, scale: 1, opacity: 0 } },
        ],
      }),
      {
        id: 'svg-cs2-swirl-bl', type: 'svg', name: 'Swirl · Bottom Left', svgXml: csSwirlSvg(),
        boxW: 890, boxH: 500, strokeWidth: 5.6, color: '#050505', accentColor: '#DBEAFE', overrideColor: false, animStyle: 'none',
        x: -25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0.7, duration: 1.2, speed: 1,
        animations: [
          { id: 'cs2-swirlbl-in', label: 'Slide In', startTime: 0.7, endTime: 1.0, easing: 'outCubic', from: { x: -25, y: 35, scale: 1, opacity: 0 }, to: { x: -25, y: 25, scale: 1, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-cs2-pay', text: 'Pay anywhere Visa is accepted',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -28, y: 23.6, startTime: 0.8, duration: 1.1,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs2-pay-in', label: 'Fade In', startTime: 0.8, endTime: 1.1, easing: 'outCubic', from: { x: -28, y: 23.6, scale: 1, opacity: 0 }, to: { x: -28, y: 23.6, scale: 1, opacity: 1 } },
        ],
      }),
      // Corner ticks around the BL line.
      {
        id: 'svg-cs2-ticks-bl', type: 'svg', name: 'Ticks BL', svgXml: csTicksSvg('bl'),
        boxW: 890, boxH: 500, strokeWidth: 0, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -25, y: 25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.8, duration: 1.1, speed: 1, animations: [
        { id: 'cs2-tickbl-in', label: 'Fade In', startTime: 0.8, endTime: 1.1, easing: 'outCubic', from: { x: -25, y: 25, scale: 1, opacity: 0 }, to: { x: -25, y: 25, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-cs2-screencover', type: 'shape', name: 'Phone · Dark Screen Cover', shapeId: 'sharp-rect', boxW: 120, boxH: 340, fillColor: '#010A07', fillOpacity: 100, strokeColor: '#010A07', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 24.7, y: 33, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.7, speed: 1, animations: [
        { id: 'cs2-screencover-out', label: 'Screen Lights Up', startTime: 0.5, endTime: 0.7, easing: 'outCubic', from: { x: 24.7, y: 33, scale: 1, opacity: 1 }, to: { x: 24.7, y: 33, scale: 1, opacity: 0 } },
      ] },
      // ---- BR: "You hold" + "Assets" (0.0-1.6s) -> "Borrow against them and spent" ----
      // "You hold" is two-tone in the ref ("You" dark, "hold" grey —
      // measured medians (51,51,51) vs (64,64,64) on frame 0025), so the
      // two words are separate overlays at their ref centres.
      makeTextOv({
        id: 'txt-cs2-you', text: 'You',
        fontFamily: 'Geist', fontSize: 47.2, fontWeight: 400, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 8.9, y: 20, startTime: 0, duration: 1.9,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-you-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 8.9, y: 20, scale: 1, opacity: 0 }, to: { x: 8.9, y: 20, scale: 1, opacity: 1 } },
          { id: 'cs2-you-out', label: 'Fade Out', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: 8.9, y: 20, scale: 1, opacity: 1 }, to: { x: 8.9, y: 20, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-hold', text: 'hold',
        fontFamily: 'Geist', fontSize: 47.2, fontWeight: 400, color: '#404040', align: 'left',
        lineHeight: 1.15, x: 14.3, y: 20, startTime: 0, duration: 1.9,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-hold-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 14.3, y: 20, scale: 1, opacity: 0 }, to: { x: 14.3, y: 20, scale: 1, opacity: 1 } },
          { id: 'cs2-hold-out', label: 'Fade Out', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: 14.3, y: 20, scale: 1, opacity: 1 }, to: { x: 14.3, y: 20, scale: 1, opacity: 0 } },
        ],
      }),
      // "Assets" flashes pale lavender while it slides in (measured
      // #C3C1E3 on frame 0025) and turns dark once settled (frame 0030:
      // near-black). The lavender overlay does the slide, then
      // crossfades to the static dark one at 0.7-0.9.
      makeTextOv({
        id: 'txt-cs2-assets-lav', text: 'Assets',
        fontFamily: 'Geist', fontSize: 61.1, fontWeight: 500, color: '#C3C1E3', align: 'left',
        lineHeight: 1.15, x: 41.4, y: 35.4, startTime: 0.4, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-assets-lav-in', label: 'Slide In', startTime: 0.4, endTime: 0.7, easing: 'outCubic', from: { x: 55, y: 35.4, scale: 1, opacity: 0 }, to: { x: 41.4, y: 35.4, scale: 1, opacity: 1 } },
          { id: 'cs2-assets-lav-out', label: 'Fade Out', startTime: 0.7, endTime: 0.9, easing: 'outCubic', from: { x: 41.4, y: 35.4, scale: 1, opacity: 1 }, to: { x: 41.4, y: 35.4, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-assets', text: 'Assets',
        fontFamily: 'Geist', fontSize: 61.1, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 41.4, y: 35.4, startTime: 0.7, duration: 1.2,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-assets-in', label: 'Fade In', startTime: 0.7, endTime: 0.9, easing: 'outCubic', from: { x: 41.4, y: 35.4, scale: 1, opacity: 0 }, to: { x: 41.4, y: 35.4, scale: 1, opacity: 1 } },
          { id: 'cs2-assets-out', label: 'Fade Out', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: 41.4, y: 35.4, scale: 1, opacity: 1 }, to: { x: 41.4, y: 35.4, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs2-borrow', text: 'Borrow against them\nand spent',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 400, color: '#111111', align: 'center',
        lineHeight: 1.3, x: 25, y: 25, startTime: 1.4, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs2-borrow-in', label: 'Fade In', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: 25, y: 28, scale: 1, opacity: 0 }, to: { x: 25, y: 25, scale: 1, opacity: 1 } },
        ],
      }),
    ],
  },


  // ---- Plan 2, video #1 Scene 3 "Globe · 160+ Countries · Don't Sell It" (3.7-5.7s) ----
{
    id: 'full-clone-globe-countries-dont-sell',
    name: 'Globe · 160+ Countries · Don\'t Sell It',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Multi-anim', 'Pan', 'Zoom'],
    popular: true,
    badge: '2.0s · Editable',
    duration: 2.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Quadrant backgrounds ----
      { id: 'shp-cs3-bg-tl', type: 'shape', name: 'BG · Top Left', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 2.0, speed: 1, animations: [] },
      { id: 'shp-cs3-bg-tr-white', type: 'shape', name: 'BG · Top Right White', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 0.7, speed: 1, animations: [
        { id: 'cs3-bgtrw-out', label: 'Fade Out', startTime: 0.6, endTime: 0.7, easing: 'outCubic', from: { x: 25, y: -25, scale: 1, opacity: 1 }, to: { x: 25, y: -25, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-cs3-bg-tr-black', type: 'shape', name: 'BG · Top Right Black', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0.6, duration: 1.4, speed: 1, animations: [
        { id: 'cs3-bgtrb-in', label: 'Fade In', startTime: 0.6, endTime: 0.8, easing: 'outCubic', from: { x: 25, y: -25, scale: 1, opacity: 0 }, to: { x: 25, y: -25, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-cs3-bg-bl', type: 'shape', name: 'BG · Bottom Left', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 2.0, speed: 1, animations: [] },
      { id: 'shp-cs3-bg-bl-beige', type: 'shape', name: 'BG · Bottom Left Beige', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#EFEDE6', fillOpacity: 100, strokeColor: '#EFEDE6', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 1.4, duration: 0.6, speed: 1, animations: [
        { id: 'cs3-bgblb-in', label: 'Fade In', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -25, y: 25, scale: 1, opacity: 0 }, to: { x: -25, y: 25, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-cs3-bg-br', type: 'shape', name: 'BG · Bottom Right', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: 25, y: 25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 0, duration: 2.0, speed: 1, animations: [] },
      { id: 'shp-cs3-bg-tl-white', type: 'shape', name: 'BG · Top Left White', shapeId: 'sharp-rect', boxW: 890, boxH: 500, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0.0, rotation: 0, animStyle: 'none', x: -25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false, startTime: 1.2, duration: 0.8, speed: 1, animations: [
        { id: 'cs3-bgtlw-in', label: 'Fade In', startTime: 1.2, endTime: 1.3, easing: 'outCubic', from: { x: -25, y: -25, scale: 1, opacity: 0 }, to: { x: -25, y: -25, scale: 1, opacity: 1 } },
      ] },
      {
        id: 'svg-cs3-dots', type: 'svg', name: 'Dot Grid', svgXml: dotGridSvg(26, 1.5, '#2E2E2E', 640, 360),
        boxW: 890, boxH: 500, strokeWidth: 0, color: '#2E2E2E', accentColor: '#2E2E2E', overrideColor: false, animStyle: 'none',
        x: -25, y: -25, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 1.2, speed: 1,
        animations: [
          { id: 'cs3-dots-out', label: 'Fade Out', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -25, y: -25, scale: 1, opacity: 1 }, to: { x: -25, y: -25, scale: 1, opacity: 0 } },
        ],
      },
      // ---- TL: "your position and your upside" (0.2-1.2s) ----
      // The reference types it letter by letter (frames 0040-0043:
      // "your p" at 0.2, full by 0.5). There is no plain typewriter
      // preset (the char presets all add pop/flip/scramble motion), so
      // the line is five word overlays fading in left-to-right, 0.05s
      // apart — each word individually editable. Word centres measured
      // from ref frame 0043's glyph runs; full-line centre -25.0.
      makeTextOv({
        id: 'txt-cs3-pos-your1', text: 'your',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -35.8, y: -25.1, startTime: 0.2, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-pos-your1-in', label: 'Fade In', startTime: 0.2, endTime: 0.3, easing: 'outCubic', from: { x: -35.8, y: -25.1, scale: 1, opacity: 0 }, to: { x: -35.8, y: -25.1, scale: 1, opacity: 1 } },
          { id: 'cs3-pos-your1-out', label: 'Fade Out', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -35.8, y: -25.1, scale: 1, opacity: 1 }, to: { x: -35.8, y: -25.1, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-pos-position', text: 'position',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -30.0, y: -25.1, startTime: 0.25, duration: 0.95,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-pos-position-in', label: 'Fade In', startTime: 0.25, endTime: 0.35, easing: 'outCubic', from: { x: -30.0, y: -25.1, scale: 1, opacity: 0 }, to: { x: -30.0, y: -25.1, scale: 1, opacity: 1 } },
          { id: 'cs3-pos-position-out', label: 'Fade Out', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -30.0, y: -25.1, scale: 1, opacity: 1 }, to: { x: -30.0, y: -25.1, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-pos-and', text: 'and',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -24.5, y: -25.1, startTime: 0.3, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-pos-and-in', label: 'Fade In', startTime: 0.3, endTime: 0.4, easing: 'outCubic', from: { x: -24.5, y: -25.1, scale: 1, opacity: 0 }, to: { x: -24.5, y: -25.1, scale: 1, opacity: 1 } },
          { id: 'cs3-pos-and-out', label: 'Fade Out', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -24.5, y: -25.1, scale: 1, opacity: 1 }, to: { x: -24.5, y: -25.1, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-pos-your2', text: 'your',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -20.4, y: -25.1, startTime: 0.35, duration: 0.85,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-pos-your2-in', label: 'Fade In', startTime: 0.35, endTime: 0.45, easing: 'outCubic', from: { x: -20.4, y: -25.1, scale: 1, opacity: 0 }, to: { x: -20.4, y: -25.1, scale: 1, opacity: 1 } },
          { id: 'cs3-pos-your2-out', label: 'Fade Out', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -20.4, y: -25.1, scale: 1, opacity: 1 }, to: { x: -20.4, y: -25.1, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-pos-upside', text: 'upside',
        fontFamily: 'Geist', fontSize: 33.3, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -15.1, y: -25.1, startTime: 0.4, duration: 0.8,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-pos-upside-in', label: 'Fade In', startTime: 0.4, endTime: 0.5, easing: 'outCubic', from: { x: -15.1, y: -25.1, scale: 1, opacity: 0 }, to: { x: -15.1, y: -25.1, scale: 1, opacity: 1 } },
          { id: 'cs3-pos-upside-out', label: 'Fade Out', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -15.1, y: -25.1, scale: 1, opacity: 1 }, to: { x: -15.1, y: -25.1, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- TL closing: white + orbit logo mark (1.2-2.0s) ----
      {
        id: 'svg-cs3-logo', type: 'svg', name: 'Logo Mark · Close', svgXml: csOrbitSvg(),
        boxW: 111, boxH: 111, strokeWidth: 3, color: '#111111', accentColor: '#111111', overrideColor: false, animStyle: 'none',
        x: -30.5, y: -26.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.4, duration: 0.6, speed: 1,
        animations: [
          { id: 'cs3-logo-in', label: 'Fade In', startTime: 1.4, endTime: 1.7, easing: 'outCubic', from: { x: -30.5, y: -26.1, scale: 0.8, opacity: 0 }, to: { x: -30.5, y: -26.1, scale: 1, opacity: 1 } },
        ],
      },
      // ---- TR: "Spend your portfolio" (0.1-0.7s) -> "Don't sell it" (0.8-2.0s) ----
      // "Spend" drifts UP 3.2 units during its hold (measured: y -24.9
      // at t=0.1, -25.1 at 0.4, -28.1 at 0.6) — a drift clip, not a
      // static hold.
      makeTextOv({
        id: 'txt-cs3-spend', text: 'Spend your portfolio',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 400, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 25.4, y: -25.1, startTime: 0.1, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-spend-in', label: 'Fade In', startTime: 0.1, endTime: 0.4, easing: 'outCubic', from: { x: 25.4, y: -24.9, scale: 1, opacity: 0 }, to: { x: 25.4, y: -25.1, scale: 1, opacity: 1 } },
          { id: 'cs3-spend-drift', label: 'Drift Up', startTime: 0.4, endTime: 0.6, easing: 'linear', from: { x: 25.4, y: -25.1, scale: 1, opacity: 1 }, to: { x: 25.4, y: -28.1, scale: 1, opacity: 1 } },
          { id: 'cs3-spend-out', label: 'Fade Out', startTime: 0.6, endTime: 0.7, easing: 'outCubic', from: { x: 25.4, y: -28.1, scale: 1, opacity: 1 }, to: { x: 25.4, y: -28.1, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-dontsell', text: 'Don\'t sell it',
        fontFamily: 'Geist', fontSize: 36.1, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 25.4, y: -26.2, startTime: 0.8, duration: 1.2,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-dontsell-in', label: 'Fade In', startTime: 0.8, endTime: 1.1, easing: 'outCubic', from: { x: 25.4, y: -26.2, scale: 1, opacity: 0 }, to: { x: 25.4, y: -26.2, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- BL: globe + "160+" + "Country" + flag dots (0.0-1.5s) ----
      // Globe centre (-17.0, +37.0), rendered diameter 43.6 stage units
      // (rim-circle fit on ref frame 0045: centre -17.7/+36.9, Ø 43.6;
      // boxW 860 gives 860*(500/560) = 768 design px = 43.6 units).
      // Rise 0-0.5s (the ref is still rising at 0.4, settled by 0.7).
      // Fade-out moves with the BL beige wipe (1.4-1.5s, not 1.2-1.4:
      // the ref still shows the globe at t=1.4).
      {
        id: 'svg-cs3-globe', type: 'svg', name: 'Globe', svgXml: csGlobeSvg(),
        boxW: 860, boxH: 860, strokeWidth: 0.27, color: '#0B1220', accentColor: '#D7E6F7', overrideColor: false, animStyle: 'none',
        x: -17.0, y: 37.0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.5, speed: 1,
        animations: [
          { id: 'cs3-globe-in', label: 'Rise In', startTime: 0, endTime: 0.5, easing: 'outCubic', from: { x: -17.0, y: 55, scale: 0.9, opacity: 0 }, to: { x: -17.0, y: 37.0, scale: 1, opacity: 1 } },
          { id: 'cs3-globe-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -17.0, y: 37.0, scale: 1, opacity: 1 }, to: { x: -17.0, y: 37.0, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-cs3-160', text: '160+',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 500, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -41.9, y: 22.8, startTime: 0.5, duration: 1.0,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-160-in', label: 'Fade In', startTime: 0.5, endTime: 0.8, easing: 'outCubic', from: { x: -41.9, y: 22.8, scale: 1, opacity: 0 }, to: { x: -41.9, y: 22.8, scale: 1, opacity: 1 } },
          { id: 'cs3-160-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -41.9, y: 22.8, scale: 1, opacity: 1 }, to: { x: -41.9, y: 22.8, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-country', text: 'Country',
        fontFamily: 'Geist', fontSize: 76.4, fontWeight: 800, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: -39.5, y: 26.5, startTime: 0.6, duration: 0.9,
        animation: 'none', kineticPreset: 'none',
        animations: [
          { id: 'cs3-country-in', label: 'Slide In', startTime: 0.6, endTime: 0.9, easing: 'outCubic', from: { x: -55, y: 26.5, scale: 1, opacity: 0 }, to: { x: -39.5, y: 26.5, scale: 1, opacity: 1 } },
          { id: 'cs3-country-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -39.5, y: 26.5, scale: 1, opacity: 1 }, to: { x: -39.5, y: 26.5, scale: 1, opacity: 0 } },
        ],
      }),
      // Flag dots ×6 — one overlay each (see csFlagDotSvg). The ref's
      // flags sit on the actual countries (Portugal, UK, Spain, France,
      // Germany, Denmark); the stagger is 0.05s per dot, 0.15s each.
      {
        id: 'svg-cs3-flag-pt', type: 'svg', name: 'Flag Dot · Portugal', svgXml: csFlagDotSvg('#2563EB'),
        boxW: 22, boxH: 15, strokeWidth: 0, color: '#2563EB', accentColor: '#2563EB', overrideColor: false, animStyle: 'none',
        x: -29.5, y: 31.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.7, duration: 0.8, speed: 1, animations: [
        { id: 'cs3-flag-pt-in', label: 'Pop In', startTime: 0.7, endTime: 0.85, easing: 'outBack', from: { x: -29.5, y: 31.9, scale: 0.3, opacity: 0 }, to: { x: -29.5, y: 31.9, scale: 1, opacity: 1 } },
        { id: 'cs3-flag-pt-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -29.5, y: 31.9, scale: 1, opacity: 1 }, to: { x: -29.5, y: 31.9, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-cs3-flag-uk', type: 'svg', name: 'Flag Dot · UK', svgXml: csFlagDotSvg('#EF4444'),
        boxW: 22, boxH: 15, strokeWidth: 0, color: '#EF4444', accentColor: '#EF4444', overrideColor: false, animStyle: 'none',
        x: -27.6, y: 22.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.75, duration: 0.75, speed: 1, animations: [
        { id: 'cs3-flag-uk-in', label: 'Pop In', startTime: 0.75, endTime: 0.9, easing: 'outBack', from: { x: -27.6, y: 22.2, scale: 0.3, opacity: 0 }, to: { x: -27.6, y: 22.2, scale: 1, opacity: 1 } },
        { id: 'cs3-flag-uk-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -27.6, y: 22.2, scale: 1, opacity: 1 }, to: { x: -27.6, y: 22.2, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-cs3-flag-es', type: 'svg', name: 'Flag Dot · Spain', svgXml: csFlagDotSvg('#2563EB'),
        boxW: 22, boxH: 15, strokeWidth: 0, color: '#2563EB', accentColor: '#2563EB', overrideColor: false, animStyle: 'none',
        x: -27.6, y: 31.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.8, duration: 0.7, speed: 1, animations: [
        { id: 'cs3-flag-es-in', label: 'Pop In', startTime: 0.8, endTime: 0.95, easing: 'outBack', from: { x: -27.6, y: 31.5, scale: 0.3, opacity: 0 }, to: { x: -27.6, y: 31.5, scale: 1, opacity: 1 } },
        { id: 'cs3-flag-es-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -27.6, y: 31.5, scale: 1, opacity: 1 }, to: { x: -27.6, y: 31.5, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-cs3-flag-fr', type: 'svg', name: 'Flag Dot · France', svgXml: csFlagDotSvg('#2563EB'),
        boxW: 22, boxH: 15, strokeWidth: 0, color: '#2563EB', accentColor: '#2563EB', overrideColor: false, animStyle: 'none',
        x: -25.6, y: 26.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.85, duration: 0.65, speed: 1, animations: [
        { id: 'cs3-flag-fr-in', label: 'Pop In', startTime: 0.85, endTime: 1.0, easing: 'outBack', from: { x: -25.6, y: 26.4, scale: 0.3, opacity: 0 }, to: { x: -25.6, y: 26.4, scale: 1, opacity: 1 } },
        { id: 'cs3-flag-fr-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -25.6, y: 26.4, scale: 1, opacity: 1 }, to: { x: -25.6, y: 26.4, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-cs3-flag-de', type: 'svg', name: 'Flag Dot · Germany', svgXml: csFlagDotSvg('#EF4444'),
        boxW: 22, boxH: 15, strokeWidth: 0, color: '#EF4444', accentColor: '#EF4444', overrideColor: false, animStyle: 'none',
        x: -25.2, y: 22.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.9, duration: 0.6, speed: 1, animations: [
        { id: 'cs3-flag-de-in', label: 'Pop In', startTime: 0.9, endTime: 1.05, easing: 'outBack', from: { x: -25.2, y: 22.2, scale: 0.3, opacity: 0 }, to: { x: -25.2, y: 22.2, scale: 1, opacity: 1 } },
        { id: 'cs3-flag-de-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -25.2, y: 22.2, scale: 1, opacity: 1 }, to: { x: -25.2, y: 22.2, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-cs3-flag-dk', type: 'svg', name: 'Flag Dot · Denmark', svgXml: csFlagDotSvg('#2563EB'),
        boxW: 22, boxH: 15, strokeWidth: 0, color: '#2563EB', accentColor: '#2563EB', overrideColor: false, animStyle: 'none',
        x: -20.1, y: 22.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.95, duration: 0.55, speed: 1, animations: [
        { id: 'cs3-flag-dk-in', label: 'Pop In', startTime: 0.95, endTime: 1.1, easing: 'outBack', from: { x: -20.1, y: 22.2, scale: 0.3, opacity: 0 }, to: { x: -20.1, y: 22.2, scale: 1, opacity: 1 } },
        { id: 'cs3-flag-dk-out', label: 'Fade Out', startTime: 1.4, endTime: 1.5, easing: 'outCubic', from: { x: -20.1, y: 22.2, scale: 1, opacity: 1 }, to: { x: -20.1, y: 22.2, scale: 1, opacity: 0 } },
      ] },
      // ---- BL closing: beige + "+ $10.04 -> $50.23" pill (1.4-2.0s) ----
      // Same pill as Scene 1 (boxW 340, centre -25.2, y 24.7 — measured
      // from ref frame 0057). The pill appears with the beige wipe
      // (1.4-1.5s), not at 1.2s: the ref still shows the globe at 1.4.
      { id: 'shp-cs3-pill', type: 'shape', name: 'Pill · Reward Close', shapeId: 'sharp-rect', boxW: 340, boxH: 64, fillColor: '#F4F2EC', fillOpacity: 100, strokeColor: '#F4F2EC', strokeWidth: 0, cornerRadius: 5.6, rotation: 0, animStyle: 'none', x: -25.2, y: 24.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.4, duration: 0.6, speed: 1, animations: [
        { id: 'cs3-pill-in', label: 'Fade In', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: -25.2, y: 24.7, scale: 1, opacity: 0 }, to: { x: -25.2, y: 24.7, scale: 1, opacity: 1 } },
      ] },
      // Pill sheen: same SVG linear-gradient as Scene 1 (white -> grey,
      // clipped to the pill's rounded right edge), not a flat shape.
      {
        id: 'svg-cs3-pill-sheen', type: 'svg', name: 'Pill · Sheen Close', svgXml: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 61"><defs><linearGradient id="cs3sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#9A9A9A"/></linearGradient><clipPath id="cs3sheenClip"><path d="M0,0 H144.4 Q150,0 150,5.6 V55.4 Q150,61 144.4,61 H0 Z"/></clipPath></defs><rect width="150" height="61" fill="url(#cs3sheen)" clip-path="url(#cs3sheenClip)"/></svg>',
        boxW: 150, boxH: 61, strokeWidth: 0, color: '#FFFFFF', accentColor: '#9A9A9A', overrideColor: false, animStyle: 'none',
        x: -20.05, y: 24.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.4, duration: 0.6, speed: 1, animations: [
        { id: 'cs3-sheen-in', label: 'Fade In', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: -20.05, y: 24.7, scale: 1, opacity: 0 }, to: { x: -20.05, y: 24.7, scale: 1, opacity: 1 } },
      ] },
      {
        id: 'svg-cs3-coin', type: 'svg', name: 'Pill · Coin Dot Close', svgXml: csCoinSvg(),
        boxW: 890, boxH: 500, strokeWidth: 0, color: '#1D7FD6', accentColor: '#1D7FD6', overrideColor: false, animStyle: 'none',
        x: -25, y: 25, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.4, duration: 0.6, speed: 1, animations: [
        { id: 'cs3-coin-in', label: 'Fade In', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: -25, y: 25, scale: 1, opacity: 0 }, to: { x: -25, y: 25, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-cs3-amt1', text: '+ $10.04',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -24.5, y: 24.7, startTime: 1.5, duration: 0.4,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-amt1-in', label: 'Fade In', startTime: 1.5, endTime: 1.6, easing: 'outCubic', from: { x: -24.5, y: 24.7, scale: 1, opacity: 0 }, to: { x: -24.5, y: 24.7, scale: 1, opacity: 1 } },
          { id: 'cs3-amt1-out', label: 'Fade Out', startTime: 1.7, endTime: 1.8, easing: 'outCubic', from: { x: -24.5, y: 24.7, scale: 1, opacity: 1 }, to: { x: -24.5, y: 24.7, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-amt2', text: '+ $50.23',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 500, color: '#111111', align: 'left',
        lineHeight: 1.15, x: -24.5, y: 24.7, startTime: 1.7, duration: 0.3,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-amt2-in', label: 'Fade In', startTime: 1.7, endTime: 1.9, easing: 'outCubic', from: { x: -24.5, y: 24.7, scale: 1, opacity: 0 }, to: { x: -24.5, y: 24.7, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- BR: "Borrow against them and spent" (0.0-1.1s) ----
      makeTextOv({
        id: 'txt-cs3-borrow', text: 'Borrow against them\nand spent',
        fontFamily: 'Geist', fontSize: 41.7, fontWeight: 400, color: '#111111', align: 'center',
        lineHeight: 1.3, x: 25, y: 25, startTime: 0, duration: 1.1,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-borrow-out', label: 'Fade Out', startTime: 0.9, endTime: 1.1, easing: 'outCubic', from: { x: 25, y: 25, scale: 1, opacity: 1 }, to: { x: 25, y: 25, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- BR closing: beige card + rocks + card spin + "Credit" ----
      // Closing card is 150x240 (spec row 32), NOT the old 209x333 —
      // the ref's card centroid is (24.6, 33.9) and its cream bbox is
      // 241x181 ref px, which matches 150x240 rotated 30 deg. The flat
      // card is 170x110 and the edge-on slab 30x230 (spec rows 27/30).
      // All three shift right ~5.5 units (the analysis's "X3 cards
      // ~4-5.5% too far left").
      { id: 'shp-cs3-cardflat', type: 'shape', name: 'Card · Flat Beige', shapeId: 'sharp-rect', boxW: 170, boxH: 110, fillColor: '#E8E4DC', fillOpacity: 100, strokeColor: '#E8E4DC', strokeWidth: 0, cornerRadius: 8.3, rotation: 0, animStyle: 'none', x: 25.0, y: 19.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.0, duration: 0.3, speed: 1, animations: [
        { id: 'cs3-cardflat-in', label: 'Fade In', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: 25.0, y: 19.4, scale: 1, opacity: 0 }, to: { x: 25.0, y: 19.4, scale: 1, opacity: 1 } },
        { id: 'cs3-cardflat-out', label: 'Fade Out', startTime: 1.2, endTime: 1.3, easing: 'outCubic', from: { x: 25.0, y: 19.4, scale: 1, opacity: 1 }, to: { x: 25.0, y: 19.4, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-cs3-rocks', type: 'svg', name: 'Rocks · Bottom Right', svgXml: csRocksSvg(),
        boxW: 890, boxH: 167, strokeWidth: 0, color: '#161616', accentColor: '#2E2E2E', overrideColor: false, animStyle: 'none',
        x: 25, y: 43.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.0, duration: 1.0, speed: 1,
        animations: [
          { id: 'cs3-rocks-in', label: 'Fade In', startTime: 1.0, endTime: 1.3, easing: 'outCubic', from: { x: 25, y: 43.1, scale: 1, opacity: 0 }, to: { x: 25, y: 43.1, scale: 1, opacity: 1 } },
        ],
      },
      // Edge-on card (1.3-1.5s): thin grey slab that the full card grows from.
      { id: 'shp-cs3-cardedge', type: 'shape', name: 'Card · Edge-On', shapeId: 'sharp-rect', boxW: 30, boxH: 230, fillColor: '#9A9A9A', fillOpacity: 100, strokeColor: '#9A9A9A', strokeWidth: 0, cornerRadius: 8.3, rotation: 30, animStyle: 'none', x: 24.6, y: 33.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.3, duration: 0.4, speed: 1, animations: [
        { id: 'cs3-cardedge-in', label: 'Fade In', startTime: 1.3, endTime: 1.4, easing: 'outCubic', from: { x: 24.6, y: 33.9, scale: 1, opacity: 0 }, to: { x: 24.6, y: 33.9, scale: 1, opacity: 1 } },
        { id: 'cs3-cardedge-out', label: 'Fade Out', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: 24.6, y: 33.9, scale: 1, opacity: 1 }, to: { x: 24.6, y: 33.9, scale: 1, opacity: 0 } },
      ] },
      { id: 'shp-cs3-card', type: 'shape', name: 'Card · Front Close', shapeId: 'sharp-rect', boxW: 150, boxH: 240, fillColor: '#F5F1EA', fillOpacity: 100, strokeColor: '#F5F1EA', strokeWidth: 0, cornerRadius: 16.7, rotation: 30, animStyle: 'none', x: 24.6, y: 33.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.5, duration: 0.5, speed: 1, animations: [
        { id: 'cs3-card-in', label: 'Spin Back', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: 24.6, y: 33.9, scale: 0.12, opacity: 0 }, to: { x: 24.6, y: 33.9, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-cs3-visa', text: 'VISA',
        fontFamily: 'Geist', fontSize: 14, fontWeight: 700, color: '#111111', align: 'center',
        lineHeight: 1.15, x: 31.2, y: 30.1, rotation: 30, startTime: 1.5, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-visa-in', label: 'Spin Back', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: 31.2, y: 30.1, scale: 0.12, opacity: 0 }, to: { x: 31.2, y: 30.1, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-cardmark', text: 'xpay',
        fontFamily: 'Geist', fontSize: 11, fontWeight: 600, color: '#555555', align: 'center',
        lineHeight: 1.15, x: 22.1, y: 35.9, rotation: 30, startTime: 1.5, duration: 0.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-cardmark-in', label: 'Spin Back', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: 22.1, y: 35.9, scale: 0.12, opacity: 0 }, to: { x: 22.1, y: 35.9, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-credit', text: 'Credit',
        fontFamily: 'Geist', fontSize: 26, fontWeight: 400, color: '#111111', align: 'left',
        lineHeight: 1.15, x: 10.2, y: 21.5, startTime: 1.7, duration: 0.3,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-credit-in', label: 'Fade In', startTime: 1.7, endTime: 1.9, easing: 'outCubic', from: { x: 10.2, y: 21.5, scale: 1, opacity: 0 }, to: { x: 10.2, y: 21.5, scale: 1, opacity: 1 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #2 Scene 1 "Funding Count-Up · $400M" (0.0-3.15s) ----
{
    id: 'full-clone-funding-countup-400m',
    name: 'Funding Count-Up · $400M',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Multi-anim'],
    popular: true,
    badge: '3.2s · Editable',
    duration: 3.15,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#F9F2F1', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Logo mark + wordmark (0.0-3.15s) ----
      {
        id: 'svg-isl1-logo', type: 'svg', name: 'Logo Mark', svgXml: islLogoSvg('#3A3236', '#F9F2F1'),
        boxW: 30, boxH: 30, color: '#3A3236', accentColor: '#3A3236', overrideColor: false, animStyle: 'none',
        x: -6.7, y: -1.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 3.15, speed: 1,
        animations: [
          { id: 'isl1-logo-in', label: 'Fade In', startTime: 0, endTime: 1.2, easing: 'outCubic', from: { x: 0, y: 1.1, scale: 1.5, opacity: 0 }, to: { x: -6.7, y: -1.5, scale: 1, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl1-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 40, fontWeight: 600, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: -3.3, y: -1.5, startTime: 0, duration: 3.15,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-brand-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -3.3, y: -1.5, scale: 1, opacity: 0 }, to: { x: -3.3, y: -1.5, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl1-announcing', text: 'Announcing',
        fontFamily: 'Geist', fontSize: 35, fontWeight: 400, color: '#6B625F', align: 'left',
        lineHeight: 1.15, x: 3.3, y: -1.5, startTime: 1.0, duration: 2.15,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-ann-in', label: 'Fade In', startTime: 1.0, endTime: 1.25, easing: 'outCubic', from: { x: 3.3, y: -1.5, scale: 1, opacity: 0 }, to: { x: 3.3, y: -1.5, scale: 1, opacity: 1 } },
        ],
      }),
      // ---- Counter stages (giant, fontSize 300, centred (0, +28)).
      // Each stage fades in blurred and out blurred 0.2s later. ----
      makeTextOv({
        id: 'txt-isl1-c396', text: '$396M',
        fontFamily: 'Geist', fontSize: 470, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 0, y: 33, startTime: 0, duration: 0.25,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-c396-in', label: 'Fade In', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 }, to: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 } },
          { id: 'isl1-c396-out', label: 'Fade Out', startTime: 0.15, endTime: 0.25, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 }, to: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl1-c397', text: '$397M',
        fontFamily: 'Geist', fontSize: 470, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 0, y: 33, startTime: 0.2, duration: 0.25,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-c397-in', label: 'Fade In', startTime: 0.2, endTime: 0.3, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 } },
          { id: 'isl1-c397-out', label: 'Fade Out', startTime: 0.35, endTime: 0.45, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 }, to: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl1-c398', text: '$398M',
        fontFamily: 'Geist', fontSize: 470, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 0, y: 33, startTime: 0.4, duration: 0.25,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-c398-in', label: 'Fade In', startTime: 0.4, endTime: 0.5, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 } },
          { id: 'isl1-c398-out', label: 'Fade Out', startTime: 0.55, endTime: 0.65, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 }, to: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl1-c399', text: '$399M',
        fontFamily: 'Geist', fontSize: 470, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 0, y: 33, startTime: 0.6, duration: 0.25,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-c399-in', label: 'Fade In', startTime: 0.6, endTime: 0.7, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 } },
          { id: 'isl1-c399-out', label: 'Fade Out', startTime: 0.75, endTime: 0.85, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 }, to: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl1-c400', text: '$400M',
        fontFamily: 'Geist', fontSize: 470, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 0, y: 33, startTime: 0.8, duration: 0.25,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-c400-in', label: 'Fade In', startTime: 0.8, endTime: 0.9, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 } },
          { id: 'isl1-c400-out', label: 'Fade Out', startTime: 0.95, endTime: 1.05, easing: 'outCubic', from: { x: 0, y: 33, scale: 1, opacity: 1, blur: 2 }, to: { x: 0, y: 33, scale: 1, opacity: 0, blur: 8 } },
        ],
      }),
      // ---- Small "$400M": mint-green copy shows first, dark copy
      // crossfades in 1.6-2.0s. Both scale down from the giant pose. ----
      makeTextOv({
        id: 'txt-isl1-400g', text: '$400M',
        fontFamily: 'Geist', fontSize: 125, fontWeight: 500, color: '#2FA98A', align: 'center',
        lineHeight: 1.15, x: 0, y: 8.5, startTime: 1.0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-400g-in', label: 'Scale In', startTime: 1.0, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 28, scale: 2.5, opacity: 0, blur: 4 }, to: { x: 0, y: 8.5, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl1-400g-out', label: 'Fade Out', startTime: 1.6, endTime: 2.0, easing: 'outCubic', from: { x: 0, y: 8.5, scale: 1, opacity: 1, blur: 0 }, to: { x: 0, y: 8.5, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl1-400d', text: '$400M',
        fontFamily: 'Geist', fontSize: 125, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 0, y: 8.5, startTime: 1.0, duration: 2.15,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl1-400d-in', label: 'Scale In', startTime: 1.0, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 28, scale: 2.5, opacity: 0, blur: 4 }, to: { x: 0, y: 8.5, scale: 1, opacity: 0, blur: 0 } },
          { id: 'isl1-400d-show', label: 'Fade In', startTime: 1.6, endTime: 2.0, easing: 'outCubic', from: { x: 0, y: 8.5, scale: 1, opacity: 0, blur: 0 }, to: { x: 0, y: 8.5, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      // ---- Photo strips ×8 (flat-colour stand-ins): slide in from
      // near the centre 0.95-1.3s, slide out left 2.9-3.15s. ----
      { id: 'shp-isl1-t1', type: 'shape', name: 'Strip · Top 1', shapeId: 'sharp-rect', boxW: 615, boxH: 240, fillColor: '#8FA8BC', fillOpacity: 100, strokeColor: '#8FA8BC', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: -38, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-t1-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: -38, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-t1-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: -38, scale: 1, opacity: 1, blur: 0 }, to: { x: -62, y: -38, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-t2', type: 'shape', name: 'Strip · Top 2', shapeId: 'sharp-rect', boxW: 525, boxH: 128, fillColor: '#6B7F45', fillOpacity: 100, strokeColor: '#6B7F45', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: -26.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-t2-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: -26.4, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-t2-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: -26.4, scale: 1, opacity: 1, blur: 0 }, to: { x: -59, y: -26.4, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-t3', type: 'shape', name: 'Strip · Top 3', shapeId: 'sharp-rect', boxW: 415, boxH: 128, fillColor: '#B98A5A', fillOpacity: 100, strokeColor: '#B98A5A', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: -21.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-t3-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: -21.1, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-t3-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: -21.1, scale: 1, opacity: 1, blur: 0 }, to: { x: -61, y: -21.1, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-t4', type: 'shape', name: 'Strip · Top 4', shapeId: 'sharp-rect', boxW: 310, boxH: 128, fillColor: '#E8E4DE', fillOpacity: 100, strokeColor: '#E8E4DE', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: -16, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-t4-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: -8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: -16, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-t4-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: -16, scale: 1, opacity: 1, blur: 0 }, to: { x: -58, y: -16, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-b1', type: 'shape', name: 'Strip · Bottom 1', shapeId: 'sharp-rect', boxW: 310, boxH: 128, fillColor: '#5F7355', fillOpacity: 100, strokeColor: '#5F7355', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: 25.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-b1-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 25.9, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-b1-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: 25.9, scale: 1, opacity: 1, blur: 0 }, to: { x: -58, y: 25.9, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-b2', type: 'shape', name: 'Strip · Bottom 2', shapeId: 'sharp-rect', boxW: 380, boxH: 128, fillColor: '#D9B36A', fillOpacity: 100, strokeColor: '#D9B36A', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: 34.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-b2-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 34.5, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-b2-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: 34.5, scale: 1, opacity: 1, blur: 0 }, to: { x: -61, y: 34.5, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-b3', type: 'shape', name: 'Strip · Bottom 3', shapeId: 'sharp-rect', boxW: 525, boxH: 128, fillColor: '#A8B8C4', fillOpacity: 100, strokeColor: '#A8B8C4', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: 44.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-b3-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 44.8, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-b3-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: 44.8, scale: 1, opacity: 1, blur: 0 }, to: { x: -59, y: 44.8, scale: 1, opacity: 0, blur: 4 } },
      ] },
      { id: 'shp-isl1-b4', type: 'shape', name: 'Strip · Bottom 4', shapeId: 'sharp-rect', boxW: 615, boxH: 128, fillColor: '#3A4A35', fillOpacity: 100, strokeColor: '#3A4A35', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', x: 0, y: 50, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.95, duration: 2.2, speed: 1, animations: [
        { id: 'isl1-b4-in', label: 'Slide In', startTime: 0.95, endTime: 1.3, easing: 'outCubic', from: { x: 0, y: 8, scale: 1, opacity: 0, blur: 8 }, to: { x: 0, y: 50, scale: 1, opacity: 1, blur: 0 } },
        { id: 'isl1-b4-out', label: 'Slide Out', startTime: 2.9, endTime: 3.15, easing: 'inCubic', from: { x: 0, y: 50, scale: 1, opacity: 1, blur: 0 }, to: { x: -62, y: 50, scale: 1, opacity: 0, blur: 4 } },
      ] },
    ],
  },

  // ---- Plan 2, video #2 Scene 2 "Series F Rows" (3.15-4.85s) ----
{
    id: 'full-clone-series-f-rows',
    name: 'Series F Rows',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Slide', 'Multi-anim'],
    popular: true,
    badge: '1.7s · Editable',
    duration: 1.7,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#F9F2F1', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Dark "Series F" rows (outer rows rest soft: opacity 0.55,
      // blur 3 — set by the fade-in clip's end pose). ----
      makeTextOv({
        id: 'txt-isl2-r1', text: 'Series F',
        fontFamily: 'Geist', fontSize: 240, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: -18, y: -46.5, startTime: 0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl2-r1-in', label: 'Fade In', startTime: 0, endTime: 0.25, easing: 'outCubic', from: { x: -18, y: -43.5, scale: 1, opacity: 0, blur: 5 }, to: { x: -18, y: -46.5, scale: 1, opacity: 0.55, blur: 3 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl2-r2', text: 'Series F',
        fontFamily: 'Geist', fontSize: 240, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: -10, y: -20.5, startTime: 0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl2-r2-in', label: 'Fade In', startTime: 0.05, endTime: 0.3, easing: 'outCubic', from: { x: -10, y: -17.5, scale: 1, opacity: 0, blur: 2 }, to: { x: -10, y: -20.5, scale: 1, opacity: 1, blur: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl2-r4', text: 'Series F',
        fontFamily: 'Geist', fontSize: 240, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 11, y: 31.5, startTime: 0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl2-r4-in', label: 'Fade In', startTime: 0.1, endTime: 0.35, easing: 'outCubic', from: { x: 11, y: 34.5, scale: 1, opacity: 0, blur: 2 }, to: { x: 11, y: 31.5, scale: 1, opacity: 1, blur: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl2-r5', text: 'Series F',
        fontFamily: 'Geist', fontSize: 240, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: 18, y: 57.5, startTime: 0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl2-r5-in', label: 'Fade In', startTime: 0.15, endTime: 0.4, easing: 'outCubic', from: { x: 18, y: 60.5, scale: 1, opacity: 0, blur: 5 }, to: { x: 18, y: 57.5, scale: 1, opacity: 0.55, blur: 3 } },
        ],
      }),
      // ---- Pastoral band (0.35-1.7s) + hairlines + white text/logo. ----
      {
        id: 'svg-isl2-band', type: 'svg', name: 'Pastoral Band', svgXml: pastoralSvg(1280, 200),
        boxW: 1780, boxH: 360, color: '#5F7355', accentColor: '#5F7355', overrideColor: false, animStyle: 'none',
        x: 0, y: 5.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.35, duration: 1.35, speed: 1,
        animations: [
          { id: 'isl2-band-in', label: 'Slide In', startTime: 0.35, endTime: 0.6, easing: 'outCubic', from: { x: 0, y: -4.5, scale: 1, opacity: 0 }, to: { x: 0, y: 5.5, scale: 1, opacity: 1 } },
        ],
      },
      { id: 'shp-isl2-line-t', type: 'shape', name: 'Band Hairline Top', shapeId: 'sharp-rect', boxW: 1780, boxH: 2, fillColor: '#D8D2CE', fillOpacity: 100, strokeColor: '#D8D2CE', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: -12, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.35, duration: 1.35, speed: 1, animations: [
        { id: 'isl2-linet-in', label: 'Fade In', startTime: 0.35, endTime: 0.6, easing: 'outCubic', from: { x: 0, y: -12, scale: 1, opacity: 0 }, to: { x: 0, y: -12, scale: 1, opacity: 1 } },
      ] },
      { id: 'shp-isl2-line-b', type: 'shape', name: 'Band Hairline Bottom', shapeId: 'sharp-rect', boxW: 1780, boxH: 2, fillColor: '#D8D2CE', fillOpacity: 100, strokeColor: '#D8D2CE', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 0, y: 23, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0.35, duration: 1.35, speed: 1, animations: [
        { id: 'isl2-lineb-in', label: 'Fade In', startTime: 0.35, endTime: 0.6, easing: 'outCubic', from: { x: 0, y: 23, scale: 1, opacity: 0 }, to: { x: 0, y: 23, scale: 1, opacity: 1 } },
      ] },
      makeTextOv({
        id: 'txt-isl2-white', text: 'Series F',
        fontFamily: 'Geist', fontSize: 240, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 2, y: 5.5, startTime: 0.4, duration: 1.3,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl2-white-in', label: 'Fade In', startTime: 0.4, endTime: 0.65, easing: 'outCubic', from: { x: 2, y: 8.5, scale: 1, opacity: 0 }, to: { x: 2, y: 5.5, scale: 1, opacity: 1 } },
        ],
      }),
      {
        id: 'svg-isl2-logo', type: 'svg', name: 'Logo Mark White', svgXml: islLogoSvg('#FFFFFF', '#5F7355'),
        boxW: 43, boxH: 43, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 26, y: 7.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.4, duration: 1.3, speed: 1,
        animations: [
          { id: 'isl2-logo-in', label: 'Fade In', startTime: 0.4, endTime: 0.65, easing: 'outCubic', from: { x: 26, y: 7.5, scale: 1, opacity: 0 }, to: { x: 26, y: 7.5, scale: 1, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl2-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 30, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 30, y: 7.5, startTime: 0.4, duration: 1.3,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl2-brand-in', label: 'Fade In', startTime: 0.4, endTime: 0.65, easing: 'outCubic', from: { x: 30, y: 7.5, scale: 1, opacity: 0 }, to: { x: 30, y: 7.5, scale: 1, opacity: 1 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #2 Scene 3 "Valuation · $6.4B" (4.85-7.55s) ----
{
    id: 'full-clone-valuation-6-4b',
    name: 'Valuation · $6.4B',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Multi-anim'],
    popular: true,
    badge: '2.7s · Editable',
    duration: 2.7,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#0A1410', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Card + grid + years (0.0-1.1s): shrink away 0.85-1.1s. ----
      { id: 'shp-isl3-card', type: 'shape', name: 'Valuation Card', shapeId: 'sharp-rect', boxW: 928, boxH: 917, fillColor: '#F9F2F1', fillOpacity: 100, strokeColor: '#F9F2F1', strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none', x: -21, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.1, speed: 1, animations: [
        { id: 'isl3-card-in', label: 'Fade In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x: -21, y: 0, scale: 1, opacity: 0 }, to: { x: -21, y: 0, scale: 1, opacity: 1 } },
        { id: 'isl3-card-out', label: 'Shrink Out', startTime: 0.85, endTime: 1.1, easing: 'inCubic', from: { x: -21, y: 0, scale: 1, opacity: 1 }, to: { x: -21, y: 0, scale: 0.15, opacity: 0 } },
      ] },
      {
        id: 'svg-isl3-grid', type: 'svg', name: 'Card Grid', svgXml: gridSvg(175, '#D9D3CE', 928, 917, '12 10'),
        boxW: 928, boxH: 917, color: '#D9D3CE', accentColor: '#D9D3CE', overrideColor: false, animStyle: 'none',
        x: -21, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.1, speed: 1,
        animations: [
          { id: 'isl3-grid-in', label: 'Fade In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x: -21, y: 0, scale: 1, opacity: 0 }, to: { x: -21, y: 0, scale: 1, opacity: 1 } },
          { id: 'isl3-grid-out', label: 'Shrink Out', startTime: 0.85, endTime: 1.1, easing: 'inCubic', from: { x: -21, y: 0, scale: 1, opacity: 1 }, to: { x: -21, y: 0, scale: 0.15, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl3-years', text: '2022        2023        2024        2025        2026',
        fontFamily: 'Geist', fontSize: 11, fontWeight: 400, color: '#9A9490', align: 'center',
        lineHeight: 1.15, x: -21, y: 42, startTime: 0, duration: 1.1,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-years-in', label: 'Fade In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x: -21, y: 42, scale: 1, opacity: 0 }, to: { x: -21, y: 42, scale: 1, opacity: 1 } },
          { id: 'isl3-years-out', label: 'Shrink Out', startTime: 0.85, endTime: 1.1, easing: 'inCubic', from: { x: -21, y: 42, scale: 1, opacity: 1 }, to: { x: -21, y: 6.3, scale: 0.15, opacity: 0 } },
        ],
      }),
      // ---- Dot matrix (0.05-0.65s) crossfading to solid text. ----
      {
        id: 'svg-isl3-dots', type: 'svg', name: 'Dot-Matrix $6.4B', svgXml: islDotMatrixSvg(),
        boxW: 889, boxH: 240, color: '#3A3236', accentColor: '#3A3236', overrideColor: false, animStyle: 'none',
        x: -21, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.05, duration: 1.05, speed: 1,
        animations: [
          { id: 'isl3-dots-in', label: 'Fade In', startTime: 0.05, endTime: 0.25, easing: 'outCubic', from: { x: -21, y: 0, scale: 1, opacity: 0 }, to: { x: -21, y: 0, scale: 1, opacity: 1 } },
          { id: 'isl3-dots-out', label: 'Fade Out', startTime: 0.5, endTime: 0.65, easing: 'outCubic', from: { x: -21, y: 0, scale: 1, opacity: 1 }, to: { x: -21, y: 0, scale: 1, opacity: 0 } },
          { id: 'isl3-dots-shrink', label: 'Shrink Out', startTime: 0.85, endTime: 1.1, easing: 'inCubic', from: { x: -21, y: 0, scale: 1, opacity: 0 }, to: { x: -21, y: 0, scale: 0.15, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl3-big', text: '$6.4B',
        fontFamily: 'Geist', fontSize: 410, fontWeight: 500, color: '#3A3236', align: 'center',
        lineHeight: 1.15, x: -21, y: 0, startTime: 0.45, duration: 0.65,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-big-in', label: 'Fade In', startTime: 0.45, endTime: 0.6, easing: 'outCubic', from: { x: -21, y: 0, scale: 1, opacity: 0 }, to: { x: -21, y: 0, scale: 1, opacity: 1 } },
          { id: 'isl3-big-out', label: 'Shrink Out', startTime: 0.85, endTime: 1.1, easing: 'inCubic', from: { x: -21, y: 0, scale: 1, opacity: 1 }, to: { x: -21, y: 0, scale: 0.15, opacity: 0 } },
        ],
      }),
      // ---- Leader line + "Haven valuation" label (0.0-1.0s). ----
      { id: 'shp-isl3-line', type: 'shape', name: 'Leader Line', shapeId: 'sharp-rect', boxW: 250, boxH: 2, fillColor: '#F5F0E6', fillOpacity: 100, strokeColor: '#F5F0E6', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 14.5, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.0, speed: 1, animations: [
        { id: 'isl3-line-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 14.5, y: 0, scale: 1, opacity: 0 }, to: { x: 14.5, y: 0, scale: 1, opacity: 1 } },
        { id: 'isl3-line-out', label: 'Fade Out', startTime: 0.85, endTime: 1.0, easing: 'outCubic', from: { x: 14.5, y: 0, scale: 1, opacity: 1 }, to: { x: 14.5, y: 0, scale: 1, opacity: 0 } },
      ] },
      {
        id: 'svg-isl3-labellogo', type: 'svg', name: 'Label Logo Mark', svgXml: islLogoSvg('#FFFFFF', '#0A1410'),
        boxW: 40, boxH: 40, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 23, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 1.0, speed: 1,
        animations: [
          { id: 'isl3-labellogo-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 23, y: 0, scale: 1, opacity: 0 }, to: { x: 23, y: 0, scale: 1, opacity: 1 } },
          { id: 'isl3-labellogo-out', label: 'Fade Out', startTime: 0.85, endTime: 1.0, easing: 'outCubic', from: { x: 23, y: 0, scale: 1, opacity: 1 }, to: { x: 23, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl3-label1', text: 'Haven',
        fontFamily: 'Geist', fontSize: 46, fontWeight: 700, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 28, y: 0, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-label1-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 28, y: 0, scale: 1, opacity: 0 }, to: { x: 28, y: 0, scale: 1, opacity: 1 } },
          { id: 'isl3-label1-out', label: 'Fade Out', startTime: 0.85, endTime: 1.0, easing: 'outCubic', from: { x: 28, y: 0, scale: 1, opacity: 1 }, to: { x: 28, y: 0, scale: 1, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl3-label2', text: 'valuation',
        fontFamily: 'Geist', fontSize: 46, fontWeight: 400, color: '#FFFFFF', align: 'left',
        lineHeight: 1.15, x: 36.5, y: 0, startTime: 0, duration: 1.0,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-label2-in', label: 'Fade In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 36.5, y: 0, scale: 1, opacity: 0 }, to: { x: 36.5, y: 0, scale: 1, opacity: 1 } },
          { id: 'isl3-label2-out', label: 'Fade Out', startTime: 0.85, endTime: 1.0, easing: 'outCubic', from: { x: 36.5, y: 0, scale: 1, opacity: 1 }, to: { x: 36.5, y: 0, scale: 1, opacity: 0 } },
        ],
      }),
      // ---- Small end group (1.0-2.7s): logo + "$6.4" + "B" + "valuation". ----
      {
        id: 'svg-isl3-logo', type: 'svg', name: 'Logo Mark Small', svgXml: islLogoSvg('#FFFFFF', '#0A1410'),
        boxW: 28, boxH: 28, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -2.6, y: -7.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.0, duration: 1.7, speed: 1,
        animations: [
          { id: 'isl3-logo-in', label: 'Scale In', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: -2.6, y: -18.6, scale: 2.2, opacity: 0, blur: 6 }, to: { x: -2.6, y: -7.6, scale: 1, opacity: 1, blur: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl3-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 28, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 1.0, y: -7.6, startTime: 1.0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-brand-in', label: 'Scale In', startTime: 1.0, endTime: 1.2, easing: 'outCubic', from: { x: 1.0, y: -18.6, scale: 2.2, opacity: 0, blur: 6 }, to: { x: 1.0, y: -7.6, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl3-small1', text: '$6.4',
        fontFamily: 'Geist', fontSize: 100, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -14.0, y: 0.7, startTime: 1.0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-small1-in', label: 'Scale In', startTime: 1.0, endTime: 1.25, easing: 'outCubic', from: { x: -14.0, y: 0.7, scale: 2.2, opacity: 0, blur: 6 }, to: { x: -14.0, y: 0.7, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl3-small2', text: 'B',
        fontFamily: 'Geist', fontSize: 100, fontWeight: 500, color: '#3ED598', align: 'center',
        lineHeight: 1.15, x: -6.4, y: 0.7, startTime: 1.0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-small2-in', label: 'Scale In', startTime: 1.0, endTime: 1.25, easing: 'outCubic', from: { x: -6.4, y: 0.7, scale: 2.2, opacity: 0, blur: 6 }, to: { x: -6.4, y: 0.7, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl3-small3', text: 'valuation',
        fontFamily: 'Geist', fontSize: 100, fontWeight: 400, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 7.7, y: 0.7, startTime: 1.0, duration: 1.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl3-small3-in', label: 'Scale In', startTime: 1.0, endTime: 1.25, easing: 'outCubic', from: { x: 7.7, y: 0.7, scale: 2.2, opacity: 0, blur: 6 }, to: { x: 7.7, y: 0.7, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #2 Scene 4 "Future of Work · Pastoral" (7.55-9.75s) ----
{
    id: 'full-clone-future-of-work-pastoral',
    name: 'Future of Work · Pastoral',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Slide', 'Zoom', 'Multi-anim'],
    popular: true,
    badge: '2.2s · Editable',
    duration: 2.2,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#C7D2D2', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Sky gradient (fades out) + pastoral landscape (fades in). ----
      {
        id: 'svg-isl4-sky', type: 'svg', name: 'Sky Gradient', svgXml: islSkySvg(1280, 720),
        boxW: 1780, boxH: 1000, color: '#8AA5B8', accentColor: '#8AA5B8', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 0, duration: 1.75, speed: 1,
        animations: [
          { id: 'isl4-sky-out', label: 'Fade Out', startTime: 1.35, endTime: 1.75, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
        ],
      },
      {
        id: 'svg-isl4-land', type: 'svg', name: 'Pastoral Landscape', svgXml: pastoralSvg(1280, 720),
        boxW: 1780, boxH: 1000, color: '#5F7355', accentColor: '#5F7355', overrideColor: false, animStyle: 'none',
        x: 0, y: 0, scale: 1, opacity: 1, behind: true, hidden: false, shadow: false,
        startTime: 1.35, duration: 0.85, speed: 1,
        animations: [
          { id: 'isl4-land-in', label: 'Fade In', startTime: 1.35, endTime: 1.75, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
        ],
      },
      // ---- Typing stage 1: "The futu" (0.0-0.55s). ----
      makeTextOv({
        id: 'txt-isl4-s1a', text: 'The ',
        fontFamily: 'Geist', fontSize: 320, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -13.5, y: 0, startTime: 0, duration: 0.55,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s1a-in', label: 'Slide In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 41.5, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: -13.5, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s1a-out', label: 'Fade Out', startTime: 0.45, endTime: 0.55, easing: 'outCubic', from: { x: -13.5, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: -13.5, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-s1b', text: 'futu',
        fontFamily: 'Instrument Serif', fontSize: 320, fontWeight: 400, italic: true, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 13.5, y: 0, startTime: 0, duration: 0.55,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s1b-in', label: 'Slide In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 68.5, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: 13.5, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s1b-out', label: 'Fade Out', startTime: 0.45, endTime: 0.55, easing: 'outCubic', from: { x: 13.5, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: 13.5, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      // ---- Typing stage 2: "The future" (0.45-1.0s). ----
      makeTextOv({
        id: 'txt-isl4-s2a', text: 'The ',
        fontFamily: 'Geist', fontSize: 320, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -20.5, y: 0, startTime: 0.45, duration: 0.55,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s2a-in', label: 'Slide In', startTime: 0.45, endTime: 0.7, easing: 'outCubic', from: { x: 34.5, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: -20.5, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s2a-out', label: 'Fade Out', startTime: 0.9, endTime: 1.0, easing: 'outCubic', from: { x: -20.5, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: -20.5, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-s2b', text: 'future',
        fontFamily: 'Instrument Serif', fontSize: 320, fontWeight: 400, italic: true, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 13.5, y: 0, startTime: 0.45, duration: 0.55,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s2b-in', label: 'Slide In', startTime: 0.45, endTime: 0.7, easing: 'outCubic', from: { x: 68.5, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: 13.5, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s2b-out', label: 'Fade Out', startTime: 0.9, endTime: 1.0, easing: 'outCubic', from: { x: 13.5, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: 13.5, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      // ---- Typing stage 3: "The future of" (0.9-1.5s). ----
      makeTextOv({
        id: 'txt-isl4-s3a', text: 'The ',
        fontFamily: 'Geist', fontSize: 320, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -42, y: 0, startTime: 0.9, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s3a-in', label: 'Slide In', startTime: 0.9, endTime: 1.15, easing: 'outCubic', from: { x: 13, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: -42, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s3a-out', label: 'Fade Out', startTime: 1.35, endTime: 1.5, easing: 'outCubic', from: { x: -42, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: -42, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-s3b', text: 'future',
        fontFamily: 'Instrument Serif', fontSize: 320, fontWeight: 400, italic: true, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -8, y: 0, startTime: 0.9, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s3b-in', label: 'Slide In', startTime: 0.9, endTime: 1.15, easing: 'outCubic', from: { x: 47, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: -8, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s3b-out', label: 'Fade Out', startTime: 1.35, endTime: 1.5, easing: 'outCubic', from: { x: -8, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: -8, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-s3c', text: ' of',
        fontFamily: 'Geist', fontSize: 320, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 22, y: 0, startTime: 0.9, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-s3c-in', label: 'Slide In', startTime: 0.9, endTime: 1.15, easing: 'outCubic', from: { x: 77, y: 0, scale: 1, opacity: 0, blur: 4 }, to: { x: 22, y: 0, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl4-s3c-out', label: 'Fade Out', startTime: 1.35, endTime: 1.5, easing: 'outCubic', from: { x: 22, y: 0, scale: 1, opacity: 1, blur: 0 }, to: { x: 22, y: 0, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      // ---- Resting headline (1.35-2.2s): logo + "The future of" +
      // "work is on Haven", scaling down from the giant pose. ----
      {
        id: 'svg-isl4-logo', type: 'svg', name: 'Logo Mark', svgXml: islLogoSvg('#FFFFFF', '#5F7355'),
        boxW: 50, boxH: 50, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -3, y: -11, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 1.35, duration: 0.85, speed: 1,
        animations: [
          { id: 'isl4-logo-in', label: 'Scale In', startTime: 1.35, endTime: 1.95, easing: 'outCubic', from: { x: -3, y: -21, scale: 3.2, opacity: 0, blur: 6 }, to: { x: -3, y: -11, scale: 1, opacity: 1, blur: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl4-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 34, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 2, y: -11, startTime: 1.35, duration: 0.85,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-brand-in', label: 'Scale In', startTime: 1.35, endTime: 1.95, easing: 'outCubic', from: { x: 2, y: -21, scale: 3.2, opacity: 0, blur: 6 }, to: { x: 2, y: -11, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-l1a', text: 'The ',
        fontFamily: 'Geist', fontSize: 80, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -9.8, y: -0.5, startTime: 1.35, duration: 0.85,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-l1a-in', label: 'Scale In', startTime: 1.35, endTime: 1.95, easing: 'outCubic', from: { x: -9.8, y: -10.5, scale: 3.2, opacity: 0, blur: 6 }, to: { x: -9.8, y: -0.5, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-l1b', text: 'future',
        fontFamily: 'Instrument Serif', fontSize: 80, fontWeight: 400, italic: true, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 1.1, y: -0.5, startTime: 1.35, duration: 0.85,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-l1b-in', label: 'Scale In', startTime: 1.35, endTime: 1.95, easing: 'outCubic', from: { x: 1.1, y: -10.5, scale: 3.2, opacity: 0, blur: 6 }, to: { x: 1.1, y: -0.5, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-l1c', text: ' of',
        fontFamily: 'Geist', fontSize: 80, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 10.8, y: -0.5, startTime: 1.35, duration: 0.85,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-l1c-in', label: 'Scale In', startTime: 1.35, endTime: 1.95, easing: 'outCubic', from: { x: 10.8, y: -10.5, scale: 3.2, opacity: 0, blur: 6 }, to: { x: 10.8, y: -0.5, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl4-l2', text: 'work is on Haven',
        fontFamily: 'Geist', fontSize: 80, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 0, y: 11.5, startTime: 1.45, duration: 0.75,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl4-l2-in', label: 'Scale In', startTime: 1.45, endTime: 1.95, easing: 'outCubic', from: { x: 0, y: 1.5, scale: 3.2, opacity: 0, blur: 6 }, to: { x: 0, y: 11.5, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
    ],
  },


  // ---- Plan 2, video #2 Scene 5 "Customer Stats · Scrolling List" (9.75-15.75s) ----
{
    id: 'full-clone-customer-stats-scroll',
    name: 'Customer Stats · Scrolling List',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Slide', 'Multi-anim'],
    popular: true,
    badge: '6.0s · Editable',
    duration: 6.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#F9F2F1', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Stat rows (each call returns card + number + label,
      // active card + accents + active number + 2 label parts). ----
      ...islStatRow({ p: 'isl5-r16', num: '16', label: 'Manufacturing\nCompanies', y0: -29, a0: 0, a1: 1.3, startsActive: true, intro: 0, accent: [{ shapeId: 'sharp-rect', boxW: 120, boxH: 70, fillColor: '#D8D8D8', x: -16, dy: 8, cornerRadius: 4 }] }),
      ...islStatRow({ p: 'isl5-r12h', num: '12', label: 'Healthcare &\nPharmacy\nOrganizations', gy: -7, wy: 3, y0: 3.7, a0: 1.3, a1: 2.6, startsActive: false, intro: 0.05, accent: [{ shapeId: 'sharp-rect', boxW: 70, boxH: 16, fillColor: '#FFFFFF', x: -16, dy: 6, cornerRadius: 2 }, { shapeId: 'sharp-rect', boxW: 16, boxH: 70, fillColor: '#FFFFFF', x: -16, dy: 6, cornerRadius: 2 }] }),
      ...islStatRow({ p: 'isl5-r12r', num: '12', label: 'Retailers', y0: 36.4, a0: 2.6, a1: 3.8, startsActive: false, intro: 0.1, accent: [{ shapeId: 'sharp-rect', boxW: 90, boxH: 50, fillColor: '#C9A227', x: -16, dy: 6, cornerRadius: 6 }] }),
      ...islStatRow({ p: 'isl5-r10', num: '10', label: 'Financial\nServices Firms', y0: 69.1, a0: 3.8, a1: 5.3, startsActive: false, intro: 0.15, accent: [{ shapeId: 'sharp-rect', boxW: 90, boxH: 60, fillColor: '#E8E8E8', x: -16, dy: 6, cornerRadius: 4 }] }),
      ...islStatRow({ p: 'isl5-r9', num: '9', label: 'Travel & Hospitality\nCompanies', y0: 101.8, a0: 5.3, a1: 5.7, startsActive: false, intro: 0.2, accent: [{ shapeId: 'circle', boxW: 60, boxH: 60, fillColor: '#8A9BA8', x: -16, dy: 6, cornerRadius: 0 }] }),
      ...islStatRow({ p: 'isl5-r8', num: '8', label: 'Business Process\nOutsourcers', y0: 134.5, a0: 5.7, a1: 6.0, startsActive: false, intro: 0.25, accent: [{ shapeId: 'circle', boxW: 70, boxH: 70, fillColor: '#5A6B52', x: -16, dy: 6, cornerRadius: 0 }] }),
      ...islStatRow({ p: 'isl5-r16b', num: '16', label: 'Manufacturing\nCompanies', y0: 167.2, a0: null, a1: null, startsActive: false, intro: 0.3, accent: [{ shapeId: 'sharp-rect', boxW: 120, boxH: 70, fillColor: '#D8D8D8', x: -16, dy: 8, cornerRadius: 4 }] }),
      // ---- Right panel: pastoral card + headline (slides in right). ----
      {
        id: 'svg-isl5-panel', type: 'svg', name: 'Landscape Panel', svgXml: pastoralSvg(1100, 900),
        boxW: 1100, boxH: 900, color: '#5F7355', accentColor: '#5F7355', overrideColor: false, animStyle: 'none',
        x: 18, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0, duration: 6.0, speed: 1,
        animations: [
          { id: 'isl5-panel-in', label: 'Slide In', startTime: 0, endTime: 0.4, easing: 'outCubic', from: { x: 70, y: 0, scale: 1, opacity: 0 }, to: { x: 18, y: 0, scale: 1, opacity: 1 } },
        ],
      },
      {
        id: 'svg-isl5-logo', type: 'svg', name: 'Panel Logo Mark', svgXml: islLogoSvg('#FFFFFF', '#5F7355'),
        boxW: 50, boxH: 50, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: 15, y: -13, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.2, duration: 5.8, speed: 1,
        animations: [
          { id: 'isl5-logo-in', label: 'Fade In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: 15, y: -13, scale: 1, opacity: 0 }, to: { x: 15, y: -13, scale: 1, opacity: 1 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl5-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 30, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 19.5, y: -13, startTime: 0.2, duration: 5.8,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl5-brand-in', label: 'Fade In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: 19.5, y: -13, scale: 1, opacity: 0 }, to: { x: 19.5, y: -13, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl5-l1a', text: 'The ',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 9.7, y: -4, startTime: 0.2, duration: 5.8,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl5-l1a-in', label: 'Fade In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: 9.7, y: -4, scale: 1, opacity: 0 }, to: { x: 9.7, y: -4, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl5-l1b', text: 'future',
        fontFamily: 'Instrument Serif', fontSize: 60, fontWeight: 400, italic: true, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 18.9, y: -4, startTime: 0.2, duration: 5.8,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl5-l1b-in', label: 'Fade In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: 18.9, y: -4, scale: 1, opacity: 0 }, to: { x: 18.9, y: -4, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl5-l1c', text: ' of',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 27.3, y: -4, startTime: 0.2, duration: 5.8,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl5-l1c-in', label: 'Fade In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: 27.3, y: -4, scale: 1, opacity: 0 }, to: { x: 27.3, y: -4, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl5-l2', text: 'work is on Haven',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 18, y: 6, startTime: 0.2, duration: 5.8,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl5-l2-in', label: 'Fade In', startTime: 0.2, endTime: 0.5, easing: 'outCubic', from: { x: 18, y: 6, scale: 1, opacity: 0 }, to: { x: 18, y: 6, scale: 1, opacity: 1 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #2 Scene 6 (Island) ----
{
    id: 'full-clone-agentic-control-plane',
    name: 'Agentic Control Plane',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom', 'Slide', 'Multi-anim'],
    popular: true,
    badge: '2.8s · Editable',
    duration: 2.8,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#0A1410', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Tagline line 1, split into 3 word overlays (one overlay
      // cannot mix the serif italic "agentic" with the sans rest).
      // Each slides in from the right at scale 2.6 with blur 6. ----
      makeTextOv({
        id: 'txt-isl6-the', text: 'The ',
        fontFamily: 'Geist', fontSize: 90, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -26, y: 0.5, startTime: 0.05, duration: 2.75,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl6-the-in', label: 'Slide In', startTime: 0.05, endTime: 0.45, easing: 'outCubic', from: { x: 19, y: 0.5, scale: 2.6, opacity: 0, blur: 6 }, to: { x: -26, y: 0.5, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl6-the-out', label: 'Fade Out', startTime: 2.6, endTime: 2.8, easing: 'outCubic', from: { x: -26, y: 0.5, scale: 1, opacity: 1, blur: 0 }, to: { x: -26, y: 0.5, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl6-agentic', text: 'agentic',
        fontFamily: 'Instrument Serif', fontSize: 90, fontWeight: 400, italic: true, color: '#50DCAB', align: 'center',
        lineHeight: 1.15, x: -12, y: 0.5, startTime: 0.05, duration: 2.75,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl6-agentic-in', label: 'Slide In', startTime: 0.05, endTime: 0.45, easing: 'outCubic', from: { x: 33, y: 0.5, scale: 2.6, opacity: 0, blur: 6 }, to: { x: -12, y: 0.5, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl6-agentic-out', label: 'Fade Out', startTime: 2.6, endTime: 2.8, easing: 'outCubic', from: { x: -12, y: 0.5, scale: 1, opacity: 1, blur: 0 }, to: { x: -12, y: 0.5, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl6-plane', text: ' control plane',
        fontFamily: 'Geist', fontSize: 90, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 13, y: 0.5, startTime: 0.05, duration: 2.75,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl6-plane-in', label: 'Slide In', startTime: 0.05, endTime: 0.45, easing: 'outCubic', from: { x: 58, y: 0.5, scale: 2.6, opacity: 0, blur: 6 }, to: { x: 13, y: 0.5, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl6-plane-out', label: 'Fade Out', startTime: 2.6, endTime: 2.8, easing: 'outCubic', from: { x: 13, y: 0.5, scale: 1, opacity: 1, blur: 0 }, to: { x: 13, y: 0.5, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-isl6-line2', text: 'for enterprises',
        fontFamily: 'Geist', fontSize: 90, fontWeight: 500, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 0, y: 14, startTime: 0.05, duration: 2.75,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl6-line2-in', label: 'Slide In', startTime: 0.05, endTime: 0.45, easing: 'outCubic', from: { x: 45, y: 14, scale: 2.6, opacity: 0, blur: 6 }, to: { x: 0, y: 14, scale: 1, opacity: 1, blur: 0 } },
          { id: 'isl6-line2-out', label: 'Fade Out', startTime: 2.6, endTime: 2.8, easing: 'outCubic', from: { x: 0, y: 14, scale: 1, opacity: 1, blur: 0 }, to: { x: 0, y: 14, scale: 1, opacity: 0, blur: 0 } },
        ],
      }),
      // ---- Logo above the lockup (fades in once the text settles). ----
      {
        id: 'svg-isl6-logo', type: 'svg', name: 'Logo Mark', svgXml: islLogoSvg('#FFFFFF', '#0A1410'),
        boxW: 50, boxH: 50, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -2.5, y: -8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.3, duration: 2.5, speed: 1,
        animations: [
          { id: 'isl6-logo-in', label: 'Fade In', startTime: 0.3, endTime: 0.6, easing: 'outCubic', from: { x: -2.5, y: -8, scale: 1, opacity: 0 }, to: { x: -2.5, y: -8, scale: 1, opacity: 1 } },
          { id: 'isl6-logo-out', label: 'Fade Out', startTime: 2.6, endTime: 2.8, easing: 'outCubic', from: { x: -2.5, y: -8, scale: 1, opacity: 1 }, to: { x: -2.5, y: -8, scale: 1, opacity: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl6-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 26, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 2, y: -8, startTime: 0.3, duration: 2.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl6-brand-in', label: 'Fade In', startTime: 0.3, endTime: 0.6, easing: 'outCubic', from: { x: 2, y: -8, scale: 1, opacity: 0 }, to: { x: 2, y: -8, scale: 1, opacity: 1 } },
          { id: 'isl6-brand-out', label: 'Fade Out', startTime: 2.6, endTime: 2.8, easing: 'outCubic', from: { x: 2, y: -8, scale: 1, opacity: 1 }, to: { x: 2, y: -8, scale: 1, opacity: 0 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #2 Scene 7 (Island) ----
{
    id: 'full-clone-logo-end-card',
    name: 'Logo End Card',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Zoom'],
    popular: true,
    badge: '2.6s · Editable',
    duration: 2.55,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#0A1410', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      {
        id: 'svg-isl7-logo', type: 'svg', name: 'Logo Mark', svgXml: islLogoSvg('#FFFFFF', '#0A1410'),
        boxW: 125, boxH: 125, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, animStyle: 'none',
        x: -10, y: 3.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false,
        startTime: 0.05, duration: 2.5, speed: 1,
        animations: [
          { id: 'isl7-logo-in', label: 'Scale In', startTime: 0.05, endTime: 0.35, easing: 'outCubic', from: { x: -10, y: 3.7, scale: 1.4, opacity: 0, blur: 4 }, to: { x: -10, y: 3.7, scale: 1, opacity: 1, blur: 0 } },
        ],
      },
      makeTextOv({
        id: 'txt-isl7-brand', text: 'Haven',
        fontFamily: 'Geist', fontSize: 115, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 4.3, y: 5.4, startTime: 0.05, duration: 2.5,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'isl7-brand-in', label: 'Scale In', startTime: 0.05, endTime: 0.35, easing: 'outCubic', from: { x: 4.3, y: 5.4, scale: 1.4, opacity: 0, blur: 4 }, to: { x: 4.3, y: 5.4, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #5 Scene 1 "Logo Scramble-In" (0.0-1.4s) ----
  // Spec: .reanimate/creator-studio/scene1-spec.md. The lockup
  // assembles from scrambled colourful glyphs and settles white ~0.9s.
  // The logo mark is a generic circle (never the reference's brand mark).
  {
    id: 'full-clone-logo-scramble-in',
    name: 'Logo Scramble-In',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Scramble', 'Fade'],
    popular: true,
    badge: '1.4s · Editable',
    duration: 1.4,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Scramble glyphs (0.0-0.6s): coloured letters converging
      // on the lockup and fading out as it resolves. ----
      makeTextOv({
        id: 'txt-cs1-g1', text: 'C',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 800, color: '#F59E0B', align: 'center',
        lineHeight: 1.15, x: -14, y: -8, startTime: 0, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-g1-out', label: 'Converge Out', startTime: 0, endTime: 0.6, easing: 'linear', from: { x: -14, y: -8, scale: 1.3, opacity: 1 }, to: { x: -4, y: -2, scale: 0.9, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-g2', text: 'r',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 800, color: '#34D399', align: 'center',
        lineHeight: 1.15, x: 10, y: 6, startTime: 0, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-g2-out', label: 'Converge Out', startTime: 0, endTime: 0.6, easing: 'linear', from: { x: 10, y: 6, scale: 1.3, opacity: 1 }, to: { x: 3, y: 2, scale: 0.9, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-g3', text: 'e',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 800, color: '#F472B6', align: 'center',
        lineHeight: 1.15, x: -6, y: 8, startTime: 0, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-g3-out', label: 'Converge Out', startTime: 0, endTime: 0.6, easing: 'linear', from: { x: -6, y: 8, scale: 1.3, opacity: 1 }, to: { x: -2, y: 2, scale: 0.9, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-g4', text: 'S',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 800, color: '#60A5FA', align: 'center',
        lineHeight: 1.15, x: 16, y: -7, startTime: 0, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-g4-out', label: 'Converge Out', startTime: 0, endTime: 0.6, easing: 'linear', from: { x: 16, y: -7, scale: 1.3, opacity: 1 }, to: { x: 5, y: -2, scale: 0.9, opacity: 0 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs1-g5', text: 'o',
        fontFamily: 'Geist', fontSize: 60, fontWeight: 800, color: '#A78BFA', align: 'center',
        lineHeight: 1.15, x: 2, y: -10, startTime: 0, duration: 0.6,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-g5-out', label: 'Converge Out', startTime: 0, endTime: 0.6, easing: 'linear', from: { x: 2, y: -10, scale: 1.3, opacity: 1 }, to: { x: 1, y: -3, scale: 0.9, opacity: 0 } },
        ],
      }),
      // ---- Generic mark + lockup (settle 0.0-0.9s, hold to 1.4s) ----
      { id: 'shp-cs1-mark', type: 'shape', name: 'Lockup Mark', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: -28, y: -1.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.4, speed: 1, animations: [
        { id: 'cs1-mark-in', label: 'Settle In', startTime: 0, endTime: 0.9, easing: 'outQuint', from: { x: -28, y: -1.5, scale: 1.4, opacity: 0, blur: 4 }, to: { x: -28, y: -1.5, scale: 1, opacity: 1, blur: 0 } },
      ] },
      makeTextOv({
        id: 'txt-cs1-lockup', text: 'Creator Studio',
        fontFamily: 'Geist', fontSize: 118, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 3, y: -1.5, startTime: 0, duration: 1.4,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs1-lockup-in', label: 'Settle In', startTime: 0, endTime: 0.9, easing: 'outQuint', from: { x: 3, y: -1.5, scale: 1.12, opacity: 0, blur: 8 }, to: { x: 3, y: -1.5, scale: 1, opacity: 1, blur: 0 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #5 Scene 2 "Content Collage Burst" (1.5-3.3s) ----
  // Spec: .reanimate/creator-studio/scene2-spec.md. Thirteen flat-colour
  // tiles burst out from the centre (staggered 0.0-0.15s), fill the frame
  // and hold, then fly off to the edges into Scene 3. Tiles are generic
  // stand-ins, not the reference's real photos/app screenshots.
  {
    id: 'full-clone-content-collage-burst',
    name: 'Content Collage Burst',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Burst', 'Mosaic'],
    popular: true,
    badge: '1.8s · Editable',
    duration: 1.8,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      { id: 'shp-cs2-t1', type: 'shape', name: 'Tile · Red Photo', shapeId: 'sharp-rect', boxW: 415, boxH: 195, fillColor: '#D43D2A', fillOpacity: 100, strokeColor: '#D43D2A', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -30.7, y: -36.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t1-burst', label: 'Burst Out', startTime: 0.12, endTime: 0.37, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -30.7, y: -36.5, scale: 1, opacity: 1 } },
        { id: 'cs2-t1-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -30.7, y: -36.5, scale: 1, opacity: 1 }, to: { x: -38.7, y: -42.5, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t2', type: 'shape', name: 'Tile · Pitch UI', shapeId: 'sharp-rect', boxW: 320, boxH: 165, fillColor: '#111827', fillOpacity: 100, strokeColor: '#111827', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -1.2, y: -38.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t2-burst', label: 'Burst Out', startTime: 0.04, endTime: 0.29, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -1.2, y: -38.6, scale: 1, opacity: 1 } },
        { id: 'cs2-t2-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -1.2, y: -38.6, scale: 1, opacity: 1 }, to: { x: -9.2, y: -44.6, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t3', type: 'shape', name: 'Tile · Charts UI', shapeId: 'sharp-rect', boxW: 340, boxH: 155, fillColor: '#E8E6DF', fillOpacity: 100, strokeColor: '#E8E6DF', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 31.6, y: -39.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t3-burst', label: 'Burst Out', startTime: 0.15, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 31.6, y: -39.3, scale: 1, opacity: 1 } },
        { id: 'cs2-t3-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 31.6, y: -39.3, scale: 1, opacity: 1 }, to: { x: 39.6, y: -45.3, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t4', type: 'shape', name: 'Tile · Portrait', shapeId: 'sharp-rect', boxW: 210, boxH: 175, fillColor: '#7C2D12', fillOpacity: 100, strokeColor: '#7C2D12', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 17.2, y: -32.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t4-burst', label: 'Burst Out', startTime: 0.06, endTime: 0.31, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 17.2, y: -32.4, scale: 1, opacity: 1 } },
        { id: 'cs2-t4-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 17.2, y: -32.4, scale: 1, opacity: 1 }, to: { x: 25.2, y: -38.4, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t5', type: 'shape', name: 'Tile · Tablet', shapeId: 'sharp-rect', boxW: 145, boxH: 215, fillColor: '#F9A8D4', fillOpacity: 100, strokeColor: '#F9A8D4', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -44.4, y: -5.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t5-burst', label: 'Burst Out', startTime: 0.12, endTime: 0.37, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -44.4, y: -5.3, scale: 1, opacity: 1 } },
        { id: 'cs2-t5-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -44.4, y: -5.3, scale: 1, opacity: 1 }, to: { x: -52.4, y: -11.3, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t6', type: 'shape', name: 'Tile · Filmstrip', shapeId: 'sharp-rect', boxW: 190, boxH: 150, fillColor: '#F59E0B', fillOpacity: 100, strokeColor: '#F59E0B', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -27.3, y: -0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t6-burst', label: 'Burst Out', startTime: 0.02, endTime: 0.27, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -27.3, y: -0.7, scale: 1, opacity: 1 } },
        { id: 'cs2-t6-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -27.3, y: -0.7, scale: 1, opacity: 1 }, to: { x: -35.3, y: -6.7, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t7', type: 'shape', name: 'Tile · Giraffe', shapeId: 'sharp-rect', boxW: 295, boxH: 245, fillColor: '#16A34A', fillOpacity: 100, strokeColor: '#16A34A', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -5.7, y: -11.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t7-burst', label: 'Burst Out', startTime: 0.0, endTime: 0.25, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -5.7, y: -11.5, scale: 1, opacity: 1 } },
        { id: 'cs2-t7-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -5.7, y: -11.5, scale: 1, opacity: 1 }, to: { x: -13.7, y: -17.5, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t8', type: 'shape', name: 'Tile · Man Sitting', shapeId: 'sharp-rect', boxW: 360, boxH: 270, fillColor: '#64748B', fillOpacity: 100, strokeColor: '#64748B', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 24.6, y: -4.9, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t8-burst', label: 'Burst Out', startTime: 0.14, endTime: 0.39, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 24.6, y: -4.9, scale: 1, opacity: 1 } },
        { id: 'cs2-t8-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 24.6, y: -4.9, scale: 1, opacity: 1 }, to: { x: 32.6, y: -10.9, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t9', type: 'shape', name: 'Tile · Edge Strip', shapeId: 'sharp-rect', boxW: 65, boxH: 230, fillColor: '#D6CDB8', fillOpacity: 100, strokeColor: '#D6CDB8', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 47.4, y: -7.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t9-burst', label: 'Burst Out', startTime: 0.15, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 47.4, y: -7.6, scale: 1, opacity: 1 } },
        { id: 'cs2-t9-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 47.4, y: -7.6, scale: 1, opacity: 1 }, to: { x: 55.4, y: -13.6, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t10', type: 'shape', name: 'Tile · EQ UI', shapeId: 'sharp-rect', boxW: 440, boxH: 255, fillColor: '#1F2937', fillOpacity: 100, strokeColor: '#1F2937', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -32.8, y: 32.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t10-burst', label: 'Burst Out', startTime: 0.15, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -32.8, y: 32.2, scale: 1, opacity: 1 } },
        { id: 'cs2-t10-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -32.8, y: 32.2, scale: 1, opacity: 1 }, to: { x: -40.8, y: 38.2, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t11', type: 'shape', name: 'Tile · Pink Stage', shapeId: 'sharp-rect', boxW: 295, boxH: 170, fillColor: '#DB2777', fillOpacity: 100, strokeColor: '#DB2777', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -15.1, y: 34.0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t11-burst', label: 'Burst Out', startTime: 0.1, endTime: 0.35, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -15.1, y: 34.0, scale: 1, opacity: 1 } },
        { id: 'cs2-t11-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -15.1, y: 34.0, scale: 1, opacity: 1 }, to: { x: -23.1, y: 40.0, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t12', type: 'shape', name: 'Tile · DAW UI', shapeId: 'sharp-rect', boxW: 310, boxH: 205, fillColor: '#111827', fillOpacity: 100, strokeColor: '#111827', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 8.6, y: 24.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t12-burst', label: 'Burst Out', startTime: 0.08, endTime: 0.33, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 8.6, y: 24.6, scale: 1, opacity: 1 } },
        { id: 'cs2-t12-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 8.6, y: 24.6, scale: 1, opacity: 1 }, to: { x: 16.6, y: 30.6, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-t13', type: 'shape', name: 'Tile · Photo Grid', shapeId: 'sharp-rect', boxW: 315, boxH: 220, fillColor: '#3B82F6', fillOpacity: 100, strokeColor: '#3B82F6', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 37.7, y: 34.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-t13-burst', label: 'Burst Out', startTime: 0.15, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 37.7, y: 34.7, scale: 1, opacity: 1 } },
        { id: 'cs2-t13-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 37.7, y: 34.7, scale: 1, opacity: 1 }, to: { x: 45.7, y: 40.7, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-m2', type: 'shape', name: 'Motif · Pitch Bars', shapeId: 'sharp-rect', boxW: 120, boxH: 24, fillColor: '#3B82F6', fillOpacity: 100, strokeColor: '#3B82F6', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -1.2, y: -38.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-m2-burst', label: 'Burst Out', startTime: 0.04, endTime: 0.29, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -1.2, y: -38.6, scale: 1, opacity: 1 } },
        { id: 'cs2-m2-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -1.2, y: -38.6, scale: 1, opacity: 1 }, to: { x: -9.2, y: -44.6, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-m3', type: 'shape', name: 'Motif · Chart Bar', shapeId: 'sharp-rect', boxW: 110, boxH: 28, fillColor: '#22C55E', fillOpacity: 100, strokeColor: '#22C55E', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: 31.6, y: -39.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-m3-burst', label: 'Burst Out', startTime: 0.15, endTime: 0.4, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 31.6, y: -39.3, scale: 1, opacity: 1 } },
        { id: 'cs2-m3-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 31.6, y: -39.3, scale: 1, opacity: 1 }, to: { x: 39.6, y: -45.3, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-m6', type: 'shape', name: 'Motif · Film Frame', shapeId: 'pill', boxW: 90, boxH: 20, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 10, rotation: 0, animStyle: 'none', x: -27.3, y: -0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-m6-burst', label: 'Burst Out', startTime: 0.02, endTime: 0.27, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: -27.3, y: -0.7, scale: 1, opacity: 1 } },
        { id: 'cs2-m6-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: -27.3, y: -0.7, scale: 1, opacity: 1 }, to: { x: -35.3, y: -6.7, scale: 1.15, opacity: 0 } },
      ] },

      { id: 'shp-cs2-m12', type: 'shape', name: 'Motif · DAW Knob', shapeId: 'circle', boxW: 40, boxH: 40, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', x: 8.6, y: 24.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [
        { id: 'cs2-m12-burst', label: 'Burst Out', startTime: 0.08, endTime: 0.33, easing: 'outCubic', from: { x: 0, y: 0, scale: 0.15, opacity: 0 }, to: { x: 8.6, y: 24.6, scale: 1, opacity: 1 } },
        { id: 'cs2-m12-exit', label: 'Fly Off', startTime: 1.65, endTime: 1.8, easing: 'linear', from: { x: 8.6, y: 24.6, scale: 1, opacity: 1 }, to: { x: 16.6, y: 30.6, scale: 1.15, opacity: 0 } },
      ] },

    ],
  },
  // ---- Plan 2, video #5 Scene 3 "One · Endless Creativity" (3.3-5.6s) ----
  // Spec: .reanimate/creator-studio/scene3-spec.md. "One" slides in from
  // the left, "subscription." joins it, the line cuts to "Endless", then
  // "creativity." joins it. Each word slides left to its in-line position
  // as the second word arrives (the reference's kinetic reflow).
  {
    id: 'full-clone-one-endless-creativity',
    name: 'One · Endless Creativity',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Slide', 'Swap'],
    popular: true,
    badge: '2.3s · Editable',
    duration: 2.3,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      makeTextOv({
        id: 'txt-cs3-one', text: 'One',
        fontFamily: 'Geist', fontSize: 108, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: -1, y: 0, startTime: 0, duration: 1.1,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-one-in', label: 'Slide In', startTime: 0, endTime: 0.35, easing: 'outCubic', from: { x: -22, y: 0, scale: 1, opacity: 0 }, to: { x: -1, y: 0, scale: 1, opacity: 1 } },
          { id: 'cs3-one-left', label: 'Slide Left', startTime: 0.6, endTime: 0.7, easing: 'linear', from: { x: -1, y: 0, scale: 1, opacity: 1 }, to: { x: -18.7, y: 0, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-sub', text: 'subscription.',
        fontFamily: 'Geist', fontSize: 108, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 9.3, y: 0, startTime: 0.7, duration: 0.4,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-sub-in', label: 'Slide In', startTime: 0.7, endTime: 0.85, easing: 'outCubic', from: { x: 14, y: 0, scale: 1, opacity: 0 }, to: { x: 9.3, y: 0, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-endless', text: 'Endless',
        fontFamily: 'Geist', fontSize: 108, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 0, y: 0, startTime: 1.1, duration: 1.2,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-endless-in', label: 'Slide In', startTime: 1.1, endTime: 1.25, easing: 'outCubic', from: { x: -22, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
          { id: 'cs3-endless-left', label: 'Slide Left', startTime: 1.5, endTime: 1.6, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: -12.2, y: 0, scale: 1, opacity: 1 } },
        ],
      }),
      makeTextOv({
        id: 'txt-cs3-creat', text: 'creativity.',
        fontFamily: 'Geist', fontSize: 108, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x: 13.8, y: 0, startTime: 1.6, duration: 0.7,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: 'cs3-creat-in', label: 'Slide In', startTime: 1.6, endTime: 1.75, easing: 'outCubic', from: { x: 18, y: 0, scale: 1, opacity: 0 }, to: { x: 13.8, y: 0, scale: 1, opacity: 1 } },
        ],
      }),
    ],
  },

  // ---- Plan 2, video #5 Scene 4 "Dock Strip · Make a Beat" (5.7-7.7s) ----
  // Spec: .reanimate/creator-studio/scene4-spec.md. A 10-icon dock strip
  // pops in centre-out, holds, collapses to the disc (audio) icon, whose
  // ring zooms to fill the frame as "Make a beat." fades in, then the
  // letters scatter and dissolve. Letters are individual text overlays so
  // each one scatters on its own track (rotation is not keyable, so the
  // reference's flipped 'b' is not modelled).
  {
    id: 'full-clone-dock-strip-make-a-beat',
    name: 'Dock Strip · Make a Beat',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Pop', 'Zoom', 'Scatter'],
    popular: true,
    badge: '2.0s · Editable',
    duration: 2.0,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Dock pill: grows from centre, collapses, fades ----
      { id: 'shp-cs4-pill', type: 'shape', name: 'Dock Pill', shapeId: 'sharp-rect', boxW: 1522, boxH: 168, fillColor: '#1E1E20', fillOpacity: 100, strokeColor: '#1E1E20', strokeWidth: 0, cornerRadius: 62, rotation: 0, animStyle: 'none', animation: 'none', x: -2, y: 1.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.4, speed: 1, animations: [
        { id: 'cs4-pill-grow', label: 'Grow In', startTime: 0, endTime: 0.25, easing: 'inOutQuint', from: { x: -2, y: 1.5, scale: 0.4, opacity: 1 }, to: { x: -2, y: 1.5, scale: 1, opacity: 1 } },
        { id: 'cs4-pill-collapse', label: 'Collapse', startTime: 1.15, endTime: 1.3, easing: 'inCubic', from: { x: -2, y: 1.5, scale: 1, opacity: 1 }, to: { x: -2, y: 1.5, scale: 0.3, opacity: 1 } },
        { id: 'cs4-pill-fade', label: 'Fade Out', startTime: 1.3, endTime: 1.4, easing: 'outCubic', from: { x: -2, y: 1.5, scale: 0.3, opacity: 1 }, to: { x: -2, y: 1.5, scale: 0.3, opacity: 0 } },
      ] },
      // ---- Dock icons (all but the disc) ----
      ...cs4DockIcon(0, 'bars', 'Bars'),
      ...cs4DockIcon(1, 'lamp', 'Lamp'),
      ...cs4DockIcon(2, 'squiggle', 'Squiggle'),
      ...cs4DockIcon(3, 'clapper', 'Clapper'),
      ...cs4DockIcon(5, 'diamond', 'Diamond'),
      ...cs4DockIcon(6, 'pencil', 'Pencil'),
      ...cs4DockIcon(7, 'plus', 'Plus'),
      ...cs4DockIcon(8, 'bowtie', 'Bowtie'),
      ...cs4DockIcon(9, 'wave', 'Wave'),
      // ---- Disc icon (index 4): tile grows, core + dot fade, ring zooms ----
      { id: 'shp-cs4-disc-tile', type: 'shape', name: 'Dock Tile · Disc', shapeId: 'sharp-rect', boxW: 128, boxH: 128, fillColor: '#2C2C30', fillOpacity: 100, strokeColor: '#2C2C30', strokeWidth: 0, cornerRadius: 28, rotation: 0, animStyle: 'none', animation: 'none', x: -2.8, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.5, speed: 1, animations: [
        { id: 'cs4-disc-grow', label: 'Grow · Single Icon', startTime: 1.05, endTime: 1.25, easing: 'outCubic', from: { x: -2.8, y: 0.7, scale: 1, opacity: 1 }, to: { x: -2, y: 0.7, scale: 2.2, opacity: 1 } },
        { id: 'cs4-disc-zoom', label: 'Zoom · Fill Frame', startTime: 1.3, endTime: 1.45, easing: 'outQuint', from: { x: -2, y: 0.7, scale: 2.2, opacity: 1 }, to: { x: 0, y: 0.7, scale: 13.6, opacity: 1 } },
        { id: 'cs4-disc-fade', label: 'Fade Out', startTime: 1.45, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0.7, scale: 13.6, opacity: 1 }, to: { x: 0, y: 0.7, scale: 13.6, opacity: 0 } },
      ] },
      { id: 'shp-cs4-disc-core', type: 'shape', name: 'Disc · Core', shapeId: 'circle', boxW: 106, boxH: 106, fillColor: '#4A5A7A', fillOpacity: 100, strokeColor: '#4A5A7A', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: -2.8, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.5, speed: 1, animations: [
        { id: 'cs4-core-grow', label: 'Grow · Single Icon', startTime: 1.05, endTime: 1.25, easing: 'outCubic', from: { x: -2.8, y: 0.7, scale: 1, opacity: 1 }, to: { x: -2, y: 0.7, scale: 2.2, opacity: 1 } },
        { id: 'cs4-core-zoom', label: 'Zoom · Fill Frame', startTime: 1.3, endTime: 1.45, easing: 'outQuint', from: { x: -2, y: 0.7, scale: 2.2, opacity: 1 }, to: { x: 0, y: 0.7, scale: 13.6, opacity: 1 } },
        { id: 'cs4-core-fade', label: 'Fade Out', startTime: 1.45, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0.7, scale: 13.6, opacity: 1 }, to: { x: 0, y: 0.7, scale: 13.6, opacity: 0 } },
      ] },
      { id: 'shp-cs4-disc-dot', type: 'shape', name: 'Disc · Centre Dot', shapeId: 'circle', boxW: 10, boxH: 10, fillColor: '#0B1220', fillOpacity: 100, strokeColor: '#0B1220', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: -2.8, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.5, speed: 1, animations: [
        { id: 'cs4-dot-grow', label: 'Grow · Single Icon', startTime: 1.05, endTime: 1.25, easing: 'outCubic', from: { x: -2.8, y: 0.7, scale: 1, opacity: 1 }, to: { x: -2, y: 0.7, scale: 2.2, opacity: 1 } },
        { id: 'cs4-dot-zoom', label: 'Zoom · Fill Frame', startTime: 1.3, endTime: 1.45, easing: 'outQuint', from: { x: -2, y: 0.7, scale: 2.2, opacity: 1 }, to: { x: 0, y: 0.7, scale: 13.6, opacity: 1 } },
        { id: 'cs4-dot-fade', label: 'Fade Out', startTime: 1.45, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0.7, scale: 13.6, opacity: 1 }, to: { x: 0, y: 0.7, scale: 13.6, opacity: 0 } },
      ] },
      { id: 'svg-cs4-ring', type: 'svg', name: 'Ring · Blue Zoom', svgXml: CS4_RING_SVG, boxW: 136, boxH: 136, color: '#AEC4F5', accentColor: '#7FA8F0', overrideColor: false, strokeWidth: 6, animStyle: 'none', animation: 'none', rotation: 0, x: -2.8, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.0, speed: 1, animations: [
        { id: 'cs4-ring-grow', label: 'Grow · Single Icon', startTime: 1.05, endTime: 1.25, easing: 'outCubic', from: { x: -2.8, y: 0.7, scale: 1, opacity: 1 }, to: { x: -2, y: 0.7, scale: 2.2, opacity: 1 } },
        { id: 'cs4-ring-zoom', label: 'Zoom · Fill Frame', startTime: 1.3, endTime: 1.45, easing: 'outQuint', from: { x: -2, y: 0.7, scale: 2.2, opacity: 1 }, to: { x: 0, y: 0.7, scale: 14, opacity: 1 } },
        { id: 'cs4-ring-fade', label: 'Fade Out', startTime: 1.45, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0.7, scale: 14, opacity: 1 }, to: { x: 0, y: 0.7, scale: 14, opacity: 0 } },
      ] },
      // ---- Black centre hole: the disc's core reads as a slate annulus at
      // full zoom (ref 0071) because a black circle covers its centre —
      // it grows out of the dot as the disc zooms, then fades with it.
      { id: 'shp-cs4-hole', type: 'shape', name: 'Disc · Centre Hole', shapeId: 'circle', boxW: 958, boxH: 958, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: -2, y: 0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.3, duration: 0.2, speed: 1, animations: [
        { id: 'cs4-hole-zoom', label: 'Zoom · Fill Frame', startTime: 1.3, endTime: 1.45, easing: 'outQuint', from: { x: -2, y: 0.7, scale: 0.01, opacity: 1 }, to: { x: 0, y: 0.7, scale: 1, opacity: 1 } },
        { id: 'cs4-hole-fade', label: 'Fade Out', startTime: 1.45, endTime: 1.5, easing: 'outCubic', from: { x: 0, y: 0.7, scale: 1, opacity: 1 }, to: { x: 0, y: 0.7, scale: 1, opacity: 0 } },
      ] },
      // ---- "Make a beat." letters: fade in together, scatter apart ----
      ...[
        ['M', -24.2, -8, -6], ['a', -17.0, -6, 5], ['k', -11.9, -3, -8],
        ['e', -7.4, -9, 2], ['a', -0.8, 2, -7], ['b', 6.7, 8, 4],
        ['e', 11.6, 10, -3], ['a', 16.1, 6, 6], ['t', 19.7, 9, -5],
        ['.', 22.2, 12, 3],
      ].map(([ch, x, dx, dy], i) => makeTextOv({
        id: `txt-cs4-l${i}`, text: ch,
        fontFamily: 'Geist', fontSize: 164, fontWeight: 600, color: '#FFFFFF', align: 'center',
        lineHeight: 1.15, x, y: 1.2, opacity: 0, startTime: 1.35, duration: 0.65,
        animation: 'none', kineticPreset: 'none', autoContrast: false,
        animations: [
          { id: `cs4-l${i}-in`, label: 'Fade In', startTime: 1.35, endTime: 1.45, easing: 'outCubic', from: { x, y: 1.2, scale: 0.96, opacity: 0 }, to: { x, y: 1.2, scale: 1, opacity: 1 } },
          { id: `cs4-l${i}-scatter`, label: 'Scatter', startTime: 1.5 + i * 0.01, endTime: Math.min(1.5 + i * 0.01 + 0.5, 2.0), easing: 'linear', from: { x, y: 1.2, scale: 1, opacity: 1 }, to: { x: x + dx, y: 1.2 + dy, scale: 1, opacity: 0 } },
        ],
      })),
    ],
  },
  {
    id: 'full-clone-sequencer-stack',
    name: 'Sequencer Stack',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Slide', 'Stack', 'Scale'],
    popular: true,
    badge: '1.9s · Editable',
    duration: 1.9,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- Intro strip: dark piano-roll strip, gone by 0.1 ----
      { id: 'shp-cs5-strip', type: 'shape', name: 'Intro Strip', shapeId: 'sharp-rect', boxW: 118, boxH: 306, fillColor: '#1E241E', fillOpacity: 100, strokeColor: '#9BE29B', strokeWidth: 3, cornerRadius: 14, rotation: 0, animStyle: 'none', animation: 'none', x: -38.5, y: -6.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.1, speed: 1, animations: [
        { id: 'cs5-strip-fade', label: 'Fade Out', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: -38.5, y: -6.3, scale: 1, opacity: 1 }, to: { x: -38.5, y: -6.3, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs5-strip', type: 'svg', name: 'Intro Strip · Grid', svgXml: CS5_STRIP_SVG, boxW: 118, boxH: 306, color: '#4A554A', accentColor: '#4A554A', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -38.5, y: -6.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.1, speed: 1, animations: [
        { id: 'cs5-strip-grid-fade', label: 'Fade Out', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: -38.5, y: -6.3, scale: 1, opacity: 1 }, to: { x: -38.5, y: -6.3, scale: 1, opacity: 0 } },
      ] },
      // ---- Green drum track: brightens in, then makes room 3x ----
      ...cs5TrackOverlays({
        key: 'drums', name: 'Drums', label: 'DRUMS_137BPM', bodyColor: '#63C234',
        w: 860, h: 192, x: 0, y: -3.1,
        contents: [{ id: 'grid', name: 'Grid + Notes', svg: CS5_GREEN_SVG, color: '#79CE4E' }],
        startTime: 0.1, duration: 1.8, fade: [0.1, 0.3], entrance: null,
        moves: [{ t0: 0.5, t1: 1.0, y: -14.2, s: 0.85 }, { t0: 1.0, t1: 1.2, y: -23.1, s: 0.73 }, { t0: 1.2, t1: 1.5, y: -28.8, s: 0.61 }],
        labelXY: [[-29.9, -14.7], [-26.3, -22.5], [-20.8, -31.1], [-16.9, -35.3]],
      }),
      // ---- Purple bass track: slides in below, then makes room 2x ----
      ...cs5TrackOverlays({
        key: 'bass', name: 'Bass', label: 'BASS_137BPM', bodyColor: '#8A2CCA',
        w: 784, h: 171, x: -0.2, y: 10.3,
        contents: [{ id: 'notes', name: 'Notes', svg: CS5_PURPLE_SVG, color: '#FFFFFF' }],
        startTime: 0.5, duration: 1.4, fade: null, entrance: { t0: 0.5, t1: 0.7, y: 35 },
        moves: [{ t0: 1.0, t1: 1.2, y: -2.1, s: 0.8 }, { t0: 1.2, t1: 1.5, y: -11.1, s: 0.68 }],
        labelXY: [[-27.0, -1.7], [-20.8, -10.3], [-16.9, -17.5]],
      }),
      // ---- Magenta harmony track (waveform): slides in, makes room 1x ----
      ...cs5TrackOverlays({
        key: 'harmony', name: 'Harmony', label: 'HARMONY_137BPM', bodyColor: '#6B2F63',
        w: 638, h: 154, x: -0.2, y: 17.5,
        contents: [{ id: 'wave', name: 'Waveform', svg: CS5_MAGENTA_SVG, color: '#9A7A92' }],
        startTime: 1.0, duration: 0.9, fade: null, entrance: { t0: 1.0, t1: 1.2, y: 42 },
        moves: [{ t0: 1.2, t1: 1.5, y: 7.1, s: 0.82 }],
        labelXY: [[-21.3, 9.2], [-16.9, 0.0]],
      }),
      // ---- Orange vox track (waveform): slides in last ----
      ...cs5TrackOverlays({
        key: 'vox', name: 'Vox', label: 'VOX_137BPM', bodyColor: '#B56C39',
        w: 544, h: 110, x: -0.2, y: 24.4,
        contents: [{ id: 'wave', name: 'Waveform', svg: CS5_ORANGE_SVG, color: '#F0C9A0' }],
        startTime: 1.4, duration: 0.5, fade: null, entrance: { t0: 1.4, t1: 1.5, y: 49 },
        moves: [],
        hold: [1.5, 1.8],
        labelXY: [[-16.9, 17.2]],
      }),
      // ---- Floating notes: three waves falling into the arriving tracks ----
      cs5FloatNote('w1a', -15.3, -27.8, -18, 0, 0.3, 0.25),
      cs5FloatNote('w1b', -4.6, -28.5, -18, 0, 0.3, 0.25),
      cs5FloatNote('w1c', 3.7, -27.8, -18, 0, 0.3, 0.25),
      cs5FloatNote('w1d', 14.1, -26.4, -18, 0, 0.3, 0.25),
      cs5FloatNote('w2a', -9.0, -29.2, -1.4, 0.6, 1.0, 0.95),
      cs5FloatNote('w2b', -0.9, -29.2, -1.4, 0.6, 1.0, 0.95),
      cs5FloatNote('w3a', -6.7, -30.6, 7.5, 1.1, 1.3, 1.25),
    ],
  },
  {
    id: 'full-clone-edit-a-video-filmstrip',
    name: 'Edit a Video · Filmstrip',
    category: 'Full',
    deviceType: 'Universal',
    brand: 'Generic',
    movements: ['Type', 'Filmstrip', 'Device'],
    popular: true,
    badge: '2.1s · Editable',
    duration: 2.1,
    aspectRatio: 'youtube-16-9',
    background: { type: 'color', color: '#000000', fade: false, surfaceId: 'obsidian-flat' },
    environment: { mode: 'preset', presetId: 'studio', intensity: 0.6, rotation: 0 },
    camera: { posX: 0, posY: 0, posZ: 10.2, rotX: 0, rotY: 0, rotZ: 0, offsetX: 0, offsetY: 0, offsetZ: 0, dof: false },
    cameraAnimations: [],
    hideDevices: true,
    devices: [],
    overlays: [
      // ---- The line: "Edit a" (glow copy + main copy) + "video." ----
      ...cs6EditA(),
      cs6Video(),
      cs6Cursor(),
      // ---- Filmstrip: glow border, panel, two photo clips, waveform ----
      { id: 'shp-cs6-strip-glow', type: 'shape', name: 'Filmstrip · Glow Border', shapeId: 'sharp-rect', boxW: 736, boxH: 257, fillColor: '#A855F7', fillOpacity: 100, strokeColor: '#A855F7', strokeWidth: 0, cornerRadius: 16, rotation: 0, animStyle: 'none', animation: 'none', x: 2.1, y: -0.7, scale: 1, opacity: 0.6, blur: 8, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 0.8, speed: 1, animations: cs6StripClips('cs6-glow', 2.1, -0.7, 0.6) },
      { id: 'shp-cs6-strip-panel', type: 'shape', name: 'Filmstrip · Panel', shapeId: 'sharp-rect', boxW: 701, boxH: 222, fillColor: '#1E2A4A', fillOpacity: 100, strokeColor: '#1E2A4A', strokeWidth: 0, cornerRadius: 11, rotation: 0, animStyle: 'none', animation: 'none', x: 2.1, y: -0.7, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 0.8, speed: 1, animations: cs6StripClips('cs6-panel', 2.1, -0.7) },
      { id: 'svg-cs6-photo-bridge', type: 'svg', name: 'Filmstrip · Clip 1 · Bridge Drummer', svgXml: CS6_BRIDGE_SVG, boxW: 701, boxH: 125, color: '#B8B0A4', accentColor: '#B8B0A4', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 2.1, y: -1.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 0.8, speed: 1, animations: [
        { id: 'cs6-photo-bridge-grow', label: 'Grow From Centre', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: 2.1, y: -1.4, scale: 0.05, opacity: 0 }, to: { x: 2.1, y: -1.4, scale: 1, opacity: 1 } },
        { id: 'cs6-photo-bridge-out', label: 'Clip Changes', startTime: 1.4, endTime: 1.6, easing: 'linear', from: { x: 2.1, y: -1.4, scale: 1, opacity: 1 }, to: { x: 2.1, y: -1.4, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs6-photo-outdoor', type: 'svg', name: 'Filmstrip · Clip 2 · Outdoor', svgXml: CS6_OUTDOOR_SVG, boxW: 701, boxH: 125, color: '#C9B89A', accentColor: '#C9B89A', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 2.1, y: -1.4, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 0.8, speed: 1, animations: [
        { id: 'cs6-photo-outdoor-grow', label: 'Grow From Centre', startTime: 1.1, endTime: 1.3, easing: 'outCubic', from: { x: 2.1, y: -1.4, scale: 0.05, opacity: 0 }, to: { x: 2.1, y: -1.4, scale: 1, opacity: 0 } },
        { id: 'cs6-photo-outdoor-in', label: 'Clip Changes', startTime: 1.4, endTime: 1.6, easing: 'linear', from: { x: 2.1, y: -1.4, scale: 1, opacity: 0 }, to: { x: 2.1, y: -1.4, scale: 1, opacity: 1 } },
        { id: 'cs6-photo-outdoor-fade', label: 'Fade For Laptop', startTime: 1.8, endTime: 1.9, easing: 'outCubic', from: { x: 2.1, y: -1.4, scale: 1, opacity: 1 }, to: { x: 2.1, y: -1.4, scale: 0.85, opacity: 0 } },
      ] },
      { id: 'svg-cs6-strip-wave', type: 'svg', name: 'Filmstrip · Waveform', svgXml: CS6_WAVE_SVG, boxW: 701, boxH: 49, color: '#3B4A6B', accentColor: '#3B4A6B', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 2.1, y: 7.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.1, duration: 0.8, speed: 1, animations: cs6StripClips('cs6-wave', 2.1, 7.2) },
      // ---- Laptop: lid, screen, base, front lip ----
      { id: 'shp-cs6-laptop-lid', type: 'shape', name: 'Laptop · Lid', shapeId: 'sharp-rect', boxW: 743, boxH: 472, fillColor: '#111112', fillOpacity: 100, strokeColor: '#111112', strokeWidth: 0, cornerRadius: 14, rotation: 0, animStyle: 'none', animation: 'none', x: -1.8, y: -3.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.8, duration: 0.3, speed: 1, animations: cs6LaptopClips('cs6-lid', -1.8, -3.5) },
      { id: 'svg-cs6-laptop-screen', type: 'svg', name: 'Laptop · Screen · Drummer', svgXml: CS6_SCREEN_SVG, boxW: 725, boxH: 417, color: '#C9B89A', accentColor: '#C9B89A', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -1.8, y: -3.5, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.1, speed: 1, animations: cs6LaptopClips('cs6-screen', -1.8, -3.5) },
      { id: 'shp-cs6-laptop-base', type: 'shape', name: 'Laptop · Base', shapeId: 'sharp-rect', boxW: 1017, boxH: 58, fillColor: '#1A1A1C', fillOpacity: 100, strokeColor: '#1A1A1C', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', animation: 'none', x: 0.1, y: 23.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.8, duration: 0.3, speed: 1, animations: cs6LaptopClips('cs6-base', 0.1, 23.1) },
      { id: 'shp-cs6-laptop-lip', type: 'shape', name: 'Laptop · Front Lip', shapeId: 'sharp-rect', boxW: 1017, boxH: 17, fillColor: '#2A2A2E', fillOpacity: 100, strokeColor: '#2A2A2E', strokeWidth: 0, cornerRadius: 6, rotation: 0, animStyle: 'none', animation: 'none', x: 0.1, y: 25.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.8, duration: 0.3, speed: 1, animations: cs6LaptopClips('cs6-lip', 0.1, 25.1) },
    ],
  },
  // ---- Plan 2, video #5 Scene 7: "Take Your Design Anywhere" (11.8-16.0s, 4.2s) ----
  // The laptop from Scene 6 stays; its screen becomes a design app and
  // "Take your design anywhere." is typed inside it with a weight pulse,
  // the screen colour-shifts, the laptop morphs into a tablet, the text
  // reflows into a 4-line cascade, a stylus drops on top, and a hand
  // grabs + lifts the tablet. 4.3s (0.1s hold past the 4.2s scene).
  // Spec: .reanimate/creator-studio/scene7-spec.md.
  {
    id: 'full-clone-take-your-design-anywhere',
    name: 'Take Your Design Anywhere',
    category: 'Full',
    movements: ['Type', 'Morph', 'Device'],
    duration: 4.3,
    thumbnailColor: '#5A7A1E',
    badge: '4.3s · Editable',
    description: 'Typed headline with a weight pulse inside a laptop that morphs into a tablet — screen colour-shifts, a 4-line cascade, stylus, and a hand grabbing the device.',
    overlays: [
      // --- Laptop group (visible 0-1.7s) ---
      { id: 'shp-cs7-lid', type: 'shape', name: 'Laptop Lid', shapeId: 'sharp-rect', boxW: 854, boxH: 542, fillColor: '#111112', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 14, rotation: 0, animStyle: 'none', animation: 'none', x: -1, y: -2.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: cs7LaptopOut('cs7-lid', -1, -2.8) },
      { id: 'shp-cs7-base', type: 'shape', name: 'Laptop Base', shapeId: 'sharp-rect', boxW: 1056, boxH: 56, fillColor: '#1A1A1C', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 8, rotation: 0, animStyle: 'none', animation: 'none', x: -0.4, y: 27.1, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: cs7LaptopOut('cs7-base', -0.4, 27.1) },
      { id: 'shp-cs7-lip', type: 'shape', name: 'Laptop Base Lip', shapeId: 'sharp-rect', boxW: 1056, boxH: 17, fillColor: '#2A2A2E', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 6, rotation: 0, animStyle: 'none', animation: 'none', x: -0.4, y: 29.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: cs7LaptopOut('cs7-lip', -0.4, 29.2) },
      { id: 'svg-cs7-screen-dark', type: 'svg', name: 'Screen · Dark', svgXml: CS7_SCREEN_DARK, boxW: 827, boxH: 472, color: '#0A0A0A', accentColor: '#0A0A0A', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -1, y: -2.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [
        { id: 'cs7-screen-dark-fade', label: 'Screen Turns Red', startTime: 1.2, endTime: 1.5, easing: 'linear', from: { x: -1, y: -2.8, scale: 1, opacity: 1 }, to: { x: -1, y: -2.8, scale: 1, opacity: 0 } },
        { id: 'cs7-screen-dark-hold', label: 'Hold', startTime: 1.5, endTime: 1.7, easing: 'linear', from: { x: -1, y: -2.8, scale: 1, opacity: 0 }, to: { x: -1, y: -2.8, scale: 0.9, opacity: 0 } },
      ] },
      { id: 'svg-cs7-screen-red-laptop', type: 'svg', name: 'Screen · Red (Laptop)', svgXml: CS7_SCREEN_RED_LAPTOP, boxW: 827, boxH: 472, color: '#2A0A12', accentColor: '#2A0A12', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -1, y: -2.8, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [
        { id: 'cs7-screen-red-laptop-in', label: 'Screen Turns Red', startTime: 1.2, endTime: 1.5, easing: 'linear', from: { x: -1, y: -2.8, scale: 1, opacity: 0 }, to: { x: -1, y: -2.8, scale: 1, opacity: 1 } },
        ...cs7LaptopOut('cs7-screen-red-laptop', -1, -2.8),
      ] },
      { id: 'svg-cs7-guide-laptop', type: 'svg', name: 'Guide Line · Laptop', svgXml: CS7_GUIDE_SVG, boxW: 827, boxH: 3, color: '#2DD4BF', accentColor: '#2DD4BF', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -1, y: 8.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [
        { id: 'cs7-guide-laptop-out', label: 'Guides Go', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: -1, y: 8.3, scale: 1, opacity: 1 }, to: { x: -1, y: 8.3, scale: 1, opacity: 0 } },
      ] },
      // --- Tablet group (visible 1.5-4.3s) ---
      { id: 'shp-cs7-bezel', type: 'shape', name: 'Tablet Bezel', shapeId: 'sharp-rect', boxW: 833, boxH: 639, fillColor: '#111112', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 28, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 1.4, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 1.5, duration: 2.8, speed: 1, animations: [
        ...cs7TabletIn('cs7-bezel', 0, 1.4),
        ...cs7Lift('cs7-bezel', 0, 1.4),
      ] },
      { id: 'svg-cs7-screen-red-tablet', type: 'svg', name: 'Screen · Red (Tablet)', svgXml: CS7_SCREEN_RED_TABLET, boxW: 782, boxH: 600, color: '#2A0A12', accentColor: '#2A0A12', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 1.5, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.3, speed: 1, animations: [
        { id: 'cs7-screen-red-tablet-in', label: 'Tablet Screen', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: 0, y: 1.5, scale: 1, opacity: 0 }, to: { x: 0, y: 1.5, scale: 1, opacity: 1 } },
        { id: 'cs7-screen-red-tablet-out', label: 'Screen Turns Purple', startTime: 1.9, endTime: 2.2, easing: 'linear', from: { x: 0, y: 1.5, scale: 1, opacity: 1 }, to: { x: 0, y: 1.5, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs7-screen-purple', type: 'svg', name: 'Screen · Purple', svgXml: CS7_SCREEN_PURPLE, boxW: 782, boxH: 600, color: '#7A1E6E', accentColor: '#7A1E6E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 1.5, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.3, speed: 1, animations: [
        { id: 'cs7-screen-purple-in', label: 'Screen Turns Purple', startTime: 1.9, endTime: 2.2, easing: 'linear', from: { x: 0, y: 1.5, scale: 1, opacity: 0 }, to: { x: 0, y: 1.5, scale: 1, opacity: 1 } },
        { id: 'cs7-screen-purple-out', label: 'Screen Turns Green', startTime: 2.5, endTime: 2.8, easing: 'linear', from: { x: 0, y: 1.5, scale: 1, opacity: 1 }, to: { x: 0, y: 1.5, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs7-screen-green', type: 'svg', name: 'Screen · Green', svgXml: CS7_SCREEN_GREEN, boxW: 782, boxH: 600, color: '#5A7A1E', accentColor: '#5A7A1E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 1.5, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.3, speed: 1, animations: [
        { id: 'cs7-screen-green-in', label: 'Screen Turns Green', startTime: 2.5, endTime: 2.8, easing: 'linear', from: { x: 0, y: 1.5, scale: 1, opacity: 0 }, to: { x: 0, y: 1.5, scale: 1, opacity: 1 } },
        ...cs7Lift('cs7-screen-green', 0, 1.5),
      ] },
      { id: 'svg-cs7-guide-tablet', type: 'svg', name: 'Guide Line · Tablet', svgXml: CS7_GUIDE_SVG, boxW: 782, boxH: 3, color: '#2DD4BF', accentColor: '#2DD4BF', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 11.1, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 4.3, speed: 1, animations: [
        { id: 'cs7-guide-tablet-in', label: 'Guides Appear', startTime: 1.7, endTime: 1.9, easing: 'linear', from: { x: 0, y: 11.1, scale: 1, opacity: 0 }, to: { x: 0, y: 11.1, scale: 1, opacity: 1 } },
        { id: 'cs7-guide-tablet-out', label: 'Guides Go', startTime: 2.5, endTime: 3, easing: 'outCubic', from: { x: 0, y: 11.1, scale: 1, opacity: 1 }, to: { x: 0, y: 11.1, scale: 1, opacity: 0 } },
      ] },
      // --- Toolbar (both devices; fades out 2.5-3.0s) ---
      { id: 'svg-cs7-toolbar', type: 'svg', name: 'Toolbar', svgXml: CS7_TOOLBAR_SVG, boxW: 35, boxH: 472, color: '#1A1A1A', accentColor: '#1A1A1A', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 21.3, y: -2.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 3, speed: 1, animations: [
        { id: 'cs7-toolbar-out', label: 'Toolbar Fades', startTime: 2.5, endTime: 3, easing: 'outCubic', from: { x: 21.3, y: -2.8, scale: 1, opacity: 1 }, to: { x: 21.3, y: -2.8, scale: 1, opacity: 0 } },
      ] },
      // --- "Take" weight pulse: three copies, crossfaded (a font weight
      // cannot be keyframed) ---
      makeTextOv({ id: 'txt-cs7-take-bold', name: 'Take · Bold Huge', text: 'Take', fontSize: 314, fontWeight: 800, color: '#FFFFFF', autoContrast: false, x: 0.1, y: -2.8, opacity: 1, startTime: 0, duration: 0.4, animations: [
        { id: 'cs7-take-bold-in', label: 'Types In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x: 0.1, y: -2.8, scale: 1, opacity: 0 }, to: { x: 0.1, y: -2.8, scale: 1, opacity: 1 } },
        { id: 'cs7-take-bold-out', label: 'Weight Pulse', startTime: 0.2, endTime: 0.4, easing: 'outCubic', from: { x: 0.1, y: -2.8, scale: 1, opacity: 1 }, to: { x: 0.1, y: -2.8, scale: 1, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-cs7-take-thin', name: 'Take · Thin Huge', text: 'Take', fontSize: 314, fontWeight: 200, color: '#FFFFFF', autoContrast: false, x: 0.1, y: -2.8, opacity: 0, startTime: 0, duration: 0.9, animations: [
        { id: 'cs7-take-thin-in', label: 'Weight Pulse', startTime: 0.2, endTime: 0.4, easing: 'outCubic', from: { x: 0.1, y: -2.8, scale: 1, opacity: 0 }, to: { x: 0.1, y: -2.8, scale: 1, opacity: 1 } },
        { id: 'cs7-take-thin-out', label: 'Shrinks To Normal', startTime: 0.7, endTime: 0.9, easing: 'outCubic', from: { x: 0.1, y: -2.8, scale: 1, opacity: 1 }, to: { x: 0.1, y: -2.8, scale: 1, opacity: 0 } },
      ] }),
      makeTextOv({ id: 'txt-cs7-take', name: 'Take', text: 'Take', fontSize: 188, fontWeight: 800, color: '#FFFFFF', autoContrast: false, x: -10.5, y: -1.7, opacity: 0, startTime: 0, duration: 4.3, animations: [
        { id: 'cs7-take-in', label: 'Shrinks To Normal', startTime: 0.7, endTime: 0.9, easing: 'outCubic', from: { x: -10.5, y: -1.7, scale: 1, opacity: 0 }, to: { x: -10.5, y: -1.7, scale: 1, opacity: 1 } },
        { id: 'cs7-take-reflow', label: 'Reflows To Cascade', startTime: 1.7, endTime: 1.9, easing: 'inOutCubic', from: { x: -10.5, y: -1.7, scale: 1, opacity: 1 }, to: { x: -10.3, y: -17.4, scale: 1, opacity: 1 } },
        ...cs7Lift('cs7-take', -10.3, -17.4),
      ] }),
      makeTextOv({ id: 'txt-cs7-your', name: 'your', text: 'your', fontSize: 188, fontWeight: 800, color: '#FFFFFF', autoContrast: false, x: 9.5, y: -1.7, opacity: 0, startTime: 0, duration: 4.3, animations: [
        { id: 'cs7-your-in', label: 'Types In', startTime: 1, endTime: 1.2, easing: 'outCubic', from: { x: 9.5, y: -1.7, scale: 1, opacity: 0 }, to: { x: 9.5, y: -1.7, scale: 1, opacity: 1 } },
        { id: 'cs7-your-reflow', label: 'Reflows To Cascade', startTime: 1.7, endTime: 1.9, easing: 'inOutCubic', from: { x: 9.5, y: -1.7, scale: 1, opacity: 1 }, to: { x: 10.2, y: -4.6, scale: 1, opacity: 1 } },
        ...cs7Lift('cs7-your', 10.2, -4.6),
      ] }),
      makeTextOv({ id: 'txt-cs7-design', name: 'design', text: 'design', fontSize: 163, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: -6.8, y: 6.9, opacity: 0, startTime: 0, duration: 4.3, animations: [
        { id: 'cs7-design-in', label: 'Types In', startTime: 1.7, endTime: 1.9, easing: 'outCubic', from: { x: -6.8, y: 6.9, scale: 1, opacity: 0 }, to: { x: -6.8, y: 6.9, scale: 1, opacity: 1 } },
        ...cs7Lift('cs7-design', -6.8, 6.9),
      ] }),
      makeTextOv({ id: 'txt-cs7-anywhere', name: 'anywhere.', text: 'anywhere.', fontSize: 163, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 0, y: 20.3, opacity: 0, startTime: 0, duration: 4.3, animations: [
        { id: 'cs7-anywhere-in', label: 'Types In', startTime: 1.9, endTime: 2.2, easing: 'outCubic', from: { x: 0, y: 20.3, scale: 1, opacity: 0 }, to: { x: 0, y: 20.3, scale: 1, opacity: 1 } },
        ...cs7Lift('cs7-anywhere', 0, 20.3),
      ] }),
      // --- Typing cursor (after "Take" while it types, 0-0.25s) ---
      { id: 'svg-cs7-cursor', type: 'svg', name: 'Typing Cursor', svgXml: CS7_CURSOR_SVG, boxW: 3, boxH: 500, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 16.8, y: -2.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.25, speed: 1, animations: [
        { id: 'cs7-cursor-in', label: 'Cursor Appears', startTime: 0, endTime: 0.05, easing: 'linear', from: { x: 16.8, y: -2.8, scale: 1, opacity: 0 }, to: { x: 16.8, y: -2.8, scale: 1, opacity: 1 } },
        { id: 'cs7-cursor-out', label: 'Cursor Goes', startTime: 0.2, endTime: 0.25, easing: 'linear', from: { x: 16.8, y: -2.8, scale: 1, opacity: 1 }, to: { x: 16.8, y: -2.8, scale: 1, opacity: 0 } },
      ] },
      // --- Selection boxes (one per word, sized to the word) ---
      cs7SelBox('take', 335, 130, -0.6, -1.4, 0.9, 1.7),
      cs7SelBox('your', 255, 130, 9.1, -1.4, 1.2, 1.7),
      cs7SelBox('desi', 215, 105, -7.3, 5.1, 1.8, 1.9),
      cs7SelBox('anywh', 350, 110, -4.7, 18.8, 2.1, 2.2),
      // --- Stylus (drops on top of the tablet at 3.3s) ---
      { id: 'shp-cs7-stylus', type: 'shape', name: 'Stylus', shapeId: 'pill', boxW: 458, boxH: 25, fillColor: '#E8E8E8', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none', animation: 'none', x: -2, y: -28.5, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 3.3, duration: 1, speed: 1, animations: [
        { id: 'cs7-stylus-in', label: 'Stylus Drops In', startTime: 3.3, endTime: 3.5, easing: 'outCubic', from: { x: -2, y: -32, scale: 1, opacity: 0 }, to: { x: -2, y: -28.5, scale: 1, opacity: 1 } },
        ...cs7Lift('cs7-stylus', -2, -28.5),
      ] },
      // --- Hand (reaches in from the right at 3.5s, grips, lifts) ---
      { id: 'svg-cs7-hand', type: 'svg', name: 'Hand', svgXml: CS7_HAND_SVG, boxW: 278, boxH: 542, color: '#C89A7A', accentColor: '#C89A7A', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 29.3, y: 22.9, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 3.5, duration: 0.8, speed: 1, animations: [
        { id: 'cs7-hand-in', label: 'Hand Reaches In', startTime: 3.5, endTime: 3.8, easing: 'outCubic', from: { x: 45, y: 22.9, scale: 1, opacity: 0 }, to: { x: 29.3, y: 22.9, scale: 1, opacity: 1 } },
        { id: 'cs7-hand-lift', label: 'Hand Lifts Tablet', startTime: 3.8, endTime: 4.2, easing: 'outCubic', from: { x: 29.3, y: 22.9, scale: 1, opacity: 1 }, to: { x: 29.3, y: 20.9, scale: 1.02, opacity: 1 } },
        { id: 'cs7-hand-hold', label: 'Hold', startTime: 4.2, endTime: 4.3, easing: 'linear', from: { x: 29.3, y: 20.9, scale: 1.02, opacity: 1 }, to: { x: 29.3, y: 20.9, scale: 1.02, opacity: 1 } },
      ] },
    ],
  },
  // ---- Plan 2, video #5 Scene 8: "Prompt It · Pixel Dissolve" (16.1-17.7s, 1.6s) ----
  // The tablet from Scene 7 falls away and "Prompt it." fades in
  // white, then dissolves through three materials — daisies, water,
  // stone — each a stylised, editable SVG build (the reference's
  // real flowers / water / stone are photos, which would be baked).
  // 1.7s (0.1s hold past the 1.6s scene). Spec:
  // .reanimate/creator-studio/scene8-spec.md.
  {
    id: 'full-clone-prompt-it-pixel-dissolve',
    name: 'Prompt It · Pixel Dissolve',
    category: 'Full',
    movements: ['Type', 'Dissolve', 'Material'],
    duration: 1.7,
    thumbnailColor: '#5A9BD8',
    badge: '1.7s · Editable',
    description: 'A headline that dissolves through three materials — white type, daisies, water, stone — after the tablet falls away.',
    overlays: [
      // --- Black background (covers the base slide; without it the
      // app's default dashboard shows through around the small
      // text/SVG content — found in round 1) ---
      { id: 'shp-cs8-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [] },
      // --- Tablet outro (Scene 7 end state, falls away 0-0.25s) ---
      { id: 'shp-cs8-bezel', type: 'shape', name: 'Tablet · Bezel (Outro)', shapeId: 'sharp-rect', boxW: 833, boxH: 639, fillColor: '#111112', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 28, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: -0.6, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.25, speed: 1, animations: cs8Fall('cs8-bezel', 0, -0.6) },
      { id: 'svg-cs8-screen-green', type: 'svg', name: 'Tablet · Screen (Outro)', svgXml: CS7_SCREEN_GREEN, boxW: 782, boxH: 600, color: '#5A7A1E', accentColor: '#5A7A1E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: -0.5, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.25, speed: 1, animations: cs8Fall('cs8-screen-green', 0, -0.5) },
      makeTextOv({ id: 'txt-cs8-take', name: 'Take (Outro)', text: 'Take', fontSize: 163, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: -10.3, y: -19.4, opacity: 1, startTime: 0, duration: 0.25, animations: cs8Fall('cs8-take', -10.3, -19.4) }),
      makeTextOv({ id: 'txt-cs8-your', name: 'your (Outro)', text: 'your', fontSize: 163, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 10.2, y: -6.6, opacity: 1, startTime: 0, duration: 0.25, animations: cs8Fall('cs8-your', 10.2, -6.6) }),
      makeTextOv({ id: 'txt-cs8-design', name: 'design (Outro)', text: 'design', fontSize: 163, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: -6.8, y: 4.9, opacity: 1, startTime: 0, duration: 0.25, animations: cs8Fall('cs8-design', -6.8, 4.9) }),
      makeTextOv({ id: 'txt-cs8-anywhere', name: 'anywhere. (Outro)', text: 'anywhere.', fontSize: 163, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 0, y: 18.3, opacity: 1, startTime: 0, duration: 0.25, animations: cs8Fall('cs8-anywhere', 0, 18.3) }),
      // --- "Prompt it." · White (fades in 0-0.3, dissolves 0.5-0.6) ---
      makeTextOv({ id: 'txt-cs8-prompt-white', name: 'Prompt it. · White', text: 'Prompt it.', fontSize: 186, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 0, y: 0, opacity: 1, startTime: 0, duration: 0.6, animations: [
        { id: 'cs8-white-in', label: 'Fades In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 1 } },
        cs8Fade('cs8-white-out', 'Dissolves To Daisies', 0.5, 0.6, 0, 0, 1, 0),
      ] }),
      // --- Daisies (forms 0.5-0.6, dissolves 0.8-0.9) ---
      { id: 'svg-cs8-daisy', type: 'svg', name: 'Prompt it. · Daisies', svgXml: CS8_DAISY_SVG, boxW: 883, boxH: 239, color: '#FFFFFF', accentColor: '#F5C518', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0.1, y: 1.3, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.9, speed: 1, animations: [
        cs8Fade('cs8-daisy-in', 'Dissolves To Daisies', 0.5, 0.6, 0.1, 1.3, 0, 1),
        cs8Fade('cs8-daisy-out', 'Dissolves To Water', 0.8, 0.9, 0.1, 1.3, 1, 0),
      ] },
      // --- Dissolve burst 1 (white dots, 0.5-0.65s) ---
      { id: 'svg-cs8-burst-1', type: 'svg', name: 'Dissolve Burst · White', svgXml: CS8_BURST_WHITE, boxW: 883, boxH: 239, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0.1, y: 1.3, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0.5, duration: 0.15, speed: 1, animations: [
        { id: 'cs8-burst-1-flare', label: 'Dissolve Flare', startTime: 0.5, endTime: 0.65, easing: 'outCubic', from: { x: 0.1, y: 1.3, scale: 0.7, opacity: 0.9 }, to: { x: 0.1, y: 1.3, scale: 1.2, opacity: 0 } },
      ] },
      // --- Water (forms 0.8-0.9, bubbles drift 0.9-1.3, dissolves 1.3-1.4) ---
      makeTextOv({ id: 'txt-cs8-prompt-water-depth', name: 'Prompt it. · Water Depth', text: 'Prompt it.', fontSize: 186, fontWeight: 600, color: '#3A7AB8', autoContrast: false, x: 0, y: 1, opacity: 0, startTime: 0, duration: 1.4, animations: [
        cs8Fade('cs8-water-depth-in', 'Dissolves To Water', 0.8, 0.9, 0, 1, 0, 1),
        cs8Fade('cs8-water-depth-out', 'Dissolves To Stone', 1.3, 1.4, 0, 1, 1, 0),
      ] }),
      makeTextOv({ id: 'txt-cs8-prompt-water', name: 'Prompt it. · Water', text: 'Prompt it.', fontSize: 186, fontWeight: 600, color: '#5A9BD8', autoContrast: false, x: 0, y: 0, opacity: 0, startTime: 0, duration: 1.4, animations: [
        cs8Fade('cs8-water-in', 'Dissolves To Water', 0.8, 0.9, 0, 0, 0, 1),
        cs8Fade('cs8-water-out', 'Dissolves To Stone', 1.3, 1.4, 0, 0, 1, 0),
      ] }),
      { id: 'svg-cs8-bubbles', type: 'svg', name: 'Water Bubbles', svgXml: CS8_BUBBLE_SVG, boxW: 1778, boxH: 1000, color: '#7AB8E8', accentColor: '#7AB8E8', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.4, speed: 1, animations: [
        cs8Fade('cs8-bubbles-in', 'Dissolves To Water', 0.8, 0.9, 0, 0, 0, 1),
        { id: 'cs8-bubbles-drift', label: 'Droplets Scatter', startTime: 0.9, endTime: 1.3, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1.1, opacity: 1 } },
        { id: 'cs8-bubbles-out', label: 'Dissolves To Stone', startTime: 1.3, endTime: 1.4, easing: 'linear', from: { x: 0, y: 0, scale: 1.1, opacity: 1 }, to: { x: 0, y: 0, scale: 1.1, opacity: 0 } },
      ] },
      // --- Dissolve burst 2 (yellow dots, 0.8-0.95s) ---
      { id: 'svg-cs8-burst-2', type: 'svg', name: 'Dissolve Burst · Daisy', svgXml: CS8_BURST_DAISY, boxW: 883, boxH: 239, color: '#F5C518', accentColor: '#F5C518', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0.1, y: 1.3, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0.8, duration: 0.15, speed: 1, animations: [
        { id: 'cs8-burst-2-flare', label: 'Dissolve Flare', startTime: 0.8, endTime: 0.95, easing: 'outCubic', from: { x: 0.1, y: 1.3, scale: 0.7, opacity: 0.9 }, to: { x: 0.1, y: 1.3, scale: 1.2, opacity: 0 } },
      ] },
      // --- Stone (forms 1.3-1.4, holds to 1.7) ---
      { id: 'svg-cs8-dust', type: 'svg', name: 'Stone Dust Haze', svgXml: CS8_DUST_SVG, boxW: 1778, boxH: 1000, color: '#6A4A32', accentColor: '#6A4A32', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [
        { id: 'cs8-dust-in', label: 'Dissolves To Stone', startTime: 1.3, endTime: 1.4, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 0.5 } },
      ] },
      makeTextOv({ id: 'txt-cs8-prompt-stone', name: 'Prompt it. · Stone', text: 'Prompt it.', fontSize: 186, fontWeight: 600, color: '#8A6A52', autoContrast: false, x: 0, y: 0, opacity: 0, startTime: 0, duration: 1.7, animations: [
        cs8Fade('cs8-stone-in', 'Dissolves To Stone', 1.3, 1.4, 0, 0, 0, 1),
      ] }),
      { id: 'svg-cs8-cracks', type: 'svg', name: 'Stone Cracks', svgXml: CS8_CRACK_SVG, boxW: 883, boxH: 239, color: '#3A2A1E', accentColor: '#3A2A1E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0.1, y: 1.3, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [
        cs8Fade('cs8-cracks-in', 'Dissolves To Stone', 1.3, 1.4, 0.1, 1.3, 0, 1),
      ] },
      // --- Dissolve burst 3 (blue dots, 1.3-1.45s) ---
      { id: 'svg-cs8-burst-3', type: 'svg', name: 'Dissolve Burst · Water', svgXml: CS8_BURST_WATER, boxW: 883, boxH: 239, color: '#7AB8E8', accentColor: '#7AB8E8', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0.1, y: 1.3, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.3, duration: 0.15, speed: 1, animations: [
        { id: 'cs8-burst-3-flare', label: 'Dissolve Flare', startTime: 1.3, endTime: 1.45, easing: 'outCubic', from: { x: 0.1, y: 1.3, scale: 0.7, opacity: 0.9 }, to: { x: 0.1, y: 1.3, scale: 1.2, opacity: 0 } },
      ] },
    ],
  },
  // ---- Plan 2, video #5 Scene 9: "Perform It · Launchpad" (17.8-19.4s, 1.6s) ----
  // Hands press launchpad pads and "Perform it." types in letter by
  // letter, each glowing in its own colour, settling to white; then
  // a cut to "Loop it.", which scatters and re-forms twice before
  // settling. 1.7s (0.1s hold past the 1.6s scene). Spec:
  // .reanimate/creator-studio/scene9-spec.md.
  {
    id: 'full-clone-perform-it-launchpad',
    name: 'Perform It · Launchpad',
    category: 'Full',
    movements: ['Type', 'Glow', 'Scatter'],
    duration: 1.7,
    thumbnailColor: '#A855F7',
    badge: '1.7s · Editable',
    description: 'Hands play a launchpad as glowing letters spell out the headline, then the line scatters and re-forms as a new title.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-cs9-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.7, speed: 1, animations: [] },
      // --- Stone outro (Scene 8 end state, fades out 0-0.2s) ---
      makeTextOv({ id: 'txt-cs9-stone', name: 'Prompt it. · Stone (Outro)', text: 'Prompt it.', fontSize: 186, fontWeight: 600, color: '#8A6A52', autoContrast: false, x: 0, y: 0, opacity: 1, startTime: 0, duration: 0.2, animations: [
        { id: 'cs9-stone-out', label: 'Stone Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
      ] }),
      { id: 'svg-cs9-cracks', type: 'svg', name: 'Stone Cracks (Outro)', svgXml: CS8_CRACK_SVG, boxW: 883, boxH: 239, color: '#3A2A1E', accentColor: '#3A2A1E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0.1, y: 1.3, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.2, speed: 1, animations: [
        { id: 'cs9-cracks-out', label: 'Cracks Fade Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 0.1, y: 1.3, scale: 1, opacity: 1 }, to: { x: 0.1, y: 1.3, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs9-dust', type: 'svg', name: 'Stone Dust (Outro)', svgXml: CS8_DUST_SVG, boxW: 1778, boxH: 1000, color: '#6A4A32', accentColor: '#6A4A32', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 0.5, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.2, speed: 1, animations: [
        { id: 'cs9-dust-out', label: 'Dust Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 0.5 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
      ] },
      // --- Launchpad pads (fade in 0-0.2, press in turn, cut at 0.9) ---
      cs9Pad('shp-cs9-pad-1', -17.1, 0),
      cs9Pad('shp-cs9-pad-2', -5.8, 0.1),
      cs9Pad('shp-cs9-pad-3', 5.5, 0.2),
      cs9Pad('shp-cs9-pad-4', 17, 0.3),
      // --- Hands (fade in 0-0.2, dip in turn, cut at 0.9) ---
      { id: 'svg-cs9-hand-l', type: 'svg', name: 'Hand · Left', svgXml: CS9_HAND_L, boxW: 350, boxH: 350, color: '#6B4226', accentColor: '#6B4226', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -20, y: 30, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1, speed: 1, animations: [
        { id: 'cs9-hand-l-in', label: 'Hand Reaches In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x: -20, y: 30, scale: 1, opacity: 0 }, to: { x: -20, y: 30, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-l-press', label: 'Finger Presses', startTime: 0.1, endTime: 0.2, easing: 'inOutCubic', from: { x: -20, y: 30, scale: 1, opacity: 1 }, to: { x: -20, y: 32, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-l-release', label: 'Finger Lifts', startTime: 0.2, endTime: 0.3, easing: 'outCubic', from: { x: -20, y: 32, scale: 1, opacity: 1 }, to: { x: -20, y: 30, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-l-out', label: 'Cut To Loop', startTime: 0.9, endTime: 1, easing: 'linear', from: { x: -20, y: 30, scale: 1, opacity: 1 }, to: { x: -20, y: 30, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs9-hand-r', type: 'svg', name: 'Hand · Right', svgXml: CS9_HAND_R, boxW: 350, boxH: 350, color: '#6B4226', accentColor: '#6B4226', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 20, y: 30, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1, speed: 1, animations: [
        { id: 'cs9-hand-r-in', label: 'Hand Reaches In', startTime: 0, endTime: 0.2, easing: 'outCubic', from: { x: 20, y: 30, scale: 1, opacity: 0 }, to: { x: 20, y: 30, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-r-press', label: 'Finger Presses', startTime: 0.3, endTime: 0.4, easing: 'inOutCubic', from: { x: 20, y: 30, scale: 1, opacity: 1 }, to: { x: 20, y: 32, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-r-release', label: 'Finger Lifts', startTime: 0.4, endTime: 0.5, easing: 'outCubic', from: { x: 20, y: 32, scale: 1, opacity: 1 }, to: { x: 20, y: 30, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-r-press2', label: 'Finger Presses Again', startTime: 0.5, endTime: 0.6, easing: 'inOutCubic', from: { x: 20, y: 30, scale: 1, opacity: 1 }, to: { x: 20, y: 32, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-r-release2', label: 'Finger Lifts', startTime: 0.6, endTime: 0.7, easing: 'outCubic', from: { x: 20, y: 32, scale: 1, opacity: 1 }, to: { x: 20, y: 30, scale: 1, opacity: 1 } },
        { id: 'cs9-hand-r-out', label: 'Cut To Loop', startTime: 0.9, endTime: 1, easing: 'linear', from: { x: 20, y: 30, scale: 1, opacity: 1 }, to: { x: 20, y: 30, scale: 1, opacity: 0 } },
      ] },
      // --- "Perform it." letters (coloured, glowing, type in L->R) ---
      cs9Letter('txt-cs9-p', 'P', '#7ED957', -19.8, 0, 0.5),
      cs9Letter('txt-cs9-e', 'e', '#7ED957', -14.5, 0.05, 0.55),
      cs9Letter('txt-cs9-r1', 'r', '#5A9BD8', -9.9, 0.1, 0.6),
      cs9Letter('txt-cs9-f', 'f', '#5A9BD8', -6.8, 0.15, 0.65),
      cs9Letter('txt-cs9-o', 'o', '#5A9BD8', -2.6, 0.2, 0.7),
      cs9Letter('txt-cs9-r2', 'r', '#A855F7', 2, 0.25, 0.75),
      cs9Letter('txt-cs9-m', 'm', '#A855F7', 7.6, 0.3, 0.9),
      cs9Letter('txt-cs9-i', 'i', '#F59E0B', 15.2, 0.35, 0.9),
      cs9Letter('txt-cs9-t', 't', '#F59E0B', 17.6, 0.4, 0.9),
      cs9Letter('txt-cs9-dot', '.', '#F59E0B', 20.5, 0.45, 0.9),
      // --- White "Perfor" (crossfades in over P-r as they settle) ---
      makeTextOv({ id: 'txt-cs9-perfor', name: 'Perfor · White', text: 'Perfor', fontSize: 181, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: -9, y: 0, opacity: 0, startTime: 0, duration: 1, animations: [
        { id: 'cs9-perfor-in', label: 'Settles To White', startTime: 0.5, endTime: 0.8, easing: 'linear', from: { x: -9, y: 0, scale: 1, opacity: 0 }, to: { x: -9, y: 0, scale: 1, opacity: 1 } },
        { id: 'cs9-perfor-out', label: 'Cut To Loop', startTime: 0.9, endTime: 1, easing: 'linear', from: { x: -9, y: 0, scale: 1, opacity: 1 }, to: { x: -9, y: 0, scale: 1, opacity: 0 } },
      ] }),
      // --- "Loop it." letters (scatter / re-form / scatter / re-form) ---
      cs9LoopLetter('txt-cs9-loop-l', 'L', -9.9, -12, -6),
      cs9LoopLetter('txt-cs9-loop-o1', 'o', -4.6, -8, 6),
      cs9LoopLetter('txt-cs9-loop-o2', 'o', 1.2, -4, -6),
      cs9LoopLetter('txt-cs9-loop-p', 'p', 7.2, 0, 6),
      cs9LoopLetter('txt-cs9-loop-i', 'i', 13.6, 4, -6),
      cs9LoopLetter('txt-cs9-loop-t', 't', 16.1, 8, 6),
      cs9LoopLetter('txt-cs9-loop-dot', '.', 18.6, 12, -6),
    ],
  },
  // ---- Plan 2, video #5 Scene 10: "Select It · Write It Arc" (19.5-21.2s, 1.7s) ----
  // "Select it." fades in grey, lights up lime L->R, then cuts to
  // a cursor line; "Write it." types in warm white with an orange
  // glow, bends into an arc, and flies off up-right, leaving a
  // squiggle. 1.8s (0.1s hold past the 1.7s scene). Spec:
  // .reanimate/creator-studio/scene10-spec.md.
  {
    id: 'full-clone-select-it-write-it-arc',
    name: 'Select It · Write It Arc',
    category: 'Full',
    movements: ['Type', 'Glow', 'Arc'],
    duration: 1.8,
    thumbnailColor: '#C0FF2F',
    badge: '1.8s · Editable',
    description: 'A headline lights up letter by letter, then a second line types in, bends into an arc and flies off, leaving a squiggle.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-cs10-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.8, speed: 1, animations: [] },
      // --- "Loop it." outro (Scene 9 end state, fades out 0-0.2s) ---
      makeTextOv({ id: 'txt-cs10-loop', name: 'Loop it. (Outro)', text: 'Loop it.', fontSize: 186, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 3.4, y: 1.3, opacity: 1, startTime: 0, duration: 0.2, animations: [
        { id: 'cs10-loop-out', label: 'Loop Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 3.4, y: 1.3, scale: 1, opacity: 1 }, to: { x: 3.4, y: 1.3, scale: 1, opacity: 0 } },
      ] }),
      // --- "Select it." grey letters (fade in 0-0.2, out 0.6-0.7) ---
      cs10SelectGrey('txt-cs10-sg', 'S', -16.3),
      cs10SelectGrey('txt-cs10-e1g', 'e', -10.3),
      cs10SelectGrey('txt-cs10-lg', 'l', -6.2),
      cs10SelectGrey('txt-cs10-e2g', 'e', -2.1),
      cs10SelectGrey('txt-cs10-cg', 'c', 3.5),
      cs10SelectGrey('txt-cs10-t1g', 't', 7.9),
      cs10SelectGrey('txt-cs10-ig', 'i', 13.1),
      cs10SelectGrey('txt-cs10-t2g', 't', 15.2),
      cs10SelectGrey('txt-cs10-dotg', '.', 18.6),
      // --- Cursor circle (ring, appears 0-0.1, vanishes 0.1-0.3) ---
      { id: 'svg-cs10-circle', type: 'svg', name: 'Cursor Circle', svgXml: CS10_CIRCLE_SVG, boxW: 83, boxH: 83, color: '#FFFFFF', accentColor: '#FFFFFF', overrideColor: false, strokeWidth: 5, animStyle: 'none', animation: 'none', rotation: 0, x: -17.3, y: -11, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.3, speed: 1, animations: [
        { id: 'cs10-circle-in', label: 'Cursor Circle Appears', startTime: 0, endTime: 0.1, easing: 'outCubic', from: { x: -17.3, y: -11, scale: 1, opacity: 0 }, to: { x: -17.3, y: -11, scale: 1, opacity: 1 } },
        { id: 'cs10-circle-out', label: 'Cursor Circle Vanishes', startTime: 0.1, endTime: 0.3, easing: 'linear', from: { x: -17.3, y: -11, scale: 1, opacity: 1 }, to: { x: -17.3, y: -11, scale: 1, opacity: 0 } },
      ] },
      // --- "Select it." bright letters (light up lime L->R, cut at 0.6) ---
      cs10SelectLetter('txt-cs10-s', 'S', -16.3, 0.2),
      cs10SelectLetter('txt-cs10-e1', 'e', -10.3, 0.25),
      cs10SelectLetter('txt-cs10-l', 'l', -6.2, 0.3),
      cs10SelectLetter('txt-cs10-e2', 'e', -2.1, 0.35),
      cs10SelectLetter('txt-cs10-c', 'c', 3.5, 0.4),
      cs10SelectLetter('txt-cs10-t1', 't', 7.9, 0.45),
      cs10SelectLetter('txt-cs10-i', 'i', 13.1, 0.5),
      cs10SelectLetter('txt-cs10-t2', 't', 15.2, 0.55),
      cs10SelectLetter('txt-cs10-dot', '.', 18.6, 0.6),
      // --- Cursor line (appears 0.7, blinks, vanishes 1.1) ---
      { id: 'svg-cs10-cursor', type: 'svg', name: 'Cursor Line', svgXml: CS10_CURSOR_SVG, boxW: 6, boxH: 225, color: '#A855F7', accentColor: '#A855F7', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -1, y: -2.9, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0.7, duration: 0.5, speed: 1, animations: [
        { id: 'cs10-cursor-in', label: 'Cursor Appears', startTime: 0.7, endTime: 0.75, easing: 'linear', from: { x: -1, y: -2.9, scale: 1, opacity: 0 }, to: { x: -1, y: -2.9, scale: 1, opacity: 1 } },
        { id: 'cs10-cursor-off', label: 'Cursor Blinks Off', startTime: 0.8, endTime: 0.9, easing: 'linear', from: { x: -1, y: -2.9, scale: 1, opacity: 1 }, to: { x: -1, y: -2.9, scale: 1, opacity: 0 } },
        { id: 'cs10-cursor-on', label: 'Cursor Blinks On', startTime: 0.9, endTime: 1, easing: 'linear', from: { x: -1, y: -2.9, scale: 1, opacity: 0 }, to: { x: -1, y: -2.9, scale: 1, opacity: 1 } },
        { id: 'cs10-cursor-out', label: 'Cursor Vanishes', startTime: 1.1, endTime: 1.2, easing: 'linear', from: { x: -1, y: -2.9, scale: 1, opacity: 1 }, to: { x: -1, y: -2.9, scale: 1, opacity: 0 } },
      ] },
      // --- "Write it." letters (type in, arc, fly off) ---
      cs10WriteLetter('txt-cs10-w', 'W', -16.3, -0.4, 0),
      cs10WriteLetter('txt-cs10-r', 'r', -10.3, -6.3, 1),
      cs10WriteLetter('txt-cs10-i1', 'i', -6.2, -8.8, 2),
      cs10WriteLetter('txt-cs10-t1w', 't', -2.1, -9.9, 3),
      cs10WriteLetter('txt-cs10-e', 'e', 3.5, -9.3, 4),
      cs10WriteLetter('txt-cs10-i2', 'i', 7.9, -7.2, 5),
      cs10WriteLetter('txt-cs10-t2w', 't', 13.1, -2.7, 6),
      cs10WriteLetter('txt-cs10-dotw', '.', 15.2, -0.2, 7),
      // --- Squiggle line (fades in 1.6-1.8, remains) ---
      { id: 'svg-cs10-squiggle', type: 'svg', name: 'Squiggle Line', svgXml: CS10_SQUIGGLE_SVG, boxW: 556, boxH: 83, color: '#2DD4BF', accentColor: '#2DD4BF', overrideColor: false, strokeWidth: 0.8, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 10, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.6, duration: 0.2, speed: 1, animations: [
        { id: 'cs10-squiggle-in', label: 'Squiggle Remains', startTime: 1.6, endTime: 1.8, easing: 'outCubic', from: { x: 0, y: 10, scale: 1, opacity: 0 }, to: { x: 0, y: 10, scale: 1, opacity: 1 } },
      ] },
    ],
  },
  // ---- Plan 2, video #5 Scene 11: "Scrap It · Trash Bin" (21.3-23.3s, 2.0s) ----
  // "Scrap it." + a trash bin fade in; a crumpled paper ball hops
  // up and drops into the bin; the bin fills with colourful
  // crumpled paper. 2.1s (0.1s hold past the 2.0s scene). Spec:
  // .reanimate/creator-studio/scene11-spec.md.
  {
    id: 'full-clone-scrap-it-trash-bin',
    name: 'Scrap It · Trash Bin',
    category: 'Full',
    movements: ['Type', 'Drop', 'Fill'],
    duration: 2.2,
    thumbnailColor: '#4A4A4E',
    badge: '2.2s · Editable',
    description: 'A headline and a trash bin fade in, a crumpled paper ball drops in, and the bin fills with colourful paper.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-cs11-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.2, speed: 1, animations: [] },
      // --- Squiggle outro (Scene 10 end state, fades out 0-0.2s) ---
      { id: 'svg-cs11-squiggle', type: 'svg', name: 'Squiggle Line (Outro)', svgXml: CS10_SQUIGGLE_SVG, boxW: 556, boxH: 83, color: '#2DD4BF', accentColor: '#2DD4BF', overrideColor: false, strokeWidth: 0.8, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 10, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.2, speed: 1, animations: [
        { id: 'cs11-squiggle-out', label: 'Squiggle Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 0, y: 10, scale: 1, opacity: 1 }, to: { x: 0, y: 10, scale: 1, opacity: 0 } },
      ] },
      // --- "Scrap it." line (fades in 0-0.3s) ---
      makeTextOv({ id: 'txt-cs11-scrap', name: 'Scrap it.', text: 'Scrap it.', fontSize: 139, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: -0.1, y: 0.8, opacity: 0, startTime: 0, duration: 2.2, animations: [
        { id: 'cs11-scrap-in', label: 'Fades In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: -0.1, y: 0.8, scale: 1, opacity: 0 }, to: { x: -0.1, y: 0.8, scale: 1, opacity: 1 } },
      ] }),
      // --- Trash bin (fades/scales in 0-0.3s) ---
      { id: 'svg-cs11-bin', type: 'svg', name: 'Trash Bin', svgXml: CS11_BIN_SVG, boxW: 292, boxH: 306, color: '#3A3A3E', accentColor: '#3A3A3E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 25.8, scale: 0.9, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.2, speed: 1, animations: [
        { id: 'cs11-bin-in', label: 'Bin Fades In', startTime: 0, endTime: 0.3, easing: 'outCubic', from: { x: 0, y: 25.8, scale: 0.9, opacity: 0 }, to: { x: 0, y: 25.8, scale: 1, opacity: 1 } },
      ] },
      // --- Paper ball (appears 0.8, hops up 0.9-1.1, drops in 1.1-1.3, vanishes 1.3-1.4) ---
      { id: 'svg-cs11-paper', type: 'svg', name: 'Crumpled Paper Ball', svgXml: CS11_PAPER_SVG, boxW: 183, boxH: 151, color: '#E8E8E8', accentColor: '#E8E8E8', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: -10, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0.8, duration: 0.6, speed: 1, animations: [
        { id: 'cs11-paper-in', label: 'Paper Appears', startTime: 0.8, endTime: 0.9, easing: 'outCubic', from: { x: 0, y: -10, scale: 1, opacity: 0 }, to: { x: 0, y: -10, scale: 1, opacity: 1 } },
        { id: 'cs11-paper-hop', label: 'Paper Hops Up', startTime: 0.9, endTime: 1.1, easing: 'outCubic', from: { x: 0, y: -10, scale: 1, opacity: 1 }, to: { x: 0, y: -16, scale: 1, opacity: 1 } },
        { id: 'cs11-paper-drop', label: 'Paper Drops Into Bin', startTime: 1.1, endTime: 1.3, easing: 'inCubic', from: { x: 0, y: -16, scale: 1, opacity: 1 }, to: { x: 0, y: 18, scale: 1, opacity: 1 } },
        { id: 'cs11-paper-out', label: 'Paper Vanishes Into Bin', startTime: 1.3, endTime: 1.4, easing: 'linear', from: { x: 0, y: 18, scale: 1, opacity: 1 }, to: { x: 0, y: 18, scale: 1, opacity: 0 } },
      ] },
      // --- Bin fill (4 coloured paper blobs, pop in staggered 1.2-1.7) ---
      { id: 'svg-cs11-fill-pink', type: 'svg', name: 'Bin Paper · Pink', svgXml: cs11FillSvg('pink', '#EC4899'), boxW: 55, boxH: 55, color: '#EC4899', accentColor: '#EC4899', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -6, y: 14, scale: 0.5, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.2, duration: 1, speed: 1, animations: [
        { id: 'cs11-fill-pink-in', label: 'Pink Paper Pops In', startTime: 1.2, endTime: 1.4, easing: 'outCubic', from: { x: -6, y: 14, scale: 0.5, opacity: 0 }, to: { x: -6, y: 14, scale: 1, opacity: 1 } },
      ] },
      { id: 'svg-cs11-fill-yellow', type: 'svg', name: 'Bin Paper · Yellow', svgXml: cs11FillSvg('yellow', '#F59E0B'), boxW: 55, boxH: 55, color: '#F59E0B', accentColor: '#F59E0B', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -2, y: 17, scale: 0.5, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.3, duration: 0.9, speed: 1, animations: [
        { id: 'cs11-fill-yellow-in', label: 'Yellow Paper Pops In', startTime: 1.3, endTime: 1.5, easing: 'outCubic', from: { x: -2, y: 17, scale: 0.5, opacity: 0 }, to: { x: -2, y: 17, scale: 1, opacity: 1 } },
      ] },
      { id: 'svg-cs11-fill-blue', type: 'svg', name: 'Bin Paper · Blue', svgXml: cs11FillSvg('blue', '#60A5FA'), boxW: 55, boxH: 55, color: '#60A5FA', accentColor: '#60A5FA', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 2, y: 14, scale: 0.5, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.4, duration: 0.8, speed: 1, animations: [
        { id: 'cs11-fill-blue-in', label: 'Blue Paper Pops In', startTime: 1.4, endTime: 1.6, easing: 'outCubic', from: { x: 2, y: 14, scale: 0.5, opacity: 0 }, to: { x: 2, y: 14, scale: 1, opacity: 1 } },
      ] },
      { id: 'svg-cs11-fill-green', type: 'svg', name: 'Bin Paper · Green', svgXml: cs11FillSvg('green', '#22C55E'), boxW: 55, boxH: 55, color: '#22C55E', accentColor: '#22C55E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 6, y: 17, scale: 0.5, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.5, duration: 0.7, speed: 1, animations: [
        { id: 'cs11-fill-green-in', label: 'Green Paper Pops In', startTime: 1.5, endTime: 1.7, easing: 'outCubic', from: { x: 6, y: 17, scale: 0.5, opacity: 0 }, to: { x: 6, y: 17, scale: 1, opacity: 1 } },
      ] },
    ],
  },
  // ---- Plan 2, video #5 Scene 12: "Move · Upscale · Share" (23.4-25.8s, 2.4s) ----
  // Three beats: "Move it." tumbles in and settles (a crosshair
  // flashes); "Upscale it." wipes in over it ("Ups" lime, a
  // vertical edge sweeps L->R); "Share it." scatters in blue,
  // then dissolves into blue paint strokes that fly apart.
  // 2.5s (0.1s hold past the 2.4s scene). Spec:
  // .reanimate/creator-studio/scene12-spec.md.
  {
    id: 'full-clone-move-upscale-share',
    name: 'Move · Upscale · Share',
    category: 'Full',
    movements: ['Type', 'Wipe', 'Scatter'],
    duration: 2.5,
    thumbnailColor: '#60A5FA',
    badge: '2.5s · Editable',
    description: 'Three headlines in one: one tumbles in, one wipes in, one scatters in blue and dissolves into paint strokes.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-cs12-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.5, speed: 1, animations: [] },
      // --- Bin + "Scrap it." outro (Scene 11 end state, fades out 0-0.2s) ---
      { id: 'svg-cs12-bin', type: 'svg', name: 'Trash Bin (Outro)', svgXml: CS11_BIN_SVG, boxW: 292, boxH: 306, color: '#3A3A3E', accentColor: '#3A3A3E', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 25.8, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.2, speed: 1, animations: [
        { id: 'cs12-bin-out', label: 'Bin Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 0, y: 25.8, scale: 1, opacity: 1 }, to: { x: 0, y: 25.8, scale: 1, opacity: 0 } },
      ] },
      makeTextOv({ id: 'txt-cs12-scrap', name: 'Scrap it. (Outro)', text: 'Scrap it.', fontSize: 139, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: -0.1, y: 0.8, opacity: 1, startTime: 0, duration: 0.2, animations: [
        { id: 'cs12-scrap-out', label: 'Scrap Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: -0.1, y: 0.8, scale: 1, opacity: 1 }, to: { x: -0.1, y: 0.8, scale: 1, opacity: 0 } },
      ] }),
      // --- "Move it." letters (tumble in 0-0.3, out 0.9-1.0) ---
      cs12MoveLetter('txt-cs12-m', 'M', -14, -10, -8),
      cs12MoveLetter('txt-cs12-o', 'o', -6.7, -6, 6),
      cs12MoveLetter('txt-cs12-v', 'v', -1.4, -3, -6),
      cs12MoveLetter('txt-cs12-e', 'e', 3.8, 0, 6),
      cs12MoveLetter('txt-cs12-i', 'i', 9.8, 3, -6),
      cs12MoveLetter('txt-cs12-t', 't', 12.5, 6, 6),
      cs12MoveLetter('txt-cs12-dot', '.', 16.1, 10, -8),
      // --- Crosshair flash (0.55-0.7) ---
      { id: 'svg-cs12-cross', type: 'svg', name: 'Crosshair Flash', svgXml: CS12_CROSS_SVG, boxW: 139, boxH: 139, color: '#888888', accentColor: '#888888', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0.55, duration: 0.15, speed: 1, animations: [
        { id: 'cs12-cross-in', label: 'Crosshair Flashes', startTime: 0.55, endTime: 0.6, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 0 }, to: { x: 0, y: 0, scale: 1, opacity: 0.6 } },
        { id: 'cs12-cross-out', label: 'Crosshair Fades', startTime: 0.6, endTime: 0.7, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 0.6 }, to: { x: 0, y: 0, scale: 1, opacity: 0 } },
      ] },
      // --- Wipe edge (sweeps L->R 0.9-1.4) ---
      { id: 'svg-cs12-edge', type: 'svg', name: 'Wipe Edge', svgXml: CS12_EDGE_SVG, boxW: 6, boxH: 507, color: '#AFEB28', accentColor: '#AFEB28', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -20, y: -1.1, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 0.9, duration: 0.6, speed: 1, animations: [
        { id: 'cs12-edge-in', label: 'Wipe Edge Appears', startTime: 0.9, endTime: 0.95, easing: 'linear', from: { x: -20, y: -1.1, scale: 1, opacity: 0 }, to: { x: -20, y: -1.1, scale: 1, opacity: 1 } },
        { id: 'cs12-edge-sweep', label: 'Wipe Edge Sweeps', startTime: 0.95, endTime: 1.4, easing: 'linear', from: { x: -20, y: -1.1, scale: 1, opacity: 1 }, to: { x: 20, y: -1.1, scale: 1, opacity: 1 } },
        { id: 'cs12-edge-out', label: 'Wipe Edge Vanishes', startTime: 1.4, endTime: 1.5, easing: 'linear', from: { x: 20, y: -1.1, scale: 1, opacity: 1 }, to: { x: 20, y: -1.1, scale: 1, opacity: 0 } },
      ] },
      // --- "Upscale it." letters (wipe in 0.9-1.4, out 1.6-1.7) ---
      cs12UpscaleLetter('txt-cs12-u', 'U', '#AFEB28', -19.7, 0),
      cs12UpscaleLetter('txt-cs12-p', 'p', '#AFEB28', -13, 1),
      cs12UpscaleLetter('txt-cs12-s', 's', '#AFEB28', -7.7, 2),
      cs12UpscaleLetter('txt-cs12-c', 'c', '#FFFFFF', -3, 3),
      cs12UpscaleLetter('txt-cs12-a', 'a', '#FFFFFF', 0.2, 4),
      cs12UpscaleLetter('txt-cs12-l', 'l', '#FFFFFF', 4, 5),
      cs12UpscaleLetter('txt-cs12-e2', 'e', '#FFFFFF', 7, 6),
      cs12UpscaleLetter('txt-cs12-i2', 'i', '#FFFFFF', 10.7, 7),
      cs12UpscaleLetter('txt-cs12-t2', 't', '#FFFFFF', 16.5, 8),
      cs12UpscaleLetter('txt-cs12-dot2', '.', '#FFFFFF', 22.4, 9),
      // --- "Share it." letters (scatter in 1.7-2.0, dissolve 2.1-2.4) ---
      cs12ShareLetter('txt-cs12-s2', 'S', -20.5, -12, -8),
      cs12ShareLetter('txt-cs12-h', 'h', -13.8, -8, 6),
      cs12ShareLetter('txt-cs12-a2', 'a', -7.5, -4, -6),
      cs12ShareLetter('txt-cs12-r', 'r', -2.1, 0, 6),
      cs12ShareLetter('txt-cs12-e3', 'e', 2.6, 4, -6),
      cs12ShareLetter('txt-cs12-i3', 'i', 16.4, 8, 6),
      cs12ShareLetter('txt-cs12-t3', 't', 19.3, 10, -6),
      cs12ShareLetter('txt-cs12-dot3', '.', 22.6, 14, 6),
      // --- Paint strokes (appear 2.1-2.2, fling apart 2.2-2.5) ---
      cs12Stroke('svg-cs12-stroke-1', '#60A5FA', -30, -20, 0),
      cs12Stroke('svg-cs12-stroke-2', '#3B82F6', -10, -25, 30),
      cs12Stroke('svg-cs12-stroke-3', '#93C5FD', 10, -25, 60),
      cs12Stroke('svg-cs12-stroke-4', '#2563EB', 30, -20, 90),
      cs12Stroke('svg-cs12-stroke-5', '#60A5FA', -30, 15, 120),
      cs12Stroke('svg-cs12-stroke-6', '#3B82F6', -10, 20, 150),
      cs12Stroke('svg-cs12-stroke-7', '#93C5FD', 10, 20, 180),
      cs12Stroke('svg-cs12-stroke-8', '#2563EB', 30, 15, 210),
    ],
  },
  // ---- Plan 2, video #5 Scene 13: "Get It · Price" (25.9-27.2s, 1.3s) ----
  // "Get it for " appears white; the price "$12.99/mo." types in
  // one rainbow colour per glyph, then settles to white. 1.4s
  // (0.1s hold past the 1.3s scene). Spec:
  // .reanimate/creator-studio/scene13-spec.md.
  {
    id: 'full-clone-get-it-price',
    name: 'Get It · Price',
    category: 'Full',
    movements: ['Type', 'Price', 'Rainbow'],
    duration: 1.4,
    thumbnailColor: '#F59E0B',
    badge: '1.4s · Editable',
    description: 'A headline appears, then the price types in rainbow colours and settles to white.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-cs13-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.4, speed: 1, animations: [] },
      // --- Paint strokes outro (Scene 12 end state, fade out 0-0.3s) ---
      { id: 'svg-cs13-stroke-1', type: 'svg', name: 'Paint Stroke (Outro)', svgXml: cs12StrokeSvg('o1', '#60A5FA'), boxW: 167, boxH: 33, color: '#60A5FA', accentColor: '#60A5FA', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 0, x: -30, y: -20, scale: 1, opacity: 0.15, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.3, speed: 1, animations: [
        { id: 'cs13-stroke-1-out', label: 'Stroke Fades Out', startTime: 0, endTime: 0.3, easing: 'linear', from: { x: -30, y: -20, scale: 1, opacity: 0.15 }, to: { x: -30, y: -20, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs13-stroke-2', type: 'svg', name: 'Paint Stroke (Outro)', svgXml: cs12StrokeSvg('o2', '#3B82F6'), boxW: 167, boxH: 33, color: '#3B82F6', accentColor: '#3B82F6', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 30, x: 10, y: -25, scale: 1, opacity: 0.15, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.3, speed: 1, animations: [
        { id: 'cs13-stroke-2-out', label: 'Stroke Fades Out', startTime: 0, endTime: 0.3, easing: 'linear', from: { x: 10, y: -25, scale: 1, opacity: 0.15 }, to: { x: 10, y: -25, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs13-stroke-3', type: 'svg', name: 'Paint Stroke (Outro)', svgXml: cs12StrokeSvg('o3', '#93C5FD'), boxW: 167, boxH: 33, color: '#93C5FD', accentColor: '#93C5FD', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 150, x: -10, y: 20, scale: 1, opacity: 0.15, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.3, speed: 1, animations: [
        { id: 'cs13-stroke-3-out', label: 'Stroke Fades Out', startTime: 0, endTime: 0.3, easing: 'linear', from: { x: -10, y: 20, scale: 1, opacity: 0.15 }, to: { x: -10, y: 20, scale: 1, opacity: 0 } },
      ] },
      { id: 'svg-cs13-stroke-4', type: 'svg', name: 'Paint Stroke (Outro)', svgXml: cs12StrokeSvg('o4', '#2563EB'), boxW: 167, boxH: 33, color: '#2563EB', accentColor: '#2563EB', overrideColor: false, strokeWidth: 1.2, animStyle: 'none', animation: 'none', rotation: 210, x: 30, y: 15, scale: 1, opacity: 0.15, behind: false, hidden: false, shadow: false, startTime: 0, duration: 0.3, speed: 1, animations: [
        { id: 'cs13-stroke-4-out', label: 'Stroke Fades Out', startTime: 0, endTime: 0.3, easing: 'linear', from: { x: 30, y: 15, scale: 1, opacity: 0.15 }, to: { x: 30, y: 15, scale: 1, opacity: 0 } },
      ] },
      // --- "Get it for " (white, appears 0-0.2s) ---
      cs13Letter('txt-cs13-g', 'G', '#FFFFFF', -29.5, 0, null, 0),
      cs13Letter('txt-cs13-e1', 'e', '#FFFFFF', -25, 0, null, 0),
      cs13Letter('txt-cs13-t1', 't', '#FFFFFF', -22, 0, null, 0),
      cs13Letter('txt-cs13-i1', 'i', '#FFFFFF', -18.4, 0, null, 0),
      cs13Letter('txt-cs13-t2', 't', '#FFFFFF', -16.6, 0, null, 0),
      cs13Letter('txt-cs13-f', 'f', '#FFFFFF', -12.7, 0, null, 0),
      cs13Letter('txt-cs13-o1', 'o', '#FFFFFF', -9.6, 0, null, 0),
      cs13Letter('txt-cs13-r', 'r', '#FFFFFF', -6.3, 0, null, 0),
      // --- Price, rainbow copies (type in 0.3-0.6, settle out 0.6-1.0) ---
      cs13Letter('txt-cs13-dollar-r', '$', '#EF4444', -1.4, 0.3, 0.6, 2),
      cs13Letter('txt-cs13-one-r', '1', '#F59E0B', 2.1, 0.33, 0.64, 2),
      cs13Letter('txt-cs13-two-r', '2', '#EAB308', 5.9, 0.36, 0.68, 2),
      cs13Letter('txt-cs13-dot1-r', '.', '#22C55E', 8.8, 0.39, 0.72, 2),
      cs13Letter('txt-cs13-nine1-r', '9', '#3B82F6', 11.8, 0.42, 0.76, 2),
      cs13Letter('txt-cs13-nine2-r', '9', '#A855F7', 16.3, 0.45, 0.8, 2),
      cs13Letter('txt-cs13-slash-r', '/', '#EC4899', 19.4, 0.48, 0.84, 2),
      cs13Letter('txt-cs13-m-r', 'm', '#EF4444', 23.4, 0.51, 0.88, 2),
      cs13Letter('txt-cs13-o2-r', 'o', '#F59E0B', 28.4, 0.54, 0.92, 2),
      cs13Letter('txt-cs13-dot2-r', '.', '#EAB308', 31, 0.57, 0.96, 2),
      // --- Price, white copies (crossfade in 0.6-1.0 over the rainbow) ---
      cs13Letter('txt-cs13-dollar-w', '$', '#FFFFFF', -1.4, 0.6, null, 0),
      cs13Letter('txt-cs13-one-w', '1', '#FFFFFF', 2.1, 0.64, null, 0),
      cs13Letter('txt-cs13-two-w', '2', '#FFFFFF', 5.9, 0.68, null, 0),
      cs13Letter('txt-cs13-dot1-w', '.', '#FFFFFF', 8.8, 0.72, null, 0),
      cs13Letter('txt-cs13-nine1-w', '9', '#FFFFFF', 11.8, 0.76, null, 0),
      cs13Letter('txt-cs13-nine2-w', '9', '#FFFFFF', 16.3, 0.8, null, 0),
      cs13Letter('txt-cs13-slash-w', '/', '#FFFFFF', 19.4, 0.84, null, 0),
      cs13Letter('txt-cs13-m-w', 'm', '#FFFFFF', 23.4, 0.88, null, 0),
      cs13Letter('txt-cs13-o2-w', 'o', '#FFFFFF', 28.4, 0.92, null, 0),
      cs13Letter('txt-cs13-dot2-w', '.', '#FFFFFF', 31, 0.96, null, 0),
    ],
  },
  // ---- Plan 2, video #5 Scene 14: "App Stack · Lockup" (27.3-29.9s, 2.6s) ----
  // The app stack cascades in (four generic DemoPage apps, the
  // middle row the largest), then resolves into the final lockup
  // (the white circle mark + "Creator Studio", exactly Scene 1's
  // lockup). 2.7s (0.1s hold past the 2.6s scene). Spec:
  // .reanimate/creator-studio/scene14-spec.md.
  {
    id: 'full-clone-app-stack-lockup',
    name: 'App Stack · Lockup',
    category: 'Full',
    movements: ['Slide', 'Stack', 'Lockup'],
    duration: 2.7,
    thumbnailColor: '#A855F7',
    badge: '2.7s · Editable',
    description: 'A stack of apps cascades in, then resolves into the product lockup.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-cs14-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 2.7, speed: 1, animations: [] },
      // --- "Get it" line outro (fades out 0-0.2s) ---
      makeTextOv({ id: 'txt-cs14-getit-out', name: 'Get It (Outro)', text: 'Get it for $12.99/mo.', fontSize: 132, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 0.75, y: 0.3, opacity: 1, startTime: 0, duration: 0.2, animations: [
        { id: 'cs14-getit-out', label: 'Fades Out', startTime: 0, endTime: 0.2, easing: 'linear', from: { x: 0.75, y: 0.3, scale: 1, opacity: 1 }, to: { x: 0.75, y: 0.3, scale: 1, opacity: 0 } },
      ] }),
      // --- App stack (slides in staggered 0-1.2s, fades out 1.5-1.7s) ---
      ...cs14AppRow('svg-cs14-clip', 'play', 'Clip Studio', '#A855F7', 100, 111, -18, 0, 5),
      ...cs14AppRow('svg-cs14-motion', 'wave', 'Motion', '#A855F7', 120, 111, -6, 0.3, -1),
      ...cs14AppRow('svg-cs14-pixel', 'layers', 'Pixel Studio', '#FD003C', 150, 139, 6, 0.6, 16),
      ...cs14AppRow('svg-cs14-page', 'pencil', 'Page Flow', '#F97316', 100, 111, 18, 0.9, 2),
      // --- Final lockup (settles in 1.7-2.2s, holds to 2.7s) ---
      // The white circle mark + "Creator Studio", exactly Scene 1's lockup.
      { id: 'shp-cs14-mark', type: 'shape', name: 'Lockup Mark', shapeId: 'circle', boxW: 64, boxH: 64, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: -28, y: -1.5, scale: 1, opacity: 0, behind: false, hidden: false, shadow: false, startTime: 1.7, duration: 1, speed: 1, animations: [
        { id: 'cs14-mark-in', label: 'Settle In', startTime: 1.7, endTime: 2.2, easing: 'outQuint', from: { x: -28, y: -1.5, scale: 1.4, opacity: 0, blur: 4 }, to: { x: -28, y: -1.5, scale: 1, opacity: 1, blur: 0 } },
      ] },
      makeTextOv({ id: 'txt-cs14-lockup', name: 'Lockup · Creator Studio', text: 'Creator Studio', fontSize: 118, fontWeight: 600, color: '#FFFFFF', autoContrast: false, x: 3, y: -1.5, opacity: 0, startTime: 1.7, duration: 1, animations: [
        { id: 'cs14-lockup-in', label: 'Settle In', startTime: 1.7, endTime: 2.2, easing: 'outQuint', from: { x: 3, y: -1.5, scale: 1.12, opacity: 0, blur: 8 }, to: { x: 3, y: -1.5, scale: 1, opacity: 1, blur: 0 } },
      ] }),
    ],
  },
  // ---- Plan 2, video #6 Scene 1: "Case Corner · LED Pulse" (0.0-1.2s, 1.3s) ----
  // A dark metal earbuds case, corner view, fills the frame; the LED
  // pill on the front face stays lit while the whole case drifts
  // right +2.7% (measured: top edge highlight (586,160) -> (620,160)
  // over 1.2s, linear). Spec: .reanimate/nothing-ear/scene1-spec.md.
  {
    id: 'full-clone-case-corner-led',
    name: 'Case Corner · LED Pulse',
    category: 'Full',
    movements: ['Drift', 'LED', 'Product'],
    duration: 1.3,
    thumbnailColor: '#6B7280',
    badge: '1.3s · Editable',
    description: 'A metal earbuds case fills the frame, LED lit, drifting slowly right.',
    overlays: [
      // --- Black background (covers the base slide) ---
      { id: 'shp-ne1-bg', type: 'shape', name: 'Background · Black', shapeId: 'sharp-rect', boxW: 1778, boxH: 1000, fillColor: '#000000', fillOpacity: 100, strokeColor: '#000000', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [] },
      // --- Case body (full-frame SVG; drifts right 0-1.2s) ---
      { id: 'svg-ne1-case', type: 'svg', name: 'Case · Corner', svgXml: ne1CaseSvg(), boxW: 1778, boxH: 1000, color: '#484D53', accentColor: '#484D53', overrideColor: false, strokeWidth: 0.1, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [
        { id: 'ne1-case-drift', label: 'Drifts Right', startTime: 0, endTime: 1.2, easing: 'linear', from: { x: 0, y: 0, scale: 1, opacity: 1 }, to: { x: 2.7, y: 0, scale: 1, opacity: 1 } },
      ] },
      // --- LED pill (separate overlay: position/size/colour editable) ---
      { id: 'shp-ne1-led', type: 'shape', name: 'LED · Front Pill', shapeId: 'pill', boxW: 28, boxH: 118, fillColor: '#C9CED3', fillOpacity: 100, strokeColor: '#C9CED3', strokeWidth: 0, cornerRadius: 0, rotation: 0, animStyle: 'none', animation: 'none', x: 8.2, y: 17.8, scale: 1, opacity: 0.9, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [
        { id: 'ne1-led-drift', label: 'Drifts Right', startTime: 0, endTime: 1.2, easing: 'linear', from: { x: 8.2, y: 17.8, scale: 1, opacity: 0.9 }, to: { x: 10.9, y: 17.8, scale: 1, opacity: 0.9 } },
      ] },
      // --- Brand mark (genericised dotted "NOTE"; editable text) ---
      makeTextOv({ id: 'txt-ne1-brand', name: 'Brand · NOTE', text: 'N O T E', fontSize: 56, fontWeight: 600, color: '#1F2225', letterSpacing: 10, autoContrast: false, rotation: -10, x: 1.6, y: -39.6, opacity: 1, startTime: 0, duration: 1.3, animations: [
        { id: 'ne1-brand-drift', label: 'Drifts Right', startTime: 0, endTime: 1.2, easing: 'linear', from: { x: 1.6, y: -39.6, scale: 1, opacity: 1 }, to: { x: 4.3, y: -39.6, scale: 1, opacity: 1 } },
      ] }),
    ],
  },
  // ---- Plan 2, video #6 Scene 2: "Case Edge · LED Strip" (1.3-2.5s, 1.3s) ----
  // Close-up of the case edge: two vertical brushed-metal panels
  // with a dark seam; the camera is locked (measured: seam/edges
  // constant) and the 3-dot LED strip fades out (measured: strip
  // mean 169 -> 97). Spec: .reanimate/nothing-ear/scene2-spec.md.
  {
    id: 'full-clone-case-edge-led-strip',
    name: 'Case Edge · LED Strip',
    category: 'Full',
    movements: ['Fade', 'LED', 'Product'],
    duration: 1.3,
    thumbnailColor: '#9CA3AF',
    badge: '1.3s · Editable',
    description: 'Brushed-metal case edge, camera locked, as the LED strip fades out.',
    overlays: [
      // --- Background gradient (black top -> grey floor) ---
      { id: 'svg-ne2-bg', type: 'svg', name: 'Background · Gradient', svgXml: ne2BgSvg(), boxW: 1778, boxH: 1000, color: '#000000', accentColor: '#000000', overrideColor: false, strokeWidth: 0.1, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [] },
      // --- Panels (static; measured zero drift) ---
      { id: 'svg-ne2-panels', type: 'svg', name: 'Case · Edge Panels', svgXml: ne2PanelsSvg(), boxW: 1778, boxH: 1000, color: '#4A4E54', accentColor: '#4A4E54', overrideColor: false, strokeWidth: 0.1, animStyle: 'none', animation: 'none', rotation: 0, x: 0, y: 0, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [] },
      // --- LED dots (separate overlays; fade out 0-1.2s, inCubic) ---
      { id: 'shp-ne2-led-1', type: 'shape', name: 'LED Dot 1', shapeId: 'sharp-rect', boxW: 49, boxH: 56, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none', animation: 'none', x: -14.7, y: -13.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [
        { id: 'ne2-led-1-fade', label: 'Fades Out', startTime: 0, endTime: 1.2, easing: 'inCubic', from: { x: -14.7, y: -13.2, scale: 1, opacity: 1 }, to: { x: -14.7, y: -13.2, scale: 1, opacity: 0.5 } },
      ] },
      { id: 'shp-ne2-led-2', type: 'shape', name: 'LED Dot 2', shapeId: 'sharp-rect', boxW: 49, boxH: 56, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none', animation: 'none', x: -11.2, y: -13.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [
        { id: 'ne2-led-2-fade', label: 'Fades Out', startTime: 0, endTime: 1.2, easing: 'inCubic', from: { x: -11.2, y: -13.2, scale: 1, opacity: 1 }, to: { x: -11.2, y: -13.2, scale: 1, opacity: 0.5 } },
      ] },
      { id: 'shp-ne2-led-3', type: 'shape', name: 'LED Dot 3', shapeId: 'sharp-rect', boxW: 49, boxH: 56, fillColor: '#FFFFFF', fillOpacity: 100, strokeColor: '#FFFFFF', strokeWidth: 0, cornerRadius: 12, rotation: 0, animStyle: 'none', animation: 'none', x: -8, y: -13.2, scale: 1, opacity: 1, behind: false, hidden: false, shadow: false, startTime: 0, duration: 1.3, speed: 1, animations: [
        { id: 'ne2-led-3-fade', label: 'Fades Out', startTime: 0, endTime: 1.2, easing: 'inCubic', from: { x: -8, y: -13.2, scale: 1, opacity: 1 }, to: { x: -8, y: -13.2, scale: 1, opacity: 0.5 } },
      ] },
    ],
  },
];

export const ALL_TEMPLATES = [...CLIP_TEMPLATES, ...FULL_TEMPLATES];
