/**
 * LvnRotate v4.0 Cinema Director-of-Photography (DoP) Camera Optics Engine
 * Real optical focal-length FOV animation (18mm–135mm), physical Dolly Zoom (Vertigo)
 * trigonometric subject-lock compensation, Bullet Time 180°, Crash Zoom, Whip Pan,
 * FPV Drone Dive, Push Through Glass, Crane/Jib, Robot Arm, and organic Handheld micro-shake.
 */

/**
 * Converts 35mm full-frame equivalent focal length (mm) to vertical FOV (degrees).
 * Standard 35mm vertical sensor height = 24mm.
 */
export function focalMmToFovDeg(focalMm = 39) {
  const safeMm = Math.max(14, Math.min(180, Number(focalMm) || 39));
  return (2 * Math.atan(24 / (2 * safeMm)) * 180) / Math.PI;
}

export function fovDegToFocalMm(fovDeg = 34) {
  const safeFov = Math.max(10, Math.min(95, Number(fovDeg) || 34));
  return 24 / (2 * Math.tan(((safeFov * Math.PI) / 180) / 2));
}

/**
 * Exact Vertigo / Dolly Zoom trigonometric distance solver:
 * Keeps apparent angular height of the subject constant while FOV widens or narrows!
 *   d2 = d1 * tan(fov1 / 2) / tan(fov2 / 2)
 */
export function computeDollyZoomPosZ(basePosZ, baseFovDeg, targetFovDeg) {
  const rad1 = ((Math.max(12, Math.min(90, baseFovDeg)) * Math.PI) / 180) * 0.5;
  const rad2 = ((Math.max(12, Math.min(90, targetFovDeg)) * Math.PI) / 180) * 0.5;
  return Math.max(2.8, basePosZ * (Math.tan(rad1) / Math.tan(rad2)));
}

/**
 * Organic multi-harmonic handheld camera micro-breathing (deterministic for export!)
 */
export function computeHandheldOffset(time = 0, intensity = 0) {
  const amt = Math.max(0, Math.min(1, Number(intensity) || 0));
  if (amt <= 0.001) return { dx: 0, dy: 0, drz: 0 };
  const dx = (Math.sin(time * 2.13) * 0.6 + Math.sin(time * 5.47 + 1.2) * 0.4) * 0.14 * amt;
  const dy = (Math.cos(time * 1.87 + 0.4) * 0.65 + Math.sin(time * 4.91 + 2.3) * 0.35) * 0.11 * amt;
  const drz = (Math.sin(time * 1.41 + 0.9) * 0.7 + Math.cos(time * 3.83) * 0.3) * 1.15 * amt;
  return { dx, dy, drz };
}

const VERTIGO_START_FOV = 22;
const VERTIGO_END_FOV = 56;
const VERTIGO_BASE_Z = 9.4;

export const DOP_CAMERA_PRESETS = [
  {
    id: 'dop-dolly-zoom',
    name: 'Dolly Zoom (Vertigo)',
    badge: 'Optics',
    lens: '62→22mm',
    description: 'Widens focal FOV while dollying forward—locks device size as 3D depth warps!',
    clips: (dur) => [
      {
        label: 'Vertigo Dolly Zoom',
        startTime: 0.1,
        endTime: Math.max(1.4, dur * 0.85),
        easing: 'inOutCubic',
        from: {
          posX: 0,
          posY: 0,
          posZ: computeDollyZoomPosZ(VERTIGO_BASE_Z, 34, VERTIGO_START_FOV),
          rotX: 6,
          rotY: -12,
          rotZ: 0,
          fov: VERTIGO_START_FOV,
          handheld: 0.08,
        },
        to: {
          posX: 0,
          posY: 0,
          posZ: computeDollyZoomPosZ(VERTIGO_BASE_Z, 34, VERTIGO_END_FOV),
          rotX: 2,
          rotY: 8,
          rotZ: 0,
          fov: VERTIGO_END_FOV,
          handheld: 0.12,
        },
      },
    ],
  },
  {
    id: 'dop-bullet-time',
    name: 'Bullet Time 180°',
    badge: 'Viral',
    lens: '35mm',
    description: 'High-drama orbital freeze sweep with cinematic Dutch roll banking.',
    clips: (dur) => [
      {
        label: 'Bullet Time Sweep',
        startTime: 0,
        endTime: Math.max(1.4, dur * 0.9),
        easing: 'outQuint',
        from: { posX: -0.4, posY: 0.1, posZ: 10.2, rotX: 14, rotY: -78, rotZ: -5.5, fov: 36, handheld: 0 },
        to: { posX: 0.2, posY: -0.05, posZ: 8.8, rotX: 6, rotY: 54, rotZ: 3.5, fov: 32, handheld: 0.06 },
      },
    ],
  },
  {
    id: 'dop-crash-zoom',
    name: 'Crash Zoom Punch',
    badge: 'Impact',
    lens: '24→85mm',
    description: 'Blinding exponential focal snap straight into the hero frame.',
    clips: (dur) => [
      {
        label: 'Crash Zoom Snap',
        startTime: 0.06,
        endTime: Math.min(0.65, dur * 0.3),
        easing: 'outExpo',
        from: { posX: 0, posY: 0, posZ: 14.5, rotX: 16, rotY: -18, rotZ: -4, fov: 50, handheld: 0 },
        to: { posX: 0, posY: 0, posZ: 8.6, rotX: 3, rotY: 4, rotZ: 0, fov: 26, handheld: 0.18 },
      },
      {
        label: 'Micro Creep Settle',
        startTime: Math.min(0.65, dur * 0.3),
        endTime: dur,
        easing: 'outSine',
        from: { posX: 0, posY: 0, posZ: 8.6, rotX: 3, rotY: 4, rotZ: 0, fov: 26, handheld: 0.12 },
        to: { posX: 0, posY: 0, posZ: 8.1, rotX: 5, rotY: 10, rotZ: 0, fov: 28, handheld: 0.05 },
      },
    ],
  },
  {
    id: 'dop-whip-pan',
    name: 'Whip Pan Snap',
    badge: 'Cut',
    lens: '38mm',
    description: 'High-velocity rotational yaw whip settling cleanly on hero angle.',
    clips: (dur) => [
      {
        label: 'Whip Entry',
        startTime: 0,
        endTime: Math.min(0.75, dur * 0.34),
        easing: 'outExpo',
        from: { posX: 2.2, posY: 0, posZ: 11.2, rotX: 4, rotY: -115, rotZ: 6, fov: 44, handheld: 0 },
        to: { posX: 0, posY: 0, posZ: 9.2, rotX: 5, rotY: 8, rotZ: 0, fov: 34, handheld: 0.08 },
      },
      {
        label: 'Drift Hold',
        startTime: Math.min(0.75, dur * 0.34),
        endTime: dur,
        easing: 'linear',
        from: { posX: 0, posY: 0, posZ: 9.2, rotX: 5, rotY: 8, rotZ: 0, fov: 34, handheld: 0.06 },
        to: { posX: 0, posY: 0, posZ: 8.7, rotX: 7, rotY: 16, rotZ: 0, fov: 33, handheld: 0.04 },
      },
    ],
  },
  {
    id: 'dop-fpv-dive',
    name: 'FPV Drone Dive',
    badge: 'Action',
    lens: '20mm',
    description: 'Wide-angle swooping bank dive pulling cleanly up into hero framing.',
    clips: (dur) => [
      {
        label: 'FPV Banking Dive',
        startTime: 0,
        endTime: Math.max(1.2, dur * 0.65),
        easing: 'outQuart',
        from: { posX: -1.8, posY: 2.4, posZ: 15.2, rotX: 38, rotY: -46, rotZ: -16, fov: 56, handheld: 0.14 },
        to: { posX: 0, posY: 0, posZ: 9.2, rotX: 6, rotY: 10, rotZ: 0, fov: 34, handheld: 0.06 },
      },
    ],
  },
  {
    id: 'dop-push-glass',
    name: 'Push Through Glass',
    badge: 'Smooth',
    lens: '50mm',
    description: 'Silky telephoto glide pushing forward toward crisp display clarity.',
    clips: (dur) => [
      {
        label: 'Telephoto Push-In',
        startTime: 0,
        endTime: dur,
        easing: 'inOutCubic',
        from: { posX: 0, posY: -0.1, posZ: 12.6, rotX: 8, rotY: -10, rotZ: 0, fov: 28, handheld: 0 },
        to: { posX: 0, posY: 0.05, posZ: 7.4, rotX: 2, rotY: 6, rotZ: 0, fov: 30, handheld: 0 },
      },
    ],
  },
  {
    id: 'dop-crane-reveal',
    name: 'Crane / Jib Rise',
    badge: 'Cinema',
    lens: '35mm',
    description: 'Low-angle hero elevation rising into a commanding studio overview.',
    clips: (dur) => [
      {
        label: 'Crane Elevation',
        startTime: 0,
        endTime: Math.max(1.6, dur * 0.9),
        easing: 'outQuart',
        from: { posX: 0, posY: -1.6, posZ: 10.6, rotX: -24, rotY: -18, rotZ: 0, fov: 36, handheld: 0 },
        to: { posX: 0, posY: 0.3, posZ: 9.4, rotX: 16, rotY: 14, rotZ: 0, fov: 34, handheld: 0 },
      },
    ],
  },
  {
    id: 'dop-robot-arm',
    name: 'Robot Arm Arc',
    badge: 'Studio',
    lens: '45mm',
    description: 'Precision motion-control cinema rig sweep with crisp mechanical settle.',
    clips: (dur) => [
      {
        label: 'Bolt Arm Sweep',
        startTime: 0,
        endTime: Math.max(1.2, dur * 0.72),
        easing: 'custom',
        bezier: [0.85, 0.0, 0.15, 1.0],
        from: { posX: 0.9, posY: 0.5, posZ: 11.4, rotX: 18, rotY: -36, rotZ: -3, fov: 32, handheld: 0 },
        to: { posX: 0, posY: 0, posZ: 9.0, rotX: 6, rotY: 14, rotZ: 0, fov: 32, handheld: 0 },
      },
    ],
  },
  {
    id: 'dop-orbit-360',
    name: '360° Showcase Orbit',
    badge: 'Loop',
    lens: '38mm',
    description: 'Full seamless orbital turntable showcasing front, bevel, and depth.',
    clips: (dur) => [
      {
        label: 'Full 360 Orbit',
        startTime: 0,
        endTime: dur,
        easing: 'inOutSine',
        from: { posX: 0, posY: 0, posZ: 9.8, rotX: 10, rotY: -180, rotZ: 0, fov: 34, handheld: 0 },
        to: { posX: 0, posY: 0, posZ: 9.8, rotX: 10, rotY: 180, rotZ: 0, fov: 34, handheld: 0 },
      },
    ],
  },
  {
    id: 'dop-handheld',
    name: 'Handheld Cinema',
    badge: 'Organic',
    lens: '50mm',
    description: 'Subtle natural documentary breathing with warm telephoto compression.',
    clips: (dur) => [
      {
        label: 'Handheld Drift',
        startTime: 0,
        endTime: dur,
        easing: 'inOutSine',
        from: { posX: -0.15, posY: 0.05, posZ: 9.4, rotX: 5, rotY: -10, rotZ: -1, fov: 28, handheld: 0.55 },
        to: { posX: 0.15, posY: -0.05, posZ: 8.8, rotX: 7, rotY: 10, rotZ: 1, fov: 28, handheld: 0.55 },
      },
    ],
  },
  {
    id: 'dop-macro-glint',
    name: 'Macro Corner Glint',
    badge: 'Luxury',
    lens: '85mm',
    description: 'Tight 85mm specular edge glide pulling back into full product beauty.',
    clips: (dur) => [
      {
        label: 'Macro Specular Pull',
        startTime: 0,
        endTime: Math.max(1.5, dur * 0.85),
        easing: 'outQuart',
        from: { posX: -1.1, posY: 0.8, posZ: 5.8, rotX: 28, rotY: -42, rotZ: -6, fov: 22, handheld: 0 },
        to: { posX: 0, posY: 0, posZ: 9.5, rotX: 8, rotY: 12, rotZ: 0, fov: 34, handheld: 0 },
      },
    ],
  },
  {
    id: 'dop-rack-focus',
    name: 'Snap Rack Focus',
    badge: 'Focus',
    lens: '70mm',
    description: 'Shallow-lens telephoto settle snapping attention onto the UI focal point.',
    clips: (dur) => [
      {
        label: 'Rack Focus Glider',
        startTime: 0,
        endTime: Math.max(1.4, dur * 0.78),
        easing: 'outExpo',
        from: { posX: 0.4, posY: -0.2, posZ: 11.8, rotX: -8, rotY: 22, rotZ: 2, fov: 24, handheld: 0.06 },
        to: { posX: 0, posY: 0, posZ: 8.8, rotX: 4, rotY: -6, rotZ: 0, fov: 30, handheld: 0.04 },
      },
    ],
  },
];

export const DOP_PRESET_MAP = Object.fromEntries(DOP_CAMERA_PRESETS.map((p) => [p.id, p]));

export function buildDopCameraClips(presetId, duration = 4.0, makeIdFn = (p) => `${p}-${Math.random().toString(36).slice(2, 7)}`) {
  const preset = DOP_PRESET_MAP[presetId] || DOP_CAMERA_PRESETS[0];
  return preset.clips(Math.max(1.2, duration)).map((c) => ({
    ...c,
    id: makeIdFn('dop'),
  }));
}
