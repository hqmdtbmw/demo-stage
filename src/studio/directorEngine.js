/**
 * LvnRotate v3.0 Script-to-Storyboard Director Engine
 * Turns a plain-English product script + optional screenshots/videos + Brand Kit
 * into a fully timed, choreographed multi-slide demo film with 3D camera sweeps,
 * Smart Zooms, Cursor Clicks, Metric Cards, Keystroke HUDs, Word-Synced Captions, and Transitions!
 */

import { buildDopCameraClips } from './dopCameraPresets';
import {
  buildTimedCaptionCues,
  createDefaultCalloutOverlay,
  createDefaultCaptionsOverlay,
  createDefaultChapterOverlay,
  createDefaultCursorOverlay,
  createDefaultDeviceInstance,
  createDefaultKeystrokeOverlay,
  createDefaultScreenZoom,
  createDefaultTextOverlay,
  makeId,
  normalizeSlide,
} from './projectStore';

export const DIRECTOR_ARCHETYPES = [
  {
    id: 'kinetic-launch-v4',
    name: 'Kinetic & Bento Launch (v4)',
    aspectRatio: 'youtube-16-9',
    desc: 'Stomp Kinetic Opener → Animated Bento Match-Cut → DoP Dolly Zoom & Live Chart → Word-Swapper CTA',
    defaultScript:
      'STOP. USING. BORING. FLAT. DEMOS.\nEvery workflow unified inside one glass Bento showcase.\nWatch throughput surge 10x with real-time optics and metrics.\nShip [Faster|Smarter|Locally] in 60fps today.',
  },
  {
    id: 'saas-launch',
    name: 'SaaS Product Launch',
    aspectRatio: 'youtube-16-9',
    desc: 'Hero Behind-3D Reveal → Feature Click + Metric Card → Ecosystem CTA',
    defaultScript:
      'Meet the fastest way to launch your software.\nClick once to automate your entire workflow with live analytics.\nPress Command K to unlock instant AI actions anywhere.\nShip across desktop and mobile with zero friction today.',
  },
  {
    id: 'changelog-15s',
    name: '15s Feature Changelog',
    aspectRatio: 'screen-4-3',
    desc: 'Snappy 3-beat changelog built for X, LinkedIn, and Product Hunt',
    defaultScript:
      'Introducing v3.0 Smart Workflows.\nZoom straight into the details that matter most to your team.\nAvailable live right now for every workspace.',
  },
  {
    id: 'app-trailer-916',
    name: '9:16 App Store / Reels Trailer',
    aspectRatio: 'ig-reel',
    desc: 'Vertical mobile-first kinetic showcase with bold behind-3D type',
    defaultScript:
      'Your finances, redesigned from scratch.\nTrack every transfer in real time with crystal clarity.\nDownload free on iOS and Android today.',
  },
  {
    id: 'devtool-demo',
    name: 'Developer Tool / CLI Demo',
    aspectRatio: 'youtube-16-9',
    desc: 'Dark obsidian studio grid + Keystroke HUD + Smart Zoom + Speed Metric',
    defaultScript:
      'Zero-config local builds at blazing speed.\nTrigger the command palette and deploy in one keystroke.\nBuilt for engineers who refuse to wait.',
  },
];

export function splitScriptIntoBeats(rawScript = '') {
  const clean = String(rawScript || '').trim();
  if (!clean) {
    return [
      'Meet the fastest way to launch your product.',
      'Highlight every key interaction with studio clarity.',
      'Ready to ship across every platform today.',
    ];
  }
  const lines = clean
    .split(/\n+/)
    .map((l) => l.replace(/^[-*•\d.)\s]+/, '').trim())
    .filter(Boolean);
  if (lines.length >= 2) return lines.slice(0, 6);

  const sentences = clean
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
  return (sentences.length > 0 ? sentences : [clean]).slice(0, 6);
}

/**
 * Estimates natural slide duration from word count (~155 WPM speaking cadence, clamped 3.0s–6.5s).
 */
export function estimateBeatDuration(text) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean).length;
  return Number(Math.max(3.0, Math.min(6.5, (words / 2.5) + 1.35)).toFixed(1));
}

export function buildDirectorStoryboard({
  archetypeId = 'saas-launch',
  script = '',
  brandName = 'LvnRotate',
  brandKit = null,
  mediaItems = [],
  includeCaptions = true,
  includeChapterHud = true,
  activeDevice = null,
}) {
  const arch = DIRECTOR_ARCHETYPES.find((a) => a.id === archetypeId) || DIRECTOR_ARCHETYPES[0];
  const beats = splitScriptIntoBeats(script || arch.defaultScript);
  const brand = (brandKit?.brandName || brandName || 'LvnRotate').trim();
  const accent = brandKit?.primaryColor || '#ff0065';
  const metricAccent = brandKit?.accentColor || '#129e69';
  const fontFam = brandKit?.customFontName || brandKit?.fontFamily || 'Archivo';
  const url = brandKit?.websiteUrl || `${brand.toLowerCase().replace(/[^a-z0-9]+/g, '') || 'lvnrotate'}.studio`;

  const palettes =
    archetypeId === 'devtool-demo'
      ? ['cyber-grid', 'obsidian-mesh', 'shots-midnight-blue', 'emerald-aurora']
      : brandKit?.wallpaperId
        ? [brandKit.wallpaperId, 'shots-electric-violet', 'emerald-aurora', 'shots-coral-violet']
        : ['shots-coral-violet', 'shots-electric-violet', 'shots-midnight-blue', 'emerald-aurora'];

  const isVertical = arch.aspectRatio === 'ig-reel';

  const slides = beats.map((beatText, idx) => {
    const dur = estimateBeatDuration(beatText);
    const isFirst = idx === 0;
    const isLast = idx === beats.length - 1;
    const media = mediaItems.length > 0 ? mediaItems[idx % mediaItems.length] : null;
    const sharedMedia = media
      ? { customScreenUrl: media.url, customScreenType: media.kind === 'video' ? 'video' : 'image' }
      : activeDevice?.customScreenUrl
        ? { customScreenUrl: activeDevice.customScreenUrl, customScreenType: activeDevice.customScreenType || 'image' }
        : {};

    const wallpaperId = palettes[idx % palettes.length];
    const transitionType = idx % 2 === 0 ? 'zoomMorph' : 'whipBlur';

    const overlays = [];
    const screenZooms = [];
    let devices = [];
    let camera = { posX: 0, posY: 0, posZ: isVertical ? 11.8 : 10.2, rotX: 8, rotY: -12, rotZ: 0 };
    let cameraAnimations = [];

    const isKineticV4 = archetypeId === 'kinetic-launch-v4';
    const v4Shaders = ['shader-mesh-fluid', 'shader-aurora-silk', 'shader-god-rays', 'shader-chrome-topo'];

    if (isKineticV4) {
      if (isFirst) {
        devices = [
          {
            ...createDefaultDeviceInstance('screenshot', 0),
            ...sharedMedia,
            screenPreset: 'saas-dash',
            screenBrandText: brand,
            screenshotStyle: 'liquid-glass',
          },
        ];
        cameraAnimations = buildDopCameraClips('dop-crash-zoom', dur, makeId);
        overlays.push(
          createDefaultTextOverlay(0, dur, {
            text: beatText.toUpperCase(),
            kineticPreset: 'stomp-beat',
            fontFamily: fontFam,
            fontSize: 108,
            fontWeight: 900,
            color: '#ffffff',
            accentColor: accent,
            x: 0,
            y: -2,
            duration: dur,
          })
        );
      } else if (isLast) {
        devices = [
          {
            ...createDefaultDeviceInstance('macbook-pro-14', 0),
            ...sharedMedia,
            screenPreset: 'saas-dash',
            screenBrandText: brand,
            position: { x: -0.9, y: -0.25, z: -0.25 },
            rotation: { x: 0, y: 14, z: 0 },
            scale: { x: 0.9, y: 0.9, z: 0.9 },
            lidAngle: 108,
          },
          {
            ...createDefaultDeviceInstance('iphone-18-pro', 1),
            ...sharedMedia,
            screenPreset: 'fintech',
            screenBrandText: brand,
            position: { x: 2.6, y: -0.1, z: 0.65 },
            rotation: { x: 0, y: -18, z: 0 },
            scale: { x: 0.85, y: 0.85, z: 0.85 },
          },
        ];
        cameraAnimations = buildDopCameraClips('dop-bullet-time', dur, makeId);
        overlays.push(
          createDefaultTextOverlay(0.1, dur, {
            text: beatText.includes('[') ? beatText : `Ship [${brand}|Faster|Locally]`,
            kineticPreset: 'word-swapper-pill',
            fontFamily: fontFam,
            fontSize: 64,
            fontWeight: 800,
            color: '#ffffff',
            accentColor: accent,
            x: 0,
            y: -36,
            duration: dur - 0.1,
          })
        );
      } else if (idx === 1) {
        devices = [
          {
            ...createDefaultDeviceInstance('browser', 0),
            ...sharedMedia,
            screenPreset: 'saas-dash',
            screenBrandText: brand,
            browserStyle: 'arc-dark',
            browserUrl: url,
          },
        ];
        cameraAnimations = buildDopCameraClips('dop-robot-arm', dur, makeId);
        overlays.push(
          {
            id: makeId('bento'),
            type: 'bento',
            layout: 'hero-3',
            title: `${brand} Suite`,
            accentColor: accent,
            x: 0,
            y: 4,
            scale: 1,
            opacity: 1,
            matchCutZoom: true,
            startTime: 0,
            duration: Number((dur * 0.68).toFixed(2)),
          },
          createDefaultTextOverlay(0.1, dur, {
            text: beatText,
            kineticPreset: 'mask-slice-up',
            kineticGranularity: 'word',
            fontFamily: fontFam,
            fontSize: 54,
            fontWeight: 800,
            color: '#ffffff',
            x: 0,
            y: -38,
            duration: dur - 0.1,
          })
        );
      } else {
        devices = [
          {
            ...createDefaultDeviceInstance('browser', 0),
            ...sharedMedia,
            screenPreset: 'ai-studio',
            screenBrandText: brand,
            browserStyle: 'arc-dark',
            browserUrl: url,
          },
        ];
        cameraAnimations = buildDopCameraClips('dop-dolly-zoom', dur, makeId);
        overlays.push(
          createDefaultTextOverlay(0.1, dur, {
            text: '+340% Velocity',
            kineticPreset: 'kpi-counter-surge',
            fontFamily: fontFam,
            fontSize: 66,
            fontWeight: 800,
            fillPreset: 'aurora',
            x: 0,
            y: -36,
            duration: dur - 0.1,
          }),
          {
            id: makeId('chart'),
            type: 'chart',
            chartType: 'area',
            title: `${brand} Throughput`,
            accentColor: metricAccent,
            values: '22,38,56,82,118,164',
            labels: 'M1,M2,M3,M4,M5,Now',
            x: 26,
            y: 18,
            scale: 1,
            opacity: 1,
            startTime: 0.25,
            duration: dur - 0.25,
          }
        );
      }
    } else if (isFirst) {
      // Scene 1: Iconic Hook Reveal + Text Behind 3D
      const devId = isVertical ? 'iphone-18-pro' : archetypeId === 'devtool-demo' ? 'browser' : 'screenshot';
      devices = [
        {
          ...createDefaultDeviceInstance(devId, 0),
          ...sharedMedia,
          screenPreset: 'saas-dash',
          screenBrandText: brand,
          browserStyle: 'arc-dark',
          browserUrl: url,
          screenshotStyle: 'liquid-glass',
        },
      ];
      cameraAnimations = [
        {
          id: makeId('cam'),
          label: 'Hook Reveal',
          startTime: 0,
          endTime: Number((dur * 0.85).toFixed(2)),
          easing: 'outQuint',
          from: { posX: 0, posY: -0.35, posZ: isVertical ? 8.8 : 7.4, rotX: 18, rotY: -30, rotZ: -4 },
          to: { posX: 0, posY: 0, posZ: isVertical ? 11.8 : 10.2, rotX: 6, rotY: -10, rotZ: 0 },
        },
      ];
      overlays.push(
        createDefaultTextOverlay(0.12, dur, {
          text: `${brand.toUpperCase()}`,
          fontFamily: fontFam,
          fontSize: isVertical ? 128 : 156,
          fontWeight: 900,
          behind: true,
          x: 0,
          y: -6,
          animation: 'shrinkIn',
          duration: dur - 0.12,
        })
      );
    } else if (isLast) {
      // Final Scene: Dual-Device Ecosystem Finale + CTA Pill
      if (isVertical) {
        devices = [
          {
            ...createDefaultDeviceInstance('iphone-18-pro', 0),
            ...sharedMedia,
            screenPreset: 'fintech',
            screenBrandText: brand,
          },
        ];
      } else {
        devices = [
          {
            ...createDefaultDeviceInstance('macbook-pro-14', 0),
            ...sharedMedia,
            screenPreset: 'saas-dash',
            screenBrandText: brand,
            position: { x: -1.1, y: -0.25, z: -0.35 },
            rotation: { x: 0, y: 14, z: 0 },
            scale: { x: 0.9, y: 0.9, z: 0.9 },
            lidAngle: 108,
          },
          {
            ...createDefaultDeviceInstance('iphone-18-pro', 1),
            ...sharedMedia,
            screenPreset: 'fintech',
            screenBrandText: brand,
            position: { x: 2.7, y: -0.1, z: 0.7 },
            rotation: { x: 0, y: -18, z: 0 },
            scale: { x: 0.85, y: 0.85, z: 0.85 },
          },
        ];
      }
      camera = { posX: 0, posY: 0, posZ: isVertical ? 11.2 : 11.5, rotX: 6, rotY: 12, rotZ: 0 };
      cameraAnimations = [
        {
          id: makeId('cam'),
          label: 'Finale Sweep',
          startTime: 0,
          endTime: Number((dur * 0.9).toFixed(2)),
          easing: 'outQuart',
          from: { posX: 0, posY: 0.2, posZ: isVertical ? 13.0 : 13.2, rotX: 14, rotY: -22, rotZ: -2 },
          to: camera,
        },
      ];
      overlays.push(
        createDefaultTextOverlay(0.25, dur, {
          text: `Try ${brand} Today →`,
          fontFamily: fontFam,
          fontSize: isVertical ? 32 : 34,
          fontWeight: 800,
          color: '#ffffff',
          bgColor: accent,
          bgOpacity: 94,
          x: 0,
          y: -36,
          animation: 'pop',
          emphasis: 'pulse',
          duration: dur - 0.25,
        })
      );
    } else if (idx % 2 === 1) {
      // Mid Beat A: Browser Feature Showcase + Cursor Click + Smart Zoom + Metric Callout Card!
      devices = [
        {
          ...createDefaultDeviceInstance(isVertical ? 'iphone-18-pro' : 'browser', 0),
          ...sharedMedia,
          screenPreset: 'saas-dash',
          screenBrandText: brand,
          browserStyle: 'arc-dark',
          browserUrl: url,
        },
      ];
      cameraAnimations = [
        {
          id: makeId('cam'),
          label: 'Feature Glide',
          startTime: 0,
          endTime: Number((dur * 0.88).toFixed(2)),
          easing: 'inOutCubic',
          from: { posX: 0.35, posY: 0.1, posZ: isVertical ? 12.2 : 11.2, rotX: 16, rotY: -24, rotZ: -3 },
          to: { posX: -0.2, posY: 0, posZ: isVertical ? 10.6 : 9.4, rotX: 8, rotY: -10, rotZ: 0 },
        },
      ];
      screenZooms.push(
        createDefaultScreenZoom(Number((dur * 0.28).toFixed(2)), dur, {
          endTime: Number((dur * 0.86).toFixed(2)),
          zoom: 1.75,
          focusX: 0.54,
          focusY: 0.44,
        })
      );
      overlays.push(
        createDefaultCursorOverlay(0.35, dur, {
          startX: -22,
          startY: 20,
          endX: 4,
          endY: -3,
          x: 4,
          y: -3,
          clickAt: 0.48,
          spotlight: true,
          accentColor: accent,
          duration: dur - 0.5,
        }),
        createDefaultCalloutOverlay(Number((dur * 0.32).toFixed(2)), dur, {
          title: 'Team Velocity',
          value: '+148%',
          badge: 'LIVE',
          accentColor: metricAccent,
          x: isVertical ? 0 : 27,
          y: isVertical ? -36 : -24,
          duration: dur - Number((dur * 0.32).toFixed(2)),
        })
      );
    } else {
      // Mid Beat B: Workflow Action + Tactile Keystroke HUD
      devices = [
        {
          ...createDefaultDeviceInstance(isVertical ? 'iphone-air' : 'macbook-pro-14', 0),
          ...sharedMedia,
          screenPreset: 'ai-studio',
          screenBrandText: brand,
          lidAngle: 108,
        },
      ];
      cameraAnimations = [
        {
          id: makeId('cam'),
          label: 'Workflow Orbit',
          startTime: 0,
          endTime: Number((dur * 0.88).toFixed(2)),
          easing: 'inOutCubic',
          from: { posX: -0.3, posY: 0.15, posZ: isVertical ? 11.8 : 10.8, rotX: 12, rotY: 22, rotZ: 3 },
          to: { posX: 0, posY: 0, posZ: isVertical ? 10.8 : 9.8, rotX: 8, rotY: -12, rotZ: 0 },
        },
      ];
      overlays.push(
        createDefaultKeystrokeOverlay(0.45, dur, {
          keys: '⌘ + K',
          accentColor: accent,
          x: 0,
          y: -34,
          duration: Math.max(1.4, dur - 0.8),
        })
      );
    }

    if (includeCaptions) {
      overlays.push(
        createDefaultCaptionsOverlay(beatText, dur, {
          cues: buildTimedCaptionCues(beatText, 0.1, dur - 0.2),
          captionStyle: archetypeId === 'devtool-demo' ? 'glass' : 'pill',
          accentColor: accent,
          fontSize: isVertical ? 34 : 38,
          y: isVertical ? 34 : 37,
        })
      );
    }

    if (includeChapterHud) {
      overlays.push(
        createDefaultChapterOverlay(0, dur, {
          label: `0${idx + 1} · ${isFirst ? 'INTRO' : isLast ? 'LAUNCH' : `FEATURE ${idx}`}`,
          accentColor: accent,
          y: -44,
        })
      );
    }

    return normalizeSlide({
      title: `${idx + 1} · ${isFirst ? 'Hook' : isLast ? 'Finale' : `Scene ${idx + 1}`}`,
      duration: dur,
      transition: { type: isLast ? 'crossfade' : transitionType, duration: 0.45 },
      background: isKineticV4
        ? { type: 'shader', shaderId: v4Shaders[idx % v4Shaders.length], color: '#090a12', noiseType: 'fine', noiseIntensity: 8 }
        : { type: 'image', wallpaperId, noiseType: 'fine', noiseIntensity: 10 },
      environment: { mode: idx === 1 ? 'screens' : 'preset', presetId: idx === 0 ? 'sunset' : 'studio', intensity: 1.18, rotation: 24 },
      sceneStyle: isLast ? 'reflection' : 'none',
      camera,
      cameraAnimations,
      screenZooms,
      devices,
      overlays,
    });
  });

  return {
    aspectRatio: arch.aspectRatio,
    slides,
    activeSlideId: slides[0].id,
    mode: 'timeline',
  };
}
