import React, { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import db from '../data/db.json';
import { ANIMATION_PRESETS } from '../data/templatesCatalog';
import { pickRandomMotionRecipe } from '../data/motionRecipesCatalog';
import { DOP_PRESET_MAP } from '../studio/dopCameraPresets';
import { createPerfGovernor } from '../studio/perfGovernor';
import { Icon } from '../design-system/components/Icons';
import StudioContextMenu from '../design-system/components/StudioContextMenu';
import ShotsLeftPanel from '../studio/ShotsLeftPanel';
import ShotsRightPanel from '../studio/ShotsRightPanel';
import TimelinePanel from '../studio/TimelinePanel';
import StageTransformOverlay from '../studio/StageTransformOverlay';
import {
  buildCleanResetSlide,
  reorderOverlays,
  resolveStagePointerHit,
} from '../studio/stageInteractionEngine';
import {
  CommandPaletteModal,
  DevicePickerModal,
  EnvironmentPickerModal,
  WallpaperPickerModal,
} from '../studio/StudioModals';
import { buildProjectDesignSystem, getActiveDesignSystem } from '../data/designSystemsRegistry';
import {
  estimateSlideBackdropHex,
  resolveSmartContrastColor,
  sampleLocalBackdropRgb,
} from '../studio/contrastEngine';
import {
  classifyAndConvertStroke,
  simplifyRecordedMotionToClips,
} from '../studio/drawToAnimateEngine';
import {
  bindStageZoomAndPan,
  clampStageZoom,
  resolveHoverZoomTarget,
} from '../studio/stageViewportController';
import { saveCustomMotionAsset } from '../studio/svgLibraryEngine';
import { evaluateDevicePose, LvnRotate3DEngine } from '../studio/threeEngine';
import { evaluateAnimationTrack } from '../studio/easing';
import {
  copySnapshotToClipboard,
  pickSupportedVideoMime,
  renderCompositeFrame,
  renderSnapshotDataUrl,
  renderTransitionedFrame,
  triggerBlobDownload,
} from '../studio/compositor';
import { syncSlideVideosToClock } from '../studio/mediaClock';
import { collectSlideAutoSfxEvents, generateProceduralMusicBed, playSfxPreview } from '../studio/soundEngine';
import { getResolvedVaultUrlSync, saveMediaToVault } from '../studio/storageEngine';
import { extractPaletteFromSource, getWallpaperDataUrl } from '../studio/proceduralTextures';
import {
  applyAnimationPresetToSlide,
  applyDopPresetToSlide,
  applyMotionRecipeToSlide,
  applyMultiDeviceComboToSlide,
  cloneDeep,
  createDefaultArrowOverlay,
  createDefaultBentoOverlay,
  createDefaultCalloutOverlay,
  createDefaultCaptionsOverlay,
  createDefaultChapterOverlay,
  createDefaultChartOverlay,
  createDefaultCursorOverlay,
  createDefaultDeviceInstance,
  createDefaultDrawnOverlay,
  createDefaultHighlightOverlay,
  createDefaultImageOverlay,
  createDefaultKeystrokeOverlay,
  createDefaultLoupeOverlay,
  createDefaultMdtbmwRigOverlay,
  createDefaultRedactOverlay,
  createDefaultScreenZoom,
  createDefaultShapeOverlay,
  createDefaultSvgOverlay,
  createDefaultTextOverlay,
  createDefaultWebcamOverlay,
  createSlidePreset,
  generateAutoDemoReelSlides,
  makeId,
} from '../studio/projectStore';

const CaptureOverlayBar = lazy(() => import('../studio/CaptureOverlayBar'));
const StoryboardDirectorModal = lazy(() => import('../studio/StoryboardDirectorModal'));
const MotionRecipesModal = lazy(() => import('../studio/MotionRecipesModal'));
const ShapesAndSvgModal = lazy(() => import('../studio/ShapesAndSvgModal'));
const MdtbmwMotionStudioModal = lazy(() => import('../studio/MdtbmwMotionStudioModal'));

const ASPECT_MAP = Object.fromEntries(db.aspectRatios.map((a) => [a.id, a]));

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    if (file.type.startsWith('video/') || file.type.startsWith('audio/')) {
      resolve(URL.createObjectURL(file));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function applyPoseMutationToTrack(basePose, clips, curT, updater, splitIfMidClip = true, autoRecord = false, label = '3D Move') {
  if (!clips || clips.length === 0) {
    const nextPose = updater(basePose);
    if (autoRecord && curT > 0.12) {
      return {
        nextBase: basePose,
        nextClips: [
          {
            id: makeId('kf'),
            label,
            startTime: 0,
            endTime: Number(curT.toFixed(2)),
            easing: 'inOutCubic',
            from: cloneDeep(basePose),
            to: cloneDeep(nextPose),
          },
        ],
      };
    }
    return { nextBase: nextPose, nextClips: [] };
  }
  const nextClips = cloneDeep(clips).sort((a, b) => a.startTime - b.startTime);
  const eps = 0.14;

  let touchedBoundary = false;
  for (const clip of nextClips) {
    if (Math.abs(clip.startTime - curT) <= eps) {
      clip.from = updater(clip.from);
      touchedBoundary = true;
    }
    if (Math.abs(clip.endTime - curT) <= eps) {
      clip.to = updater(clip.to);
      touchedBoundary = true;
    }
  }
  if (touchedBoundary) return { nextBase: updater(basePose), nextClips };

  if (curT < nextClips[0].startTime) {
    nextClips[0].from = updater(nextClips[0].from);
    return { nextBase: updater(basePose), nextClips };
  }

  const last = nextClips[nextClips.length - 1];
  if (curT > last.endTime) {
    if (autoRecord && curT - last.endTime > 0.15) {
      const fromPose = cloneDeep(last.to);
      const toPose = updater(last.to);
      nextClips.push({
        id: makeId('kf'),
        label: `${label} ${nextClips.length + 1}`,
        startTime: Number(last.endTime.toFixed(2)),
        endTime: Number(curT.toFixed(2)),
        easing: 'inOutCubic',
        from: fromPose,
        to: toPose,
      });
      return { nextBase: toPose, nextClips };
    }
    last.to = updater(last.to);
    return { nextBase: updater(basePose), nextClips };
  }

  for (let i = 0; i < nextClips.length; i++) {
    const c = nextClips[i];
    if (curT > c.startTime && curT < c.endTime) {
      const livePose = evaluateAnimationTrack(basePose, nextClips, curT);
      const updatedPose = updater(livePose);
      if (splitIfMidClip && c.endTime - c.startTime >= 0.36) {
        const tSplit = Number(curT.toFixed(2));
        nextClips.splice(
          i,
          1,
          { ...cloneDeep(c), id: c.id, endTime: tSplit, to: updatedPose },
          { ...cloneDeep(c), id: makeId('split'), label: `${c.label || 'Move'} (2)`, startTime: tSplit, from: updatedPose }
        );
      } else if (curT - c.startTime <= c.endTime - curT) {
        c.from = updatedPose;
      } else {
        c.to = updatedPose;
      }
      return { nextBase: updatedPose, nextClips };
    }
    const nextC = nextClips[i + 1];
    if (nextC && curT >= c.endTime && curT <= nextC.startTime) {
      const livePose = evaluateAnimationTrack(basePose, nextClips, curT);
      const updatedPose = updater(livePose);
      c.to = updatedPose;
      nextC.from = updatedPose;
      return { nextBase: updatedPose, nextClips };
    }
  }

  return { nextBase: updater(basePose), nextClips };
}

export default function StudioView({
  project,
  assets,
  brandKits = [],
  resolvedTheme = 'dark',
  canUndo,
  canRedo,
  savedLabel,
  onToggleQuickTheme,
  onOpenKickoff,
  onUndo,
  onRedo,
  onUpdateProject,
  onAddAsset,
  onOpenDrawer,
  onNotify,
}) {
  const activeSlide = useMemo(
    () => project.slides.find((s) => s.id === project.activeSlideId) || project.slides[0],
    [project.slides, project.activeSlideId]
  );
  const activeDesignSystem = useMemo(() => getActiveDesignSystem(project), [project]);

  const [activeTab, setActiveTab] = useState('mockup'); // 'slide' | 'mockup' | 'text' | 'audio'
  const [leftSubMode, setLeftSubMode] = useState('style'); // 'style' | 'animate'
  const [selectedDeviceUid, setSelectedDeviceUid] = useState(activeSlide.devices?.[0]?.uid || null);
  const [selectedAnimClip, setSelectedAnimClip] = useState(null);
  const [selectedOverlayId, setSelectedOverlayId] = useState(activeSlide.overlays?.[0]?.id || null);
  const [multiSelectedIds, setMultiSelectedIds] = useState([]);
  const [selectedScreenZoomId, setSelectedScreenZoomId] = useState(null);
  const [autoKeyEnabled, setAutoKeyEnabled] = useState(false);

  const [canvasTool, setCanvasTool] = useState('select'); // 'select' | 'hand' | 'draw' | 'line' | 'box' | 'circle' | 'record'
  const [stageZoom, setStageZoom] = useState(1);
  const [stagePan, setStagePan] = useState({ x: 0, y: 0 });
  const [transformBox, setTransformBox] = useState(null); // { x, y, w, h, kind, id }
  const [stageCursorMode, setStageCursorMode] = useState('orbit'); // 'orbit' | 'move' | 'orbiting'
  const [contextMenu, setContextMenu] = useState({ open: false, x: 0, y: 0, targetKind: null, targetId: null });

  const [currentTime, setCurrentTime] = useState(() => Math.min(1.5, activeSlide.duration || 4));
  const [isPlaying, setIsPlaying] = useState(false);
  const [playAllSlides, setPlayAllSlides] = useState(false);
  const [focusTextNonce, setFocusTextNonce] = useState(0);
  const [performanceMode, setPerformanceMode] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [mobileSheet, setMobileSheet] = useState(null); // null | 'left' | 'right' for full mobile editing!
  const [gesturesOn, setGesturesOn] = useState(true);

  const [captureOpen, setCaptureOpen] = useState(false);
  const [directorOpen, setDirectorOpen] = useState(false);
  const [recipesOpen, setRecipesOpen] = useState(false);
  const [shapesSvgOpen, setShapesSvgOpen] = useState(false);
  const [mdtbmwStudioOpen, setMdtbmwStudioOpen] = useState(false);
  const [mdtbmwStudioTab, setMdtbmwStudioTab] = useState('pack');
  const [mdtbmwDocked, setMdtbmwDocked] = useState(false);
  const [lastRecipeId, setLastRecipeId] = useState(null);
  const [aspectOpen, setAspectOpen] = useState(false);
  const [addSlideOpen, setAddSlideOpen] = useState(false);
  const [deviceModalMode, setDeviceModalMode] = useState(null);
  const [wallpapersOpen, setWallpapersOpen] = useState(false);
  const [envsOpen, setEnvsOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [dragOverStage, setDragOverStage] = useState(false);

  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [exportProgress, setExportProgress] = useState(0);

  const exportAbortRef = useRef(null);
  const stageWrapRef = useRef(null);
  const displayCanvasRef = useRef(null);
  const engineRef = useRef(null);
  const mediaCacheRef = useRef(new Map());
  const overlayBoundsRef = useRef(new Map());
  const cameraClipboardRef = useRef(null);
  const imageOverlayInputRef = useRef(null);
  const audioInputRef = useRef(null);
  const audioElementsRef = useRef(new Map());
  const prevSfxTimeRef = useRef(0);
  const autoSfxRef = useRef(project.autoSfx !== false);
  autoSfxRef.current = project.autoSfx !== false;

  const [stageBox, setStageBox] = useState({ width: 760, height: 570 });

  const aspectSpec = useMemo(() => {
    if (project.aspectRatio === 'custom') {
      return {
        id: 'custom',
        label: 'Custom',
        ratioLabel: `${project.customWidth || 1600}×${project.customHeight || 1200}`,
        width: Math.max(320, project.customWidth || 1600),
        height: Math.max(320, project.customHeight || 1200),
      };
    }
    return ASPECT_MAP[project.aspectRatio] || db.aspectRatios[0];
  }, [project.aspectRatio, project.customWidth, project.customHeight]);

  const aspectRatioNum = aspectSpec.width / aspectSpec.height;

  // Build render-ready project view combining active slide + project mode/aspect
  const renderProject = useMemo(
    () => ({
      ...activeSlide,
      mode: project.mode,
      aspectRatio: project.aspectRatio,
    }),
    [activeSlide, project.mode, project.aspectRatio]
  );

  const renderProjRef = useRef(renderProject);
  renderProjRef.current = renderProject;
  const slidesRef = useRef(project.slides);
  slidesRef.current = project.slides;
  const activeSlideIdRef = useRef(activeSlide.id);
  activeSlideIdRef.current = activeSlide.id;
  const playAllRef = useRef(playAllSlides);
  playAllRef.current = playAllSlides;
  const snapGuidesRef = useRef(null);
  const activeStrokeRef = useRef(null);
  const gesturesOnRef = useRef(gesturesOn);
  gesturesOnRef.current = gesturesOn;
  const stageZoomRef = useRef(stageZoom);
  stageZoomRef.current = stageZoom;
  const stagePanRef = useRef(stagePan);
  stagePanRef.current = stagePan;
  const canvasToolRef = useRef(canvasTool);
  canvasToolRef.current = canvasTool;
  const transformBoxRef = useRef(transformBox);
  transformBoxRef.current = transformBox;
  const lastBoxSigRef = useRef('');
  const onUpdateProjectRef = useRef(onUpdateProject);
  onUpdateProjectRef.current = onUpdateProject;
  const timeRef = useRef(currentTime);
  timeRef.current = currentTime;
  const playingRef = useRef(isPlaying);
  playingRef.current = isPlaying;
  const selDevRef = useRef(selectedDeviceUid);
  selDevRef.current = selectedDeviceUid;
  const selOvRef = useRef(selectedOverlayId);
  selOvRef.current = selectedOverlayId;
  const perfRef = useRef(performanceMode);
  perfRef.current = performanceMode;
  const dirtyRef = useRef(true);
  const wakeRenderRef = useRef(null);
  const perfGovRef = useRef(null);
  if (!perfGovRef.current) perfGovRef.current = createPerfGovernor();

  useEffect(() => {
    perfGovRef.current.setManualMode(performanceMode ? 'eco' : 'auto');
    dirtyRef.current = true;
    wakeRenderRef.current?.();
  }, [performanceMode]);

  useEffect(() => {
    dirtyRef.current = true;
    wakeRenderRef.current?.();
  }, [renderProject, currentTime, selectedDeviceUid, selectedOverlayId, stageBox, resolvedTheme, isPlaying, playAllSlides]);

  // Helper to update ONLY the active slide cleanly + auto-sync WCAG contrast when background changes!
  const updateActiveSlide = useCallback(
    (slideUpdater) => {
      onUpdateProject((p) => {
        const ds = getActiveDesignSystem(p);
        return {
          ...p,
          slides: p.slides.map((s) => {
            if (s.id !== p.activeSlideId) return s;
            const nextSlide = slideUpdater(s);
            const bgChanged =
              nextSlide.background?.type !== s.background?.type ||
              nextSlide.background?.color !== s.background?.color ||
              nextSlide.background?.surfaceId !== s.background?.surfaceId ||
              nextSlide.background?.wallpaperId !== s.background?.wallpaperId;
            if (!bgChanged) return nextSlide;

            // Background changed -> auto-adapt all autoContrast text, SVG, shape & drawn inks so nothing vanishes!
            const bgHex = estimateSlideBackdropHex(nextSlide);
            const smartInk = resolveSmartContrastColor(bgHex, ds);
            return {
              ...nextSlide,
              overlays: (nextSlide.overlays || []).map((ov) => {
                if (ov.autoContrast === false) return ov;
                if (ov.type === 'text' && (ov.fillPreset || 'solid') === 'solid' && !(ov.bgOpacity > 25)) {
                  return { ...ov, color: smartInk.color };
                }
                if (ov.type === 'svg' && ov.overrideColor !== false) {
                  return { ...ov, color: smartInk.color };
                }
                if (ov.type === 'shape' || ov.type === 'drawn') {
                  return { ...ov, strokeColor: smartInk.color };
                }
                return ov;
              }),
            };
          }),
        };
      });
    },
    [onUpdateProject]
  );

  // Live evaluated camera & device pose at currentTime
  const liveCamera = useMemo(() => {
    const base = {
      posX: activeSlide.camera?.posX || 0,
      posY: activeSlide.camera?.posY || 0,
      posZ: activeSlide.camera?.posZ || 9.6,
      rotX: activeSlide.camera?.rotX || 0,
      rotY: activeSlide.camera?.rotY || 0,
      rotZ: activeSlide.camera?.rotZ || 0,
      fov: activeSlide.camera?.fov ?? 34,
      handheld: activeSlide.camera?.handheld ?? 0,
    };
    return evaluateAnimationTrack(base, activeSlide.cameraAnimations || [], currentTime);
  }, [activeSlide.camera, activeSlide.cameraAnimations, currentTime]);

  const selectedDevice = useMemo(
    () => activeSlide.devices.find((d) => d.uid === selectedDeviceUid) || activeSlide.devices[0] || null,
    [activeSlide.devices, selectedDeviceUid]
  );

  const liveDevicePose = useMemo(
    () => (selectedDevice ? evaluateDevicePose(selectedDevice, currentTime) : null),
    [selectedDevice, currentTime]
  );

  const liveSelectedAnimClip = useMemo(() => {
    if (!selectedAnimClip) return null;
    if (selectedAnimClip.kind === 'camera') {
      const found = (activeSlide.cameraAnimations || []).find((c) => c.id === selectedAnimClip.clip.id);
      return found ? { kind: 'camera', clip: found } : null;
    }
    const dev = activeSlide.devices.find((d) => d.uid === selectedAnimClip.deviceUid);
    const found = dev?.animations?.find((c) => c.id === selectedAnimClip.clip.id);
    return found ? { kind: 'device', deviceUid: dev.uid, clip: found } : null;
  }, [selectedAnimClip, activeSlide]);

  const liveSelectedOverlay = useMemo(
    () => (activeSlide.overlays || []).find((o) => o.id === selectedOverlayId) || activeSlide.overlays?.[0] || null,
    [activeSlide.overlays, selectedOverlayId]
  );

  useEffect(() => {
    if (!activeSlide.devices.some((d) => d.uid === selectedDeviceUid)) {
      setSelectedDeviceUid(activeSlide.devices[0]?.uid || null);
    }
  }, [activeSlide.devices, selectedDeviceUid]);

  // Audio playback sync
  useEffect(() => {
    const map = audioElementsRef.current;
    const tracks = activeSlide.audioTracks || [];
    const ids = new Set(tracks.map((t) => t.id));
    for (const [id, el] of map.entries()) {
      if (!ids.has(id)) {
        el.pause();
        map.delete(id);
      }
    }
    for (const tr of tracks) {
      let el = map.get(tr.id);
      if (!el) {
        el = new Audio(getResolvedVaultUrlSync(tr.url) || tr.url);
        el.loop = !tr.isVoiceover;
        map.set(tr.id, el);
      }
      el.muted = Boolean(tr.muted);
      el.volume = Math.max(0, Math.min(1, tr.volume ?? 0.9));
      if (isPlaying) {
        if (Math.abs(el.currentTime - currentTime) > 0.35) {
          try {
            el.currentTime = currentTime;
          } catch {
            // ignore
          }
        }
        el.play().catch(() => {});
      } else {
        el.pause();
      }
    }
  }, [isPlaying, activeSlide.audioTracks]);

  useEffect(() => {
    return () => {
      for (const el of audioElementsRef.current.values()) el.pause();
      audioElementsRef.current.clear();
    };
  }, []);

  // v6.0 Background Video Track Preloader (registers bg:<url> in mediaCache for live preview + sync)
  useEffect(() => {
    const bgUrl = activeSlide.background?.type === 'video' ? activeSlide.background?.customVideoUrl : null;
    if (!bgUrl) return undefined;
    const cacheKey = `bg:${bgUrl}`;
    const cache = mediaCacheRef.current;
    if (!cache.has(cacheKey)) {
      const vid = document.createElement('video');
      vid.src = getResolvedVaultUrlSync(bgUrl) || bgUrl;
      vid.muted = true;
      vid.playsInline = true;
      vid.crossOrigin = 'anonymous';
      vid.preload = 'auto';
      const triggerDraw = () => {
        dirtyRef.current = true;
        wakeRenderRef.current?.();
      };
      vid.addEventListener('loadeddata', triggerDraw);
      vid.addEventListener('seeked', triggerDraw);
      cache.set(cacheKey, { kind: 'video', element: vid });
      vid.load();
    }
    dirtyRef.current = true;
    wakeRenderRef.current?.();
    return undefined;
  }, [activeSlide.background?.type, activeSlide.background?.customVideoUrl]);

  // Responsive stage box
  useEffect(() => {
    const computeBox = () => {
      if (!stageWrapRef.current) return;
      const rect = stageWrapRef.current.getBoundingClientRect();
      const maxW = Math.max(240, rect.width - 52);
      const maxH = Math.max(190, rect.height - 122);
      let w = maxW;
      let h = w / aspectRatioNum;
      if (h > maxH) {
        h = maxH;
        w = h * aspectRatioNum;
      }
      setStageBox({ width: Math.round(w), height: Math.round(h) });
    };
    computeBox();
    const ro = new ResizeObserver(computeBox);
    if (stageWrapRef.current) ro.observe(stageWrapRef.current);
    return () => ro.disconnect();
  }, [aspectRatioNum, project.mode, focusMode]);

  // Mount Three.js 3D Engine & Low-End PC Dirty-Frame Demand Render Loop (0% idle GPU!)
  useEffect(() => {
    const engine = new LvnRotate3DEngine();
    engineRef.current = engine;
    const mediaCache = mediaCacheRef.current;
    const gov = perfGovRef.current;

    let rafId = 0;
    let lastTs = performance.now();
    let disposed = false;

    const hasLivePlayingVideo = () => {
      for (const item of mediaCache.values()) {
        if ((item.kind === 'video' || item.kind === 'webcam') && item.element && !item.element.paused && item.element.readyState >= 2) {
          return true;
        }
      }
      return false;
    };

    const scheduleNext = () => {
      if (!disposed && !rafId) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };
    wakeRenderRef.current = scheduleNext;

    if (typeof window !== 'undefined') {
      window.__lvnPerf = () => ({
        ...gov.getMetrics(),
        idleSleeping: rafId === 0,
      });
    }

    const loop = (now) => {
      rafId = 0;
      if (disposed) return;

      const dt = Math.max(0, Math.min(0.05, (now - lastTs) / 1000));
      lastTs = now;

      const proj = renderProjRef.current;
      const slides = slidesRef.current;
      const dur = Math.max(0.5, proj.duration || 4);
      let t = timeRef.current;
      let transitioned = false;

      if (playingRef.current) {
        const prevT = t;
        t = t + dt;
        // Fire live procedural Auto-SFX Studio Foley when crossing event beats!
        if (autoSfxRef.current) {
          const evs = collectSlideAutoSfxEvents(proj, 0, playAllRef.current && slides.length > 1);
          for (const ev of evs) {
            if (ev.time > prevT && ev.time <= t) {
              playSfxPreview(ev.kind, ev.gain);
            }
          }
        }
        if (playAllRef.current && slides.length > 1) {
          const curIdx = Math.max(0, slides.findIndex((s) => s.id === activeSlideIdRef.current));
          const nextIdx = (curIdx + 1) % slides.length;
          const nextSlide = slides[nextIdx];
          if (t >= dur) {
            t = 0;
            timeRef.current = 0;
            setCurrentTime(0);
            activeSlideIdRef.current = nextSlide.id;
            onUpdateProjectRef.current((p) => ({ ...p, activeSlideId: nextSlide.id }));
          } else {
            timeRef.current = t;
            setCurrentTime(t);
          }
        } else {
          if (t > dur) t = 0;
          timeRef.current = t;
          setCurrentTime(t);
        }
      }

      const activeVid = hasLivePlayingVideo();
      const shaderAnim = proj.background?.type === 'shader' && playingRef.current;
      const shouldDraw = gov.shouldRenderFrame({
        isPlaying: playingRef.current,
        isDirty: dirtyRef.current,
        isDragging: Boolean(snapGuidesRef.current || activeStrokeRef.current),
        hasActiveVideo: activeVid,
        isShaderAnimating: shaderAnim,
      });

      if (!shouldDraw) {
        return; // Sleep at 0% GPU until state changes or playback starts!
      }
      dirtyRef.current = false;

      // Sync uploaded screen & webcam videos cleanly to deterministic timeline clock!
      syncSlideVideosToClock(proj, t, mediaCache, { isPlaying: playingRef.current, exactSeek: false });

      const canvas = displayCanvasRef.current;
      if (canvas) {
        const tStart = performance.now();
        const metrics = gov.getMetrics();
        const maxWinDpr = Math.min(window.devicePixelRatio || 1, 2);
        const dpr = perfRef.current ? Math.min(1, metrics.previewDpr) : Math.min(maxWinDpr, metrics.previewDpr);
        const rw = Math.max(240, Math.round(canvas.clientWidth * dpr));
        const rh = Math.max(180, Math.round(canvas.clientHeight * dpr));

        if (playingRef.current && playAllRef.current && slides.length > 1) {
          const transType = proj.transition?.type || 'crossfade';
          const transDur = transType !== 'none' ? Math.min(dur * 0.4, Math.max(0.15, proj.transition?.duration ?? 0.45)) : 0;
          if (transDur > 0 && t >= dur - transDur) {
            const curIdx = Math.max(0, slides.findIndex((s) => s.id === activeSlideIdRef.current));
            const nextSlide = slides[(curIdx + 1) % slides.length];
            const tp = (t - (dur - transDur)) / Math.max(0.01, transDur);
            renderTransitionedFrame({
              targetCanvas: canvas,
              engine,
              fromSlide: proj,
              toSlide: { ...nextSlide, mode: 'timeline' },
              fromTime: t,
              toTime: Math.min(nextSlide.duration || 4, tp * transDur),
              progress: tp,
              transitionType: transType,
              width: rw,
              height: rh,
              mediaCache,
              isExport: false,
            });
            overlayBoundsRef.current = new Map();
            transitioned = true;
          }
        }

        if (!transitioned) {
          const bounds = renderCompositeFrame({
            targetCanvas: canvas,
            engine,
            project: proj,
            time: t,
            width: rw,
            height: rh,
            mediaCache,
            selectedDeviceUid: selDevRef.current,
            selectedOverlayId: selOvRef.current,
            snapGuides: snapGuidesRef.current,
            activeStroke: activeStrokeRef.current,
            isExport: false,
            isPlaying: playingRef.current,
            perfSkipBlur: metrics.skipLiveBlur,
            shaderScale: metrics.shaderScale,
          });
          overlayBoundsRef.current = bounds;

          // Sync 8-handle Canva/Figma Selection Box for active 2D Overlay OR 3D Device!
          const cssW = canvas.clientWidth || 1;
          const cssH = canvas.clientHeight || 1;
          const scaleX = cssW / Math.max(1, canvas.width);
          const scaleY = cssH / Math.max(1, canvas.height);
          let nextBox = null;
          if (selOvRef.current && bounds.has(selOvRef.current)) {
            const b = bounds.get(selOvRef.current);
            nextBox = {
              x: b.x * scaleX,
              y: b.y * scaleY,
              w: b.w * scaleX,
              h: b.h * scaleY,
              kind: 'overlay',
              id: selOvRef.current,
            };
          } else if (selDevRef.current && !activeStrokeRef.current) {
            const devBox = engine.projectDeviceBoundsTo2D(selDevRef.current, cssW, cssH);
            if (devBox) {
              nextBox = { ...devBox, kind: 'device', id: selDevRef.current };
            }
          }
          const sig = nextBox
            ? `${nextBox.kind}:${nextBox.id}:${Math.round(nextBox.x)}:${Math.round(nextBox.y)}:${Math.round(nextBox.w)}:${Math.round(nextBox.h)}`
            : 'none';
          if (sig !== lastBoxSigRef.current) {
            lastBoxSigRef.current = sig;
            setTransformBox(nextBox);
          }
        }
        gov.recordFrameMs(performance.now() - tStart);
      }

      if (playingRef.current || activeVid || Boolean(snapGuidesRef.current) || Boolean(activeStrokeRef.current) || dirtyRef.current) {
        scheduleNext();
      }
    };

    scheduleNext();
    const settleTimer = setTimeout(() => {
      dirtyRef.current = true;
      scheduleNext();
    }, 380);
    document.fonts?.ready?.then(() => {
      if (!disposed) {
        dirtyRef.current = true;
        scheduleNext();
      }
    });
    return () => {
      disposed = true;
      clearTimeout(settleTimer);
      wakeRenderRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      engine.dispose();
      engineRef.current = null;
    };
  }, []);

  // Unified Camera Live Mutation (records keyframe ONLY when Auto-Key is ON or updating an active keyframe!)
  const updateCameraLive = useCallback(
    (updater, { splitIfMidClip = true } = {}) => {
      const autoRec = project.mode === 'timeline' && autoKeyEnabled && !isPlayingRef.current;
      updateActiveSlide((s) => {
        const base = {
          posX: s.camera?.posX || 0,
          posY: s.camera?.posY || 0,
          posZ: s.camera?.posZ || 9.6,
          rotX: s.camera?.rotX || 0,
          rotY: s.camera?.rotY || 0,
          rotZ: s.camera?.rotZ || 0,
          fov: s.camera?.fov ?? 34,
          handheld: s.camera?.handheld ?? 0,
        };
        const { nextBase, nextClips } = applyPoseMutationToTrack(
          base,
          s.cameraAnimations || [],
          timeRef.current,
          updater,
          splitIfMidClip,
          autoRec,
          'Camera Keyframe'
        );
        return { ...s, camera: { ...s.camera, ...nextBase }, cameraAnimations: nextClips };
      });
    },
    [project.mode, updateActiveSlide]
  );

  // Unified Device Live Pose Mutation (records keyframe ONLY when Auto-Key is ON or updating an active keyframe!)
  const updateDevicePoseLive = useCallback(
    (uid, updater) => {
      const autoRec = project.mode === 'timeline' && autoKeyEnabled && !isPlayingRef.current;
      updateActiveSlide((s) => ({
        ...s,
        devices: s.devices.map((d) => {
          if (d.uid !== uid) return d;
          const base = {
            x: d.position?.x || 0,
            y: d.position?.y || 0,
            z: d.position?.z || 0,
            rx: d.rotation?.x || 0,
            ry: d.rotation?.y || 0,
            rz: d.rotation?.z || 0,
            sx: d.scale?.x ?? 1,
            sy: d.scale?.y ?? 1,
            sz: d.scale?.z ?? 1,
            lidAngle: d.lidAngle ?? 108,
          };
          const { nextBase, nextClips } = applyPoseMutationToTrack(base, d.animations || [], timeRef.current, updater, true, autoRec, '3D Move');
          return {
            ...d,
            position: { x: nextBase.x, y: nextBase.y, z: nextBase.z },
            rotation: { x: nextBase.rx, y: nextBase.ry, z: nextBase.rz },
            scale: { x: nextBase.sx, y: nextBase.sy, z: nextBase.sz },
            lidAngle: nextBase.lidAngle,
            animations: nextClips,
          };
        }),
      }));
    },
    [project.mode, updateActiveSlide]
  );

  const handleUpdateDevice = useCallback(
    (uid, patch) => {
      updateActiveSlide((s) => ({
        ...s,
        devices: s.devices.map((d) => (d.uid === uid ? { ...d, ...patch } : d)),
      }));
    },
    [updateActiveSlide]
  );

  const handleUploadScreenMedia = useCallback(
    async (deviceUid, file) => {
      if (!file) return;
      const isVideo = file.type.startsWith('video/');
      const saved = await saveMediaToVault(file, file.name);
      onAddAsset({
        id: makeId('asset'),
        name: file.name,
        kind: isVideo ? 'video' : 'image',
        url: saved.vaultUri,
        createdAt: Date.now(),
      });
      handleUpdateDevice(deviceUid, {
        customScreenUrl: saved.vaultUri,
        customScreenType: isVideo ? 'video' : 'image',
      });
      onNotify(`Saved & applied ${file.name} to screen`);
    },
    [handleUpdateDevice, onAddAsset, onNotify]
  );

  const handleUploadGlbModel = useCallback(
    async (file) => {
      if (!file) return;
      const saved = await saveMediaToVault(file, file.name);
      const targetUid = selectedDeviceUid || activeSlide.devices[0]?.uid;
      if (targetUid) {
        handleUpdateDevice(targetUid, {
          deviceId: 'custom-glb',
          customModelUrl: saved.vaultUri,
        });
      }
      onNotify(`Imported 3D model: ${file.name}`);
    },
    [activeSlide.devices, handleUpdateDevice, onNotify, selectedDeviceUid]
  );

  const handleUploadBgImage = useCallback(
    async (file) => {
      if (!file) return;
      const saved = await saveMediaToVault(file, file.name);
      onAddAsset({ id: makeId('asset'), name: file.name, kind: 'image', url: saved.vaultUri, createdAt: Date.now() });
      updateActiveSlide((s) => ({
        ...s,
        background: { ...s.background, type: 'image', customImageUrl: saved.vaultUri },
      }));
      onNotify(`Set background: ${file.name}`);
    },
    [onAddAsset, onNotify, updateActiveSlide]
  );

  const handleAddAudioFile = useCallback(
    async (file) => {
      if (!file) return;
      const saved = await saveMediaToVault(file, file.name);
      updateActiveSlide((s) => ({
        ...s,
        audioTracks: [...(s.audioTracks || []), { id: makeId('aud'), name: file.name, url: saved.vaultUri, muted: false, volume: 0.9 }],
      }));
      onNotify(`Added audio: ${file.name}`);
    },
    [onNotify, updateActiveSlide]
  );

  const handleGenerateMusicBed = useCallback(
    async (styleId) => {
      try {
        const bed = await generateProceduralMusicBed(styleId, Math.max(8, activeSlide.duration * 2));
        updateActiveSlide((s) => ({
          ...s,
          audioTracks: [...(s.audioTracks || []), { id: makeId('aud'), name: bed.name, url: bed.url, peaks: bed.peaks, muted: false, volume: 0.72 }],
        }));
        onNotify(`Generated studio music bed: ${bed.name}`);
      } catch (err) {
        onNotify(`Music generator unavailable: ${err?.message || ''}`);
      }
    },
    [activeSlide.duration, onNotify, updateActiveSlide]
  );

  // Global keyboard shortcuts & Ctrl+V paste
  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((v) => !v);
        return;
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
        if (typing) return;
        e.preventDefault();
        if (e.shiftKey) onRedo();
        else onUndo();
        return;
      }
      if (e.key === 'Escape') {
        setCmdOpen(false);
        setAspectOpen(false);
        setAddSlideOpen(false);
        setDeviceModalMode(null);
        setWallpapersOpen(false);
        setEnvsOpen(false);
        setFocusMode(false);
        return;
      }
      if (typing) return;

      if (e.code === 'Space') {
        e.preventDefault();
        if (project.mode !== 'timeline') {
          onUpdateProject((p) => ({ ...p, mode: 'timeline' }));
          setIsPlaying(true);
        } else {
          setIsPlaying((v) => !v);
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const step = e.shiftKey ? 0.5 : 0.1;
        const delta = e.key === 'ArrowRight' ? step : -step;
        setIsPlaying(false);
        const dur = Math.max(0.5, renderProjRef.current.duration || 4);
        const nextT = Number(Math.max(0, Math.min(dur, timeRef.current + delta)).toFixed(2));
        timeRef.current = nextT;
        setCurrentTime(nextT);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        if (selOvRef.current) {
          e.preventDefault();
          const curOv = (renderProjRef.current.overlays || []).find((o) => o.id === selOvRef.current);
          if (curOv) {
            const copy = {
              ...cloneDeep(curOv),
              id: makeId('ov'),
              y: Math.min(45, (curOv.y || 0) + 8),
              ...(curOv.type === 'cursor' ? { endY: Math.min(45, (curOv.endY || 0) + 8) } : {}),
            };
            updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), copy] }));
            setSelectedOverlayId(copy.id);
            onNotify('Duplicated overlay layer');
          }
        }
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedAnimClip) {
          e.preventDefault();
          if (selectedAnimClip.kind === 'camera') {
            updateActiveSlide((s) => ({ ...s, cameraAnimations: (s.cameraAnimations || []).filter((c) => c.id !== selectedAnimClip.clip.id) }));
          } else {
            updateActiveSlide((s) => ({
              ...s,
              devices: s.devices.map((d) =>
                d.uid === selectedAnimClip.deviceUid ? { ...d, animations: (d.animations || []).filter((c) => c.id !== selectedAnimClip.clip.id) } : d
              ),
            }));
          }
          setSelectedAnimClip(null);
          onNotify('Deleted animation clip');
        } else if (selOvRef.current) {
          e.preventDefault();
          const delId = selOvRef.current;
          updateActiveSlide((s) => ({ ...s, overlays: (s.overlays || []).filter((o) => o.id !== delId) }));
          setSelectedOverlayId(null);
          onNotify('Deleted selected layer');
        }
      } else if (e.key === ']' && selOvRef.current) {
        e.preventDefault();
        const act = e.ctrlKey || e.metaKey ? 'front' : 'forward';
        const targetId = selOvRef.current;
        updateActiveSlide((s) => ({ ...s, overlays: reorderOverlays(s.overlays || [], targetId, act) }));
        onNotify(act === 'front' ? 'Brought layer to front' : 'Brought layer forward');
      } else if (e.key === '[' && selOvRef.current) {
        e.preventDefault();
        const act = e.ctrlKey || e.metaKey ? 'back' : 'backward';
        const targetId = selOvRef.current;
        updateActiveSlide((s) => ({ ...s, overlays: reorderOverlays(s.overlays || [], targetId, act) }));
        onNotify(act === 'back' ? 'Sent layer to back' : 'Sent layer backward');
      } else if (e.key.toLowerCase() === 'b') {
        handleSplitAtPlayhead();
      } else if (e.shiftKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        handleAddMarker();
      } else if (e.key.toLowerCase() === 's') {
        setActiveTab('slide');
      } else if (e.key.toLowerCase() === 'm') {
        setActiveTab('mockup');
      } else if (e.key.toLowerCase() === 't') {
        setActiveTab('text');
      } else if (e.key.toLowerCase() === 'v') {
        setCanvasTool('select');
      } else if (e.key.toLowerCase() === 'h') {
        setCanvasTool('hand');
      } else if (e.key.toLowerCase() === 'p') {
        setCanvasTool('draw');
      } else if (e.key.toLowerCase() === 'l') {
        setCanvasTool('line');
      } else if (e.key.toLowerCase() === 'r') {
        setCanvasTool('box');
      } else if (e.key.toLowerCase() === 'o') {
        setCanvasTool('circle');
      } else if (e.key.toLowerCase() === 'k') {
        setCanvasTool((cur) => (cur === 'record' ? 'select' : 'record'));
      } else if (e.key === '0') {
        setStageZoom(1);
        setStagePan({ x: 0, y: 0 });
      } else if (e.key.toLowerCase() === 'f') {
        setFocusMode((v) => !v);
      }
    };

    const onPaste = (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          const targetUid = selDevRef.current || renderProjRef.current.devices[0]?.uid;
          if (file && targetUid) handleUploadScreenMedia(targetUid, file);
          break;
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('paste', onPaste);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('paste', onPaste);
    };
  }, [handleUploadScreenMedia, onNotify, onRedo, onUndo, onUpdateProject, project.mode, selectedAnimClip, updateActiveSlide]);

  // Native { passive: false } Hover-Target Zoom & Pan Controller — browser page NEVER zooms!
  useEffect(() => {
    const stageEl = stageWrapRef.current;
    if (!stageEl) return undefined;
    return bindStageZoomAndPan(stageEl, {
      onZoomGesture: ({ clientX, clientY, scaleFactor, shiftKey }) => {
        if (!gesturesOnRef.current) return;
        const canvas = displayCanvasRef.current;
        const rect = canvas?.getBoundingClientRect();
        const target = resolveHoverZoomTarget({
          pointerX: clientX,
          pointerY: clientY,
          canvasRect: rect,
          canvasWidth: canvas?.width || 1,
          canvasHeight: canvas?.height || 1,
          overlayBounds: overlayBoundsRef.current,
          pickDeviceFn: (nx, ny) => engineRef.current?.pickDevice(nx, ny),
          activeOverlayId: selOvRef.current,
          activeDeviceUid: selDevRef.current,
        });

        if (target.kind === 'overlay' && target.id) {
          const ovId = target.id;
          updateActiveSlide((s) => ({
            ...s,
            overlays: (s.overlays || []).map((o) => {
              if (o.id !== ovId) return o;
              if (o.type === 'text') {
                return { ...o, fontSize: Math.round(Math.max(16, Math.min(280, (o.fontSize || 96) * scaleFactor))) };
              }
              if (o.type === 'image') {
                return { ...o, width: Math.round(Math.max(40, Math.min(1200, (o.width || 240) * scaleFactor))) };
              }
              return { ...o, scale: Number(Math.max(0.25, Math.min(3.5, (o.scale ?? 1) * scaleFactor)).toFixed(2)) };
            }),
          }));
          return;
        }

        if (target.kind === 'device' && target.id) {
          if (shiftKey) {
            updateCameraLive((cam) => ({
              ...cam,
              posZ: Number(Math.max(3.2, Math.min(26, (cam.posZ ?? 9.6) / scaleFactor)).toFixed(2)),
            }));
          } else {
            updateDevicePoseLive(target.id, (pose) => {
              const ns = Number(Math.max(0.25, Math.min(3.0, (pose.sx ?? 1) * scaleFactor)).toFixed(2));
              return { ...pose, sx: ns, sy: ns, sz: ns };
            });
          }
          return;
        }

        // Empty stage background -> zoom the Stage Viewport Container cleanly (25% - 400%)!
        setStageZoom((z) => clampStageZoom(z * scaleFactor));
      },
      onPanGesture: ({ dx, dy }) => {
        setStagePan((p) => ({ x: Math.round(p.x + dx), y: Math.round(p.y + dy) }));
      },
    });
  }, [updateActiveSlide, updateCameraLive, updateDevicePoseLive]);

  // WCAG 2.1 Canvas-Aware Auto-Contrast Solver — guarantees CR >= 4.5:1 against the slide canvas backdrop!
  const pickSmartInkForPoint = useCallback(
    (_xPct = 0, _yPct = 0) => {
      const bgHex = estimateSlideBackdropHex(activeSlide);
      return resolveSmartContrastColor(bgHex, activeDesignSystem);
    },
    [activeSlide, activeDesignSystem]
  );

  // Interactive Stage Pointer Drag: Select/Move 2D & 3D, Hand Pan, Draw-to-Animate, Record Live Motion!
  const handleStagePointerDown = (e) => {
    if (e.button !== 0 && e.button !== 1) return;
    if (!gesturesOn) return;
    const canvas = displayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const tool = e.button === 1 ? 'hand' : canvasToolRef.current;

    // 1. Dedicated 3D Orbit Tool (E) — drag anywhere on stage or over full-screen 3D devices!
    if (tool === 'orbit') {
      e.preventDefault();
      let lastX = e.clientX;
      let lastY = e.clientY;
      setStageCursorMode('orbiting');
      const onMove = (ev) => {
        const dx = ev.clientX - lastX;
        const dy = ev.clientY - lastY;
        lastX = ev.clientX;
        lastY = ev.clientY;
        if (Math.abs(dx) + Math.abs(dy) < 0.4) return;
        updateCameraLive((cam) => ({
          ...cam,
          rotY: Number(((cam.rotY || 0) + dx * 0.45).toFixed(1)),
          rotX: Number(Math.max(-65, Math.min(65, (cam.rotX || 0) + dy * 0.35)).toFixed(1)),
        }));
      };
      const onUp = () => {
        setStageCursorMode('orbit');
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    // 2. Hand Pan Tool
    if (tool === 'hand') {
      e.preventDefault();
      const startX = e.clientX;
      const startY = e.clientY;
      const origPan = { ...stagePanRef.current };
      const onMove = (ev) => {
        setStagePan({ x: Math.round(origPan.x + (ev.clientX - startX)), y: Math.round(origPan.y + (ev.clientY - startY)) });
      };
      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    // 2. Draw-to-Animate Tools (Draw / Line / Box / Circle)
    if (tool === 'draw' || tool === 'line' || tool === 'box' || tool === 'circle') {
      e.preventDefault();
      const toPct = (clientX, clientY) => ({
        x: Math.max(-50, Math.min(50, ((clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 100)),
        y: Math.max(-50, Math.min(50, ((clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 100)),
      });
      const firstPt = toPct(e.clientX, e.clientY);
      const smartInk = pickSmartInkForPoint(firstPt.x, firstPt.y);
      const strokePoints = [firstPt];
      activeStrokeRef.current = {
        points: strokePoints,
        color: smartInk.hex,
        strokeWidth: Math.max(2.5, activeDesignSystem.strokeWidth || 3),
      };
      dirtyRef.current = true;
      wakeRenderRef.current?.();

      const onMove = (ev) => {
        const pt = toPct(ev.clientX, ev.clientY);
        const last = strokePoints[strokePoints.length - 1];
        if (Math.hypot(pt.x - last.x, pt.y - last.y) >= 0.45) {
          strokePoints.push(pt);
          dirtyRef.current = true;
          wakeRenderRef.current?.();
        }
      };

      const onUp = (ev) => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        const endPt = toPct(ev.clientX, ev.clientY);
        const last = strokePoints[strokePoints.length - 1];
        if (Math.hypot(endPt.x - last.x, endPt.y - last.y) >= 0.4) {
          strokePoints.push(endPt);
        }
        const finalPts = [...strokePoints];
        activeStrokeRef.current = null;
        if (finalPts.length >= 2) {
          const classified = classifyAndConvertStroke(finalPts, tool);
          const ov = createDefaultDrawnOverlay(classified, project.mode === 'timeline' ? currentTime : 0, activeSlide.duration, {
            strokeColor: smartInk.hex,
            strokeWidth: Math.max(2.5, activeDesignSystem.strokeWidth || 3),
            snapClean: activeDesignSystem.roughifyDefault ? false : classified.snapClean,
          });
          onUpdateProject((p) => ({
            ...p,
            mode: 'timeline',
            slides: p.slides.map((s) => (s.id === p.activeSlideId ? { ...s, overlays: [...(s.overlays || []), ov] } : s)),
          }));
          setSelectedOverlayId(ov.id);
          setSelectedAnimClip(null);
          setActiveTab('text');
          setCurrentTime(ov.startTime);
          timeRef.current = ov.startTime;
          setIsPlaying(true);
          onNotify(`Created ${ov.name || ov.label || 'Drawn Motion'} — self-drawing!`);
        }
        if (!ev.shiftKey) setCanvasTool('select');
        dirtyRef.current = true;
        wakeRenderRef.current?.();
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    const dpr = canvas.width / Math.max(1, rect.width);
    const cx = (e.clientX - rect.left) * dpr;
    const cy = (e.clientY - rect.top) * dpr;

    // 3. Record Live Drag Motion Tool (60Hz grab & drag device -> smooth timeline keyframes!)
    if (tool === 'record') {
      const targetUid = selectedDeviceUid || activeSlide.devices[0]?.uid;
      const dev = activeSlide.devices.find((d) => d.uid === targetUid);
      if (!dev) return;
      e.preventDefault();
      if (project.mode !== 'timeline') onUpdateProject((p) => ({ ...p, mode: 'timeline' }));
      setIsPlaying(true);
      const startX = e.clientX;
      const startY = e.clientY;
      const basePose = evaluateDevicePose(dev, timeRef.current);
      const unitsPerPx = engineRef.current?.getWorldUnitsPerPixel(rect.height / Math.max(0.25, stageZoomRef.current)) || 0.012;
      const samples = [{ t: timeRef.current, x: basePose.x, y: basePose.y }];

      const onMove = (ev) => {
        const dxW = ((ev.clientX - startX) / Math.max(0.25, stageZoomRef.current)) * unitsPerPx;
        const dyW = -((ev.clientY - startY) / Math.max(0.25, stageZoomRef.current)) * unitsPerPx;
        const nx = Number((basePose.x + dxW).toFixed(2));
        const ny = Number((basePose.y + dyW).toFixed(2));
        samples.push({ t: timeRef.current, x: nx, y: ny });
        handleUpdateDevice(dev.uid, { position: { ...dev.position, x: nx, y: ny } });
      };

      const onUp = () => {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
        setIsPlaying(false);
        const recordedClips = simplifyRecordedMotionToClips(samples, basePose, makeId);
        if (recordedClips.length > 0) {
          handleUpdateDevice(dev.uid, { animations: [...(dev.animations || []), ...recordedClips] });
          onNotify(`Recorded ${recordedClips.length} live motion keyframes!`);
        }
        setCanvasTool('select');
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    // 4. Deterministic 2-Zone Spatial Pointer Router:
    //    - Inside active node / Front Overlay / 3D Device Container -> Move directly (4px deadzone, zero click-snap)
    //    - Outside object container / empty stage -> Smooth 3D Orbit (zero modifier keys needed!)
    const cssX = (e.clientX - rect.left) / Math.max(0.15, stageZoomRef.current);
    const cssY = (e.clientY - rect.top) / Math.max(0.15, stageZoomRef.current);
    const ndcX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ndcY = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    const activeDevBox =
      transformBoxRef.current && transformBoxRef.current.kind === 'device' ? transformBoxRef.current : null;

    const hit = resolveStagePointerHit({
      cx,
      cy,
      cssX,
      cssY,
      ndcX,
      ndcY,
      overlays: activeSlide.overlays || [],
      overlayBounds: overlayBoundsRef.current,
      activeOverlayId: selOvRef.current,
      activeDeviceUid: selDevRef.current,
      activeDeviceBox: activeDevBox,
      pickDeviceFn: (nx, ny) => engineRef.current?.pickDevice(nx, ny),
    });

    if (hit.kind === 'overlay' && hit.id) {
      const ovId = hit.id;
      if (e.shiftKey) {
        setMultiSelectedIds((prev) => {
          const base = prev.length > 0 ? prev : selectedOverlayId ? [selectedOverlayId] : [];
          return base.includes(ovId) ? base.filter((id) => id !== ovId) : [...base, ovId];
        });
        setSelectedOverlayId(ovId);
        return;
      }
      setMultiSelectedIds([]);
      setSelectedOverlayId(ovId);
      setSelectedAnimClip(null);
      setActiveTab('text');
      const startX = e.clientX;
      const startY = e.clientY;
      let hasDragged = false;
      const origOv = (activeSlide.overlays || []).find((o) => o.id === ovId);
      const origX = origOv?.type === 'cursor' ? (origOv.endX ?? origOv.x ?? 0) : (origOv?.x || 0);
      const origY = origOv?.type === 'cursor' ? (origOv.endY ?? origOv.y ?? 0) : (origOv?.y || 0);
      const onMove = (ev) => {
        if (!hasDragged) {
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 4) return;
          hasDragged = true;
        }
        const dxPct = ((ev.clientX - startX) / Math.max(1, rect.width)) * 100;
        const dyPct = ((ev.clientY - startY) / Math.max(1, rect.height)) * 100;
        const rawX = Math.max(-50, Math.min(50, origX + dxPct));
        const rawY = Math.max(-50, Math.min(50, origY + dyPct));
        const snapX = !ev.altKey && Math.abs(rawX) <= 1.2;
        const snapY = !ev.altKey && Math.abs(rawY) <= 1.2;
        const nextX = snapX ? 0 : Number(rawX.toFixed(1));
        const nextY = snapY ? 0 : Number(rawY.toFixed(1));
        snapGuidesRef.current = snapX || snapY ? { snapX, snapY } : null;

        updateActiveSlide((s) => ({
          ...s,
          overlays: s.overlays.map((o) =>
            o.id === ovId
              ? o.type === 'cursor'
                ? { ...o, x: nextX, y: nextY, endX: nextX, endY: nextY }
                : { ...o, x: nextX, y: nextY }
              : o
          ),
        }));
      };
      const onUp = () => {
        snapGuidesRef.current = null;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    setSelectedOverlayId(null);
    setMultiSelectedIds([]);

    if (hit.kind === 'device' && hit.id && !e.altKey) {
      const hitUid = hit.id;
      setSelectedDeviceUid(hitUid);
      setActiveTab('mockup');
      const hitDev = activeSlide.devices.find((d) => d.uid === hitUid);
      const origPose = hitDev ? evaluateDevicePose(hitDev, timeRef.current) : { x: 0, y: 0 };
      const startX = e.clientX;
      const startY = e.clientY;
      let hasDragged = false;
      const unitsPerPx = engineRef.current?.getWorldUnitsPerPixel(rect.height / Math.max(0.25, stageZoomRef.current)) || 0.012;
      const onMove = (ev) => {
        if (!hasDragged) {
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) < 4) return;
          hasDragged = true;
        }
        const dxW = ((ev.clientX - startX) / Math.max(0.25, stageZoomRef.current)) * unitsPerPx;
        const dyW = -((ev.clientY - startY) / Math.max(0.25, stageZoomRef.current)) * unitsPerPx;
        const rawX = origPose.x + dxW;
        const rawY = origPose.y + dyW;
        const snapX = !ev.altKey && Math.abs(rawX) < 0.1;
        const snapY = !ev.altKey && Math.abs(rawY) < 0.1;
        snapGuidesRef.current = snapX || snapY ? { snapX, snapY } : null;
        updateDevicePoseLive(hitUid, (pose) => ({
          ...pose,
          x: snapX ? 0 : Number(rawX.toFixed(2)),
          y: snapY ? 0 : Number(rawY.toFixed(2)),
        }));
      };
      const onUp = () => {
        snapGuidesRef.current = null;
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      };
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
      return;
    }

    // 5. Outside Object Container / Empty Canvas -> Smooth 3D Orbital Rotation!
    const originX = e.clientX;
    const originY = e.clientY;
    let lastX = e.clientX;
    let lastY = e.clientY;
    let hasOrbited = false;
    setStageCursorMode('orbiting');
    const onMove = (ev) => {
      if (!hasOrbited) {
        if (Math.hypot(ev.clientX - originX, ev.clientY - originY) < 4) return;
        hasOrbited = true;
        lastX = ev.clientX;
        lastY = ev.clientY;
        return;
      }
      const dx = ev.clientX - lastX;
      const dy = ev.clientY - lastY;
      lastX = ev.clientX;
      lastY = ev.clientY;
      if (Math.abs(dx) + Math.abs(dy) < 0.5) return;
      updateCameraLive((cam) => ({
        ...cam,
        rotY: Number(((cam.rotY || 0) + dx * 0.45).toFixed(1)),
        rotX: Number(Math.max(-85, Math.min(85, (cam.rotX || 0) + dy * 0.45)).toFixed(1)),
      }));
    };
    const onUp = () => {
      setStageCursorMode('orbit');
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Hover cursor feedback: Move inside node, Orbit Grab outside container!
  const handleStagePointerMove = (e) => {
    if (canvasToolRef.current !== 'select' || !gesturesOnRef.current) return;
    const canvas = displayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / Math.max(1, rect.width);
    const cx = (e.clientX - rect.left) * dpr;
    const cy = (e.clientY - rect.top) * dpr;
    const cssX = (e.clientX - rect.left) / Math.max(0.15, stageZoomRef.current);
    const cssY = (e.clientY - rect.top) / Math.max(0.15, stageZoomRef.current);
    const ndcX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ndcY = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    const activeDevBox =
      transformBoxRef.current && transformBoxRef.current.kind === 'device' ? transformBoxRef.current : null;
    const hit = resolveStagePointerHit({
      cx,
      cy,
      cssX,
      cssY,
      ndcX,
      ndcY,
      overlays: activeSlide.overlays || [],
      overlayBounds: overlayBoundsRef.current,
      activeOverlayId: selOvRef.current,
      activeDeviceUid: selDevRef.current,
      activeDeviceBox: activeDevBox,
      pickDeviceFn: (nx, ny) => engineRef.current?.pickDevice(nx, ny),
    });
    const nextCursor = hit.kind === 'orbit' ? 'orbit' : 'move';
    setStageCursorMode((prev) => (prev === 'orbiting' || prev === nextCursor ? prev : nextCursor));
  };

  // Custom Studio Right-Click Context Menu on Stage (Never shows browser default menu!)
  const handleStageContextMenu = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const canvas = displayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / Math.max(1, rect.width);
    const cx = (e.clientX - rect.left) * dpr;
    const cy = (e.clientY - rect.top) * dpr;
    const cssX = (e.clientX - rect.left) / Math.max(0.15, stageZoomRef.current);
    const cssY = (e.clientY - rect.top) / Math.max(0.15, stageZoomRef.current);
    const ndcX = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ndcY = -(((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1);
    const activeDevBox =
      transformBoxRef.current && transformBoxRef.current.kind === 'device' ? transformBoxRef.current : null;

    const hit = resolveStagePointerHit({
      cx,
      cy,
      cssX,
      cssY,
      ndcX,
      ndcY,
      overlays: activeSlide.overlays || [],
      overlayBounds: overlayBoundsRef.current,
      activeOverlayId: selOvRef.current,
      activeDeviceUid: selDevRef.current,
      activeDeviceBox: activeDevBox,
      pickDeviceFn: (nx, ny) => engineRef.current?.pickDevice(nx, ny),
    });

    if (hit.kind === 'overlay' && hit.id) {
      setSelectedOverlayId(hit.id);
      setActiveTab('text');
      setContextMenu({ open: true, x: e.clientX, y: e.clientY, targetKind: 'overlay', targetId: hit.id });
    } else if (hit.kind === 'device' && hit.id) {
      setSelectedDeviceUid(hit.id);
      setSelectedOverlayId(null);
      setActiveTab('mockup');
      setContextMenu({ open: true, x: e.clientX, y: e.clientY, targetKind: 'device', targetId: hit.id });
    } else {
      setContextMenu({ open: true, x: e.clientX, y: e.clientY, targetKind: 'stage', targetId: null });
    }
  };

  // Atomic Layer Reordering (Bring to Front, Forward, Backward, Back, Front/Behind 3D, or Drag-Drop targetId)
  const handleReorderOverlay = useCallback(
    (overlayId, action) => {
      if (!overlayId) return;
      if (action && typeof action === 'object' && action.targetId) {
        updateActiveSlide((s) => {
          const list = [...(s.overlays || [])];
          const fromIdx = list.findIndex((o) => o.id === overlayId);
          const toIdx = list.findIndex((o) => o.id === action.targetId);
          if (fromIdx < 0 || toIdx < 0 || fromIdx === toIdx) return s;
          const [moved] = list.splice(fromIdx, 1);
          if (typeof action.behind === 'boolean') moved.behind = action.behind;
          const insertAt = list.findIndex((o) => o.id === action.targetId);
          list.splice(insertAt < 0 ? toIdx : insertAt, 0, moved);
          return { ...s, overlays: list };
        });
        onNotify('Reordered layer');
        return;
      }
      updateActiveSlide((s) => ({
        ...s,
        overlays: reorderOverlays(s.overlays || [], overlayId, action),
      }));
      const labels = {
        front: 'Brought to front',
        forward: 'Brought forward',
        backward: 'Sent backward',
        back: 'Sent to back',
        'to-behind-3d': 'Placed behind 3D device',
        'to-front-of-3d': 'Placed in front of 3D device',
        'toggle-3d-depth': 'Updated 3D layer depth',
      };
      if (labels[action]) onNotify(labels[action]);
    },
    [onNotify, updateActiveSlide]
  );

  // Atomic Bulletproof "Start over" — resets slide, device selection, viewport, tools & render loop cleanly!
  const handleStartOver = useCallback(() => {
    const { slide: freshSlide, selectedDeviceUid: nextUid } = buildCleanResetSlide(activeSlide, activeDesignSystem);
    onUpdateProject((p) => ({
      ...p,
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? freshSlide : s)),
    }));
    selDevRef.current = nextUid;
    selOvRef.current = null;
    setSelectedDeviceUid(nextUid);
    setSelectedOverlayId(null);
    setSelectedAnimClip(null);
    setSelectedScreenZoomId(null);
    setMultiSelectedIds([]);
    setCanvasTool('select');
    setGesturesOn(true);
    setStageZoom(1);
    setStagePan({ x: 0, y: 0 });
    setTransformBox(null);
    lastBoxSigRef.current = '';
    overlayBoundsRef.current = new Map();
    snapGuidesRef.current = null;
    activeStrokeRef.current = null;
    setContextMenu((cm) => (cm.open ? { ...cm, open: false } : cm));
    setIsPlaying(false);
    setPlayAllSlides(false);
    setCurrentTime(0);
    timeRef.current = 0;
    dirtyRef.current = true;
    wakeRenderRef.current?.();
    onNotify('Reset slide cleanly');
  }, [activeDesignSystem, activeSlide, onNotify, onUpdateProject]);

  // Double-Click Stage: Focus Text Overlay Editor OR Smoothly Reset 3D Camera!
  const handleStageDoubleClick = (e) => {
    const canvas = displayCanvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = canvas.width / Math.max(1, rect.width);
    const cx = (e.clientX - rect.left) * dpr;
    const cy = (e.clientY - rect.top) * dpr;

    for (const [ovId, b] of Array.from(overlayBoundsRef.current.entries()).reverse()) {
      if (cx >= b.x && cx <= b.x + b.w && cy >= b.y && cy <= b.y + b.h) {
        const hitOv = activeSlide.overlays.find((o) => o.id === ovId);
        setSelectedOverlayId(ovId);
        setSelectedAnimClip(null);
        setActiveTab('text');
        setLeftSubMode('style');
        if (hitOv?.type === 'text') setFocusTextNonce((n) => n + 1);
        return;
      }
    }

    updateCameraLive((c) => ({ ...c, posX: 0, posY: 0, rotX: 0, rotY: 0, rotZ: 0 }));
    onNotify('Centered 3D camera angle');
  };

  const handleAddMdtbmwRig = useCallback(
    (rigSpec, dropCoords = null) => {
      const startAt = Number(Math.max(0, Math.min((activeSlide.duration || 4) - 0.6, timeRef.current || 0)).toFixed(2));
      const newOv = createDefaultMdtbmwRigOverlay(rigSpec?.rigId || 'iso-keycap', startAt, activeSlide.duration || 4, {
        name: rigSpec?.name || `MDTBMW ${rigSpec?.rigId || 'Rig'}`,
        legend: rigSpec?.legend ?? 'CTRL',
        label: rigSpec?.label ?? '',
        sublabel: rigSpec?.sublabel ?? '',
        accentColor: rigSpec?.accentColor || '#F5C518',
        surfaceMode: rigSpec?.surfaceMode || 'dark',
        hollowOnly: Boolean(rigSpec?.hollowOnly),
        x: dropCoords ? dropCoords.x : 0,
        y: dropCoords ? dropCoords.y : 0,
      });
      updateActiveSlide((s) => ({
        ...s,
        overlays: [...(s.overlays || []), newOv],
      }));
      setSelectedOverlayId(newOv.id);
      setActiveTab('text');
      if (project.autoSfx !== false) playSfxPreview('mdtbmw-keycap', 0.42);
      setCurrentTime(startAt);
      timeRef.current = startAt;
      setIsPlaying(true);
      dirtyRef.current = true;
      wakeRenderRef.current?.();
    },
    [activeSlide.duration, project.autoSfx, updateActiveSlide]
  );

  const handleApplyMdtbmwStyle = useCallback(() => {
    const mdtbmwDs = buildProjectDesignSystem('mdtbmw-style', {
      brandName: project.designSystem?.brandName || 'MDTBMW',
    });
    onUpdateProject((p) => ({
      ...p,
      designSystem: mdtbmwDs,
      slides: p.slides.map((s) => ({
        ...s,
        background:
          s.background?.type === 'video' || s.background?.type === 'transparent'
            ? s.background
            : { ...s.background, type: 'color', color: '#000000', surfaceId: 'mdtbmw-black' },
      })),
    }));
    dirtyRef.current = true;
    wakeRenderRef.current?.();
    onNotify('Applied MDTBMW Style (StyleBook Black, #F5C518 Signal Yellow & locked fonts)');
  }, [onNotify, onUpdateProject, project.designSystem?.brandName]);

  const handleApplyMdtbmwGeneratedProject = useCallback(
    (generated, toastMessage) => {
      onUpdateProject((p) => ({
        ...p,
        name: generated.name || p.name,
        aspectRatio: generated.aspectRatio || p.aspectRatio,
        mode: 'timeline',
        autoSfx: generated.autoSfx !== false,
        designSystem: generated.designSystem || p.designSystem,
        slides: generated.slides,
        activeSlideId: generated.activeSlideId || generated.slides[0]?.id,
      }));
      setSelectedAnimClip(null);
      setSelectedDeviceUid(generated.slides[0]?.devices?.[0]?.uid || null);
      setSelectedOverlayId(generated.slides[0]?.overlays?.[0]?.id || null);
      setCurrentTime(0);
      timeRef.current = 0;
      setPlayAllSlides(generated.slides.length > 1);
      setIsPlaying(true);
      dirtyRef.current = true;
      wakeRenderRef.current?.();
      if (toastMessage) onNotify(toastMessage);
    },
    [onNotify, onUpdateProject]
  );

  const handleStageDrop = (e) => {
    e.preventDefault();
    setDragOverStage(false);

    // 1. Live MDTBMW Motion Pack drag-and-drop onto exact stage coordinates!
    const rigRaw = e.dataTransfer?.getData('application/x-mdtbmw-rig');
    if (rigRaw) {
      try {
        const rigSpec = JSON.parse(rigRaw);
        let dropCoords = { x: 0, y: 0 };
        const rect = displayCanvasRef.current?.getBoundingClientRect();
        if (rect && rect.width > 10 && rect.height > 10) {
          const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 100;
          const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 100;
          dropCoords = {
            x: Number(Math.max(-44, Math.min(44, nx)).toFixed(1)),
            y: Number(Math.max(-42, Math.min(42, ny)).toFixed(1)),
          };
        }
        handleAddMdtbmwRig(rigSpec, dropCoords);
        onNotify(`Dropped live ${rigSpec.name || rigSpec.rigId} onto stage!`);
        return;
      } catch {
        // fall through to file drop
      }
    }

    const file = e.dataTransfer?.files?.[0];
    const targetUid = selectedDeviceUid || activeSlide.devices[0]?.uid;
    if (file && targetUid) handleUploadScreenMedia(targetUid, file);
  };

  const magicPalette = useMemo(() => {
    const dev = activeSlide.devices.find((d) => d.uid === selectedDeviceUid) || activeSlide.devices[0];
    if (!dev) return extractPaletteFromSource(null);
    let source = null;
    for (const [k, v] of mediaCacheRef.current.entries()) {
      if (dev.customScreenUrl && k === dev.customScreenUrl) {
        source = v.element;
        break;
      }
      if (!dev.customScreenUrl && k.startsWith(`proc:${dev.screenPreset || 'placeholder'}:`)) {
        source = v.element;
        break;
      }
    }
    return extractPaletteFromSource(source);
  }, [activeSlide.devices, selectedDeviceUid]);

  // Multi-Slide Management (Respects Active Project Design System — zero style resets!)
  const handleAddSlide = (kind) => {
    setAddSlideOpen(false);
    if (kind === 'from-template') {
      onOpenDrawer('templates');
      return;
    }
    const newSlide =
      kind === 'duplicate'
        ? { ...cloneDeep(activeSlide), id: makeId('slide'), title: `Slide ${project.slides.length + 1}` }
        : { ...createSlidePreset(kind, project.designSystem), title: `Slide ${project.slides.length + 1}` };
    onUpdateProject((p) => ({
      ...p,
      slides: [...p.slides, newSlide],
      activeSlideId: newSlide.id,
    }));
    setCurrentTime(0);
    setSelectedAnimClip(null);
    setSelectedOverlayId(newSlide.overlays?.[0]?.id || null);
    onNotify(`Added ${newSlide.title} (${activeDesignSystem.name})`);
  };

  const handleSelectSlide = (slideId) => {
    setIsPlaying(false);
    setSelectedAnimClip(null);
    const target = project.slides.find((s) => s.id === slideId);
    setSelectedOverlayId(target?.overlays?.[0]?.id || null);
    onUpdateProject((p) => ({ ...p, activeSlideId: slideId }));
  };

  const handleDeleteSlide = (slideId) => {
    if (project.slides.length <= 1) return;
    onUpdateProject((p) => {
      const next = p.slides.filter((s) => s.id !== slideId);
      return { ...p, slides: next, activeSlideId: p.activeSlideId === slideId ? next[0].id : p.activeSlideId };
    });
  };

  const handleMoveSlide = (slideId, dir) => {
    onUpdateProject((p) => {
      const idx = p.slides.findIndex((s) => s.id === slideId);
      const target = idx + dir;
      if (idx < 0 || target < 0 || target >= p.slides.length) return p;
      const next = [...p.slides];
      [next[idx], next[target]] = [next[target], next[idx]];
      return { ...p, slides: next };
    });
  };

  const handleGenerateAutoDemoReel = () => {
    setAddSlideOpen(false);
    const reelSlides = generateAutoDemoReelSlides(activeSlide, project.name);
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: reelSlides,
      activeSlideId: reelSlides[0].id,
    }));
    setSelectedAnimClip(null);
    setSelectedDeviceUid(reelSlides[0].devices[0]?.uid || null);
    setSelectedOverlayId(reelSlides[0].overlays[0]?.id || null);
    setCurrentTime(0);
    timeRef.current = 0;
    setPlayAllSlides(true);
    setIsPlaying(true);
    onNotify('Generated 3-Slide Auto-Demo Reel — playing full storyboard!');
  };

  const handleTogglePlayReel = () => {
    if (project.slides.length <= 1) {
      setPlayAllSlides(false);
      setIsPlaying((v) => !v);
      return;
    }
    if (isPlaying && playAllSlides) {
      setIsPlaying(false);
      setPlayAllSlides(false);
    } else {
      if (project.mode !== 'timeline') onUpdateProject((p) => ({ ...p, mode: 'timeline' }));
      setPlayAllSlides(true);
      setCurrentTime(0);
      timeRef.current = 0;
      setIsPlaying(true);
    }
  };

  // Device Actions
  const handleSelectModalDevice = (deviceId) => {
    const spec = db.devices.find((d) => d.id === deviceId);
    if (deviceModalMode === 'replace' && selectedDeviceUid) {
      handleUpdateDevice(selectedDeviceUid, {
        deviceId,
        caseColor: spec?.defaultColor || '#1d1d1f',
      });
      onNotify(`Switched device to ${spec?.name || deviceId}`);
    } else {
      const inst = createDefaultDeviceInstance(deviceId, activeSlide.devices.length);
      updateActiveSlide((s) => ({ ...s, devices: [...s.devices, inst] }));
      setSelectedDeviceUid(inst.uid);
      onNotify(`Added ${spec?.name || 'device'}`);
    }
    setDeviceModalMode(null);
  };

  const handleApplyDeviceLayout = (mode) => {
    updateActiveSlide((s) => {
      const n = s.devices.length;
      const specs = s.devices.map((d) => db.devices.find((sp) => sp.id === d.deviceId) || db.devices[0]);
      if (mode === 'centerH') {
        const gap = 0.85;
        const widths = specs.map((sp) => sp.bodyW || 2.4);
        const totalW = widths.reduce((a, b) => a + b, 0) + gap * Math.max(0, n - 1);
        let cursor = -totalW / 2;
        return {
          ...s,
          devices: s.devices.map((d, i) => {
            const cx = Number((cursor + widths[i] / 2).toFixed(2));
            cursor += widths[i] + gap;
            return { ...d, position: { ...d.position, x: cx, y: 0 } };
          }),
        };
      }
      return {
        ...s,
        devices: s.devices.map((d, i) => {
          const angle = (i / Math.max(1, n - 1) - 0.5) * 0.9;
          return {
            ...d,
            position: { x: Math.sin(angle) * 4.4, y: 0, z: (Math.cos(angle) - 1) * 2.0 },
            rotation: { ...d.rotation, y: -Math.round((angle * 180) / Math.PI) },
          };
        }),
      };
    });
  };

  // Animation & Timeline Helpers
  const handleApplyAnimationPreset = (presetId) => {
    const preset = ANIMATION_PRESETS.find((a) => a.id === presetId);
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? applyAnimationPresetToSlide(s, presetId) : s)),
    }));
    setSelectedAnimClip(null);
    setCurrentTime(0);
    timeRef.current = 0;
    setIsPlaying(true);
    onNotify(`Applied "${preset?.name}" — playing in Timeline Mode!`);
  };

  const handleAddCameraAnim = (sequential = false) => {
    const existing = activeSlide.cameraAnimations || [];
    const lastEnd = existing.reduce((mx, c) => Math.max(mx, c.endTime || 0), 0);
    const start = sequential && existing.length > 0 ? Number(lastEnd.toFixed(2)) : Math.max(0, Number(currentTime.toFixed(2)));
    const nextEnd = Number((start + 1.4).toFixed(2));
    const nextDur = Math.max(activeSlide.duration || 4, Math.min(20, nextEnd));
    const end = Math.min(nextDur, nextEnd);
    const basePose = existing.length > 0 && sequential ? { ...existing[existing.length - 1].to } : { ...liveCamera };
    const newClip = {
      id: makeId('cam'),
      label: sequential ? `Camera Move ${existing.length + 1}` : 'Camera Move',
      startTime: start,
      endTime: end,
      easing: 'inOutCubic',
      from: basePose,
      to: { ...basePose, rotY: Number(((basePose.rotY || 0) + 28).toFixed(1)), posZ: Number(Math.max(5.5, (basePose.posZ || 9.6) - 1.2).toFixed(2)) },
    };
    updateActiveSlide((s) => ({ ...s, duration: nextDur, cameraAnimations: [...(s.cameraAnimations || []), newClip] }));
    setSelectedAnimClip({ kind: 'camera', clip: newClip });
    setCurrentTime(end);
    timeRef.current = end;
    onNotify(`Added sequential animation (${start}s → ${end}s)`);
  };

  const handleAddDeviceAnim = (deviceUid, sequential = false) => {
    const dev = activeSlide.devices.find((d) => d.uid === deviceUid);
    if (!dev) return;
    const existing = dev.animations || [];
    const lastEnd = existing.reduce((mx, c) => Math.max(mx, c.endTime || 0), 0);
    const start = sequential && existing.length > 0 ? Number(lastEnd.toFixed(2)) : Math.max(0, Number(currentTime.toFixed(2)));
    const nextEnd = Number((start + 1.4).toFixed(2));
    const nextDur = Math.max(activeSlide.duration || 4, Math.min(20, nextEnd));
    const end = Math.min(nextDur, nextEnd);
    const poseNow = existing.length > 0 && sequential ? { ...existing[existing.length - 1].to } : evaluateDevicePose(dev, currentTime);
    const newClip = {
      id: makeId('dmove'),
      label: sequential ? `3D Move ${existing.length + 1}` : 'Spin / Tilt',
      startTime: start,
      endTime: end,
      easing: 'outQuint',
      from: { ...poseNow },
      to: { ...poseNow, ry: Number(((poseNow.ry || 0) + 32).toFixed(1)) },
    };
    updateActiveSlide((s) => ({
      ...s,
      duration: nextDur,
      devices: s.devices.map((d) => (d.uid === deviceUid ? { ...d, animations: [...existing, newClip] } : d)),
    }));
    setSelectedAnimClip({ kind: 'device', deviceUid, clip: newClip });
    setCurrentTime(end);
    timeRef.current = end;
    onNotify(`Added next 3D animation (${start}s → ${end}s)`);
  };

  const handleUpdateAnimClip = (sel, patch) => {
    if (sel.kind === 'camera') {
      updateActiveSlide((s) => ({
        ...s,
        cameraAnimations: (s.cameraAnimations || []).map((c) => (c.id === sel.clip.id ? { ...c, ...patch } : c)),
      }));
    } else {
      updateActiveSlide((s) => ({
        ...s,
        devices: s.devices.map((d) =>
          d.uid === sel.deviceUid
            ? { ...d, animations: (d.animations || []).map((c) => (c.id === sel.clip.id ? { ...c, ...patch } : c)) }
            : d
        ),
      }));
    }
  };

  const handleAddFlyInOut = (mode = 'in') => {
    const dev = activeSlide.devices.find((d) => d.uid === selectedDeviceUid) || activeSlide.devices[0];
    if (!dev) return;
    const existing = dev.animations || [];
    const restPose = evaluateDevicePose(dev, currentTime);
    const dur = Math.max(1.2, activeSlide.duration || 4);
    const isIn = mode === 'in';
    const start = isIn ? 0 : Math.max(0, Number((dur - 1.2).toFixed(2)));
    const end = isIn ? Math.min(dur, 1.2) : dur;
    const flyFrom = isIn ? { ...restPose, y: (restPose.y || 0) - 2.2, ry: (restPose.ry || 0) - 32, sx: 0.45, sy: 0.45, sz: 0.45 } : { ...restPose };
    const flyTo = isIn ? { ...restPose } : { ...restPose, y: (restPose.y || 0) + 2.2, ry: (restPose.ry || 0) + 32, sx: 0.45, sy: 0.45, sz: 0.45 };
    const clip = {
      id: makeId(isIn ? 'flyin' : 'flyout'),
      label: isIn ? 'IN · Fly In' : 'OUT · Fly Out',
      startTime: start,
      endTime: end,
      easing: isIn ? 'outQuint' : 'inCubic',
      from: flyFrom,
      to: flyTo,
    };
    const nextAnims = [...existing.filter((c) => !(c.startTime < end && c.endTime > start)), clip].sort((a, b) => a.startTime - b.startTime);
    handleUpdateDevice(dev.uid, { animations: nextAnims });
    setSelectedAnimClip({ kind: 'device', deviceUid: dev.uid, clip });
    setCurrentTime(isIn ? 0 : end);
    timeRef.current = isIn ? 0 : end;
    onNotify(isIn ? 'Added Fly In (0s → 1.2s) — click Play to preview!' : `Added Fly Out (${start}s → ${end}s)!`);
  };

  const resolveTrackCollisions = (clips, movedId, rawStart, rawEnd, edge, slideDur) => {
    const minLen = 0.2;
    const sorted = cloneDeep(clips).sort((a, b) => a.startTime - b.startTime);
    const idx = sorted.findIndex((c) => c.id === movedId);
    if (idx < 0) return sorted;
    const prev = idx > 0 ? sorted[idx - 1] : null;
    const next = idx < sorted.length - 1 ? sorted[idx + 1] : null;

    let s = Math.max(0, rawStart);
    let e = Math.min(slideDur, rawEnd);

    if (edge === 'left') {
      if (prev) {
        if (Math.abs(s - prev.endTime) < 0.08) s = prev.endTime;
        s = Math.max(prev.endTime, s);
      }
      s = Math.min(e - minLen, s);
      sorted[idx].startTime = Number(s.toFixed(2));
      sorted[idx].endTime = Number(e.toFixed(2));
      return sorted;
    }
    if (edge === 'right') {
      if (next) {
        if (Math.abs(e - next.startTime) < 0.08) e = next.startTime;
        e = Math.min(next.startTime, e);
      }
      e = Math.max(s + minLen, e);
      sorted[idx].startTime = Number(s.toFixed(2));
      sorted[idx].endTime = Number(e.toFixed(2));
      return sorted;
    }
    // Dragging whole clip ('move'): snap to edges & ripple-shift any overlapping neighbor so clips NEVER overlap!
    const len = Math.max(minLen, e - s);
    s = Math.max(0, Math.min(slideDur - len, s));
    if (prev && Math.abs(s - prev.endTime) < 0.08) s = prev.endTime;
    if (next && Math.abs(s + len - next.startTime) < 0.08) s = next.startTime - len;
    sorted[idx].startTime = Number(s.toFixed(2));
    sorted[idx].endTime = Number((s + len).toFixed(2));

    const reSorted = sorted.sort((a, b) => a.startTime - b.startTime);
    for (let i = 1; i < reSorted.length; i++) {
      if (reSorted[i].startTime < reSorted[i - 1].endTime) {
        const w = reSorted[i].endTime - reSorted[i].startTime;
        const shiftedStart = Number(reSorted[i - 1].endTime.toFixed(2));
        reSorted[i].startTime = shiftedStart;
        reSorted[i].endTime = Number(Math.min(slideDur, shiftedStart + w).toFixed(2));
      }
    }
    return reSorted;
  };

  const handleMoveClipTiming = (meta, nextStart, nextEnd, edge = 'move') => {
    if (meta.kind === 'camera') {
      updateActiveSlide((s) => ({
        ...s,
        cameraAnimations: resolveTrackCollisions(s.cameraAnimations || [], meta.id, nextStart, nextEnd, edge, s.duration || 4),
      }));
    } else if (meta.kind === 'device') {
      updateActiveSlide((s) => ({
        ...s,
        devices: s.devices.map((d) =>
          d.uid === meta.deviceUid
            ? { ...d, animations: resolveTrackCollisions(d.animations || [], meta.id, nextStart, nextEnd, edge, s.duration || 4) }
            : d
        ),
      }));
    } else if (meta.kind === 'overlay') {
      updateActiveSlide((s) => ({
        ...s,
        overlays: (s.overlays || []).map((o) =>
          o.id === meta.id ? { ...o, startTime: nextStart, duration: Math.max(0.2, Number((nextEnd - nextStart).toFixed(2))) } : o
        ),
      }));
    } else if (meta.kind === 'screenZoom') {
      updateActiveSlide((s) => ({
        ...s,
        screenZooms: (s.screenZooms || []).map((z) =>
          z.id === meta.id ? { ...z, startTime: nextStart, endTime: Math.max(nextStart + 0.25, nextEnd) } : z
        ),
      }));
    }
  };

  // Pro NLE Timeline Actions (Smart Zoom, Razor Split, Beat Markers, Capture Auto-Beautify, 11 Pro Demo Layers)
  const handleAddScreenZoom = (overrides = {}) => {
    const sz = createDefaultScreenZoom(currentTime, activeSlide.duration, overrides);
    updateActiveSlide((s) => ({ ...s, screenZooms: [...(s.screenZooms || []), sz] }));
    setSelectedScreenZoomId(sz.id);
    setSelectedAnimClip(null);
    setActiveTab('mockup');
    onNotify(`Added Screen Smart Zoom (${sz.zoom.toFixed(1)}×)`);
  };

  const handleSplitAtPlayhead = () => {
    const t = Number(currentTime.toFixed(2));
    if (liveSelectedAnimClip?.kind === 'camera') {
      const c = liveSelectedAnimClip.clip;
      if (t > c.startTime + 0.15 && t < c.endTime - 0.15) {
        const midPose = { ...liveCamera };
        updateActiveSlide((s) => ({
          ...s,
          cameraAnimations: s.cameraAnimations.flatMap((item) =>
            item.id === c.id
              ? [
                  { ...item, endTime: t, to: midPose },
                  { ...cloneDeep(item), id: makeId('cam'), label: `${item.label || 'Move'} (2)`, startTime: t, from: midPose },
                ]
              : [item]
          ),
        }));
        onNotify(`Split camera clip at ${t}s`);
        return;
      }
    }
    if (liveSelectedOverlay) {
      const st = liveSelectedOverlay.startTime ?? 0;
      const end = st + (liveSelectedOverlay.duration ?? 2);
      if (t > st + 0.15 && t < end - 0.15) {
        updateActiveSlide((s) => ({
          ...s,
          overlays: s.overlays.flatMap((o) =>
            o.id === liveSelectedOverlay.id
              ? [
                  { ...o, duration: Number((t - st).toFixed(2)) },
                  { ...cloneDeep(o), id: makeId('ov'), startTime: t, duration: Number((end - t).toFixed(2)) },
                ]
              : [o]
          ),
        }));
        onNotify(`Split layer at ${t}s`);
        return;
      }
    }
    onNotify('Select a clip spanning the playhead to split');
  };

  const handleAddMarker = () => {
    const t = Number(currentTime.toFixed(2));
    const num = (activeSlide.markers?.length || 0) + 1;
    updateActiveSlide((s) => ({
      ...s,
      markers: [...(s.markers || []), { id: makeId('mk'), time: t, label: `Beat ${num}` }],
    }));
    onNotify(`Added Beat Marker at ${t}s`);
  };

  const handleDeleteMarker = (markerId) => {
    updateActiveSlide((s) => ({
      ...s,
      markers: (s.markers || []).filter((m) => m.id !== markerId),
    }));
  };

  const handleAddDemoLayer = (layerType, overrides = {}) => {
    const t = project.mode === 'timeline' ? currentTime : 0.25;
    const dur = activeSlide.duration;
    let ov = null;
    if (layerType === 'loupe') ov = createDefaultLoupeOverlay(t, dur, overrides);
    else if (layerType === 'highlight') ov = createDefaultHighlightOverlay(t, dur, overrides);
    else if (layerType === 'redact') ov = createDefaultRedactOverlay(t, dur, overrides);
    else if (layerType === 'keystroke') ov = createDefaultKeystrokeOverlay(t, dur, overrides);
    else if (layerType === 'arrow') ov = createDefaultArrowOverlay(t, dur, overrides);
    else if (layerType === 'captions') ov = createDefaultCaptionsOverlay(overrides.text || 'Build stunning product demos locally in seconds.', dur, overrides);
    else if (layerType === 'chapter') ov = createDefaultChapterOverlay(t, dur, overrides);
    else if (layerType === 'webcam') ov = createDefaultWebcamOverlay(overrides.videoUrl || null, dur, overrides);
    else if (layerType === 'bento') ov = createDefaultBentoOverlay(t, dur, overrides);
    else if (layerType === 'chart') ov = createDefaultChartOverlay(t, dur, overrides);
    if (!ov) return;
    updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), ov] }));
    setSelectedOverlayId(ov.id);
    setSelectedAnimClip(null);
    setSelectedScreenZoomId(null);
    setActiveTab('text');
    onNotify(`Added ${ov.name || layerType} layer`);
  };

  const handleApplyMotionRecipe = (recipe, overrides = {}) => {
    if (!recipe) return;
    setLastRecipeId(recipe.id);
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      aspectRatio: recipe.aspectHint || p.aspectRatio,
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? applyMotionRecipeToSlide(s, recipe, overrides) : s)),
    }));
    setSelectedAnimClip(null);
    setCurrentTime(0);
    timeRef.current = 0;
    setIsPlaying(true);
    onNotify(`Applied Recipe: ${recipe.name} — playing!`);
  };

  const handleInspireMe = () => {
    const picked = pickRandomMotionRecipe(lastRecipeId);
    handleApplyMotionRecipe(picked);
  };

  const handleApplyDopPreset = (dopPresetId) => {
    const meta = DOP_PRESET_MAP[dopPresetId];
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? applyDopPresetToSlide(s, dopPresetId) : s)),
    }));
    setCurrentTime(0);
    timeRef.current = 0;
    setIsPlaying(true);
    onNotify(`DoP Optics: ${meta?.name || dopPresetId} (${meta?.lens || '35mm'})`);
  };

  const handleCaptureComplete = (result, mode) => {
    const recDur = Math.max(2.5, Math.min(20, Number(result.duration.toFixed(1))));
    if (result.screenMedia) {
      onAddAsset({ id: makeId('asset'), name: 'Captured Screen.webm', kind: 'video', url: result.screenMedia.vaultUri, createdAt: Date.now() });
    }
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) => {
        if (s.id !== p.activeSlideId) return s;
        const nextDevices = result.screenMedia
          ? s.devices.map((d, i) =>
              i === 0 ? { ...d, customScreenUrl: result.screenMedia.vaultUri, customScreenType: 'video' } : d
            )
          : s.devices;
        const nextOverlays = [...(s.overlays || [])];
        if (result.camMedia) {
          nextOverlays.push(createDefaultWebcamOverlay(result.camMedia.vaultUri, recDur));
        }
        const nextAudio = [...(s.audioTracks || [])];
        if (result.micMedia) {
          nextAudio.push({ id: makeId('aud'), name: 'Voiceover Mic.webm', url: result.micMedia.vaultUri, muted: false, volume: 1.0, isVoiceover: true });
        }
        const nextZooms = [
          ...(s.screenZooms || []),
          ...(result.zoomMarks || []).map((markT, idx) =>
            createDefaultScreenZoom(Math.max(0, markT - 0.2), recDur, {
              label: `Auto Zoom #${idx + 1}`,
              endTime: Math.min(recDur, markT + 1.8),
              zoom: 1.9,
            })
          ),
        ];
        return {
          ...s,
          duration: Math.max(s.duration || 4, recDur),
          devices: nextDevices,
          overlays: nextOverlays,
          audioTracks: nextAudio,
          screenZooms: nextZooms,
        };
      }),
    }));
    setCurrentTime(0);
    onNotify(
      mode === 'voiceover'
        ? `Added ${recDur}s Voiceover track to timeline!`
        : `Captured ${recDur}s demo${result.zoomMarks?.length ? ` + ${result.zoomMarks.length} Smart Zooms` : ''}!`
    );
  };

  // Text, Shapes, SVGs, Callout Card, Cursor & Logo Overlay Actions (100% WCAG Auto-Contrast + Zero Shadow Default!)
  const handleAddTextOverlay = (overrides = {}) => {
    const targetX = overrides.x ?? 0;
    const targetY = overrides.y ?? -34;
    const smartInk = pickSmartInkForPoint(targetX, targetY);
    const ov = createDefaultTextOverlay(project.mode === 'timeline' ? currentTime : 0, activeSlide.duration, {
      x: targetX,
      y: targetY,
      color: smartInk.color,
      fontFamily: activeDesignSystem.typography?.headingFont || 'Geist',
      accentColor: activeDesignSystem.palette?.accent || '#09090B',
      shadow: false,
      autoContrast: true,
      ...overrides,
    });
    updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), ov] }));
    setSelectedOverlayId(ov.id);
    setSelectedAnimClip(null);
    setActiveTab('text');
    onNotify(`Added clean flat Text (${smartInk.contrastRatio.toFixed(1)}:1 contrast)`);
  };

  const handleAddShapeFromModal = (shapeDefOrId, extraOpts = {}) => {
    const shapeDef =
      typeof shapeDefOrId === 'string'
        ? { shapeId: shapeDefOrId, ...extraOpts }
        : shapeDefOrId || {};
    const smartInk = pickSmartInkForPoint(0, 0);
    const shapeId = shapeDef.shapeId || shapeDef.id || 'sharp-rect';
    const ov = createDefaultShapeOverlay(shapeId, project.mode === 'timeline' ? currentTime : 0, activeSlide.duration, {
      shapeId,
      name: shapeDef.name || 'Motion Shape',
      curvedText: shapeDef.curvedText ?? '',
      animStyle: shapeDef.animStyle || shapeDef.defaultAnim || activeDesignSystem.animationStyle || 'outline-draw',
      cornerRadius: activeDesignSystem.cornerRadius ?? 6,
      strokeWidth: Math.max(2, activeDesignSystem.strokeWidth || 2.5),
      strokeColor: smartInk.color,
      fillColor: shapeDef.fillOpacity > 0 ? activeDesignSystem.palette?.accent || smartInk.color : 'transparent',
      fillOpacity: shapeDef.fillOpacity ?? 0,
      roughify: Boolean(shapeDef.roughify ?? activeDesignSystem.roughifyDefault),
      autoContrast: true,
      shadow: false,
    });
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? { ...s, overlays: [...(s.overlays || []), ov] } : s)),
    }));
    setSelectedOverlayId(ov.id);
    setSelectedAnimClip(null);
    setActiveTab('text');
    setCurrentTime(ov.startTime);
    timeRef.current = ov.startTime;
    setIsPlaying(true);
    onNotify(`Added animated ${ov.name} (zero shadow)`);
  };

  const handleAddSvgFromModal = (svgOpts) => {
    const smartInk = pickSmartInkForPoint(0, 0);
    const ov = createDefaultSvgOverlay(
      {
        svgXml: svgOpts.svgXml || '',
        name: svgOpts.name || 'Animated Vector',
        sourceId: svgOpts.sourceId || null,
      },
      project.mode === 'timeline' ? currentTime : 0,
      activeSlide.duration,
      {
        animStyle: svgOpts.animStyle || 'whiteboard-draw',
        roughify: svgOpts.roughify ?? Boolean(activeDesignSystem.roughifyDefault),
        showPenNib: svgOpts.showPenNib ?? activeDesignSystem.systemId === 'whiteboard',
        color: smartInk.color,
        overrideColor: svgOpts.overrideColor !== false,
        autoContrast: true,
        shadow: false,
      }
    );
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? { ...s, overlays: [...(s.overlays || []), ov] } : s)),
    }));
    setSelectedOverlayId(ov.id);
    setSelectedAnimClip(null);
    setActiveTab('text');
    setCurrentTime(ov.startTime);
    timeRef.current = ov.startTime;
    setIsPlaying(true);
    onNotify(`Animating SVG "${ov.name}" (${ov.animStyle})`);
  };

  const handleAddSavedAssetFromModal = (savedItem) => {
    if (!savedItem?.payload) return;
    const copy = {
      ...cloneDeep(savedItem.payload),
      id: makeId('ov'),
      startTime: project.mode === 'timeline' ? currentTime : 0,
      shadow: false,
    };
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) => (s.id === p.activeSlideId ? { ...s, overlays: [...(s.overlays || []), copy] } : s)),
    }));
    setSelectedOverlayId(copy.id);
    setActiveTab('text');
    setCurrentTime(copy.startTime);
    timeRef.current = copy.startTime;
    setIsPlaying(true);
    onNotify(`Inserted saved animation "${savedItem.name}"`);
  };

  const handleSaveMotionAsset = async (ov) => {
    if (!ov) return;
    await saveCustomMotionAsset({
      name: ov.name || ov.label || ov.text?.slice(0, 22) || 'Custom Motion',
      kind: ov.type,
      animStyle: ov.animStyle || ov.kineticPreset || 'draw-on',
      payload: cloneDeep(ov),
    });
    onNotify(`Saved "${ov.name || ov.label || 'Animation'}" to Saved Animations Vault!`);
  };

  const handleAttachDrawnPath = (targetOverlayId) => {
    const drawnPaths = (activeSlide.overlays || []).filter((o) => o.type === 'drawn');
    const latestPath = drawnPaths[drawnPaths.length - 1];
    if (!latestPath) {
      onNotify('Draw a motion path first with the Draw (P) tool!');
      return;
    }
    onUpdateProject((p) => ({
      ...p,
      mode: 'timeline',
      slides: p.slides.map((s) =>
        s.id === p.activeSlideId
          ? {
              ...s,
              overlays: s.overlays.map((o) =>
                o.id === latestPath.id ? { ...o, attachedTargetId: targetOverlayId } : o
              ),
            }
          : s
      ),
    }));
    setCurrentTime(latestPath.startTime || 0);
    timeRef.current = latestPath.startTime || 0;
    setIsPlaying(true);
    onNotify('Attached layer to drawn motion path — playing!');
  };

  const handleAlignMulti = (dir) => {
    if (multiSelectedIds.length < 2) return;
    const patch =
      dir === 'left'
        ? { x: -24 }
        : dir === 'centerX'
          ? { x: 0 }
          : dir === 'right'
            ? { x: 24 }
            : dir === 'top'
              ? { y: -28 }
              : dir === 'centerY'
                ? { y: 0 }
                : { y: 28 };
    updateActiveSlide((s) => ({
      ...s,
      overlays: (s.overlays || []).map((o) => (multiSelectedIds.includes(o.id) ? { ...o, ...patch } : o)),
    }));
    onNotify(`Aligned ${multiSelectedIds.length} layers`);
  };

  const handleAddCursorOverlay = (overrides = {}) => {
    const ov = createDefaultCursorOverlay(project.mode === 'timeline' ? currentTime : 0.25, activeSlide.duration, overrides);
    updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), ov] }));
    setSelectedOverlayId(ov.id);
    setSelectedAnimClip(null);
    setActiveTab('text');
    onNotify('Added Animated Cursor + Click Ripple');
  };

  const handleAddCalloutOverlay = (overrides = {}) => {
    const ov = createDefaultCalloutOverlay(project.mode === 'timeline' ? currentTime : 0.25, activeSlide.duration, overrides);
    updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), ov] }));
    setSelectedOverlayId(ov.id);
    setSelectedAnimClip(null);
    setActiveTab('text');
    onNotify('Added Kinetic Metric Callout Card');
  };

  const handleQuickSwitchDevice = (deviceId) => {
    const spec = db.devices.find((d) => d.id === deviceId);
    const targetUid = selectedDeviceUid || activeSlide.devices[0]?.uid;
    if (!spec || !targetUid) return;
    handleUpdateDevice(targetUid, {
      deviceId: spec.id,
      caseColor: spec.defaultColor || '#1d1d1f',
    });
    onNotify(`Switched to ${spec.name}`);
  };

  const handleApplyTextPreset = (preset) => {
    const smartInk = pickSmartInkForPoint(0, -34);
    const needsAutoInk = (preset.patch.fillPreset || 'solid') === 'solid' && !(preset.patch.bgOpacity > 25);
    const safePatch = {
      ...preset.patch,
      shadow: false, // STRICT ZERO-SHADOW DEFAULT — never force shadow from presets!
      ...(needsAutoInk ? { color: smartInk.color, autoContrast: true } : {}),
    };
    if (liveSelectedOverlay && liveSelectedOverlay.type === 'text') {
      updateActiveSlide((s) => ({
        ...s,
        overlays: s.overlays.map((o) => (o.id === liveSelectedOverlay.id ? { ...o, ...safePatch } : o)),
      }));
      onNotify(`Applied flat text style: ${preset.name}`);
    } else {
      handleAddTextOverlay({ ...safePatch, text: preset.sample });
    }
  };

  const handleAddImageOverlayFile = async (file) => {
    if (!file) return;
    const saved = await saveMediaToVault(file, file.name);
    onAddAsset({ id: makeId('asset'), name: file.name, kind: 'image', url: saved.vaultUri, createdAt: Date.now() });
    const ov = createDefaultImageOverlay(saved.vaultUri, file.name, currentTime, activeSlide.duration);
    updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), ov] }));
    setSelectedOverlayId(ov.id);
    setActiveTab('text');
    onNotify(`Added logo overlay: ${file.name}`);
  };

  // Exports (Instant Clipboard Copy, PNG/JPEG/WebP up to 3x 6K, MP4/WebM Video!)
  const handleCopyImageClipboard = async (scale) => {
    if (!engineRef.current) return;
    try {
      const snap = await copySnapshotToClipboard({
        engine: engineRef.current,
        project: renderProject,
        time: currentTime,
        width: Math.round(aspectSpec.width * scale),
        height: Math.round(aspectSpec.height * scale),
        mediaCache: mediaCacheRef.current,
      });
      onNotify(`Copied ${snap.width}×${snap.height} PNG to clipboard!`);
    } catch {
      onNotify('Clipboard copy blocked — downloading PNG instead');
      handleDownloadImage('png', scale);
    }
  };

  const handleDownloadImage = (format, scale) => {
    if (!engineRef.current) return;
    const snap = renderSnapshotDataUrl({
      engine: engineRef.current,
      project: renderProject,
      time: currentTime,
      width: Math.round(aspectSpec.width * scale),
      height: Math.round(aspectSpec.height * scale),
      mediaCache: mediaCacheRef.current,
      format,
    });
    const safeName = (project.name || 'lvnrotate-shot').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    triggerBlobDownload(snap.dataUrl, `LvnRotate-${safeName}.${snap.ext}`);
    onAddAsset({
      id: makeId('exp'),
      name: `${project.name}.${snap.ext}`,
      kind: 'export',
      url: snap.dataUrl,
      createdAt: Date.now(),
    });
    onNotify(`Downloaded ${snap.width}×${snap.height} ${format.toUpperCase()} — zero watermark!`);
  };

  const handleStartVideoExport = async ({ format, size, quality, fps, scope = 'current' }) => {
    if (!engineRef.current || isExportingVideo) return;
    setIsPlaying(false);
    setPlayAllSlides(false);
    const scaleMult = size === '4k' ? 1.5 : 1;
    const maxDim = size === '4k' ? 2560 : 1440;
    const rawW = aspectSpec.width * scaleMult;
    const rawH = aspectSpec.height * scaleMult;
    const clampRatio = Math.min(1, maxDim / Math.max(rawW, rawH));
    const w = Math.round((rawW * clampRatio) / 2) * 2;
    const h = Math.round((rawH * clampRatio) / 2) * 2;
    const safeName = (project.name || 'lvnrotate-video').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    const exportFullReel = scope === 'all' && project.slides.length > 1;

    if (format === 'alpha-webm' || format === 'alpha-prores') {
      const controller = new AbortController();
      exportAbortRef.current = controller;
      setIsExportingVideo(true);
      setExportProgress(0.03);
      try {
        const { exportTransparentAlphaVideo } = await import('../studio/exportEngine');
        const res = await exportTransparentAlphaVideo({
          engine: engineRef.current,
          slides: exportFullReel ? project.slides : [activeSlide],
          width: w,
          height: h,
          fps,
          codec: format === 'alpha-prores' ? 'prores' : 'vp9',
          mediaCache: mediaCacheRef.current,
          onProgress: (p) => setExportProgress(p),
          signal: controller.signal,
        });
        triggerBlobDownload(res.blob, `LvnRotate-${safeName}-alpha.${res.ext}`);
        onNotify(`Exported ${res.label} (${w}×${h})`);
      } catch (err) {
        if (err?.name !== 'AbortError') onNotify(`Alpha export error: ${err?.message || ''}`);
      } finally {
        setIsExportingVideo(false);
        setExportProgress(0);
        exportAbortRef.current = null;
      }
      return;
    }

    if (format === 'sequence') {
      const controller = new AbortController();
      exportAbortRef.current = controller;
      setIsExportingVideo(true);
      setExportProgress(0.04);
      try {
        const { exportTransparentPngZip } = await import('../studio/exportEngine');
        const res = await exportTransparentPngZip({
          engine: engineRef.current,
          slides: exportFullReel ? project.slides : [activeSlide],
          width: w,
          height: h,
          frameCount: 24,
          mediaCache: mediaCacheRef.current,
          onProgress: (p) => setExportProgress(p),
          signal: controller.signal,
        });
        triggerBlobDownload(res.blob, `LvnRotate-${safeName}-png-sequence.zip`);
        onNotify(`Exported ${res.label} (${w}×${h})`);
      } catch (err) {
        if (err?.name !== 'AbortError') onNotify(`Sequence error: ${err?.message || ''}`);
      } finally {
        setIsExportingVideo(false);
        setExportProgress(0);
        exportAbortRef.current = null;
      }
      return;
    }

    const controller = new AbortController();
    exportAbortRef.current = controller;
    setIsExportingVideo(true);
    setExportProgress(0.02);

    try {
      const { exportDeterministicVideo } = await import('../studio/exportEngine');
      const result = await exportDeterministicVideo({
        engine: engineRef.current,
        slides: exportFullReel ? project.slides : [activeSlide],
        width: w,
        height: h,
        fps,
        quality,
        autoSfx: project.autoSfx !== false,
        motionBlur: project.motionBlur,
        mediaCache: mediaCacheRef.current,
        onProgress: (p) => setExportProgress(p),
        signal: controller.signal,
      });
      triggerBlobDownload(result.blob, `LvnRotate-${safeName}${exportFullReel ? '-full-reel' : ''}.${result.ext}`);
      const thumb = renderSnapshotDataUrl({
        engine: engineRef.current,
        project: { ...renderProject, mode: 'timeline' },
        time: Math.min(currentTime, activeSlide.duration * 0.5),
        width: 480,
        height: Math.round(480 / aspectRatioNum),
        mediaCache: mediaCacheRef.current,
      });
      onAddAsset({ id: makeId('exp'), name: `${project.name}.${result.ext}`, kind: 'export', url: thumb.dataUrl, createdAt: Date.now() });
      onNotify(
        exportFullReel
          ? `Exported ${result.slideCount}-Slide Full Reel ${result.label} (${w}×${h})!`
          : `Exported ${result.label} (${w}×${h}) — zero watermark!`
      );
    } catch (err) {
      if (err?.name !== 'AbortError') onNotify(`Export error: ${err?.message || 'Unsupported codec'}`);
    } finally {
      setIsExportingVideo(false);
      setExportProgress(0);
      exportAbortRef.current = null;
    }
  };

  const handleStartGifExport = async ({ fps = 15, width = 720, scope = 'current' }) => {
    if (!engineRef.current || isExportingVideo) return;
    setIsPlaying(false);
    setPlayAllSlides(false);
    const controller = new AbortController();
    exportAbortRef.current = controller;
    setIsExportingVideo(true);
    setExportProgress(0.03);
    const gh = Math.round(width / aspectRatioNum);
    const safeName = (project.name || 'lvnrotate-demo').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    try {
      const { exportAnimatedGif } = await import('../studio/exportEngine');
      const res = await exportAnimatedGif({
        engine: engineRef.current,
        slides: scope === 'all' && project.slides.length > 1 ? project.slides : [activeSlide],
        width,
        height: gh,
        fps,
        mediaCache: mediaCacheRef.current,
        onProgress: (p) => setExportProgress(p),
        signal: controller.signal,
      });
      triggerBlobDownload(res.blob, `LvnRotate-${safeName}.gif`);
      onNotify(`Exported Animated GIF (${res.width}×${res.height} @ ${fps}fps)!`);
    } catch (err) {
      if (err?.name !== 'AbortError') onNotify(`GIF error: ${err?.message || ''}`);
    } finally {
      setIsExportingVideo(false);
      setExportProgress(0);
      exportAbortRef.current = null;
    }
  };

  const handleStartBatchExport = async ({ mode = 'image', targets = [] }) => {
    if (!engineRef.current || isExportingVideo || targets.length === 0) return;
    setIsPlaying(false);
    setPlayAllSlides(false);
    const controller = new AbortController();
    exportAbortRef.current = controller;
    setIsExportingVideo(true);
    setExportProgress(0.04);
    const safeName = (project.name || 'lvnrotate-social').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    try {
      const { exportSocialBatchZip } = await import('../studio/exportEngine');
      const res = await exportSocialBatchZip({
        engine: engineRef.current,
        slides: project.slides,
        targets,
        mode,
        fps: 30,
        quality: 'medium',
        autoSfx: project.autoSfx !== false,
        time: currentTime,
        mediaCache: mediaCacheRef.current,
        onProgress: (p) => setExportProgress(p),
        signal: controller.signal,
      });
      triggerBlobDownload(res.blob, `LvnRotate-${safeName}-social-batch.zip`);
      onNotify(`Exported ${res.label} (.ZIP) with Auto-Reframe!`);
    } catch (err) {
      if (err?.name !== 'AbortError') onNotify(`Batch error: ${err?.message || ''}`);
    } finally {
      setIsExportingVideo(false);
      setExportProgress(0);
      exportAbortRef.current = null;
    }
  };

  const handleExportHtmlWidget = async () => {
    if (!engineRef.current) return;
    const { exportInteractiveHtmlWidget } = await import('../studio/exportEngine');
    const res = exportInteractiveHtmlWidget({
      engine: engineRef.current,
      project: renderProject,
      time: currentTime,
      width: aspectSpec.width,
      height: aspectSpec.height,
      mediaCache: mediaCacheRef.current,
      title: project.name || 'LvnRotate Showcase',
    });
    const safeName = (project.name || 'lvnrotate').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    triggerBlobDownload(res.blob, `${safeName}-3d-widget.html`);
    onNotify('Downloaded standalone Interactive 3D HTML Hero Widget!');
  };

  const handleExportLottieJson = async () => {
    const { exportLottieJsonBlob } = await import('../studio/lottieExporter');
    const blob = exportLottieJsonBlob(activeSlide, {
      width: aspectSpec.width,
      height: aspectSpec.height,
      fps: 30,
      name: project.name || 'LvnRotate Motion',
    });
    const safeName = (project.name || 'lvnrotate-motion').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
    triggerBlobDownload(blob, `${safeName}-lottie.json`);
    onNotify('Exported lightweight Lottie v5.9 (.json) animation!');
  };

  const supportedCodec = useMemo(() => pickSupportedVideoMime(), []);

  const commands = [
    { id: 'cmd-mdtbmw-pack', label: 'MDTBMW Motion OS — 18 Live Drag & Drop Rigs', icon: 'sparkles', run: () => { setMdtbmwStudioTab('pack'); setMdtbmwStudioOpen(true); } },
    { id: 'cmd-mdtbmw-script', label: 'MDTBMW Script → Video & 3D App Compiler (Zero-AI)', icon: 'wand', run: () => { setMdtbmwStudioTab('script'); setMdtbmwStudioOpen(true); } },
    { id: 'cmd-mdtbmw-video', label: 'MDTBMW Video Overlay Lab (Zero-AI Local CV)', icon: 'video', run: () => { setMdtbmwStudioTab('video'); setMdtbmwStudioOpen(true); } },
    { id: 'cmd-design-sys', label: '🎨 Customize Project Design System & Branding', icon: 'palette', run: () => onOpenKickoff?.('edit-project') },
    { id: 'cmd-new-proj', label: '➕ New Project with Clean Branding Kickoff', icon: 'plus', run: () => onOpenKickoff?.('new-project') },
    { id: 'cmd-shapes-svg', label: '✨ Open Shapes, 200k+ SVG Icons & Hand-Drawn Characters', icon: 'wand', run: () => setShapesSvgOpen(true) },
    { id: 'cmd-draw-tool', label: '✏️ Draw-to-Animate Tool (P) — Sketch & Auto-Animate', icon: 'wand', run: () => setCanvasTool('draw') },
    { id: 'cmd-rec-move', label: '🎯 Record Live Drag Motion (K) — Grab Device to Animate', icon: 'record', run: () => setCanvasTool('record') },
    { id: 'cmd-fit-zoom', label: '🔍 Reset Stage Viewport Zoom (100% Fit)', icon: 'monitor', run: () => { setStageZoom(1); setStagePan({ x: 0, y: 0 }); } },
    { id: 'cmd-recipes', label: '✨ Open Motion Intelligence Recipes (Flat + Cinema)', icon: 'sparkles', run: () => setRecipesOpen(true) },
    { id: 'cmd-inspire', label: '🎲 Inspire Me — Shuffle Award-Winning Motion Recipe', icon: 'sparkles', run: handleInspireMe },
    { id: 'cmd-dir', label: '🎬 Open Script-to-Demo Storyboard Director', icon: 'wand', run: () => setDirectorOpen(true) },
    { id: 'cmd-rec', label: '🔴 Record Screen / Webcam / Voiceover', icon: 'record', run: () => setCaptureOpen(true) },
    { id: 'cmd-bento', label: 'Add Animated Bento Feature Grid (Match-Cut)', icon: 'card', run: () => handleAddDemoLayer('bento') },
    { id: 'cmd-chart', label: 'Add Animated Data Chart (Bar / Area / Donut)', icon: 'sparkles', run: () => handleAddDemoLayer('chart') },
    { id: 'cmd-lottie', label: 'Export Lottie v5.9 Animation (.json)', icon: 'download', run: handleExportLottieJson },
    { id: 'cmd-auto', label: 'Quick 1-Click 3-Slide Auto-Demo Reel', icon: 'sparkles', run: handleGenerateAutoDemoReel },
    { id: 'cmd-theme', label: resolvedTheme === 'light' ? 'Switch to Dark Studio Mode' : 'Switch to Light Studio Mode', icon: resolvedTheme === 'light' ? 'moon' : 'sun', run: onToggleQuickTheme },
    { id: 'cmd-brand', label: 'Open Brand Kit Vault (Colors, URLs, Custom Fonts)', icon: 'palette', run: () => onOpenDrawer('brandkits') },
    { id: 'cmd-tpl', label: 'Browse 54 Ready-Made Templates', icon: 'grid', run: () => onOpenDrawer('templates') },
    { id: 'cmd-mode', label: project.mode === 'timeline' ? 'Switch to Mockup Mode' : 'Switch to 3D Timeline Mode', icon: 'video', run: () => onUpdateProject((p) => ({ ...p, mode: p.mode === 'timeline' ? 'mockup' : 'timeline' })) },
    { id: 'cmd-sz', label: 'Add Screen-Space Smart Zoom (2.0×)', icon: 'loupe', run: () => handleAddScreenZoom() },
    { id: 'cmd-cap', label: 'Add Kinetic Word-Synced Captions', icon: 'captions', run: () => handleAddDemoLayer('captions') },
    { id: 'cmd-loupe', label: 'Add Crystal Magnifier Loupe', icon: 'loupe', run: () => handleAddDemoLayer('loupe') },
    { id: 'cmd-key', label: 'Add Keyboard Shortcut HUD (⌘ + K)', icon: 'keyboard', run: () => handleAddDemoLayer('keystroke') },
    { id: 'cmd-red', label: 'Add Privacy PII Blur Mask', icon: 'blur', run: () => handleAddDemoLayer('redact') },
    { id: 'cmd-copy', label: 'Copy Image to Clipboard (2x 4K)', icon: 'copy', run: () => handleCopyImageClipboard(2) },
    { id: 'cmd-html', label: 'Download Interactive 3D HTML Hero Widget', icon: 'code', run: handleExportHtmlWidget },
    { id: 'cmd-reset', label: 'Reset 3D Camera Angle', icon: 'rotateCcw', run: () => updateCameraLive((c) => ({ ...c, posX: 0, posY: 0, posZ: 9.6, rotX: 0, rotY: 0, rotZ: 0 })) },
    { id: 'cmd-focus', label: 'Toggle Full-Screen Focus Mode', icon: 'monitor', run: () => setFocusMode((v) => !v) },
  ];

  return (
    <div className="shots-app">
      <input
        ref={imageOverlayInputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0]) handleAddImageOverlayFile(e.target.files[0]);
          e.target.value = '';
        }}
      />
      <input
        ref={audioInputRef}
        type="file"
        accept="audio/*"
        style={{ display: 'none' }}
        onChange={(e) => {
          if (e.target.files?.[0]) handleAddAudioFile(e.target.files[0]);
          e.target.value = '';
        }}
      />

      {/* TOP 3-COLUMN LvnRotate WORKSPACE */}
      <div className="shots-top-workspace" data-mobile-sheet={mobileSheet || ''}>
        {mobileSheet && (
          <div
            className="mobile-sheet-scrim"
            onClick={() => setMobileSheet(null)}
            aria-label="Close panel"
          />
        )}
        {!focusMode && (
          <ShotsLeftPanel
            project={project}
            slide={activeSlide}
            activeTab={activeTab}
            leftSubMode={leftSubMode}
            selectedDeviceUid={selectedDeviceUid}
            selectedOverlay={liveSelectedOverlay}
            selectedScreenZoom={(activeSlide.screenZooms || []).find((z) => z.id === selectedScreenZoomId) || null}
            liveDevicePose={liveDevicePose}
            assets={assets}
            magicPalette={magicPalette}
            onSetActiveTab={setActiveTab}
            onSetLeftSubMode={setLeftSubMode}
            onOpenDrawer={onOpenDrawer}
            onStartOver={handleStartOver}
            onSelectDevice={(uid) => {
              setSelectedDeviceUid(uid);
              setSelectedAnimClip(null);
            }}
            onQuickSwitchDevice={handleQuickSwitchDevice}
            onOpenDevicePicker={(mode) => setDeviceModalMode(mode)}
            onApplyMultiDeviceCombo={(comboId) => {
              updateActiveSlide((s) => applyMultiDeviceComboToSlide(s, comboId));
              onNotify('Applied multi-device layout');
            }}
            onUpdateSlide={updateActiveSlide}
            onUpdateDevice={handleUpdateDevice}
            onUpdateDevicePoseLive={updateDevicePoseLive}
            onUpdateScreenZoom={(id, patch) =>
              updateActiveSlide((s) => ({
                ...s,
                screenZooms: (s.screenZooms || []).map((z) => (z.id === id ? { ...z, ...patch } : z)),
              }))
            }
            onDeleteScreenZoom={(id) => {
              updateActiveSlide((s) => ({ ...s, screenZooms: (s.screenZooms || []).filter((z) => z.id !== id) }));
              setSelectedScreenZoomId(null);
            }}
            onDuplicateDevice={(uid) => {
              const src = activeSlide.devices.find((d) => d.uid === uid);
              if (!src) return;
              const copy = { ...cloneDeep(src), uid: makeId('dev'), position: { ...src.position, x: (src.position?.x || 0) + 3.0 } };
              updateActiveSlide((s) => ({ ...s, devices: [...s.devices, copy] }));
              setSelectedDeviceUid(copy.uid);
            }}
            onDeleteDevice={(uid) => {
              if (activeSlide.devices.length <= 1) return;
              updateActiveSlide((s) => ({ ...s, devices: s.devices.filter((d) => d.uid !== uid) }));
            }}
            onApplyDeviceLayout={handleApplyDeviceLayout}
            onUploadScreenMedia={handleUploadScreenMedia}
            onUploadGlbModel={handleUploadGlbModel}
            onUploadBgImage={handleUploadBgImage}
            onOpenWallpapersModal={() => setWallpapersOpen(true)}
            onOpenEnvsModal={() => setEnvsOpen(true)}
            onOpenRecipesModal={() => setRecipesOpen(true)}
            onOpenShapesSvgModal={() => setShapesSvgOpen(true)}
            onSaveMotionAsset={handleSaveMotionAsset}
            onInspireMe={handleInspireMe}
            onAddTextOverlay={() => handleAddTextOverlay({ kineticPreset: 'mask-slice-up', kineticGranularity: 'word' })}
            onAddCalloutOverlay={() => handleAddCalloutOverlay()}
            onAddCursorOverlay={() => handleAddCursorOverlay()}
            onAddDemoLayer={handleAddDemoLayer}
            onTriggerAddImageOverlay={() => imageOverlayInputRef.current?.click()}
            focusTextNonce={focusTextNonce}
            onSelectOverlay={(id) => {
              setSelectedOverlayId(id);
              setSelectedAnimClip(null);
              setSelectedScreenZoomId(null);
              // Ensure clicked layer is visible at current playhead when paused in Timeline mode
              if (project.mode === 'timeline' && !playingRef.current) {
                const target = (activeSlide.overlays || []).find((o) => o.id === id);
                if (target) {
                  const st = target.startTime ?? 0;
                  const en = st + (target.duration ?? 3);
                  if (timeRef.current < st || timeRef.current > en) {
                    const visT = Number(Math.min(en - 0.05, st + Math.min(0.6, (target.duration ?? 2) * 0.45)).toFixed(2));
                    timeRef.current = Math.max(0, visT);
                    setCurrentTime(Math.max(0, visT));
                  }
                }
              }
            }}
            onUpdateOverlay={(id, patch) =>
              updateActiveSlide((s) => ({
                ...s,
                overlays: (s.overlays || []).map((o) => (o.id === id ? { ...o, ...patch } : o)),
              }))
            }
            onReorderOverlay={handleReorderOverlay}
            onLayerContextMenu={(e, ov) =>
              setContextMenu({ open: true, x: e.clientX, y: e.clientY, targetKind: 'overlay', targetId: ov.id })
            }
            onDuplicateOverlay={(id) => {
              const src = (activeSlide.overlays || []).find((o) => o.id === id);
              if (!src) return;
              const copy = { ...cloneDeep(src), id: makeId('ov'), y: Math.min(45, (src.y || 0) + 10) };
              updateActiveSlide((s) => ({ ...s, overlays: [...s.overlays, copy] }));
              setSelectedOverlayId(copy.id);
            }}
            onDeleteOverlay={(id) => {
              updateActiveSlide((s) => ({ ...s, overlays: (s.overlays || []).filter((o) => o.id !== id) }));
              setSelectedOverlayId(null);
            }}
            onTriggerAddAudio={() => audioInputRef.current?.click()}
            onGenerateMusicBed={handleGenerateMusicBed}
            onToggleAutoSfx={(v) => onUpdateProject((p) => ({ ...p, autoSfx: v }))}
            onUpdateAudioTrack={(id, patch) =>
              updateActiveSlide((s) => ({
                ...s,
                audioTracks: (s.audioTracks || []).map((a) => (a.id === id ? { ...a, ...patch } : a)),
              }))
            }
            onToggleAudioMute={(id) =>
              updateActiveSlide((s) => ({
                ...s,
                audioTracks: (s.audioTracks || []).map((a) => (a.id === id ? { ...a, muted: !a.muted } : a)),
              }))
            }
            onDeleteAudio={(id) =>
              updateActiveSlide((s) => ({
                ...s,
                audioTracks: (s.audioTracks || []).filter((a) => a.id !== id),
              }))
            }
            onNotify={onNotify}
          />
        )}

        {/* CENTER STAGE */}
        <main
          className="shots-stage"
          ref={stageWrapRef}
          onPointerDown={(e) => {
            if (e.button !== 0 || !gesturesOn) return;
            if (
              e.target.closest(
                '.stage-canvas-frame, .shots-stage-top-bar, .stage-canvas-tools-bar, .shots-island-dock, .stage-zoom-pill, .shots-gesture-fab, .capture-float-bar, .popover-panel, .studio-ctx-menu'
              )
            ) {
              return;
            }
            // Empty surround outside the artboard -> instant 3D Orbital Rotation!
            let lastX = e.clientX;
            let lastY = e.clientY;
            setStageCursorMode('orbiting');
            const onMove = (ev) => {
              const dx = ev.clientX - lastX;
              const dy = ev.clientY - lastY;
              lastX = ev.clientX;
              lastY = ev.clientY;
              if (Math.abs(dx) + Math.abs(dy) < 0.4) return;
              updateCameraLive((cam) => ({
                ...cam,
                rotY: Number(((cam.rotY || 0) + dx * 0.45).toFixed(1)),
                rotX: Number(Math.max(-65, Math.min(65, (cam.rotX || 0) + dy * 0.35)).toFixed(1)),
              }));
            };
            const onUp = () => {
              setStageCursorMode('orbit');
              window.removeEventListener('pointermove', onMove);
              window.removeEventListener('pointerup', onUp);
            };
            window.addEventListener('pointermove', onMove);
            window.addEventListener('pointerup', onUp);
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setDragOverStage(true);
          }}
          onDragLeave={() => setDragOverStage(false)}
          onDrop={handleStageDrop}
        >
          {/* Unified Responsive Top Stage Bar (Zero overlap at any viewport!) */}
          <div className="shots-stage-top-bar">
            <div className="shots-stage-top-left">
              <div className="shots-title-pill">
                <span className="shots-saved-dot" title={savedLabel} />
                <input
                  value={project.name}
                  aria-label="Project title"
                  onChange={(e) => onUpdateProject((p) => ({ ...p, name: e.target.value }))}
                />
              </div>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ flexShrink: 0, gap: 5, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => onOpenKickoff?.('edit-project')}
                title="Customize this project's Design System & Branding"
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 3,
                    background: activeDesignSystem.palette?.accent || '#09090B',
                    border: '1px solid var(--glass-rim-hard)',
                  }}
                />
                <span>{activeDesignSystem.name}</span>
              </button>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => setShapesSvgOpen(true)}
                title="Shapes, Clipping Masks, 200k+ SVG Icons & Hand-Drawn Characters"
              >
                <Icon name="wand" size={13} />
                <span>Shapes</span>
              </button>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => onOpenDrawer('templates')}
                title="Browse Ready-Made Flat & Gradient Templates"
              >
                <Icon name="grid" size={13} />
                <span>Templates</span>
              </button>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => setRecipesOpen(true)}
                title="Motion Recipes"
              >
                <Icon name="sparkles" size={13} />
                <span>Recipes</span>
              </button>
              <button
                type="button"
                className="shots-pill-btn cta-white"
                style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => {
                  setMdtbmwDocked(false);
                  setMdtbmwStudioOpen(true);
                }}
                title="Motion Studio — Rigs, Script Compiler & Video Overlay"
              >
                <Icon name="sparkles" size={13} />
                <span>Motion</span>
              </button>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => setDirectorOpen(true)}
                title="Script-to-Demo Storyboard Director — build a full launch film from script & Brand Kit"
              >
                <Icon name="wand" size={13} />
                <span>Director</span>
              </button>
              <button
                type="button"
                className={`shots-pill-btn ${captureOpen ? 'active' : ''}`}
                style={{ flexShrink: 0, padding: '0 9px', fontSize: 11.5 }}
                onClick={() => setCaptureOpen((v) => !v)}
                title="Native Demo Recorder — capture Screen, Webcam PiP & Voiceover"
              >
                <Icon name="record" size={13} />
                <span>Rec</span>
              </button>
            </div>

            <div className="shots-stage-top-right">
              <button
                type="button"
                className="shots-pill-btn"
                style={{ padding: '0 9px', fontSize: 11.5 }}
                onClick={() => onOpenKickoff?.('new-project')}
                title="Start a New Project with its own clean Branding & Design System"
              >
                <Icon name="plus" size={13} />
                <span>New</span>
              </button>
              {focusMode && (
                <button type="button" className="shots-pill-btn accent-grad" onClick={() => setFocusMode(false)}>
                  Exit Focus (Esc)
                </button>
              )}
              <div style={{ display: 'inline-flex', gap: 3 }}>
                <button type="button" className="shots-pill-btn icon-only" disabled={!canUndo} onClick={onUndo} title="Undo (Ctrl+Z)">
                  <Icon name="undo" size={14} />
                </button>
                <button type="button" className="shots-pill-btn icon-only" disabled={!canRedo} onClick={onRedo} title="Redo (Ctrl+Shift+Z)">
                  <Icon name="redo" size={14} />
                </button>
              </div>
              <button
                type="button"
                className="shots-pill-btn icon-only"
                onClick={() => setCmdOpen(true)}
                title="Command Palette (Ctrl+K)"
                aria-label="Command Palette"
              >
                <Icon name="search" size={14} />
              </button>
            </div>
          </div>

          {/* Floating Native Capture Studio Bar */}
          {captureOpen && (
            <Suspense fallback={null}>
              <CaptureOverlayBar
                onComplete={handleCaptureComplete}
                onClose={() => setCaptureOpen(false)}
                onNotify={onNotify}
              />
            </Suspense>
          )}

          {/* Live 3D + 2D Composite Stage (2-Zone Inside Move / Outside 3D Orbit + Right-Click Menu!) */}
          <div
            className={`stage-canvas-frame ${dragOverStage ? 'drag-over' : ''} ${!gesturesOn ? 'gestures-off' : ''} ${canvasTool === 'hand' ? 'tool-hand' : ['draw', 'line', 'box', 'circle'].includes(canvasTool) ? 'tool-draw' : `cursor-${stageCursorMode}`}`}
            style={{
              width: stageBox.width,
              height: stageBox.height,
              transform: `translate(${stagePan.x}px, ${stagePan.y}px) scale(${stageZoom})`,
            }}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onDoubleClick={handleStageDoubleClick}
            onContextMenu={handleStageContextMenu}
          >
            <canvas ref={displayCanvasRef} className="stage-canvas-el" />

            {/* Direct Canva/Figma 8-Handle Selection & Resize Overlay for 2D Layers AND 3D Devices */}
            {transformBox && canvasTool === 'select' && (
              <StageTransformOverlay
                box={transformBox}
                targetKind={transformBox.kind}
                targetItem={
                  transformBox.kind === 'overlay'
                    ? (activeSlide.overlays || []).find((o) => o.id === transformBox.id) || null
                    : activeSlide.devices.find((d) => d.uid === transformBox.id) || null
                }
                canvasCssW={stageBox.width}
                canvasCssH={stageBox.height}
                stageZoom={stageZoom}
                multiSelectedIds={multiSelectedIds}
                hasDrawnPaths={(activeSlide.overlays || []).some((o) => o.type === 'drawn')}
                onUpdateOverlay={(id, patch) =>
                  updateActiveSlide((s) => ({
                    ...s,
                    overlays: (s.overlays || []).map((o) => (o.id === id ? { ...o, ...patch } : o)),
                  }))
                }
                onUpdateDevicePoseLive={updateDevicePoseLive}
                onDuplicateOverlay={(id) => {
                  const src = (activeSlide.overlays || []).find((o) => o.id === id);
                  if (!src) return;
                  const copy = { ...cloneDeep(src), id: makeId('ov'), y: Math.min(45, (src.y || 0) + 10) };
                  updateActiveSlide((s) => ({ ...s, overlays: [...s.overlays, copy] }));
                  setSelectedOverlayId(copy.id);
                }}
                onDeleteOverlay={(id) => {
                  updateActiveSlide((s) => ({ ...s, overlays: (s.overlays || []).filter((o) => o.id !== id) }));
                  setSelectedOverlayId(null);
                }}
                onSaveMotionAsset={handleSaveMotionAsset}
                onAttachDrawnPath={handleAttachDrawnPath}
                onAlignMulti={handleAlignMulti}
              />
            )}
          </div>

          {/* Floating Canva/Figma Canvas Tool Mode Bar (Draw-to-Animate, Grab, Shapes, Live Motion Record) */}
          <div className="stage-canvas-tools-bar" role="toolbar" aria-label="Canvas Drawing & Direct Manipulation Tools">
            {[
              { id: 'select', label: 'V', title: 'Select & Grab (V) — click item to move, drag empty surround to orbit 3D' },
              { id: 'orbit', label: '3D', title: 'Orbit 3D (E) — drag anywhere (even over full-screen 3D devices) to rotate!' },
              { id: 'hand', label: 'H', title: 'Hand Pan (H) — pan canvas viewport' },
              { id: 'draw', label: 'Draw', title: 'Draw-to-Animate (P) — sketch any curve/circle/box and watch it draw itself!' },
              { id: 'line', label: 'Arrow', title: 'Animated Arrow / Line (L)' },
              { id: 'box', label: 'Box', title: 'Animated Box (R)' },
              { id: 'circle', label: 'Circle', title: 'Animated Circle (O)' },
              { id: 'record', label: 'Rec Move', title: 'Record Live Drag Motion (K) — grab & move 3D device to record keyframes!' },
            ].map((tb) => (
              <button
                key={tb.id}
                type="button"
                className={`stage-tool-btn ${canvasTool === tb.id ? (tb.id === 'record' ? 'recording' : 'active') : ''}`}
                title={tb.title}
                onClick={() => {
                  setCanvasTool(tb.id);
                  if (tb.id === 'draw') onNotify('Draw Tool ON — sketch on canvas to auto-animate!');
                  if (tb.id === 'record') onNotify('Record Motion ON — grab & drag device to record smooth keyframes!');
                }}
              >
                <span>{tb.label}</span>
              </button>
            ))}
          </div>

          {/* Stage Viewport Zoom Indicator Pill (Hover Target Zoom — Zero Webpage Zoom!) */}
          <div className="stage-zoom-pill" aria-label="Stage Viewport Zoom">
            <button
              type="button"
              style={{ fontSize: 13, fontWeight: 700, padding: '0 2px' }}
              title="Zoom Out Stage"
              onClick={() => setStageZoom((z) => clampStageZoom(z * 0.85))}
            >
              −
            </button>
            <button
              type="button"
              title="Reset Stage Zoom & Pan (0)"
              onClick={() => {
                setStageZoom(1);
                setStagePan({ x: 0, y: 0 });
              }}
            >
              {Math.round(stageZoom * 100)}%
            </button>
            <button
              type="button"
              style={{ fontSize: 13, fontWeight: 700, padding: '0 2px' }}
              title="Zoom In Stage"
              onClick={() => setStageZoom((z) => clampStageZoom(z * 1.18))}
            >
              +
            </button>
          </div>

          {/* Bottom-Right Canvas Gestures Toggle FAB */}
          <button
            type="button"
            className={`shots-gesture-fab ${gesturesOn ? 'active' : ''}`}
            title={gesturesOn ? 'Canvas 3D Gestures ON (drag to orbit, scroll to zoom)' : 'Canvas 3D Gestures OFF'}
            aria-label="Toggle Canvas Gestures"
            onClick={() => {
              setGesturesOn((v) => !v);
              onNotify(gesturesOn ? 'Canvas gestures paused' : 'Canvas gestures enabled — drag to orbit 3D');
            }}
          >
            <Icon name="devices" size={16} />
          </button>

          {/* SIGNATURE LvnRotate FLOATING ISLAND DOCK: Aspect Ratio | Orientation Swap | Slides Strip | + | Mockup ↔ Timeline Mode */}
          <div className="shots-island-dock">
            {/* Mobile Quick Customize / Animate Drawer Toggles (visible cleanly on <=960px mobile screens!) */}
            <button
              type="button"
              className={`shots-pill-btn mobile-only-btn ${mobileSheet === 'left' ? 'active' : ''}`}
              style={{ height: 34, padding: '0 10px' }}
              onClick={() => setMobileSheet((s) => (s === 'left' ? null : 'left'))}
              title="Customize Device, Screen, Text & Background"
            >
              <Icon name="sliders" size={13} />
              <span>Edit</span>
            </button>
            <button
              type="button"
              className={`shots-pill-btn mobile-only-btn ${mobileSheet === 'right' ? 'active' : ''}`}
              style={{ height: 34, padding: '0 10px' }}
              onClick={() => setMobileSheet((s) => (s === 'right' ? null : 'right'))}
              title="3D Camera, Lighting & Animations"
            >
              <Icon name="sparkles" size={13} />
              <span>3D</span>
            </button>

            {/* 1-Tap Portrait 9:16 <-> Landscape 16:9 Orientation Switcher (Works on Desktop & Mobile!) */}
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 34, padding: '0 10px' }}
              title="Flip Portrait 9:16 ↔ Landscape 16:9"
              onClick={() => {
                const isPortrait = aspectSpec.height > aspectSpec.width;
                const nextAr = isPortrait ? 'youtube-16-9' : 'ig-reel';
                onUpdateProject((p) => ({ ...p, aspectRatio: nextAr }));
                onNotify(isPortrait ? 'Switched to Landscape (16:9)' : 'Switched to Portrait (9:16)');
              }}
            >
              <Icon name="rotateCw" size={13} />
              <span>{aspectSpec.height > aspectSpec.width ? '16:9' : '9:16'}</span>
            </button>

            {/* Aspect Ratio Selector */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className="shots-pill-btn"
                style={{ height: 34 }}
                onClick={() => {
                  setAspectOpen((v) => !v);
                  setAddSlideOpen(false);
                }}
              >
                <Icon name="monitor" size={13} />
                <span>{aspectSpec.ratioLabel}</span>
              </button>

              {aspectOpen && (
                <div className="popover-panel" style={{ bottom: 50, left: 0, width: 254, maxHeight: 330, overflowY: 'auto' }}>
                  <div className="shots-section-label">Custom Size (px)</div>
                  <div className="insp-grid-2" style={{ marginBottom: 10 }}>
                    <input
                      type="number"
                      className="insp-num-input"
                      value={project.customWidth || 1600}
                      onChange={(e) =>
                        onUpdateProject((p) => ({ ...p, aspectRatio: 'custom', customWidth: Number(e.target.value) || 1600 }))
                      }
                    />
                    <input
                      type="number"
                      className="insp-num-input"
                      value={project.customHeight || 1200}
                      onChange={(e) =>
                        onUpdateProject((p) => ({ ...p, aspectRatio: 'custom', customHeight: Number(e.target.value) || 1200 }))
                      }
                    />
                  </div>
                  <div className="shots-section-label">Standard &amp; Social</div>
                  {db.aspectRatios.map((ar) => (
                    <button
                      key={ar.id}
                      type="button"
                      className={`dash-filter-btn ${project.aspectRatio === ar.id ? 'active' : ''}`}
                      onClick={() => {
                        onUpdateProject((p) => ({ ...p, aspectRatio: ar.id }));
                        setAspectOpen(false);
                      }}
                    >
                      <span>{ar.label}</span>
                      <span style={{ fontSize: 11, color: 'var(--primary-36)' }}>{ar.ratioLabel}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Multi-Slide Strip */}
            <div className="dock-slide-strip">
              {project.slides.map((sl, idx) => {
                const bgStyle =
                  sl.background?.type === 'image'
                    ? { backgroundImage: `url(${getWallpaperDataUrl(sl.background.wallpaperId || 'shots-coral-violet', 80, 60)})`, backgroundSize: 'cover' }
                    : { background: sl.background?.color || '#222226' };
                return (
                  <button
                    key={sl.id}
                    type="button"
                    className={`dock-slide-thumb ${sl.id === activeSlide.id ? 'active' : ''}`}
                    style={bgStyle}
                    title={`${sl.title || `Slide ${idx + 1}`}${project.slides.length > 1 ? ' (Right-click to delete)' : ''}`}
                    onClick={() => {
                      setPlayAllSlides(false);
                      handleSelectSlide(sl.id);
                    }}
                    onContextMenu={(e) => {
                      e.preventDefault();
                      handleDeleteSlide(sl.id);
                    }}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            {/* Play Full Multi-Slide Storyboard Reel button (shown cleanly when >1 slide!) */}
            {project.slides.length > 1 && (
              <button
                type="button"
                className={`shots-pill-btn ${isPlaying && playAllSlides ? 'accent-grad' : ''}`}
                style={{ height: 34, padding: '0 10px', flexShrink: 0 }}
                title="Play all slides seamlessly with transitions"
                onClick={handleTogglePlayReel}
              >
                <Icon name={isPlaying && playAllSlides ? 'pause' : 'play'} size={12} />
                <span>{isPlaying && playAllSlides ? 'Playing' : 'Reel'}</span>
              </button>
            )}

            {/* + Add Slide Popover */}
            <div style={{ position: 'relative' }}>
              <button
                type="button"
                className="shots-pill-btn icon-only"
                style={{ height: 34, width: 34 }}
                title="Add or Manage Slides"
                aria-label="Add Slide"
                onClick={() => {
                  setAddSlideOpen((v) => !v);
                  setAspectOpen(false);
                }}
              >
                <Icon name="plus" size={14} />
              </button>

              {addSlideOpen && (
                <div className="popover-panel" style={{ bottom: 50, left: -88, width: 224 }}>
                  <div className="shots-section-label">Add a Slide ({activeDesignSystem.name})</div>
                  <button type="button" className="dash-filter-btn" onClick={() => handleAddSlide('blank')}>
                    <span>Blank Flat Slide</span>
                  </button>
                  <button type="button" className="dash-filter-btn" onClick={() => handleAddSlide('from-template')}>
                    <span>Add from Template…</span>
                  </button>
                  <button type="button" className="dash-filter-btn" onClick={() => handleAddSlide('mockup')}>
                    <span>Browser Mockup</span>
                  </button>
                  <button type="button" className="dash-filter-btn" onClick={() => handleAddSlide('mockup-text')}>
                    <span>Mockup + Text</span>
                  </button>
                  <button type="button" className="dash-filter-btn" onClick={() => handleAddSlide('text')}>
                    <span>Text Behind 3D</span>
                  </button>
                  <button type="button" className="dash-filter-btn" onClick={() => handleAddSlide('duplicate')}>
                    <span>Duplicate Current</span>
                  </button>
                  <button type="button" className="dash-filter-btn" style={{ fontWeight: 700 }} onClick={handleGenerateAutoDemoReel}>
                    <span>Auto-Demo 3-Slide Reel</span>
                  </button>
                  {project.slides.length > 1 && (
                    <>
                      <div className="shots-section-label" style={{ marginTop: 8 }}>Current Slide Order</div>
                      <div className="insp-grid-2">
                        <button
                          type="button"
                          className="shots-pill-btn"
                          style={{ height: 26, fontSize: 11 }}
                          onClick={() => handleMoveSlide(activeSlide.id, -1)}
                        >
                          <Icon name="chevronLeft" size={12} /> Left
                        </button>
                        <button
                          type="button"
                          className="shots-pill-btn"
                          style={{ height: 26, fontSize: 11 }}
                          onClick={() => handleMoveSlide(activeSlide.id, 1)}
                        >
                          Right <Icon name="chevronRight" size={12} />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* SEAMLESS MODE TOGGLE: Mockup Mode <-> 3D Timeline Mode */}
            <button
              type="button"
              className={`dock-mode-btn ${project.mode === 'timeline' ? 'timeline-on' : ''}`}
              onClick={() => {
                setIsPlaying(false);
                const nextMode = project.mode === 'timeline' ? 'mockup' : 'timeline';
                if (nextMode === 'mockup' && activeTab === 'audio') setActiveTab('mockup');
                onUpdateProject((p) => ({ ...p, mode: nextMode }));
                onNotify(nextMode === 'timeline' ? 'Switched to 3D Timeline Mode' : 'Switched to Clean Mockup Mode');
              }}
            >
              <Icon name={project.mode === 'timeline' ? 'video' : 'sparkles'} size={14} />
              <span>{project.mode === 'timeline' ? 'Timeline' : 'Animate'}</span>
            </button>
          </div>
        </main>

        {/* RIGHT PANEL */}
        {!focusMode && (
          <ShotsRightPanel
            project={project}
            slide={activeSlide}
            activeTab={activeTab}
            liveCamera={liveCamera}
            currentTime={currentTime}
            selectedAnimClip={liveSelectedAnimClip}
            performanceMode={performanceMode}
            focusMode={focusMode}
            resolvedTheme={resolvedTheme}
            aspectSpec={aspectSpec}
            supportedCodec={supportedCodec}
            isExportingVideo={isExportingVideo}
            exportProgress={exportProgress}
            onTogglePerformance={() => {
              setPerformanceMode((v) => !v);
              onNotify(performanceMode ? 'HiDPI 2x Quality Preview' : 'Performance Mode ON (1x fast)');
            }}
            onToggleFocus={() => setFocusMode((v) => !v)}
            onToggleQuickTheme={onToggleQuickTheme}
            onUpdateCameraLive={updateCameraLive}
            onClearCameraAnimations={() => {
              const snap = liveCamera;
              updateActiveSlide((s) => ({ ...s, camera: { ...s.camera, ...snap }, cameraAnimations: [] }));
              setSelectedAnimClip(null);
              onNotify('Cleared camera keyframes (Still Pose)');
            }}
            onCopyCamera={() => {
              cameraClipboardRef.current = { ...liveCamera };
              onNotify('Copied camera pose');
            }}
            onPasteCamera={() => {
              if (!cameraClipboardRef.current) return;
              const p = { ...cameraClipboardRef.current };
              updateCameraLive(() => p);
              onNotify('Pasted camera pose');
            }}
            onApplyAnimationPreset={handleApplyAnimationPreset}
            onApplyDopPreset={handleApplyDopPreset}
            onOpenRecipesModal={() => setRecipesOpen(true)}
            onExportLottieJson={handleExportLottieJson}
            onApplyFrameLook={(look) => {
              updateActiveSlide((s) => ({
                ...s,
                background: { ...s.background, ...look.patch.background },
                environment: { ...s.environment, ...look.patch.environment },
                vfx: { ...s.vfx, ...look.patch.vfx },
              }));
              onNotify(`Applied Frame Look: ${look.name}`);
            }}
            onApplyTextPreset={handleApplyTextPreset}
            onApplyCalloutPreset={(preset) => {
              if (liveSelectedOverlay && liveSelectedOverlay.type === 'callout') {
                updateActiveSlide((s) => ({
                  ...s,
                  overlays: s.overlays.map((o) =>
                    o.id === liveSelectedOverlay.id
                      ? { ...o, title: preset.title, value: preset.value, badge: preset.badge, accentColor: preset.accentColor, tone: preset.tone }
                      : o
                  ),
                }));
                onNotify(`Applied callout style: ${preset.name}`);
              } else {
                handleAddCalloutOverlay({
                  title: preset.title,
                  value: preset.value,
                  badge: preset.badge,
                  accentColor: preset.accentColor,
                  tone: preset.tone,
                });
              }
            }}
            onApplyKeystrokePreset={(ks) => {
              if (liveSelectedOverlay && liveSelectedOverlay.type === 'keystroke') {
                updateActiveSlide((s) => ({
                  ...s,
                  overlays: s.overlays.map((o) =>
                    o.id === liveSelectedOverlay.id ? { ...o, keys: ks.keys, accentColor: ks.accentColor, tone: ks.tone } : o
                  ),
                }));
              } else {
                handleAddDemoLayer('keystroke', { keys: ks.keys, accentColor: ks.accentColor, tone: ks.tone });
              }
            }}
            onApplyCaptionStylePreset={(styleId) => {
              if (liveSelectedOverlay && liveSelectedOverlay.type === 'captions') {
                updateActiveSlide((s) => ({
                  ...s,
                  overlays: s.overlays.map((o) => (o.id === liveSelectedOverlay.id ? { ...o, captionStyle: styleId } : o)),
                }));
              } else {
                handleAddDemoLayer('captions', { captionStyle: styleId });
              }
            }}
            onUpdateAnimClip={handleUpdateAnimClip}
            onCaptureClipPose={(sel, which) => {
              if (sel.kind === 'camera') {
                handleUpdateAnimClip(sel, { [which]: { ...liveCamera } });
              } else {
                const dev = activeSlide.devices.find((d) => d.uid === sel.deviceUid);
                if (dev) handleUpdateAnimClip(sel, { [which]: evaluateDevicePose(dev, currentTime) });
              }
              onNotify(`Captured ${which === 'from' ? 'Start' : 'End'} pose`);
            }}
            onDeleteAnimClip={(sel) => {
              if (sel.kind === 'camera') {
                updateActiveSlide((s) => ({ ...s, cameraAnimations: (s.cameraAnimations || []).filter((c) => c.id !== sel.clip.id) }));
              } else {
                updateActiveSlide((s) => ({
                  ...s,
                  devices: s.devices.map((d) =>
                    d.uid === sel.deviceUid ? { ...d, animations: (d.animations || []).filter((c) => c.id !== sel.clip.id) } : d
                  ),
                }));
              }
              setSelectedAnimClip(null);
            }}
            onDoneAnimClip={() => setSelectedAnimClip(null)}
            onCopyImageClipboard={handleCopyImageClipboard}
            onDownloadImage={handleDownloadImage}
            onStartVideoExport={handleStartVideoExport}
            onStartGifExport={handleStartGifExport}
            onStartBatchExport={handleStartBatchExport}
            onExportHtmlWidget={handleExportHtmlWidget}
            onToggleMotionBlur={(v) =>
              onUpdateProject((p) => ({ ...p, motionBlur: { ...(p.motionBlur || { shutterAngle: 180, samples: 3 }), enabled: v } }))
            }
            onCancelVideoExport={() => exportAbortRef.current?.abort()}
            onNotify={onNotify}
          />
        )}
      </div>

      {/* UNIFIED LvnRotate-STYLED BOTTOM 3D TIMELINE (Timeline Mode!) */}
      {project.mode === 'timeline' && !focusMode && (
        <TimelinePanel
          project={activeSlide}
          slideCount={project.slides.length}
          playAllSlides={playAllSlides}
          autoSfx={project.autoSfx !== false}
          currentTime={currentTime}
          isPlaying={isPlaying}
          selectedAnimClip={liveSelectedAnimClip}
          selectedOverlayId={selectedOverlayId}
          selectedDeviceUid={selectedDeviceUid}
          selectedScreenZoomId={selectedScreenZoomId}
          onTogglePlay={() => {
            setPlayAllSlides(false);
            setIsPlaying((v) => !v);
          }}
          onTogglePlayReel={handleTogglePlayReel}
          onToggleAutoSfx={() =>
            onUpdateProject((p) => {
              const next = !(p.autoSfx !== false);
              onNotify(next ? 'Auto-SFX Studio Foley ON' : 'Auto-SFX muted');
              return { ...p, autoSfx: next };
            })
          }
          onSeek={(t) => {
            setIsPlaying(false);
            setPlayAllSlides(false);
            setCurrentTime(t);
          }}
          onChangeDuration={(dur) => updateActiveSlide((s) => ({ ...s, duration: dur }))}
          onAddCameraAnim={handleAddCameraAnim}
          onAddDeviceAnim={handleAddDeviceAnim}
          onAddFlyInOut={handleAddFlyInOut}
          autoKeyEnabled={autoKeyEnabled}
          onToggleAutoKey={() => {
            setAutoKeyEnabled((v) => {
              const next = !v;
              onNotify(next ? 'Auto-Key ON — 3D moves after 0.1s record onto timeline automatically' : 'Manual Keyframe mode ON');
              return next;
            });
          }}
          onAddScreenZoom={() => handleAddScreenZoom()}
          onSelectScreenZoom={(id) => {
            setSelectedScreenZoomId(id);
            setSelectedAnimClip(null);
            setSelectedOverlayId(null);
            setActiveTab('mockup');
          }}
          onSplitAtPlayhead={handleSplitAtPlayhead}
          onAddMarker={handleAddMarker}
          onDeleteMarker={handleDeleteMarker}
          onSelectAnimClip={(sel) => {
            setSelectedAnimClip(sel);
            setSelectedOverlayId(null);
            setSelectedScreenZoomId(null);
            setActiveTab('mockup');
          }}
          onSelectOverlay={(id) => {
            setSelectedOverlayId(id);
            setSelectedAnimClip(null);
            setSelectedScreenZoomId(null);
            setActiveTab('text');
          }}
          onSelectDevice={(uid) => {
            setSelectedDeviceUid(uid);
            setSelectedAnimClip(null);
            setSelectedScreenZoomId(null);
            setActiveTab('mockup');
          }}
          onAddTextOverlay={() => handleAddTextOverlay()}
          onAddCalloutOverlay={() => handleAddCalloutOverlay()}
          onAddCursorOverlay={() => handleAddCursorOverlay()}
          onAddDemoLayer={handleAddDemoLayer}
          onTriggerAddImageOverlay={() => imageOverlayInputRef.current?.click()}
          onTriggerAddAudioTrack={() => audioInputRef.current?.click()}
          onToggleAudioMute={(id) =>
            updateActiveSlide((s) => ({
              ...s,
              audioTracks: (s.audioTracks || []).map((a) => (a.id === id ? { ...a, muted: !a.muted } : a)),
            }))
          }
          onDeleteAudioTrack={(id) =>
            updateActiveSlide((s) => ({
              ...s,
              audioTracks: (s.audioTracks || []).filter((a) => a.id !== id),
            }))
          }
          onMoveClipTiming={handleMoveClipTiming}
        />
      )}

      {/* Modals */}
      {deviceModalMode && (
        <DevicePickerModal
          title={deviceModalMode === 'replace' ? 'Choose Device' : 'Add Device to Scene'}
          onSelect={handleSelectModalDevice}
          onClose={() => setDeviceModalMode(null)}
        />
      )}
      {wallpapersOpen && (
        <WallpaperPickerModal
          activeId={activeSlide.background.wallpaperId}
          onSelect={(id) => {
            updateActiveSlide((s) => ({
              ...s,
              background: { ...s.background, type: 'image', wallpaperId: id, customImageUrl: null },
            }));
            setWallpapersOpen(false);
          }}
          onClose={() => setWallpapersOpen(false)}
        />
      )}
      {envsOpen && (
        <EnvironmentPickerModal
          activeId={activeSlide.environment.presetId}
          onSelect={(id) => {
            updateActiveSlide((s) => ({
              ...s,
              environment: { ...s.environment, mode: 'preset', presetId: id },
            }));
            setEnvsOpen(false);
          }}
          onClose={() => setEnvsOpen(false)}
        />
      )}
      {recipesOpen && (
        <Suspense fallback={null}>
          <MotionRecipesModal
            open={recipesOpen}
            designSystem={activeDesignSystem}
            onApplyRecipe={handleApplyMotionRecipe}
            onClose={() => setRecipesOpen(false)}
          />
        </Suspense>
      )}
      {shapesSvgOpen && (
        <Suspense fallback={null}>
          <ShapesAndSvgModal
            open={shapesSvgOpen}
            designSystem={activeDesignSystem}
            onAddShape={handleAddShapeFromModal}
            onAddSvg={handleAddSvgFromModal}
            onAddSavedAsset={handleAddSavedAssetFromModal}
            onClose={() => setShapesSvgOpen(false)}
            onNotify={onNotify}
          />
        </Suspense>
      )}
      {directorOpen && (
        <Suspense fallback={null}>
          <StoryboardDirectorModal
            projectName={project.name}
            brandKits={brandKits}
            assets={assets}
            activeDevice={activeSlide.devices?.[0]}
            onApplyStoryboard={(generated) => {
              onUpdateProject((p) => ({
                ...p,
                aspectRatio: generated.aspectRatio || p.aspectRatio,
                mode: 'timeline',
                autoSfx: generated.autoSfx !== false,
                slides: generated.slides,
                activeSlideId: generated.activeSlideId,
              }));
              setSelectedAnimClip(null);
              setSelectedDeviceUid(generated.slides[0]?.devices?.[0]?.uid || null);
              setSelectedOverlayId(generated.slides[0]?.overlays?.[0]?.id || null);
              setCurrentTime(0);
              timeRef.current = 0;
              setPlayAllSlides(true);
              setIsPlaying(true);
              onNotify(`Directed ${generated.slides.length}-slide demo film — playing storyboard!`);
            }}
            onClose={() => setDirectorOpen(false)}
          />
        </Suspense>
      )}
      {mdtbmwStudioOpen && (
        <Suspense fallback={null}>
          <MdtbmwMotionStudioModal
            open={mdtbmwStudioOpen}
            initialTab={mdtbmwStudioTab}
            docked={mdtbmwDocked}
            onToggleDocked={(next) => setMdtbmwDocked(Boolean(next))}
            onClose={() => {
              setMdtbmwStudioOpen(false);
              setMdtbmwDocked(false);
            }}
            onApplyMdtbmwStyle={handleApplyMdtbmwStyle}
            onAddRig={handleAddMdtbmwRig}
            onApplyGeneratedProject={handleApplyMdtbmwGeneratedProject}
            onNotify={onNotify}
          />
        </Suspense>
      )}
      {cmdOpen && <CommandPaletteModal commands={commands} onClose={() => setCmdOpen(false)} />}
      <StudioContextMenu
        open={contextMenu.open}
        x={contextMenu.x}
        y={contextMenu.y}
        title={
          contextMenu.targetKind === 'overlay'
            ? 'Layer'
            : contextMenu.targetKind === 'device'
              ? '3D Device'
              : 'Canvas'
        }
        onClose={() => setContextMenu((cm) => ({ ...cm, open: false }))}
        items={(() => {
          if (contextMenu.targetKind === 'overlay') {
            const ov = (activeSlide.overlays || []).find((o) => o.id === contextMenu.targetId);
            if (!ov) return [];
            return [
              { id: 'front', icon: 'chevronUp', label: 'Bring to Front', shortcut: '⌘]', onClick: () => handleReorderOverlay(ov.id, 'front') },
              { id: 'forward', icon: 'chevronUp', label: 'Bring Forward', shortcut: ']', onClick: () => handleReorderOverlay(ov.id, 'forward') },
              { id: 'backward', icon: 'chevronDown', label: 'Send Backward', shortcut: '[', onClick: () => handleReorderOverlay(ov.id, 'backward') },
              { id: 'back', icon: 'chevronDown', label: 'Send to Back', shortcut: '⌘[', onClick: () => handleReorderOverlay(ov.id, 'back') },
              { divider: true },
              {
                id: 'depth',
                icon: 'cube',
                label: ov.behind ? 'Bring In Front of 3D' : 'Send Behind 3D',
                onClick: () => handleReorderOverlay(ov.id, ov.behind ? 'to-front-of-3d' : 'to-behind-3d'),
              },
              {
                id: 'shadow',
                icon: 'sparkles',
                label: ov.shadow ? 'Remove Shadow (Flat)' : 'Add Shadow',
                onClick: () =>
                  updateActiveSlide((s) => ({
                    ...s,
                    overlays: (s.overlays || []).map((o) => (o.id === ov.id ? { ...o, shadow: !o.shadow } : o)),
                  })),
              },
              { divider: true },
              {
                id: 'dup',
                icon: 'copy',
                label: 'Duplicate',
                shortcut: '⌘D',
                onClick: () => {
                  const copy = { ...cloneDeep(ov), id: makeId('ov'), y: Math.min(45, (ov.y || 0) + 8) };
                  updateActiveSlide((s) => ({ ...s, overlays: [...(s.overlays || []), copy] }));
                  setSelectedOverlayId(copy.id);
                },
              },
              {
                id: 'reset-pos',
                icon: 'rotateCcw',
                label: 'Center Position',
                onClick: () =>
                  updateActiveSlide((s) => ({
                    ...s,
                    overlays: (s.overlays || []).map((o) => (o.id === ov.id ? { ...o, x: 0, y: 0, rotation: 0 } : o)),
                  })),
              },
              {
                id: 'hide',
                icon: ov.hidden ? 'eye' : 'eyeOff',
                label: ov.hidden ? 'Show Layer' : 'Hide Layer',
                onClick: () =>
                  updateActiveSlide((s) => ({
                    ...s,
                    overlays: (s.overlays || []).map((o) => (o.id === ov.id ? { ...o, hidden: !o.hidden } : o)),
                  })),
              },
              { divider: true },
              {
                id: 'del',
                icon: 'trash',
                label: 'Delete',
                shortcut: 'Del',
                danger: true,
                onClick: () => {
                  updateActiveSlide((s) => ({ ...s, overlays: (s.overlays || []).filter((o) => o.id !== ov.id) }));
                  setSelectedOverlayId(null);
                },
              },
            ];
          }
          if (contextMenu.targetKind === 'device') {
            const devUid = contextMenu.targetId;
            return [
              {
                id: 'center-dev',
                icon: 'rotateCcw',
                label: 'Center 3D Device',
                onClick: () => updateDevicePoseLive(devUid, (p) => ({ ...p, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, sx: 1, sy: 1, sz: 1 })),
              },
              {
                id: 'reset-cam',
                icon: 'cube',
                label: 'Reset 3D Angle',
                onClick: () => updateCameraLive((c) => ({ ...c, posX: 0, posY: 0, rotX: 0, rotY: 0, rotZ: 0 })),
              },
              { divider: true },
              {
                id: 'replace-dev',
                icon: 'smartphone',
                label: 'Switch Device…',
                onClick: () => setDeviceModalMode('replace'),
              },
              {
                id: 'dup-dev',
                icon: 'copy',
                label: 'Duplicate Device',
                onClick: () => {
                  const src = activeSlide.devices.find((d) => d.uid === devUid);
                  if (!src) return;
                  const copy = { ...cloneDeep(src), uid: makeId('dev'), position: { ...src.position, x: (src.position?.x || 0) + 3 } };
                  updateActiveSlide((s) => ({ ...s, devices: [...s.devices, copy] }));
                  setSelectedDeviceUid(copy.uid);
                },
              },
            ];
          }
          return [
            { id: 'add-text', icon: 'text', label: 'Add Text', onClick: () => handleAddTextOverlay({ kineticPreset: 'mask-slice-up', kineticGranularity: 'word' }) },
            { id: 'shapes', icon: 'wand', label: 'Add Shape / SVG…', onClick: () => setShapesSvgOpen(true) },
            { divider: true },
            { id: 'reset-cam', icon: 'cube', label: 'Reset 3D Angle', onClick: () => updateCameraLive((c) => ({ ...c, posX: 0, posY: 0, rotX: 0, rotY: 0, rotZ: 0 })) },
            { id: 'fit-zoom', icon: 'monitor', label: 'Reset Stage Zoom (100%)', shortcut: '0', onClick: () => { setStageZoom(1); setStagePan({ x: 0, y: 0 }); } },
            { divider: true },
            { id: 'start-over', icon: 'rotateCcw', label: 'Start Over', onClick: handleStartOver },
          ];
        })()}
      />
    </div>
  );
}
