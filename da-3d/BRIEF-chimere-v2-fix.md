# Chimère v2 — PASSE DE CORRECTION (interpénétrations + plans de foudre plats)

Le user VALIDE le design v2 (tête de lion cornue unique, corps magma/cristal,
queue-serpent, palette or/braise + orage). **On NE change PAS le concept ni la
silhouette.** On corrige UNIQUEMENT des défauts de propreté géométrique. Charge
le modèle existant `webgl-proto/models/chimere-rig.glb` (ou son master
`chimere-v2-HIRES-master.glb`) et **corrige en place sans casser le rig ni les 8
clips** (mêmes os, mêmes noms de clips, même matériau `Coeur`). Ré-exporte en
écrasant `webgl-proto/models/chimere-rig.glb`.

## Ce que le user reproche (ses mots) — à corriger absolument
« beaucoup de formes qui passent par-dessus les autres et ne sont pas naturelles :
le serpent passe à travers le lion, la crinière passe derrière le corps, ça fait
bizarre ». → **Zéro interpénétration.** Chaque élément doit s'emboîter proprement
(socle/attache nette), pas traverser un autre maillage.

### 1. CRINIÈRE — col net DEVANT, pas une fleur qui enveloppe le corps
- Actuellement les pétales/mèches de crinière rayonnent tout autour et, vu de DOS,
  forment une rosace posée derrière/sur le corps (bizarre). 
- Correction : la crinière doit être une **collerette qui encadre le visage par
  l'AVANT et les côtés uniquement** (comme une vraie crinière de lion vue de
  face). À l'arrière, pas de pétales : le dos du corps est nu (roche/cristal).
  Les mèches ne doivent PAS plonger derrière le torse ni le traverser — elles
  reposent DEVANT le plan du corps, en avant des plaques sombres. Supprime/réduis
  les mèches qui partent vers l'arrière.

### 2. QUEUE-SERPENT — routage propre, elle ne traverse RIEN
- Base de la queue : socketée proprement à l'**arrière-haut du corps** (une seule
  attache nette, pas noyée dans la crinière).
- Elle s'élève et s'arque **dans le vide, vers le haut-arrière puis au-dessus**,
  sans qu'aucun segment ne traverse la crinière, la tête de lion, ni le torse.
  La tête de serpent finit **dégagée, au-dessus/à côté**, bien lisible, pas collée
  contre une autre partie. Rallonge un peu l'arc si besoin pour tout dégager.
- Vérifie à plusieurs images que la colonne `tail_*` ne pénètre aucun autre mesh.

### 3. CORNES DE BÉLIER — elles encadrent la tête sans mordre dedans
- Actuellement les spirales sont trop refermées et les pointes rentrent dans le
  museau / la crinière / près des yeux.
- Correction : cornes plus **ouvertes, épaisses, qui s'enroulent vers l'arrière et
  les côtés** (vraie corne de bélier), les pointes **dégagées dans le vide**, zéro
  contact avec le visage, les yeux ou la crinière. Elles restent solidaires du
  `cranium` (os `horn_l/r`).

### 4. ARCS DE FOUDRE — SUPPRIMER les plans plats peints
- Les éclairs actuels sont des **plans/décalques plats** (zigzags blancs) qui
  flottent devant les cornes : effet autocollant, moche. **Supprime complètement
  cette géométrie de foudre.** La vraie foudre animée est faite par le moteur en
  jeu ; le modèle ne doit PAS la porter en dur.
- À la place : une **émission bleu-violet subtile sur les ARÊTES des cornes**
  (fines nervures `#7a6cff` qui luisent), rien qui dépasse dans le vide.

### 5. CŒUR — vraie poche lumineuse encastrée, pas un emblème plat
- Le cœur actuel ressemble à un **moulinet/emblème plat** plaqué sur le poitrail.
- Correction : une **vraie poche d'énergie 3D translucide encastrée dans le
  torse** (volume en relief, membrane, veines internes qui émettent), nichée au
  centre du poitrail. Garde le matériau nommé `Coeur` (+ `Membrane`/`Luciferine`
  si tu les as) pour que le moteur la fasse battre et gonfler. Donne le centroïde
  local dans le rapport.

### 6. NETTOYAGE GÉNÉRAL des interpénétrations
- Passe en revue TOUS les contacts : éclats de cristal violet ↔ torse, plaques
  sombres ↔ crinière, base de queue ↔ corps, cornes ↔ crinière. Partout, soit un
  emboîtement net (le volume A entre dans un creux/socle de B), soit un espace
  franc. Aucune surface ne doit juste « passer au travers » d'une autre.
- Garde l'aspect flottant (aucun appui sol), hauteur ~3 u, face +Z, centré.

## Contraintes de préservation (ne PAS casser)
- Mêmes os (`neck_1..4`,`cranium`,`jaw`,`horn_l/r`(+`_tip`),`tail_1..10`,
  `tail_head`,`tail_jaw`, locators `emit_fire`/`emit_bolt`/`emit_spit`). Si tu
  déplaces des parties, **repositionne les 3 locators** sur les nouveaux points
  d'émission (bord de gueule / entre pointes de cornes / bout de tail_head).
- Mêmes 8 clips aux mêmes noms, qui doivent continuer à tourner sans
  interpénétration pendant TOUTE l'animation (vérifie idle + fire_lion +
  spit_serp + core au moins à mi-course, pas seulement en pose de repos).
- Budget tris et poids GLB similaires (< 6 Mo), textures embarquées.

## LIVRABLES
- `webgl-proto/models/chimere-rig.glb` corrigé (écrase).
- Rendus `renders/chimere-v2fix-{face,trois-quarts,profil,dos}.png` + un
  `renders/chimere-v2fix-anim.png` (une pose en milieu de clip `spit_serp` pour
  PROUVER que la queue ne traverse rien en animation).
- MAJ `CODEX-chimere-v2-rapport.md` (ou `CODEX-chimere-v2fix-rapport.md`) :
  liste des interpénétrations corrigées, confirmation « foudre plate supprimée »,
  nouveau centroïde du cœur, et contrôle qu'aucun mesh n'en pénètre un autre
  (idéalement une vérif booléenne/proximité dans Blender).

Vérifie en parsant le GLB final : 1 tête, rig + locators présents, matériau
`Coeur`, 8 clips, pas de plan de foudre résiduel.
