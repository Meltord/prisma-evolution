# Hydre flottante animée

Le fichier `webgl-proto/models/hydre-creature-rig.glb` reprend la géométrie et les quatre images embarquées de `hydre-creature-proto.glb`. Axe vertical +Y, face +Z. Conserver le pivot de scène du prototype et animer la scène complète.

## Clips exportés

| Nom exact | Durée | Lecture et synchronisation | Aperçu dans renders/ |
|---|---:|---|---|
| `idle` | 3 s | Boucle de respiration, flottement et ondulation déphasée | hydre-rig-idle.png |
| `rear` | 1 s | Trois têtes dressées, corps gonflé, cœur exposé. Maintenir la dernière pose après 0,9 s | hydre-rig-rear.png |
| `bite` | 1,2 s | Recul puis plongeon central. Jaw_C passe de 53° à 0° entre 0,600 et 0,675 s, puis retour | hydre-rig-bite.png |
| `spit` | 0,8 s | Recul puis projection de la tête centrale. Déclencher la salve vers 0,40 s | hydre-rig-spit.png |
| `breath` | 1,5 s | Boucle en appui avec gueule centrale déjà ouverte. Entrer et sortir par fondu | hydre-rig-breath.png |
| `roar` | 1,3 s | Ouverture des trois gueules et tremblement, puis retour | hydre-rig-roar.png |

Les 26 pistes par clip sont échantillonnées à 40 Hz avec interpolation linéaire. Les projectiles et effets de souffle restent côté moteur. Pour les émissions, suivre Skull_C avec un décalage local vers le museau. Jaw_C pivote à la charnière.

## Armature et skin

25 os. La racine Corps porte la carapace, le cœur et les bras épineux. Chaque côté C, L et R possède six os Vertebre_*_1 à Vertebre_*_6, un Cranium_* et un Jaw_*. Les crânes et mandibules sont attachés rigidement pour préserver les dents. Les pivots de mâchoire reprennent ceux du prototype.

Le calcul automatique projette chaque sommet sur la courbe de son cou issue de full_hydra.py. Une interpolation B-spline répartit les poids entre voisins. Les influences identiques sont fusionnées, les poids inférieurs à 0,001 éliminés et le résultat renormalisé. La première vertèbre reste fixe par rapport au corps pour protéger les raccords non soudés. Les bras restent solidaires de la racine pour éviter que les cous ne les entraînent.

## Contrôles et limites

Décodage des 63 182 sommets pondérés, quatre influences au maximum, écart de normalisation inférieur à 0,000001. Les six clips ont des valeurs finies. Les extrémités de idle et breath coïncident à la précision numérique. Réimport Blender et contrôle visuel des six poses en 1 100 × 1 100 px. Aucun décollement manifeste sur ces vues. Les plaques se chevauchent par construction, de petites intersections restent possibles en flexion extrême. Transitions et collisions en jeu non testées.

Depuis da-3d, relancer `python3 src/rig_hydra.py` puis `/Applications/Blender.app/Contents/MacOS/Blender -b -P src/rig_views.py`. Aucun quota de génération d’images utilisé. assets/ inchangé.
