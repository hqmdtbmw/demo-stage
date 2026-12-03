import test from 'node:test';
import assert from 'node:assert/strict';

import { DESIGN_SYSTEMS, MINIMAL_SURFACES, buildProjectDesignSystem } from '../src/data/designSystemsRegistry.js';
import { FONT_OPTIONS } from '../src/design-system/tokens.js';
import { splitFluxSafeRuns, evaluateKineticUnitState, KINETIC_TEXT_PRESETS } from '../src/studio/kineticTextEngine.js';
import {
  MDTBMW_RIG_CATALOG,
  evaluateMdtbmwSpeedRamp,
  keyPressDip,
  drawMdtbmwRig,
} from '../src/studio/mdtbmwRigRenderer.js';
import { createDefaultMdtbmwRigOverlay } from '../src/studio/projectStore.js';
import { collectSlideAutoSfxEvents } from '../src/studio/soundEngine.js';
import {
  analyzeScriptWithHighlights,
  compileMdtbmwScriptToProject,
} from '../src/studio/mdtbmwScriptCompiler.js';
import {
  extractFrameMetricsFromRgba,
  detectSceneCutsFromMetrics,
  findBrightQuadFromGray,
  extractSpeechBurstsFromRms,
  buildVideoOverlayProjectFromAnalysis,
} from '../src/studio/videoContextAnalyzer.js';
import {
  buildCompactDirectorPrompt,
  parseAndRepairDirectorJson,
  parseApiKeyPool,
  directMdtbmwMotionWithGemini,
} from '../src/studio/geminiDirectorEngine.js';

function createMockCanvasCtx() {
  const calls = [];
  const noop = () => {};
  const proxy = new Proxy(
    {
      save: noop,
      restore: noop,
      translate: noop,
      scale: noop,
      rotate: noop,
      beginPath: noop,
      closePath: noop,
      moveTo: noop,
      lineTo: noop,
      arc: noop,
      ellipse: noop,
      arcTo: noop,
      quadraticCurveTo: noop,
      bezierCurveTo: noop,
      rect: noop,
      fill: () => calls.push('fill'),
      stroke: () => calls.push('stroke'),
      fillRect: () => calls.push('fillRect'),
      strokeRect: () => calls.push('strokeRect'),
      clip: noop,
      setLineDash: noop,
      fillText: () => calls.push('fillText'),
      strokeText: () => calls.push('strokeText'),
      measureText: (txt) => ({ width: String(txt || '').length * 10 }),
      createLinearGradient: () => ({ addColorStop: noop }),
      createRadialGradient: () => ({ addColorStop: noop }),
      globalAlpha: 1,
      fillStyle: '#000',
      strokeStyle: '#fff',
      lineWidth: 1,
      font: '16px Inter',
      textAlign: 'center',
      textBaseline: 'middle',
    },
    {
      get(target, prop) {
        if (prop in target) return target[prop];
        return noop;
      },
    }
  );
  return { ctx: proxy, calls };
}

test('v6.0 Pillar 1: MDTBMW Style Design System, 4 locked fonts, FLUX_SAFE guard & mdtbmw-speed-ramp kinetic preset', () => {
  const mdtbmw = DESIGN_SYSTEMS.find((d) => d.id === 'mdtbmw-style');
  assert.ok(mdtbmw, 'mdtbmw-style must exist in DESIGN_SYSTEMS');
  assert.equal(mdtbmw.shadowsEnabled, false, 'Zero-shadow invariant must hold');
  assert.equal(mdtbmw.palette.canvasBg, '#000000');
  assert.equal(mdtbmw.palette.accent, '#F5C518');

  const surface = MINIMAL_SURFACES.find((s) => s.id === 'mdtbmw-black');
  assert.ok(surface, 'mdtbmw-black surface must exist');

  const built = buildProjectDesignSystem('mdtbmw-style');
  assert.equal(built.systemId, 'mdtbmw-style');
  assert.equal(built.typography.headingFont, 'Flux Variable');

  for (const fontName of ['Flux Variable', 'Inter Display', 'DM Mono', 'Just Me Again Down Here']) {
    assert.ok(
      FONT_OPTIONS.some((f) => f.id === fontName),
      `Expected ${fontName} to be registered in FONT_OPTIONS`
    );
  }

  // FLUX_SAFE splits non-Flux punctuation ('/', '%', '!', '—') into Inter Display fallback runs while preserving exact characters
  const runs = splitFluxSafeRuns("FOLLOW @MDTBMW / 100% — LET'S GO!");
  assert.equal(runs.map((r) => r.text).join(''), "FOLLOW @MDTBMW / 100% — LET'S GO!");
  assert.ok(runs.some((r) => !r.safe && r.text.includes('/')), '/ must route to fallback font run');
  assert.ok(runs.some((r) => !r.safe && r.text.includes('!')), '! must route to fallback font run');
  assert.ok(runs.some((r) => r.safe && r.text.includes('MDTBMW')), 'Alphanumeric runs must stay on Flux');

  // mdtbmw-speed-ramp kinetic preset exists and evaluates finite transforms
  assert.ok(KINETIC_TEXT_PRESETS.some((p) => p.id === 'mdtbmw-speed-ramp'));
  const evald = evaluateKineticUnitState({
    preset: 'mdtbmw-speed-ramp',
    outMode: 'speed-ramp-drop',
    localT: 0.45,
    duration: 2.5,
    index: 1,
    total: 4,
  });
  assert.ok(Number.isFinite(evald.dx) && Number.isFinite(evald.dy) && Number.isFinite(evald.alpha));
});

test('v6.0 Pillar 1B: All 18 live MDTBMW rigs render cleanly with zero-shadow defaults and auto-scheduled tactile SFX', () => {
  assert.equal(MDTBMW_RIG_CATALOG.length, 18, 'Must ship all 18 MDTBMW rigs');

  for (const rig of MDTBMW_RIG_CATALOG) {
    const ov = createDefaultMdtbmwRigOverlay(rig.id, 0.2, 3.0, rig.defaults);
    assert.equal(ov.type, 'mdtbmw-rig');
    assert.equal(ov.shadow, false, `Rig ${rig.id} must obey zero-shadow invariant`);

    const { ctx, calls } = createMockCanvasCtx();
    const bounds = drawMdtbmwRig(ctx, ov, 0.85, 3.0, 1920, 1080);
    assert.ok(bounds && Number.isFinite(bounds.w) && bounds.w > 0, `Rig ${rig.id} must return valid bounding box`);
    assert.ok(calls.length > 0, `Rig ${rig.id} must emit Canvas2D draw primitives`);
  }

  // Speed-ramp curve enters smoothly and drops out cleanly
  const mid = evaluateMdtbmwSpeedRamp(1.2, 2.5, true);
  const exit = evaluateMdtbmwSpeedRamp(2.49, 2.5, true);
  assert.ok(mid.alpha > 0.95);
  assert.ok(exit.dy > mid.dy + 40 && exit.alpha < 0.8, 'Speed-ramp exit must accelerate downward and fade');
  assert.ok(keyPressDip(0.39, 0.36, 18) > 0, 'Mechanical keycap press dip must deflect cleanly after hitT');

  // Auto-SFX picks up mdtbmw-rig hits
  const slide = {
    duration: 4,
    overlays: [
      createDefaultMdtbmwRigOverlay('iso-keycap', 0.1, 2.5),
      createDefaultMdtbmwRigOverlay('cover-finale', 2.0, 2.0),
    ],
  };
  const sfx = collectSlideAutoSfxEvents(slide, 0, false);
  assert.ok(sfx.some((e) => e.kind === 'mdtbmw-keycap'), 'Keycap rig must schedule mdtbmw-keycap SFX');
  assert.ok(sfx.some((e) => e.kind === 'mdtbmw-finale'), 'Cover finale rig must schedule mdtbmw-finale SFX');
});

test('v6.0 Pillars 2 & 3: Zero-AI Script Compiler preserves verbatim wording, highlights entities, and generates Kinetic + 3D App Showcase projects', () => {
  const rawScript = `or maybe i'm done already.
If you want the full breakdown of the tech stack, and where to download it to try it yourself and drop a feedback if you want.
Check my website mdtbmw.com. I'll post it all there.
Also, you can check my Facebook, Instagram, Twitter, X, anywhere on the internet (@mdtbmw), you will see my posts about this challenge.
And you can find your way to my website from there, download the app indtsll, let's go, and I'll be very happy if you can give me your feedback.
Thank you very much.`;

  const analysis = analyzeScriptWithHighlights(rawScript, { wpm: 165, mode: 'kinetic-black' });
  assert.ok(analysis.totalBeats >= 5, `Expected multiple kinetic beats, got ${analysis.totalBeats}`);

  // 100% verbatim retention check (including intentional phrasing "indtsll" and "@mdtbmw")
  const rejoined = analysis.beats.map((b) => b.text).join(' ');
  assert.ok(rejoined.includes('indtsll'), 'Must preserve user phrasing verbatim without rewriting');
  assert.ok(rejoined.includes('@mdtbmw'), 'Must preserve @mdtbmw handle verbatim');
  assert.ok(rejoined.includes('mdtbmw.com'), 'Must preserve mdtbmw.com verbatim');

  // Entity highlights detected offline
  assert.ok((analysis.entityCounts.url || 0) >= 1, 'Must highlight URL entity');
  assert.ok((analysis.entityCounts.handle || 0) >= 1, 'Must highlight @handle entity');
  assert.ok((analysis.entityCounts.tech || 0) >= 1, 'Must highlight tech stack entity');
  assert.ok((analysis.entityCounts.social || 0) >= 1, 'Must highlight social networks');

  // Kinetic Black compilation
  const kineticProj = compileMdtbmwScriptToProject({ script: rawScript, mode: 'kinetic-black', aspectRatio: 'youtube-16-9' });
  assert.equal(kineticProj.designSystem.systemId, 'mdtbmw-style');
  assert.equal(kineticProj.aspectRatio, 'youtube-16-9');
  assert.equal(kineticProj.slides.length, analysis.totalBeats);
  assert.ok(kineticProj.slides.every((s) => s.hideDevices === true && s.background.color === '#000000'));
  assert.ok(kineticProj.slides.every((s) => s.overlays.some((o) => o.type === 'mdtbmw-rig')));

  // 3D App Showcase ("Meet This App — MDTBMW 3D") compilation
  const showcaseProj = compileMdtbmwScriptToProject({
    script: 'Meet FirstBank Reimagined. Swipe the home screen balance card. Explore the navigation drawer. Download today at mdtbmw.com.',
    mode: '3d-app-showcase',
    aspectRatio: 'youtube-short',
    brandName: 'FirstBank',
    appScreens: [{ name: 'home.png', url: 'data:image/png;base64,AAA', type: 'image' }],
  });
  assert.ok(showcaseProj.slides.length >= 3);
  assert.ok(showcaseProj.slides.every((s) => s.hideDevices === false && s.devices.length >= 1));
  assert.ok(showcaseProj.slides.every((s) => s.cameraAnimations.length >= 1), 'Every 3D showcase beat must get a DoP camera move');
  assert.equal(showcaseProj.slides[0].devices[0].customScreenUrl, 'data:image/png;base64,AAA');
});

test('v6.0 Pillar 4: Zero-AI Local CV Analyzer detects scene cuts, bright tilted paper quad, safe non-blocking zones, and builds transparent overlay project', () => {
  const w = 160;
  const h = 90;

  // Helper to synthesize RGBA frames
  const makeRgba = (fn) => {
    const buf = new Uint8ClampedArray(w * h * 4);
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const [r, g, b] = fn(x, y);
        const o = (y * w + x) * 4;
        buf[o] = r;
        buf[o + 1] = g;
        buf[o + 2] = b;
        buf[o + 3] = 255;
      }
    }
    return buf;
  };

  // Scene 1 (0s-2s): Dark chapter slate
  const darkSlate = makeRgba(() => [16, 16, 20]);
  // Scene 2 (2s-4.5s): Bright tilted white sketching paper in center of dark wood desk
  const paperDesk = makeRgba((x, y) => {
    const insidePaper = x >= 44 && x <= 118 && y >= 18 && y <= 74;
    return insidePaper ? [232, 230, 224] : [52, 42, 36];
  });
  // Scene 3 (4.5s-7s): Bright white web page with heavy center text lines
  const brightWeb = makeRgba((x, y) => {
    const inCenterText = x >= 55 && x <= 105 && y >= 25 && y <= 65 && y % 3 === 0;
    return inCenterText ? [30, 30, 35] : [245, 245, 248];
  });

  // Verify standalone bright-paper quad detector directly
  const grayPaper = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) grayPaper[i] = paperDesk[i * 4];
  const quad = findBrightQuadFromGray(grayPaper, w, h, 178);
  assert.ok(Array.isArray(quad) && quad.length === 4, 'Must detect 4-corner bright paper quad');
  assert.ok(quad[0][0] > 0.2 && quad[1][0] < 0.8, 'Detected quad must sit cleanly inside desk margins');

  // Feed ordered frame stream across all 3 scenes
  const samples = [
    extractFrameMetricsFromRgba(darkSlate, w, h, 0.0),
    extractFrameMetricsFromRgba(darkSlate, w, h, 0.5),
    extractFrameMetricsFromRgba(darkSlate, w, h, 1.0),
    extractFrameMetricsFromRgba(darkSlate, w, h, 1.5),
    extractFrameMetricsFromRgba(paperDesk, w, h, 2.0),
    extractFrameMetricsFromRgba(paperDesk, w, h, 2.5),
    extractFrameMetricsFromRgba(paperDesk, w, h, 3.0),
    extractFrameMetricsFromRgba(paperDesk, w, h, 3.5),
    extractFrameMetricsFromRgba(paperDesk, w, h, 4.0),
    extractFrameMetricsFromRgba(brightWeb, w, h, 4.5),
    extractFrameMetricsFromRgba(brightWeb, w, h, 5.0),
    extractFrameMetricsFromRgba(brightWeb, w, h, 5.5),
    extractFrameMetricsFromRgba(brightWeb, w, h, 6.0),
  ];

  const scenes = detectSceneCutsFromMetrics(samples, { totalDuration: 6.5 });
  assert.equal(scenes.length, 3, `Expected 3 distinct scenes, got ${scenes.length}`);
  assert.equal(scenes[0].contextKind, 'chapter-dark');
  assert.equal(scenes[1].contextKind, 'paper-sketch');
  assert.equal(scenes[1].recommendedRig, 'paper-trace');
  assert.ok(scenes[1].brightQuad, 'Paper sketch scene must attach quad coordinates');
  assert.equal(scenes[2].contextKind, 'light-ui');
  assert.equal(scenes[2].surfaceMode, 'light');

  // Speech burst detector
  const bursts = extractSpeechBurstsFromRms([0.002, 0.003, 0.09, 0.11, 0.10, 0.08, 0.09, 0.002, 0.001, 0.12, 0.13, 0.11, 0.10], 0.1);
  assert.equal(bursts.length, 2, 'Must detect 2 speech bursts from RMS envelope');

  // Build transparent overlay project with bg.type === 'video' + exportTransparent: true
  const overlayProj = buildVideoOverlayProjectFromAnalysis(
    { duration: 6.5, aspectRatio: 'video-16-9', scenes },
    { videoUrl: 'blob:demo-video', exportTransparent: true, script: 'First Bank. Sketching the home screen. Polished website.' }
  );
  assert.equal(overlayProj.slides[0].background.type, 'video');
  assert.equal(overlayProj.slides[0].background.exportTransparent, true);
  assert.equal(overlayProj.slides[0].hideDevices, true);
  assert.ok(overlayProj.slides[0].overlays.some((o) => o.type === 'mdtbmw-rig' && o.rigId === 'paper-trace' && Array.isArray(o.quad)));
});

test('v6.0 Pillar 5: Gemini AI Director stays under compact token budget, repairs JSON, rotates keys on 429, and falls back offline cleanly', async () => {
  const sampleScript = 'Check my website mdtbmw.com. Download the app and drop feedback. Thank you very much.';
  const { prompt, analysis, estimatedTotalTokens } = buildCompactDirectorPrompt({
    script: sampleScript,
    mode: 'kinetic-black',
  });
  assert.ok(prompt.includes('MDTBMW Motion Director'));
  assert.ok(estimatedTotalTokens < 700, `Micro-DSL prompt+output budget should stay ultra-lean (<700 tok), got ${estimatedTotalTokens}`);

  // Parse and repair markdown-fenced JSON with trailing comma
  const dirtyModelReply = '```json\n{"b":[{"i":0,"r":"browser-click","lg":"MDTBMW.COM","lb":"VISIT SITE","sb":"post it all","m":"dark",},{"i":1,"r":"download-tray","lg":"DL","lb":"DOWNLOAD","sb":"feedback","m":"dark"}]}\n```';
  const repaired = parseAndRepairDirectorJson(dirtyModelReply, analysis.beats);
  assert.ok(repaired && repaired.length === analysis.beats.length);
  assert.equal(repaired[0].rigId, 'browser-click');
  assert.equal(repaired[0].legend, 'MDTBMW.COM');

  // Key pool parsing
  assert.deepEqual(parseApiKeyPool('AIzaSyKeyOne12345,\nAIzaSyKeyTwo67890; short'), ['AIzaSyKeyOne12345', 'AIzaSyKeyTwo67890']);

  // Multi-key rotation on 429 using mocked fetchImpl
  let callCount = 0;
  const mockFetch = async () => {
    callCount++;
    if (callCount === 1) {
      return { status: 429, ok: false, json: async () => ({ error: { message: 'Quota exceeded' } }) };
    }
    return {
      status: 200,
      ok: true,
      json: async () => ({
        candidates: [{ content: { parts: [{ text: dirtyModelReply }] } }],
      }),
    };
  };

  const directed = await directMdtbmwMotionWithGemini({
    script: sampleScript,
    mode: 'kinetic-black',
    bypassCache: true,
    configOverride: { apiKeysRaw: 'AIzaSyFirstKey11111\nAIzaSySecondKey22222', model: 'gemini-2.5-flash-lite', rotationIndex: 0 },
    fetchImpl: mockFetch,
  });
  assert.equal(callCount, 2, 'Must automatically rotate from Key #1 (429) to Key #2');
  assert.equal(directed.source, 'gemini-api');
  assert.equal(directed.keyIndexUsed, 1);

  // Offline fallback when zero keys configured
  const offline = await directMdtbmwMotionWithGemini({
    script: sampleScript,
    configOverride: { apiKeysRaw: '' },
  });
  assert.equal(offline.source, 'offline-zero-ai');
  assert.equal(offline.estimatedTokens, 0);
  assert.ok(offline.project.slides.length >= 1);
});
