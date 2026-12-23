// ——— MATRIARCHA 3D TEMPS RÉEL (WebGL/Three.js) intégrée au jeu 2D ———————————————
// Même pipeline que l'Hydre/Chimère : la vraie reine 3D (glTF sculpt+PBR) est
// rendue dans un canvas HORS-ÉCRAN, puis le jeu fait `ctx.drawImage(...)` à la
// place du corps 2D de la Matriarcha. Caméra ORTHOGRAPHIQUE calée 1:1 (W×H).
// Reine-ruche : diadème de chitine, ailes (aile_g/d) qui s'ouvrent par phase,
// couvain ventral (point faible). Pas de projection de gueule (sa ponte naît au
// centre du corps, comme entité de jeu). Cœur = matériaux Coeur/Membrane/Luciferine.
import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/jsm/loaders/GLTFLoader.js';
import { W, H } from './constants.js';

let renderer = null, scene = null, cam = null, root = null;
let modelH = 1, ready = false, failed = false, started = false;
let mixer = null; const clips = {}; let curAction = null, curName = '';
let lastT = -1;
const coreParts = [];
const coreMats = [];
let coreC = [0, -0.6, 0.5];
let coreExpose = 0, coreExposeTgt = 0;
function heartbeat(t) {
  const p = (t * 1.1) % 1;
  return Math.exp(-((p) * (p)) * 55) + Math.exp(-((p - 0.2) * (p - 0.2)) * 55) * 0.6;
}

const GLB_V = '1';
const MODEL_RIG = 'assets/boss/matriarcha3d/matriarcha-creature-rig.glb?v=' + GLB_V;

export function initMatriarcha3D() {
  if (started || failed) return;
  started = true;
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

  // Éclairage DA rose/violet (chitine) : key froide-rose, fill violet, rim nacré.
  const key = new THREE.DirectionalLight(0xffe0f0, 2.2); key.position.set(0.3, 0.7, 1);
  const fill = new THREE.DirectionalLight(0x9a6cff, 0.6); fill.position.set(-0.7, 0.1, 0.5);
  const rim = new THREE.DirectionalLight(0xff8ad0, 0.7); rim.position.set(-0.3, 0.5, -1);
  const amb = new THREE.AmbientLight(0x241a30, 0.9);
  scene.add(key, fill, rim, amb);

  const loader = new GLTFLoader();
  const onLoad = (gltf) => {
    const m = gltf.scene;
    const box = new THREE.Box3().setFromObject(m);
    modelH = Math.max(1e-3, box.max.y - box.min.y);
    const c = box.getCenter(new THREE.Vector3());
    m.position.sub(c);
    const holder = new THREE.Group(); holder.add(m); scene.add(holder); root = holder;
    if (gltf.animations && gltf.animations.length) {
      mixer = new THREE.AnimationMixer(m);
      for (const cl of gltf.animations) clips[cl.name.toLowerCase()] = cl;
      setMatriarcha3DClip('idle');
    }
    // CŒUR QUI BAT — centroïde du maillage Membrane/Coeur
    m.traverse(o => {
      if (o.isMesh && o.geometry && /(membrane|coeur)/i.test((o.material && o.material.name) || '')) {
        const p = o.geometry.attributes.position.array; let sx = 0, sy = 0, sz = 0, ct = 0;
        for (let i = 0; i < p.length; i += 3) { sx += p[i]; sy += p[i + 1]; sz += p[i + 2]; ct++; }
        if (ct) coreC = [sx / ct, sy / ct, sz / ct];
      }
    });
    const [cx, cy, cz] = coreC, CR2 = 1.1 * 1.1;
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
      coreParts.push({ mesh: o, orig: Float32Array.from(p), idx });
      if (o.material && o.material.emissive) {
        o.material = o.material.clone();
        o.material.userData._baseEmis = o.material.emissiveIntensity || 1;
        coreMats.push(o.material);
      }
    });
    root.scale.setScalar(50);
    const finish = () => { try { renderer.render(scene, cam); } catch (e) { /* no-op */ } ready = true; };
    if (renderer.compileAsync) renderer.compileAsync(scene, cam).then(finish).catch(finish);
    else { try { renderer.compile(scene, cam); } catch (e) { /* no-op */ } finish(); }
  };
  loader.load(MODEL_RIG, onLoad, undefined, () => { failed = true; });
}

export function matriarcha3DReady() { return ready; }

export function setMatriarcha3DClip(name) {
  if (!mixer) return;
  name = (name || 'idle').toLowerCase();
  if (name === curName) return;
  const clip = clips[name] || clips['idle']; if (!clip) return;
  const next = mixer.clipAction(clip);
  next.enabled = true; next.setEffectiveWeight(1); next.reset().play();
  if (curAction && curAction !== next) curAction.crossFadeTo(next, 0.25, false);
  curAction = next; curName = name;
}

export function setMatriarcha3DExposed(on) { coreExposeTgt = on ? 1 : 0; }

export function renderMatriarcha3D(cx, cy, pxH, t) {
  if (!ready || !renderer) return;
  const dt = lastT < 0 ? 0 : Math.min(0.05, Math.max(0, t - lastT));
  lastT = t;
  if (mixer) mixer.update(dt);

  const worldX = cx - W / 2;
  const worldY = H / 2 - cy;
  const s = pxH / modelH;
  const bob = Math.sin(t * 1.2) * pxH * 0.006;
  root.position.set(worldX, worldY + bob, 0);
  root.rotation.set(0, Math.sin(t * 0.6) * 0.04, 0);
  root.scale.setScalar(s);

  if (coreParts.length) {
    coreExpose += (coreExposeTgt - coreExpose) * 0.1;
    const hb = heartbeat(t), fl = coreExpose;
    const sc = 1 + hb * (0.085 + fl * 0.12);
    const bcx = coreC[0], bcy = coreC[1], bcz = coreC[2];
    for (let pi = 0; pi < coreParts.length; pi++) {
      const part = coreParts[pi], arr = part.mesh.geometry.attributes.position.array, O = part.orig, idx = part.idx;
      for (let n = 0; n < idx.length; n++) {
        const i = idx[n];
        arr[i]     = bcx + (O[i]     - bcx) * sc;
        arr[i + 1] = bcy + (O[i + 1] - bcy) * sc;
        arr[i + 2] = bcz + (O[i + 2] - bcz) * sc;
      }
      part.mesh.geometry.attributes.position.needsUpdate = true;
    }
    for (let mi = 0; mi < coreMats.length; mi++) {
      const mat = coreMats[mi];
      mat.emissiveIntensity = mat.userData._baseEmis * (0.7 + hb * 0.95) * (1 + fl * 1.3);
    }
  }
  renderer.render(scene, cam);
}

export function getMatriarcha3DCanvas() { return renderer ? renderer.domElement : null; }
