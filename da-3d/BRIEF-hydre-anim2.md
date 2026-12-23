# BRIEF Hydre 3D — passe d'ANIMATION (round 2)

Les 19 planches rendues au round 1 sont bonnes côté modèle/texture. Deux défauts
d'ANIMATION à corriger, tous deux par RE-RENDU (le code boss.js, lui, est géré par
Claude — NE TOUCHE PAS à src/boss.js).

Modèle source : `da-3d/src/hydre_creature.blend`. Caméra/échelle du contrat actuel
(ortho_scale 8.4, loc [0,-7.6,4], rot X 62°) — INCHANGÉES.

## Défaut 1 — Têtes figées au repos
Les 3 têtes doivent ONDULER EN PERMANENCE, fluide, comme des tentacules de pieuvre :
les cous se balancent/serpentent doucement, têtes qui bougent légèrement, chacune
DÉPHASÉE des autres. Boucle propre.
- À re-rendre avec cette ondulation : `hydre-repos` ET toutes les variantes
  `hydre-sansC/L/R/LC/LR/CR` (mêmes 12 frames, boucle). Idéalement aussi `hydre-coeur`
  (12, loop) pour cohérence pendant la fenêtre.
- Amplitude nette mais pas caricaturale ; mouvement continu, pas de pause morte.

## Défaut 2 — La morsure "téléporte" la tête au milieu du corps
Aujourd'hui les planches `hydre-bite*` montrent un cou qui part VERS LE BAS depuis le
socle dès la frame 0. Résultat en jeu : au départ de la morsure, la tête (dressée en
haut au repos) SAUTE au socle puis plonge. Il faut une morsure CONTINUE depuis la pose
de repos :
- Frames 0–2 : CABRAGE — la tête part de sa pose de repos (dressée, en HAUT près du
  socle), se recule/charge, gueule qui s'ouvre. Doit raccorder visuellement avec la
  dernière frame d'ondulation du repos (tête haute).
- Frames 3–7 : PLONGÉE — le cou s'étend et la gueule descend jusqu'à la portée max.
- Frames 8–9 : retrait/claquement.
- Garde les 5 planches d'azimut (bitem60/m30/p00/p30/p60), 10 frames, cellule
  1408×1024 — INCHANGÉS. Seul le CONTENU des frames + les ancres changent.

## Contrat — CE QUI NE CHANGE PAS (boss.js en dépend)
- Noms de fichiers, nombre d'états, nombre de frames par état, tailles de cellule
  (512×512 corps, 1408×1024 morsure), caméra/échelle.
- Les clés de `anchors.json` : `states.*`, `bite.*`, `sockets`, `rootPivot`.

## Contrat — CE QUE TU DOIS METTRE À JOUR dans anchors.json
Pour CHAQUE planche de morsure, renseigne `bite.<plan>.per_frame[f].mouth` (centre de
la gueule, px de cellule) pour LES 10 frames, cohérent avec le nouveau mouvement
(cabrage puis plongée). Garde `rootPivot` = base du cou sur le socle. Si tu ajoutes une
ancre par frame pour la base/nuque, documente-la dans le rapport (Claude adaptera le
code). `sockets` (repos) : inchangés si possible — sinon documente.

## Sorties
- Écris UNIQUEMENT dans `assets/boss/hydre3d/` du dépôt dev (geo-swarm). NE touche pas
  à geo-swarm-jeu ni à src/boss.js.
- Rapport : `da-3d/CODEX-hydre-rapport2.md` — liste les planches re-rendues, le nouveau
  schéma d'ancres de morsure (surtout si tu ajoutes des champs), et tout changement que
  boss.js devra suivre (ex. la frame où la plongée commence, la position de la gueule
  frame par frame).
