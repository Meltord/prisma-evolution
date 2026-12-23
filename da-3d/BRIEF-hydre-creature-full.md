# BRIEF — Hydre créature COMPLÈTE sculpt+PBR (rotation libre) — cous + corps + assemblage

## Contexte
Le proto TÊTE sculpt+PBR est VALIDÉ (tient sous tous les angles, confirmé en
temps réel Three.js) : `da-3d/webgl-proto/models/hydre-head-proto.glb`. On passe
à la créature complète, MÊME approche (vraie géométrie en relief + PBR procédural
SANS projection mono-angle, valide 360°).

## CE RUN — cous + corps + assemblage (3 têtes)
1. **COUS (×3)** : tubes coniques sculptés, **scutes ventraux** + **arête dorsale
   épineuse**, écailles en relief (même langage que la tête). Longueur pour 3
   têtes en éventail (vue de face du jeu). Chaque cou doit pouvoir accueillir une
   tête à son extrémité.
2. **CORPS** : dôme/carapace **à alvéoles de ruche** faites de VRAIES plaques
   carénées qui se chevauchent (pas une sphère texturée), **arêtes dorsales**,
   **pattes griffues** à la base, et au centre le **cœur vert bioluminescent**
   (émission). Tient de dos aussi (plaques réelles).
3. **ASSEMBLAGE** : réutilise `hydre-head-proto.glb` (ou son mesh source) pour les
   **3 têtes**, posées au bout des 3 cous, en éventail (L/C/R), orientées vers
   l'avant +Z. Cohérence d'échelle et de matière entre tête/cou/corps.
4. **PBR** procédural partout (baseColor/normal/roughness/emissive bakés en atlas),
   Principled only, émission sur cœur + yeux/cellules. +Y up, face +Z, créature
   centrée origine, ~4-5 u de haut.
5. **Export** `da-3d/webgl-proto/models/hydre-creature-proto.glb` (binaire, maps
   embarquées).
6. **Rends 4 PNG multi-angles** (face / 3-4 / profil / dos) dans `da-3d/renders/`
   (préfixe `hydre-creature-proto-`) — prouver que la CRÉATURE ENTIÈRE tient 360°.

Livrable : le `.glb` créature + 4 rendus + rapport
`da-3d/CODEX-hydre-creature-rapport.md` (technique + honnête sur le niveau de
détail et les raccords tête/cou/corps).

## APRÈS (pas ce run)
Armature : chaîne d'os par cou + os mâchoire par tête, skin, actions `idle`
(respiration + ondulation des cous), `bite` (cabrage→plongée→retour + mâchoire),
`roar`. Ré-export avec animations. Puis Claude intègre au jeu.

## Règles
- NE touche À RIEN hors `da-3d/` (ni `src/`, ni le jeu, ni `assets/boss/`).
- Dev only, aucun déploiement, aucun git.
- NE supprime PAS les `.glb` existants (`hydre-head.glb`, `hydre-head-proto.glb`).
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender -b -P <script>`.
