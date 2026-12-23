# Hydre 3D · round 3 · mâchoires

13 bandes PNG RGBA, 146 cellules de gauche à droite, indexées à partir de zéro, composition alpha normale. Le calcul des rotations de mâchoire utilise la scène hydre_creature.blend en mémoire dans Blender 5.3.1, caméra orthographique 8,4 en (0, −7,6, 4), X 62°. Les déplacements projetés sont appliqués localement aux rendus du round 2 par rééchantillonnage NumPy. Le raccord sous le menton reprend la texture voisine du cou. Cette passe conserve les trajectoires et les poses existantes, avec une possible déformation locale de texture à la fermeture. Aucun rendu intégral de la scène ni appel à image_gen. Quota image inchangé.

## Boucles

12 × 512 × 512, soit 6144 × 512 par fichier. hydre-repos.png, hydre-coeur.png, hydre-sansC.png, hydre-sansL.png, hydre-sansR.png, hydre-sansLC.png, hydre-sansLR.png et hydre-sansCR.png. Pivot corps (256, 253.8), cœur (256, 268.1). Socles C (256, 205.5), L (201.1, 232.4), R (310.9, 232.4). Fermeture maximale C à 0, R à 4 et L à 8. Ouverture maximale six frames plus tard modulo 12. Conserver la phase au changement de variante.

Coordonnées en pixels de cellule depuis le haut gauche, Y descendant. Les huit tables states[état].mouth_per_frame partagent ces valeurs, ignorer les entrées de hidden_heads. Décalage maximal de 6,84 px. Moyennes statiques actualisées pour repos et coeur uniquement, C (256, 115.4), L (94.1, 154.3), R (417.9, 154.3).

| Frame | mouth0 C | mouth1 L | mouth2 R |
|---|---|---|---|
| 0 | (262.5, 120.1) | (99.8, 148.2) | (406.9, 156.0) |
| 1 | (267.3, 118.0) | (94.5, 148.2) | (408.7, 158.8) |
| 2 | (269.0, 115.1) | (89.1, 149.8) | (412.9, 160.4) |
| 3 | (267.3, 112.4) | (85.0, 152.7) | (418.3, 160.3) |
| 4 | (262.5, 110.5) | (83.1, 156.0) | (423.6, 158.6) |
| 5 | (256.0, 109.8) | (84.3, 158.8) | (427.5, 155.8) |
| 6 | (249.5, 110.7) | (88.1, 160.4) | (428.9, 152.5) |
| 7 | (244.7, 112.8) | (93.7, 160.3) | (427.4, 149.8) |
| 8 | (243.0, 115.7) | (99.4, 158.6) | (423.2, 148.2) |
| 9 | (244.7, 118.5) | (103.6, 155.8) | (417.5, 148.2) |
| 10 | (249.5, 120.4) | (105.1, 152.5) | (411.9, 149.8) |
| 11 | (256.0, 121.0) | (103.6, 149.8) | (408.0, 152.7) |

## Morsures

10 × 1408 × 1024, soit 14080 × 1024 par fichier, sans boucle. Pivot rootPivot (704, 154.5) sur le socle actif. Cabrage 0–2, plongée 3–7, ouverture maximale à 6, claquement à 7, maintien fermé à 8, réouverture partielle à 9. Les poses 6, 8 et 9 du round 2 sont reprises telles quelles. Dans bite[plan].per_frame, mouth se déplace de 1,4 px au maximum et neckLen_px suit la distance au pivot arrondie au dixième.

| Frame | hydre-bitep00.png | hydre-bitem60.png | hydre-bitem30.png | hydre-bitep30.png | hydre-bitep60.png |
|---|---|---|---|---|---|
| 0 | (704.0, 70.0) | (704.0, 70.0) | (704.0, 70.0) | (704.0, 70.0) | (704.0, 70.0) |
| 1 | (698.0, 63.8) | (698.0, 63.8) | (698.0, 63.8) | (710.0, 63.8) | (710.0, 63.8) |
| 2 | (694.0, 61.1) | (694.0, 61.1) | (694.0, 61.1) | (714.0, 61.1) | (714.0, 61.1) |
| 3 | (716.0, 119.6) | (751.7, 99.0) | (736.7, 114.1) | (671.3, 114.1) | (656.3, 99.0) |
| 4 | (739.0, 266.5) | (872.9, 189.2) | (816.4, 245.8) | (591.6, 245.8) | (535.1, 189.2) |
| 5 | (733.0, 485.0) | (1026.0, 315.8) | (902.1, 439.7) | (505.9, 439.7) | (382.0, 315.8) |
| 6 | (716.0, 693.6) | (1167.4, 433.0) | (976.6, 623.8) | (431.4, 623.8) | (240.6, 433.0) |
| 7 | (704.0, 809.5) | (1245.3, 497.0) | (1016.5, 725.8) | (391.5, 725.8) | (162.7, 497.0) |
| 8 | (692.0, 707.1) | (1155.3, 439.6) | (959.5, 635.4) | (448.5, 635.4) | (252.7, 439.6) |
| 9 | (675.0, 427.0) | (930.0, 279.8) | (822.2, 387.6) | (585.8, 387.6) | (478.0, 279.8) |

## Contrôles

Décodage des 146 cellules, dimensions, boîtes et centroïdes alpha, présence de matière près des ancres visibles, comparaison des clés JSON et des pixels avec le round 2. Marge minimale de 61 px en boucle et 9 px en morsure. Aucun changement de pixel à 70 px ou plus des anciennes ancres visibles. Inspection des cinq impacts sur planche. Pas de test en combat. Aucun changement dans src/boss.js, le modèle source, les autres états ou geo-swarm-jeu.
