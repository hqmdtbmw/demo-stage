/**
 * LvnRotate v4.0 3D Spatial Kinetic Typography Engine (Three.js)
 * Renders procedural 3D rotating Text Cylinders, Helix Ribbons, and Wave Planes
 * directly inside the Three.js WebGL scene behind/around 3D devices, with strict
 * dirty-key texture caching so zero canvas allocations happen during 60fps playback.
 */

import * as THREE from 'three';

export const SPACE_TYPE_STYLES = [
  { id: 'none', label: 'Off' },
  { id: 'cylinder', label: '3D Cylinder' },
  { id: 'helix', label: 'Helix Ribbon' },
  { id: 'wave', label: 'Wave Banner' },
];

function createStripTexture(text, color = '#ffffff', font = 'Space Grotesk', rows = 3) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  const phrase = `${String(text || 'LVNROTATE • MOTION STUDIO • ').trim()}   `;
  const rowH = c.height / rows;
  const fontSize = Math.round(rowH * 0.62);
  ctx.font = `800 ${fontSize}px '${font}', Inter, sans-serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  for (let r = 0; r < rows; r++) {
    const y = (r + 0.5) * rowH;
    const isOutline = r % 2 === 1;
    const pw = Math.max(80, ctx.measureText(phrase).width);
    const shift = (r * 140) % pw;
    for (let x = -shift - pw; x < c.width + pw; x += pw) {
      if (isOutline) {
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.strokeText(phrase, x, y);
      } else {
        ctx.fillStyle = color;
        ctx.fillText(phrase, x, y);
      }
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export class SpaceType3DController {
  constructor(parentGroup) {
    this.group = new THREE.Group();
    this.group.name = 'LvnSpaceType3D';
    parentGroup.add(this.group);
    this.mesh = null;
    this.texture = null;
    this.basePositions = null;
    this.cacheKey = '';
  }

  clear() {
    if (this.mesh) {
      this.group.remove(this.mesh);
      if (this.mesh.geometry) this.mesh.geometry.dispose();
      if (this.mesh.material) this.mesh.material.dispose();
      this.mesh = null;
      this.basePositions = null;
    }
    if (this.texture) {
      this.texture.dispose();
      this.texture = null;
    }
    this.cacheKey = '';
  }

  sync(config, time = 0) {
    if (!config || !config.enabled || !config.style || config.style === 'none') {
      if (this.mesh) this.mesh.visible = false;
      return;
    }

    const style = config.style || 'cylinder';
    const text = config.text || 'LVNROTATE • KINETIC STUDIO • ';
    const color = config.color || '#ffffff';
    const font = config.fontFamily || 'Space Grotesk';
    const opacity = Math.max(0.05, Math.min(1, config.opacity ?? 0.55));
    const speed = config.speed ?? 0.6;
    const nextKey = `${style}|${text}|${color}|${font}`;

    if (nextKey !== this.cacheKey) {
      this.clear();
      this.cacheKey = nextKey;
      this.texture = createStripTexture(text, color, font, style === 'helix' ? 1 : 3);
      this.texture.repeat.set(style === 'wave' ? 1.5 : 2.2, 1);

      let geom;
      if (style === 'cylinder') {
        geom = new THREE.CylinderGeometry(4.6, 4.6, 4.4, 48, 1, true);
      } else if (style === 'helix') {
        geom = new THREE.CylinderGeometry(3.8, 3.8, 1.35, 48, 1, true);
      } else {
        geom = new THREE.PlaneGeometry(11.5, 4.8, 36, 12);
      }

      const mat = new THREE.MeshBasicMaterial({
        map: this.texture,
        transparent: true,
        opacity,
        side: THREE.DoubleSide,
        depthWrite: false,
      });

      this.mesh = new THREE.Mesh(geom, mat);
      if (style === 'wave') {
        this.mesh.position.set(0, 0, -2.6);
        this.basePositions = new Float32Array(geom.attributes.position.array);
      } else if (style === 'helix') {
        this.mesh.position.set(0, 0, -0.4);
        this.mesh.rotation.z = 0.28;
      } else {
        this.mesh.position.set(0, 0, -0.6);
      }
      this.group.add(this.mesh);
    }

    if (!this.mesh) return;
    this.mesh.visible = true;
    this.mesh.material.opacity = opacity;

    if (style === 'cylinder') {
      this.mesh.rotation.y = time * speed * 0.55;
      this.mesh.rotation.x = Math.sin(time * 0.4) * 0.08;
    } else if (style === 'helix') {
      this.mesh.rotation.y = -time * speed * 0.9;
      this.mesh.position.y = Math.sin(time * speed * 1.1) * 0.45;
    } else if (style === 'wave' && this.basePositions) {
      this.texture.offset.x = (time * speed * 0.12) % 1;
      const pos = this.mesh.geometry.attributes.position;
      const base = this.basePositions;
      for (let i = 0; i < pos.count; i++) {
        const bx = base[i * 3];
        const by = base[i * 3 + 1];
        const waveZ = Math.sin(bx * 0.72 + time * speed * 2.4) * 0.45 + Math.cos(by * 0.9 + time * speed * 1.6) * 0.22;
        pos.setZ(i, waveZ);
      }
      pos.needsUpdate = true;
    }
  }

  dispose() {
    this.clear();
  }
}
