# Matriarcha 3D — sculpt + PBR + rig + clips (REINE / LA RUCHE MÈRE)

Même pipeline que les boss déjà livrés. Conventions : +Y up, FACE +Z, centré,
hauteur ~3 u, décimé, GLB < 6 Mo, PBR, textures embarquées, rig + 8 clips 40 Hz,
master hi-res gardé.

## DA de la Matriarcha (à respecter)
- C'est **LA MATRIARCHA / « La Ruche mère »** : une **REINE insecte** suspendue
  qui POND un essaim (couvain), en 3 phases, de plus en plus ouverte. Registre :
  organique, chitineux, ruche.
- **Palette** : **rose** `#ff7bb0` / rose pâle `#ffd1e8`, **violet profond**
  `#8b3fd6`, touches d'or `#ffd166`. Chitine translucide rose/violet.
- Structure : une **reine** au **diadème de chitine** (couronne), **ailes
  repliées** sur les flancs, et un **COUVAIN VENTRAL** (poche d'œufs
  bioluminescente sous l'abdomen) = le point faible (matériau
  `Coeur`/`Membrane`/`Luciferine`, les œufs qui palpitent). La silhouette
  s'OUVRE en 3 étapes (ailes qui s'écartent, couvain qui s'expose). FLOTTANT,
  aucun appui au sol.

## RIG — os explicites
- Racine : `Reine`.
- `diademe` (la couronne de chitine), `aile_g` / `aile_d` (ailes qui s'écartent),
  `abdomen` (le gros abdomen bas), `couvain` (la poche d'œufs ventrale qui
  s'ouvre/palpite), `coeur` (le cœur/les œufs lumineux).
- Optionnel : `mandibule_g`/`mandibule_d`.
≤ 4 influences/sommet.

## CLIPS (noms EXACTS, 40 Hz)
1. `idle` (3 s, boucle) — incubation : flottement, ailes repliées qui frémissent,
   couvain qui respire.
2. `ponte` (1,2 s) — PONTE : l'abdomen se contracte, le couvain s'ouvre et expulse
   (les œufs/petits sont lâchés côté moteur).
3. `eclosion` (1 s) — éclosion : le couvain palpite fort, lumière qui jaillit.
4. `mue1` (1 s) — 1ʳᵉ mue : les ailes s'écartent d'un cran (ouverture phase 2).
5. `mue2` (1 s) — 2ᵉ mue : ailes grandes ouvertes, couvain exposé (phase 3).
6. `frenzy` (1,3 s, boucle) — frénésie : battements d'ailes rapides, agitation.
7. `core` (1,3 s, boucle) — point faible : le couvain/cœur à nu palpite.
8. `death` (1,5 s) — elle s'affaisse, les ailes retombent, le couvain s'éteint.

## LIVRABLES
- `webgl-proto/models/matriarcha-rig.glb` + master `matriarcha-rig-HIRES-master.glb`.
- Renders `renders/matriarcha-{face,trois-quarts,profil,dos}.png`.
- Rapport `CODEX-matriarcha-rapport.md` (tris/matériaux/os/clips/centroïde cœur/poids).

Règle absolue : elle FLOTTE, diadème de chitine, ailes qui s'ouvrent en étapes,
couvain ventral lumineux = point faible. Vérifie le GLB final. Blender à
/Applications/Blender.app/Contents/MacOS/Blender.
