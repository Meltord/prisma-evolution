# BRIEF Hydre 3D — round 4 : REFAÇONNER LES COUS LATÉRAUX (le vrai sujet)

Deux plaintes du user, MÊME cause racine :
1. Les têtes GAUCHE et DROITE ont l'air de **PNG collés, pas dans le prolongement du
   cou**. Aujourd'hui leurs cous partent du corps presque À L'HORIZONTALE (comme deux
   bras blindés) et la tête est plaquée au bout, orientée de travers — pas de continuité
   cou→tête. (La tête du CENTRE, elle, va bien : son cou MONTE et s'enchaîne.)
2. Quand une tête mord et REVIENT, elle « se recentre au milieu ». Cause : les têtes
   latérales reposant sur les côtés, la plongée (verticale, depuis le socle) les fait
   passer par le centre à l'aller ET au retour.

## Correction demandée
Refaçonne les cous GAUCHE et DROITE pour qu'ils **S'ÉLÈVENT du corps en éventail**
(comme le cou central), splayés vers l'extérieur d'environ 25–35°, en **courbe
organique** (pas de bras horizontal). La tête doit être **dans le prolongement du cou**
(orientée le long de l'axe du cou, écailles/plaques qui s'enchaînent du cou à la tête,
aucune jointure « plaquée »). Résultat visé : trois cous qui montent du corps en
éventail, trois têtes qui regardent vers le haut/l'extérieur, comme une vraie hydre.

Conserve l'ondulation (round 2) et l'animation de mâchoire ouverture/fermeture (round 3).

## Conséquence sur la morsure (important)
Comme les têtes latérales reposeront désormais EN HAUT (plus à l'horizontale), la plongée
verticale leur convient. Re-rends les 5 planches `hydre-bite*` pour que **la frame 0
(cabrage) parte de la nouvelle pose de repos haute** de la tête concernée et que le
**retrait (frames 8-9) y revienne** — aller ET retour continus, sans détour par le bas-
centre. rootPivot sur le socle comme avant.

## Contrat — NE CHANGE PAS (boss.js en dépend)
- Noms de fichiers, nombre d'états, nombre de frames par état, tailles de cellule
  (512×512 corps, 1408×1024 morsure), caméra/échelle, structure des clés d'anchors.json.

## À METTRE À JOUR dans anchors.json
- `states.repos.sockets` (C/L/R) : si la base des cous latéraux bouge, mets les sockets à
  jour (boss.js y ancre les planches de morsure) et DOCUMENTE-le dans le rapport.
- `mouth0/1/2` et `mouth_per_frame` des états, `bite.*.per_frame[].mouth` : cohérents avec
  les nouvelles poses.

## Sorties
- Écris UNIQUEMENT dans `assets/boss/hydre3d/` du dépôt dev (geo-swarm). NE touche PAS à
  geo-swarm-jeu ni à src/boss.js.
- Rapport : `da-3d/CODEX-hydre-rapport4.md` — décris la nouvelle forme des cous, les
  sockets mis à jour, et tout ce que boss.js devra suivre.
