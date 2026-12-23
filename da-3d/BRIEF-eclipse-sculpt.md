# Éclipse 3D — sculpt + PBR + rig + clips (SOLEIL NOIR / dualité jour-nuit)

Même pipeline que l'Hydre / Chimère / Monolithe / Prisme (livrés). Conventions :
+Y up, FACE +Z, centré, hauteur ~3 u, décimé, GLB < 6 Mo, PBR, textures
embarquées, rig + 8 clips 40 Hz, master hi-res gardé.

## DA de l'Éclipse (à respecter)
- C'est **L'ÉCLIPSE / LE SOLEIL NOIR** : un **disque sombre** (le soleil éclipsé)
  cerné d'une **COURONNE D'OR rayonnante**, avec un **croissant de LUNE** décalé
  EN PROFONDEUR derrière. Dualité **JOUR / NUIT** (elle inverse le monde : jour =
  dégâts ×2, nuit = ×½). Registre : cosmique, solaire, solennel.
- **Palette** : disque sombre violet-noir `#241f33` / `#3a2f58`, **couronne OR**
  `#ffcf5c` / or pâle `#ffe9a3` (rayons qui palpitent), lune argentée froide.
- Structure : un grand **DISQUE central** (face au joueur) dont le cœur est sombre
  (soleil noir) et le pourtour une **couronne d'or articulée** (pétales/rayons qui
  s'écartent et palpitent). Un **croissant de lune** argenté décalé derrière/à
  côté. Pendant la TOTALITÉ, garder une **découpe sombre nette** (le disque noir
  se lit). Un **cœur** lumineux au centre du disque (point faible, matériau
  `Coeur`/`Membrane`/`Luciferine`). FLOTTANT, aucun appui au sol.

## RIG — os explicites
- Racine : `Astre`.
- `soleil` (le disque central), `lune` (le croissant, décalé en z),
  `rayon_1..8` (les rayons/pétales de la couronne, qui s'écartent),
  `coeur` (le cœur central qui pulse).
≤ 4 influences/sommet.

## CLIPS (noms EXACTS, 40 Hz)
1. `idle` (3 s, boucle) — flottement : rotation lente, la couronne respire, la lune
   dérive doucement.
2. `aube` (1 s) — passage vers le JOUR : la couronne d'or s'EMBRASE, les rayons
   s'écartent (le monde s'éclaire — télégraphe du ×2).
3. `jour` (1,3 s, boucle) — plein JOUR : couronne pleine, or éclatant.
4. `occultation` (1 s) — la LUNE glisse DEVANT le disque (l'annonce de la bascule).
5. `totalite` (1,3 s, boucle) — TOTALITÉ : disque NOIR, seule la couronne d'or
   rayonne autour (découpe sombre nette), le cœur à nu palpite.
6. `nuit` (1,3 s, boucle) — NUIT : la lune domine, teinte froide, couronne réduite.
7. `rear`/`flare` (1 s) — éruption solaire : les rayons jaillissent d'un coup
   (télégraphe d'attaque).
8. `death` (1,5 s) — le disque s'éteint et s'effondre.

## LIVRABLES
- `webgl-proto/models/eclipse-rig.glb` (décimé) + master `eclipse-rig-HIRES-master.glb`.
- Renders `renders/eclipse-{face,trois-quarts,profil,dos}.png`.
- Rapport `CODEX-eclipse-rapport.md` (tris/matériaux/os/clips/centroïde cœur/poids).

Règle absolue : elle FLOTTE, la découpe sombre du disque reste lisible, la
couronne d'or rayonne, la lune est décalée en profondeur. Vérifie le GLB final.
Blender à /Applications/Blender.app/Contents/MacOS/Blender.
