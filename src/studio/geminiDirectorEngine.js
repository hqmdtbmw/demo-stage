/**
 * LvnRotate v6.0 — Ultra-Optimized, Model-Agnostic Gemini AI Motion Director
 *
 * Engineered to stretch a single Free-Tier Gemini API key to 500–1,000+ videos/day:
 *   1. Compact Micro-DSL JSON Protocol (~550–800 total tokens per video!)
 *   2. Default model: 'gemini-2.5-flash-lite' (selectable: flash-lite / flash / pro / any custom model string!)
 *   3. Local deterministic hash cache (0 tokens spent on repeated previews or visual tweaks!)
 *   4. Multi-key rotation pool (paste 1 or multiple free keys separated by newline/comma; auto-rotates on HTTP 429!)
 *   5. Strict JSON sanitizer + schema repair + instant seamless fallback to offline Zero-AI mdtbmwScriptCompiler!
 */

import { MDTBMW_RIG_CATALOG, MDTBMW_RIG_MAP } from './mdtbmwRigRenderer';
import { DOP_PRESET_MAP } from './dopCameraPresets';
import { analyzeScriptWithHighlights, compileMdtbmwScriptToProject } from './mdtbmwScriptCompiler';

const SETTINGS_LS_KEY = 'lvnrotate_v6_gemini_director_cfg';
const CACHE_LS_KEY = 'lvnrotate_v6_gemini_director_cache_v1';
const MAX_CACHE_ITEMS = 60;

export const GEMINI_MODEL_PRESETS = [
  {
    id: 'gemini-2.5-flash-lite',
    label: 'Gemini 2.5 Flash-Lite (Recommended — 1,000+ vids/day free)',
    estDailyFreeVideos: '500–1,000+',
  },
  {
    id: 'gemini-2.5-flash',
    label: 'Gemini 2.5 Flash (Balanced Creative Speed)',
    estDailyFreeVideos: '250–500',
  },
  {
    id: 'gemini-2.5-pro',
    label: 'Gemini 2.5 Pro (Maximum Creative Reasoning)',
    estDailyFreeVideos: '50–100',
  },
];

const RIG_IDS_COMPACT = MDTBMW_RIG_CATALOG.map((r) => r.id).join(',');
const DOP_IDS_COMPACT = Object.keys(DOP_PRESET_MAP).join(',');

/**
 * Deterministic fast FNV-1a string hash for zero-dependency client/Node caching.
 */
export function hashDirectorKey(input = '') {
  const str = String(input || '');
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return `gd_${(h >>> 0).toString(36)}_${str.length}`;
}

/**
 * Parses comma- or newline-separated API keys cleanly.
 */
export function parseApiKeyPool(rawKeys = '') {
  return String(rawKeys || '')
    .split(/[\n,;]+/)
    .map((k) => k.trim())
    .filter((k) => k.length >= 12);
}

export function loadGeminiDirectorConfig() {
  const fallback = {
    apiKeysRaw: '',
    model: 'gemini-2.5-flash-lite',
    customModel: '',
    useCustomModel: false,
    rotationIndex: 0,
    totalCalls: 0,
    cacheHits: 0,
  };
  try {
    const raw = globalThis.localStorage?.getItem(SETTINGS_LS_KEY);
    if (!raw) return fallback;
    return { ...fallback, ...JSON.parse(raw) };
  } catch {
    return fallback;
  }
}

export function saveGeminiDirectorConfig(patch = {}) {
  const next = { ...loadGeminiDirectorConfig(), ...patch };
  try {
    globalThis.localStorage?.setItem(SETTINGS_LS_KEY, JSON.stringify(next));
  } catch {
    // ignore storage quota
  }
  return next;
}

export function getResolvedGeminiModel(cfg = loadGeminiDirectorConfig()) {
  if (cfg.useCustomModel && String(cfg.customModel || '').trim()) {
    return String(cfg.customModel).trim();
  }
  return String(cfg.model || 'gemini-2.5-flash-lite').trim() || 'gemini-2.5-flash-lite';
}

function readDirectorCache() {
  try {
    const raw = globalThis.localStorage?.getItem(CACHE_LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeDirectorCache(cache) {
  try {
    const keys = Object.keys(cache);
    if (keys.length > MAX_CACHE_ITEMS) {
      keys.sort((a, b) => (cache[a]?.ts || 0) - (cache[b]?.ts || 0));
      for (let i = 0; i < keys.length - MAX_CACHE_ITEMS; i++) {
        delete cache[keys[i]];
      }
    }
    globalThis.localStorage?.setItem(CACHE_LS_KEY, JSON.stringify(cache));
  } catch {
    // ignore storage quota
  }
}

export function clearGeminiDirectorCache() {
  try {
    globalThis.localStorage?.removeItem(CACHE_LS_KEY);
  } catch {
    // ignore
  }
}

export function getGeminiDirectorCacheCount() {
  return Object.keys(readDirectorCache()).length;
}

/**
 * Builds the ultra-compact Micro-DSL prompt (~220 system tokens + script beats).
 * Keeps total input+output tokens under ~800 tokens for a full 10-beat video!
 */
export function buildCompactDirectorPrompt({ script = '', mode = 'kinetic-black', brandName = 'MDTBMW', videoScenes = null }) {
  const analysis = analyzeScriptWithHighlights(script, { mode });
  const beatList = analysis.beats
    .map((b, i) => `${i}|${b.duration}|${b.text}`)
    .join('\n');

  const sceneSummary = Array.isArray(videoScenes) && videoScenes.length > 0
    ? `\nVIDEO_SCENES(i|start-end|kind|luma):\n${videoScenes
        .slice(0, 14)
        .map((s) => `${s.index}|${s.startTime}-${s.endTime}|${s.contextKind}|${Math.round(s.meanLuma)}`)
        .join('\n')}`
    : '';

  const prompt = [
    `MDTBMW Motion Director. Return STRICT JSON ONLY (no markdown): {"b":[{"i":0,"r":"rigId","lg":"KEY","lb":"SHORT HEAD","sb":"sub","m":"dark","d":"dopId"}]}`,
    `Mode:${mode} Brand:${brandName}`,
    `Rigs:[${RIG_IDS_COMPACT}]`,
    mode === '3d-app-showcase' ? `DoP:[${DOP_IDS_COMPACT}]` : `Surface:dark|light|glass|hollow`,
    `Rules:1 entry per beat i. Never rewrite spoken text. No back-to-back duplicate rig r. lg<=12 chars, lb<=26 chars.`,
    `BEATS(i|sec|verbatim):`,
    beatList || `0|2.5|${String(script || 'Control the signal.').slice(0, 160)}`,
    sceneSummary,
  ]
    .filter(Boolean)
    .join('\n');

  const estimatedPromptTokens = Math.ceil(prompt.length / 4);
  const estimatedOutputTokens = Math.max(80, (analysis.beats.length || 1) * 34);

  return {
    prompt,
    analysis,
    estimatedPromptTokens,
    estimatedOutputTokens,
    estimatedTotalTokens: estimatedPromptTokens + estimatedOutputTokens,
  };
}

/**
 * Strips markdown code fences and repairs minor trailing commas so ANY Gemini model
 * (flash-lite, flash, pro, experimental) parses reliably into validated beat directives.
 */
export function parseAndRepairDirectorJson(rawText = '', fallbackBeats = []) {
  const text = String(rawText || '').trim();
  if (!text) return null;

  // Strip ```json ... ``` wrappers if present
  const unwrapped = text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  const firstBrace = unwrapped.indexOf('{');
  const lastBrace = unwrapped.lastIndexOf('}');
  const jsonSlice = firstBrace >= 0 && lastBrace > firstBrace ? unwrapped.slice(firstBrace, lastBrace + 1) : unwrapped;

  let parsed = null;
  try {
    parsed = JSON.parse(jsonSlice);
  } catch {
    // Repair common trailing comma before ] or }
    const repaired = jsonSlice.replace(/,\s*([}\]])/g, '$1');
    try {
      parsed = JSON.parse(repaired);
    } catch {
      return null;
    }
  }

  const rawList = Array.isArray(parsed?.b) ? parsed.b : Array.isArray(parsed?.beats) ? parsed.beats : null;
  if (!rawList || rawList.length === 0) return null;

  return fallbackBeats.map((base, idx) => {
    const ai = rawList.find((item) => Number(item?.i) === idx) || rawList[idx] || {};
    const rigId = ai.r && MDTBMW_RIG_MAP[ai.r] ? ai.r : (ai.rigId && MDTBMW_RIG_MAP[ai.rigId] ? ai.rigId : base.rigId);
    const dopPresetId = ai.d && DOP_PRESET_MAP[ai.d] ? ai.d : base.dopPresetId;
    const surfaceMode = ['dark', 'light', 'glass', 'hollow'].includes(ai.m) ? ai.m : base.surfaceMode;

    return {
      ...base,
      rigId,
      legend: typeof ai.lg === 'string' && ai.lg.trim() ? ai.lg.trim().slice(0, 18) : base.legend,
      label: typeof ai.lb === 'string' && ai.lb.trim() ? ai.lb.trim().slice(0, 32) : base.label,
      sublabel: typeof ai.sb === 'string' ? ai.sb.trim().slice(0, 44) : base.sublabel,
      surfaceMode,
      dopPresetId,
      directedByAi: true,
    };
  });
}

/**
 * Calls the Gemini API (via local Vite `/api/ai/director` bridge first, or direct Google REST endpoint if static)
 * with automatic multi-key rotation on 429 quota/rate limits, local caching, and instant offline fallback!
 */
export async function directMdtbmwMotionWithGemini({
  script = '',
  mode = 'kinetic-black',
  aspectRatio = 'youtube-16-9',
  wpm = 165,
  brandName = 'MDTBMW',
  appScreens = [],
  overrides = {},
  videoScenes = null,
  configOverride = null,
  fetchImpl = globalThis.fetch,
  bypassCache = false,
} = {}) {
  const cfg = { ...loadGeminiDirectorConfig(), ...(configOverride || {}) };
  const keys = parseApiKeyPool(cfg.apiKeysRaw);
  const model = getResolvedGeminiModel(cfg);
  const { prompt, analysis, estimatedTotalTokens } = buildCompactDirectorPrompt({
    script,
    mode,
    brandName,
    videoScenes,
  });

  // 1. Offline fast-path if no API key configured
  if (keys.length === 0) {
    const project = compileMdtbmwScriptToProject({
      script,
      mode,
      aspectRatio,
      wpm,
      overrides,
      appScreens,
      brandName,
    });
    return {
      source: 'offline-zero-ai',
      model: 'zero-ai-compiler',
      estimatedTokens: 0,
      cacheHit: false,
      beats: analysis.beats,
      project,
      message: 'Generated 100% offline with Zero-AI MDTBMW Compiler.',
    };
  }

  // 2. Local deterministic cache hit (0 API tokens!)
  const cacheKey = hashDirectorKey(`${model}|${mode}|${brandName}|${script.trim()}|${videoScenes ? videoScenes.length : 0}`);
  const cache = readDirectorCache();
  if (!bypassCache && cache[cacheKey]?.beats) {
    saveGeminiDirectorConfig({ cacheHits: (cfg.cacheHits || 0) + 1 });
    const cachedBeats = cache[cacheKey].beats;
    const project = compileMdtbmwScriptToProject({
      script,
      mode,
      aspectRatio,
      wpm,
      overrides,
      appScreens,
      brandName,
      directorBeats: cachedBeats,
    });
    return {
      source: 'gemini-cache',
      model,
      estimatedTokens: 0,
      cacheHit: true,
      beats: cachedBeats,
      project,
      message: `Instant 0-token cache hit (${model}).`,
    };
  }

  // 3. Multi-key rotation request (tries local Vite proxy first, falls back to direct Gemini REST)
  let lastError = 'Unknown Gemini API error';
  const startIdx = (cfg.rotationIndex || 0) % keys.length;

  for (let attempt = 0; attempt < keys.length; attempt++) {
    const keyIndex = (startIdx + attempt) % keys.length;
    const apiKey = keys[keyIndex];

    try {
      let responseText = '';
      let usedProxy = false;

      if (typeof window !== 'undefined' && window.location?.origin?.startsWith('http')) {
        try {
          const proxyRes = await fetchImpl('/api/ai/director', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ apiKey, model, prompt }),
          });
          if (proxyRes.status !== 404) {
            usedProxy = true;
            if (proxyRes.status === 429) {
              lastError = `Key #${keyIndex + 1} rate-limited (429), rotating…`;
              continue;
            }
            const data = await proxyRes.json();
            if (!proxyRes.ok) {
              throw new Error(data?.error || `HTTP ${proxyRes.status}`);
            }
            responseText = data.text || '';
          }
        } catch (proxyErr) {
          if (usedProxy) throw proxyErr;
        }
      }

      if (!usedProxy) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const directRes = await fetchImpl(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ role: 'user', parts: [{ text: prompt }] }],
            generationConfig: {
              temperature: 0.4,
              maxOutputTokens: 900,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (directRes.status === 429) {
          lastError = `Key #${keyIndex + 1} hit 429 quota, rotating…`;
          continue;
        }
        const json = await directRes.json();
        if (!directRes.ok) {
          throw new Error(json?.error?.message || `Gemini HTTP ${directRes.status}`);
        }
        responseText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      }

      const directedBeats = parseAndRepairDirectorJson(responseText, analysis.beats);
      if (!directedBeats) {
        throw new Error('Model returned unparseable director JSON.');
      }

      // Persist in cache + rotate round-robin pointer for balanced free-tier spread
      cache[cacheKey] = { ts: Date.now(), model, beats: directedBeats };
      writeDirectorCache(cache);
      saveGeminiDirectorConfig({
        rotationIndex: (keyIndex + 1) % keys.length,
        totalCalls: (cfg.totalCalls || 0) + 1,
      });

      const project = compileMdtbmwScriptToProject({
        script,
        mode,
        aspectRatio,
        wpm,
        overrides,
        appScreens,
        brandName,
        directorBeats: directedBeats,
      });

      return {
        source: 'gemini-api',
        model,
        keyIndexUsed: keyIndex,
        estimatedTokens: estimatedTotalTokens,
        cacheHit: false,
        beats: directedBeats,
        project,
        message: `Directed by ${model} (~${estimatedTotalTokens} tokens, Key #${keyIndex + 1}).`,
      };
    } catch (err) {
      lastError = err?.message || String(err);
    }
  }

  // 4. Guaranteed graceful fallback to offline Zero-AI compiler (never leaves user blocked!)
  const fallbackProject = compileMdtbmwScriptToProject({
    script,
    mode,
    aspectRatio,
    wpm,
    overrides,
    appScreens,
    brandName,
  });

  return {
    source: 'offline-fallback',
    model,
    estimatedTokens: 0,
    cacheHit: false,
    beats: analysis.beats,
    project: fallbackProject,
    warning: lastError,
    message: `Gemini fallback (${lastError}) — generated seamlessly with Offline MDTBMW Compiler.`,
  };
}

/**
 * Lightweight 1-click connection health probe (~20 tokens total).
 */
export async function testGeminiDirectorConnection(cfg = loadGeminiDirectorConfig(), fetchImpl = globalThis.fetch) {
  const keys = parseApiKeyPool(cfg.apiKeysRaw);
  const model = getResolvedGeminiModel(cfg);
  if (keys.length === 0) {
    return { ok: false, message: 'Add at least one Gemini API key first.' };
  }
  const apiKey = keys[0];
  try {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ text: 'Reply with {"ok":true}' }] }],
        generationConfig: { maxOutputTokens: 20, temperature: 0 },
      }),
    });
    const json = await res.json();
    if (!res.ok) {
      return { ok: false, message: json?.error?.message || `HTTP ${res.status}` };
    }
    return { ok: true, message: `Connected cleanly to ${model} (${keys.length} key${keys.length > 1 ? 's' : ''} ready)!` };
  } catch (err) {
    return { ok: false, message: err?.message || 'Connection failed' };
  }
}
