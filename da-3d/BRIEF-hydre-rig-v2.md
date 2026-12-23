# BRIEF — Hydre : ARMATURE + ANIMATIONS (corps FLOTTANT) — clips façon version sprite

## Contexte
Corps FLOTTANT validé et intégré au jeu : `da-3d/webgl-proto/models/hydre-creature-proto.glb`
(sources `da-3d/src/full_hydra.py` — plus de pattes, base effilée + bras épineux).
Nœuds : `Cou`/`Tete` suffixés L/C/R (gauche→droite vue de face), `Carapace`
(corps + bras + cœur). Mâchoire `Jaw` enfant de `Skull` par tête. +Y haut, face +Z.

On veut l'animer pour qu'elle fasse **les MÊMES actions que la version 2D sprite**
du jeu, pilotées par Claude côté moteur (il lira l'état du boss et jouera le clip).

## CE RUN — armature + skin + CLIPS NOMMÉS, export animé
1. **Armature** : une chaîne d'os par cou (≈5-6 os) suivant la courbe, un os
   mâchoire par tête (ouvre/ferme `Jaw`), un os racine corps (respiration/flottement).
2. **Skin** : poids auto + nettoyage (volumes qui se chevauchent, bases de cou/
   bras non soudés → lisser, max 4 os/sommet).
3. **CLIPS** (noms EXACTS, exportés dans le glb) — doivent matcher les états sprite :
   - `idle` (~3 s, boucle) : respiration + **ondulation lente des 3 cous** déphasés + flottement.
   - `rear` (~1 s puis tenue) : **CABRAGE** — les 3 têtes se DRESSENT vers le haut,
     gueules entrouvertes, corps qui se gonfle (c'est le tell « frappe le cœur quand
     elle se cabre »). Fin de clip = pose dressée tenue.
   - `bite` (~1,2 s) : la tête **C** (centrale) se cabre → **plonge vers l'avant/bas**
     → mâchoire grande ouverte → **claque** → revient. Les 2 autres suivent un peu.
   - `spit` (~0,8 s) : une tête recule, **mâchoire s'ouvre et crache** vers l'avant
     (crachat/salve), puis referme.
   - `breath` (~1,5 s, boucle possible) : la tête centrale **grande gueule ouverte
     soutenue** (le gros souffle), corps en appui.
   - `roar` (~1,3 s) : les 3 têtes gueules ouvertes + léger tremblement.
4. **Export** `da-3d/webgl-proto/models/hydre-creature-rig.glb` (binaire, maps
   embarquées, **toutes les animations incluses**, noms de clips =
   `idle`/`rear`/`bite`/`spit`/`breath`/`roar`).
5. **Preview** : 1 PNG pose clé par clip dans `da-3d/renders/` (préfixe `hydre-rig-`)
   + `da-3d/CODEX-hydre-rig-rapport.md` (os, qualité des déformations, pièges de
   skin, **liste exacte des noms de clips**).

## Règles
- NE touche À RIEN hors `da-3d/`. Dev only, aucun déploiement, aucun git.
- NE supprime aucun `.glb` existant.
- Si le skin casse, livre au moins `idle` + `rear` propres et dis-le ; on itère.
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender -b -P <script>`.
