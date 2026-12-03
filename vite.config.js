import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';

const USER_STORE_PATH = path.resolve(process.cwd(), 'src/data/user-projects.json');
const MEDIA_DIR = path.resolve(process.cwd(), 'src/data/media');

let cachedFfmpegBin;
function resolveFfmpegBinary() {
  if (cachedFfmpegBin !== undefined) return cachedFfmpegBin;
  const candidates = [
    process.env.FFMPEG_PATH,
    'ffmpeg',
    path.join(
      os.homedir(),
      'AppData',
      'Local',
      'Programs',
      'Python',
      'Python313',
      'Lib',
      'site-packages',
      'imageio_ffmpeg',
      'binaries',
      'ffmpeg-win-x86_64-v7.1.exe'
    ),
    path.join(
      os.homedir(),
      'AppData',
      'Local',
      'Programs',
      'Python',
      'Python312',
      'Lib',
      'site-packages',
      'imageio_ffmpeg',
      'binaries',
      'ffmpeg-win-x86_64-v7.1.exe'
    ),
  ].filter(Boolean);

  for (const bin of candidates) {
    if (bin !== 'ffmpeg' && !fs.existsSync(bin)) continue;
    try {
      const check = spawnSync(bin, ['-version'], { stdio: 'ignore', timeout: 8000 });
      if (check.status === 0) {
        cachedFfmpegBin = bin;
        return cachedFfmpegBin;
      }
    } catch {
      // try next candidate
    }
  }
  cachedFfmpegBin = null;
  return null;
}

const ALPHA_JOBS = new Map();

function safeMediaName(raw) {
  return String(raw || '').replace(/[^a-zA-Z0-9._-]/g, '');
}

function readStore() {
  try {
    if (fs.existsSync(USER_STORE_PATH)) {
      return JSON.parse(fs.readFileSync(USER_STORE_PATH, 'utf8'));
    }
  } catch {
    // fallback below
  }
  return { projects: [], assets: [], brandKits: [] };
}

function writeStore(payload) {
  fs.mkdirSync(path.dirname(USER_STORE_PATH), { recursive: true });
  fs.writeFileSync(USER_STORE_PATH, JSON.stringify(payload, null, 2), 'utf8');
}

function attachLvnRotateMiddlewares(server) {
      // Binary local media vault endpoint (/api/media/:id)
      server.middlewares.use('/api/media', (req, res, next) => {
        fs.mkdirSync(MEDIA_DIR, { recursive: true });
        const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
        const idPart = safeMediaName(parsedUrl.pathname.replace(/^\/+/, ''));

        if (req.method === 'GET' && idPart) {
          const target = path.join(MEDIA_DIR, idPart);
          if (!target.startsWith(MEDIA_DIR) || !fs.existsSync(target)) {
            res.statusCode = 404;
            res.end('Not found');
            return;
          }
          const ext = path.extname(idPart).toLowerCase();
          const mimeMap = {
            '.mp4': 'video/mp4',
            '.webm': 'video/webm',
            '.png': 'image/png',
            '.jpg': 'image/jpeg',
            '.jpeg': 'image/jpeg',
            '.webp': 'image/webp',
            '.mp3': 'audio/mpeg',
            '.wav': 'audio/wav',
            '.ogg': 'audio/ogg',
            '.woff2': 'font/woff2',
            '.ttf': 'font/ttf',
            '.otf': 'font/otf',
            '.glb': 'model/gltf-binary',
            '.gltf': 'model/gltf+json',
          };
          res.setHeader('Content-Type', mimeMap[ext] || 'application/octet-stream');
          res.setHeader('Cache-Control', 'public, max-age=31536000');
          fs.createReadStream(target).pipe(res);
          return;
        }

        if ((req.method === 'POST' || req.method === 'PUT') && idPart) {
          const target = path.join(MEDIA_DIR, idPart);
          if (!target.startsWith(MEDIA_DIR)) {
            res.statusCode = 400;
            res.end('Invalid media id');
            return;
          }
          const chunks = [];
          let total = 0;
          const MAX_BYTES = 250 * 1024 * 1024;
          req.on('data', (chunk) => {
            total += chunk.length;
            if (total > MAX_BYTES) {
              res.statusCode = 413;
              res.end(JSON.stringify({ error: 'Media exceeds 250MB local limit' }));
              req.destroy();
              return;
            }
            chunks.push(chunk);
          });
          req.on('end', () => {
            try {
              fs.writeFileSync(target, Buffer.concat(chunks));
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true, id: idPart, url: `/api/media/${idPart}`, bytes: total }));
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: String(err) }));
            }
          });
          return;
        }

        if (req.method === 'DELETE' && idPart) {
          const target = path.join(MEDIA_DIR, idPart);
          if (target.startsWith(MEDIA_DIR) && fs.existsSync(target)) {
            fs.unlinkSync(target);
          }
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ ok: true }));
          return;
        }
        next();
      });

      server.middlewares.use('/api/store', (req, res, next) => {
        if (req.method === 'GET') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify(readStore()));
          return;
        }
        if (req.method === 'POST' || req.method === 'PUT') {
          let body = '';
          req.on('data', (chunk) => {
            body += chunk;
            if (body.length > 25 * 1024 * 1024) {
              res.statusCode = 413;
              res.end(JSON.stringify({ error: 'Payload too large' }));
              req.destroy();
            }
          });
          req.on('end', () => {
            try {
              const parsed = JSON.parse(body || '{}');
              const current = readStore();
              const nextStore = {
                projects: Array.isArray(parsed.projects) ? parsed.projects : current.projects,
                assets: Array.isArray(parsed.assets) ? parsed.assets : current.assets,
                brandKits: Array.isArray(parsed.brandKits) ? parsed.brandKits : current.brandKits || [],
              };
              writeStore(nextStore);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: String(err) }));
            }
          });
          return;
        }
        next();
      });

      // v6.0 Local Model-Agnostic Gemini AI Director Bridge
      server.middlewares.use('/api/ai/director', (req, res, next) => {
        if (req.method !== 'POST') return next();
        let body = '';
        req.on('data', (chunk) => {
          body += chunk;
          if (body.length > 512 * 1024) {
            res.statusCode = 413;
            res.end(JSON.stringify({ error: 'Prompt payload too large' }));
            req.destroy();
          }
        });
        req.on('end', async () => {
          try {
            const { apiKey, model = 'gemini-2.5-flash-lite', prompt = '' } = JSON.parse(body || '{}');
            if (!apiKey || !prompt) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'apiKey and prompt are required' }));
              return;
            }
            const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
            const upstream = await fetch(endpoint, {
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
            const json = await upstream.json();
            res.setHeader('Content-Type', 'application/json');
            if (!upstream.ok) {
              res.statusCode = upstream.status;
              res.end(JSON.stringify({ error: json?.error?.message || `Gemini HTTP ${upstream.status}` }));
              return;
            }
            const text = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
            res.end(JSON.stringify({ ok: true, text, model }));
          } catch (err) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: err?.message || String(err) }));
          }
        });
      });

      // v6.0 Local FFmpeg Transparent Alpha Video Bridge (VP9 yuva420p .webm & ProRes 4444 .mov)
      server.middlewares.use('/api/export-alpha', (req, res, next) => {
        const parsedUrl = new URL(req.url || '/', 'http://127.0.0.1');
        const sub = parsedUrl.pathname.replace(/^\/+/, '');
        const ffmpegBin = resolveFfmpegBinary();

        if (req.method === 'GET' && sub === 'status') {
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ available: Boolean(ffmpegBin), ffmpegPath: ffmpegBin ? path.basename(ffmpegBin) : null }));
          return;
        }

        if (!ffmpegBin) {
          res.statusCode = 503;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Local FFmpeg binary not found on system.' }));
          return;
        }

        if (req.method === 'POST' && sub === 'start') {
          let body = '';
          req.on('data', (c) => { body += c; });
          req.on('end', () => {
            try {
              const { fps = 30, codec = 'vp9' } = JSON.parse(body || '{}');
              const jobId = `alpha_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
              const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lvnrotate-alpha-'));
              ALPHA_JOBS.set(jobId, { dir, fps: Math.max(12, Math.min(60, Number(fps) || 30)), codec: codec === 'prores' ? 'prores' : 'vp9', frames: 0 });
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true, jobId }));
            } catch (err) {
              res.statusCode = 400;
              res.end(JSON.stringify({ error: String(err) }));
            }
          });
          return;
        }

        if (req.method === 'POST' && sub === 'frame') {
          const jobId = parsedUrl.searchParams.get('jobId');
          const index = Math.max(0, Number(parsedUrl.searchParams.get('index') || 0));
          const job = ALPHA_JOBS.get(jobId);
          if (!job) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Unknown alpha export job' }));
            return;
          }
          const chunks = [];
          req.on('data', (c) => chunks.push(c));
          req.on('end', () => {
            try {
              const filePath = path.join(job.dir, `frame_${String(index).padStart(5, '0')}.png`);
              fs.writeFileSync(filePath, Buffer.concat(chunks));
              job.frames = Math.max(job.frames, index + 1);
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ ok: true }));
            } catch (err) {
              res.statusCode = 500;
              res.end(JSON.stringify({ error: String(err) }));
            }
          });
          return;
        }

        if (req.method === 'POST' && sub === 'finish') {
          const jobId = parsedUrl.searchParams.get('jobId');
          const job = ALPHA_JOBS.get(jobId);
          if (!job) {
            res.statusCode = 404;
            res.end(JSON.stringify({ error: 'Unknown alpha export job' }));
            return;
          }
          ALPHA_JOBS.delete(jobId);

          const isProRes = job.codec === 'prores';
          const outFile = path.join(job.dir, isProRes ? 'overlay_alpha.mov' : 'overlay_alpha.webm');
          const inputPattern = path.join(job.dir, 'frame_%05d.png');
          const args = isProRes
            ? [
                '-y',
                '-framerate', String(job.fps),
                '-i', inputPattern,
                '-c:v', 'prores_ks',
                '-profile:v', '4444',
                '-vendor', 'apl0',
                '-bits_per_mb', '8000',
                '-pix_fmt', 'yuva444p10le',
                outFile,
              ]
            : [
                '-y',
                '-framerate', String(job.fps),
                '-i', inputPattern,
                '-c:v', 'libvpx-vp9',
                '-pix_fmt', 'yuva420p',
                '-crf', '22',
                '-b:v', '0',
                '-auto-alt-ref', '0',
                '-deadline', 'realtime',
                '-cpu-used', '5',
                outFile,
              ];

          const child = spawn(ffmpegBin, args, { stdio: ['ignore', 'ignore', 'pipe'] });
          let stderr = '';
          child.stderr.on('data', (d) => { stderr += d.toString(); });
          child.on('close', (code) => {
            if (code !== 0 || !fs.existsSync(outFile)) {
              try { fs.rmSync(job.dir, { recursive: true, force: true }); } catch {}
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: `FFmpeg exited ${code}: ${stderr.slice(-300)}` }));
              return;
            }
            const buf = fs.readFileSync(outFile);
            try { fs.rmSync(job.dir, { recursive: true, force: true }); } catch {}
            res.setHeader('Content-Type', isProRes ? 'video/quicktime' : 'video/webm');
            res.setHeader('Content-Length', String(buf.length));
            res.end(buf);
          });
          return;
        }

        next();
      });
}

function lvnRotateApiPlugin() {
  return {
    name: 'lvnrotate-local-api',
    configureServer(server) {
      attachLvnRotateMiddlewares(server);
    },
    configurePreviewServer(server) {
      attachLvnRotateMiddlewares(server);
    },
  };
}

export default defineConfig({
  plugins: [react(), lvnRotateApiPlugin()],
  server: {
    port: 5199,
    host: '127.0.0.1',
    strictPort: true,
  },
  preview: {
    port: 5199,
    host: '127.0.0.1',
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 650,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/three/')) return 'vendor-three';
          if (id.includes('node_modules/react') || id.includes('node_modules/scheduler')) return 'vendor-react';
          if (
            id.includes('node_modules/mp4-muxer') ||
            id.includes('node_modules/fflate') ||
            id.includes('src/studio/exportEngine') ||
            id.includes('src/studio/lottieExporter')
          ) {
            return 'vendor-export';
          }
          if (
            id.includes('src/data/templatesCatalog') ||
            id.includes('src/data/motionRecipesCatalog') ||
            id.includes('src/data/svgBuiltInCatalog')
          ) {
            return 'studio-catalog';
          }
          if (id.includes('src/studio/svgMathAnimator') || id.includes('src/studio/svgLibraryEngine')) {
            return 'studio-svg-engine';
          }
          return undefined;
        },
      },
    },
  },
});
