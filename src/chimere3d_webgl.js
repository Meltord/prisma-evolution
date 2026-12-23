// ——— CHIMÈRE 3D TEMPS RÉEL (WebGL/Three.js) intégrée au jeu 2D ———————————————
// Même pipeline que l'Hydre (voir hydre3d_webgl.js) : la vraie créature 3D
// (glTF sculpt+PBR) est rendue dans un canvas HORS-ÉCRAN, puis le jeu fait
// `ctx.drawImage(getChimere3DCanvas(),0,0)` à la place du corps 2D de la Chimère.
// Caméra ORTHOGRAPHIQUE calée 1:1 sur les pixels logiques (W×H).
//
// La Chimère est PLUS SIMPLE que l'Hydre : ses attaques sont À DISTANCE (souffle
// de feu du Lion, foudre du Bouc, crachat du Serpent) → PAS de « neck-reach »
// (aucune tête ne va saisir le vaisseau), PAS de tentacules. On garde : clips
// (idle/rear/fire_lion/bolt_bouc/spit_serp/core/roar/death), cœur qui bat, et la
// PROJECTION DES 3 GUEULES à l'écran pour faire naître feu/foudre/crachat des
// VRAIES têtes 3D. Ordre des têtes = celui du jeu : 0 LION (centre) · 1 SERPENT
// (gauche) · 2 BOUC (droite) — cf. CHI_ANCHOR dans boss.js.
import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/jsm/loaders/GLTFLoader.js';
import { W, H } from './constants.js';

let renderer = null, scene = null, cam = null, root = null;
let modelH = 1, ready = false, failed = false, started = false;
let mixer = null; const clips = {}; let curAction = null, curName = '';
let lastT = -1;
// ÉMETTEURS 3D (v2) : os-repères d'attaque → position ÉCRAN (px jeu) chaque frame.
// Anatomie v2 = UNE tête de lion cornue + queue-serpent (plus 3 têtes). Les 3
// attaques partent de locators nommés : feu = gueule du lion, venin = bout de la
// queue-serpent, foudre = entre les cornes. Index jeu (cf. getChimere3DMouth) :
// 0 = LION/FEU (emit_fire) · 1 = SERPENT/VENIN (emit_spit) · 2 = BOUC/FOUDRE (emit_bolt).
const headBones = [null, null, null];
const mouthScreen = [null, null, null];
let mouthValid = false;
// CŒUR QUI BAT : maillages matériau Coeur/Membrane/Luciferine PROCHES du centre.
const coreParts = [];
const coreMats = [];
let coreC = [0, 1.1, 0.8];
let coreExpose = 0, coreExposeTgt = 0;
function heartbeat(t) {
  const p = (t * 1.1) % 1;
  return Math.exp(-((p) * (p)) * 55) + Math.exp(-((p - 0.2) * (p - 0.2)) * 55) * 0.6;
}
const _cur = new THREE.Vector3();

// `?v=` CASSE-CACHE — à incrémenter à chaque nouveau glb livré.
const GLB_V = '2'; // v2 : resculpt complet (1 tête de lion cornue + queue-serpent), corrigé (interpénétrations + foudre plate retirées)
const MODEL_RIG = 'assets/boss/chimere3d/chimere-creature-rig.glb?v=' + GLB_V;

export function initChimere3D() {
  if (started || failed) return;
  started = true;
  const canvas = document.createElement('canvas');
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1.5);
  renderer.setSize(W, H, false);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.04;

  scene = new THREE.Scene();
  cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -4000, 4000);
  cam.position.set(0, 0, 1000); cam.lookAt(0, 0, 0);

  // Éclairage chaud (DA rouge sang et or) : key dorée, fill froid léger, rim braise.
  const key = new THREE.DirectionalLight(0xfff0d2, 2.4); key.position.set(0.4, 0.7, 1);
  const fill = new THREE.DirectionalLight(0x6fa8ff, 0.5); fill.position.set(-0.7, 0.1, 0.5);
  const rim = new THREE.DirectionalLight(0xff8a4d, 0.8); rim.position.set(-0.3, 0.5, -1);
  const amb = new THREE.AmbientLight(0x2a2230, 0.9);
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
      setChimere3DClip('idle');
    }
    const byName = {};
    m.traverse(o => { if (o.isBone) byName[o.name.toLowerCase()] = o; });
    // v2 : émetteurs nommés (fallback sur les os de la tête/queue si absents).
    headBones[0] = byName['emit_fire'] || byName['jaw'] || byName['cranium'] || null;   // 0 = LION/FEU
    headBones[1] = byName['emit_spit'] || byName['tail_head'] || byName['tail_jaw'] || null; // 1 = SERPENT/VENIN (queue)
    headBones[2] = byName['emit_bolt'] || byName['cranium'] || null;   // 2 = BOUC/FOUDRE (entre cornes)
    // CŒUR QUI BAT — 1) centre = centroïde du maillage « Membrane »/« Coeur »
    m.traverse(o => {
      if (o.isMesh && o.geometry && /(membrane|coeur)/i.test((o.material && o.material.name) || '')) {
        const p = o.geometry.attributes.position.array; let sx = 0, sy = 0, sz = 0, ct = 0;
        for (let i = 0; i < p.length; i += 3) { sx += p[i]; sy += p[i + 1]; sz += p[i + 2]; ct++; }
        if (ct) coreC = [sx / ct, sy / ct, sz / ct];
      }
    });
    // 2) sommets du cœur = maillages Coeur/Membrane + Luciferine PROCHES du centre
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

export function chimere3DReady() { return ready; }
export function chimere3DAnimated() { return !!mixer; }

// Joue un clip nommé avec fondu. Mappe les noms de clips de la Chimère.
export function setChimere3DClip(name) {
  if (!mixer) return;
  name = (name || 'idle').toLowerCase();
  if (name === curName) return;
  const clip = clips[name] || clips['idle']; if (!clip) return;
  const next = mixer.clipAction(clip);
  next.enabled = true; next.setEffectiveWeight(1); next.reset().play();
  if (curAction && curAction !== next) curAction.crossFadeTo(next, 0.2, false);
  curAction = next; curName = name;
}

export function setChimere3DExposed(on) { coreExposeTgt = on ? 1 : 0; }

export function renderChimere3D(cx, cy, pxH, t) {
  if (!ready || !renderer) return;
  const dt = lastT < 0 ? 0 : Math.min(0.05, Math.max(0, t - lastT));
  lastT = t;
  if (mixer) mixer.update(dt);

  const worldX = cx - W / 2;
  const worldY = H / 2 - cy;
  const s = pxH / modelH;
  if (mixer) {
    const bob = Math.sin(t * 1.3) * pxH * 0.006;
    root.position.set(worldX, worldY + bob, 0);
    root.rotation.set(0, 0, 0);
    root.scale.setScalar(s);
  } else {
    const bob = Math.sin(t * 1.5) * pxH * 0.012;
    const sway = Math.sin(t * 0.8) * 0.05;
    const breathe = 1 + Math.sin(t * 1.5) * 0.015;
    root.position.set(worldX, worldY + bob, 0);
    root.rotation.set(0, sway, Math.sin(t * 1.1) * 0.015);
    root.scale.set(s * breathe, s * (2 - breathe), s);
  }
  // CŒUR QUI BAT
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
  // GUEULES → ÉCRAN (3 têtes). Index jeu : 0 LION · 1 SERPENT · 2 BOUC.
  if (headBones[0] || headBones[1] || headBones[2]) {
    for (let i = 0; i < 3; i++) {
      const b = headBones[i]; if (!b) continue;
      b.getWorldPosition(_cur);
      let o = mouthScreen[i]; if (!o) o = mouthScreen[i] = { x: 0, y: 0 };
      o.x = _cur.x + W / 2; o.y = H / 2 - _cur.y;
    }
    mouthValid = true;
  }
}

// Position ÉCRAN de la gueule (0=lion·1=serpent·2=bouc), ou null si pas prêt.
export function getChimere3DMouth(i) { return (mouthValid && i >= 0 && i < 3) ? mouthScreen[i] : null; }

export function getChimere3DCanvas() { return renderer ? renderer.domElement : null; }
