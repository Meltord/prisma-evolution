// ——— HYDRE 3D TEMPS RÉEL (WebGL/Three.js) intégrée au jeu 2D ———————————————
// Rend la vraie créature 3D (glTF sculpt+PBR) dans un canvas WebGL HORS-ÉCRAN,
// puis le jeu fait `ctx.drawImage(getHydre3DCanvas(), 0, 0)` à la place du corps
// 2D de l'Hydre : la 3D entre PILE dans l'ordre de dessin 2D (couches correctes).
// Caméra ORTHOGRAPHIQUE calée 1:1 sur les pixels logiques du jeu (W×H) → on pose
// la créature aux coordonnées MONDE du boss (this.x/this.y) avec une taille px.
// Activée SEULEMENT derrière le drapeau `?h3d` (lu par le jeu). Sans glb : rien.
//
// ANIMATIONS : si le glb porte des clips (idle/rear/bite/spit/breath/roar), un
// AnimationMixer les joue ; le jeu appelle setHydre3DClip(nom) selon l'état du
// boss (cabrage, morsure, crachat, souffle…) → fondu entre actions. Sans clip
// (modèle statique), un flottement procédural tient (respiration + balancement).
import * as THREE from 'three';
import { GLTFLoader } from './vendor/three/jsm/loaders/GLTFLoader.js';
import { W, H } from './constants.js';

let renderer = null, scene = null, cam = null, root = null;
let modelH = 1, ready = false, failed = false, started = false;
let mixer = null; const clips = {}; let curAction = null, curName = '';
let lastT = -1;
// NECK-REACH : la tête qui mord ALLONGE son cou vers le vaisseau (n'importe où).
let biteSide = -1, biteSX = 0, biteSY = 0, biteStr = 0;
const chains = { c: [], l: [], r: [] };               // chaîne de cou par côté : vertèbres 1..6 + crâne
// GUEULES 3D : les os de crâne par côté → leur position ÉCRAN (px jeu) chaque frame,
// pour que le jeu fasse NAÎTRE les crachats/salves depuis les VRAIES gueules visibles.
const headBones = { c: null, l: null, r: null };
const mouthScreen = [null, null, null]; // index 0=gauche · 1=centre · 2=droite (comme boss.heads)
let mouthValid = false;
// APPENDICES (« tentacules ») : le maillage Carapace est skinné à l'os CORPS (pas à un os
// dédié), donc impossible de les bouger par le squelette sans bouger les têtes. On anime
// donc leurs SOMMETS directement (ondulation procédurale par-vertex), ciblés par position.
// Le maillage est SPLITÉ PAR MATÉRIAU (Carapace, Carapace_1, Carapace_2…) → on anime TOUTES
// les sous-parties (déplacement fonction de la POSITION → sommets co-localisés bougent pareil, pas de déchirure).
const carParts = []; // { mesh, orig:Float32Array, idx:[], amp:[], ph:[], sgn:[] }
// CŒUR QUI BAT : on anime le cœur toxique (maillages matériau Membrane + Luciferine central)
// — gonflement rythmé autour de son centre + pulsation de l'émission (rythme lub-dub).
const coreParts = [];  // { mesh, orig:Float32Array, idx:[] }
const coreMats = [];   // matériaux (clonés) dont on pulse emissiveIntensity
let coreC = [0, 1.14, 0.82]; // centre du cœur (centroïde du maillage Membrane, calculé au chargement)
let coreExpose = 0, coreExposeTgt = 0; // 0..1 — le cœur S'EMBRASE quand le point faible est EXPOSÉ (cabrage / openState 2)
// Rythme cardiaque lub-dub, période ≈ 0,9 s → renvoie 0..~1
function heartbeat(t) {
  const p = (t * 1.1) % 1;
  return Math.exp(-((p) * (p)) * 55) + Math.exp(-((p - 0.2) * (p - 0.2)) * 55) * 0.6;
}
const _m = new THREE.Matrix4();
const _cur = new THREE.Vector3(), _des = new THREE.Vector3(), _tgt = new THREE.Vector3();
const _cw = []; for (let i = 0; i < 8; i++) _cw.push(new THREE.Vector3()); // positions monde (clip) de la chaîne, mises en cache sans compounding

// On tente le modèle RIGGÉ (animé) d'abord, puis le statique en repli.
// `?v=` = CASSE-CACHE : le nom de fichier ne change jamais entre versions, donc
// sans ça le navigateur ressert l'ANCIEN glb en cache (ex. l'ancienne gemme). À
// INCRÉMENTER à chaque nouveau glb livré.
const GLB_V = '6';
const MODEL_RIG = 'assets/boss/hydre3d/hydre-creature-rig.glb?v=' + GLB_V;
const MODEL_STATIC = 'assets/boss/hydre3d/hydre-creature.glb?v=' + GLB_V;

export function initHydre3D() {
  if (started || failed) return;
  started = true;
  const canvas = document.createElement('canvas');          // HORS-ÉCRAN (jamais dans le DOM)
  renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(1.5);                               // PERF : 1,5× interne (900×1200) suffit une fois ré-échantillonné par drawImage → ~2× moins de fill qu'en 2× (MSAA coupé : le sur-échantillonnage 1,5× + le downscale de drawImage lissent déjà)
  renderer.setSize(W, H, false);                             // buffer 2W×2H, canvas logique W×H
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;                       // ↓ 1.15 : moins « fluo » global

  scene = new THREE.Scene();
  cam = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -4000, 4000);
  cam.position.set(0, 0, 1000); cam.lookAt(0, 0, 0);

  const key = new THREE.DirectionalLight(0xfff0dd, 2.3); key.position.set(0.4, 0.7, 1);
  const fill = new THREE.DirectionalLight(0x6fb0ff, 0.6); fill.position.set(-0.7, 0.1, 0.5);
  const rim = new THREE.DirectionalLight(0x8fbf5a, 0.85); rim.position.set(-0.3, 0.5, -1); // ↓ intensité + désaturé : moins « vert fluo »
  const amb = new THREE.AmbientLight(0x223044, 0.9);
  scene.add(key, fill, rim, amb);

  const loader = new GLTFLoader();
  const onLoad = (gltf) => {
    const m = gltf.scene;
    const box = new THREE.Box3().setFromObject(m);
    modelH = Math.max(1e-3, box.max.y - box.min.y);
    const c = box.getCenter(new THREE.Vector3());
    m.position.sub(c);                                       // pivot centré
    const holder = new THREE.Group(); holder.add(m); scene.add(holder); root = holder;
    if (gltf.animations && gltf.animations.length) {         // modèle ANIMÉ
      mixer = new THREE.AnimationMixer(m);
      for (const cl of gltf.animations) clips[cl.name.toLowerCase()] = cl;
      setHydre3DClip('idle');
    }
    const byName = {};                                      // chaînes de cou (neck-reach) par nom d'os
    m.traverse(o => { if (o.isBone) byName[o.name.toLowerCase()] = o; });
    for (const s of ['c', 'l', 'r']) headBones[s] = byName['cranium_' + s] || null; // ancre de gueule par côté
    for (const side of ['c', 'l', 'r']) {
      const arr = [];
      for (let i = 1; i <= 6; i++) { const b = byName['vertebre_' + side + '_' + i]; if (b) arr.push(b); }
      chains[side] = arr;                                    // racine → … → DERNIÈRE vertèbre (le crâne est son ENFANT : il suit tout seul, « un seul corps »)
    }
    // Cible des « tentacules » : les éventails ÉPINEUX du bas (|x|>0,7 et y<0,8 dans l'espace
    // modèle, bbox X±2,64 Y[-0,85;3,02]). Amplitude croissante vers les POINTES (|x| grand, y bas).
    m.traverse(o => {
      if (o.isMesh && /carapace/i.test(o.name) && o.geometry && o.geometry.attributes.position) {
        o.frustumCulled = false;                             // les sommets bougent → pas de culling abusif
        const p = o.geometry.attributes.position.array;
        const part = { mesh: o, orig: Float32Array.from(p), idx: [], rx: [], ry: [], sgn: [], d: [] };
        for (let i = 0; i < p.length; i += 3) {
          const x = p[i], y = p[i + 1], ax = Math.abs(x);
          if (ax > 0.7 && y < 0.8) {                        // les éventails épineux du bas
            const sg = x < 0 ? -1 : 1, rx = x - sg * 0.9, ry = y - 0.5; // RELATIF au pivot (base de l'éventail)
            part.idx.push(i); part.sgn.push(sg);
            part.rx.push(rx); part.ry.push(ry); part.d.push(Math.hypot(rx, ry)); // distance à la base = position le long du « bras »
          }
        }
        if (part.idx.length) carParts.push(part);
      }
    });
    // Le maillage « Cou » rend un vert PLUS CLAIR que le corps (Carapace) — quand
    // le cou s'allonge, l'écart saute aux yeux. On ASSOMBRIT sa teinte pour qu'il
    // colle au corps (matériau cloné → on ne touche pas aux autres maillages).
    m.traverse(o => {
      if (o.isMesh && /^cou/i.test(o.name) && o.material) {
        const tint = (mm) => { const c = mm.clone(); if (c.color) c.color.multiplyScalar(0.52); if (c.emissive) c.emissive.multiplyScalar(0.3); return c; };
        o.material = Array.isArray(o.material) ? o.material.map(tint) : tint(o.material);
      }
    });
    // CŒUR QUI BAT — 1) centre = centroïde du maillage « Membrane » (le sac du cœur)
    m.traverse(o => {
      if (o.isMesh && o.geometry && /membrane/i.test((o.material && o.material.name) || '')) {
        const p = o.geometry.attributes.position.array; let sx = 0, sy = 0, sz = 0, ct = 0;
        for (let i = 0; i < p.length; i += 3) { sx += p[i]; sy += p[i + 1]; sz += p[i + 2]; ct++; }
        if (ct) coreC = [sx / ct, sy / ct, sz / ct];
      }
    });
    // 2) sommets du cœur = TOUT le maillage Membrane + les Luciferine PROCHES du centre (pas les yeux des têtes)
    const [cx, cy, cz] = coreC, CR2 = 1.15 * 1.15;
    m.traverse(o => {
      if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
      const name = (o.material && o.material.name) || '';
      const isMemb = /membrane/i.test(name), isLuci = /lucif/i.test(name);
      if (!isMemb && !isLuci) return;
      const p = o.geometry.attributes.position.array, idx = [];
      for (let i = 0; i < p.length; i += 3) {
        const dx = p[i] - cx, dy = p[i + 1] - cy, dz = p[i + 2] - cz;
        if (isMemb || dx * dx + dy * dy + dz * dz < CR2) idx.push(i);
      }
      if (!idx.length) return;
      o.frustumCulled = false;
      coreParts.push({ mesh: o, orig: Float32Array.from(p), idx });
      if (o.material && o.material.emissive) {              // matériau ISOLÉ (clone) → pulse sans toucher aux yeux
        o.material = o.material.clone();
        o.material.userData._baseEmis = o.material.emissiveIntensity || 1;
        coreMats.push(o.material);
      }
    });
    // PRÉCHAUFFE SANS FREEZE : compile les shaders (skinning + PBR) de façon ASYNCHRONE
    // (KHR_parallel_shader_compile → le GPU compile en tâche de fond, le thread principal
    // NE BLOQUE PAS) puis une 1ʳᵉ image hors-écran, et seulement là on se déclare prêt.
    // Le tout pendant le préchargement (constructeur du boss, durant l'entrée) → l'arrivée
    // ne paie plus la compilation. Repli synchrone si compileAsync indisponible.
    root.scale.setScalar(50);
    const finish = () => { try { renderer.render(scene, cam); } catch (e) { /* no-op */ } ready = true; };
    if (renderer.compileAsync) renderer.compileAsync(scene, cam).then(finish).catch(finish);
    else { try { renderer.compile(scene, cam); } catch (e) { /* no-op */ } finish(); }
  };
  // rig d'abord, statique en repli
  loader.load(MODEL_RIG, onLoad, undefined,
    () => loader.load(MODEL_STATIC, onLoad, undefined, () => { failed = true; }));
}

export function hydre3DReady() { return ready; }
export function hydre3DAnimated() { return !!mixer; }

// NECK-REACH : dit au module quelle tête mord (0=gauche,1=centre,2=droite) et VERS
// QUEL point écran (px jeu) sa gueule doit s'allonger. strength 0..1 (ramp). side<0
// ou strength 0 = pas d'allongement. Appelé chaque frame par le jeu.
export function setHydre3DBite(side, sx, sy, strength) {
  const s = strength < 0 ? 0 : strength > 1 ? 1 : strength;
  // EXTENSION (force qui monte, ou nouveau côté) : on suit la cible vivante (le vaisseau bouge, le cou le piste).
  // RETRAIT (force qui descend) : on GÈLE la cible → le cou se rétracte le long de la MÊME ligne qu'il a tendue,
  // au lieu de viser une cible qui remonte (ce qui le faisait balayer SOUS le corps au retour).
  if (side !== biteSide || s >= biteStr) { biteSX = sx; biteSY = sy; }
  biteSide = side;
  biteStr = s;
}

// Joue un clip nommé avec fondu — no-op si pas d'anim ou clip absent ou déjà actif.
export function setHydre3DClip(name) {
  if (!mixer) return;
  name = (name || 'idle').toLowerCase();
  if (name === curName) return;
  const clip = clips[name] || (name.indexOf('bite') === 0 ? clips['bite'] : null) || clips['idle']; if (!clip) return; // bite_l/bite_r → repli 'bite' tant que les variantes ne sont pas dans le glb
  const next = mixer.clipAction(clip);
  next.enabled = true; next.setEffectiveWeight(1); next.reset().play();
  if (curAction && curAction !== next) curAction.crossFadeTo(next, 0.2, false);
  curAction = next; curName = name;
}

// Point faible EXPOSÉ (cabrage / openState 2) → le cœur s'embrase + bat plus fort.
export function setHydre3DExposed(on) { coreExposeTgt = on ? 1 : 0; }

// Pose la créature au boss et rend UNE image. cx/cy = centre voulu (px jeu),
// pxH = hauteur voulue (px), t = horloge (s).
export function renderHydre3D(cx, cy, pxH, t) {
  if (!ready || !renderer) return;
  const dt = lastT < 0 ? 0 : Math.min(0.05, Math.max(0, t - lastT));
  lastT = t;
  if (mixer) mixer.update(dt);

  const worldX = cx - W / 2;
  const worldY = H / 2 - cy;                                 // flip : le jeu a +Y vers le BAS
  const s = pxH / modelH;
  if (mixer) {
    // le clip porte l'animation ; juste un très léger flottement d'ensemble
    const bob = Math.sin(t * 1.3) * pxH * 0.006;
    root.position.set(worldX, worldY + bob, 0);
    root.rotation.set(0, 0, 0);
    root.scale.setScalar(s);
  } else {
    // statique : flottement procédural (respiration + balancement)
    const bob = Math.sin(t * 1.5) * pxH * 0.012;
    const sway = Math.sin(t * 0.8) * 0.05;
    const breathe = 1 + Math.sin(t * 1.5) * 0.015;
    root.position.set(worldX, worldY + bob, 0);
    root.rotation.set(0, sway, Math.sin(t * 1.1) * 0.015);
    root.scale.set(s * breathe, s * (2 - breathe), s);
  }
  // APPENDICES (« tentacules ») — mouvement de PIEUVRE : une onde de COURBURE voyage le long
  // de chaque bras (l'angle de rotation autour de la base CROÎT avec la distance → les pointes
  // s'enroulent/ondulent le plus), déphasée dans le temps → ça se tord et déroule en continu,
  // gauche/droite en opposition. Sans toucher aux têtes (os Corps, elles).
  const tw = t * 1.5, baseFlap = Math.sin(t * 1.3) * 0.05;
  for (let pi = 0; pi < carParts.length; pi++) {
    const part = carParts[pi], arr = part.mesh.geometry.attributes.position.array, idx = part.idx;
    for (let n = 0; n < idx.length; n++) {
      const i = idx[n], sg = part.sgn[n], rx = part.rx[n], ry = part.ry[n], d = part.d[n];
      // onde qui voyage vers la pointe (−d) ; amplitude ∝ distance → enroulement pieuvre ; G/D en opposition
      const ang = Math.sin(tw - d * 1.8 + (sg < 0 ? 0 : Math.PI)) * 0.13 * d + (sg < 0 ? baseFlap : -baseFlap);
      const c = Math.cos(ang), s = Math.sin(ang);
      arr[i]     = sg * 0.9 + rx * c - ry * s;                // rotation autour du pivot, angle variable le long du bras
      arr[i + 1] = 0.5     + rx * s + ry * c;
    }
    part.mesh.geometry.attributes.position.needsUpdate = true;
  }
  // CŒUR QUI BAT — gonflement rythmé autour du centre + pulsation de l'émission (lub-dub).
  if (coreParts.length) {
    coreExpose += (coreExposeTgt - coreExpose) * 0.1;        // vers l'état exposé, en douceur
    const hb = heartbeat(t), fl = coreExpose;
    const sc = 1 + hb * (0.085 + fl * 0.12);                 // bat plus AMPLE quand exposé
    const cx = coreC[0], cy = coreC[1], cz = coreC[2];
    for (let pi = 0; pi < coreParts.length; pi++) {
      const part = coreParts[pi], arr = part.mesh.geometry.attributes.position.array, O = part.orig, idx = part.idx;
      for (let n = 0; n < idx.length; n++) {
        const i = idx[n];
        arr[i]     = cx + (O[i]     - cx) * sc;
        arr[i + 1] = cy + (O[i + 1] - cy) * sc;
        arr[i + 2] = cz + (O[i + 2] - cz) * sc;
      }
      part.mesh.geometry.attributes.position.needsUpdate = true;
    }
    for (let mi = 0; mi < coreMats.length; mi++) {
      const mat = coreMats[mi];
      mat.emissiveIntensity = mat.userData._baseEmis * (0.7 + hb * 0.95) * (1 + fl * 1.3); // la lueur bat avec le cœur ; EMBRASE quand exposé
    }
  }
  // NECK-REACH : on ALLONGE le cou de la tête qui mord pour que sa gueule atteigne
  // le vaisseau OÙ QU'IL SOIT à l'écran — le corps reste planté, seul le crâne (et
  // la chair du cou, par le skin) se tend. Après mixer.update (le clip a posé les
  // os) et après la pose du root, on déplace le crâne actif vers la cible.
  if (biteStr > 0.01 && mixer) {
    const chain = biteSide === 0 ? chains.l : biteSide === 2 ? chains.r : chains.c;
    if (chain && chain.length) {
      scene.updateMatrixWorld(true);                        // matrices à jour (root + clip)
      const n = chain.length;
      for (let k = 0; k < n; k++) chain[k].getWorldPosition(_cw[k]); // positions du CLIP d'abord (pas de compounding des tirages)
      _tgt.set(biteSX - W / 2, H / 2 - biteSY, 120);        // cible : vaisseau, en PLAN AVANT (z=120 → cou devant la carapace)
      const str = biteStr < 1 ? biteStr : 1;
      for (let k = 0; k < n; k++) {                         // chaque vertèbre vise SON point sur la LIGNE base→cible
        const bone = chain[k];
        // CONVEXE (puissance 1,8) : les 2 premières vertèbres restent TASSÉES près de la douille du corps
        // (le cou ÉMERGE bien du corps, reste ATTACHÉ), l'allonge se concentre vers la POINTE.
        const u = n > 1 ? k / (n - 1) : 1;
        const param = u * u * (u * 0.8 + 0.2);              // ≈ u^1,8 : convexe, racine bien ancrée
        _des.copy(_cw[0]).lerp(_tgt, param);                // point sur la DROITE base→cible → cou LISSE, pas de coude
        _des.lerpVectors(_cw[k], _des, str);                // mélange pose-clip → ligne selon la force → retour LISSE (plus de « ressort »)
        // PROFONDEUR : le front de la carapace/du bombé est à ~120px. La tête du MILIEU drape son cou
        // DEVANT tout le corps → DÈS la 1ʳᵉ vertèbre après la douille on passe nettement DEVANT (plancher
        // 0,4 → z ~155, > 120) pour que le cou soit VISIBLE de haut en bas (sinon le haut est occulté et il
        // « démarre » à mi-corps). SEULE la racine (k=0) reste à la douille (cachée derrière l'amas de têtes).
        const zw = k === 0 ? 0 : Math.min(1, 0.4 + u * 2.3);
        _des.z = _cw[k].z + (175 - _cw[k].z) * zw * str;
        _des.applyMatrix4(_m.copy(bone.parent.matrixWorld).invert()); // → local à son parent (mis à jour)
        bone.position.copy(_des);
        bone.updateWorldMatrix(false, false);              // l'os suivant lit SA nouvelle position monde
      }
    }
  }
  renderer.render(scene, cam);
  // GUEULES → ÉCRAN : la caméra ortho mappe 1:1 le monde aux px jeu (worldX=cx−W/2,
  // worldY=H/2−cy) → l'inverse donne la position écran de chaque crâne. Le jeu LIT ça
  // (getHydre3DMouth) pour faire naître les crachats/salves depuis les VRAIES gueules.
  if (headBones.c || headBones.l || headBones.r) {
    const map = { l: 0, c: 1, r: 2 };
    for (const sde of ['l', 'c', 'r']) {
      const b = headBones[sde]; if (!b) continue;
      b.getWorldPosition(_cur);
      let o = mouthScreen[map[sde]]; if (!o) o = mouthScreen[map[sde]] = { x: 0, y: 0 };
      o.x = _cur.x + W / 2; o.y = H / 2 - _cur.y;
    }
    mouthValid = true;
  }
}

// Position ÉCRAN (px jeu) de la gueule du côté donné (0=gauche·1=centre·2=droite),
// ou null si le modèle 3D n'est pas prêt. Lue par boss.js pour ANCRER les projectiles.
export function getHydre3DMouth(side) { return (mouthValid && side >= 0 && side < 3) ? mouthScreen[side] : null; }

export function getHydre3DCanvas() { return renderer ? renderer.domElement : null; }
