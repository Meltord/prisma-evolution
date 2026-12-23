// ——— BOSS 3D GÉNÉRIQUE (WebGL/Three.js) ————————————————————————————————————————
// Rendu temps réel des boss « simples » (Prisme, Éclipse, Tisserand, Monolithe,
// Architecte) avec UN SEUL renderer/scène partagés : un seul boss est à l'écran à
// la fois, on charge son glTF dans un Group et on n'affiche que l'actif. Même
// principe que hydre3d_webgl.js / chimere3d_webgl.js (caméra ortho 1:1 sur W×H,
// cœur bioluminescent qui bat via les matériaux Coeur/Membrane/Luciferine).
// L'Hydre et la Chimère gardent leur module dédié (neck-reach / projection des
// gueules). Ici : flottement + clips + cœur. Les attaques restent le moteur 2D.
import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/jsm/loaders/GLTFLoader.js';
import { W, H } from './constants.js';

// Registre des modèles par kind (chemin servi + version casse-cache).
const CFG = {
  prisme:     { glb: 'assets/boss/prisme3d/prisme-creature-rig.glb', v: '1' },
  eclipse:    { glb: 'assets/boss/eclipse3d/eclipse-creature-rig.glb', v: '1' },
  tisserand:  { glb: 'assets/boss/tisserand3d/tisserand-creature-rig.glb', v: '1' },
  monolith:   { glb: 'assets/boss/monolith3d/monolith-creature-rig.glb', v: '1' },
  architecte: { glb: 'assets/boss/architecte3d/architecte-creature-rig.glb', v: '1' },
};

let renderer = null, scene = null, cam = null;
let anyReady = false;
const M = {}; // kind -> état { root, mixer, clips, curName, curAction, coreParts, coreMats, coreC, modelH, ready, failed, started, coreExpose, coreExposeTgt }
let lastT = -1;

function heartbeat(t) {
  const p = (t * 1.1) % 1;
  return Math.exp(-((p) * (p)) * 55) + Math.exp(-((p - 0.2) * (p - 0.2)) * 55) * 0.6;
}

function ensureRenderer() {
  if (renderer) return;
  const canvas = document.createElement('canvas');
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1.5);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  scene = new THREE.Scene();
  cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -4000, 4000);
  cam.position.set(0, 0, 1000); cam.lookAt(0, 0, 0);

  // Éclairage équilibré (chaud key, froid fill/rim) qui sert toutes les DA.
  const key = new THREE.DirectionalLight(0xfff2e0, 2.2); key.position.set(0.3, 0.7, 1);
  const fill = new THREE.DirectionalLight(0x8aa8ff, 0.6); fill.position.set(-0.7, 0.1, 0.5);
  const rim = new THREE.DirectionalLight(0xffd0a0, 0.7); rim.position.set(-0.3, 0.5, -1);
  const amb = new THREE.AmbientLight(0x2a2a3a, 0.95);
  const hemi = new THREE.HemisphereLight(0xaab4ff, 0x201820, 0.5);
  scene.add(key, fill, rim, amb, hemi);
}

export function initBoss3D(kind) {
  const cfg = CFG[kind]; if (!cfg) return;
  let st = M[kind];
  if (st && (st.started || st.failed)) return;
  ensureRenderer();
  st = M[kind] = { root: null, mixer: null, clips: {}, curName: '', curAction: null,
    coreParts: [], coreMats: [], coreC: [0, 0, 0], modelH: 1, ready: false, failed: false,
    started: true, coreExpose: 0, coreExposeTgt: 0 };

  const loader = new GLTFLoader();
  loader.load(cfg.glb + '?v=' + cfg.v, (gltf) => {
    const m = gltf.scene;
    const box = new THREE.Box3().setFromObject(m);
    st.modelH = Math.max(1e-3, box.max.y - box.min.y);
    const c = box.getCenter(new THREE.Vector3());
    m.position.sub(c);
    const holder = new THREE.Group(); holder.add(m); holder.visible = false; scene.add(holder); st.root = holder;
    if (gltf.animations && gltf.animations.length) {
      st.mixer = new THREE.AnimationMixer(m);
      for (const cl of gltf.animations) st.clips[cl.name.toLowerCase()] = cl;
      _setClip(st, 'idle');
    }
    // CŒUR QUI BAT — centroïde du maillage Membrane/Coeur
    m.traverse(o => {
      if (o.isMesh && o.geometry && /(membrane|coeur)/i.test((o.material && o.material.name) || '')) {
        const p = o.geometry.attributes.position.array; let sx = 0, sy = 0, sz = 0, ct = 0;
        for (let i = 0; i < p.length; i += 3) { sx += p[i]; sy += p[i + 1]; sz += p[i + 2]; ct++; }
        if (ct) st.coreC = [sx / ct, sy / ct, sz / ct];
      }
    });
    const [cx, cy, cz] = st.coreC, CR2 = 1.1 * 1.1;
    m.traverse(o => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      const name = (o.material && o.material.name) || '';
      const isCore = /(membrane|coeur)/i.test(name), isLuci = /lucif/i.test(name);
      if (!isCore && !isLuci) return;
      const p = o.geometry.attributes.position.array, idx = [];
      for (let i = 0; i < p.length; i += 3) {
        const dx = p[i] - cx, dy = p[i + 1] - cy, dz = p[i + 2] - cz;
        if (isCore || dx * dx + dy * dy + dz * dz < CR2) idx.push(i);
      }
      if (!idx.length) return;
      o.frustumCulled = false;
      st.coreParts.push({ mesh: o, orig: Float32Array.from(p), idx });
      if (o.material && o.material.emissive) {
        o.material = o.material.clone();
        o.material.userData._baseEmis = o.material.emissiveIntensity || 1;
        st.coreMats.push(o.material);
      }
    });
    holder.scale.setScalar(50);
    const finish = () => { try { renderer.render(scene, cam); } catch (e) { /* no-op */ } st.ready = true; anyReady = true; };
    if (renderer.compileAsync) renderer.compileAsync(scene, cam).then(finish).catch(finish);
    else { try { renderer.compile(scene, cam); } catch (e) { /* no-op */ } finish(); }
  }, undefined, () => { st.failed = true; });
}

export function boss3DReady(kind) { const st = M[kind]; return !!(st && st.ready); }

function _setClip(st, name) {
  if (!st.mixer) return;
  name = (name || 'idle').toLowerCase();
  if (name === st.curName) return;
  const clip = st.clips[name] || st.clips['idle']; if (!clip) return;
  const next = st.mixer.clipAction(clip);
  next.enabled = true; next.setEffectiveWeight(1); next.reset().play();
  if (st.curAction && st.curAction !== next) st.curAction.crossFadeTo(next, 0.25, false);
  st.curAction = next; st.curName = name;
}
export function setBoss3DClip(kind, name) { const st = M[kind]; if (st) _setClip(st, name); }
export function setBoss3DExposed(kind, on) { const st = M[kind]; if (st) st.coreExposeTgt = on ? 1 : 0; }

export function renderBoss3D(kind, cx, cy, pxH, t) {
  const st = M[kind];
  if (!st || !st.ready || !renderer) return;
  const dt = lastT < 0 ? 0 : Math.min(0.05, Math.max(0, t - lastT));
  lastT = t;
  // n'affiche QUE le boss actif
  for (const k in M) { if (M[k].root) M[k].root.visible = (k === kind); }
  if (st.mixer) st.mixer.update(dt);

  const worldX = cx - W / 2;
  const worldY = H / 2 - cy;
  const s = pxH / st.modelH;
  const bob = Math.sin(t * 1.2) * pxH * 0.006;
  st.root.position.set(worldX, worldY + bob, 0);
  st.root.rotation.set(0, Math.sin(t * 0.6) * 0.03, 0);
  st.root.scale.setScalar(s);

  if (st.coreParts.length) {
    st.coreExpose += (st.coreExposeTgt - st.coreExpose) * 0.1;
    const hb = heartbeat(t), fl = st.coreExpose;
    const sc = 1 + hb * (0.085 + fl * 0.12);
    const bcx = st.coreC[0], bcy = st.coreC[1], bcz = st.coreC[2];
    for (let pi = 0; pi < st.coreParts.length; pi++) {
      const part = st.coreParts[pi], arr = part.mesh.geometry.attributes.position.array, O = part.orig, idx = part.idx;
      for (let n = 0; n < idx.length; n++) {
        const i = idx[n];
        arr[i]     = bcx + (O[i]     - bcx) * sc;
        arr[i + 1] = bcy + (O[i + 1] - bcy) * sc;
        arr[i + 2] = bcz + (O[i + 2] - bcz) * sc;
      }
      part.mesh.geometry.attributes.position.needsUpdate = true;
    }
    for (let mi = 0; mi < st.coreMats.length; mi++) {
      const mat = st.coreMats[mi];
      mat.emissiveIntensity = mat.userData._baseEmis * (0.7 + hb * 0.95) * (1 + fl * 1.3);
    }
  }
  renderer.render(scene, cam);
}

export function getBoss3DCanvas() { return renderer ? renderer.domElement : null; }
export function boss3DHasModel(kind) { return !!CFG[kind]; }
