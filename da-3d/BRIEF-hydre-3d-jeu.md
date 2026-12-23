# BRIEF CODEX — Refonte des sprite-sheets 3D de l'Hydre (pour le jeu)

## Objectif
Faire que l'Hydre affichée **en jeu** (flag `?hyd3d`, boss « hydre ») ressemble au **modèle 3D détaillé** avec projection IA (cf. `da-3d/renders/hd/creature_static.png` et `da-revue/concept-hydre-3d/`), **pas** à l'ancien modèle en primitives. Et corriger les bugs graphiques (grosses « tubes/poutres » vertes bavées = cou/morsure/souffle étirés).

## Diagnostic (cause racine)
Les sheets chargées par le jeu dans `assets/boss/hydre3d/*.png` sont générées par `da-3d/src/hydre_sheets.py` et `da-3d/src/hydre_states.py`, qui ouvrent **`da-3d/src/hydre.blend`** = l'ANCIEN modèle (primitives : dalle hexa + disque plat). Le bon modèle (corps + 3 cous + 3 têtes, concept IA projeté en émission + masque alpha) est **`da-3d/src/hydre_creature.blend`** (script `hydre_creature.py`), mais il n'a JAMAIS été transformé en sheets de jeu.

→ **Tâche : regénérer TOUTES les sheets d'états depuis le bon modèle (ou un modèle encore meilleur), en respectant le contrat ci-dessous au pixel près.**

## ⚠️ Défi technique clé
Le beau PNG est une **vue de FACE** (concept projeté de face). Le jeu filme en **vue 3/4 plongée** (caméra inclinée 62°). Vu de cet angle, une texture projetée de face **se déforme/bave**. Il faut donc, au choix :
- **re-projeter** le concept IA depuis l'angle caméra du jeu (62°), OU
- **sculpter/texturer** un maillage détaillé (écailles, crânes, cous) qui tient sous cet angle.
Cible visuelle = la bête verte détaillée des concepts, lisible en 3/4 plongée. (Le user a dit : « vraie bête détaillée, pas des primitives ».)

## Contrat EXACT attendu par le jeu — NE PAS CHANGER
Le code `src/boss.js` (bloc H3D1…H3D14) lit ces assets tels quels. Garde **noms de fichiers, clés d'ancres et structure JSON identiques**.

**Sortie :** remplacer les PNG dans `assets/boss/hydre3d/` et mettre à jour `assets/boss/hydre3d/anchors.json`.

**Caméra (anchors.json → camera) :** ortho, `ortho_scale 8.4`, `loc [0, -7.6, 4]`, `rot_deg [62, 0, 0]`. `scale_px_per_unit ≈ 60.95`.

**Format corps :** cellule **512×512**, fond **alpha transparent**, bande horizontale (frames côte à côte), boss face joueur, ancre corps constante.

**États à produire (nom : frames · loop · fichier · ancres) :**
| état | frames | loop | fichier | ancres |
|---|---|---|---|---|
| repos | 12 | oui | hydre-repos.png | bodyCenter, heart, mouth0/1/2, headR, sockets{C,L,R} |
| cabrage | 12 | non | hydre-cabrage.png | bodyCenter, heart, headR, mouth_per_frame |
| coeur | 12 | oui | hydre-coeur.png | bodyCenter, heart, mouth0/1/2, headR |
| crachat | 8 | non | hydre-crachat.png | bodyCenter, heart, headR, mouth_per_frame |
| souffle_arm | 13 | non | hydre-souffle_arm.png | … mouth_per_frame |
| souffle_loop | 12 | oui | hydre-souffle_loop.png | … mouth_per_frame |
| gaz | 12 | non | hydre-gaz.png | … mouth_per_frame |
| mort | 24 | non | hydre-mort.png | … mouth_per_frame |
| sansC/sansL/sansR/sansLC/sansLR/sansCR | 12 | oui | hydre-sans*.png | bodyCenter, heart, headR, sync, hidden_heads, sockets |

**Morsure (bite) :** 5 planches `hydre-bitem60 / bitem30 / bitep00 / bitep30 / bitep60`, cellules **1408×1024**, `rootPivot ≈ [704, 154.5]`, **10 frames** chacune, anchors.json → `bite.<nom>.per_frame[f].mouth` (+ `neckLen_px`). Azimut : négatif = gueule vers la DROITE, positif = vers la GAUCHE.

**Définition des ancres (px de cellule) :**
- `bodyCenter` = pivot du corps (constant entre frames d'un état).
- `heart` = point faible (cœur toxique) — là où le joueur doit frapper au cabrage.
- `sockets{C,L,R}` = base des 3 têtes (centre, gauche, droite) d'où partent morsure/contact/tirs.
- `mouth0/1/2` (repos/coeur) ou `mouth_per_frame[f].{mouth0,mouth1,mouth2}` (états d'attaque) = gueule centrale/gauche/droite, origine des projectiles PAR frame.
- `headR` = rayon d'une tête (px).
- `sync` / `hidden_heads` (états « sans ») = frames synchro avec repos + indices des têtes coupées.

## Fichiers de référence
- Bon modèle : `da-3d/src/hydre_creature.blend` (+ `hydre_creature.py` = comment la projection a été faite).
- Templates d'états + calcul d'ancres (sur l'ancien modèle, à PORTER) : `da-3d/src/hydre_states.py`, `da-3d/src/hydre_sheets.py`.
- Concepts IA : `da-revue/concept-hydre-3d/` (vue d'ensemble + têtes + morsure).
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender --background --python <script>.py` (moteur EEVEE ; pas de PIL dans Blender → assembler les bandes avec le python système qui a PIL).

## Validation
Le jeu tourne sur `http://localhost:8080/` (sert `../geo-swarm-jeu`, copie à mettre à jour aussi). Tester `http://localhost:8080/?hyd3d&essai=hydre` :
- l'Hydre ressemble au concept détaillé (plus de dalle/disque plat) ;
- **aucune** tube/poutre verte bavée (morsure/souffle/cou alignés aux sockets) ;
- gueules des tirs qui partent bien des têtes ; cœur net au cabrage ;
- transitions (fondu 2D⇄3D) propres.

## Garde-fous
- Ne PAS modifier `src/boss.js` ni le contrat (noms, clés, tailles de cellule, caméra). Si un changement de contrat est vraiment nécessaire, le signaler d'abord.
- Déposer les sheets finales dans `assets/boss/hydre3d/` (dev) **et** `../geo-swarm-jeu/assets/boss/hydre3d/`.
- Livrer aussi une capture in-game de chaque état pour revue (comme les lots `da-revue/`).
