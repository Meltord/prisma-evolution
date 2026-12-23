# Hydre · corps vivant · étape 1

Seule planche remplacée dans assets/ — `assets/boss/hydre3d/hydre-repos.png`. PNG RGBA transparent, 6144 × 512 avant et après, 12 cellules de 512 × 512 de gauche à droite, indices 0 à 11. Composition alpha normale, émission intégrée. Pivot corps (256, 253.8), cœur (256, 268.1), en pixels depuis le haut gauche, Y descendant.

## Diagnostic et scène

Les petites variations existantes du corps laissaient les pattes presque fixes. Le fichier source hydre_creature.blend utilise une caméra perspective et précède la recomposition des cous du round 4. Un rendu direct aurait remplacé les poses validées.

La copie da-3d/hydre-repos-vie.blend conserve les objets d’origine masqués au rendu et la caméra source intacte. La caméra de rendu reprend le contrat orthographique du jeu, échelle 8,4, position (0, −7,6, 4), rotation (62°, 0°, 0°). Le fichier source reste intact.

Le nouveau maillage bombé porte la projection des 12 cellules originales embarquées. Deux clés de forme en quadrature dilatent les plaques de ±2,8 % avec un retard progressif de 0,95 rad vers le bas. Les pattes s’écartent et se soulèvent avec 1,7 rad de décalage entre les côtés et un retard aux extrémités. L’influence tombe à zéro aux socles. Le matériau module l’émission autour du cœur. Le canal vert moyen sur 20 × 20 px passe de 100 à 192 à l’indice 2, puis remonte à 170 à l’indice 4.

Rendu local Cycles, passes couleur et alpha séparées pour conserver les contours. Blender 1–12 correspond aux indices 0–11. Pour recomposer, reprendre les pixels d’origine au-dessus de y = 225 et dans les disques de rayon 16 px centrés en (201, 232) et (311, 232). La scène contient la couche corps seule au rendu. La projection peut légèrement adoucir les détails en mouvement.

## Vérifications

- Comparaison binaire avec une copie de début de tâche réussie pour anchors.json, y compris mouth_per_frame. SHA-256 `6caabfb4cd211bda73e3458af74563b4054216bef13745a0fd9b37ff0c3bb9fe`.
- Égalité RGBA exacte sur les 225 premières lignes et sur trois carrés de 21 × 21 px centrés aux socles arrondis, frame 0 et onze suivantes. C (256, 205.5), L (201.1, 232.4), R (310.9, 232.4).
- PNG relu après remplacement. Enveloppe alpha cumulée x 102–399, y 61–389. Centroïdes pondérés par alpha x 250,2–255,6 et y 232,1–239,9. Écart absolu moyen RGBA sous y = 229 au raccord 11 → 0 de 2,80 sur 255, dans la plage des transitions internes (1,57–3,84).
- Inspection de poses, sans essai en jeu. Aucun appel image_gen, quota inchangé. Autres assets, code et geo-swarm-jeu inchangés. Étape 2 en attente de validation.
