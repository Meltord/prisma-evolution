# Monolithe 3D — sculpt + PBR + rig + clips (MUR RUNIQUE SUSPENDU, menace d'écrasement)

Même pipeline que l'Hydre et la Chimère (déjà livrées :
`webgl-proto/models/hydre-creature-rig.glb`, `chimere-rig.glb`). Mêmes
conventions : +Y up, FACE vers +Z, centré origine, hauteur ~3 unités, décimé,
GLB < 6 Mo, PBR Principled, textures embarquées, rig + 8 clips à 40 Hz, master
hi-res conservé. Lis `CODEX-chimere-rapport.md` (tes propres recommandations) et
`CODEX-hydre-rig-rapport.md` pour te recaler.

## DA du Monolithe (à respecter)
- C'est **LE MUR** : une dalle/porche de pierre sombre qui AVANCE vers le joueur
  et menace de l'ÉCRASER. Registre monumental, runique, menaçant — un monolithe
  extraterrestre de pierre et de métal noir.
- **Accent VIOLET `#b06cff`** : les RUNES gravées et l'ŒIL brillent de ce violet
  (émission). Le reste = pierre basalte sombre + nervures de métal noir.
- Structure : un bloc large composé de **TROIS DALLES** verticales (rappel de la
  silhouette actuelle — arête basse horizontale nette, lisible comme un mur).
  Garde une **arête basse bien horizontale** (c'est la ligne d'écrasement).
- **UN ŒIL enchâssé** au centre (un œil de pierre/cristal violet qui s'ouvre et
  SUIT le joueur — le télégraphe). Des **rainures runiques** gravées sur toute la
  face, qui s'illuminent quand il s'arme.
- **FLOTTANT** : il est SUSPENDU (shmup spatial), aucun appui au sol. Pas de
  pieds. Il lévite et PLONGE pour écraser.

## RIG — os explicites (le moteur les pilote par nom)
- Racine : `Bloc`.
- Trois dalles : `dalle_g`, `dalle_c`, `dalle_r` (enfants de `Bloc`) — pour qu'elles
  puissent coulisser/s'écarter légèrement.
- L'œil : `paupiere_h`, `paupiere_b` (paupières qui s'ouvrent), `iris` (qui bouge
  pour suivre le joueur).
- Optionnel : `rune_1..4` si tu veux faire pulser des glyphes.
≤ 4 influences / sommet. Les dalles rigides.

## CLIPS (noms EXACTS, 40 Hz)
1. `idle` (3 s, boucle) — veille : flottement lourd, l'œil mi-clos qui dérive, les
   runes qui respirent faiblement.
2. `wake` (1 s) — l'œil S'OUVRE GRAND, les runes s'illuminent (il se réveille).
3. `aim` (1 s, boucle) — l'iris SUIT (regarde le joueur), les runes pulsent : il
   vise.
4. `rear` (0,9 s) — il se CABRE/RECULE vers le haut (anticipation d'écrasement :
   il monte et se charge).
5. `slam` (0,7 s) — il PLONGE vers le bas d'un coup sec (l'écrasement) puis vibre.
6. `retract` (0,9 s) — il remonte à sa place.
7. `core` (1,3 s, boucle) — phase RAGE/point faible : une fissure violette s'ouvre
   au centre (sous l'œil) et PULSE (le point faible exposé). Matériau nommé
   `Coeur`/`Membrane`/`Luciferine` comme les autres (le moteur fait battre).
8. `death` (1,5 s) — il se FENDILLE et s'effondre (les 3 dalles se disjoignent).

## LIVRABLES
- `webgl-proto/models/monolith-rig.glb` (décimé) + master `monolith-rig-HIRES-master.glb`.
- Renders `renders/monolith-{face,trois-quarts,profil,dos}.png`.
- Rapport `CODEX-monolith-rapport.md` (tris/matériaux/os/clips/centroïde cœur/poids).

Règle absolue : il FLOTTE, l'arête basse reste lisible, les runes + l'œil violets.
Vérifie en parsant le GLB final (rig + 8 clips + matériaux). Blender à
/Applications/Blender.app/Contents/MacOS/Blender.
