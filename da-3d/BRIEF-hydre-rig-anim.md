# BRIEF — Hydre : ARMATURE + ANIMATIONS (export glTF animé)

## Contexte
La créature complète sculpt+PBR est validée (tient 360°, confirmée en temps réel
Three.js) : `da-3d/webgl-proto/models/hydre-creature-proto.glb`, sources
`da-3d/src/full_hydra.py`. Nœuds : `Cou`/`Tete` suffixés L/C/R (gauche→droite vue
de face), `Carapace` (pattes + cœur). Mâchoire `Jaw` enfant de `Skull`, pivot
local connu, axe X local. +Y haut, face +Z.

Dernière étape de modélisation avant intégration jeu : **rigger + animer**.

## CE RUN — armature, skin, 3 actions, export animé
1. **Armature** :
   - Une **chaîne d'os par cou** (≈5-6 os) qui suit la courbe du cou, de la base
     (corps) jusqu'à la tête.
   - Un **os de mâchoire par tête** (ouvre/ferme `Jaw` autour de son pivot).
   - Un os racine corps (pour la respiration/les petits mouvements du dôme).
2. **Skinning** : weights automatiques + NETTOYAGE (la créature a des volumes qui
   se chevauchent et des pièces non soudées aux bases de cou/genoux — vérifie les
   intersections, limite les poids à 4 os/sommet, lisse les bases de cou).
3. **3 actions** (NLA/clips nommés, exportés dans le glb) :
   - `idle` (~3 s boucle) : respiration du corps + **ondulation lente des 3 cous**
     (déphasés) + micro-mouvement des têtes. Vivant, organique.
   - `bite` (~1,5 s) : une tête (fais-la sur la tête **C** centrale) se **cabre →
     plonge vers l'avant/bas → tient → revient**, mâchoire grande ouverte à la
     plongée puis **claque**. Les deux autres cous réagissent légèrement.
   - `roar` (~1,5 s) : les 3 têtes se dressent, **mâchoires ouvertes**, petit
     tremblement. (Pas de son, c'est Claude qui gère l'audio côté jeu.)
4. **Export** `da-3d/webgl-proto/models/hydre-creature-rig.glb` (binaire, maps
   embarquées, **animations incluses**, noms de clips = `idle`/`bite`/`roar`).
5. **Preview** : rends 3 PNG (une pose clé de chaque action) dans `da-3d/renders/`
   (préfixe `hydre-rig-`) + un court `da-3d/CODEX-hydre-rig-rapport.md` (os posés,
   qualité des déformations, pièges de skin, noms exacts des clips).

## Règles
- NE touche À RIEN hors `da-3d/` (ni `src/` du jeu, ni `assets/boss/`).
- Dev only, aucun déploiement, aucun git. NE supprime aucun `.glb` existant.
- Si le skinning casse (déformations moches), dis-le franchement dans le rapport
  et livre au moins l'`idle` propre — on itérera sur bite/roar.
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender -b -P <script>`.
