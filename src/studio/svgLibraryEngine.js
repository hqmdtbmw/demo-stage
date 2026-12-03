/**
 * LvnRotate v5.0 Millions-Scale Open-Source SVG, Hand-Drawn & Character Library Engine
 * - Queries Iconify Public CORS API (200,000+ open-source SVGs across 150+ sets including
 *   streamline-freehand, lucide, ph, tabler, carbon, pixelarticons, game-icons)
 * - Generates millions of deterministic hand-drawn & minimal SVG Characters via DiceBear v9
 *   (open-peeps, notionists, croodles, lorelei, adventurer, bottts)
 * - Auto-caches fetched SVGs locally in IndexedDB for 100% offline playback & Vercel exports
 * - Provides the Saved Animations Vault so users save & reuse custom animated SVGs/shapes!
 */

import { BUILTIN_SVGS } from '../data/svgBuiltInCatalog';

const DB_NAME = 'lvnrotate_svg_motion_vault_v5';
const SVG_CACHE_STORE = 'svg_cache';
const SAVED_ANIMS_STORE = 'saved_animations';
const DB_VERSION = 1;

const memSvgCache = new Map();
let dbPromise = null;

function openSvgDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(SVG_CACHE_STORE)) {
            db.createObjectStore(SVG_CACHE_STORE, { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(SAVED_ANIMS_STORE)) {
            db.createObjectStore(SAVED_ANIMS_STORE, { keyPath: 'id' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }
  return dbPromise;
}

async function idbGet(storeName, key) {
  try {
    const db = await openSvgDb();
    if (!db) return null;
    return await new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

async function idbPut(storeName, value) {
  try {
    const db = await openSvgDb();
    if (!db) return false;
    return await new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).put(value);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

async function idbGetAll(storeName) {
  try {
    const db = await openSvgDb();
    if (!db) return [];
    return await new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readonly');
      const req = tx.objectStore(storeName).getAll();
      req.onsuccess = () => resolve(Array.isArray(req.result) ? req.result : []);
      req.onerror = () => resolve([]);
    });
  } catch {
    return [];
  }
}

async function idbDelete(storeName, key) {
  try {
    const db = await openSvgDb();
    if (!db) return false;
    return await new Promise((resolve) => {
      const tx = db.transaction(storeName, 'readwrite');
      tx.objectStore(storeName).delete(key);
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => resolve(false);
    });
  } catch {
    return false;
  }
}

/**
 * Searches 200,000+ open-source SVGs via Iconify's free CORS API.
 * Gracefully falls back to built-in offline catalog when offline!
 */
export async function searchOnlineSvgs(query = 'arrow', { prefix = '', limit = 32 } = {}) {
  const q = String(query || '').trim() || 'arrow';
  const params = new URLSearchParams({ query: q, limit: String(limit) });
  if (prefix) params.set('prefix', prefix);

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`https://api.iconify.design/search?${params.toString()}`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error('Search unavailable');
    const json = await res.json();
    const icons = Array.isArray(json.icons) ? json.icons : [];
    return icons.map((fullId) => {
      const [pfx, name] = fullId.split(':');
      return {
        id: `iconify:${fullId}`,
        source: 'iconify',
        prefix: pfx,
        name: (name || fullId).replace(/-/g, ' '),
        previewUrl: `https://api.iconify.design/${encodeURIComponent(pfx)}/${encodeURIComponent(name)}.svg`,
        fetchUrl: `https://api.iconify.design/${encodeURIComponent(pfx)}/${encodeURIComponent(name)}.svg`,
      };
    });
  } catch {
    // Offline graceful fallback: filter built-in SVG pack
    const low = q.toLowerCase();
    return BUILTIN_SVGS.filter(
      (s) => s.name.toLowerCase().includes(low) || s.category.toLowerCase().includes(low)
    ).map((s) => ({
      id: s.id,
      source: 'builtin',
      name: s.name,
      svgXml: s.svgXml,
    }));
  }
}

/**
 * Strips full-canvas opaque background <rect> elements so every fetched or uploaded
 * SVG & Character is 100% transparent and can be placed cleanly over any canvas!
 */
export function sanitizeTransparentSvgXml(rawXml = '') {
  const xml = String(rawXml || '').trim();
  if (!xml.includes('<svg')) return xml;
  return xml
    .replace(/<rect\b[^>]*(?:width=["']100%["'][^>]*height=["']100%["']|height=["']100%["'][^>]*width=["']100%["'])[^>]*\/?>/gi, '')
    .replace(/<rect\b[^>]*x=["']0["'][^>]*y=["']0["'][^>]*fill=["'](?:#fff|#ffffff|white|#f[0-9a-f]{5})["'][^>]*\/?>/gi, '');
}

/**
 * Builds deterministic DiceBear v9 Character SVG URLs (100% transparent background!).
 */
export function buildCharacterSvgItems(style = 'open-peeps', seedBase = 'creator', count = 12) {
  const safeStyle = String(style || 'open-peeps').replace(/[^a-z0-9-]/gi, '');
  const base = String(seedBase || 'creator').trim() || 'creator';
  const items = [];
  for (let i = 0; i < count; i++) {
    const seed = `${base}-${i + 1}`;
    const url = `https://api.dicebear.com/9.x/${safeStyle}/svg?seed=${encodeURIComponent(seed)}&backgroundColor=transparent`;
    items.push({
      id: `dicebear:${safeStyle}:${seed}`,
      source: 'dicebear',
      style: safeStyle,
      seed,
      name: `${safeStyle.replace(/-/g, ' ')} #${i + 1}`,
      previewUrl: url,
      fetchUrl: url,
    });
  }
  return items;
}

/**
 * Fetches raw SVG XML for any built-in, Iconify, or DiceBear item and caches it offline in IndexedDB.
 */
export async function fetchAndCacheSvgXml(item) {
  if (!item) return null;
  if (item.svgXml) return sanitizeTransparentSvgXml(item.svgXml);
  const cacheKey = item.id || item.fetchUrl;
  if (memSvgCache.has(cacheKey)) return memSvgCache.get(cacheKey);

  const cached = await idbGet(SVG_CACHE_STORE, cacheKey);
  if (cached?.svgXml) {
    const cleanCached = sanitizeTransparentSvgXml(cached.svgXml);
    memSvgCache.set(cacheKey, cleanCached);
    return cleanCached;
  }

  if (!item.fetchUrl) return null;
  const res = await fetch(item.fetchUrl);
  if (!res.ok) throw new Error(`SVG fetch failed (${res.status})`);
  const rawXml = await res.text();
  if (!rawXml.includes('<svg')) throw new Error('Invalid SVG payload');
  const svgXml = sanitizeTransparentSvgXml(rawXml);
  memSvgCache.set(cacheKey, svgXml);
  await idbPut(SVG_CACHE_STORE, { id: cacheKey, svgXml, name: item.name, savedAt: Date.now() });
  return svgXml;
}

/**
 * Saved Animations Vault — persists custom user-configured animated SVGs, Shapes & Drawn Motions!
 */
export async function saveCustomMotionAsset(asset) {
  const record = {
    id: asset.id || `anim-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
    name: asset.name || 'Saved Motion',
    kind: asset.type || asset.kind || 'svg',
    payload: asset,
    savedAt: Date.now(),
  };
  await idbPut(SAVED_ANIMS_STORE, record);
  return record;
}

export async function listSavedMotionAssets() {
  const all = await idbGetAll(SAVED_ANIMS_STORE);
  return all.sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
}

export async function deleteSavedMotionAsset(id) {
  return idbDelete(SAVED_ANIMS_STORE, id);
}
