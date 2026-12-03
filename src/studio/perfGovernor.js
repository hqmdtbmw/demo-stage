/**
 * LvnRotate v4.0 Low-End PC 60fps Performance Governor
 * - Auto-detects hardware tier ('high' | 'balanced' | 'eco') from CPU cores, RAM, and WebGL renderer.
 * - Rolling 20-frame render-time watchdog dynamically downshifts preview DPR & live canvas blur
 *   on integrated/low-end laptops while keeping exports 100% crisp full resolution.
 * - Enables 0%-GPU Dirty-Frame Demand Rendering when the studio is paused & untouched.
 */

export function detectHardwareTier(env = null) {
  const nav = env?.navigator || (typeof navigator !== 'undefined' ? navigator : {});
  const cores = Number(nav.hardwareConcurrency) || 4;
  const mem = Number(nav.deviceMemory) || 8;
  const renderer = String(env?.renderer || '').toLowerCase();

  const isSoftwareOrEcoGpu =
    renderer.includes('swiftshader') ||
    renderer.includes('llvmpipe') ||
    renderer.includes('microsoft basic') ||
    renderer.includes('intel(r) uhd') ||
    renderer.includes('intel(r) hd');

  if (isSoftwareOrEcoGpu || cores <= 4 || mem <= 4) return 'eco';
  if (cores <= 8 || mem <= 8) return 'balanced';
  return 'high';
}

export function createPerfGovernor(initialTier = null) {
  const baseTier = initialTier || detectHardwareTier();
  const samples = [];
  const MAX_SAMPLES = 20;

  let manualMode = 'auto'; // 'auto' | 'eco' | 'high'
  let dynamicDpr = baseTier === 'eco' ? 0.85 : baseTier === 'balanced' ? 1.25 : 1.75;
  let skipLiveBlur = baseTier === 'eco';
  let shaderScale = baseTier === 'eco' ? 0.38 : baseTier === 'balanced' ? 0.5 : 0.7;

  return {
    get baseTier() {
      return baseTier;
    },
    setManualMode(mode) {
      manualMode = mode === 'eco' || mode === 'high' ? mode : 'auto';
      if (manualMode === 'eco') {
        dynamicDpr = 0.78;
        skipLiveBlur = true;
        shaderScale = 0.35;
      } else if (manualMode === 'high') {
        dynamicDpr = 1.85;
        skipLiveBlur = false;
        shaderScale = 0.75;
      }
    },
    recordFrameMs(ms) {
      if (!Number.isFinite(ms) || ms < 0) return;
      samples.push(ms);
      if (samples.length > MAX_SAMPLES) samples.shift();
      if (manualMode !== 'auto' || samples.length < 6) return;

      const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
      if (avg > 24) {
        dynamicDpr = Math.max(0.7, Number((dynamicDpr - 0.12).toFixed(2)));
        skipLiveBlur = true;
        shaderScale = Math.max(0.32, Number((shaderScale - 0.06).toFixed(2)));
      } else if (avg < 10.5 && dynamicDpr < (baseTier === 'high' ? 1.85 : 1.4)) {
        dynamicDpr = Math.min(baseTier === 'high' ? 1.85 : 1.4, Number((dynamicDpr + 0.05).toFixed(2)));
        if (baseTier !== 'eco') skipLiveBlur = false;
        shaderScale = Math.min(0.7, Number((shaderScale + 0.03).toFixed(2)));
      }
    },
    getMetrics() {
      const avgMs = samples.length ? samples.reduce((a, b) => a + b, 0) / samples.length : 8;
      return {
        tier: manualMode === 'auto' ? baseTier : manualMode,
        previewDpr: dynamicDpr,
        skipLiveBlur,
        shaderScale,
        avgFrameMs: Number(avgMs.toFixed(1)),
      };
    },
    /**
     * Returns true ONLY if the canvas actually needs to redraw this frame.
     * When paused with no active drag and no live video element, returns false → 0% idle GPU!
     */
    shouldRenderFrame({ isPlaying, isDirty, isDragging, hasActiveVideo, isShaderAnimating }) {
      if (isPlaying || isDirty || isDragging || hasActiveVideo || isShaderAnimating) return true;
      return false;
    },
  };
}
