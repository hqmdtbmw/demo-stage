/**
 * LvnRotate v4.0 Deterministic Lottie / Bodymovin v5.9 JSON Exporter
 * Converts 2D kinetic text overlays, callouts, and animated chart layers into
 * a valid, lightweight (<15 KB) Lottie animation JSON embeddable in React, iOS,
 * Android, and Webflow apps with zero external runtime dependencies.
 */

function hexToLottieRgba(hex = '#ffffff') {
  const clean = String(hex || '#ffffff').replace('#', '');
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean.padEnd(6, '0');
  const num = parseInt(full, 16);
  return [
    Number((((num >> 16) & 255) / 255).toFixed(3)),
    Number((((num >> 8) & 255) / 255).toFixed(3)),
    Number(((num & 255) / 255).toFixed(3)),
    1,
  ];
}

function makeAnimatedKeyframes(startFrame, endFrame, startVal, endVal) {
  return {
    a: 1,
    k: [
      {
        t: startFrame,
        s: Array.isArray(startVal) ? startVal : [startVal],
        o: { x: [0.16], y: [1.0] },
        i: { x: [0.3], y: [1.0] },
      },
      {
        t: Math.max(startFrame + 1, endFrame),
        s: Array.isArray(endVal) ? endVal : [endVal],
      },
    ],
  };
}

/**
 * Builds a valid Lottie v5.9 JSON object from an LvnRotate slide.
 * Exported cleanly for both browser downloads and Node unit tests!
 */
export function buildLottieJsonFromSlide(slide, { width = 1280, height = 720, fps = 30, name = 'LvnRotate Motion' } = {}) {
  const durationSec = Math.max(0.5, slide?.duration || 4.0);
  const totalFrames = Math.round(durationSec * fps);
  const scaleUnit = Math.min(width, height) / 1000;
  const overlays = Array.isArray(slide?.overlays) ? slide.overlays : [];
  const layers = [];
  const fontsUsed = new Set();

  let ind = 1;
  for (const ov of overlays) {
    const ip = Math.max(0, Math.round((ov.startTime ?? 0) * fps));
    const op = Math.min(totalFrames, Math.max(ip + 4, Math.round(((ov.startTime ?? 0) + (ov.duration ?? durationSec)) * fps)));
    const inEnd = Math.min(op, ip + Math.max(6, Math.round((ov.speed ?? 0.55) * fps)));
    const cx = Number((width * 0.5 + ((ov.x || 0) / 100) * width).toFixed(1));
    const cy = Number((height * 0.5 + ((ov.y || 0) / 100) * height).toFixed(1));
    const sc = Math.round((ov.scale ?? 1) * 100);
    const alphaPct = Math.round((ov.opacity ?? 1) * 100);

    if (ov.type === 'text' || ov.type === 'callout') {
      const family = ov.fontFamily || 'Inter';
      fontsUsed.add(family);
      const fontSize = Math.max(14, Math.round((ov.fontSize || 72) * scaleUnit));
      const kinetic = ov.kineticPreset || ov.animation || 'mask-slice-up';

      let posKs = { a: 0, k: [cx, cy, 0] };
      let scaleKs = { a: 0, k: [sc, sc, 100] };
      const opacityKs = makeAnimatedKeyframes(ip, inEnd, 0, alphaPct);

      if (kinetic === 'mask-slice-up' || kinetic === 'fadeUp' || kinetic === 'rise' || kinetic === 'blur-focus-sweep') {
        posKs = makeAnimatedKeyframes(ip, inEnd, [cx, cy + fontSize * 0.9, 0], [cx, cy, 0]);
      } else if (kinetic === 'mask-slice-down' || kinetic === 'fadeDown') {
        posKs = makeAnimatedKeyframes(ip, inEnd, [cx, cy - fontSize * 0.9, 0], [cx, cy, 0]);
      } else if (kinetic === 'elastic-pop' || kinetic === 'pop' || kinetic === 'zoomIn') {
        scaleKs = makeAnimatedKeyframes(ip, inEnd, [sc * 0.55, sc * 0.55, 100], [sc, sc, 100]);
      } else if (kinetic === 'whip-smear' || kinetic === 'slide') {
        posKs = makeAnimatedKeyframes(ip, inEnd, [cx - width * 0.24, cy, 0], [cx, cy, 0]);
      }

      layers.push({
        ddd: 0,
        ind: ind++,
        ty: 5, // Lottie Text Layer
        nm: String(ov.text || 'Kinetic Text').slice(0, 32),
        sr: 1,
        ks: {
          o: opacityKs,
          r: { a: 0, k: 0 },
          p: posKs,
          a: { a: 0, k: [0, 0, 0] },
          s: scaleKs,
        },
        ao: 0,
        t: {
          d: {
            k: [
              {
                s: {
                  s: fontSize,
                  f: family,
                  t: String(ov.text || 'LvnRotate Kinetic'),
                  j: ov.align === 'left' ? 0 : ov.align === 'right' ? 1 : 2,
                  tr: Math.round((ov.letterSpacing || 0) * 10),
                  lh: Math.round(fontSize * (ov.lineHeight || 1.15)),
                  ls: 0,
                  fc: hexToLottieRgba(ov.color || '#ffffff'),
                },
                t: ip,
              },
            ],
          },
          p: {},
          m: { g: 1, a: { a: 0, k: [0, 0] } },
          a: [],
        },
        ip,
        op,
        st: ip,
        bm: 0,
      });
    } else if (ov.type === 'chart' || ov.type === 'bento') {
      // Export solid rounded vector container shape for Bento / Chart cards
      const bw = Math.round((ov.boxW ?? 420) * scaleUnit);
      const bh = Math.round((ov.boxH ?? 260) * scaleUnit);
      layers.push({
        ddd: 0,
        ind: ind++,
        ty: 4, // Lottie Shape Layer
        nm: ov.title || (ov.type === 'bento' ? 'Bento Grid' : 'Data Chart'),
        sr: 1,
        ks: {
          o: makeAnimatedKeyframes(ip, inEnd, 0, alphaPct),
          r: { a: 0, k: 0 },
          p: makeAnimatedKeyframes(ip, inEnd, [cx, cy + 36, 0], [cx, cy, 0]),
          a: { a: 0, k: [0, 0, 0] },
          s: makeAnimatedKeyframes(ip, inEnd, [88, 88, 100], [sc, sc, 100]),
        },
        shapes: [
          {
            ty: 'rc',
            d: 1,
            s: { a: 0, k: [bw, bh] },
            p: { a: 0, k: [0, 0] },
            r: { a: 0, k: 22 },
            nm: 'Card Frame',
          },
          {
            ty: 'fl',
            c: { a: 0, k: hexToLottieRgba(ov.accentColor || '#818cf8') },
            o: { a: 0, k: 24 },
            r: 1,
            nm: 'Fill',
          },
        ],
        ip,
        op,
        st: ip,
        bm: 0,
      });
    }
  }

  // Background solid shape layer at bottom of stack
  const bgCol = slide?.background?.color || '#09090d';
  layers.push({
    ddd: 0,
    ind: ind++,
    ty: 1,
    nm: 'Background Canvas',
    sr: 1,
    ks: {
      o: { a: 0, k: 100 },
      r: { a: 0, k: 0 },
      p: { a: 0, k: [width / 2, height / 2, 0] },
      a: { a: 0, k: [width / 2, height / 2, 0] },
      s: { a: 0, k: [100, 100, 100] },
    },
    sc: bgCol,
    sw: width,
    sh: height,
    ip: 0,
    op: totalFrames,
    st: 0,
    bm: 0,
  });

  return {
    v: '5.9.0',
    fr: fps,
    ip: 0,
    op: totalFrames,
    w: width,
    h: height,
    nm: name,
    ddd: 0,
    assets: [],
    fonts: {
      list: Array.from(fontsUsed).map((f) => ({
        fName: f,
        fFamily: f,
        fStyle: 'Bold',
        ascent: 75,
      })),
    },
    layers,
  };
}

export function exportLottieJsonBlob(slide, opts = {}) {
  const payload = buildLottieJsonFromSlide(slide, opts);
  return new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
}
