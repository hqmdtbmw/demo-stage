import * as THREE from 'three';
import db from '../data/db.json';
import { BROWSER_STYLES, SCREENSHOT_STYLES } from '../data/shotsPresets';
import { evaluateAnimationTrack } from './easing';
import { buildScreenCanvas, extractPaletteFromSource } from './proceduralTextures';
import { drawZoomedScreenCanvas, evaluateScreenZoom } from './screenZoomEngine';
import { getResolvedVaultUrlSync } from './storageEngine';
import { computeHandheldOffset } from './dopCameraPresets';
import { SpaceType3DController } from './spaceType3D';

const DEVICE_SPECS = Object.fromEntries(db.devices.map((d) => [d.id, d]));
const ENV_SPECS = Object.fromEntries(db.environments.map((e) => [e.id, e]));
const SHADOW_SPECS = Object.fromEntries([
  ['none', { id: 'none', opacity: 0, offsetX: 0, offsetY: 0, floor: false }],
  ...db.shadowPresets.map((s) => [s.id, s]),
  ['spread', { id: 'spread', opacity: 0.46, offsetX: 0.0, offsetY: -0.28, floor: false }],
  ['hug', { id: 'hug', opacity: 0.56, offsetX: 0.0, offsetY: -0.14, floor: false }],
]);
const SCREENSHOT_STYLE_MAP = Object.fromEntries(SCREENSHOT_STYLES.map((s) => [s.id, s]));
const BROWSER_STYLE_MAP = Object.fromEntries(BROWSER_STYLES.map((s) => [s.id, s]));

function createBrowserChromeTexture(styleId, urlText = 'lvnrotate.app') {
  const st = BROWSER_STYLE_MAP[styleId] || BROWSER_STYLE_MAP['safari-light'];
  const c = document.createElement('canvas');
  c.width = 1200;
  c.height = 96;
  const ctx = c.getContext('2d');

  ctx.fillStyle = st.dark ? '#1f1f24' : '#f4f4f6';
  ctx.fillRect(0, 0, 1200, 96);

  // Subtle bottom hairline
  ctx.fillStyle = st.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)';
  ctx.fillRect(0, 93, 1200, 3);

  // Traffic lights
  const dots = ['#ff5f57', '#febc2e', '#28c840'];
  dots.forEach((col, i) => {
    ctx.beginPath();
    ctx.arc(38 + i * 32, 48, 10, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
  });

  if (st.chrome === 'chrome') {
    // Active tab shape
    ctx.fillStyle = st.dark ? '#2d2d35' : '#ffffff';
    ctx.beginPath();
    ctx.roundRect(148, 18, 260, 64, [16, 16, 0, 0]);
    ctx.fill();
    ctx.fillStyle = st.dark ? '#e4e4ec' : '#18181b';
    ctx.font = '600 22px Inter, sans-serif';
    ctx.fillText((urlText || 'DemoPage').slice(0, 22), 174, 58);

    // URL pill on right
    ctx.fillStyle = st.dark ? '#121216' : '#e4e4e7';
    ctx.beginPath();
    ctx.roundRect(434, 24, 580, 48, 24);
    ctx.fill();
    ctx.fillStyle = st.dark ? '#a1a1aa' : '#52525b';
    ctx.font = '500 22px Inter, sans-serif';
    ctx.fillText(urlText || 'https://lvnrotate.studio', 464, 56);
  } else if (st.chrome === 'arc') {
    // Arc sleek centered borderless pill
    ctx.fillStyle = st.dark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.06)';
    ctx.beginPath();
    ctx.roundRect(300, 22, 600, 52, 26);
    ctx.fill();
    ctx.fillStyle = st.dark ? '#f4f4f6' : '#18181b';
    ctx.textAlign = 'center';
    ctx.font = '600 23px Inter, sans-serif';
    ctx.fillText(urlText || 'lvnrotate.studio', 600, 56);
  } else {
    // Safari crisp centered bar + nav arrows
    ctx.fillStyle = st.dark ? '#71717a' : '#71717a';
    ctx.font = '600 28px Inter, sans-serif';
    ctx.fillText('‹   ›', 150, 58);

    ctx.fillStyle = st.dark ? '#121215' : '#ffffff';
    ctx.beginPath();
    ctx.roundRect(310, 22, 580, 52, 16);
    ctx.fill();
    ctx.strokeStyle = st.dark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = st.dark ? '#d4d4dc' : '#27272a';
    ctx.textAlign = 'center';
    ctx.font = '500 22px Inter, sans-serif';
    ctx.fillText(urlText || 'lvnrotate.studio', 600, 56);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function evaluateDevicePose(dev, time) {
  const basePose = {
    x: dev.position?.x || 0,
    y: dev.position?.y || 0,
    z: dev.position?.z || 0,
    rx: dev.rotation?.x || 0,
    ry: dev.rotation?.y || 0,
    rz: dev.rotation?.z || 0,
    sx: dev.scale?.x ?? 1,
    sy: dev.scale?.y ?? 1,
    sz: dev.scale?.z ?? 1,
    lidAngle: dev.lidAngle ?? 108,
  };
  return evaluateAnimationTrack(basePose, dev.animations || [], time);
}

function createRoundedRectShape(width, height, radius) {
  const s = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  const r = Math.min(radius, width / 2 - 0.002, height / 2 - 0.002);
  s.moveTo(x + r, y);
  s.lineTo(x + width - r, y);
  s.quadraticCurveTo(x + width, y, x + width, y + r);
  s.lineTo(x + width, y + height - r);
  s.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  s.lineTo(x + r, y + height);
  s.quadraticCurveTo(x, y + height, x, y + height - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

function createNormalizedScreenGeometry(width, height, radius) {
  const shape = createRoundedRectShape(width, height, radius);
  const geom = new THREE.ShapeGeometry(shape, 18);
  const pos = geom.attributes.position;
  const uv = geom.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const px = pos.getX(i);
    const py = pos.getY(i);
    uv.setXY(i, (px + width / 2) / width, (py + height / 2) / height);
  }
  uv.needsUpdate = true;
  return geom;
}

function makeSoftShadowTexture(isStanding = false, isDiagonal = false) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  if (isStanding) {
    const g = ctx.createRadialGradient(256, 256, 12, 256, 256, 235);
    g.addColorStop(0, 'rgba(0,0,0,0.72)');
    g.addColorStop(0.35, 'rgba(0,0,0,0.34)');
    g.addColorStop(0.7, 'rgba(0,0,0,0.09)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
  } else {
    ctx.save();
    if (isDiagonal) {
      ctx.translate(256, 256);
      ctx.rotate(-0.28);
      ctx.translate(-256, -256);
    }
    const g = ctx.createRadialGradient(246, 256, 36, 266, 256, 240);
    g.addColorStop(0, 'rgba(0,0,0,0.68)');
    g.addColorStop(0.42, 'rgba(0,0,0,0.34)');
    g.addColorStop(0.72, 'rgba(0,0,0,0.11)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 512, 512);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creates a procedural softbox studio reflection map via PMREMGenerator.
 */
function buildProceduralEnvMap(renderer, envPresetId = 'legacy', rotationDeg = 0, customSpec = null) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const envScene = new THREE.Scene();

  if (envPresetId === 'firstbank-cinema') {
    // Exact 5-Strip FirstBank Cinema Softbox Studio Dome (Sapphire Titanium + Heritage Gold Bounce!)
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext('2d');
    const bg = ctx.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0.0, '#F5F9FF');
    bg.addColorStop(0.38, '#D7E6FA');
    bg.addColorStop(0.56, '#1E3C72');
    bg.addColorStop(1.0, '#04122B');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1024, 512);

    ctx.fillStyle = 'rgba(255,255,255,0.98)'; ctx.fillRect(110, 34, 340, 74);
    ctx.fillStyle = 'rgba(255,255,255,0.96)'; ctx.fillRect(670, 56, 220, 62);
    ctx.fillStyle = 'rgba(176,214,255,0.85)'; ctx.fillRect(42, 165, 130, 160);
    ctx.fillStyle = 'rgba(246,184,0,0.90)';   ctx.fillRect(460, 215, 195, 48);
    ctx.fillStyle = 'rgba(255,214,70,0.68)';  ctx.fillRect(875, 210, 105, 86);

    const domeTex = new THREE.CanvasTexture(c);
    domeTex.colorSpace = THREE.SRGBColorSpace;
    domeTex.wrapS = THREE.RepeatWrapping;
    domeTex.offset.x = (rotationDeg % 360) / 360;
    const domeMat = new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide });
    const dome = new THREE.Mesh(new THREE.SphereGeometry(24, 36, 18), domeMat);
    envScene.add(dome);
    const rt = pmrem.fromScene(envScene, 0.028);
    dome.geometry.dispose();
    domeMat.dispose();
    domeTex.dispose();
    pmrem.dispose();
    return rt;
  }

  const spec = customSpec || ENV_SPECS[envPresetId] || ENV_SPECS.legacy;

  // Gradient sky dome
  const domeCanvas = document.createElement('canvas');
  domeCanvas.width = 512;
  domeCanvas.height = 256;
  const ctx = domeCanvas.getContext('2d');
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, spec.top);
  g.addColorStop(0.5, spec.mid);
  g.addColorStop(1, spec.bot);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 256);

  // Softbox studio light strips for crisp metallic specular edge highlights
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.fillRect(58, 28, 128, 42);
  ctx.fillRect(320, 44, 110, 34);
  ctx.fillStyle = spec.rim;
  ctx.globalAlpha = 0.72;
  ctx.fillRect(195, 110, 96, 28);
  ctx.globalAlpha = 1;

  const domeTex = new THREE.CanvasTexture(domeCanvas);
  domeTex.colorSpace = THREE.SRGBColorSpace;
  domeTex.wrapS = THREE.RepeatWrapping;
  domeTex.offset.x = ((rotationDeg % 360) / 360);

  const domeMat = new THREE.MeshBasicMaterial({ map: domeTex, side: THREE.BackSide });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(20, 32, 16), domeMat);
  envScene.add(dome);

  const rt = pmrem.fromScene(envScene, 0.035);
  dome.geometry.dispose();
  domeMat.dispose();
  domeTex.dispose();
  pmrem.dispose();
  return rt;
}

function isLightColor(hex) {
  const c = new THREE.Color(hex || '#1d1d1f');
  const lum = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  return lum > 0.65;
}

/**
 * Constructs a rich sculpted 3D device rig (body, bezel, screen, buttons, rear camera / laptop hinge / watch strap / monitor stand).
 */
function buildDeviceRig(deviceSpec, devState, screenTexture) {
  const caseColor = devState.caseColor;
  const reflectionIntensity = devState.reflectionIntensity ?? 0.12;
  const root = new THREE.Group();
  root.userData.deviceId = deviceSpec.id;

  const lightBody = isLightColor(caseColor);
  const bodyColor = new THREE.Color(caseColor || deviceSpec.defaultColor || '#1d1d1f');

  const isSapphireGold = Boolean(devState.goldChamfer) || (devState.caseColor || '').toLowerCase() === '#182a4d';
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: bodyColor,
    metalness: deviceSpec.glass ? 0.1 : isSapphireGold ? 0.90 : lightBody ? 0.28 : 0.78,
    roughness: deviceSpec.glass ? 0.08 : isSapphireGold ? 0.17 : lightBody ? 0.34 : 0.22,
    clearcoat: deviceSpec.glass ? 1.0 : isSapphireGold ? 0.88 : 0.55,
    clearcoatRoughness: isSapphireGold ? 0.06 : 0.14,
    envMapIntensity: isSapphireGold ? 1.65 : 1.0,
    transparent: Boolean(deviceSpec.glass),
    opacity: deviceSpec.glass ? 0.52 : 1.0,
  });

  const darkTrimMat = new THREE.MeshStandardMaterial({
    color: 0x0b0b0d,
    metalness: 0.25,
    roughness: 0.35,
  });

  const metalAccentMat = new THREE.MeshStandardMaterial({
    color: isSapphireGold ? new THREE.Color('#273E6B') : bodyColor.clone().multiplyScalar(1.12),
    metalness: 0.92,
    roughness: 0.16,
  });

  const goldTrimMat = isSapphireGold
    ? new THREE.MeshPhysicalMaterial({
        color: new THREE.Color('#E8BA3C'),
        metalness: 0.96,
        roughness: 0.14,
        clearcoat: 0.9,
        envMapIntensity: 1.75,
      })
    : null;

  // Bit-Exact True-Color Screen Material (toneMapped: false so pure #FFFFFF & brand hexes NEVER wash out!)
  const screenMat = new THREE.MeshBasicMaterial({
    map: screenTexture,
    toneMapped: false,
  });

  const refl = typeof reflectionIntensity === 'number' ? reflectionIntensity : 0;
  let glareMat;
  let glintTex = null;
  if (isSapphireGold) {
    // Diagonal liquid glass specular sweep (zero artificial milky wash!)
    const gc = document.createElement('canvas');
    gc.width = 256;
    gc.height = 512;
    const gctx = gc.getContext('2d');
    const gg = gctx.createLinearGradient(0, 0, 256, 512);
    gg.addColorStop(0.0, 'rgba(255,255,255,0)');
    gg.addColorStop(0.40, 'rgba(255,255,255,0)');
    gg.addColorStop(0.50, 'rgba(255,255,255,0.22)');
    gg.addColorStop(0.56, 'rgba(255,224,120,0.09)');
    gg.addColorStop(0.65, 'rgba(255,255,255,0)');
    gg.addColorStop(1.0, 'rgba(255,255,255,0)');
    gctx.fillStyle = gg;
    gctx.fillRect(0, 0, 256, 512);
    glintTex = new THREE.CanvasTexture(gc);
    glintTex.colorSpace = THREE.SRGBColorSpace;
    glareMat = new THREE.MeshBasicMaterial({
      map: glintTex,
      transparent: true,
      opacity: Math.max(0.18, Math.min(0.42, refl)),
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
  } else {
    glareMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: Math.max(0, Math.min(0.42, refl * 0.85)),
      roughness: 0.04,
      metalness: 0.04,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      depthWrite: false,
    });
  }
  glareMat.visible = refl > 0.005;

  const w = deviceSpec.bodyW;
  const h = deviceSpec.bodyH;
  const d = deviceSpec.bodyD;
  const r = deviceSpec.isScreenshot
    ? Math.max(0.02, ((devState.borderRadius ?? 20) / 48) * 0.58)
    : deviceSpec.corner;
  const bezel = deviceSpec.bezel;

  let lidPivot = null;
  let screenMesh = null;

  if (deviceSpec.isScreenshot) {
    // DemoPage Adaptive Screenshot Frame with 10 Glass / Liquid / Metal / Bezel / Inset / Border Styles!
    const st = SCREENSHOT_STYLE_MAP[devState.screenshotStyle] || SCREENSHOT_STYLE_MAP.default;
    const pad = st.pad || 0;
    const outerW = w + pad * 2;
    const outerH = h + pad * 2;
    const outerR = r + pad * 0.65;

    if (pad > 0) {
      const outerShape = createRoundedRectShape(outerW, outerH, outerR);
      const outerGeom = new THREE.ExtrudeGeometry(outerShape, {
        depth: 0.09,
        bevelEnabled: true,
        bevelThickness: st.liquid ? 0.045 : 0.02,
        bevelSize: st.liquid ? 0.035 : 0.015,
        bevelSegments: 5,
        curveSegments: 24,
      });
      outerGeom.center();

      const isGlass = st.id.includes('glass');
      const outerMat = new THREE.MeshPhysicalMaterial({
        color: st.metallic
          ? new THREE.Color('#c8ced8')
          : st.id === 'inset-light' || st.id === 'border'
            ? new THREE.Color('#f4f4f6')
            : st.id === 'inset-dark' || st.id === 'bezel'
              ? new THREE.Color('#121216')
              : st.id === 'glass-dark'
                ? new THREE.Color('#18181f')
                : new THREE.Color('#ffffff'),
        metalness: st.metallic ? 0.92 : isGlass ? 0.08 : 0.25,
        roughness: st.liquid ? 0.04 : st.metallic ? 0.14 : isGlass ? 0.12 : 0.3,
        clearcoat: st.liquid || isGlass ? 1.0 : 0.4,
        clearcoatRoughness: 0.06,
        transparent: isGlass,
        opacity: st.id === 'outline-glass' ? 0.26 : st.id === 'glass-dark' ? 0.56 : isGlass ? 0.36 : 1.0,
      });
      const outerMesh = new THREE.Mesh(outerGeom, outerMat);
      outerMesh.position.z = -0.02;
      root.add(outerMesh);
    }

    // Main screenshot slab
    const slabShape = createRoundedRectShape(w, h, r);
    const slabGeom = new THREE.ExtrudeGeometry(slabShape, {
      depth: 0.07,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.012,
      bevelSegments: 3,
      curveSegments: 24,
    });
    slabGeom.center();
    const slabMesh = new THREE.Mesh(slabGeom, darkTrimMat);
    slabMesh.position.z = 0.01;
    root.add(slabMesh);

    const screenGeom = createNormalizedScreenGeometry(w - 0.02, h - 0.02, Math.max(0.015, r - 0.01));
    screenMesh = new THREE.Mesh(screenGeom, screenMat);
    screenMesh.position.z = 0.068;
    root.add(screenMesh);

    const glareMesh = new THREE.Mesh(screenGeom.clone(), glareMat);
    glareMesh.position.z = 0.074;
    root.add(glareMesh);

    return { root, lidPivot, screenMesh, bodyMat, screenMat, glareMat };
  }

  if (deviceSpec.isBrowser) {
    // DemoPage Safari / Chrome / Arc Light & Dark 3D Browser Window with Live URL Bar!
    const bStyle = BROWSER_STYLE_MAP[devState.browserStyle] || BROWSER_STYLE_MAP['safari-light'];
    const chromeH = 0.44 * (devState.windowScale || 1.0);
    const outerShape = createRoundedRectShape(w, h, r);
    const outerGeom = new THREE.ExtrudeGeometry(outerShape, {
      depth: d,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.02,
      bevelSegments: 4,
      curveSegments: 20,
    });
    outerGeom.center();
    const chromeBodyMat = new THREE.MeshPhysicalMaterial({
      color: bStyle.dark ? new THREE.Color('#1d1d22') : new THREE.Color('#f4f4f6'),
      metalness: 0.15,
      roughness: 0.28,
      clearcoat: 0.5,
    });
    root.add(new THREE.Mesh(outerGeom, chromeBodyMat));

    const frontZ = d / 2 + 0.029;
    const headerTex = createBrowserChromeTexture(devState.browserStyle, devState.browserUrl || 'lvnrotate.studio');
    const headerGeom = createNormalizedScreenGeometry(w - 0.04, chromeH, 0.04);
    const headerMesh = new THREE.Mesh(
      headerGeom,
      new THREE.MeshBasicMaterial({ map: headerTex })
    );
    headerMesh.position.set(0, h / 2 - chromeH / 2 - 0.02, frontZ);
    root.add(headerMesh);

    const sh = Math.max(0.6, h - chromeH - 0.06);
    const screenGeom = createNormalizedScreenGeometry(w - 0.04, sh, 0.04);
    screenMesh = new THREE.Mesh(screenGeom, screenMat);
    screenMesh.position.set(0, -chromeH / 2, frontZ + 0.002);
    root.add(screenMesh);

    const glareMesh = new THREE.Mesh(screenGeom.clone(), glareMat);
    glareMesh.position.set(0, -chromeH / 2, frontZ + 0.008);
    root.add(glareMesh);

    return { root, lidPivot, screenMesh, bodyMat: chromeBodyMat, screenMat, glareMat };
  }

  if (deviceSpec.type === 'Laptop') {
    // 1. Sculpted Laptop Base Deck
    const baseDepth = h * 0.96;
    const baseThick = 0.16;
    const baseShape = createRoundedRectShape(w, baseDepth, r);
    const baseGeom = new THREE.ExtrudeGeometry(baseShape, {
      depth: baseThick,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.03,
      bevelSegments: 4,
    });
    baseGeom.center();
    const baseMesh = new THREE.Mesh(baseGeom, bodyMat);
    baseMesh.rotation.x = Math.PI / 2;
    baseMesh.position.set(0, -h * 0.48, baseDepth * 0.45);
    root.add(baseMesh);

    // Recessed Keyboard Deck
    const kbGeom = new THREE.BoxGeometry(w * 0.82, 0.02, baseDepth * 0.44);
    const kbMesh = new THREE.Mesh(kbGeom, darkTrimMat);
    kbMesh.position.set(0, -h * 0.48 + baseThick / 2 + 0.025, baseDepth * 0.34);
    root.add(kbMesh);

    // Individual key row subtle highlights
    const keyRowMat = new THREE.MeshStandardMaterial({ color: 0x18181c, roughness: 0.55, metalness: 0.1 });
    for (let row = 0; row < 5; row++) {
      const rowBar = new THREE.Mesh(new THREE.BoxGeometry(w * 0.78, 0.018, baseDepth * 0.058), keyRowMat);
      rowBar.position.set(0, -h * 0.48 + baseThick / 2 + 0.036, baseDepth * (0.19 + row * 0.075));
      root.add(rowBar);
    }

    // Trackpad
    const tpGeom = new THREE.BoxGeometry(w * 0.34, 0.012, baseDepth * 0.25);
    const tpMat = new THREE.MeshStandardMaterial({
      color: bodyColor.clone().multiplyScalar(0.88),
      metalness: 0.5,
      roughness: 0.26,
    });
    const tpMesh = new THREE.Mesh(tpGeom, tpMat);
    tpMesh.position.set(0, -h * 0.48 + baseThick / 2 + 0.026, baseDepth * 0.72);
    root.add(tpMesh);

    // Hinge cylinder
    const hingeMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, w * 0.72, 20),
      darkTrimMat
    );
    hingeMesh.rotation.z = Math.PI / 2;
    hingeMesh.position.set(0, -h * 0.48 + baseThick * 0.55, 0.02);
    root.add(hingeMesh);

    // 2. Hinged Lid Group (rotates around hinge at bottom of screen!)
    lidPivot = new THREE.Group();
    lidPivot.position.set(0, -h * 0.48 + baseThick * 0.55, 0.0);
    root.add(lidPivot);

    const lidShape = createRoundedRectShape(w, h, r);
    const lidGeom = new THREE.ExtrudeGeometry(lidShape, {
      depth: d,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.025,
      bevelSegments: 4,
    });
    lidGeom.center();
    const lidBody = new THREE.Mesh(lidGeom, bodyMat);
    lidBody.position.set(0, h / 2, 0);
    lidPivot.add(lidBody);

    // Black front glass frame
    const bezelGeom = createNormalizedScreenGeometry(w - 0.08, h - 0.08, Math.max(0.05, r - 0.04));
    const bezelMesh = new THREE.Mesh(bezelGeom, darkTrimMat);
    bezelMesh.position.set(0, h / 2, d / 2 + 0.027);
    lidPivot.add(bezelMesh);

    // Screen plane
    const sw = w - bezel * 2;
    const sh = h - bezel * 2.1;
    const screenGeom = createNormalizedScreenGeometry(sw, sh, 0.06);
    screenMesh = new THREE.Mesh(screenGeom, screenMat);
    screenMesh.position.set(0, h / 2 + 0.02, d / 2 + 0.031);
    lidPivot.add(screenMesh);

    const glareMesh = new THREE.Mesh(screenGeom.clone(), glareMat);
    glareMesh.position.set(0, h / 2 + 0.02, d / 2 + 0.035);
    lidPivot.add(glareMesh);

    // Webcam notch
    if (deviceSpec.notch === 'laptop') {
      const notchMesh = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.14, 0.015), darkTrimMat);
      notchMesh.position.set(0, h - bezel - 0.04, d / 2 + 0.036);
      lidPivot.add(notchMesh);
    }

    // Back lid subtle studio emblem
    const emblem = new THREE.Mesh(
      new THREE.RingGeometry(0.18, 0.28, 32),
      new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.9, roughness: 0.15, opacity: 0.35, transparent: true })
    );
    emblem.rotation.y = Math.PI;
    emblem.position.set(0, h / 2, -d / 2 - 0.028);
    lidPivot.add(emblem);
  } else {
    // Phones, Tablets, Monitors, Watches, Browser, Universal
    const outerShape = deviceSpec.round
      ? (() => {
          const cs = new THREE.Shape();
          cs.absarc(0, 0, w / 2, 0, Math.PI * 2, false);
          return cs;
        })()
      : createRoundedRectShape(w, h, r);

    const bodyGeom = new THREE.ExtrudeGeometry(outerShape, {
      depth: d,
      bevelEnabled: true,
      bevelThickness: Math.min(0.055, d * 0.24),
      bevelSize: Math.min(0.045, d * 0.18),
      bevelSegments: 6,
      curveSegments: 24,
    });
    bodyGeom.center();
    const bodyMesh = new THREE.Mesh(bodyGeom, bodyMat);
    root.add(bodyMesh);

    const frontZ = d / 2 + Math.min(0.055, d * 0.24) + 0.004;

    // Front glass bezel plate
    const glassW = w - 0.05;
    const glassH = h - 0.05;
    const glassR = Math.max(0.04, r - 0.03);
    const glassGeom = deviceSpec.round
      ? new THREE.CircleGeometry(glassW / 2, 48)
      : createNormalizedScreenGeometry(glassW, glassH, glassR);
    const glassMesh = new THREE.Mesh(glassGeom, darkTrimMat);
    glassMesh.position.set(0, 0, frontZ);
    root.add(glassMesh);

    // Active screen area
    const chinOffset = deviceSpec.chin ? 0.34 : 0;
    const browserTop = deviceSpec.notch === 'browser' ? 0.28 : 0;
    const sw = w - bezel * 2;
    const sh = h - bezel * 2 - chinOffset - browserTop;
    const sr = deviceSpec.round ? sw / 2 : Math.max(0.03, r - bezel * 0.75);

    const screenGeom = deviceSpec.round
      ? new THREE.CircleGeometry(sw / 2, 48)
      : createNormalizedScreenGeometry(sw, sh, sr);
    screenMesh = new THREE.Mesh(screenGeom, screenMat);
    screenMesh.position.set(0, (chinOffset - browserTop) / 2, frontZ + 0.005);
    root.add(screenMesh);

    const glareMesh = new THREE.Mesh(screenGeom.clone(), glareMat);
    glareMesh.position.set(0, (chinOffset - browserTop) / 2, frontZ + 0.01);
    root.add(glareMesh);

    // iMac Color Chin
    if (deviceSpec.chin) {
      const chinMesh = new THREE.Mesh(
        createNormalizedScreenGeometry(w - 0.05, chinOffset + 0.06, 0.08),
        bodyMat
      );
      chinMesh.position.set(0, -h / 2 + (chinOffset + 0.06) / 2 + 0.02, frontZ + 0.006);
      root.add(chinMesh);
    }

    // Safari Browser traffic light chrome bar
    if (deviceSpec.notch === 'browser') {
      const dotColors = [0xff5f57, 0xfebc2e, 0x28c840];
      dotColors.forEach((col, i) => {
        const dot = new THREE.Mesh(
          new THREE.CircleGeometry(0.055, 16),
          new THREE.MeshBasicMaterial({ color: col })
        );
        dot.position.set(-w / 2 + 0.26 + i * 0.17, h / 2 - 0.16, frontZ + 0.012);
        root.add(dot);
      });
      const urlPill = new THREE.Mesh(
        createNormalizedScreenGeometry(w * 0.38, 0.14, 0.07),
        new THREE.MeshBasicMaterial({ color: 0x2d2d34 })
      );
      urlPill.position.set(0, h / 2 - 0.16, frontZ + 0.012);
      root.add(urlPill);
    }

    // Dynamic Island / Punch Hole
    if (deviceSpec.notch === 'island') {
      const island = new THREE.Mesh(
        createNormalizedScreenGeometry(0.62, 0.17, 0.085),
        new THREE.MeshBasicMaterial({ color: 0x050507 })
      );
      island.position.set(0, h / 2 - bezel - 0.18, frontZ + 0.013);
      root.add(island);

      const camLens = new THREE.Mesh(
        new THREE.CircleGeometry(0.048, 20),
        new THREE.MeshPhysicalMaterial({ color: 0x162447, metalness: 0.85, roughness: 0.1, clearcoat: 1 })
      );
      camLens.position.set(0.18, h / 2 - bezel - 0.18, frontZ + 0.016);
      root.add(camLens);
    } else if (deviceSpec.notch === 'punch') {
      const punch = new THREE.Mesh(
        new THREE.CircleGeometry(0.06, 20),
        new THREE.MeshBasicMaterial({ color: 0x050507 })
      );
      punch.position.set(0, h / 2 - bezel - 0.16, frontZ + 0.013);
      root.add(punch);
    }

    // Phone side buttons + optional Heritage Gold micro-chamfer rim & Action Button!
    if (deviceSpec.type === 'Phone') {
      if (goldTrimMat) {
        const rimGeom = new THREE.ExtrudeGeometry(
          createRoundedRectShape(w + 0.016, h + 0.016, r + 0.008),
          { depth: 0.022, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3, curveSegments: 24 }
        );
        rimGeom.center();
        const rimMesh = new THREE.Mesh(rimGeom, goldTrimMat);
        rimMesh.position.z = d / 2 + 0.024;
        root.add(rimMesh);

        const goldActionBtn = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.22, 0.09), goldTrimMat);
        goldActionBtn.position.set(-w / 2 - 0.045, 1.24, 0);
        root.add(goldActionBtn);
      }

      const pwrBtn = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.56, 0.09), metalAccentMat);
      pwrBtn.position.set(w / 2 + 0.04, 0.55, 0);
      root.add(pwrBtn);

      const vol1 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.34, 0.09), metalAccentMat);
      vol1.position.set(-w / 2 - 0.04, 0.82, 0);
      root.add(vol1);

      const vol2 = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.34, 0.09), metalAccentMat);
      vol2.position.set(-w / 2 - 0.04, 0.36, 0);
      root.add(vol2);

      // Rear camera module
      const camBumpShape = createRoundedRectShape(0.95, 0.95, 0.22);
      const camBumpGeom = new THREE.ExtrudeGeometry(camBumpShape, {
        depth: 0.08,
        bevelEnabled: true,
        bevelThickness: 0.02,
        bevelSize: 0.02,
        bevelSegments: 3,
      });
      camBumpGeom.center();
      const camBump = new THREE.Mesh(camBumpGeom, bodyMat);
      camBump.position.set(w / 2 - 0.62, h / 2 - 0.64, -d / 2 - 0.06);
      root.add(camBump);

      const lensCoords = [
        [-0.22, 0.22],
        [-0.22, -0.22],
        [0.22, 0.0],
      ];
      const ringMat = new THREE.MeshStandardMaterial({ color: 0x111115, metalness: 0.9, roughness: 0.18 });
      const glassLensMat = new THREE.MeshPhysicalMaterial({
        color: 0x0e1a2b,
        metalness: 0.5,
        roughness: 0.06,
        clearcoat: 1,
      });
      lensCoords.forEach(([lx, ly]) => {
        const ring = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.06, 24), ringMat);
        ring.rotation.x = Math.PI / 2;
        ring.position.set(w / 2 - 0.62 + lx, h / 2 - 0.64 + ly, -d / 2 - 0.11);
        root.add(ring);

        const lGlass = new THREE.Mesh(new THREE.CircleGeometry(0.13, 24), glassLensMat);
        lGlass.rotation.y = Math.PI;
        lGlass.position.set(w / 2 - 0.62 + lx, h / 2 - 0.64 + ly, -d / 2 - 0.145);
        root.add(lGlass);
      });
    }

    // Monitor Stand
    if (deviceSpec.stand) {
      const neck = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.85, 0.14), metalAccentMat);
      neck.position.set(0, -h / 2 - 0.55, -0.35);
      neck.rotation.x = 0.14;
      root.add(neck);

      const foot = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.09, 1.35), metalAccentMat);
      foot.position.set(0, -h / 2 - 1.44, -0.1);
      root.add(foot);
    }

    // Watch Straps + Digital Crown
    if (deviceSpec.strap) {
      const strapMat = new THREE.MeshStandardMaterial({
        color: 0x26262b,
        roughness: 0.72,
        metalness: 0.08,
      });
      const topStrap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 1.35, 0.16), strapMat);
      topStrap.position.set(0, h / 2 + 0.58, -0.05);
      root.add(topStrap);

      const botStrap = new THREE.Mesh(new THREE.BoxGeometry(w * 0.62, 1.35, 0.16), strapMat);
      botStrap.position.set(0, -h / 2 - 0.58, -0.05);
      root.add(botStrap);

      const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.22, 20), metalAccentMat);
      crown.rotation.z = Math.PI / 2;
      crown.position.set(w / 2 + 0.12, 0.35, 0);
      root.add(crown);

      const actionBtn = new THREE.Mesh(
        new THREE.BoxGeometry(0.08, 0.42, 0.16),
        new THREE.MeshStandardMaterial({ color: 0xe55a2b, roughness: 0.35, metalness: 0.3 })
      );
      actionBtn.position.set(-w / 2 - 0.06, 0.0, 0);
      root.add(actionBtn);
    }
  }

  return { root, lidPivot, screenMesh, bodyMat, screenMat, glareMat };
}

export class LvnRotate3DEngine {
  constructor() {
    this.renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
      powerPreference: 'high-performance',
    });
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.setClearColor(0x000000, 0);

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 120);
    this.camera.position.set(0, 0, 9.6);

    // Studio three-point lighting
    this.ambient = new THREE.AmbientLight(0xffffff, 0.65);
    this.scene.add(this.ambient);

    this.keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    this.keyLight.position.set(6, 9, 10);
    this.scene.add(this.keyLight);

    this.fillLight = new THREE.DirectionalLight(0xdbeafe, 0.72);
    this.fillLight.position.set(-8, 3, 6);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight(0xffffff, 0.85);
    this.rimLight.position.set(0, 6, -9);
    this.scene.add(this.rimLight);

    this.stageGroup = new THREE.Group();
    this.scene.add(this.stageGroup);

    this.envRenderTarget = null;
    this.envKey = '';

    this.deviceEntries = new Map(); // uid -> { rig, shadowMesh, specKey, textureKey, mediaEl }
    this.zoomCanvasMap = new Map(); // uid -> { canvas, texture }
    this.glbCache = new Map(); // url -> { loading, scene }
    this.shadowTexFlat = makeSoftShadowTexture(false, false);
    this.shadowTexStanding = makeSoftShadowTexture(true, false);
    this.shadowTexDiagonal = makeSoftShadowTexture(false, true);

    // Cinema Studio Floor Reflection Plane (visible when sceneStyle === 'reflection')
    const floorGeom = new THREE.PlaneGeometry(26, 26);
    const floorCanvas = document.createElement('canvas');
    floorCanvas.width = 512;
    floorCanvas.height = 512;
    const fctx = floorCanvas.getContext('2d');
    const fg = fctx.createRadialGradient(256, 256, 18, 256, 256, 245);
    fg.addColorStop(0, 'rgba(255,255,255,0.22)');
    fg.addColorStop(0.55, 'rgba(255,255,255,0.08)');
    fg.addColorStop(1, 'rgba(255,255,255,0)');
    fctx.fillStyle = fg;
    fctx.fillRect(0, 0, 512, 512);
    this.floorTex = new THREE.CanvasTexture(floorCanvas);
    this.floorMat = new THREE.MeshPhysicalMaterial({
      color: 0x16161c,
      metalness: 0.72,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      transparent: true,
      opacity: 0.65,
      alphaMap: this.floorTex,
      depthWrite: false,
    });
    this.floorMesh = new THREE.Mesh(floorGeom, this.floorMat);
    this.floorMesh.rotation.x = -Math.PI / 2;
    this.floorMesh.position.y = -2.35;
    this.floorMesh.visible = false;
    this.stageGroup.add(this.floorMesh);

    this.spaceType3D = new SpaceType3DController(this.stageGroup);

    this.raycaster = new THREE.Raycaster();
    this.width = 800;
    this.height = 600;
    this.renderer.setSize(this.width, this.height, false);
  }

  get canvas() {
    return this.renderer.domElement;
  }

  syncEnvironment(envConfig, project, mediaCache) {
    const mode = envConfig?.mode || 'preset';
    const presetId = envConfig?.presetId || 'legacy';
    const rot = Math.round(envConfig?.rotation || 0);

    let customSpec = null;
    let screenTintKey = '';
    if (mode === 'screens' && project?.devices?.[0]) {
      const dev = project.devices[0];
      let srcEl = null;
      for (const [k, v] of mediaCache.entries()) {
        if (dev.customScreenUrl && k === dev.customScreenUrl) {
          srcEl = v.element;
          break;
        }
        if (!dev.customScreenUrl && k.startsWith(`proc:${dev.screenPreset || 'placeholder'}:`)) {
          srcEl = v.element;
          break;
        }
      }
      const pal = extractPaletteFromSource(srcEl);
      const primary = pal[2]?.bg || '#129e69';
      const deep = pal[1]?.bg || '#111827';
      const light = pal[0]?.bg || '#f4f4f6';
      customSpec = { top: light, mid: primary, bot: deep, key: light, rim: primary };
      screenTintKey = `${primary}:${deep}`;
      this.rimLight.color.set(primary);
    } else {
      const sp = ENV_SPECS[presetId] || ENV_SPECS.legacy;
      this.rimLight.color.set(sp.rim || '#ffffff');
    }

    const key = `${mode}:${presetId}:${rot}:${screenTintKey}`;
    if (key !== this.envKey) {
      if (this.envRenderTarget) this.envRenderTarget.dispose();
      this.envRenderTarget = buildProceduralEnvMap(this.renderer, presetId, rot, customSpec);
      this.scene.environment = this.envRenderTarget.texture;
      this.envKey = key;
    }
    const intensity = typeof envConfig?.intensity === 'number' ? envConfig.intensity : 1.0;
    this.scene.environmentIntensity = Math.max(0.05, intensity);
    this.keyLight.intensity = 1.15 * Math.max(0.25, intensity);
    this.fillLight.intensity = 0.62 * Math.max(0.25, intensity);
  }

  applyCoverUvFit(tex, mediaW, mediaH, targetW, targetH) {
    if (!tex || !mediaW || !mediaH || !targetW || !targetH) return;
    const mediaAspect = mediaW / mediaH;
    const targetAspect = targetW / targetH;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    if (Math.abs(mediaAspect - targetAspect) < 0.02) {
      tex.repeat.set(1, 1);
      tex.offset.set(0, 0);
    } else if (mediaAspect > targetAspect) {
      const scaleX = targetAspect / mediaAspect;
      tex.repeat.set(scaleX, 1);
      tex.offset.set((1 - scaleX) * 0.5, 0);
    } else {
      const scaleY = mediaAspect / targetAspect;
      tex.repeat.set(1, scaleY);
      tex.offset.set(0, (1 - scaleY) * 0.5);
    }
    tex.needsUpdate = true;
  }

  resolveScreenTexture(devState, spec, mediaCache) {
    const targetW = devState.landscape ? spec.screenH : spec.screenW;
    const targetH = devState.landscape ? spec.screenW : spec.screenH;

    // 1. Custom uploaded image or video (supports Binary Vault vault:// URIs + Aspect-Preserving Cover Fit!)
    if (devState.customScreenUrl) {
      const resolvedUrl = getResolvedVaultUrlSync(devState.customScreenUrl) || devState.customScreenUrl;
      const cached = mediaCache.get(devState.customScreenUrl);
      if (cached && cached.texture) {
        const mw = cached.element?.videoWidth || cached.element?.naturalWidth || 0;
        const mh = cached.element?.videoHeight || cached.element?.naturalHeight || 0;
        if (mw && mh) this.applyCoverUvFit(cached.texture, mw, mh, targetW, targetH);
        return { texture: cached.texture, element: cached.element, key: `custom:${devState.customScreenUrl}` };
      }
      if (devState.customScreenType === 'video') {
        const video = document.createElement('video');
        video.src = resolvedUrl;
        video.crossOrigin = 'anonymous';
        video.loop = true;
        video.muted = true;
        video.playsInline = true;
        video.play().catch(() => {});
        const tex = new THREE.VideoTexture(video);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
        video.addEventListener('loadedmetadata', () => {
          this.applyCoverUvFit(tex, video.videoWidth, video.videoHeight, targetW, targetH);
        });
        mediaCache.set(devState.customScreenUrl, { texture: tex, element: video, kind: 'video' });
        return { texture: tex, element: video, key: `custom:${devState.customScreenUrl}` };
      } else {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        const tex = new THREE.Texture(img);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
        img.onload = () => {
          this.applyCoverUvFit(tex, img.naturalWidth, img.naturalHeight, targetW, targetH);
        };
        img.src = resolvedUrl;
        mediaCache.set(devState.customScreenUrl, { texture: tex, element: img, kind: 'image' });
        return { texture: tex, element: img, key: `custom:${devState.customScreenUrl}` };
      }
    }

    // 2. Procedural built-in screen
    const preset = devState.screenPreset || 'placeholder';
    const brandText = devState.screenBrandText || 'DemoPage';
    const rotateLand = Boolean(devState.landscape);
    const key = `proc:${preset}:${spec.screenW}x${spec.screenH}:${brandText}:${rotateLand ? 'L' : 'P'}`;
    if (mediaCache.has(key)) {
      const hit = mediaCache.get(key);
      return { texture: hit.texture, element: hit.element, key };
    }
    const c = buildScreenCanvas(preset, spec.screenW, spec.screenH, brandText, rotateLand);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = Math.min(16, this.renderer.capabilities.getMaxAnisotropy());
    mediaCache.set(key, { texture: tex, element: c, kind: 'canvas' });
    return { texture: tex, element: c, key };
  }

  ensureGlbModelLoaded(url, targetGroup) {
    if (!url || !targetGroup) return;
    const cached = this.glbCache.get(url);
    if (cached?.scene) {
      if (!targetGroup.userData.glbMounted) {
        const clone = cached.scene.clone(true);
        targetGroup.add(clone);
        targetGroup.userData.glbMounted = true;
      }
      return;
    }
    if (cached?.loading) return;
    this.glbCache.set(url, { loading: true, scene: null });
    const resolved = getResolvedVaultUrlSync(url) || url;
    import('three/examples/jsm/loaders/GLTFLoader.js')
      .then(({ GLTFLoader }) => {
        const loader = new GLTFLoader();
        loader.load(
          resolved,
          (gltf) => {
            const model = gltf.scene;
            const box = new THREE.Box3().setFromObject(model);
            const size = box.getSize(new THREE.Vector3());
            const center = box.getCenter(new THREE.Vector3());
            const maxAxis = Math.max(0.01, size.x, size.y, size.z);
            const scale = 3.8 / maxAxis;
            model.scale.setScalar(scale);
            model.position.set(-center.x * scale, -center.y * scale, -center.z * scale);
            this.glbCache.set(url, { loading: false, scene: model });
            if (!targetGroup.userData.glbMounted) {
              targetGroup.add(model.clone(true));
              targetGroup.userData.glbMounted = true;
            }
          },
          undefined,
          () => {
            this.glbCache.set(url, { loading: false, scene: null });
          }
        );
      })
      .catch(() => {
        this.glbCache.set(url, { loading: false, scene: null });
      });
  }

  syncDevices(project, time, mediaCache, selectedDeviceUid) {
    const activeUids = new Set();
    const zoomState = evaluateScreenZoom(project.screenZooms || [], time);
    this.floorMesh.visible = project.sceneStyle === 'reflection';

    for (let devIdx = 0; devIdx < project.devices.length; devIdx++) {
      const dev = project.devices[devIdx];
      activeUids.add(dev.uid);
      const isCustomGlb = dev.deviceId === 'custom-glb' && dev.customModelUrl;
      const spec = DEVICE_SPECS[dev.deviceId] || DEVICE_SPECS['iphone-15-pro'];
      const { texture: baseTexture, element: screenEl, key: texKey } = this.resolveScreenTexture(dev, spec, mediaCache);
      const specKey = `${spec.id}:${isCustomGlb ? dev.customModelUrl : ''}:${dev.caseColor}:${dev.screenshotStyle || 'default'}:${dev.borderRadius ?? 20}:${dev.browserStyle || 'safari-light'}:${dev.browserUrl || ''}:${dev.windowScale || 1}:${Math.round((dev.reflectionIntensity || 0.12) * 100)}:${texKey}`;

      let entry = this.deviceEntries.get(dev.uid);
      if (!entry || entry.specKey !== specKey) {
        if (entry) {
          this.stageGroup.remove(entry.wrapper);
          entry.wrapper.traverse((obj) => {
            if (obj.geometry) obj.geometry.dispose();
            if (obj.material) {
              const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
              mats.forEach((m) => m.dispose());
            }
          });
        }

        const wrapper = new THREE.Group();
        wrapper.userData.uid = dev.uid;

        let rig;
        if (isCustomGlb) {
          const root = new THREE.Group();
          root.userData.uid = dev.uid;
          this.ensureGlbModelLoaded(dev.customModelUrl, root);
          rig = { root, lidPivot: null, screenMesh: null, bodyMat: null, screenMat: null, glareMat: null };
        } else {
          rig = buildDeviceRig(spec, dev, baseTexture);
          rig.root.userData.uid = dev.uid;
        }
        wrapper.add(rig.root);

        // Soft studio shadow plane
        const shMat = new THREE.MeshBasicMaterial({
          map: this.shadowTexFlat,
          transparent: true,
          opacity: 0.4,
          depthWrite: false,
        });
        const shadowMesh = new THREE.Mesh(new THREE.PlaneGeometry(spec.bodyW * 2.1, spec.bodyH * 1.45), shMat);
        // §2.2 — the shadow plane is 2.1x x 1.45x the device and lives in the
        // device's wrapper (which carries the device uid), so the raycaster
        // resolved nearly the whole stage to "device": dragging "empty
        // canvas" grabbed the device instead of orbiting, and the 2-zone
        // pointer router had no empty zone to orbit from. A shadow is a
        // visual effect, not a grab target — it must never raycast.
        shadowMesh.raycast = () => {};
        wrapper.add(shadowMesh);

        // Subtle selection outline frame
        const outlineGeom = new THREE.EdgesGeometry(new THREE.BoxGeometry(spec.bodyW + 0.16, spec.bodyH + 0.16, spec.bodyD + 0.16));
        const outlineMat = new THREE.LineBasicMaterial({ color: 0x3b82f6, transparent: true, opacity: 0.65 });
        const outlineMesh = new THREE.LineSegments(outlineGeom, outlineMat);
        outlineMesh.visible = false;
        // §2.2 — same phantom-hit trap as the shadow plane: THREE's raycaster
        // ignores `visible`, and Line raycasts use a 1-unit threshold, so
        // this invisible outline's effective hit area is the device box
        // grown by 1 unit on every side — nearly the whole stage. It must
        // never raycast; the device's own meshes are the grab target.
        outlineMesh.raycast = () => {};
        rig.root.add(outlineMesh);

        this.stageGroup.add(wrapper);
        entry = { wrapper, rig, shadowMesh, outlineMesh, specKey, spec, baseTexture };
        this.deviceEntries.set(dev.uid, entry);
      }

      if (isCustomGlb) {
        this.ensureGlbModelLoaded(dev.customModelUrl, entry.rig.root);
      }

      // Apply live Screen-Space Smart Zoom texture crop on primary device when active!
      if (devIdx === 0 && entry.rig.screenMat) {
        if (zoomState.active && screenEl) {
          let zRec = this.zoomCanvasMap.get(dev.uid);
          if (!zRec) {
            const zc = document.createElement('canvas');
            const zt = new THREE.CanvasTexture(zc);
            zt.colorSpace = THREE.SRGBColorSpace;
            zRec = { canvas: zc, texture: zt };
            this.zoomCanvasMap.set(dev.uid, zRec);
          }
          if (drawZoomedScreenCanvas(zRec.canvas, screenEl, zoomState)) {
            zRec.texture.needsUpdate = true;
            if (entry.rig.screenMat.map !== zRec.texture) {
              entry.rig.screenMat.map = zRec.texture;
              entry.rig.screenMat.needsUpdate = true;
            }
          }
        } else if (entry.rig.screenMat.map !== entry.baseTexture) {
          entry.rig.screenMat.map = entry.baseTexture;
          entry.rig.screenMat.needsUpdate = true;
        }
      }

      // Evaluate animated device transform at current playhead time
      const basePose = {
        x: dev.position?.x || 0,
        y: dev.position?.y || 0,
        z: dev.position?.z || 0,
        rx: dev.rotation?.x || 0,
        ry: dev.rotation?.y || 0,
        rz: dev.rotation?.z || 0,
        sx: dev.scale?.x ?? 1,
        sy: dev.scale?.y ?? 1,
        sz: dev.scale?.z ?? 1,
        lidAngle: dev.lidAngle ?? 108,
      };
      const pose = evaluateAnimationTrack(basePose, dev.animations || [], time);

      entry.wrapper.position.set(pose.x, pose.y, pose.z);
      const deg = Math.PI / 180;
      const landscapeRoll = dev.landscape ? -Math.PI / 2 : 0;
      entry.rig.root.rotation.set(pose.rx * deg, pose.ry * deg, pose.rz * deg + landscapeRoll);
      entry.rig.root.scale.set(
        Math.max(0.1, pose.sx),
        Math.max(0.1, pose.sy),
        Math.max(0.1, pose.sz)
      );

      // Laptop lid angle
      if (entry.rig.lidPivot) {
        // 0° = closed flat forward (+90°), 90° = upright (0°), 108° = slightly leaned back (-18°)
        const openRad = (90 - pose.lidAngle) * deg;
        entry.rig.lidPivot.rotation.x = openRad;
      }

      // Shadow styling (v5.0: strictly OFF by default unless user enables shadow!)
      const shPreset = dev.shadowPreset || 'none';
      const shSpec = SHADOW_SPECS[shPreset] || SHADOW_SPECS.none;
      const shIntensity = typeof dev.shadowIntensity === 'number' ? dev.shadowIntensity : 0;
      const shWeight = typeof dev.shadowWeight === 'number' ? dev.shadowWeight : 0;
      const shOpacity = shSpec.opacity * shIntensity * shWeight * 1.45;
      entry.shadowMesh.visible = shPreset !== 'none' && shOpacity > 0.005;
      if (entry.shadowMesh.visible) {
        entry.shadowMesh.material.opacity = Math.min(0.88, shOpacity);
        if (shSpec.floor) {
          entry.shadowMesh.material.map = this.shadowTexStanding;
          entry.shadowMesh.rotation.set(-Math.PI / 2, 0, 0);
          const floorY = dev.shadowPos?.y ? shSpec.offsetY + dev.shadowPos.y : -entry.spec.bodyH * 0.56 - (entry.spec.stand ? 1.4 : 0);
          entry.shadowMesh.position.set(
            shSpec.offsetX + (dev.shadowPos?.x || 0),
            floorY,
            dev.shadowPos?.z || 0
          );
          entry.shadowMesh.scale.set(
            (dev.shadowPos?.wScale ?? 1) * 1.15,
            (dev.shadowPos?.hScale ?? 1) * 0.65,
            1
          );
        } else {
          entry.shadowMesh.material.map = dev.shadowPreset === 'diagonal-fade' ? this.shadowTexDiagonal : this.shadowTexFlat;
          entry.shadowMesh.rotation.set(0, 0, 0);
          entry.shadowMesh.position.set(
            shSpec.offsetX + (dev.shadowPos?.x || 0),
            shSpec.offsetY + (dev.shadowPos?.y || 0),
            -entry.spec.bodyD * 0.85 - 0.35 + (dev.shadowPos?.z || 0)
          );
          entry.shadowMesh.scale.set(
            dev.shadowPos?.wScale ?? 1,
            dev.shadowPos?.hScale ?? 1,
            1
          );
        }
      }

      // Show selection wireframe only when multi-device and explicitly highlighted (never during export)
      entry.outlineMesh.visible = Boolean(selectedDeviceUid && selectedDeviceUid === dev.uid && project.devices.length > 1);
    }

    // Remove deleted devices
    for (const [uid, entry] of this.deviceEntries.entries()) {
      if (!activeUids.has(uid)) {
        this.stageGroup.remove(entry.wrapper);
        entry.wrapper.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
            mats.forEach((m) => m.dispose());
          }
        });
        this.deviceEntries.delete(uid);
      }
    }
  }

  evaluateCamera(project, time) {
    const base = {
      posX: project.camera?.posX || 0,
      posY: project.camera?.posY || 0,
      posZ: project.camera?.posZ || 9.6,
      rotX: project.camera?.rotX || 0,
      rotY: project.camera?.rotY || 0,
      rotZ: project.camera?.rotZ || 0,
      fov: project.camera?.fov ?? 34,
      handheld: project.camera?.handheld ?? 0,
    };
    return evaluateAnimationTrack(base, project.cameraAnimations || [], time);
  }

  render(project, time, width, height, mediaCache, selectedDeviceUid = null, isExport = false) {
    const safeW = Math.max(64, Math.round(width));
    const safeH = Math.max(64, Math.round(height));
    if (this.width !== safeW || this.height !== safeH) {
      this.width = safeW;
      this.height = safeH;
      this.renderer.setSize(safeW, safeH, false);
    }

    this.syncDevices(project, time, mediaCache, isExport ? null : selectedDeviceUid);
    this.syncEnvironment(project.environment, project, mediaCache);
    this.spaceType3D.sync(project.spaceType3D, time);

    // Dynamic FirstBank Cinema studio specular light orbit + warm gold rim kick!
    if (project.environment?.presetId === 'firstbank-cinema') {
      const lightAngle = time * 0.48;
      this.keyLight.intensity = 1.95;
      this.keyLight.position.set(Math.sin(lightAngle) * 8.5 + 2.0, 8.6, Math.cos(lightAngle) * 8.8 + 3.2);
      this.fillLight.color.setHex(0xbcd8ff);
      this.fillLight.intensity = 0.95;
      this.rimLight.color.setHex(0xffcf38);
      this.rimLight.intensity = 1.75;
      this.rimLight.position.set(4.5, -3.5, -6.5);
      this.renderer.toneMappingExposure = 1.15;
    } else {
      this.keyLight.intensity = 1.45;
      this.keyLight.position.set(6, 9, 10);
      this.fillLight.color.setHex(0xdbeafe);
      this.fillLight.intensity = 0.72;
      this.rimLight.color.setHex(0xffffff);
      this.rimLight.intensity = 0.85;
      this.rimLight.position.set(0, 6, -9);
      this.renderer.toneMappingExposure = 1.08;
    }

    const cam = this.evaluateCamera(project, time);
    const deg = Math.PI / 180;
    const targetFov = Math.max(14, Math.min(82, cam.fov ?? 34));
    this.camera.aspect = safeW / safeH;
    if (Math.abs(this.camera.fov - targetFov) > 0.01) {
      this.camera.fov = targetFov;
    }
    this.camera.updateProjectionMatrix();

    const shake = computeHandheldOffset(time, cam.handheld ?? 0);

    // Apply orbital rotation cleanly to stageGroup so camera zoom/pan stays intuitive!
    this.stageGroup.rotation.set(cam.rotX * deg, cam.rotY * deg, (cam.rotZ + shake.drz) * deg);
    this.stageGroup.position.set(
      (project.camera?.offsetX || 0),
      (project.camera?.offsetY || 0),
      (project.camera?.offsetZ || 0)
    );

    this.camera.position.set(cam.posX + shake.dx, cam.posY + shake.dy, Math.max(2.6, cam.posZ));
    this.camera.lookAt(cam.posX + shake.dx * 0.4, cam.posY + shake.dy * 0.4, 0);

    // Sync any VideoTexture playback frame when scrubbing/exporting
    for (const item of mediaCache.values()) {
      if (item.kind === 'video' && item.element && item.element.readyState >= 2) {
        item.texture.needsUpdate = true;
      }
    }

    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement;
  }

  pickDevice(ndcX, ndcY) {
    this.raycaster.setFromCamera(new THREE.Vector2(ndcX, ndcY), this.camera);
    const hits = this.raycaster.intersectObjects(this.stageGroup.children, true);
    for (const hit of hits) {
      let cur = hit.object;
      while (cur) {
        if (cur.userData && cur.userData.uid) return cur.userData.uid;
        cur = cur.parent;
      }
    }
    return null;
  }

  /**
   * Projects a 3D device's world bounding box (8 corners) onto 2D stage pixels
   * so our Canva/Figma 8-handle overlay wraps 3D phones/laptops/browsers accurately!
   */
  projectDeviceBoundsTo2D(uid, stageW, stageH) {
    const entry = this.deviceEntries.get(uid);
    if (!entry || !entry.rig?.root || stageW < 10 || stageH < 10) return null;
    this.scene.updateMatrixWorld(true);
    this.camera.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(entry.rig.root);
    if (box.isEmpty()) return null;

    const corners = [
      new THREE.Vector3(box.min.x, box.min.y, box.min.z),
      new THREE.Vector3(box.min.x, box.min.y, box.max.z),
      new THREE.Vector3(box.min.x, box.max.y, box.min.z),
      new THREE.Vector3(box.min.x, box.max.y, box.max.z),
      new THREE.Vector3(box.max.x, box.min.y, box.min.z),
      new THREE.Vector3(box.max.x, box.min.y, box.max.z),
      new THREE.Vector3(box.max.x, box.max.y, box.min.z),
      new THREE.Vector3(box.max.x, box.max.y, box.max.z),
    ];

    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;

    for (const c of corners) {
      c.project(this.camera);
      const sx = (c.x * 0.5 + 0.5) * stageW;
      const sy = (-c.y * 0.5 + 0.5) * stageH;
      if (sx < minX) minX = sx;
      if (sy < minY) minY = sy;
      if (sx > maxX) maxX = sx;
      if (sy > maxY) maxY = sy;
    }

    if (!Number.isFinite(minX) || !Number.isFinite(maxX)) return null;
    const x = Math.max(0, Math.min(stageW - 10, minX));
    const y = Math.max(0, Math.min(stageH - 10, minY));
    const w = Math.max(24, Math.min(stageW, maxX) - x);
    const h = Math.max(24, Math.min(stageH, maxY) - y);
    return { x, y, w, h, centerX: x + w / 2, centerY: y + h / 2 };
  }

  /**
   * Returns world units per CSS pixel at the stage center plane so 1:1 3D drag tracks the cursor cleanly.
   */
  getWorldUnitsPerPixel(stageH = 600) {
    const dist = Math.max(2.5, this.camera.position.z);
    const fovRad = (this.camera.fov * Math.PI) / 180;
    const visH = 2 * Math.tan(fovRad / 2) * dist;
    return visH / Math.max(100, stageH);
  }

  dispose() {
    if (this.spaceType3D) this.spaceType3D.dispose();
    if (this.envRenderTarget) this.envRenderTarget.dispose();
    this.shadowTexFlat.dispose();
    this.shadowTexStanding.dispose();
    this.shadowTexDiagonal.dispose();
    this.renderer.dispose();
  }
}
