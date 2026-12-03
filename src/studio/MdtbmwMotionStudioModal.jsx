import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  MDTBMW_RIG_CATALOG,
  MDTBMW_RIG_CATEGORIES,
  drawMdtbmwRig,
} from './mdtbmwRigRenderer';
import {
  HIGHLIGHT_CATEGORIES,
  analyzeScriptWithHighlights,
  compileMdtbmwScriptToProject,
} from './mdtbmwScriptCompiler';
import {
  analyzeUploadedVideoZeroAI,
  buildVideoOverlayProjectFromAnalysis,
} from './videoContextAnalyzer';
import {
  GEMINI_MODEL_PRESETS,
  buildCompactDirectorPrompt,
  clearGeminiDirectorCache,
  directMdtbmwMotionWithGemini,
  getGeminiDirectorCacheCount,
  getResolvedGeminiModel,
  loadGeminiDirectorConfig,
  parseApiKeyPool,
  saveGeminiDirectorConfig,
  testGeminiDirectorConnection,
} from './geminiDirectorEngine';
import { DOP_CAMERA_PRESETS } from './dopCameraPresets';
import { Icon } from '../design-system/components/Icons';
import StudioSelect from '../design-system/components/StudioSelect';

const SAMPLE_SCRIPTS = [
  {
    id: 'outro',
    label: 'DemoPage Outro',
    mode: 'kinetic-black',
    text: `or maybe i'm done already.
If you want the full breakdown of the tech stack, and where to download it to try it yourself and drop a feedback if you want.
Check my website demopage.app. I'll post it all there.
Also, you can check my Facebook, Instagram, Twitter, X, anywhere on the internet (@demopage), you will see my posts about this challenge.
And you can find your way to my website from there, download the app install, let's go, and I'll be very happy if you can give me your feedback.
Thank you very much.`,
  },
  {
    id: 'meet-app',
    label: 'Meet This App (3D)',
    mode: '3d-app-showcase',
    text: `Meet FirstBank Reimagined. Built from scratch in React Native.
Start right at the home screen with a bold balance card and crisp visual hierarchy.
Swipe open the navigation drawer, glide through onboarding, and catch every alert in the notification centre.
Zero lag, sharp typography, and instant transfers in under two taps.
Download it today at demopage.app and drop your feedback.`,
  },
  {
    id: 'overlay',
    label: 'Fintech App Demo',
    mode: 'transparent-overlay',
    text: `[NovaBank on screen]
This is NovaBank. Nigeria's oldest bank, but its app doesn't feel like it.
[Sketching the home screen]
I started with the home screen, from the top — the balance card.
[Drawer, onboarding, notifications]
From there I sketched the navigation drawer, then the onboarding flow, then the notification centre.
[Figma on screen]
Here I built a low-fidelity prototype of the whole user flow.
[Finished prototype on screen]
And this is the finished prototype. Check my website demopage.app.`,
  },
];

function LiveRigPreviewCard({ rig, surfaceMode, compact = false, onAddRig }) {
  const cardRef = useRef(null);
  const canvasRef = useRef(null);
  const hoveredRef = useRef(false);
  const visibleRef = useRef(true);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        visibleRef.current = Boolean(entries[0]?.isIntersecting);
      },
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    let rafId = 0;
    const seedOffset = (rig.id.charCodeAt(0) + rig.id.charCodeAt(rig.id.length - 1)) * 0.13;
    const startTs = performance.now();
    let lastPaint = -999;

    const paintAt = (localT, cycle) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      if (surfaceMode === 'light') {
        ctx.fillStyle = '#F7F5EE';
        ctx.fillRect(0, 0, w, h);
      } else if (surfaceMode === 'hollow' || surfaceMode === 'glass') {
        const sq = 12;
        for (let y = 0; y < h; y += sq) {
          for (let x = 0; x < w; x += sq) {
            ctx.fillStyle = ((x / sq + y / sq) % 2 === 0) ? '#141418' : '#1D1D24';
            ctx.fillRect(x, y, sq, sq);
          }
        }
      } else {
        ctx.fillStyle = '#060608';
        ctx.fillRect(0, 0, w, h);
      }

      drawMdtbmwRig(
        ctx,
        {
          rigId: rig.id,
          ...rig.defaults,
          surfaceMode,
          hollowOnly: surfaceMode === 'hollow' || Boolean(rig.defaults.hollowOnly),
          x: 0,
          y: 0,
          scale: compact ? 1.35 : 1.48,
          startTime: 0,
          duration: cycle,
          speedRampExit: true,
        },
        localT,
        cycle,
        w,
        h
      );
    };

    // Instant crisp hero frame on mount so every card displays at peak action immediately
    const cycle = 2.8;
    paintAt((1.05 + seedOffset) % cycle, cycle);

    const loop = (now) => {
      rafId = requestAnimationFrame(loop);
      if (!visibleRef.current) return;
      const minIntervalMs = hoveredRef.current ? 16 : 95; // 60fps on hover, eco ~10.5fps idle!
      if (now - lastPaint < minIntervalMs) return;
      lastPaint = now;

      const elapsed = (now - startTs) / 1000;
      const localT = (elapsed * (hoveredRef.current ? 1.05 : 0.72) + 1.05 + seedOffset) % cycle;
      paintAt(localT, cycle);
    };

    rafId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafId);
  }, [rig, surfaceMode, compact]);

  const handleDragStart = (e) => {
    const payload = {
      rigId: rig.id,
      name: rig.name,
      ...rig.defaults,
      surfaceMode,
      hollowOnly: surfaceMode === 'hollow' || Boolean(rig.defaults.hollowOnly),
    };
    e.dataTransfer.setData('application/x-mdtbmw-rig', JSON.stringify(payload));
    e.dataTransfer.effectAllowed = 'copy';
  };

  return (
    <div
      ref={cardRef}
      draggable
      onDragStart={handleDragStart}
      onMouseEnter={() => {
        hoveredRef.current = true;
        setHovered(true);
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
        setHovered(false);
      }}
      style={{
        background: 'var(--panel-dim)',
        border: hovered ? '1.5px solid var(--primary)' : '1px solid var(--glass-border)',
        borderRadius: 'var(--r-card)',
        overflow: 'hidden',
        cursor: 'grab',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: hovered ? 'var(--btn-shadow)' : 'none',
        transition: 'border-color 140ms ease, transform 140ms ease',
        transform: hovered ? 'translateY(-2px)' : 'none',
      }}
      title="Drag onto canvas or click + Add"
    >
      <div style={{ position: 'relative', width: '100%', aspectRatio: '16 / 9', background: surfaceMode === 'light' ? '#F7F5EE' : '#09090B' }}>
        <canvas
          ref={canvasRef}
          width={compact ? 256 : 320}
          height={compact ? 144 : 180}
          style={{ width: '100%', height: '100%', display: 'block' }}
        />
        <span
          style={{
            position: 'absolute',
            top: 7,
            left: 7,
            padding: '2px 7px',
            borderRadius: 6,
            background: 'rgba(9,9,11,0.78)',
            border: '1px solid rgba(255,255,255,0.18)',
            color: '#FAFAFA',
            fontFamily: 'var(--font-mono)',
            fontSize: 9,
            fontWeight: 600,
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
          }}
        >
          {rig.badge}
        </span>
      </div>
      <div
        style={{
          padding: compact ? '8px 9px' : '10px 11px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
        }}
      >
        <div style={{ minWidth: 0 }}>
          <div
            style={{
              fontSize: compact ? 11.5 : 12.5,
              fontWeight: 700,
              color: 'var(--primary)',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {rig.name}
          </div>
        </div>
        <button
          type="button"
          className={`shots-pill-btn ${hovered ? 'cta-white' : ''}`}
          style={{ flexShrink: 0, height: 26, padding: '0 9px', fontSize: 11 }}
          onClick={() =>
            onAddRig?.({
              rigId: rig.id,
              name: rig.name,
              ...rig.defaults,
              surfaceMode,
              hollowOnly: surfaceMode === 'hollow' || Boolean(rig.defaults.hollowOnly),
            })
          }
        >
          + Add
        </button>
      </div>
    </div>
  );
}

export default function MdtbmwMotionStudioModal({
  open,
  initialTab = 'pack',
  docked = false,
  onToggleDocked,
  onClose,
  onApplyMdtbmwStyle,
  onAddRig,
  onApplyGeneratedProject,
  onNotify,
}) {
  const [activeTab, setActiveTab] = useState(initialTab);

  // Tab 1: Pack state
  const [rigCategory, setRigCategory] = useState('All');
  const [packSurface, setPackSurface] = useState('dark');
  const [rigSearch, setRigSearch] = useState('');

  // Tab 2: Script -> Video state
  const [scriptText, setScriptText] = useState(SAMPLE_SCRIPTS[0].text);
  const [scriptMode, setScriptMode] = useState('kinetic-black'); // 'kinetic-black' | '3d-app-showcase' | 'transparent-overlay'
  const [aspectRatio, setAspectRatio] = useState('youtube-16-9');
  const [wpm, setWpm] = useState(165);
  const [brandName, setBrandName] = useState('MDTBMW');
  const [beatOverrides, setBeatOverrides] = useState({});
  const [appScreens, setAppScreens] = useState([]);
  const [selectedBeatIdx, setSelectedBeatIdx] = useState(0);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  // Tab 3: Video Overlay Lab (Zero-AI CV)
  const [uploadedVideoUrl, setUploadedVideoUrl] = useState(null);
  const [uploadedVideoName, setUploadedVideoName] = useState('');
  const [videoScriptText, setVideoScriptText] = useState('');
  const [cvProgress, setCvProgress] = useState(null);
  const [cvAnalysis, setCvAnalysis] = useState(null);
  const [sceneOverrides, setSceneOverrides] = useState({});
  const [hideBgOnExport, setHideBgOnExport] = useState(true);

  // Tab 4: Gemini AI Turbo config
  const [aiCfg, setAiCfg] = useState(() => loadGeminiDirectorConfig());
  const [cacheCount, setCacheCount] = useState(() => getGeminiDirectorCacheCount());
  const [aiTestResult, setAiTestResult] = useState(null);
  const [isTestingAi, setIsTestingAi] = useState(false);

  useEffect(() => {
    if (open && initialTab) setActiveTab(initialTab);
  }, [open, initialTab]);

  const filteredRigs = useMemo(() => {
    const q = rigSearch.trim().toLowerCase();
    return MDTBMW_RIG_CATALOG.filter((r) => {
      if (rigCategory !== 'All' && r.category !== rigCategory) return false;
      if (!q) return true;
      return r.name.toLowerCase().includes(q) || r.desc.toLowerCase().includes(q) || r.id.toLowerCase().includes(q);
    });
  }, [rigCategory, rigSearch]);

  const scriptAnalysis = useMemo(
    () => analyzeScriptWithHighlights(scriptText, { wpm, mode: scriptMode, overrides: beatOverrides }),
    [scriptText, wpm, scriptMode, beatOverrides]
  );

  const tokenEstimate = useMemo(
    () => buildCompactDirectorPrompt({ script: scriptText, mode: scriptMode, brandName }).estimatedTotalTokens,
    [scriptText, scriptMode, brandName]
  );

  const parsedKeyCount = useMemo(() => parseApiKeyPool(aiCfg.apiKeysRaw).length, [aiCfg.apiKeysRaw]);

  if (!open) return null;

  const updateBeatOverride = (idx, patch) => {
    setBeatOverrides((prev) => ({
      ...prev,
      [idx]: { ...(prev[idx] || {}), ...patch },
    }));
  };

  const handleUploadAppScreens = async (filesList) => {
    const files = Array.from(filesList || []).slice(0, 8);
    if (!files.length) return;
    const loaded = [];
    for (const f of files) {
      if (f.type.startsWith('video/')) {
        loaded.push({ name: f.name, url: URL.createObjectURL(f), type: 'video' });
      } else if (f.type.startsWith('image/')) {
        const dataUrl = await new Promise((resolve) => {
          const reader = new FileReader();
          reader.onload = () => resolve(String(reader.result));
          reader.readAsDataURL(f);
        });
        loaded.push({ name: f.name, url: dataUrl, type: 'image' });
      }
    }
    setAppScreens((prev) => [...prev, ...loaded].slice(0, 10));
    onNotify?.(`Added ${loaded.length} app screen${loaded.length > 1 ? 's' : ''} for 3D showcase`);
  };

  const handleGenerateOffline = () => {
    const project = compileMdtbmwScriptToProject({
      script: scriptText,
      mode: scriptMode,
      aspectRatio,
      wpm,
      overrides: beatOverrides,
      appScreens,
      brandName,
    });
    setStatusMessage(`Generated ${project.slides.length} beats 100% offline (Zero-AI)!`);
    onApplyGeneratedProject?.(project, `Generated ${project.slides.length}-beat MDTBMW video offline (Zero-AI)`);
    onClose?.();
  };

  const handleGenerateWithGemini = async () => {
    setIsGeneratingAi(true);
    setStatusMessage('Directing beats via compact Micro-DSL…');
    try {
      const result = await directMdtbmwMotionWithGemini({
        script: scriptText,
        mode: scriptMode,
        aspectRatio,
        wpm,
        brandName,
        appScreens,
        overrides: beatOverrides,
        configOverride: aiCfg,
      });
      setAiCfg(loadGeminiDirectorConfig());
      setCacheCount(getGeminiDirectorCacheCount());
      setStatusMessage(result.message);
      onApplyGeneratedProject?.(result.project, result.message);
      onClose?.();
    } catch (err) {
      setStatusMessage(err?.message || 'Generation failed.');
    } finally {
      setIsGeneratingAi(false);
    }
  };

  const handleSelectRawVideo = (file) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setUploadedVideoUrl(url);
    setUploadedVideoName(file.name);
    setCvAnalysis(null);
    setSceneOverrides({});
    setCvProgress(null);
  };

  const handleRunZeroAiCv = async () => {
    if (!uploadedVideoUrl) return;
    try {
      setCvProgress({ stage: 'Booting Zero-AI Vision Engine…', percent: 4 });
      const res = await analyzeUploadedVideoZeroAI(uploadedVideoUrl, {
        onProgress: (p) => setCvProgress(p),
      });
      setCvAnalysis(res);
      onNotify?.(`Zero-AI CV detected ${res.scenes.length} contextual scenes across ${res.duration}s`);
    } catch (err) {
      setCvProgress({ stage: err?.message || 'Analysis failed', percent: 0 });
    }
  };

  const handleApplyVideoOverlay = () => {
    if (!cvAnalysis || !uploadedVideoUrl) return;
    const proj = buildVideoOverlayProjectFromAnalysis(cvAnalysis, {
      videoUrl: uploadedVideoUrl,
      script: videoScriptText,
      exportTransparent: hideBgOnExport,
      brandName,
      sceneOverrides,
      projectName: `${uploadedVideoName.replace(/\.[^.]+$/, '') || 'Video'} — MDTBMW Alpha Overlay`,
    });
    onApplyGeneratedProject?.(
      proj,
      `Mapped ${cvAnalysis.scenes.length} contextual MDTBMW overlays (${hideBgOnExport ? 'Transparent Alpha Export ON' : 'Composite Export'})`
    );
    onClose?.();
  };

  const handleSaveAiCfg = (patch) => {
    const next = saveGeminiDirectorConfig(patch);
    setAiCfg(next);
  };

  const handleTestAi = async () => {
    setIsTestingAi(true);
    setAiTestResult(null);
    const res = await testGeminiDirectorConnection(aiCfg);
    setAiTestResult(res);
    setIsTestingAi(false);
  };

  // DOCKED FLOATING SIDE DRAWER MODE (lets user drag & drop live animated rigs straight onto the canvas!)
  if (docked) {
    return (
      <aside
        style={{
          position: 'fixed',
          top: 56,
          right: 12,
          bottom: 12,
          width: 340,
          zIndex: 1400,
          background: 'var(--modal)',
          border: '1px solid var(--glass-border)',
          borderRadius: 'var(--r-shell)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: 'var(--menu-shadow)',
          color: 'var(--primary)',
          fontFamily: 'var(--font-ui)',
        }}
      >
        <div
          style={{
            padding: '10px 12px',
            borderBottom: '1px solid var(--glass-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: 'var(--panel)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Icon name="sparkles" size={14} />
            <strong style={{ fontSize: 12.5 }}>Motion Rigs</strong>
          </div>
          <div style={{ display: 'flex', gap: 5 }}>
            <button
              type="button"
              className="shots-pill-btn"
              style={{ height: 26, padding: '0 8px', fontSize: 11 }}
              onClick={() => onToggleDocked?.(false)}
            >
              Expand
            </button>
            <button
              type="button"
              className="shots-pill-btn icon-only"
              style={{ height: 26, width: 26 }}
              onClick={onClose}
              aria-label="Close"
            >
              <Icon name="close" size={13} />
            </button>
          </div>
        </div>

        <div style={{ padding: '8px 10px', borderBottom: '1px solid var(--glass-border)' }}>
          <div className="shots-segmented">
            {['dark', 'light', 'glass', 'hollow'].map((m) => (
              <button
                key={m}
                type="button"
                className={`shots-seg-btn ${packSurface === m ? 'active' : ''}`}
                style={{ fontSize: 10, textTransform: 'uppercase' }}
                onClick={() => setPackSurface(m)}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: 10, display: 'grid', gridTemplateColumns: '1fr', gap: 10 }}>
          {filteredRigs.map((rig) => (
            <LiveRigPreviewCard key={rig.id} rig={rig} surfaceMode={packSurface} compact onAddRig={onAddRig} />
          ))}
        </div>
      </aside>
    );
  }

  // FULL FEATURE WINDOW MODAL (100% Unified Monochrome Shots Design System — Light & Dark!)
  return (
    <div
      className="modal-backdrop"
      style={{ zIndex: 1500 }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="modal-card"
        style={{
          width: 'min(1180px, 95vw)',
          height: 'min(820px, 90vh)',
        }}
      >
        {/* Top Header */}
        <header className="modal-header" style={{ gap: 12, flexWrap: 'wrap', padding: '12px 18px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div
              style={{
                width: 30,
                height: 30,
                borderRadius: 10,
                background: 'var(--primary)',
                color: 'var(--secondary)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Icon name="sparkles" size={15} />
            </div>
            <h3 className="modal-title" style={{ fontSize: 15 }}>Motion Studio</h3>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button type="button" className="shots-pill-btn" onClick={() => onApplyMdtbmwStyle?.()}>
              Apply Theme
            </button>
            <button
              type="button"
              className="shots-pill-btn"
              onClick={() => onToggleDocked?.(true)}
              title="Dock side drawer for drag & drop"
            >
              Dock Drawer
            </button>
            <button type="button" className="shots-pill-btn icon-only" onClick={onClose} aria-label="Close">
              <Icon name="close" size={15} />
            </button>
          </div>
        </header>

        {/* Unified Monochrome Segmented Navigation Tabs */}
        <nav
          style={{
            padding: '10px 18px',
            borderBottom: '1px solid var(--glass-border)',
            background: 'var(--panel)',
          }}
        >
          <div className="shots-segmented" style={{ maxWidth: 680 }}>
            {[
              { id: 'pack', label: 'Motion Rigs (18)' },
              { id: 'script', label: 'Script → Video' },
              { id: 'video', label: 'Video Overlay' },
              { id: 'ai', label: `AI Turbo${parsedKeyCount > 0 ? ` (${parsedKeyCount})` : ''}` },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                className={`shots-seg-btn ${activeTab === t.id ? 'active' : ''}`}
                onClick={() => setActiveTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </nav>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: 18 }}>
          {/* TAB 1: 18 LIVE DRAG-AND-DROP RIGS */}
          {activeTab === 'pack' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {MDTBMW_RIG_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      className={`dash-tab-pill ${rigCategory === cat ? 'active' : ''}`}
                      onClick={() => setRigCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <input
                    type="text"
                    className="insp-num-input"
                    style={{ textAlign: 'left', padding: '6px 10px', width: 190, height: 32 }}
                    value={rigSearch}
                    onChange={(e) => setRigSearch(e.target.value)}
                    placeholder="Filter rigs…"
                  />
                  <div className="shots-segmented" style={{ width: 'auto' }}>
                    {['dark', 'light', 'glass', 'hollow'].map((m) => (
                      <button
                        key={m}
                        type="button"
                        className={`shots-seg-btn ${packSurface === m ? 'active' : ''}`}
                        style={{ padding: '0 9px', fontSize: 10.5, textTransform: 'uppercase' }}
                        onClick={() => setPackSurface(m)}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(235px, 1fr))',
                  gap: 12,
                }}
              >
                {filteredRigs.map((rig) => (
                  <LiveRigPreviewCard
                    key={rig.id}
                    rig={rig}
                    surfaceMode={packSurface}
                    onAddRig={(spec) => {
                      onAddRig?.(spec);
                      onNotify?.(`Added ${rig.name}`);
                    }}
                  />
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: ZERO-AI HIGHLIGHTED SCRIPT EDITOR & 3D APP SHOWCASE */}
          {activeTab === 'script' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {/* Mode & Sample Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <div className="shots-segmented" style={{ width: 'auto' }}>
                  {[
                    { id: 'kinetic-black', label: 'Kinetic Black' },
                    { id: '3d-app-showcase', label: '3D App Showcase' },
                    { id: 'transparent-overlay', label: 'Transparent' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      className={`shots-seg-btn ${scriptMode === m.id ? 'active' : ''}`}
                      style={{ padding: '0 12px' }}
                      onClick={() => setScriptMode(m.id)}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                  {SAMPLE_SCRIPTS.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      className="shots-pill-btn"
                      style={{ height: 28, fontSize: 11 }}
                      onClick={() => {
                        setScriptText(s.text);
                        setScriptMode(s.mode);
                        setBeatOverrides({});
                        setSelectedBeatIdx(0);
                      }}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quick Settings Row */}
              <div
                className="shots-well"
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: 12,
                  flexWrap: 'wrap',
                  padding: '9px 12px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 210 }}>
                  <span className="insp-label">Aspect</span>
                  <StudioSelect
                    compact
                    ariaLabel="Aspect Ratio"
                    value={aspectRatio}
                    onChange={setAspectRatio}
                    options={[
                      { value: 'youtube-16-9', label: '16:9 Landscape' },
                      { value: 'youtube-short', label: '9:16 Vertical' },
                      { value: 'square-1-1', label: '1:1 Square' },
                    ]}
                  />
                </div>

                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                  <span className="insp-label">{wpm} WPM</span>
                  <input type="range" min={125} max={215} value={wpm} onChange={(e) => setWpm(Number(e.target.value))} style={{ accentColor: 'var(--primary)' }} />
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12 }}>
                  <span className="insp-label">Brand</span>
                  <input
                    type="text"
                    className="insp-num-input"
                    style={{ width: 120, textAlign: 'left', padding: '5px 8px', height: 28 }}
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                  />
                </label>

                {scriptMode === '3d-app-showcase' && (
                  <label className="shots-pill-btn" style={{ height: 28, fontSize: 11, cursor: 'pointer' }}>
                    + App Screens ({appScreens.length})
                    <input
                      type="file"
                      multiple
                      accept="image/*,video/*"
                      style={{ display: 'none' }}
                      onChange={(e) => handleUploadAppScreens(e.target.files)}
                    />
                  </label>
                )}

                <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--primary-60)' }}>
                  {scriptAnalysis.totalBeats} beats · {scriptAnalysis.totalDuration}s
                </span>
              </div>

              {/* 2-Column Script Workspace */}
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(280px, 1fr) minmax(360px, 1.35fr)', gap: 14 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>Script</div>
                  <textarea
                    className="insp-textarea"
                    value={scriptText}
                    onChange={(e) => setScriptText(e.target.value)}
                    rows={13}
                    placeholder="Paste voiceover script…"
                    style={{ fontSize: 13, lineHeight: 1.55 }}
                  />

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                    {Object.entries(HIGHLIGHT_CATEGORIES).map(([k, meta]) => {
                      const cnt = scriptAnalysis.entityCounts[k] || 0;
                      if (!cnt) return null;
                      return (
                        <span
                          key={k}
                          style={{
                            padding: '2px 8px',
                            borderRadius: 999,
                            background: 'var(--panel-dim)',
                            border: '1px solid var(--glass-border)',
                            color: 'var(--primary-60)',
                            fontSize: 10.5,
                            fontWeight: 600,
                          }}
                        >
                          {meta.label}: {cnt}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Right: Beats & Rig Mapping */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, maxHeight: 420, overflowY: 'auto', paddingRight: 4 }}>
                  <div className="shots-section-label" style={{ marginBottom: 0 }}>Beats ({scriptAnalysis.beats.length})</div>
                  {scriptAnalysis.beats.map((beat) => {
                    const isSelected = selectedBeatIdx === beat.index;
                    return (
                      <div
                        key={beat.index}
                        onClick={() => setSelectedBeatIdx(beat.index)}
                        className="shots-well"
                        style={{
                          borderColor: isSelected ? 'var(--primary)' : 'var(--glass-border)',
                          background: isSelected ? 'var(--panel-active)' : 'var(--panel-dim)',
                          cursor: 'pointer',
                          gap: 7,
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--primary-60)', fontWeight: 600 }}>
                            {String(beat.index + 1).padStart(2, '0')} · {beat.startTime}s–{beat.endTime}s
                          </span>
                          <span
                            style={{
                              padding: '2px 7px',
                              borderRadius: 6,
                              background: 'var(--btn-bg)',
                              border: '1px solid var(--glass-border)',
                              color: 'var(--primary)',
                              fontSize: 10,
                              fontWeight: 700,
                            }}
                          >
                            {beat.rigName}
                          </span>
                        </div>

                        <div style={{ fontSize: 12.5, lineHeight: 1.5, color: 'var(--primary)' }}>
                          {beat.tokens.map((tok, ti) =>
                            tok.kind === 'entity' ? (
                              <mark
                                key={ti}
                                title={tok.meta?.label}
                                style={{
                                  background: 'var(--primary)',
                                  color: 'var(--secondary)',
                                  padding: '1px 5px',
                                  borderRadius: 5,
                                  fontWeight: 700,
                                }}
                              >
                                {tok.text}
                              </mark>
                            ) : (
                              <span key={ti}>{tok.text}</span>
                            )
                          )}
                        </div>

                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }} onClick={(e) => e.stopPropagation()}>
                          <div style={{ minWidth: 165, flex: '1 1 165px' }}>
                            <StudioSelect
                              compact
                              ariaLabel={`Beat ${beat.index + 1} Rig`}
                              value={beat.rigId}
                              onChange={(val) => updateBeatOverride(beat.index, { rigId: val })}
                              options={MDTBMW_RIG_CATALOG.map((r) => ({ value: r.id, label: `${r.name} · ${r.category}` }))}
                            />
                          </div>

                          <input
                            type="text"
                            className="insp-num-input"
                            value={beat.legend || ''}
                            onChange={(e) => updateBeatOverride(beat.index, { legend: e.target.value })}
                            placeholder="Tag"
                            style={{
                              width: 106,
                              height: 28,
                              textAlign: 'left',
                              padding: '4px 8px',
                              fontFamily: 'var(--font-mono)',
                              fontSize: 11,
                            }}
                          />

                          {scriptMode === '3d-app-showcase' && (
                            <div style={{ minWidth: 145 }}>
                              <StudioSelect
                                compact
                                ariaLabel={`Beat ${beat.index + 1} 3D Camera`}
                                value={beat.dopPresetId || 'dop-crash-zoom'}
                                onChange={(val) => updateBeatOverride(beat.index, { dopPresetId: val })}
                                options={DOP_CAMERA_PRESETS.map((d) => ({ value: d.id, label: d.name }))}
                              />
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Action Footer */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  flexWrap: 'wrap',
                  paddingTop: 10,
                  borderTop: '1px solid var(--glass-border)',
                }}
              >
                <div style={{ fontSize: 11.5, color: 'var(--primary-60)' }}>
                  {statusMessage || 'Offline compiler ready'}
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="shots-pill-btn cta-white" style={{ height: 34, padding: '0 16px' }} onClick={handleGenerateOffline}>
                    Generate Offline
                  </button>
                  <button
                    type="button"
                    className="shots-pill-btn"
                    style={{ height: 34, padding: '0 14px' }}
                    disabled={isGeneratingAi}
                    onClick={handleGenerateWithGemini}
                  >
                    {isGeneratingAi
                      ? 'Directing…'
                      : parsedKeyCount > 0
                        ? `Gemini (${getResolvedGeminiModel(aiCfg)})`
                        : 'Gemini (Add Key)'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: ZERO-AI VIDEO OVERLAY LAB */}
          {activeTab === 'video' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(270px, 1fr) minmax(340px, 1.35fr)', gap: 14 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <label
                  className="shots-well"
                  style={{
                    padding: 18,
                    borderStyle: 'dashed',
                    borderColor: 'var(--glass-rim-hard)',
                    textAlign: 'center',
                    cursor: 'pointer',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <Icon name="upload" size={18} />
                  <strong style={{ color: 'var(--primary)', fontSize: 13 }}>
                    {uploadedVideoName || 'Upload Video (MP4 / MOV / WebM)'}
                  </strong>
                  <input
                    type="file"
                    accept="video/*"
                    style={{ display: 'none' }}
                    onChange={(e) => handleSelectRawVideo(e.target.files?.[0])}
                  />
                </label>

                {uploadedVideoUrl && (
                  <video
                    src={uploadedVideoUrl}
                    controls
                    muted
                    style={{ width: '100%', maxHeight: 190, borderRadius: 'var(--r-card)', background: '#000', border: '1px solid var(--glass-border)' }}
                  />
                )}

                <textarea
                  className="insp-textarea"
                  value={videoScriptText}
                  onChange={(e) => setVideoScriptText(e.target.value)}
                  rows={4}
                  placeholder="Optional script…"
                />

                <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, cursor: 'pointer', color: 'var(--primary)' }}>
                  <input
                    type="checkbox"
                    checked={hideBgOnExport}
                    onChange={(e) => setHideBgOnExport(e.target.checked)}
                  />
                  <span>Transparent Alpha Export (hide footage)</span>
                </label>

                <button
                  type="button"
                  className={`shots-pill-btn ${uploadedVideoUrl ? 'cta-white' : ''}`}
                  style={{ height: 34 }}
                  disabled={!uploadedVideoUrl}
                  onClick={handleRunZeroAiCv}
                >
                  Analyze Video
                </button>

                {cvProgress && (
                  <div className="shots-well" style={{ gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5 }}>
                      <span>{cvProgress.stage}</span>
                      <strong>{cvProgress.percent}%</strong>
                    </div>
                    <div style={{ height: 6, borderRadius: 99, background: 'var(--panel-hover)', overflow: 'hidden' }}>
                      <div style={{ width: `${cvProgress.percent}%`, height: '100%', background: 'var(--primary)', transition: 'width 120ms linear' }} />
                    </div>
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div className="shots-section-label" style={{ marginBottom: 0 }}>
                  <span>Scenes</span>
                  {cvAnalysis && (
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11 }}>
                      {cvAnalysis.videoWidth}×{cvAnalysis.videoHeight} · {cvAnalysis.scenes.length} cuts
                    </span>
                  )}
                </div>

                {!cvAnalysis ? (
                  <div
                    className="shots-well"
                    style={{
                      flex: 1,
                      minHeight: 240,
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      color: 'var(--primary-36)',
                      fontSize: 12.5,
                    }}
                  >
                    Upload a video &amp; click Analyze
                  </div>
                ) : (
                  <>
                    <div style={{ maxHeight: 360, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {cvAnalysis.scenes.map((sc) => {
                        const ov = sceneOverrides[sc.index] || {};
                        return (
                          <div key={sc.index} className="shots-well" style={{ gap: 6 }}>
                            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, fontWeight: 600 }}>
                                {String(sc.index + 1).padStart(2, '0')} · {sc.startTime}s–{sc.endTime}s
                              </span>
                              <span style={{ fontSize: 10.5, color: 'var(--primary-60)' }}>{sc.contextLabel}</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 11.5, color: 'var(--primary-60)' }}>
                              <span>{sc.safeZone?.name}</span>
                              <span>{sc.surfaceMode}</span>
                              <div style={{ marginLeft: 'auto', minWidth: 160 }}>
                                <StudioSelect
                                  compact
                                  ariaLabel={`Scene ${sc.index + 1} Rig`}
                                  value={ov.rigId || sc.recommendedRig}
                                  onChange={(val) =>
                                    setSceneOverrides((prev) => ({
                                      ...prev,
                                      [sc.index]: { ...(prev[sc.index] || {}), rigId: val },
                                    }))
                                  }
                                  options={MDTBMW_RIG_CATALOG.map((r) => ({ value: r.id, label: r.name }))}
                                />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <button type="button" className="shots-pill-btn cta-white" style={{ height: 34 }} onClick={handleApplyVideoOverlay}>
                      Apply {cvAnalysis.scenes.length} Overlays
                    </button>
                  </>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: GEMINI AI TURBO */}
          {activeTab === 'ai' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1.2fr) minmax(240px, 1fr)', gap: 16 }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <div className="shots-section-label">Gemini API Keys (Local Only)</div>
                  <textarea
                    className="insp-textarea"
                    value={aiCfg.apiKeysRaw}
                    onChange={(e) => handleSaveAiCfg({ apiKeysRaw: e.target.value })}
                    rows={3}
                    placeholder="AIzaSy… (one per line)"
                    style={{ fontFamily: 'var(--font-mono)', fontSize: 12 }}
                  />
                </div>

                <div>
                  <div className="shots-section-label">Model</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {GEMINI_MODEL_PRESETS.map((m) => {
                      const active = !aiCfg.useCustomModel && aiCfg.model === m.id;
                      return (
                        <label
                          key={m.id}
                          className="shots-well"
                          style={{
                            flexDirection: 'row',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '8px 11px',
                            borderColor: active ? 'var(--primary)' : 'var(--glass-border)',
                            background: active ? 'var(--panel-active)' : 'var(--panel-dim)',
                            cursor: 'pointer',
                            fontSize: 12,
                          }}
                        >
                          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <input
                              type="radio"
                              name="geminiModel"
                              checked={active}
                              onChange={() => handleSaveAiCfg({ model: m.id, useCustomModel: false })}
                            />
                            {m.label}
                          </span>
                          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10.5, color: 'var(--primary-60)' }}>
                            {m.estDailyFreeVideos}/d
                          </span>
                        </label>
                      );
                    })}

                    <label
                      className="shots-well"
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 8,
                        padding: '7px 11px',
                        borderColor: aiCfg.useCustomModel ? 'var(--primary)' : 'var(--glass-border)',
                        background: aiCfg.useCustomModel ? 'var(--panel-active)' : 'var(--panel-dim)',
                        fontSize: 12,
                      }}
                    >
                      <input
                        type="radio"
                        name="geminiModel"
                        checked={Boolean(aiCfg.useCustomModel)}
                        onChange={() => handleSaveAiCfg({ useCustomModel: true })}
                      />
                      <span>Custom:</span>
                      <input
                        type="text"
                        className="insp-num-input"
                        value={aiCfg.customModel || ''}
                        onFocus={() => handleSaveAiCfg({ useCustomModel: true })}
                        onChange={(e) => handleSaveAiCfg({ customModel: e.target.value, useCustomModel: true })}
                        placeholder="gemini-2.0-flash"
                        style={{ flex: 1, textAlign: 'left', padding: '5px 8px', height: 28, fontFamily: 'var(--font-mono)', fontSize: 11.5 }}
                      />
                    </label>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                  <button type="button" className="shots-pill-btn cta-white" disabled={isTestingAi} onClick={handleTestAi}>
                    {isTestingAi ? 'Testing…' : 'Test Connection'}
                  </button>
                  <button
                    type="button"
                    className="shots-pill-btn"
                    onClick={() => {
                      clearGeminiDirectorCache();
                      setCacheCount(0);
                      onNotify?.('Cleared cache');
                    }}
                  >
                    Clear Cache ({cacheCount})
                  </button>
                </div>

                {aiTestResult && (
                  <div
                    className="shots-well"
                    style={{
                      borderColor: aiTestResult.ok ? 'var(--success)' : 'var(--danger)',
                      fontSize: 12,
                    }}
                  >
                    {aiTestResult.message}
                  </div>
                )}
              </div>

              <div className="shots-well" style={{ gap: 10, height: 'fit-content' }}>
                <div className="shots-section-label" style={{ marginBottom: 0 }}>Pool Metrics</div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
                  {[
                    { k: 'Keys', v: parsedKeyCount },
                    { k: 'Cache Hits', v: aiCfg.cacheHits || 0 },
                    { k: 'Est. Cost', v: `~${tokenEstimate} tok` },
                    { k: 'Daily Cap', v: `${Math.max(1, parsedKeyCount) * 500}+` },
                  ].map((m) => (
                    <div
                      key={m.k}
                      style={{
                        padding: 10,
                        borderRadius: 'var(--r-control)',
                        background: 'var(--panel)',
                        border: '1px solid var(--glass-border)',
                      }}
                    >
                      <div style={{ fontSize: 10, color: 'var(--primary-36)', textTransform: 'uppercase', fontWeight: 700 }}>{m.k}</div>
                      <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--primary)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{m.v}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
