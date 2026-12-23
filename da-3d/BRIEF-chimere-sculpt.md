# Chimère 3D — sculpt + PBR + rig + clips (créature complète, flottante)

On refait LA CHIMÈRE en vraie 3D temps réel, exactement comme l'Hydre (déjà
livrée : `webgl-proto/models/hydre-creature-rig.glb`, 85 k tris, rig 25 os, 8
clips, cœur bioluminescent). Même pipeline, mêmes conventions. Lis d'abord les
rapports `CODEX-hydre-sculpt-rapport.md`, `CODEX-hydre-rig-rapport.md`,
`CODEX-hydre-v4-rapport.md`, `CODEX-hydre-v5-rapport.md` pour te recaler sur ce
qui a marché.

## L'ERREUR À NE PAS REFAIRE (demande explicite du user)
La Chimère NE DOIT PAS ressembler à l'Hydre. L'Hydre = 3 têtes de DRAGON
IDENTIQUES sur des cous. **La Chimère = UN corps avec TROIS TÊTES D'ANIMAUX
DIFFÉRENTS.** Si tes 3 têtes se ressemblent (3 têtes draconiques), c'est RATÉ.
Chaque tête doit être reconnaissable au premier coup d'œil comme un animal
distinct.

## DA de la Chimère (à respecter scrupuleusement)
- Thème : « Trois têtes, un cœur ». Palette **ROUGE SANG ET OR** : or `#ffcf5c`,
  flamme `#ff9d45`, braise rouge `#ff5a3c`, rouge sang `#d43a2f`. Créature
  mythologique de feu, noble et féroce (registre Hadès/mythologie grecque).
- **TÊTE 1 — LE LION (au CENTRE), OR.** Crinière dorée fournie, mufle félin
  large, crocs, yeux d'or. C'est lui qui **crache le FEU** (cône de flammes).
  Gueule qui s'ouvre grand.
- **TÊTE 2 — LE SERPENT (à GAUCHE), VERT.** Tête de serpent/vipère écailleuse,
  museau fin, yeux à pupille fendue, langue bifide, crochets. Vert émeraude
  sombre (contraste avec le rouge/or du corps). Il **crache/mord**.
- **TÊTE 3 — LE BOUC (à DROITE), ROUGE BRAISE.** Tête de bouc/bélier avec
  **grandes cornes recourbées en spirale**, barbiche, pupilles rectangulaires,
  chanfrein caprin. Il **décharge la FOUDRE** (éclairs). Braise `#ff5a3c`.
- Les trois têtes sont montées sur des cous distincts qui partent d'un même
  **corps/poitrail** léonin musculeux à écailles dorées. Pas de 4e tête.

## Conventions techniques (IDENTIQUES à l'Hydre — ne pas dévier)
- **Créature FLOTTANTE, AUCUN appui au sol.** Règle DA absolue : tous les boss
  lévitent (shmup vertical spatial). PAS de pattes de marche plantées. La base
  du corps = poitrail qui se referme vers le bas + éventuels appendices/griffes
  qui ne touchent rien. Comme l'Hydre (carapace qui se referme + couronne de
  bras épineux).
- **Orientation : +Y up, la créature FAIT FACE au joueur (regarde vers +Z).**
  Centrée sur l'origine. Hauteur totale ~3,0 unités (comme l'Hydre) pour que le
  moteur la mette à l'échelle par `pxH/hauteur_modèle`.
- **Budget : viser ~90–130 k tris APRÈS décimation** (l'Hydre tourne à 85 k).
  GLB final < 6 Mo, textures embarquées (atlas baseColor+normal+roughness +
  emissive, 1k–2k, JPEG/PNG). PBR Principled. Émission sur : yeux des 3 têtes,
  cœur central, et les zones « chargées » (gueule du lion, cornes du bouc).
- **Un CŒUR central bioluminescent** dans le poitrail (le point faible phase 3),
  façon poche d'énergie or/rouge translucide, veines, pas de gemme facettée
  (l'user déteste les formes géométriques simples pour le cœur). Matériau nommé
  pour que le moteur le trouve (ex. `Coeur`/`Membrane`/`Luciferine` comme
  l'Hydre). Il doit pouvoir BATTRE et S'EMBRASER (le moteur pulse
  `emissiveIntensity` + gonfle les sommets autour du centroïde).

## RIG (armature) — noms d'os EXPLICITES (le moteur les pilote par nom)
- Racine : `Corps`.
- Par tête, une chaîne de cou de 5–6 vertèbres + crâne + mâchoire :
  - Lion : `neck_lion_1..6`, `cranium_lion`, `jaw_lion`
  - Serpent : `neck_serp_1..6`, `cranium_serp`, `jaw_serp`
  - Bouc : `neck_bouc_1..6`, `cranium_bouc`, `jaw_bouc`
- Crânes/mâchoires rigides (comme l'Hydre). ≤ 4 influences par sommet. Le moteur
  allonge les cous par vertex en runtime (comme pour l'Hydre) donc les chaînes
  de cou DOIVENT être des colonnes propres racine→pointe.
- Les cornes du bouc : solidaires du `cranium_bouc`.

## CLIPS (AnimationClips, 40 Hz, noms EXACTS)
1. `idle` (3 s, boucle) — flottement : corps qui respire, 3 têtes qui ondulent
   doucement, crinière/langue/barbiche qui bougent.
2. `rear` (1 s) — les 3 têtes se DRESSENT/s'arment (le télégraphe de point
   faible : « la tête qui s'arme »). Têtes qui montent, gueules qui s'entrouvrent.
3. `fire_lion` (1,2 s) — le LION se cabre, inspire, puis OUVRE grand la gueule
   (souffle de feu). La gueule reste ouverte sur la fin (le cône dure).
4. `bolt_bouc` (1,0 s) — le BOUC baisse la tête, les CORNES se chargent
   (émission qui monte), puis décharge sèche (tête qui claque vers l'avant).
5. `spit_serp` (0,8 s) — le SERPENT arme et projette (tête qui recule puis fouette
   vers l'avant, gueule ouverte).
6. `core` (1,3 s, boucle) — phase 3 : les 3 têtes écartées/retombées, le poitrail
   s'ouvre, le CŒUR À NU palpite et riposte (le corps pulse).
7. `roar` (1,3 s) — rugissement collectif (les 3 gueules ouvertes, menace).
8. `death` (1,5 s) — effondrement (têtes qui retombent, cœur qui s'éteint).

## LIVRABLES
- `webgl-proto/models/chimere-rig.glb` (le modèle animé final, décimé).
- Garde un master hi-res `chimere-rig-HIRES-master.glb` (avant décimation).
- 4 rendus de contrôle `renders/chimere-{face,trois-quarts,profil,dos}.png`
  (face surtout : c'est l'angle de jeu) + un montage des 3 têtes en gros plan
  `renders/chimere-tetes.png` pour PROUVER qu'elles sont bien distinctes
  (lion/serpent/bouc reconnaissables).
- Rapport `CODEX-chimere-rapport.md` : tris par maillage, noms de matériaux,
  noms d'os, liste des clips avec durées, centroïde du cœur (coords locales),
  poids du glb, et tout écart au brief.

## EN PLUS — tes RECOMMANDATIONS pipeline (le user te demande des conseils)
À la fin du rapport, ajoute une section **« Recommandations pour les 6 autres
boss »** : Monolithe (mur runique + œil, menace d'écrasement), Matriarcha
(reine/matriarche, pond un essaim, 3 phases), Architecte (boss FINAL, trace des
murs pleins, cœur à nu pendant le tracé), Tisserand (araignée/tisseuse, toiles),
Prisme (prisme de lumière, laser phase 3, réfraction), Éclipse (dualité
soleil/lune, couronne, cycle jour/nuit). Pour chacun : la silhouette 3D que tu
proposes, comment garder sa DA, les clips clés, et l'ordre dans lequel TU
conseilles de les produire (du plus simple/rentable au plus dur). Sois concret
et bref.

Produis tout, décime, exporte, rends les contrôles, écris le rapport. Vérifie en
parsant le GLB final que rig/UV/matériaux/8 clips sont bien présents.
