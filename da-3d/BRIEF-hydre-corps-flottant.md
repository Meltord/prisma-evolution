# BRIEF — Hydre : CORPS FLOTTANT (créature de l'espace, PAS de pattes de marche)

## Correctif demandé par le user
La créature `hydre-creature-proto.glb` (sources `da-3d/src/full_hydra.py`) a 6
**pattes griffues articulées** plantées vers le bas → on dirait un animal
terrestre **debout qui marche**. FAUX. L'Hydre est une **créature de l'ESPACE
qui FLOTTE/PLANE** (shmup vertical, le boss lévite). Dans la version 2D, la base
du corps était des **POINTES / « bras » épineux qui s'écartent** (look ruche /
artichaut), pas des pattes.

## CE RUN — refaire le bas du corps
1. **SUPPRIME les 6 pattes de marche** (articulations + genoux + pose plantée).
2. **Base flottante** à la place : la carapace se **referme en dôme/pointe**
   vers le bas (ventre blindé arrondi ou légèrement effilé), entourée d'une
   **couronne de « bras » épineux** (6-8 pointes/griffes carénées) qui
   **s'écartent et se recourbent vers l'extérieur** — comme des membres de
   créature flottante, PAS posés sur un sol. Rien ne « touche terre ».
3. Garde TOUT le reste intact : les 3 têtes, les 3 cous épineux, la carapace
   alvéolée, les arêtes dorsales, le **cœur vert émissif**. Même style sculpt+PBR
   (vraie géométrie, matières procédurales valides 360°, pas de projection).
4. L'ensemble doit lire comme **en lévitation** : silhouette qui se resserre vers
   le bas (pas de large base d'appui), bras épineux déployés autour.
5. **Export** : écrase `da-3d/webgl-proto/models/hydre-creature-proto.glb`
   (binaire, maps embarquées, +Y haut, face +Z, centré origine). Garde les mêmes
   noms de nœuds (`Cou`/`Tete` L/C/R, `Carapace`) pour que le rig suive.
6. **Rends 4 PNG multi-angles** (face/3-4/profil/dos, préfixe
   `hydre-flottant-`) dans `da-3d/renders/` + maj `da-3d/CODEX-hydre-creature-rapport.md`
   (ce qui a changé). Montre bien qu'il n'y a plus de pattes de marche et que la
   silhouette flotte.

## APRÈS (pas ce run)
Une fois le corps flottant validé → re-rig (armature + idle/bite/roar) sur le
nouveau corps (le rig précédent `hydre-creature-rig.glb` sera refait).

## Règles
- NE touche À RIEN hors `da-3d/`. Dev only, aucun déploiement, aucun git.
- NE supprime pas les autres `.glb` (`hydre-head.glb`, `hydre-head-proto.glb`,
  `hydre-creature-rig.glb`).
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender -b -P <script>`.
