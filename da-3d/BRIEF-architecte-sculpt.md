# Architecte 3D — sculpt + PBR + rig + clips (BOSS FINAL, celui qui redessine la salle)

Même pipeline que les boss déjà livrés. Conventions : +Y up, FACE +Z, centré,
hauteur ~3 u, décimé, GLB < 6 Mo, PBR, textures embarquées, rig + 8 clips 40 Hz,
master hi-res gardé. C'est le **BOSS FINAL** : il peut être le plus imposant et
le plus détaillé (vise la borne haute du budget tris).

## DA de l'Architecte (à respecter)
- C'est **L'ARCHITECTE / « Celui qui redessine la salle »** : un colosse
  géomètre qui **TRACE des murs pleins** dans l'arène (son cœur est à nu PENDANT
  qu'il trace). Registre : plan d'architecte, géométrie sacrée, lumière froide.
- **Palette** : **bleu nuit** `#27498c` / `#4a7de0`, **traits BLANCS** lumineux
  `#dfe9ff` / `#ffffff` (les lignes du plan), blanc cassé `#f2ecff`. Structure de
  pierre-métal bleu nuit gravée de lignes blanches lumineuses.
- Structure : un **portique / colosse** symétrique, avec **DEUX BRAS DE COMPAS**
  articulés (les instruments avec lesquels il trace) et un **PLASTRON
  COULISSANT** au centre qui s'ouvre et DÉGAGE le CŒUR (le point faible, exposé
  dès qu'il trace ; matériau `Coeur`/`Membrane`/`Luciferine`). Une **couronne**
  de glyphes au sommet. FLOTTANT, aucun appui au sol (il plane, majestueux).

## RIG — os explicites
- Racine : `Structure`.
- `bras_compas_g` / `bras_compas_d` (les deux bras de compas articulés — 2
  segments chacun : `bras_compas_g` + enfant `bras_compas_g_b` pour la pointe),
  `plastron` (le plastron coulissant qui dégage le cœur), `coeur` (le cœur),
  `couronne` (les glyphes du sommet).
≤ 4 influences/sommet.

## CLIPS (noms EXACTS, 40 Hz)
1. `idle` (3 s, boucle) — flottement majestueux, les bras de compas repliés, les
   glyphes qui respirent.
2. `verrouillage` (1 s) — verrouillage : il se FIGE et s'aligne (il vise la salle).
3. `ouverture` (1 s) — le PLASTRON COULISSE et s'ouvre : le CŒUR se DÉGAGE
   (télégraphe du point faible).
4. `trace` (1,3 s, boucle) — TRACÉ : les bras de compas s'ÉCARTENT et tracent
   (les murs sont dessinés côté moteur depuis les pointes des bras), cœur à nu.
5. `fermeture` (1 s) — le plastron se REFERME, les bras reviennent.
6. `surcharge` (1,3 s, boucle) — SURCHARGE/rage : tout s'illumine, vibration, les
   glyphes s'embrasent.
7. `core` (1,3 s, boucle) — point faible : le cœur à nu palpite, plastron ouvert.
8. `death` (1,5 s) — la structure se disloque, les lignes s'éteignent.

## LIVRABLES
- `webgl-proto/models/architecte-rig.glb` + master `architecte-rig-HIRES-master.glb`.
- Renders `renders/architecte-{face,trois-quarts,profil,dos}.png`.
- Rapport `CODEX-architecte-rapport.md` (tris/matériaux/os/clips/centroïde cœur/poids).

Règle absolue : il FLOTTE, 2 bras de compas articulés, plastron coulissant qui
dégage le cœur, lignes blanches lumineuses sur bleu nuit. Réutilise au besoin le
vocabulaire de dalles du Monolithe. Vérifie le GLB final. Blender à
/Applications/Blender.app/Contents/MacOS/Blender.
