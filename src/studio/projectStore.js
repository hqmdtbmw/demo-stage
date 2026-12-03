import db from '../data/db.json';
import { ALL_TEMPLATES, ANIMATION_PRESETS } from '../data/templatesCatalog';
import { MULTI_DEVICE_PRESETS } from '../data/shotsPresets';
import { DEFAULT_BRAND_KITS } from './brandKitStore';
import { buildDopCameraClips } from './dopCameraPresets';
import { MOTION_RECIPE_MAP } from '../data/motionRecipesCatalog';
import { buildProjectDesignSystem } from '../data/designSystemsRegistry';

const LS_KEY = 'lvnrotate_v2_unified_store';

export function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

export function makeId(prefix = 'id') {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function normalizeSlide(raw = {}) {
  return {
    id: raw.id || makeId('slide'),
    title: raw.title || 'Slide 1',
    duration: raw.duration || 4.0,
    transition: {
      type: 'crossfade',
      duration: 0.45,
      ...(raw.transition || {}),
    },
    background: {
      type: 'color',
      color: '#FFFFFF',
      fade: false,
      surfaceId: 'pure-white',
      wallpaperId: 'shots-coral-violet',
      customImageUrl: null,
      customVideoUrl: null,
      exportTransparent: false,
      noiseType: 'none',
      noiseIntensity: 0,
      bgBlur: 0,
      bgBrightness: 100,
      bgContrast: 100,
      ...(raw.background || {}),
    },
    environment: {
      mode: 'preset',
      presetId: 'studio',
      intensity: 1.08,
      rotation: 20,
      ...(raw.environment || {}),
    },
    vfx: {
      type: 'none',
      intensity: 50,
      ...(raw.vfx || {}),
    },
    sceneStyle: raw.sceneStyle || 'none',
    watermark: {
      enabled: false,
      text: 'LvnRotate',
      style: 'glass',
      tone: 'light',
      position: 'bottom-right',
      size: 75,
      inset: 5,
      ...(raw.watermark || {}),
    },
    camera: {
      posX: 0,
      posY: 0,
      posZ: 9.6,
      rotX: 0,
      rotY: 0,
      rotZ: 0,
      fov: 34,
      handheld: 0,
      offsetX: 0,
      offsetY: 0,
      offsetZ: 0,
      dof: false,
      ...(raw.camera || {}),
    },
    spaceType3D: {
      enabled: false,
      style: 'none',
      text: 'LVNROTATE • KINETIC STUDIO • ',
      color: '#38bdf8',
      opacity: 0.55,
      speed: 0.6,
      ...(raw.spaceType3D || {}),
    },
    cameraAnimations: Array.isArray(raw.cameraAnimations) ? raw.cameraAnimations : [],
    screenZooms: Array.isArray(raw.screenZooms) ? raw.screenZooms : [],
    markers: Array.isArray(raw.markers) ? raw.markers : [],
    hideDevices: Boolean(raw.hideDevices),
    devices: raw.hideDevices
      ? []
      : Array.isArray(raw.devices) && raw.devices.length > 0
        ? raw.devices
        : [createDefaultDeviceInstance('screenshot', 0)],
    overlays: Array.isArray(raw.overlays) ? raw.overlays : [],
    audioTracks: Array.isArray(raw.audioTracks) ? raw.audioTracks : [],
  };
}

export function normalizeProject(raw = {}) {
  const slides =
    Array.isArray(raw.slides) && raw.slides.length > 0
      ? raw.slides.map((s) => normalizeSlide(s))
      : [normalizeSlide(raw)];

  const activeSlideId = slides.some((s) => s.id === raw.activeSlideId) ? raw.activeSlideId : slides[0].id;
  const designSystem = buildProjectDesignSystem(raw.designSystem?.systemId || 'minimal-flat', raw.designSystem || {});
  return {
    id: raw.id || makeId('proj'),
    name: raw.name || 'Untitled Shot',
    templateId: raw.templateId || null,
    updatedAt: raw.updatedAt || Date.now(),
    mode: raw.mode === 'timeline' || raw.mode === 'video' ? 'timeline' : 'mockup',
    aspectRatio: raw.aspectRatio || 'screen-4-3',
    customWidth: raw.customWidth || 1600,
    customHeight: raw.customHeight || 1200,
    autoSfx: raw.autoSfx !== false,
    designSystem,
    motionBlur: {
      enabled: false,
      shutterAngle: 180,
      samples: 3,
      ...(raw.motionBlur || {}),
    },
    slides,
    activeSlideId,
  };
}

export function createDefaultDeviceInstance(deviceId = 'screenshot', existingCount = 0, designSystem = null) {
  const spec = db.devices.find((d) => d.id === deviceId) || db.devices[0];
  const ds = designSystem || buildProjectDesignSystem('minimal-flat');
  const radius = ds.cornerStyle === 'sharp' ? 0 : ds.cornerStyle === 'crisp' ? 8 : 20;
  return {
    uid: makeId('dev'),
    deviceId: spec.id,
    caseColor: spec.defaultColor || '#1d1d1f',
    screenshotStyle: spec.isScreenshot ? 'border' : 'default',
    borderRadius: radius,
    strokeWidth: ds.strokeDefaults?.width ?? 1,
    strokeColor: ds.palette?.strokeColor || '#E4E4E7',
    browserStyle: ds.palette?.canvasBg === '#090B10' || ds.palette?.canvasBg === '#0A0A0B' ? 'arc-dark' : 'safari-light',
    browserUrl: ds.websiteUrl || 'lvnrotate.studio',
    windowScale: 1.0,
    screenPreset: existingCount === 0 ? 'saas-dash' : 'fintech',
    screenBrandText: ds.brandName || 'LvnRotate',
    landscape: false,
    // v5.0 STRICT ZERO-SHADOW & ZERO-GLARE DEFAULTS
    shadowIntensity: 0,
    reflectionIntensity: 0,
    shadowPreset: 'none',
    shadowWeight: 0,
    shadowPos: { x: 0, y: 0, z: 0, wScale: 1, hScale: 1 },
    position: { x: existingCount === 0 ? 0 : existingCount * 3.4, y: spec.type === 'Laptop' ? -0.25 : 0, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    scale: { x: 1, y: 1, z: 1 },
    lidAngle: 108,
    animations: [],
  };
}

export function createBlankShotProject(designSystemConfig = null) {
  const ds = buildProjectDesignSystem(designSystemConfig?.systemId || 'minimal-flat', designSystemConfig || {});
  const slide = normalizeSlide({
    title: 'Slide 1',
    duration: 4.0,
    background: {
      type: ds.background?.type || 'color',
      color: ds.palette?.canvasBg || '#FFFFFF',
      fade: false,
      surfaceId: ds.background?.surfaceId || 'pure-white',
      shaderId: ds.background?.shaderId || 'shader-aurora-silk',
    },
    camera: { posX: 0, posY: 0, posZ: 9.8, rotX: 0, rotY: 0, rotZ: 0, fov: 34, handheld: 0 },
    cameraAnimations: [],
    devices: [createDefaultDeviceInstance('screenshot', 0, ds)],
  });
  return normalizeProject({
    id: makeId('proj'),
    name: ds.brandName && ds.brandName !== 'My Project' ? `${ds.brandName} Demo` : 'Minimal Shot',
    mode: 'mockup',
    aspectRatio: 'screen-4-3',
    designSystem: ds,
    slides: [slide],
    activeSlideId: slide.id,
  });
}

export function createSlidePreset(kind = 'mockup', designSystem = null) {
  const ds = buildProjectDesignSystem(designSystem?.systemId || 'minimal-flat', designSystem || {});
  const flatBg = ds.background
    ? { ...ds.background }
    : { type: 'color', color: ds.palette?.canvasBg || '#FFFFFF', surfaceId: 'pure-white', fade: false };

  if (kind === 'blank') {
    return normalizeSlide({
      title: 'Blank Slide',
      background: flatBg,
      hideDevices: true,
      devices: [],
      camera: { posX: 0, posY: 0, posZ: 9.6, rotX: 0, rotY: 0, rotZ: 0 },
      overlays: [],
    });
  }
  if (kind === 'text') {
    return normalizeSlide({
      title: 'Title Slide',
      background: flatBg,
      devices: [{ ...createDefaultDeviceInstance('iphone-18-pro', 0, ds), shadowPreset: 'none', shadowWeight: 0, shadowIntensity: 0 }],
      camera: { posX: 0, posY: 0, posZ: 11.4, rotX: 12, rotY: -22, rotZ: 0 },
      overlays: [
        createDefaultTextOverlay(0.2, 4.0, {
          text: 'INTRODUCING\nDEMOPAGE',
          fontFamily: ds.typography?.headingFont || 'Archivo',
          fontSize: 138,
          fontWeight: 800,
          color: ds.palette?.ink || '#09090B',
          shadow: false,
          behind: true,
        }),
      ],
    });
  }
  if (kind === 'mockup-text') {
    return normalizeSlide({
      title: 'Feature Slide',
      background: flatBg,
      devices: [
        {
          ...createDefaultDeviceInstance('iphone-18-pro', 0, ds),
          screenPreset: 'fintech',
          shadowPreset: 'none',
          shadowWeight: 0,
          shadowIntensity: 0,
          position: { x: 1.55, y: 0, z: 0 },
          rotation: { x: 0, y: -16, z: 0 },
        },
      ],
      camera: { posX: 0, posY: 0, posZ: 9.6, rotX: 4, rotY: 0, rotZ: 0 },
      overlays: [
        createDefaultTextOverlay(0.15, 4.0, {
          text: 'Designed for\nmodern teams.',
          fontFamily: ds.typography?.headingFont || 'Inter',
          fontSize: 82,
          fontWeight: 800,
          color: ds.palette?.ink || '#09090B',
          shadow: false,
          align: 'left',
          x: -22,
          y: 0,
        }),
      ],
    });
  }
  return normalizeSlide({
    title: 'Mockup Slide',
    background: flatBg,
    devices: [{ ...createDefaultDeviceInstance('browser', 0, ds), shadowPreset: 'none', shadowWeight: 0, shadowIntensity: 0 }],
    camera: { posX: 0, posY: 0, posZ: 10.6, rotX: 0, rotY: 0, rotZ: 0 },
  });
}

/**
 * Ported from demo-stage: Clean JSON Export & Import (supports DemoPage projects and demo-stage .json files!)
 */
export function exportProjectJson(project) {
  return JSON.stringify(
    {
      schema: 'demo-page-v1',
      exportedAt: new Date().toISOString(),
      project: cloneDeep(project),
    },
    null,
    2
  );
}

export function importProjectJson(rawInput) {
  const parsed = typeof rawInput === 'string' ? JSON.parse(rawInput) : rawInput;
  if (!parsed || typeof parsed !== 'object') throw new Error('Invalid JSON project');
  // 1. Native DemoPage project envelope
  if (parsed.project && Array.isArray(parsed.project.slides)) {
    const p = normalizeProject({ ...parsed.project, id: makeId('proj'), updatedAt: Date.now() });
    return p;
  }
  // 2. Direct DemoPage project object
  if (Array.isArray(parsed.slides)) {
    return normalizeProject({ ...parsed, id: makeId('proj'), updatedAt: Date.now() });
  }
  // 3. demo-stage JSON format (scenes[], stage, entrance, appName, tagline)
  if (Array.isArray(parsed.scenes)) {
    const ds = buildProjectDesignSystem('minimal-flat', { brandName: parsed.appName || 'DemoPage' });
    const bgColor = parsed.stage?.kind === 'solid' && parsed.stage?.value ? parsed.stage.value : '#FFFFFF';
    const slides = parsed.scenes.map((sc, idx) =>
      normalizeSlide({
        title: sc.caption || `Scene ${idx + 1}`,
        duration: Number(sc.duration) || 3.5,
        background: { type: 'color', color: bgColor, surfaceId: 'pure-white', fade: false },
        devices: [
          {
            ...createDefaultDeviceInstance('iphone-18-pro', 0, ds),
            customScreenUrl: sc.src || null,
            customScreenType: sc.src ? 'image' : null,
            shadowPreset: 'none',
            shadowWeight: 0,
            shadowIntensity: 0,
          },
        ],
        overlays: sc.caption
          ? [createDefaultTextOverlay(0.15, Number(sc.duration) || 3.5, { text: sc.caption, color: '#09090B', shadow: false })]
          : [],
      })
    );
    return normalizeProject({
      id: makeId('proj'),
      name: parsed.appName ? `${parsed.appName} Demo` : 'Imported Demo',
      mode: 'timeline',
      designSystem: ds,
      slides: slides.length ? slides : [createSlidePreset('mockup', ds)],
      updatedAt: Date.now(),
    });
  }
  throw new Error('Unrecognized project JSON format');
}

export function createProjectFromTemplate(templateId, forceMode = null) {
  const tpl = ALL_TEMPLATES.find((t) => t.id === templateId) || ALL_TEMPLATES[0];
  const copy = cloneDeep(tpl);
  const slides =
    Array.isArray(copy.slides) && copy.slides.length > 0
      ? copy.slides.map((s, idx) =>
          normalizeSlide({
            title: s.title || `Slide ${idx + 1}`,
            duration: s.duration || 4.0,
            background: s.background || copy.background,
            environment: s.environment || copy.environment,
            camera: s.camera || copy.camera,
            cameraAnimations: s.cameraAnimations || [],
            devices: s.devices || [],
            overlays: s.overlays || [],
          })
        )
      : [
          normalizeSlide({
            title: 'Slide 1',
            duration: copy.duration || 4.0,
            background: copy.background,
            environment: copy.environment,
            camera: copy.camera,
            cameraAnimations: copy.cameraAnimations,
            devices: copy.devices,
            overlays: copy.overlays,
          }),
        ];
  return normalizeProject({
    id: makeId('proj'),
    name: copy.name,
    templateId: copy.id,
    updatedAt: Date.now(),
    mode:
      forceMode ||
      (slides.length > 1 || (copy.cameraAnimations?.length || 0) > 0 || copy.category === 'Full'
        ? 'timeline'
        : 'mockup'),
    aspectRatio: copy.aspectRatio || 'screen-4-3',
    slides,
    activeSlideId: slides[0].id,
  });
}

export function createProjectFromDevice(deviceId) {
  const spec = db.devices.find((d) => d.id === deviceId) || db.devices[0];
  const isWide = spec.type === 'Laptop' || spec.type === 'Monitor' || spec.type === 'Universal' || spec.type === 'Essentials';
  const slide = normalizeSlide({
    title: 'Slide 1',
    duration: 4.0,
    background: { type: 'image', wallpaperId: 'shots-coral-violet' },
    camera: { posX: 0, posY: 0, posZ: isWide ? 10.4 : 9.4, rotX: 0, rotY: 0, rotZ: 0 },
    cameraAnimations: [],
    devices: [createDefaultDeviceInstance(spec.id, 0)],
  });
  return normalizeProject({
    id: makeId('proj'),
    name: spec.name,
    mode: 'mockup',
    aspectRatio: isWide ? 'screen-4-3' : 'screen-4-3',
    slides: [slide],
    activeSlideId: slide.id,
  });
}

export function applyMultiDeviceComboToSlide(slide, comboId) {
  const combo = MULTI_DEVICE_PRESETS.find((c) => c.id === comboId);
  if (!combo) return slide;
  const devices = combo.devices.map((item, i) => {
    const base = createDefaultDeviceInstance(item.deviceId, i);
    return {
      ...base,
      screenPreset: item.screen || base.screenPreset,
      position: { ...item.pos },
      rotation: { ...item.rot },
      scale: { x: item.scale, y: item.scale, z: item.scale },
    };
  });
  return {
    ...slide,
    devices,
    camera: { ...slide.camera, posZ: Math.max(11.4, slide.camera?.posZ || 11.4) },
  };
}

export function applyAnimationPresetToSlide(slide, presetId) {
  const preset = ANIMATION_PRESETS.find((a) => a.id === presetId);
  if (!preset) return slide;

  const firstSpec = db.devices.find((d) => d.id === slide.devices?.[0]?.deviceId);
  const isWide =
    slide.devices.length > 1 ||
    firstSpec?.type === 'Laptop' ||
    firstSpec?.type === 'Monitor' ||
    firstSpec?.type === 'Universal' ||
    firstSpec?.type === 'Essentials';
  const zBoost = isWide ? 1.5 : 0;

  const nextCamAnims = (preset.cameraAnimations || []).map((c, idx) => ({
    ...cloneDeep(c),
    id: makeId(`cam-${idx}`),
    from: { ...c.from, posZ: Number(((c.from.posZ ?? 9.6) + zBoost).toFixed(2)) },
    to: { ...c.to, posZ: Number(((c.to.posZ ?? 9.6) + zBoost).toFixed(2)) },
  }));

  const nextCamera = preset.staticCamera
    ? {
        ...slide.camera,
        ...preset.staticCamera,
        posZ: Number(((preset.staticCamera.posZ ?? 9.6) + zBoost).toFixed(2)),
      }
    : nextCamAnims.length > 0
      ? { ...slide.camera, ...nextCamAnims[nextCamAnims.length - 1].to }
      : slide.camera;

  const nextDevices = slide.devices.map((dev) => {
    const spec = db.devices.find((d) => d.id === dev.deviceId);
    if (preset.deviceLidAnimation && spec?.type === 'Laptop') {
      const lid = preset.deviceLidAnimation;
      return {
        ...dev,
        lidAngle: lid.toLid,
        animations: [
          {
            id: makeId('lid'),
            label: 'Lid Unfold',
            startTime: lid.startTime,
            endTime: lid.endTime,
            easing: lid.easing,
            from: {
              x: dev.position?.x || 0,
              y: dev.position?.y || 0,
              z: dev.position?.z || 0,
              rx: dev.rotation?.x || 0,
              ry: dev.rotation?.y || 0,
              rz: dev.rotation?.z || 0,
              sx: dev.scale?.x ?? 1,
              sy: dev.scale?.y ?? 1,
              sz: dev.scale?.z ?? 1,
              lidAngle: lid.fromLid,
            },
            to: {
              x: dev.position?.x || 0,
              y: dev.position?.y || 0,
              z: dev.position?.z || 0,
              rx: dev.rotation?.x || 0,
              ry: dev.rotation?.y || 0,
              rz: dev.rotation?.z || 0,
              sx: dev.scale?.x ?? 1,
              sy: dev.scale?.y ?? 1,
              sz: dev.scale?.z ?? 1,
              lidAngle: lid.toLid,
            },
          },
        ],
      };
    }
    return dev;
  });

  return {
    ...slide,
    duration: Math.max(slide.duration || 4, preset.duration || 4),
    camera: nextCamera,
    cameraAnimations: nextCamAnims,
    devices: nextDevices,
  };
}

export function createDefaultTextOverlay(currentTime = 0.2, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('txt'),
    type: 'text',
    text: 'Beautiful Mockups',
    fontFamily: 'Inter',
    fontFamily: 'Geist',
    fontSize: 96,
    fontWeight: 700,
    italic: false,
    lineHeight: 1.12,
    letterSpacing: -2,
    align: 'center',
    color: '#09090B',
    colorOpacity: 100,
    fillPreset: 'solid',
    bgColor: '#09090B',
    bgOpacity: 0,
    maxWidth: null,
    rotation: 0,
    autoContrast: true,
    strokeWidth: 0,
    strokeColor: '#09090B',
    borderStyle: 'solid',
    behind: false,
    hidden: false,
    x: 0,
    y: -34,
    scale: 1,
    opacity: 1,
    blur: 0,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(duration - start, 3.6).toFixed(2))),
    easing: 'outCubic',
    animation: 'fadeUp',
    emphasis: 'none',
    animateBy: 'line',
    speed: 0.55,
    stagger: 0.16,
    delay: 0,
    animateOut: false,
    clip: true,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultImageOverlay(imageUrl, name = 'Logo', currentTime = 0.2, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('img'),
    type: 'image',
    name,
    imageUrl,
    width: 240,
    rotation: 0,
    clipMask: null, // { shapeId: 'circle'|'squircle'|'arch-portal'|'blob-morph'|..., animateMask: 'scale-pop', strokeWidth: 0, strokeColor: '#09090B' }
    strokeWidth: 0,
    strokeColor: '#E4E4E7',
    borderStyle: 'solid',
    cornerRadius: 8,
    behind: false,
    hidden: false,
    x: 0,
    y: -32,
    scale: 1,
    opacity: 1,
    blur: 0,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(3.5, duration - start).toFixed(2))),
    easing: 'outCubic',
    animation: 'fadeUp',
    emphasis: 'none',
    speed: 0.5,
    delay: 0,
    animateOut: false,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultCursorOverlay(currentTime = 0.25, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  const endX = overrides.endX ?? 5;
  const endY = overrides.endY ?? -3;
  return {
    id: makeId('cur'),
    type: 'cursor',
    name: 'Cursor Click',
    startX: -20,
    startY: 18,
    endX,
    endY,
    x: endX,
    y: endY,
    clickAt: 0.58,
    clickRipple: true,
    spotlight: false,
    accentColor: '#ff0065',
    cursorStyle: 'pointer',
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(duration - start, 3.2).toFixed(2))),
    easing: 'inOutCubic',
    animation: 'fade',
    emphasis: 'none',
    speed: 0.3,
    delay: 0,
    animateOut: true,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultCalloutOverlay(currentTime = 0.25, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('card'),
    type: 'callout',
    title: 'Monthly ARR',
    value: '+148%',
    badge: 'LIVE',
    accentColor: '#129e69',
    tone: 'light',
    strokeWidth: 1,
    strokeColor: '#E4E4E7',
    borderStyle: 'solid',
    cornerRadius: 10,
    behind: false,
    hidden: false,
    x: 25,
    y: -24,
    scale: 1,
    opacity: 1,
    blur: 0,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(duration - start, 3.4).toFixed(2))),
    easing: 'outBack',
    animation: 'pop',
    emphasis: 'none',
    speed: 0.52,
    delay: 0,
    animateOut: false,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultScreenZoom(currentTime = 0.5, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.6, Number(currentTime.toFixed(2))));
  const end = Math.min(duration, Number((start + 1.8).toFixed(2)));
  return {
    id: makeId('sz'),
    label: 'Smart Zoom 2.0×',
    startTime: start,
    endTime: end,
    zoom: 2.0,
    focusX: 0.52,
    focusY: 0.42,
    ramp: 0.42,
    easing: 'outQuint',
    ...overrides,
  };
}

export function createDefaultLoupeOverlay(currentTime = 0.3, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('loupe'),
    type: 'loupe',
    name: 'Magnifier Loupe',
    shape: 'circle',
    zoom: 2.2,
    radius: 118,
    accentColor: '#ffffff',
    x: 8,
    y: -4,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(duration - start, 3.2).toFixed(2))),
    easing: 'outBack',
    animation: 'pop',
    emphasis: 'none',
    speed: 0.48,
    delay: 0,
    animateOut: true,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultHighlightOverlay(currentTime = 0.3, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('hl'),
    type: 'highlight',
    name: 'Feature Spotlight',
    label: 'NEW FEATURE',
    boxW: 270,
    boxH: 120,
    dimOpacity: 50,
    accentColor: '#38bdf8',
    x: 0,
    y: -6,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(duration - start, 3.0).toFixed(2))),
    easing: 'outCubic',
    animation: 'fade',
    emphasis: 'none',
    speed: 0.42,
    delay: 0,
    animateOut: true,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultRedactOverlay(currentTime = 0, duration = 4, overrides = {}) {
  return {
    id: makeId('red'),
    type: 'redact',
    name: 'Privacy Blur',
    redactStyle: 'blur', // 'blur' | 'pixelate' | 'solid'
    boxW: 220,
    boxH: 56,
    strength: 16,
    fillColor: '#111116',
    x: -10,
    y: 8,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: 0,
    duration: Math.max(1, duration),
    easing: 'linear',
    animation: 'none',
    emphasis: 'none',
    speed: 0.2,
    delay: 0,
    animateOut: false,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultKeystrokeOverlay(currentTime = 0.35, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('key'),
    type: 'keystroke',
    name: 'Keystroke HUD',
    keys: '⌘ + K',
    tone: 'dark',
    accentColor: '#ff0065',
    x: 0,
    y: 34,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: start,
    duration: Math.max(1.0, Number(Math.min(duration - start, 2.2).toFixed(2))),
    easing: 'outBack',
    animation: 'pop',
    emphasis: 'none',
    speed: 0.35,
    delay: 0,
    animateOut: true,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultArrowOverlay(currentTime = 0.35, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  const endX = overrides.endX ?? 5;
  const endY = overrides.endY ?? -4;
  return {
    id: makeId('arr'),
    type: 'arrow',
    name: 'Callout Arrow',
    label: 'Click here',
    startX: -24,
    startY: -26,
    endX,
    endY,
    x: endX,
    y: endY,
    bend: -0.28,
    strokeWidth: 4,
    dashed: false,
    accentColor: '#09090B',
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: start,
    duration: Math.max(1.2, Number(Math.min(duration - start, 3.0).toFixed(2))),
    easing: 'outCubic',
    animation: 'reveal',
    emphasis: 'none',
    speed: 0.65,
    delay: 0,
    animateOut: true,
    shadow: false,
    ...overrides,
  };
}

export function buildTimedCaptionCues(rawText = '', startTime = 0, totalDuration = 4) {
  const clean = String(rawText || '').trim();
  if (!clean) return [{ start: startTime, end: startTime + totalDuration, text: 'Ship stunning product demos locally.' }];
  // Split into natural short 4-7 word subtitle chunks
  const sentences = clean
    .split(/\n+|(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  const chunks = [];
  for (const s of sentences) {
    const words = s.split(/\s+/);
    for (let i = 0; i < words.length; i += 6) {
      chunks.push(words.slice(i, i + 6).join(' '));
    }
  }
  const totalWords = Math.max(1, chunks.reduce((acc, c) => acc + c.split(/\s+/).length, 0));
  let cur = startTime;
  return chunks.map((text, idx) => {
    const wc = text.split(/\s+/).length;
    const span = idx === chunks.length - 1 ? Math.max(0.4, startTime + totalDuration - cur) : (wc / totalWords) * totalDuration;
    const cue = { start: Number(cur.toFixed(2)), end: Number((cur + span).toFixed(2)), text };
    cur += span;
    return cue;
  });
}

export function createDefaultCaptionsOverlay(scriptText = 'Build jaw-dropping product demos in minutes.', duration = 4, overrides = {}) {
  const start = overrides.startTime ?? 0.1;
  const dur = overrides.duration ?? Math.max(1.2, Number((duration - start).toFixed(2)));
  return {
    id: makeId('cap'),
    type: 'captions',
    name: 'Kinetic Captions',
    text: scriptText,
    cues: buildTimedCaptionCues(scriptText, start, dur),
    captionStyle: 'pill', // 'pill' | 'keynote' | 'karaoke' | 'glass'
    fontSize: 40,
    accentColor: '#ff0065',
    x: 0,
    y: 40,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: start,
    duration: dur,
    easing: 'outCubic',
    animation: 'fadeUp',
    emphasis: 'none',
    speed: 0.32,
    delay: 0,
    animateOut: false,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultShapeOverlay(shapeId = 'sharp-rect', currentTime = 0.1, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('shp'),
    type: 'shape',
    name: overrides.name || 'Motion Shape',
    shapeId,
    boxW: 260,
    boxH: 180,
    fillColor: 'transparent',
    fillOpacity: 0,
    strokeColor: '#09090B',
    strokeWidth: 2,
    borderStyle: 'solid', // 'solid' | 'dashed' | 'dotted'
    cornerRadius: 6,
    rotation: 0,
    animStyle: 'outline-draw', // 'outline-draw' | 'ink-splash' | 'sharp-mechanical' | 'squash-pop' | 'morph-breathe' | 'whiteboard-draw'
    roughify: false,
    clipImageUrl: null,
    curvedText: '',
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    behind: false,
    hidden: false,
    shadow: false,
    startTime: start,
    duration: Math.max(1.2, Number((duration - start).toFixed(2))),
    speed: 0.85,
    ...overrides,
  };
}

export function createDefaultSvgOverlay(input, currentTime = 0.1, duration = 4, overrides = {}) {
  const isStr = typeof input === 'string';
  const svgXml = isStr ? input : input?.svgXml || '';
  const name = isStr ? overrides.name || 'Animated Vector' : input?.name || overrides.name || 'Animated Vector';
  const sourceId = isStr ? overrides.sourceId || null : input?.sourceId || overrides.sourceId || null;
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('svg'),
    type: 'svg',
    name,
    sourceId,
    svgXml,
    boxW: 240,
    boxH: 240,
    color: '#09090B',
    accentColor: '#2563EB',
    overrideColor: true,
    strokeWidth: 2.2,
    animStyle: 'whiteboard-draw', // 10 math auto-animators!
    showPenNib: false,
    roughify: false,
    lineBoil: false,
    rotation: 0,
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    behind: false,
    hidden: false,
    shadow: false,
    startTime: start,
    duration: Math.max(1.2, Number((duration - start).toFixed(2))),
    speed: 1.1,
    ...overrides,
  };
}

export function createDefaultDrawnOverlay(strokeSpec = {}, currentTime = 0.1, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  const displayLabel = strokeSpec.label || strokeSpec.name || 'Drawn Motion';
  return {
    id: makeId('drw'),
    type: 'drawn',
    name: displayLabel,
    label: displayLabel,
    shapeKind: strokeSpec.shapeKind || 'freehand', // 'circle' | 'rect' | 'arrow' | 'line' | 'freehand'
    rawPoints: strokeSpec.rawPoints || [],
    snappedPoints: strokeSpec.snappedPoints || strokeSpec.rawPoints || [],
    snapClean: strokeSpec.snapClean !== false,
    strokeColor: strokeSpec.strokeColor || '#09090B',
    strokeWidth: strokeSpec.strokeWidth ?? 3,
    borderStyle: 'solid',
    animStyle: strokeSpec.animStyle || 'draw-on', // 'draw-on' | 'loop-dash' | 'pulse' | 'splash'
    roughify: Boolean(strokeSpec.roughify),
    attachedTargetId: null, // overlayId or deviceUid following this path!
    attachedTargetKind: null, // 'overlay' | 'device'
    rotation: 0,
    x: strokeSpec.x ?? 0,
    y: strokeSpec.y ?? 0,
    scale: 1,
    opacity: 1,
    behind: false,
    hidden: false,
    shadow: false,
    startTime: start,
    duration: Math.max(1.2, Number((duration - start).toFixed(2))),
    speed: 0.9,
    ...overrides,
  };
}

export function createDefaultBentoOverlay(currentTime = 0.2, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('bento'),
    type: 'bento',
    name: 'Animated Bento Grid',
    layout: 'hero-3',
    title: 'Core Highlights',
    accentColor: '#09090B',
    theme: 'light',
    strokeWidth: 1,
    strokeColor: '#E4E4E7',
    cornerRadius: 12,
    matchCutZoom: false,
    boxW: 760,
    boxH: 410,
    x: 0,
    y: 8,
    scale: 1,
    opacity: 1,
    behind: false,
    hidden: false,
    shadow: false,
    startTime: start,
    duration: Math.max(1.2, Number((duration - start).toFixed(2))),
    ...overrides,
  };
}

export function createDefaultChartOverlay(currentTime = 0.25, duration = 4, overrides = {}) {
  const start = Math.max(0, Math.min(duration - 0.5, Number(currentTime.toFixed(2))));
  return {
    id: makeId('chart'),
    type: 'chart',
    name: 'Animated Data Chart',
    chartType: 'bar',
    title: 'Monthly Velocity',
    values: '24,42,68,95,120',
    labels: 'Q1,Q2,Q3,Q4,Now',
    accentColor: '#09090B',
    theme: 'light',
    strokeWidth: 1,
    strokeColor: '#E4E4E7',
    cornerRadius: 12,
    boxW: 420,
    boxH: 260,
    x: 24,
    y: 16,
    scale: 1,
    opacity: 1,
    behind: false,
    hidden: false,
    shadow: false,
    startTime: start,
    duration: Math.max(1.2, Number((duration - start).toFixed(2))),
    ...overrides,
  };
}

export function applyDopPresetToSlide(slide, dopPresetId) {
  const dur = Math.max(1.8, slide.duration || 4.0);
  const clips = buildDopCameraClips(dopPresetId, dur, makeId);
  const firstFrom = clips[0]?.from || {};
  return {
    ...slide,
    camera: {
      ...(slide.camera || {}),
      posX: firstFrom.posX ?? slide.camera?.posX ?? 0,
      posY: firstFrom.posY ?? slide.camera?.posY ?? 0,
      posZ: firstFrom.posZ ?? slide.camera?.posZ ?? 9.6,
      rotX: firstFrom.rotX ?? slide.camera?.rotX ?? 0,
      rotY: firstFrom.rotY ?? slide.camera?.rotY ?? 0,
      rotZ: firstFrom.rotZ ?? slide.camera?.rotZ ?? 0,
      fov: firstFrom.fov ?? 34,
      handheld: firstFrom.handheld ?? 0,
    },
    cameraAnimations: clips,
  };
}

export function applyMotionRecipeToSlide(slide, recipeOrId, overrides = {}) {
  const recipe = typeof recipeOrId === 'string' ? MOTION_RECIPE_MAP[recipeOrId] : recipeOrId;
  if (!recipe) return slide;

  const dur = Math.max(2.0, recipe.duration || slide.duration || 4.0);
  const nextOverlays = (recipe.overlays || []).map((rawOv) => {
    if (rawOv.type === 'bento') {
      return createDefaultBentoOverlay(rawOv.startTime ?? 0.2, dur, rawOv);
    }
    if (rawOv.type === 'chart') {
      return createDefaultChartOverlay(rawOv.startTime ?? 0.25, dur, rawOv);
    }
    if (rawOv.type === 'shape') {
      return createDefaultShapeOverlay(rawOv.shapeId || 'sharp-rect', rawOv.startTime ?? 0.2, dur, rawOv);
    }
    if (rawOv.type === 'svg') {
      return createDefaultSvgOverlay({ svgXml: rawOv.svgXml, name: rawOv.name }, rawOv.startTime ?? 0.2, dur, rawOv);
    }
    const textVal = overrides.headline && rawOv === recipe.overlays[0] ? overrides.headline : rawOv.text;
    return createDefaultTextOverlay(rawOv.startTime ?? 0.1, dur, {
      ...rawOv,
      text: textVal,
      kineticPreset: rawOv.kineticPreset || 'mask-slice-up',
      kineticGranularity: rawOv.kineticGranularity || 'word',
      kineticOrder: rawOv.kineticOrder || 'forward',
      kineticLoop: rawOv.kineticLoop || 'none',
      kineticOut: rawOv.kineticOut || 'none',
    });
  });

  const withDop = recipe.dopPresetId ? applyDopPresetToSlide({ ...slide, duration: dur }, recipe.dopPresetId) : { ...slide, duration: dur };
  return normalizeSlide({
    ...withDop,
    background: {
      ...(slide.background || {}),
      ...(recipe.background || {}),
    },
    vfx: recipe.vfx ? { ...recipe.vfx } : { type: 'none', intensity: 0 },
    spaceType3D: recipe.spaceType3D
      ? { ...(slide.spaceType3D || {}), ...recipe.spaceType3D }
      : { ...(slide.spaceType3D || {}), enabled: false, style: 'none' },
    overlays: nextOverlays,
  });
}

export function createDefaultChapterOverlay(currentTime = 0, duration = 4, overrides = {}) {
  return {
    id: makeId('ch'),
    type: 'chapter',
    name: 'Chapter Progress',
    label: '01 · LIVE DEMO',
    accentColor: '#ff0065',
    x: 0,
    y: 44,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: 0,
    duration: Math.max(1, duration),
    easing: 'outCubic',
    animation: 'fade',
    emphasis: 'none',
    speed: 0.35,
    delay: 0,
    animateOut: false,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultWebcamOverlay(videoUrl = null, duration = 4, overrides = {}) {
  return {
    id: makeId('cam'),
    type: 'webcam',
    name: 'Presenter Webcam',
    videoUrl,
    shape: 'circle', // 'circle' | 'squircle' | 'rect'
    size: 185,
    borderWidth: 4,
    accentColor: '#ff0065',
    mirror: true,
    autoShrink: true,
    x: -36,
    y: 32,
    scale: 1,
    opacity: 1,
    blur: 0,
    behind: false,
    hidden: false,
    startTime: 0,
    duration: Math.max(1, duration),
    easing: 'outBack',
    animation: 'pop',
    emphasis: 'none',
    speed: 0.45,
    delay: 0,
    animateOut: false,
    shadow: false,
    ...overrides,
  };
}

export function createDefaultMdtbmwRigOverlay(rigId = 'iso-keycap', currentTime = 0, duration = 3.0, overrides = {}) {
  const start = Math.max(0, Number((currentTime ?? 0).toFixed(2)));
  return {
    id: makeId('mrig'),
    type: 'mdtbmw-rig',
    rigId,
    name: overrides.name || `MDTBMW ${rigId}`,
    legend: overrides.legend ?? 'CTRL',
    label: overrides.label ?? '',
    sublabel: overrides.sublabel ?? '',
    accentColor: overrides.accentColor || '#F5C518',
    surfaceMode: overrides.surfaceMode || 'dark',
    hollowOnly: Boolean(overrides.hollowOnly),
    speedRampExit: overrides.speedRampExit !== false,
    quad: overrides.quad || null,
    boxW: overrides.boxW || null,
    boxH: overrides.boxH || null,
    behind: false,
    hidden: false,
    x: 0,
    y: 0,
    scale: 1,
    opacity: 100,
    rotation: 0,
    startTime: start,
    duration: Math.max(0.6, Number((overrides.duration ?? Math.min(3.0, Math.max(1.2, duration - start))).toFixed(2))),
    shadow: false,
    ...overrides,
  };
}

/**
 * 1-Click Automated 3-Slide Product Launch Demo Reel Generator.
 * Preserves the user's current screen image/video & brand label across all 3 choreographed slides!
 */
export function generateAutoDemoReelSlides(currentSlide, projectName = 'LvnRotate') {
  const srcDev = currentSlide?.devices?.[0] || createDefaultDeviceInstance('screenshot', 0);
  const brand = (srcDev.screenBrandText || projectName || 'LvnRotate').trim().slice(0, 22) || 'LvnRotate';
  const sharedScreen = {
    customScreenUrl: srcDev.customScreenUrl || null,
    customScreenType: srcDev.customScreenType || null,
    screenPreset: srcDev.screenPreset && srcDev.screenPreset !== 'placeholder' ? srcDev.screenPreset : 'saas-dash',
    screenBrandText: brand,
    browserUrl: srcDev.browserUrl || `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'lvnrotate'}.studio`,
  };

  const heroDevice = {
    ...createDefaultDeviceInstance(srcDev.deviceId || 'screenshot', 0),
    ...sharedScreen,
    caseColor: srcDev.caseColor || '#1d1d1f',
    screenshotStyle: 'liquid-glass',
    borderRadius: 22,
  };

  // Slide 1: Hook Reveal — Text Behind 3D + Smooth Zoom Out
  const slide1 = normalizeSlide({
    title: '1 · Hook Reveal',
    duration: 3.6,
    transition: { type: 'zoomMorph', duration: 0.5 },
    background: { type: 'image', wallpaperId: 'shots-coral-violet', noiseType: 'fine', noiseIntensity: 10 },
    environment: { mode: 'preset', presetId: 'sunset', intensity: 1.18, rotation: 24 },
    camera: { posX: 0, posY: 0, posZ: 10.4, rotX: 8, rotY: -12, rotZ: 0 },
    cameraAnimations: [
      {
        id: makeId('cam'),
        label: 'Hero Reveal',
        startTime: 0,
        endTime: 3.2,
        easing: 'outQuint',
        from: { posX: 0, posY: -0.35, posZ: 7.4, rotX: 20, rotY: -34, rotZ: -5 },
        to: { posX: 0, posY: 0, posZ: 10.4, rotX: 8, rotY: -12, rotZ: 0 },
      },
    ],
    devices: [heroDevice],
    overlays: [
      createDefaultTextOverlay(0.15, 3.6, {
        text: `MEET\n${brand.toUpperCase()}`,
        fontFamily: 'Archivo',
        fontSize: 152,
        fontWeight: 900,
        color: '#ffffff',
        colorOpacity: 92,
        behind: true,
        x: 0,
        y: -4,
        animation: 'shrinkIn',
        duration: 3.4,
      }),
      createDefaultTextOverlay(0.55, 3.6, {
        text: 'LAUNCH DEMO',
        fontFamily: 'JetBrains Mono',
        fontSize: 28,
        fontWeight: 700,
        color: '#ffffff',
        bgColor: '#121216',
        bgOpacity: 82,
        behind: false,
        x: 0,
        y: -39,
        animation: 'fadeDown',
        duration: 3.0,
      }),
    ],
  });

  // Slide 2: Interactive Feature Walkthrough — Browser + Animated Cursor Click Ripple + Metric Callout Card!
  const browserDev = {
    ...createDefaultDeviceInstance('browser', 0),
    ...sharedScreen,
    browserStyle: 'arc-dark',
    position: { x: -0.35, y: -0.05, z: 0 },
    rotation: { x: 0, y: 10, z: 0 },
  };

  const slide2 = normalizeSlide({
    title: '2 · Feature Click',
    duration: 4.0,
    transition: { type: 'whipBlur', duration: 0.45 },
    background: { type: 'image', wallpaperId: 'shots-electric-violet', noiseType: 'fine', noiseIntensity: 12 },
    environment: { mode: 'screens', presetId: 'night', intensity: 1.25, rotation: 30 },
    camera: { posX: -0.3, posY: 0, posZ: 10.2, rotX: 12, rotY: -18, rotZ: -2 },
    cameraAnimations: [
      {
        id: makeId('cam'),
        label: 'Feature Glide',
        startTime: 0,
        endTime: 3.6,
        easing: 'inOutCubic',
        from: { posX: 0.4, posY: 0.15, posZ: 11.4, rotX: 18, rotY: -28, rotZ: -4 },
        to: { posX: -0.25, posY: -0.05, posZ: 9.2, rotX: 8, rotY: -10, rotZ: 0 },
      },
    ],
    devices: [browserDev],
    overlays: [
      createDefaultCursorOverlay(0.45, 4.0, {
        name: 'Feature Click',
        startX: -24,
        startY: 22,
        endX: 4,
        endY: -2,
        x: 4,
        y: -2,
        clickAt: 0.52,
        clickRipple: true,
        spotlight: true,
        accentColor: '#ff0065',
        duration: 3.3,
      }),
      createDefaultCalloutOverlay(1.15, 4.0, {
        title: 'Conversion Lift',
        value: '+148%',
        badge: 'LIVE',
        accentColor: '#129e69',
        tone: 'dark',
        x: 27,
        y: -24,
        animation: 'pop',
        emphasis: 'pulse',
        duration: 2.75,
      }),
      createDefaultTextOverlay(0.25, 4.0, {
        text: 'One click. Instant magic.',
        fontFamily: 'Inter',
        fontSize: 58,
        fontWeight: 800,
        color: '#ffffff',
        x: -18,
        y: 36,
        align: 'left',
        animation: 'fadeUp',
        duration: 3.6,
      }),
    ],
  });

  // Slide 3: Multi-Device Ecosystem Finale — Laptop + Phone + Siri Magic CTA
  const laptopDev = {
    ...createDefaultDeviceInstance('macbook-pro-14', 0),
    ...sharedScreen,
    position: { x: -1.15, y: -0.25, z: -0.35 },
    rotation: { x: 0, y: 14, z: 0 },
    scale: { x: 0.92, y: 0.92, z: 0.92 },
    lidAngle: 108,
  };
  const phoneDev = {
    ...createDefaultDeviceInstance('iphone-18-pro', 1),
    ...sharedScreen,
    screenPreset: sharedScreen.customScreenUrl ? sharedScreen.screenPreset : 'fintech',
    position: { x: 2.75, y: -0.1, z: 0.7 },
    rotation: { x: 0, y: -18, z: 0 },
    scale: { x: 0.86, y: 0.86, z: 0.86 },
  };

  const slide3 = normalizeSlide({
    title: '3 · Ecosystem CTA',
    duration: 4.0,
    transition: { type: 'crossfade', duration: 0.45 },
    background: { type: 'image', wallpaperId: 'emerald-aurora', noiseType: 'fine', noiseIntensity: 10 },
    environment: { mode: 'preset', presetId: 'studio', intensity: 1.22, rotation: 22 },
    vfx: { type: 'particles', intensity: 36 },
    camera: { posX: 0, posY: 0, posZ: 11.4, rotX: 8, rotY: 10, rotZ: 0 },
    cameraAnimations: [
      {
        id: makeId('cam'),
        label: 'Finale Orbit',
        startTime: 0,
        endTime: 3.8,
        easing: 'outQuart',
        from: { posX: 0, posY: 0.2, posZ: 13.0, rotX: 16, rotY: -24, rotZ: -2 },
        to: { posX: 0, posY: 0, posZ: 11.2, rotX: 6, rotY: 12, rotZ: 0 },
      },
    ],
    devices: [laptopDev, phoneDev],
    overlays: [
      createDefaultTextOverlay(0.3, 4.0, {
        text: `Built for ${brand}`,
        fontFamily: 'Inter',
        fontSize: 82,
        fontWeight: 800,
        fillPreset: 'aurora',
        x: 0,
        y: -36,
        animation: 'fadeUp',
        emphasis: 'shimmer',
        duration: 3.6,
      }),
      createDefaultTextOverlay(0.85, 4.0, {
        text: 'TRY IT FREE TODAY →',
        fontFamily: 'Inter',
        fontSize: 30,
        fontWeight: 800,
        color: '#ffffff',
        bgColor: '#ff0065',
        bgOpacity: 94,
        x: 0,
        y: 38,
        animation: 'pop',
        emphasis: 'pulse',
        duration: 3.1,
      }),
    ],
  });

  return [slide1, slide2, slide3];
}

export function getInitialStore() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.projects) && parsed.projects.length > 0) {
        return {
          projects: parsed.projects.map(normalizeProject),
          assets: Array.isArray(parsed.assets) ? parsed.assets : [],
          brandKits:
            Array.isArray(parsed.brandKits) && parsed.brandKits.length > 0
              ? parsed.brandKits
              : cloneDeep(DEFAULT_BRAND_KITS),
          appearance: {
            theme: 'dark',
            transparency: true,
            ...(parsed.appearance || {}),
          },
          onboardingCompleted: Boolean(parsed.onboardingCompleted),
        };
      }
    }
  } catch {
    // ignore storage errors
  }

  // v5.0: Seed 100% Minimal Flat starter shot (Pure White, ZERO shadows, ZERO forced gradients, crisp hairline frame!)
  const starterShot = createBlankShotProject({ systemId: 'minimal-flat', brandName: 'LvnRotate' });
  starterShot.name = 'Minimal Product Shot';
  starterShot.slides[0].devices[0] = {
    ...createDefaultDeviceInstance('screenshot', 0, starterShot.designSystem),
    screenshotStyle: 'border',
    screenPreset: 'saas-dash',
    borderRadius: 10,
    shadowIntensity: 0,
    shadowPreset: 'none',
    shadowWeight: 0,
    reflectionIntensity: 0,
  };

  const p2 = createProjectFromTemplate('full-launch-promo', 'timeline');
  p2.updatedAt = Date.now() - 12 * 60 * 1000;
  const p3 = createProjectFromTemplate('full-macbook-keynote', 'timeline');
  p3.updatedAt = Date.now() - 34 * 60 * 1000;

  return {
    projects: [starterShot, p2, p3],
    assets: [],
    brandKits: cloneDeep(DEFAULT_BRAND_KITS),
    appearance: { theme: 'dark', transparency: true },
    onboardingCompleted: false,
  };
}

export function saveStoreLocally(store) {
  try {
    const safeAssets = (store.assets || [])
      .filter((a) => !a.url?.startsWith('blob:') && (a.url?.startsWith('vault://') || (a.url?.length || 0) < 400_000))
      .slice(0, 60);
    localStorage.setItem(
      LS_KEY,
      JSON.stringify({
        projects: store.projects || [],
        assets: safeAssets,
        brandKits: store.brandKits || [],
        appearance: store.appearance || { theme: 'dark', transparency: true },
        onboardingCompleted: Boolean(store.onboardingCompleted),
      })
    );
  } catch {
    // ignore quota errors
  }

  if (typeof import.meta !== 'undefined' && import.meta.env?.DEV) {
    fetch('/api/store', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        projects: store.projects || [],
        assets: (store.assets || []).filter((a) => !a.url?.startsWith('blob:')).slice(0, 80),
        brandKits: store.brandKits || [],
      }),
    }).catch(() => {});
  }
}

export function formatRelativeTime(ts) {
  const diffSec = Math.max(1, Math.round((Date.now() - ts) / 1000));
  if (diffSec < 60) return 'just now';
  const min = Math.round(diffSec / 60);
  if (min < 60) return `${min}m ago`;
  const hrs = Math.round(min / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.round(hrs / 24)}d ago`;
}
