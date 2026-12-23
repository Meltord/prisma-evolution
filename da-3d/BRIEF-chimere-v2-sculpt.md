# Chimère 3D v2 — RESCULPT COMPLET (bête élémentaire fusionnée, UNE tête)

On REFAIT la Chimère de zéro. La v1 (`webgl-proto/models/chimere-rig.glb`,
3 têtes lion/serpent/bouc sur des cous) est REJETÉE par le user : **elle
ressemblait trop à l'Hydre** (plusieurs têtes sur des cous). On repart sur une
silhouette radicalement différente. Garde le MÊME pipeline technique que l'Hydre
(`hydre-creature-rig.glb`) et les mêmes conventions d'export, mais une anatomie
neuve.

## LA RÈGLE N°1 (demande explicite du user, non négociable)
- **UNE SEULE TÊTE. PAS 3 TÊTES. PAS DE COUS MULTIPLES.** Si le modèle a
  plusieurs têtes montées sur des cous, c'est RATÉ.
- **Ça ne doit RIEN avoir de l'Hydre** (l'Hydre = longs cous serpentins, têtes
  draconiques, vert toxique, vertical). La Chimère doit se lire au premier coup
  d'œil comme une créature TRAPUE, MASSIVE, CHAUDE, fusionnée — pas serpentine.

## NOUVELLE DA — « Bête élémentaire fusionnée », palette OR + ÉCLATS D'ORAGE
Concept choisi avec le user (réf. chimère classique à tête unique, style God of
War / Age of Empires, mais ré-interprétée en créature ÉLÉMENTAIRE) :

- **Tête léonine UNIQUE**, massive, frontale. Mufle félin large, crocs, crinière
  — mais la crinière n'est pas du poil réaliste : c'est une **crinière de feu /
  de magma** (mèches ignées, braises). Yeux d'or incandescents. C'est elle qui
  **crache le FEU** (cône de flammes par la gueule).
- **Cornes de bélier** enroulées en spirale, plantées sur le crâne, qui
  **canalisent la FOUDRE** : matière sombre (obsidienne/corne) parcourue d'**arcs
  électriques BLEU-VIOLET** `#7a6cff` / `#b06cff`. Les cornes sont le 2e émetteur
  d'attaque (l'éclair part d'entre les cornes).
- **Corps = AMALGAME ÉLÉMENTAIRE, pas un corps animal naturaliste.** Un torse /
  poitrail fusionné de **magma solidifié et de cristal** : plaques de roche
  volcanique noire veinées de lave or/braise, excroissances cristallines qui
  captent la lumière, pas de musculature de lion « mignonne ». Abstrait, minéral,
  menaçant. La masse se referme vers le bas (créature flottante, cf. plus bas).
- **Queue-serpent vivante** : une longue queue qui se termine par une **tête de
  serpent** (le 3e « animal » de la chimère, relégué à la QUEUE, pas une 2e tête
  sur le devant). Écailles sombres à reflets, langue bifide, crochets. Elle
  **crache le venin** (projectiles). Elle se dresse au-dessus/derrière le corps
  pour frapper, puis retombe. C'est la seule partie serpentine tolérée — et elle
  part de l'ARRIÈRE, vers le haut, bien distincte de la tête de lion.
- **Palette** : base **or/braise** — or `#ffcf5c`, flamme `#ff9d45`, braise
  `#ff5a3c`, lave `#d43a2f` ; **accents d'orage bleu-violet** `#7a6cff` /
  `#b06cff` sur les cornes, les arcs électriques, et des reflets froids sur le
  cristal. Contraste chaud (corps, crinière, gueule) / froid (cornes, éclair).
  Noir volcanique pour la roche.

Silhouette cible : une **tête de lion cornue, massive, au sommet d'un bloc
élémentaire flottant**, avec une **queue-serpent** qui se dresse en arc derrière.
Rien de vertical-serpentin façon Hydre : c'est ramassé, large, lourd.

## CONVENTIONS TECHNIQUES (identiques Hydre — ne pas dévier)
- **Créature FLOTTANTE, AUCUN appui au sol.** Pas de pattes de marche plantées.
  La base = le bloc élémentaire qui se referme vers le bas + éventuelles griffes/
  éclats qui ne touchent rien.
- **Orientation : +Y up, FACE au joueur (regarde vers +Z), centrée sur l'origine,
  hauteur totale ~3,0 unités** (le moteur met à l'échelle par pxH / hauteur).
  La queue-serpent peut dépasser en haut/arrière mais garde la tête de lion
  comme centre de masse visuel frontal.
- **Budget : ~90–130 k tris APRÈS décimation.** GLB final < 6 Mo, textures
  embarquées (baseColor+normal+roughness+emissive, 1k–2k). PBR Principled.
  Émission sur : yeux, gueule (quand chargée), veines de lave du corps, arcs des
  cornes, yeux du serpent, et le CŒUR.
- **Un CŒUR central bioluminescent** logé dans le bloc élémentaire (point faible
  phase 3) : poche d'énergie or/braise translucide, veines, PAS de gemme facettée
  géométrique (le user déteste). **Matériau nommé `Coeur` / `Membrane` /
  `Luciferine`** (comme l'Hydre) pour que le moteur le détecte, le fasse BATTRE
  (pulse `emissiveIntensity`) et S'EMBRASER (gonfle les sommets autour du
  centroïde). Donne le centroïde du cœur en coords locales dans le rapport.

## RIG — noms d'os EXPLICITES (le moteur pilote par nom ; garde ces noms)
- Racine : `Corps`.
- Tête de lion : courte chaîne `neck_1..4` → `cranium` → `jaw` (mâchoire qui
  s'ouvre pour le feu). Les **cornes** `horn_l` + `horn_r` solidaires du
  `cranium`, avec pointes `horn_l_tip` / `horn_r_tip`.
- Queue-serpent : colonne PROPRE racine→pointe `tail_1..tail_10` → `tail_head`
  → `tail_jaw` (le moteur peut l'allonger/l'onduler par vertex, comme les cous
  de l'Hydre — donc chaîne bien ordonnée).
- **3 os-repères (locators) d'émission d'attaque**, placés exactement aux points
  d'où partent les VFX, pour que l'intégration accroche les sprites sans
  tâtonner :
  - `emit_fire` — au bord de la gueule du lion (sort du feu).
  - `emit_bolt` — entre les deux pointes de cornes (part l'éclair).
  - `emit_spit` — au bout de `tail_head` (sort le venin).
- ≤ 4 influences par sommet.

## CLIPS (AnimationClips, 40 Hz, noms EXACTS — RÉUTILISÉS tels quels)
Garde ces 8 noms (l'intégration existante les attend), mais avec le NOUVEAU sens :
1. `idle` (3 s, boucle) — flottement : le bloc respire, la crinière de feu
   ondule, la queue-serpent ondoie doucement, les arcs des cornes grésillent.
2. `rear` (1 s) — la créature se CABRE/s'arme (télégraphe) : tête qui monte,
   gueule qui s'entrouvre, queue qui se dresse, cornes qui s'illuminent.
3. `fire_lion` (1,2 s) — le lion inspire puis OUVRE grand la gueule (souffle de
   feu). Gueule ouverte tenue sur la fin (le cône dure).
4. `bolt_bouc` (1,0 s) — la tête s'incline, les CORNES se chargent (émission +
   arcs qui montent), puis décharge sèche (claquement vers l'avant).
5. `spit_serp` (0,8 s) — la QUEUE-serpent recule puis fouette vers l'avant,
   gueule ouverte (crache le venin). Tête de lion peu impliquée.
6. `core` (1,3 s, boucle) — phase 3 : la tête se retire/s'abaisse, le bloc
   s'ouvre, le CŒUR À NU palpite et pulse (riposte).
7. `roar` (1,3 s) — rugissement (gueule grande ouverte, crinière qui s'embrase,
   queue dressée, menace).
8. `death` (1,5 s) — effondrement (tête qui retombe, queue qui mollit, cœur qui
   s'éteint, braises qui refroidissent).

## LIVRABLES
- `webgl-proto/models/chimere-rig.glb` (ÉCRASE la v1 — modèle animé final décimé).
- Master hi-res `webgl-proto/models/chimere-v2-HIRES-master.glb` (avant décimation).
- Rendus de contrôle `renders/chimere-v2-{face,trois-quarts,profil,dos}.png`
  (face surtout) + un gros plan `renders/chimere-v2-tete.png` qui PROUVE la tête
  de lion cornue unique + un plan `renders/chimere-v2-queue.png` montrant la
  queue-serpent qui se dresse.
- Rapport `CODEX-chimere-v2-rapport.md` : tris par maillage, noms de matériaux,
  noms d'os (confirme les 3 locators emit_*), liste des clips + durées, centroïde
  du cœur (local), poids du glb, écarts au brief.

## VÉRIFICATION (obligatoire avant de rendre)
Parse le GLB final et confirme dans le rapport : 1 seule tête (0 cou multiple),
rig complet avec `emit_fire`/`emit_bolt`/`emit_spit` présents, matériau `Coeur`,
UV propres, 8 clips aux noms exacts. Si un critère manque, corrige avant de
rendre. La règle n°1 (UNE tête, rien de l'Hydre) prime sur tout le reste.
