# Tisserand 3D — sculpt + PBR + rig + clips (ARAIGNÉE / FILEUR DU VIDE, soie)

Même pipeline que les boss déjà livrés. Conventions : +Y up, FACE +Z, centré,
hauteur ~3 u, décimé, GLB < 6 Mo, PBR, textures embarquées, rig + 8 clips 40 Hz,
master hi-res gardé.

## DA du Tisserand (à respecter)
- C'est **LE TISSERAND / « Fileur du vide »** : une **araignée-tisseuse**
  cosmique qui tend des TOILES et dont « la chute est sa punition ». Registre :
  soie argentée, vide, phosphorescence.
- **Palette** : **soie argentée** `#d9e2e8` / blanc `#f4f8fa`, **vert
  phosphorescent** `#9df0b8` / `#5cffb0` pour les FILIÈRES et les yeux. Corps
  sombre translucide.
- Structure : un **abdomen en fuseau** (central), **HUIT pattes arquées** qui
  rayonnent autour d'un **VIDE central** (un œil/noyau au milieu). Les
  **filières** (spinnerets) et les articulations lumineuses vert-phospho se
  DISTINGUENT nettement. Un **cœur** dans l'abdomen (point faible, matériau
  `Coeur`/`Membrane`/`Luciferine`). FLOTTANT, aucun appui — elle PEND dans le vide.

## RIG — os explicites
- Racine : `Corps`.
- `patte_1..8` (chaque patte 2-3 segments : `patte_N` racine + enfant `patte_N_b`
  si tu veux l'articulation du genou) — elles s'arquent/tissent.
- `filiere` (les filières, d'où part la soie — le moteur y ancre les fils),
  `coeur` (le cœur de l'abdomen).
≤ 4 influences/sommet.

## CLIPS (noms EXACTS, 40 Hz)
1. `idle` (3 s, boucle) — guet : flottement, les pattes ondulent lentement.
2. `anchor` (1 s) — ancrage : deux pattes se TENDENT vers les bords (elle plante
   ses points d'attache — télégraphe du tissage).
3. `weave` (1,2 s) — tissage : les pattes TISSENT (gestes croisés), les filières
   s'illuminent (le fil est dessiné côté moteur).
4. `tension` (1 s, boucle) — la toile est TENDUE : le corps vibre, prêt.
5. `rupture` (0,7 s) — rupture : secousse sèche (la toile claque).
6. `core` (1,3 s, boucle) — point faible : l'œil/cœur central à nu palpite, pattes
   écartées.
7. `drop` (0,8 s) — elle PLONGE/se laisse tomber d'un cran (menace).
8. `death` (1,5 s) — les pattes se recroquevillent, elle s'éteint.

## LIVRABLES
- `webgl-proto/models/tisserand-rig.glb` + master `tisserand-rig-HIRES-master.glb`.
- Renders `renders/tisserand-{face,trois-quarts,profil,dos}.png`.
- Rapport `CODEX-tisserand-rapport.md` (tris/matériaux/os/clips/centroïde cœur/poids).

Règle absolue : elle FLOTTE/PEND, 8 pattes arquées autour d'un vide central,
filières vert-phospho distinctes. Vérifie le GLB final. Blender à
/Applications/Blender.app/Contents/MacOS/Blender.
