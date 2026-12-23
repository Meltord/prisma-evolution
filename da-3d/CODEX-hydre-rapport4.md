# Hydre · round 4 · cous latéraux

Dans `assets/boss/hydre3d/`, 19 PNG RGBA et `anchors.json`. Les bandes se lisent de gauche à droite à partir de zéro, en composition alpha normale. Le décompte vérifié est de 227 cellules, dont 177 pour le corps et 50 pour les morsures.

| Fichiers hydre-*.png | Cellule | Frames par bande | Bande |
|---|---|---|---|
| repos, coeur, sansC, sansL, sansR, sansLC, sansLR, sansCR, gaz, cabrage, souffle_loop | 512 × 512 | 12 | 6144 × 512 |
| crachat | 512 × 512 | 8 | 4096 × 512 |
| souffle_arm | 512 × 512 | 13 | 6656 × 512 |
| mort | 512 × 512 | 24 | 12288 × 512 |
| bitem60, bitem30, bitep00, bitep30, bitep60 | 1408 × 1024 | 10 | 14080 × 1024 |

## Pose et ancrages

Chaque flanc utilise un cou courbe et un crâne dessinés ensemble, avec une rangée continue de plaques jusqu’à la joue. Axe moyen socle–bouche à 34° de la verticale. Les deux côtés sont en miroir, déphasés. La rotation et la hauteur oscillent autour du socle. Le mélange des deux poses de mâchoire peut adoucir les dents à mi-ouverture. Fermeture L à 8 et R à 4 sur le cycle de 12. La tête centrale conserve ses poses du round 3.

Pixels depuis le coin supérieur gauche, Y descendant. Pivot corps (256, 253.8), cœur (256, 268.1). Les bases restent fixes. Sockets C (256, 205.5), L (201.1, 232.4), R (310.9, 232.4). Moyennes repos et coeur C (256, 115.4), L (142.7, 145.3), R (369.3, 145.3). Utiliser mouth_per_frame à la phase courante et ignorer hidden_heads. Les valeurs latérales sont calculées depuis les repères de gueule des deux dessins. Caméra orthographique 8,4, position (0, −7,6, 4), rotation X 62°, échelle conservée.

## Morsures et intégration

Pivot commun (704, 154.5) sur le socle actif. Coordonnées locales des bouches après recomposition.

| Planche | 0 et 9 | 8 |
|---|---|---|
| bitem60 | (762.3, 67.3) | (931.9, 310.6) |
| bitem30 | (762.3, 67.3) | (830.5, 412.0) |
| bitep00 | (704, 70) | (692, 449.1) |
| bitep30 | (645.7, 67.3) | (577.5, 412.0) |
| bitep60 | (645.7, 67.3) | (476.1, 310.6) |

Les plans obliques se cabrent du côté de la cible, basculent à 3 et reprennent la plongée frontale existante de 4 à 7. Le changement de vue à 4 peut être perceptible. À 8, la tête fermée revient à mi-distance sur son axe de frappe. À 9, elle retrouve exactement la cellule 0. Le plan vertical conserve son départ central. Les distances neckLen_px suivent les nouvelles bouches.

**Limite du contrat actuel.** boss.js sélectionne la planche par azimut, indépendamment de C/L/R. Une cellule unique ne peut coïncider avec trois poses de départ distinctes. Si la tête vise au centre ou à contre-côté, un saut reste possible. Pour assurer le raccord en jeu, choisir la pose de départ et de retour selon la tête active, interpoler depuis sa phase de repos vers le plan visé, puis inverser au retrait. Ramener rotation résiduelle et étirement à zéro et un respectivement aux extrémités. Lire les longueurs du JSON et synchroniser les tables de secours si utilisées. La frame 8 sert aussi pendant snapT, donc le retrait peut commencer pendant le claquement.

## Méthode et contrôles

Une génération image_gen pour le couple fermé/ouvert, sans erreur de quota. Solde inconnu. Composition 2D sur les rendus existants, sans nouvelle passe Blender. Décodage des 227 cellules, contrôle des dimensions, centroïdes, marges alpha strictement positives, matière près des bouches visibles et structure JSON. Inspection de poses et de planches réduites. Aucun essai en combat. Aucun changement dans src/boss.js, les sources Blender ou geo-swarm-jeu. Seul assets/boss/hydre3d/ a été modifié sous assets/.
