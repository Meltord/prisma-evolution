# BRIEF Hydre 3D — passe d'ANIMATION round 3 : MÂCHOIRES

Le user veut voir les têtes **ouvrir et fermer la gueule**, en continu, « comme dans
un film d'animation ». Aujourd'hui les gueules restent surtout ouvertes (rugissement
figé). Il faut une vraie ANIMATION DE MÂCHOIRE.

Modèle source : `da-3d/src/hydre_creature.blend`. Caméra/échelle du contrat INCHANGÉES
(ortho_scale 8.4, loc [0,-7.6,4], rot X 62°). NE touche PAS à src/boss.js.

## Ce qu'il faut
1. **Boucles de repos** (`hydre-repos` + `hydre-sansC/L/R/LC/LR/CR` + `hydre-coeur`,
   12 frames loop) : chaque tête OUVRE puis FERME la gueule au fil de la boucle
   (cycle mâchoire visible : fermée → entrouverte → grande ouverte → se referme),
   DÉPHASÉ entre les 3 têtes (elles ne mâchent pas en même temps). Garde l'ondulation
   des cous déjà en place. Mouvement lisible mais organique, pas saccadé.
2. **Morsures** (`hydre-bite*`, 10 frames) : gueule qui s'OUVRE GRAND pendant la
   plongée (frames ~3-6), puis CLAQUE / se referme à l'impact (frames 7-8), rouvre
   un peu au retrait (9). Le claquement doit se lire.

## Contrat — NE CHANGE PAS (boss.js en dépend)
- Noms de fichiers, nombre d'états, nombre de frames par état, tailles de cellule
  (512×512 corps, 1408×1024 morsure), caméra/échelle, structure des clés d'anchors.json.
- Les ancres de gueule (`mouth_per_frame`, `bite.*.per_frame[].mouth`) doivent rester
  cohérentes : le centre de la gueule suit la tête. Mets-les à jour si le mouvement de
  mâchoire déplace le centre de la gueule.
- La pose/azimut des morsures (cabrage 0-2 depuis le repos, plongée 3-7) reste comme au
  round 2 — tu ne changes QUE l'ouverture/fermeture des mâchoires par-dessus.

## Sorties
- Écris UNIQUEMENT dans `assets/boss/hydre3d/` du dépôt dev (geo-swarm). NE touche pas à
  geo-swarm-jeu ni à src/boss.js.
- Rapport : `da-3d/CODEX-hydre-rapport3.md` — planches re-rendues, et toute ancre de
  gueule modifiée.
