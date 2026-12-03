/**
 * LvnRotate v6.0 — 100% Offline Zero-AI MDTBMW Script-to-Motion Compiler
 *
 * Scans any pasted voiceover script with deterministic keyword/entity highlighting,
 * preserves EVERY word verbatim, maps every spoken beat to the 18 live MDTBMW rigs
 * (or synthesizes custom keycap/callout rigs for novel concepts), and compiles into:
 *   1. 'kinetic-black'       — Pure #000000 StyleBook Black kinetic speed-ramp video
 *   2. '3d-app-showcase'     — "Meet This App" Three.js 3D phone presentation in MDTBMW Style
 *   3. 'transparent-overlay' — Hollow yellow & smoked-glass RGBA transparent overlay pack
 */

import {
  normalizeProject,
  normalizeSlide,
  createDefaultDeviceInstance,
  createDefaultTextOverlay,
  createDefaultMdtbmwRigOverlay,
  applyDopPresetToSlide,
  makeId,
} from './projectStore';
import { buildProjectDesignSystem } from '../data/designSystemsRegistry';
import { MDTBMW_RIG_MAP } from './mdtbmwRigRenderer';

export const HIGHLIGHT_CATEGORIES = {
  url: { label: 'Website / URL', color: '#F5C518', bg: 'rgba(245, 197, 24, 0.22)', border: '#F5C518' },
  handle: { label: '@Handle', color: '#FDE047', bg: 'rgba(253, 224, 71, 0.22)', border: '#FDE047' },
  social: { label: 'Socials', color: '#FB923C', bg: 'rgba(251, 146, 60, 0.22)', border: '#FB923C' },
  tech: { label: 'Tech / System', color: '#38BDF8', bg: 'rgba(56, 189, 248, 0.20)', border: '#38BDF8' },
  action: { label: 'Action / CTA', color: '#4ADE80', bg: 'rgba(74, 222, 128, 0.20)', border: '#4ADE80' },
  feedback: { label: 'Feedback', color: '#FBBF24', bg: 'rgba(251, 191, 36, 0.20)', border: '#FBBF24' },
  phase: { label: 'Design Phase', color: '#C084FC', bg: 'rgba(192, 132, 252, 0.22)', border: '#C084FC' },
  appScreen: { label: 'App / 3D Screen', color: '#2DD4BF', bg: 'rgba(45, 212, 191, 0.22)', border: '#2DD4BF' },
  journey: { label: 'Journey / Challenge', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.20)', border: '#F59E0B' },
  emotion: { label: 'Emotion / Finale', color: '#F472B6', bg: 'rgba(244, 114, 182, 0.22)', border: '#F472B6' },
  number: { label: 'Metric / Count', color: '#FACC15', bg: 'rgba(250, 204, 21, 0.22)', border: '#FACC15' },
};

const ENTITY_PATTERNS = [
  {
    type: 'url',
    regex: /\b(?:https?:\/\/)?(?:www\.)?[a-z0-9-]+\.(?:com|io|app|dev|co|ng|ai|org|net|studio)\b/gi,
    rigWeights: { 'browser-click': 9, 'winding-trail': 4 },
  },
  {
    type: 'handle',
    regex: /@[a-z0-9_.-]{2,}/gi,
    rigWeights: { 'wireframe-globe': 9, 'fanned-cards': 4, 'winding-trail': 3 },
  },
  {
    type: 'social',
    regex: /\b(?:facebook|instagram|twitter|tiktok|youtube|linkedin|threads|socials?|profile|anywhere on the internet|\bX\b)/gi,
    rigWeights: { 'social-keycaps': 8, 'wireframe-globe': 4, 'fanned-cards': 3 },
  },
  {
    type: 'tech',
    regex: /\b(?:tech stack|react native|react|next\.?js|typescript|javascript|python|flutter|swift|kotlin|design system|architecture|framework|backend|frontend|breakdown|code|api|engine|database|system)\b/gi,
    rigWeights: { 'exploded-stack': 9, 'figma-frame': 4 },
  },
  {
    type: 'phase',
    regex: /\b(?:sketch(?:ing|ed)?|figma|prototype|wireframe|low-?fidelity|wikipedia|google|research|navigation drawer|drawer|onboarding|notification(?:s| centre| center)?|home screen|balance card|stripes|polished|finished prototype)\b/gi,
    rigWeights: { 'chapter-card': 5, 'paper-trace': 5, 'figma-frame': 6, 'flow-tracker': 6, 'target-callout': 5, 'prototype-rails': 6 },
  },
  {
    type: 'appScreen',
    regex: /\b(?:app|mobile|phone|screen|dashboard|wallet|bank(?:ing)?|checkout|login|signup|sign up|meet\s+[a-z0-9]+|introducing|launch(?:ing)?|interface|ui|ux|feature|3d)\b/gi,
    rigWeights: { 'prototype-rails': 7, 'target-callout': 4, 'install-trio': 3 },
  },
  {
    type: 'action',
    regex: /\b(?:download|install|install|try it|yourself|let'?s go|grabbed|moved to|click|tap|swipe|sign up|get started|build(?:ing)?|ship(?:ping)?|launch|open|check my website|check my)\b/gi,
    rigWeights: { 'download-tray': 6, 'install-trio': 6, 'browser-click': 4, 'iso-keycap': 4 },
  },
  {
    type: 'feedback',
    regex: /\b(?:feedback|comment(?:s)?|drop|review|reply|thoughts|tell me|let me know|dm|message)\b/gi,
    rigWeights: { 'speech-drop': 9, 'waving-star': 4 },
  },
  {
    type: 'journey',
    regex: /\b(?:challenge|posts?|find your way|from there|path|roadmap|step(?:s)?|journey|90 days|next|first|then|finally|after that)\b/gi,
    rigWeights: { 'fanned-cards': 5, 'winding-trail': 6, 'flow-tracker': 5 },
  },
  {
    type: 'emotion',
    regex: /\b(?:thank you(?: very much)?|thanks|very happy|happy|done already|done|proud|love|excited|awesome|amazing|boom|ready)\b/gi,
    rigWeights: { 'cover-finale': 6, 'waving-star': 6, 'iso-keycap': 5 },
  },
  {
    type: 'number',
    regex: /\b(?:\d+(?:\.\d+)?(?:%|x|k|m|\+|ms|fps|px|days)?|number one|one by one|first|second|third)\b/gi,
    rigWeights: { 'iso-keycap': 3, 'target-callout': 3, 'flow-tracker': 2 },
  },
];

const STOP_WORDS = new Set([
  'the', 'and', 'for', 'that', 'this', 'with', 'you', 'your', 'are', 'was', 'were',
  'from', 'have', 'has', 'had', 'not', 'but', 'all', 'can', 'will', 'just', 'about',
  'into', 'over', 'also', 'very', 'much', 'there', 'here', 'where', 'when', 'what',
  'then', 'they', 'them', 'their', 'our', 'out', 'its', 'more', 'some', 'want',
  'really', 'actually', 'maybe', 'already', 'going', 'been', 'could', 'would', 'should',
]);

const DOP_3D_CYCLE = [
  'dop-crash-zoom',
  'dop-bullet-time',
  'dop-macro-glint',
  'dop-whip-pan',
  'dop-robot-arm',
  'dop-crane-reveal',
  'dop-push-glass',
  'dop-dolly-zoom',
];

const BUILTIN_SCREEN_CYCLE = ['fintech', 'saas-dash', 'mobile-social', 'ai-chat', 'analytics'];

/**
 * Extracts non-overlapping entity highlight spans across any text string (100% verbatim offsets).
 */
export function scanTextHighlights(text = '') {
  const src = String(text || '');
  const rawMatches = [];

  for (const rule of ENTITY_PATTERNS) {
    rule.regex.lastIndex = 0;
    let m;
    while ((m = rule.regex.exec(src)) !== null) {
      if (!m[0]) break;
      rawMatches.push({
        start: m.index,
        end: m.index + m[0].length,
        text: m[0],
        type: rule.type,
        rigWeights: rule.rigWeights,
        priority: rule.type === 'url' || rule.type === 'handle' ? 10 : rule.type === 'tech' || rule.type === 'phase' ? 8 : 5,
      });
    }
  }

  // Sort by start offset, then higher priority, then longer span
  rawMatches.sort((a, b) => a.start - b.start || b.priority - a.priority || (b.end - b.start) - (a.end - a.start));

  const accepted = [];
  let cursor = 0;
  for (const match of rawMatches) {
    if (match.start < cursor) continue;
    accepted.push(match);
    cursor = match.end;
  }

  // Build ordered render tokens (plain + highlighted) preserving exact characters
  const tokens = [];
  let pos = 0;
  for (const h of accepted) {
    if (h.start > pos) {
      tokens.push({ kind: 'plain', text: src.slice(pos, h.start), start: pos, end: h.start });
    }
    tokens.push({
      kind: 'entity',
      type: h.type,
      text: h.text,
      start: h.start,
      end: h.end,
      meta: HIGHLIGHT_CATEGORIES[h.type],
    });
    pos = h.end;
  }
  if (pos < src.length) {
    tokens.push({ kind: 'plain', text: src.slice(pos), start: pos, end: src.length });
  }

  return { matches: accepted, tokens };
}

/**
 * Splits a raw voiceover script into punchy kinetic beats while keeping EVERY spoken word verbatim.
 * Supports optional `[Scene Cue]` markers on their own lines or inline.
 */
export function segmentScriptIntoBeats(rawScript = '', wpm = 165) {
  const cleaned = String(rawScript || '').replace(/\r\n/g, '\n').trim();
  if (!cleaned) return [];

  const lines = cleaned.split('\n');
  let pendingCue = '';
  const rawClauses = [];

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    // Bracket-only line acts as visual scene hint for the following spoken beat
    const cueOnly = line.match(/^\[([^\]]+)\]$/);
    if (cueOnly) {
      pendingCue = cueOnly[1].trim();
      continue;
    }

    // Split by sentence punctuation while preserving punctuation verbatim
    const sentences = line.split(/(?<=[.!?])\s+/).filter(Boolean);
    for (const sentence of sentences) {
      const words = sentence.split(/\s+/).filter(Boolean);
      if (words.length <= 15) {
        rawClauses.push({ text: sentence, sceneCue: pendingCue });
        pendingCue = '';
        continue;
      }

      // Long sentence: split along natural comma/conjunction boundaries into 6-13 word kinetic beats
      const subParts = sentence.split(/(?<=,|;|—|–)\s+/).filter(Boolean);
      let acc = '';
      for (const part of subParts) {
        const candidate = acc ? `${acc} ${part}` : part;
        const wc = candidate.split(/\s+/).length;
        if (wc > 13 && acc) {
          rawClauses.push({ text: acc.trim(), sceneCue: pendingCue });
          pendingCue = '';
          acc = part;
        } else {
          acc = candidate;
        }
      }
      if (acc.trim()) {
        // If still > 16 words without commas, split cleanly at word midpoint
        const accWords = acc.trim().split(/\s+/);
        if (accWords.length > 16) {
          const mid = Math.ceil(accWords.length / 2);
          rawClauses.push({ text: accWords.slice(0, mid).join(' '), sceneCue: pendingCue });
          pendingCue = '';
          rawClauses.push({ text: accWords.slice(mid).join(' '), sceneCue: '' });
        } else {
          rawClauses.push({ text: acc.trim(), sceneCue: pendingCue });
          pendingCue = '';
        }
      }
    }
  }

  const safeWpm = Math.max(105, Math.min(240, Number(wpm) || 165));
  const wps = safeWpm / 60;
  let cursor = 0;

  return rawClauses.map((clause, index) => {
    const wc = Math.max(1, clause.text.split(/\s+/).filter(Boolean).length);
    const baseDur = wc / wps + 0.42;
    const duration = Number(Math.max(1.5, Math.min(4.2, baseDur)).toFixed(2));
    const startTime = Number(cursor.toFixed(2));
    cursor += duration;
    return {
      index,
      text: clause.text,
      sceneCue: clause.sceneCue,
      wordCount: wc,
      startTime,
      duration,
      endTime: Number(cursor.toFixed(2)),
    };
  });
}

function extractStrongKeyword(text = '') {
  const words = String(text || '')
    .replace(/[^A-Za-z0-9@._\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  // Prefer URL/handle/all-caps/longest content word
  const handleOrUrl = words.find((w) => w.startsWith('@') || /\.[a-z]{2,}$/i.test(w));
  if (handleOrUrl) return handleOrUrl.toUpperCase().slice(0, 14);

  const content = words.filter((w) => w.length >= 3 && !STOP_WORDS.has(w.toLowerCase()));
  if (content.length > 0) {
    content.sort((a, b) => b.length - a.length);
    return content[0].toUpperCase().slice(0, 10);
  }
  return (words[0] || 'CTRL').toUpperCase().slice(0, 10);
}

function pickHeadlineAndSub(text = '', matches = []) {
  const clean = String(text || '').trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length <= 5) {
    return { headline: clean, sub: '' };
  }

  // Highlighted URL or handle becomes crisp hero label when short
  const urlMatch = matches.find((m) => m.type === 'url' || m.type === 'handle');
  if (urlMatch) {
    return {
      headline: urlMatch.text.toUpperCase(),
      sub: clean,
    };
  }

  // Split cleanly into punchy hero phrase + supporting line while preserving full verbatim beat
  const splitAt = Math.min(Math.max(3, Math.ceil(words.length * 0.48)), 6);
  return {
    headline: words.slice(0, splitAt).join(' '),
    sub: words.slice(splitAt).join(' '),
  };
}

/**
 * Selects the best MDTBMW rig + customized legend/label/sublabel for a single beat,
 * applying deep domain heuristics + anti-repetition diversity guard + procedural fallback.
 */
function selectRigForBeat(beat, totalBeats, prevRigId, usedCounts, mode = 'kinetic-black') {
  const combinedText = `${beat.sceneCue ? `${beat.sceneCue} ` : ''}${beat.text}`;
  const lower = combinedText.toLowerCase();
  const { matches, tokens } = scanTextHighlights(beat.text);
  const cueScan = beat.sceneCue ? scanTextHighlights(beat.sceneCue) : { matches: [] };
  const allMatches = [...matches, ...cueScan.matches];

  const scores = {};
  const addScore = (rigId, pts) => {
    scores[rigId] = (scores[rigId] || 0) + pts;
  };

  for (const m of allMatches) {
    for (const [rigId, w] of Object.entries(m.rigWeights || {})) {
      addScore(rigId, w);
    }
  }

  // Fine-grained contextual phrase boosts (mirrors both the DemoPage Outro and Fintech App Demo grammar)
  if (/\b(?:thank you|thanks)\b/.test(lower) && beat.index >= totalBeats - 2) addScore('cover-finale', 18);
  if (/\b(?:very happy|happy|smile|love)\b/.test(lower)) addScore('waving-star', 16);
  if (/\b(?:facebook|instagram|twitter)\b/.test(lower)) addScore('social-keycaps', 18);
  if (/\b(?:anywhere on the internet)\b/.test(lower) || /@[a-z0-9_.-]+/i.test(lower)) addScore('wireframe-globe', 14);
  if (/\b(?:download)\b/.test(lower) && /\b(?:install|install|let'?s go)\b/.test(lower)) addScore('install-trio', 20);
  else if (/\b(?:download)\b/.test(lower)) addScore('download-tray', 15);
  if (/\b(?:feedback|comment|drop a feedback|drop your feedback)\b/.test(lower)) addScore('speech-drop', 16);
  if (/\b(?:tech stack|breakdown|react native)\b/.test(lower)) addScore('exploded-stack', 16);
  if (/\b(?:find your way|from there|path|roadmap)\b/.test(lower)) addScore('winding-trail', 15);
  if (/\b(?:posts?|challenge)\b/.test(lower)) addScore('fanned-cards', 14);
  if (/\b(?:website|post it all there)\b/.test(lower) || /\b[a-z0-9-]+\.(?:com|io|app|dev|studio)\b/i.test(lower)) addScore('browser-click', 15);
  if (/\b(?:done already|take control|ctrl|ready)\b/.test(lower)) addScore('iso-keycap', 14);
  if (/\b(?:sketching|moved to sketching|moved to figma|phase)\b/.test(lower)) addScore('chapter-card', 14);
  if (/\b(?:paper|pen|drawing|home screen|balance card|stripes)\b/.test(lower)) addScore('paper-trace', 13);
  if (/\b(?:drawer|onboarding|notification)\b/.test(lower)) addScore('flow-tracker', 16);
  if (/\b(?:figma|low-?fidelity|framework|wireframe)\b/.test(lower)) addScore('figma-frame', 16);
  if (/\b(?:finished prototype|full app|meet\s+|screen|3d|showcase)\b/.test(lower)) addScore('prototype-rails', 15);

  // Structural position nudges
  if (beat.index === 0 && Object.keys(scores).length === 0) addScore('iso-keycap', 8);
  if (beat.index === totalBeats - 1 && totalBeats > 2) addScore('cover-finale', 7);

  // Diversity penalty: prevent consecutive identical rigs and overuse across long scripts
  if (prevRigId && scores[prevRigId]) {
    scores[prevRigId] -= 10;
  }
  for (const [rigId, count] of Object.entries(usedCounts)) {
    if (scores[rigId] && count > 0) {
      scores[rigId] -= count * 2.5;
    }
  }

  let bestRigId = null;
  let bestScore = -Infinity;
  for (const [rigId, sc] of Object.entries(scores)) {
    if (sc > bestScore && MDTBMW_RIG_MAP[rigId]) {
      bestScore = sc;
      bestRigId = rigId;
    }
  }

  let isProceduralFallback = false;
  if (!bestRigId || bestScore < 4) {
    // Procedural synthesis: alternate crisp keycap / target-callout / chapter-card parameterized with the beat's strongest keyword
    const fallbackCycle = mode === 'transparent-overlay'
      ? ['target-callout', 'figma-frame', 'chapter-card', 'paper-trace']
      : ['iso-keycap', 'target-callout', 'fanned-cards', 'chapter-card'];
    bestRigId = fallbackCycle.find((id) => id !== prevRigId) || fallbackCycle[beat.index % fallbackCycle.length];
    isProceduralFallback = true;
  }

  const rigMeta = MDTBMW_RIG_MAP[bestRigId] || MDTBMW_RIG_MAP['iso-keycap'];
  const urlMatch = allMatches.find((m) => m.type === 'url');
  const handleMatch = allMatches.find((m) => m.type === 'handle');
  const topKeyword = extractStrongKeyword(beat.text);
  const { headline, sub } = pickHeadlineAndSub(beat.text, allMatches);

  // Parameterize legend / label / sublabel directly from the user's actual script
  let legend = rigMeta.defaults.legend || topKeyword;
  let label = rigMeta.defaults.label || headline.toUpperCase();
  let sublabel = rigMeta.defaults.sublabel || sub;

  if (bestRigId === 'iso-keycap') {
    legend = /\bdone\b/i.test(beat.text) ? 'DONE' : topKeyword.slice(0, 7);
    label = headline.toUpperCase().slice(0, 26);
    sublabel = sub.slice(0, 36);
  } else if (bestRigId === 'browser-click') {
    legend = (urlMatch?.text || 'demopage.app').toUpperCase();
    label = legend;
    sublabel = beat.text.slice(0, 42);
  } else if (bestRigId === 'wireframe-globe') {
    legend = (handleMatch?.text || '@demopage').toUpperCase();
    label = legend;
    sublabel = beat.text.slice(0, 42);
  } else if (bestRigId === 'winding-trail') {
    legend = (handleMatch?.text || '@demopage').toUpperCase();
    label = (urlMatch?.text || 'demopage.app').toUpperCase();
    sublabel = beat.text.slice(0, 42);
  } else if (bestRigId === 'chapter-card') {
    legend = `BEAT ${String(beat.index + 1).padStart(2, '0')} · ${(beat.sceneCue || topKeyword).toUpperCase().slice(0, 18)}`;
    label = topKeyword;
    sublabel = '';
  } else if (bestRigId === 'target-callout') {
    legend = `${String(beat.index + 1).padStart(2, '0')} · FOCUS`;
    label = topKeyword;
    sublabel = headline.slice(0, 32);
  } else if (bestRigId === 'figma-frame') {
    legend = (beat.sceneCue || topKeyword || 'PROTOTYPE').toUpperCase().slice(0, 22);
    label = '';
    sublabel = '';
  } else if (bestRigId === 'cover-finale') {
    legend = (urlMatch?.text || handleMatch?.text || 'demopage.app').toUpperCase();
    label = headline.toUpperCase().slice(0, 22) || 'THANK YOU';
    sublabel = (sub || 'VERY MUCH.').toUpperCase().slice(0, 24);
  } else if (bestRigId === 'flow-tracker') {
    // Extract up to 3 nouns/clauses for the 3-step checklist rail
    const parts = beat.text.split(/,|then|and/i).map((s) => s.trim()).filter((s) => s.length > 2).slice(0, 3);
    if (parts.length >= 2) {
      legend = parts.map((p) => p.split(/\s+/).slice(0, 3).join(' ').toUpperCase()).join('|');
    }
  } else {
    label = headline.toUpperCase().slice(0, 28);
    sublabel = sub.slice(0, 38);
  }

  return {
    rigId: bestRigId,
    rigName: rigMeta.name,
    rigCategory: rigMeta.category,
    score: Number.isFinite(bestScore) ? Number(bestScore.toFixed(1)) : 0,
    isProceduralFallback,
    legend,
    label,
    sublabel,
    surfaceMode: mode === 'transparent-overlay' ? (rigMeta.defaults.hollowOnly ? 'hollow' : 'glass') : 'dark',
    hollowOnly: mode === 'transparent-overlay',
    matches,
    tokens,
    topKeyword,
  };
}

/**
 * Full offline highlighted script analysis.
 * Powers the interactive Highlighted Script Editor UI AND the direct video compiler.
 */
export function analyzeScriptWithHighlights(rawScript = '', options = {}) {
  const { wpm = 165, mode = 'kinetic-black', overrides = {} } = options;
  const segmented = segmentScriptIntoBeats(rawScript, wpm);
  const usedCounts = {};
  let prevRigId = null;

  const beats = segmented.map((beat, idx) => {
    const auto = selectRigForBeat(beat, segmented.length, prevRigId, usedCounts, mode);
    const ov = overrides[idx] || {};
    const finalRigId = ov.rigId && MDTBMW_RIG_MAP[ov.rigId] ? ov.rigId : auto.rigId;
    const finalMeta = MDTBMW_RIG_MAP[finalRigId] || MDTBMW_RIG_MAP['iso-keycap'];

    prevRigId = finalRigId;
    usedCounts[finalRigId] = (usedCounts[finalRigId] || 0) + 1;

    return {
      ...beat,
      rigId: finalRigId,
      rigName: finalMeta.name,
      rigCategory: finalMeta.category,
      autoRigId: auto.rigId,
      isOverridden: Boolean(ov.rigId && ov.rigId !== auto.rigId),
      isProceduralFallback: auto.isProceduralFallback,
      score: auto.score,
      legend: ov.legend ?? auto.legend,
      label: ov.label ?? auto.label,
      sublabel: ov.sublabel ?? auto.sublabel,
      surfaceMode: ov.surfaceMode || auto.surfaceMode,
      hollowOnly: ov.hollowOnly ?? auto.hollowOnly,
      dopPresetId: ov.dopPresetId || DOP_3D_CYCLE[idx % DOP_3D_CYCLE.length],
      matches: auto.matches,
      tokens: auto.tokens,
      topKeyword: auto.topKeyword,
    };
  });

  const totalDuration = Number(beats.reduce((sum, b) => sum + b.duration, 0).toFixed(2));
  const entityCounts = {};
  for (const b of beats) {
    for (const m of b.matches) {
      entityCounts[m.type] = (entityCounts[m.type] || 0) + 1;
    }
  }

  return {
    rawScript,
    mode,
    wpm,
    beats,
    totalBeats: beats.length,
    totalDuration,
    entityCounts,
  };
}

/**
 * Compiles an analyzed script into a complete, ready-to-play & export LvnRotate v6.0 Project!
 * Supports:
 *   - 'kinetic-black': StyleBook Black (#000000), speed-ramp kinetic Flux Variable + Inter Display + 18 live rigs
 *   - '3d-app-showcase': "Meet This App" Three.js 3D phone reveals cycling DoP camera presets + MDTBMW Style rigs
 *   - 'transparent-overlay': Pure transparent alpha background + hollow yellow/smoked-glass overlays
 */
export function compileMdtbmwScriptToProject({
  script = '',
  mode = 'kinetic-black',
  aspectRatio = 'youtube-16-9',
  wpm = 165,
  overrides = {},
  appScreens = [],
  brandName = 'MDTBMW',
  deviceId = 'iphone-18-pro',
  projectName = '',
  directorBeats = null, // optional AI-directed micro-DSL beats merged cleanly on top!
} = {}) {
  const analysis = analyzeScriptWithHighlights(script, { wpm, mode, overrides });
  const beats = Array.isArray(directorBeats) && directorBeats.length > 0
    ? directorBeats.map((dbBeat, idx) => {
        const base = analysis.beats[idx] || {};
        const rigId = dbBeat.rigId && MDTBMW_RIG_MAP[dbBeat.rigId] ? dbBeat.rigId : (base.rigId || 'iso-keycap');
        return {
          ...base,
          index: idx,
          text: dbBeat.text || base.text || '',
          duration: Math.max(1.2, Number(dbBeat.duration || base.duration || 2.4)),
          rigId,
          legend: dbBeat.legend ?? base.legend ?? 'CTRL',
          label: dbBeat.label ?? base.label ?? '',
          sublabel: dbBeat.sublabel ?? base.sublabel ?? '',
          surfaceMode: dbBeat.surfaceMode || base.surfaceMode || (mode === 'transparent-overlay' ? 'hollow' : 'dark'),
          hollowOnly: dbBeat.hollowOnly ?? (mode === 'transparent-overlay'),
          dopPresetId: dbBeat.dopPresetId || base.dopPresetId || DOP_3D_CYCLE[idx % DOP_3D_CYCLE.length],
          layoutHint: dbBeat.layoutHint || null,
        };
      })
    : analysis.beats;

  const safeBeats = beats.length > 0
    ? beats
    : [{
        index: 0,
        text: 'Control the signal. Own the market.',
        duration: 3.0,
        rigId: 'iso-keycap',
        legend: 'CTRL',
        label: 'CONTROL THE SIGNAL',
        sublabel: 'Own the market.',
        surfaceMode: mode === 'transparent-overlay' ? 'hollow' : 'dark',
        hollowOnly: mode === 'transparent-overlay',
        dopPresetId: 'dop-crash-zoom',
      }];

  const ds = buildProjectDesignSystem('mdtbmw-style', {
    brandName: brandName || 'MDTBMW',
  });

  const isPortrait = aspectRatio === 'youtube-short' || aspectRatio === 'ig-reel' || aspectRatio === 'tiktok' || aspectRatio === 'portrait-4-5';
  const slides = safeBeats.map((beat, idx) => {
    const dur = Math.max(1.3, Number(beat.duration || 2.4));
    const rigMeta = MDTBMW_RIG_MAP[beat.rigId] || MDTBMW_RIG_MAP['iso-keycap'];
    const isEven = idx % 2 === 0;
    const isFinale = beat.rigId === 'cover-finale' || (idx === safeBeats.length - 1 && safeBeats.length > 2 && /thank|website|mdtbmw|go/i.test(beat.text));

    // MODE 2: 3D APP SHOWCASE ("Meet This App — MDTBMW 3D")
    if (mode === '3d-app-showcase') {
      const screenEntry = appScreens.length > 0 ? appScreens[idx % appScreens.length] : null;
      const resolvedDeviceId = /\b(laptop|macbook|desktop|web|dashboard)\b/i.test(beat.text) ? 'macbook-pro-14' : (deviceId || 'iphone-18-pro');
      const dev = {
        ...createDefaultDeviceInstance(resolvedDeviceId, 0, ds),
        caseColor: '#141416',
        screenPreset: BUILTIN_SCREEN_CYCLE[idx % BUILTIN_SCREEN_CYCLE.length],
        screenBrandText: brandName || 'MDTBMW',
        ...(screenEntry
          ? {
              customScreenUrl: screenEntry.url,
              customScreenType: screenEntry.type || 'image',
            }
          : {}),
        position: { x: isPortrait ? 0 : (isEven ? 1.45 : -1.45), y: isPortrait ? -0.15 : 0, z: 0 },
        rotation: { x: 4, y: isEven ? -18 : 18, z: 0 },
      };

      const textX = isPortrait ? 0 : (isEven ? -26 : 26);
      const textY = isPortrait ? -34 : -8;
      const rigX = isPortrait ? 0 : (isEven ? -26 : 26);
      const rigY = isPortrait ? 34 : 24;

      const overlays = [
        // Monumental behind-3D typography ("MEET ...")
        createDefaultTextOverlay(0.02, dur, {
          text: idx === 0 ? `MEET\n${(brandName || 'THE APP').toUpperCase()}` : (beat.topKeyword || beat.legend || 'LIVE').toUpperCase(),
          fontFamily: 'Flux Variable',
          fontSize: isPortrait ? 136 : 168,
          fontWeight: 900,
          color: '#F5C518',
          colorOpacity: 24,
          behind: true,
          x: 0,
          y: -2,
          kineticPreset: 'mdtbmw-speed-ramp',
          kineticGranularity: 'word',
          kineticOut: 'speed-ramp-drop',
          speed: 0.42,
          duration: dur,
          autoContrast: false,
        }),
        // Verbatim spoken script headline (never overlaps the 3D phone)
        createDefaultTextOverlay(0.06, dur, {
          text: beat.text,
          fontFamily: 'Inter Display',
          fontSize: isPortrait ? 40 : 44,
          fontWeight: 700,
          align: isPortrait ? 'center' : (isEven ? 'left' : 'right'),
          color: '#FFFFFF',
          maxWidth: isPortrait ? 860 : 680,
          x: textX,
          y: textY,
          kineticPreset: 'mdtbmw-speed-ramp',
          kineticGranularity: 'word',
          kineticOut: 'speed-ramp-drop',
          stagger: 0.055,
          speed: 0.36,
          duration: dur,
          autoContrast: false,
        }),
        // MDTBMW live parametric rig accent (flanking rails / keycap / focus callout)
        createDefaultMdtbmwRigOverlay(idx === safeBeats.length - 1 ? beat.rigId : (beat.rigId === 'iso-keycap' ? 'prototype-rails' : beat.rigId), 0.04, dur, {
          name: `${idx + 1}. ${rigMeta.name}`,
          legend: beat.legend,
          label: beat.label,
          sublabel: `SCREEN ${String(idx + 1).padStart(2, '0')}/${String(safeBeats.length).padStart(2, '0')}`,
          surfaceMode: 'glass',
          hollowOnly: true,
          x: rigX,
          y: rigY,
          scale: isPortrait ? 0.68 : 0.72,
          duration: dur,
        }),
      ];

      const baseSlide = normalizeSlide({
        title: `${String(idx + 1).padStart(2, '0')} · ${(beat.topKeyword || '3D Reveal').slice(0, 16)}`,
        duration: dur,
        transition: { type: idx % 2 === 0 ? 'zoomMorph' : 'whipBlur', duration: 0.28 },
        background: {
          type: 'color',
          color: '#000000',
          surfaceId: 'mdtbmw-black',
          noiseType: 'fine',
          noiseIntensity: 6,
        },
        environment: { mode: 'preset', presetId: 'studio', intensity: 1.24, rotation: isEven ? 24 : -24 },
        hideDevices: false,
        devices: [dev],
        overlays,
        markers: [{ id: makeId('mk'), time: 0, label: `${String(idx + 1).padStart(2, '0')} ${beat.rigId}`, color: '#F5C518' }],
      });

      return applyDopPresetToSlide(baseSlide, beat.dopPresetId || DOP_3D_CYCLE[idx % DOP_3D_CYCLE.length]);
    }

    // MODE 3: TRANSPARENT OVERLAY PACK (Hollow Yellow + Smoked Glass, Safe Margins)
    if (mode === 'transparent-overlay') {
      const marginY = isEven ? -34 : 34;
      const rigPos = beat.rigId === 'paper-trace' || beat.rigId === 'figma-frame' || beat.rigId === 'prototype-rails'
        ? { x: 0, y: 0, scale: 1.0 }
        : { x: isEven ? 28 : -28, y: isEven ? -18 : 18, scale: 0.86 };

      const overlays = [
        createDefaultMdtbmwRigOverlay(beat.rigId, 0.02, dur, {
          name: `${idx + 1}. ${rigMeta.name}`,
          legend: beat.legend,
          label: beat.label,
          sublabel: beat.sublabel,
          surfaceMode: beat.surfaceMode || 'hollow',
          hollowOnly: true,
          x: rigPos.x,
          y: rigPos.y,
          scale: rigPos.scale,
          duration: dur,
        }),
        createDefaultTextOverlay(0.06, dur, {
          text: beat.text,
          fontFamily: 'Inter Display',
          fontSize: isPortrait ? 38 : 42,
          fontWeight: 700,
          align: 'center',
          color: '#FFFFFF',
          bgColor: '#000000',
          bgOpacity: 74,
          strokeWidth: 2,
          strokeColor: '#F5C518',
          maxWidth: isPortrait ? 880 : 1240,
          x: 0,
          y: marginY,
          kineticPreset: 'mdtbmw-speed-ramp',
          kineticGranularity: 'word',
          kineticOut: 'speed-ramp-drop',
          stagger: 0.045,
          speed: 0.32,
          duration: dur,
          autoContrast: false,
        }),
      ];

      return normalizeSlide({
        title: `${String(idx + 1).padStart(2, '0')} · ${rigMeta.name}`,
        duration: dur,
        transition: { type: 'crossfade', duration: 0.16 },
        background: {
          type: 'transparent',
          color: '#000000',
          exportTransparent: true,
        },
        hideDevices: true,
        devices: [],
        overlays,
        markers: [{ id: makeId('mk'), time: 0, label: beat.rigId, color: '#F5C518' }],
      });
    }

    // MODE 1 (DEFAULT): KINETIC STYLEBOOK BLACK (#000000 Speed-Ramp Motion Graphics)
    const rigScale = isFinale ? 1.05 : isPortrait ? 0.96 : 1.06;
    const rigX = isFinale || isPortrait ? 0 : (isEven ? 24 : -24);
    const rigY = isFinale ? 0 : isPortrait ? -16 : 0;
    const textX = isFinale || isPortrait ? 0 : (isEven ? -22 : 22);
    const textY = isFinale ? 38 : isPortrait ? 24 : 0;
    const textAlign = isFinale || isPortrait ? 'center' : (isEven ? 'left' : 'right');
    const keepRigLabel = isFinale || ['browser-click', 'wireframe-globe', 'winding-trail', 'chapter-card'].includes(beat.rigId);

    const overlays = [
      // Playful kinetic MDTBMW rig (bounces, presses, sparks, speed-ramps out)
      createDefaultMdtbmwRigOverlay(beat.rigId, 0.0, dur, {
        name: `${idx + 1}. ${rigMeta.name}`,
        legend: beat.legend,
        label: keepRigLabel ? beat.label : '',
        sublabel: isFinale ? beat.sublabel : '',
        surfaceMode: 'dark',
        hollowOnly: false,
        x: rigX,
        y: rigY,
        scale: rigScale,
        duration: dur,
      }),
      // Step index mono pill (top-left architectural stamp)
      createDefaultTextOverlay(0.02, dur, {
        text: `${String(idx + 1).padStart(2, '0')} / ${String(safeBeats.length).padStart(2, '0')}  ·  ${(beat.sceneCue || rigMeta.badge || 'MDTBMW').toUpperCase()}`,
        fontFamily: 'DM Mono',
        fontSize: 22,
        fontWeight: 500,
        align: 'left',
        color: '#F5C518',
        x: -36,
        y: -43,
        kineticPreset: 'mdtbmw-speed-ramp',
        kineticGranularity: 'line',
        kineticOut: 'speed-ramp-drop',
        speed: 0.25,
        duration: dur,
        autoContrast: false,
      }),
      // Verbatim spoken script in crisp kinetic typography (zero duplicate wording)
      createDefaultTextOverlay(0.05, dur, {
        text: beat.text,
        fontFamily: beat.wordCount <= 5 ? 'Flux Variable' : 'Inter Display',
        fontSize: beat.wordCount <= 5 ? (isPortrait ? 72 : 76) : (isPortrait ? 42 : 48),
        fontWeight: beat.wordCount <= 5 ? 900 : 700,
        align: textAlign,
        color: '#FFFFFF',
        maxWidth: isPortrait ? 840 : 680,
        x: textX,
        y: textY,
        kineticPreset: 'mdtbmw-speed-ramp',
        kineticGranularity: 'word',
        kineticOut: 'speed-ramp-drop',
        stagger: 0.055,
        speed: 0.34,
        duration: dur,
        autoContrast: false,
      }),
    ];

    // Handwritten signature annotation on emotional or highlight beats
    if (!isFinale && (beat.matches?.some((m) => m.type === 'url' || m.type === 'handle' || m.type === 'emotion') || idx === 0)) {
      overlays.push(
        createDefaultTextOverlay(0.24, dur, {
          text: beat.matches?.find((m) => m.type === 'url' || m.type === 'handle')?.text || `${brandName} style`,
          fontFamily: 'Just Me Again Down Here',
          fontSize: 42,
          fontWeight: 400,
          align: textAlign,
          color: '#F5C518',
          x: textX,
          y: isPortrait ? 40 : 28,
          kineticPreset: 'mdtbmw-speed-ramp',
          kineticGranularity: 'line',
          kineticOut: 'speed-ramp-drop',
          speed: 0.3,
          duration: Math.max(0.9, dur - 0.24),
          autoContrast: false,
        })
      );
    }

    return normalizeSlide({
      title: `${String(idx + 1).padStart(2, '0')} · ${(beat.topKeyword || rigMeta.name).slice(0, 16)}`,
      duration: dur,
      transition: { type: idx % 2 === 0 ? 'whipBlur' : 'zoomMorph', duration: 0.22 },
      background: {
        type: 'color',
        color: '#000000',
        surfaceId: 'mdtbmw-black',
      },
      hideDevices: true,
      devices: [],
      overlays,
      markers: [{ id: makeId('mk'), time: 0, label: `${String(idx + 1).padStart(2, '0')} ${beat.rigId}`, color: '#F5C518' }],
    });
  });

  const titlePrefix = mode === '3d-app-showcase'
    ? `Meet ${brandName || 'App'} (3D)`
    : mode === 'transparent-overlay'
      ? 'MDTBMW Alpha Overlay'
      : 'MDTBMW Kinetic Motion';

  return normalizeProject({
    id: makeId('proj'),
    name: projectName || titlePrefix,
    mode: 'timeline',
    aspectRatio,
    autoSfx: true,
    designSystem: ds,
    slides,
    activeSlideId: slides[0]?.id,
  });
}
