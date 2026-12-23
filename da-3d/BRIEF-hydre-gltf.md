# BRIEF — Export glTF de l'Hydre pour rendu 3D TEMPS RÉEL (Three.js/WebGL)

## Contexte / décision
On ARRÊTE les sprite-sheets 2D pour l'Hydre. Le user veut une vraie bête 3D qui
bouge en volume (têtes qui tournent, cou qui ondule, mâchoire qui s'ouvre) —
plus de boucles de sprites, plus de « ça se voit que c'est de la 2D ».

Claude a déjà monté le **harnais de rendu** côté navigateur :
`da-3d/webgl-proto/hydre3d.html` (Three.js vendored, caméra vue de face légèrement
en plongée, éclairage 3 points, boucle 60 fps). Il charge
`da-3d/webgl-proto/models/hydre-head.glb` s'il existe, sinon un placeholder.
**Ta mission : produire ce .glb depuis Blender.**

## LE point dur = la TEXTURE
Aujourd'hui le détail « beau » de l'Hydre vient d'un **concept IA 2D projeté en
Émission depuis UNE caméra** (`da-3d/src/hydre_project.py` sur
`hydre_creature.blend`). Ça ne s'exporte PAS tel quel en glTF (un glTF a besoin
d'une texture CUITE sur des UV, pas d'une projection live). Il faut donc **BAKER**
la projection en texture UV.

## ÉTAPE A (CE run) — un .glb STATIQUE texturé, pour valider le LOOK
1. Pars de `da-3d/src/hydre_creature.blend` (la créature complète : dôme corps +
   3 cous + 3 têtes, placée pour la vue de face du concept
   `hydre-ensemble-3tetes.png`).
2. **UV unwrap** propre de la géométrie (Smart UV Project suffit pour commencer).
3. **Bake** le résultat de la projection concept (l'Émission actuelle) vers une
   **texture UV** (Cycles, type EMIT ou DIFFUSE, 2048²). Objectif : que la texture
   cuite reproduise le concept vu ~de face.
4. Assigne un matériau exportable : `baseColor` = la texture cuite ; garde une
   petite **émission verte** pour le cœur si simple (sinon on la refera en
   Three.js). Matériau Principled standard (pas de node exotique non-glTF).
5. **Export glTF binaire** `.glb` → `da-3d/webgl-proto/models/hydre-head.glb`
   - +Y up (convention glTF/Three.js), applique les transforms, inclus la
     texture dans le .glb (format binaire embarqué).
   - Échelle raisonnable (créature ~4-5 unités de haut), centrée sur l'origine,
     face vers +Z (vers la caméra), base du corps vers le bas.
6. **Rends un PNG de contrôle** depuis ~la caméra du jeu (face, légère plongée)
   avec la texture CUITE (pas la projection) pour qu'on compare au concept.

Livrable A : `da-3d/webgl-proto/models/hydre-head.glb` + un PNG de contrôle dans
`da-3d/renders/` + un court rapport `da-3d/CODEX-hydre-gltf-rapport.md` (ce que
tu as fait, réglages de bake, limites : jusqu'à quel angle la texture tient).

## ÉTAPE B (run SUIVANT, NE PAS faire maintenant) — armature + animations
Une fois le look validé : squelette (chaîne d'os par cou + os mâchoire par tête),
skin, actions `idle` (ondulation) + `bite` (cabrage→plongée→retour, mâchoire) +
`roar`, ré-export avec animations dans le .glb.

## Règles
- NE touche À RIEN hors `da-3d/` (surtout pas `src/`, pas le jeu, pas les
  sprite-sheets `assets/boss/hydre3d/` qui restent le fallback actuel).
- Travail DEV uniquement, aucun déploiement, aucun git push.
- Si le bake de la projection rend mal (silhouette qui dépasse, bords), dis-le
  franchement dans le rapport : on décidera si on passe à un vrai sculpt+PBR.
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender -b <blend> -P <script>`.
