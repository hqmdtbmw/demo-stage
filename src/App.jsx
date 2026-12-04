import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import StudioView from './pages/StudioView';
const AppDrawer = lazy(() => import('./studio/AppDrawer'));
const ProjectKickoffModal = lazy(() => import('./studio/ProjectKickoffModal'));
import { Icon } from './design-system/components/Icons';
import { triggerBlobDownload } from './studio/compositor';
import { applyBrandKitToProject, registerBrandCustomFont } from './studio/brandKitStore';
import { hydrateProjectMediaVault, saveMediaToVault } from './studio/storageEngine';
import { estimateSlideBackdropHex, resolveSmartContrastColor } from './studio/contrastEngine';
import {
  cloneDeep,
  createBlankShotProject,
  createProjectFromTemplate,
  getInitialStore,
  makeId,
  normalizeProject,
  refitProjectAspect,
  saveStoreLocally,
} from './studio/projectStore';

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) return 'dark';
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export default function App() {
  const [store, setStore] = useState(() => getInitialStore());
  const [activeProjectId, setActiveProjectId] = useState(() => store.projects[0]?.id);
  const [drawerTab, setDrawerTab] = useState(null); // 'projects' | 'templates' | 'brandkits' | 'assets' | 'settings' | null
  const [kickoffMode, setKickoffMode] = useState(() => (store.onboardingCompleted ? null : 'onboarding')); // 'onboarding' | 'new-project' | 'edit-project' | null
  const [mediaReady, setMediaReady] = useState(false);
  const [savedLabel, setSavedLabel] = useState('Saved locally');
  const [toast, setToast] = useState(null);
  const [systemTheme, setSystemTheme] = useState(() => getSystemTheme());

  const historyPastRef = useRef([]);
  const historyFutureRef = useRef([]);
  const toastTimerRef = useRef(null);

  // Undo coalescing (audit §3.5/§7): per-pointermove updates (timeline drags,
  // stage drags) used to push a cloneDeep of the whole project per frame, so
  // one drag ate the entire 40-entry undo history. Rapid successive updates
  // that belong to one gesture now share a SINGLE undo entry holding the
  // pre-gesture state.
  //
  // A pure time window is NOT enough on its own: one pointermove update costs
  // a full-project clone + full-studio re-render, so under load (software
  // WebGL in headless Chromium) consecutive moves can be ~10s apart in
  // wall-clock time — far outside any sane window — while still belonging to
  // the same drag. The gesture is therefore tracked by the pointer session:
  // pointerdown opens a new session (any previously open gesture is closed),
  // and every update inside that session coalesces onto the session's first
  // entry, however long the moves take to process. A 60s staleness cap bounds
  // the damage if a pointerup is ever missed. Updates with the pointer up
  // (keyboard nudges, programmatic bursts) coalesce only within a 500ms
  // window — discrete actions (button clicks, preset applies) are separate
  // pointer sessions and each get their own entry. A caller that must force
  // a fresh entry for a discrete action fired inside a window can pass
  // { newUndoEntry: true } as the 2nd argument. Undo/redo/project-switch
  // close any open gesture so the next edit always pushes its own entry.
  const UNDO_COALESCE_WINDOW_MS = 500;
  const UNDO_GESTURE_STALE_MS = 60000;
  const lastProjectUpdateAtRef = useRef(0);
  const undoGestureOpenRef = useRef(false);
  const pointerDownRef = useRef(false);

  // Track the pointer session at window level (capture, so it sees events
  // even when the stage has pointer capture). pointerdown starts a new
  // session; pointerup/cancel only marks the pointer released — the open
  // gesture is closed by the NEXT pointerdown, so a trailing commit fired
  // from a pointerup handler still coalesces onto the drag's entry.
  useEffect(() => {
    const onPointerDown = () => {
      pointerDownRef.current = true;
      undoGestureOpenRef.current = false;
    };
    const onPointerUp = () => {
      pointerDownRef.current = false;
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('pointerup', onPointerUp, true);
    window.addEventListener('pointercancel', onPointerUp, true);
    window.addEventListener('blur', onPointerUp);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('pointerup', onPointerUp, true);
      window.removeEventListener('pointercancel', onPointerUp, true);
      window.removeEventListener('blur', onPointerUp);
    };
  }, []);

  const notify = useCallback((msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 3200);
  }, []);

  // Hydrate Binary Media Vault & custom Brand Kit fonts once on startup
  useEffect(() => {
    hydrateProjectMediaVault(store.projects, store.assets, store.brandKits).then(() => {
      (store.brandKits || []).forEach((bk) => {
        if (bk.customFontName && bk.customFontUrl) {
          registerBrandCustomFont(bk.customFontName, bk.customFontUrl);
        }
      });
      setMediaReady(true);
    });
  }, []);

  // Listen to live OS light/dark preference changes when theme === 'system'
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const onChange = () => setSystemTheme(mq.matches ? 'light' : 'dark');
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const themePref = store.appearance?.theme || 'dark';
  const resolvedTheme = themePref === 'system' ? systemTheme : themePref;

  // Apply resolved Dark/Light theme & Transparency mode to document root
  useEffect(() => {
    const transparency = store.appearance?.transparency !== false;
    document.documentElement.setAttribute('data-theme', resolvedTheme);
    document.documentElement.setAttribute('data-transparency', transparency ? 'on' : 'off');
  }, [resolvedTheme, store.appearance?.transparency]);

  // Debounced auto-save
  useEffect(() => {
    const timer = setTimeout(() => {
      setSavedLabel(saveStoreLocally(store) ? 'Saved locally' : 'Save failed — back up this shot');
    }, 350);
    return () => clearTimeout(timer);
  }, [store]);

  const activeProject =
    store.projects.find((p) => p.id === activeProjectId) || store.projects[0];

  const handleOpenProject = useCallback((projectId) => {
    historyPastRef.current = [];
    historyFutureRef.current = [];
    lastProjectUpdateAtRef.current = 0;
    undoGestureOpenRef.current = false;
    setActiveProjectId(projectId);
  }, []);

  const handleUpdateActiveProject = useCallback(
    (updater, opts = {}) => {
      if (!activeProject) return;
      setSavedLabel('Saving…');
      setStore((s) => {
        const idx = s.projects.findIndex((p) => p.id === activeProject.id);
        if (idx < 0) return s;
        const current = s.projects[idx];
        const updated = { ...updater(current), updatedAt: Date.now() };
        const now = Date.now();
        const gap = now - lastProjectUpdateAtRef.current;
        // Coalesce onto the open gesture's entry: same pointer session
        // (however long the moves take to process), or a pointer-up burst
        // inside the short window. Otherwise this update opens a new
        // gesture and its pre-state is the undo entry.
        const continuesGesture =
          !opts.newUndoEntry &&
          undoGestureOpenRef.current &&
          gap <= UNDO_GESTURE_STALE_MS &&
          (pointerDownRef.current || gap <= UNDO_COALESCE_WINDOW_MS);
        lastProjectUpdateAtRef.current = now;
        if (!continuesGesture) {
          historyPastRef.current = [...historyPastRef.current.slice(-39), cloneDeep(current)];
          undoGestureOpenRef.current = true;
        }
        historyFutureRef.current = [];
        const nextProjects = [...s.projects];
        nextProjects[idx] = updated;
        return { ...s, projects: nextProjects };
      });
    },
    [activeProject]
  );

  const handleToggleQuickTheme = useCallback(() => {
    const next = resolvedTheme === 'dark' ? 'light' : 'dark';
    setStore((s) => ({
      ...s,
      appearance: { ...(s.appearance || { transparency: true }), theme: next },
    }));
    notify(next === 'light' ? 'Switched to Light Studio Mode' : 'Switched to Dark Studio Mode');
  }, [resolvedTheme, notify]);

  const handleUndo = useCallback(() => {
    if (!activeProject || historyPastRef.current.length === 0) return;
    lastProjectUpdateAtRef.current = 0;
    undoGestureOpenRef.current = false;
    const prev = historyPastRef.current.pop();
    setStore((s) => {
      const idx = s.projects.findIndex((p) => p.id === activeProject.id);
      if (idx < 0 || prev.id !== activeProject.id) return s;
      historyFutureRef.current.push(cloneDeep(s.projects[idx]));
      const nextProjects = [...s.projects];
      nextProjects[idx] = prev;
      return { ...s, projects: nextProjects };
    });
    notify('Undid last change');
  }, [activeProject, notify]);

  const handleRedo = useCallback(() => {
    if (!activeProject || historyFutureRef.current.length === 0) return;
    lastProjectUpdateAtRef.current = 0;
    undoGestureOpenRef.current = false;
    const nextSnap = historyFutureRef.current.pop();
    setStore((s) => {
      const idx = s.projects.findIndex((p) => p.id === activeProject.id);
      if (idx < 0 || nextSnap.id !== activeProject.id) return s;
      historyPastRef.current.push(cloneDeep(s.projects[idx]));
      const nextProjects = [...s.projects];
      nextProjects[idx] = nextSnap;
      return { ...s, projects: nextProjects };
    });
    notify('Redid change');
  }, [activeProject, notify]);

  const handleNewBlankShot = useCallback(() => {
    setKickoffMode('new-project');
  }, []);

  const handleConfirmKickoff = useCallback(
    (designSystem, aspectId) => {
      if (kickoffMode === 'new-project') {
        // §1.7 — a project created from the dialog starts at the aspect the
        // user picked there, with the camera refit so it is framed (a 9:16
        // pick at the default 9.8 posZ would start cropped).
        const blank = createBlankShotProject(designSystem);
        const proj = aspectId && aspectId !== blank.aspectRatio ? refitProjectAspect(blank, aspectId) : blank;
        setStore((s) => ({ ...s, onboardingCompleted: true, projects: [proj, ...s.projects] }));
        handleOpenProject(proj.id);
        notify(`Created ${designSystem.brandName || designSystem.name} (${designSystem.name}) project`);
      } else {
        // Apply Design System cleanly to active project ('onboarding' or 'edit-project')
        const bgPatch =
          designSystem.background || {
            type: 'color',
            color: designSystem.palette?.canvasBg || '#FFFFFF',
            fade: false,
          };
        setStore((s) => {
          const nextProjects = s.projects.map((p) => {
            if (p.id !== activeProject?.id) return p;
            const oldSysName = p.designSystem?.name;
            let nextName = p.name;
            if (kickoffMode === 'onboarding' && designSystem.brandName && designSystem.brandName !== 'My Product') {
              nextName = `${designSystem.brandName} · ${designSystem.name}`;
            } else if (oldSysName && typeof p.name === 'string' && p.name.includes(`· ${oldSysName}`)) {
              nextName = p.name.replace(`· ${oldSysName}`, `· ${designSystem.name}`);
            }
            // §1.7 — onboarding is a fresh start too, so the aspect picked
            // in the dialog applies here as well (refit, not just the id).
            // Edit-project deliberately keeps its existing framing.
            const base =
              kickoffMode === 'onboarding' && aspectId && aspectId !== p.aspectRatio ? refitProjectAspect(p, aspectId) : p;
            return {
              ...base,
              name: nextName,
              designSystem,
              // Map base.slides, not p.slides — base carries the aspect
              // refit when onboarding picked a non-default aspect.
              slides: base.slides.map((sl) => {
                const nextBg = { ...sl.background, ...bgPatch };
                const estHex = estimateSlideBackdropHex({ ...sl, background: nextBg });
                const smartInk = resolveSmartContrastColor(estHex, designSystem);
                return {
                  ...sl,
                  background: nextBg,
                  overlays: (sl.overlays || []).map((ov) =>
                    ov.type === 'text' && ov.autoContrast !== false
                      ? {
                          ...ov,
                          color: smartInk.color,
                          fontFamily: designSystem.typography?.headingFont || ov.fontFamily,
                          shadow: false,
                        }
                      : ov
                  ),
                };
              }),
              updatedAt: Date.now(),
            };
          });
          return { ...s, onboardingCompleted: true, projects: nextProjects };
        });
        notify(`Tailored studio to ${designSystem.name} — zero shadows, flat-first!`);
      }
      setKickoffMode(null);
    },
    [kickoffMode, activeProject, handleOpenProject, notify]
  );

  const handleSkipKickoffFlat = useCallback(() => {
    setStore((s) => ({ ...s, onboardingCompleted: true }));
    setKickoffMode(null);
    notify('Started Minimal Flat Pure White canvas (zero shadows)');
  }, [notify]);

  const handleCreateFromTemplate = useCallback(
    (templateId) => {
      const proj = createProjectFromTemplate(templateId);
      setStore((s) => ({ ...s, projects: [proj, ...s.projects] }));
      handleOpenProject(proj.id);
      notify(`Loaded template: ${proj.name}`);
    },
    [handleOpenProject, notify]
  );

  const handleDuplicateProject = useCallback(
    (projectId) => {
      setStore((s) => {
        const src = s.projects.find((p) => p.id === projectId);
        if (!src) return s;
        const copy = { ...cloneDeep(src), id: makeId('proj'), name: `${src.name} (Copy)`, updatedAt: Date.now() };
        return { ...s, projects: [copy, ...s.projects] };
      });
      notify('Duplicated shot');
    },
    [notify]
  );

  const handleDeleteProject = useCallback(
    (projectId) => {
      if (store.projects.length <= 1) return;
      const remaining = store.projects.filter((p) => p.id !== projectId);
      if (activeProject?.id === projectId) handleOpenProject(remaining[0].id);
      setStore((s) => ({ ...s, projects: s.projects.filter((p) => p.id !== projectId) }));
      notify('Deleted shot');
    },
    [activeProject, store.projects, handleOpenProject, notify]
  );

  const handleAddAsset = useCallback((asset) => {
    setStore((s) => ({ ...s, assets: [asset, ...s.assets.filter((a) => a.id !== asset.id)] }));
  }, []);

  const handleUploadAssets = useCallback(
    async (files) => {
      const added = [];
      for (const file of files) {
        const isVideo = file.type.startsWith('video/');
        const saved = await saveMediaToVault(file, file.name);
        added.push({
          id: makeId('asset'),
          name: file.name,
          kind: isVideo ? 'video' : 'image',
          url: saved.vaultUri,
          createdAt: Date.now(),
        });
      }
      setStore((s) => ({ ...s, assets: [...added, ...s.assets] }));
      notify(`Saved ${added.length} asset(s) into Binary Media Vault`);
    },
    [notify]
  );

  const handleApplyAssetToScreen = useCallback(
    (asset) => {
      handleUpdateActiveProject((p) => ({
        ...p,
        slides: p.slides.map((sl) =>
          sl.id === p.activeSlideId
            ? {
                ...sl,
                devices: sl.devices.map((d, idx) =>
                  idx === 0
                    ? { ...d, customScreenUrl: asset.url, customScreenType: asset.kind === 'video' ? 'video' : 'image' }
                    : d
                ),
              }
            : sl
        ),
      }));
      notify(`Applied ${asset.name} to active screen`);
    },
    [handleUpdateActiveProject, notify]
  );

  const handleSaveBrandKit = useCallback(
    (kit) => {
      setStore((s) => {
        const exists = (s.brandKits || []).some((b) => b.id === kit.id);
        const next = exists
          ? s.brandKits.map((b) => (b.id === kit.id ? kit : b))
          : [kit, ...(s.brandKits || [])];
        return { ...s, brandKits: next };
      });
      notify(`Saved Brand Kit: ${kit.name}`);
    },
    [notify]
  );

  const handleDeleteBrandKit = useCallback(
    (kitId) => {
      setStore((s) => ({ ...s, brandKits: (s.brandKits || []).filter((b) => b.id !== kitId) }));
      notify('Removed Brand Kit');
    },
    [notify]
  );

  const handleApplyBrandKit = useCallback(
    (kit) => {
      if (kit.customFontName && kit.customFontUrl) {
        registerBrandCustomFont(kit.customFontName, kit.customFontUrl);
      }
      handleUpdateActiveProject((p) => applyBrandKitToProject(p, kit));
      notify(`Applied Brand Kit "${kit.name}" across all slides!`);
    },
    [handleUpdateActiveProject, notify]
  );

  const handleImportProjectFile = useCallback(
    async (file) => {
      try {
        const { restoreProjectBackup } = await import('./studio/projectBackup');
        const imported = await restoreProjectBackup(file);
        setStore((s) => ({ ...s, projects: [imported, ...s.projects] }));
        handleOpenProject(imported.id);
        notify(`Imported "${imported.name}"`);
      } catch (error) {
        notify(`Import failed: ${error.message}`);
      }
    },
    [handleOpenProject, notify]
  );

  const handleExportProjectJson = useCallback(async () => {
    if (!activeProject) return;
    try {
      const { createProjectBackup } = await import('./studio/projectBackup');
      const blob = await createProjectBackup(activeProject);
      const name = (activeProject.name || 'shot').replace(/[^a-z0-9-_]+/gi, '-').toLowerCase();
      triggerBlobDownload(blob, `${name}.demopage.zip`);
      notify('Downloaded project backup');
    } catch (error) {
      notify(`Backup failed: ${error.message}`);
    }
  }, [activeProject, notify]);

  return (
    <>
      {mediaReady && activeProject && (
        <StudioView
          key={activeProject.id}
          project={activeProject}
          assets={store.assets}
          brandKits={store.brandKits || []}
          resolvedTheme={resolvedTheme}
          canUndo={historyPastRef.current.length > 0}
          canRedo={historyFutureRef.current.length > 0}
          savedLabel={savedLabel}
          onToggleQuickTheme={handleToggleQuickTheme}
          onOpenKickoff={(mode = 'edit-project') => setKickoffMode(mode)}
          onUndo={handleUndo}
          onRedo={handleRedo}
          onUpdateProject={handleUpdateActiveProject}
          onAddAsset={handleAddAsset}
          onOpenDrawer={(tab) => setDrawerTab(tab)}
          onNotify={notify}
        />
      )}

      {kickoffMode && (
        <Suspense fallback={null}>
          <ProjectKickoffModal
            open={Boolean(kickoffMode)}
            mode={kickoffMode}
            initialDesignSystem={kickoffMode === 'edit-project' ? activeProject?.designSystem : null}
            brandKits={store.brandKits || []}
            onConfirm={handleConfirmKickoff}
            onSkipFlat={handleSkipKickoffFlat}
            onClose={() => setKickoffMode(null)}
          />
        </Suspense>
      )}

      {drawerTab && (
        <Suspense fallback={null}>
          <AppDrawer
            initialTab={drawerTab}
            projects={store.projects}
            activeProjectId={activeProject?.id}
            activeDesignSystemId={activeProject?.designSystem?.systemId || 'minimal-flat'}
            assets={store.assets}
            brandKits={store.brandKits || []}
            appearance={store.appearance || { theme: 'dark', transparency: true }}
            resolvedTheme={resolvedTheme}
            onClose={() => setDrawerTab(null)}
            onOpenProject={handleOpenProject}
            onNewBlankShot={handleNewBlankShot}
            onCreateFromTemplate={handleCreateFromTemplate}
            onDuplicateProject={handleDuplicateProject}
            onDeleteProject={handleDeleteProject}
            onUploadAssets={handleUploadAssets}
            onApplyAssetToScreen={handleApplyAssetToScreen}
            onDeleteAsset={(id) => setStore((s) => ({ ...s, assets: s.assets.filter((a) => a.id !== id) }))}
            onSaveBrandKit={handleSaveBrandKit}
            onDeleteBrandKit={handleDeleteBrandKit}
            onApplyBrandKit={handleApplyBrandKit}
            onImportProjectFile={handleImportProjectFile}
            onExportProjectJson={handleExportProjectJson}
            onUpdateAppearance={(patch) =>
              setStore((s) => ({ ...s, appearance: { ...(s.appearance || { theme: 'dark', transparency: true }), ...patch } }))
            }
            onNotify={notify}
          />
        </Suspense>
      )}

      {toast && (
        <div className="studio-toast" role="status" aria-live="polite">
          <Icon name="check" size={14} />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
