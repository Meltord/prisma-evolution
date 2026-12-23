# Prisme 3D — sculpt + PBR + rig + clips (CRISTAL DE LUMIÈRE, réfraction, laser)

Même pipeline que l'Hydre / la Chimère / le Monolithe (déjà livrés). Mêmes
conventions : +Y up, FACE vers +Z, centré origine, hauteur ~3 unités, décimé,
GLB < 6 Mo, PBR, textures embarquées, rig + 8 clips 40 Hz, master hi-res gardé.

## DA du Prisme (à respecter)
- C'est **LE PRISME** : un **cristal de verre** anguleux et effilé qui FLOTTE,
  qui RÉFRACTE la lumière (arcs-en-ciel) et **renvoie les tirs** (thème « qui
  tire sur moi se tire dessus »). Registre : verre, lumière, spectre.
- **Palette** : verre bleu glacier `#8fd0ff` / cyan `#9ff3ff`, irisations
  arc-en-ciel (rose `#f2a9e8`, violet `#b48cff`), et **BLANC PUR réservé au POINT
  DE SORTIE DU RAYON** (le laser). Surfaces translucides/facettées qui dispersent.
- Structure : un **grand cristal central effilé** (prisme/obélisque facetté)
  entouré de **facettes SATELLITES** (éclats de cristal qui orbitent/flottent
  autour, se réalignent quand il vise). Un **cœur lumineux** au centre du cristal
  (le point faible, matériau nommé `Coeur`/`Membrane`/`Luciferine`). FLOTTANT,
  aucun appui au sol.
- Pour la réfraction en temps réel (coûteuse), SIMULE : matériaux translucides
  (transmission/`transmission` ou alpha + émission spectrale), liserés irisés sur
  les arêtes, reflets d'environnement légers. Pas besoin de vraie transmission.

## RIG — os explicites
- Racine : `Cristal`.
- Facettes satellites : `facette_1..6` (enfants de `Cristal`) — elles orbitent et
  se réalignent.
- Émetteur du rayon : `canon` (l'os d'où part le laser, en haut/avant du cristal)
  — le moteur lira son orientation.
- Optionnel : `coeur` (l'os du cœur, pour le faire pulser).
≤ 4 influences/sommet. Facettes rigides.

## CLIPS (noms EXACTS, 40 Hz)
1. `idle` (3 s, boucle) — flottement : le cristal tourne/dérive doucement, les
   facettes orbitent, irisations qui glissent.
2. `align` (1 s) — les facettes satellites se RÉALIGNENT (se dressent vers l'avant,
   il « verrouille » : télégraphe).
3. `charge` (1,2 s) — le cœur et le `canon` se CHARGENT (émission blanche qui monte,
   convergence de la lumière vers le point de sortie).
4. `laser` (1 s, boucle) — phase 3 : le RAYON blanc jaillit du `canon` (le faisceau
   lui-même est dessiné côté moteur ; ici la gueule/canon s'ouvre et irradie).
5. `reflect` (0,6 s) — il ENCAISSE/renvoie un tir (petit flash + facettes qui
   vibrent) — le thème « se tire dessus ».
6. `core` (1,3 s, boucle) — point faible exposé : le cœur à nu PULSE, les facettes
   écartées.
7. `spin` (1,3 s) — rotation rapide menaçante (couronne de facettes qui tourne).
8. `death` (1,5 s) — il se FENDILLE et VOLE EN ÉCLATS (les facettes se dispersent).

## LIVRABLES
- `webgl-proto/models/prisme-rig.glb` (décimé) + master `prisme-rig-HIRES-master.glb`.
- Renders `renders/prisme-{face,trois-quarts,profil,dos}.png`.
- Rapport `CODEX-prisme-rapport.md` (tris/matériaux/os/clips/centroïde cœur/poids).

Règle absolue : il FLOTTE, le BLANC est réservé au rayon, les irisations
arc-en-ciel sur les arêtes. Vérifie le GLB final (rig + 8 clips + matériaux).
Blender à /Applications/Blender.app/Contents/MacOS/Blender.
