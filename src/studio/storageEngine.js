/**
 * DemoPage v3.0 Binary Media Vault (IndexedDB + Local Disk /api/media Mirror)
 * Eliminates the 5MB localStorage ceiling so large 4K screen recordings, webcam PiP,
 * MP3/WAV audio, custom fonts, and .glb 3D models persist reliably across reloads.
 */

const DB_NAME = 'lvnrotate_media_vault_v3';
const STORE_NAME = 'blobs';
const DB_VERSION = 1;
const HAS_LOCAL_DISK_API = typeof import.meta !== 'undefined' && Boolean(import.meta.env?.DEV);

const runtimeObjectUrls = new Map();
let dbPromise = null;

function openVaultDb() {
  if (typeof indexedDB === 'undefined') return Promise.resolve(null);
  if (!dbPromise) {
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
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

function guessExt(name = '', mime = '') {
  const fromName = String(name).match(/\.([a-z0-9]{2,5})$/i)?.[1]?.toLowerCase();
  if (fromName) return fromName;
  if (mime.includes('mp4')) return 'mp4';
  if (mime.includes('webm')) return 'webm';
  if (mime.includes('png')) return 'png';
  if (mime.includes('jpeg') || mime.includes('jpg')) return 'jpg';
  if (mime.includes('webp')) return 'webp';
  if (mime.includes('wav')) return 'wav';
  if (mime.includes('mpeg') || mime.includes('mp3')) return 'mp3';
  if (mime.includes('woff2')) return 'woff2';
  if (mime.includes('ttf')) return 'ttf';
  if (mime.includes('gltf') || mime.includes('glb')) return 'glb';
  return 'bin';
}

export function isVaultUri(uri) {
  return typeof uri === 'string' && uri.startsWith('vault://');
}

export function extractVaultId(uri) {
  return isVaultUri(uri) ? uri.slice('vault://'.length) : null;
}

/**
 * Saves any File or Blob into IndexedDB + mirrors to local Vite disk (/api/media/:id)
 * and returns `{ vaultUri, objectUrl, diskUrl, id, size, mime }`.
 */
export async function saveMediaToVault(fileOrBlob, name = 'media') {
  const ext = guessExt(fileOrBlob?.name || name, fileOrBlob?.type || '');
  const id = `m-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}.${ext}`;
  const mime = fileOrBlob?.type || 'application/octet-stream';
  const objectUrl = URL.createObjectURL(fileOrBlob);
  const vaultUri = `vault://${id}`;
  runtimeObjectUrls.set(vaultUri, objectUrl);

  // 1. Persist into IndexedDB
  try {
    const db = await openVaultDb();
    if (db) {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).put({
          id,
          name: fileOrBlob?.name || name,
          mime,
          size: fileOrBlob?.size || 0,
          blob: fileOrBlob,
          createdAt: Date.now(),
        });
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  } catch {
    // non-fatal
  }

  // 2. Mirror to local Vite disk endpoint in dev mode only (zero 404s on static Vercel builds!)
  let diskUrl = null;
  if (HAS_LOCAL_DISK_API) {
    try {
      const res = await fetch(`/api/media/${encodeURIComponent(id)}`, {
        method: 'POST',
        headers: { 'Content-Type': mime },
        body: fileOrBlob,
      });
      if (res.ok) {
        const json = await res.json();
        diskUrl = json.url || `/api/media/${id}`;
      }
    } catch {
      // static build without Vite middleware -> IndexedDB handles everything
    }
  }

  return { id, vaultUri, objectUrl, diskUrl, mime, size: fileOrBlob?.size || 0 };
}

/**
 * Resolves a `vault://<id>` URI into a playable local ObjectURL or `/api/media/<id>` URL.
 * Non-vault URLs pass through unchanged.
 */
export async function resolveVaultUrl(uri) {
  if (!uri || !isVaultUri(uri)) return uri;
  if (runtimeObjectUrls.has(uri)) return runtimeObjectUrls.get(uri);

  const id = extractVaultId(uri);
  if (!id) return null;

  // 1. Try IndexedDB first (instant local read)
  try {
    const db = await openVaultDb();
    if (db) {
      const record = await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      });
      if (record?.blob) {
        const objUrl = URL.createObjectURL(record.blob);
        runtimeObjectUrls.set(uri, objUrl);
        return objUrl;
      }
    }
  } catch {
    // fallback to disk mirror
  }

  // 2. Fallback to local Vite disk mirror in dev mode only
  if (HAS_LOCAL_DISK_API) {
    try {
      const res = await fetch(`/api/media/${encodeURIComponent(id)}`);
      if (res.ok) {
        const blob = await res.blob();
        const objUrl = URL.createObjectURL(blob);
        runtimeObjectUrls.set(uri, objUrl);
        return objUrl;
      }
    } catch {
      // unavailable
    }
  }

  return null;
}

/**
 * Synchronous vault:// resolution.
 *
 * The ONLY mechanism that works in a shipped (static) build is the IndexedDB
 * blob URL: `/api/media` is Vite dev/preview middleware (vite.config.js) and
 * does not exist in the static build — Vercel rewrites every path to
 * index.html, so an `/api/media/<id>` URL there would hand callers an HTML
 * page, not media. IndexedDB is async, so a blob URL cannot be minted
 * synchronously for a URI that is not cached yet. This function therefore:
 *   1. returns the cached blob URL when one exists (the normal case after
 *      startup hydration via hydrateProjectMediaVault, which resolves every
 *      vault:// URI the project knows about), and
 *   2. on a cache miss, kicks off the async IndexedDB read right now so the
 *      blob URL is cached for the next call/render — frame-loop callers
 *      (compositor, threeEngine) re-call every frame and pick it up, and
 *      React callers pick it up on the next render.
 * In dev the Vite middleware serves /api/media, so the URL stays a valid
 * synchronous fallback there. Outside dev this returns null ONLY until that
 * first async read lands — never a dead /api/media URL.
 */
export function getResolvedVaultUrlSync(uri) {
  if (!uri) return null;
  if (!isVaultUri(uri)) return uri;
  const cached = runtimeObjectUrls.get(uri);
  if (cached) return cached;
  // Cache miss: start the IndexedDB read now (fire-and-forget) so the blob
  // URL is available on the next call. Do NOT return an /api/media URL
  // outside dev — no server serves it in a shipped build.
  void resolveVaultUrl(uri);
  return HAS_LOCAL_DISK_API ? `/api/media/${encodeURIComponent(extractVaultId(uri))}` : null;
}

export async function deleteVaultMedia(uri) {
  const id = extractVaultId(uri);
  if (!id) return;
  const cached = runtimeObjectUrls.get(uri);
  if (cached) {
    URL.revokeObjectURL(cached);
    runtimeObjectUrls.delete(uri);
  }
  try {
    const db = await openVaultDb();
    if (db) {
      await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => resolve(false);
      });
    }
  } catch {
    // ignore
  }
  if (HAS_LOCAL_DISK_API) {
    fetch(`/api/media/${encodeURIComponent(id)}`, { method: 'DELETE' }).catch(() => {});
  }
}

/**
 * Hydrates all `vault://` media URLs inside a project & assets list so every video,
 * image, webcam PiP, audio track, and custom font is ready immediately on startup.
 */
export async function hydrateProjectMediaVault(projects = [], assets = [], brandKits = []) {
  const uris = new Set();
  const collect = (u) => {
    if (isVaultUri(u)) uris.add(u);
  };
  for (const a of assets || []) collect(a?.url);
  for (const bk of brandKits || []) {
    collect(bk?.logoUrl);
    collect(bk?.customFontUrl);
  }
  for (const p of projects || []) {
    for (const s of p?.slides || []) {
      collect(s?.background?.customImageUrl);
      for (const d of s?.devices || []) {
        collect(d?.customScreenUrl);
        collect(d?.customModelUrl);
      }
      for (const ov of s?.overlays || []) {
        collect(ov?.imageUrl);
        collect(ov?.videoUrl);
      }
      for (const au of s?.audioTracks || []) {
        collect(au?.url);
      }
    }
  }
  await Promise.all(Array.from(uris).map((u) => resolveVaultUrl(u)));
}
