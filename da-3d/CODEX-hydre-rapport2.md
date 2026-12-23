# Hydre 3D · deuxième passe d’animation

146 images RGBA en bandes horizontales, lecture de gauche à droite depuis 0, composition alpha normale. Rendu Blender 5.3.1 EEVEE, 12 échantillons, depuis `da-3d/src/hydre_creature.blend`. Même projection et textures qu’au premier rendu. Caméra orthographique 8,4 en (0, −7,6, 4), rotation X 62°. Déformation des anneaux du cou et du maillage de la gueule en mémoire. Aucun quota image_gen consommé.

## Planches dans assets/boss/hydre3d/

- 12 cellules de 512 × 512 en boucle, soit 6144 × 512 par PNG. `hydre-repos.png`, `hydre-sansC.png`, `hydre-sansL.png`, `hydre-sansR.png`, `hydre-sansLC.png`, `hydre-sansLR.png`, `hydre-sansCR.png`, `hydre-coeur.png`.
- 10 cellules de 1408 × 1024 sans boucle, soit 14080 × 1024 par PNG. `hydre-bitem60.png`, `hydre-bitem30.png`, `hydre-bitep00.png`, `hydre-bitep30.png`, `hydre-bitep60.png`.

## Ancres et raccords pour boss.js

Coordonnées en pixels de cellule depuis le coin supérieur gauche, Y vers le bas. Pivot corps (256, 253.8), cœur (256, 268.1). Socles fixes C (256, 205.5), L (201.1, 232.4), R (310.9, 232.4). Conserver le même indice de boucle lors des changements de variante. L’ondulation des trois gueules est déphasée de 4 images. Les huit boucles fournissent désormais `states[état].mouth_per_frame[f].mouth0/1/2` pour C/L/R. Ignorer les têtes masquées par `hidden_heads`. Les valeurs statiques restent les positions moyennes.

Pour chaque morsure, poser `rootPivot` (704, 154.5) sur le socle actif. Aucune ancre de nuque ajoutée. `bite[plan].per_frame[f].mouth` donne le centre de la gueule. `neckLen_px` donne désormais la distance euclidienne pivot–gueule arrondie au dixième. Le chargement actuel de pf la recalcule déjà. Actualiser les tables de secours HYD3D_BITE et HYD3D_BITE_LEN. Les angles négatifs visent la droite.

| Frame | bitep00 | bitem60 | bitem30 | bitep30 | bitep60 |
|---|---|---|---|---|---|
| 0 | (704.0, 70.9) | (704.0, 70.9) | (704.0, 70.9) | (704.0, 70.9) | (704.0, 70.9) |
| 1 | (698.0, 64.5) | (698.0, 64.5) | (698.0, 64.5) | (710.0, 64.5) | (710.0, 64.5) |
| 2 | (694.0, 61.5) | (694.0, 61.5) | (694.0, 61.5) | (714.0, 61.5) | (714.0, 61.5) |
| 3 | (716.0, 119.8) | (751.8, 99.2) | (736.7, 114.3) | (671.3, 114.3) | (656.2, 99.2) |
| 4 | (739.0, 266.6) | (873.0, 189.3) | (816.4, 245.9) | (591.6, 245.9) | (535.0, 189.3) |
| 5 | (733.0, 485.0) | (1026.0, 315.8) | (902.1, 439.7) | (505.9, 439.7) | (382.0, 315.8) |
| 6 | (716.0, 693.6) | (1167.4, 433.0) | (976.6, 623.8) | (431.4, 623.8) | (240.6, 433.0) |
| 7 | (704.0, 810.9) | (1246.5, 497.7) | (1017.2, 727.0) | (390.8, 727.0) | (161.5, 497.7) |
| 8 | (692.0, 707.1) | (1155.3, 439.6) | (959.5, 635.4) | (448.5, 635.4) | (252.7, 439.6) |
| 9 | (675.0, 427.0) | (930.0, 279.8) | (822.2, 387.6) | (585.8, 387.6) | (478.0, 279.8) |

## Chronologie à intégrer

- Visée (bitePh 1) sur 0–2. La gueule monte et s’ouvre. Garder l’échelle de repos et introduire progressivement la rotation résiduelle pendant la plongée. Éviter de calculer l’échelle à partir de la distance à la cible pendant la charge.
- Frappe (bitePh 2) sur 3–7. Portée maximale à 7, identique à l’ancienne frame 5. Pour la tenue, conserver 7 puis claquer à 8 et retirer jusqu’à 9. Le découpage actuel 0–1 / 2–5 / 5–6 / 7–9 déclenche l’impact trop tôt. Pour les collisions, transformer le vecteur mouth − rootPivot par la rotation et l’échelle du dessin, puis ajouter le socle. La distance seule perd la direction pendant le cabrage.
- Les cinq plans partagent le départ frontal. À échelle unitaire sans rotation, repos C image 11 et morsure image 0 donnent exactement (0, −83.6) par rapport au socle. Un azimut peut servir aux trois têtes. Pour une autre phase ou une tête latérale, le raccord exact dépend du moteur. Calculer le décalage entre la gueule de repos courante et la position projetée de la première gueule. Pour garder le socle fixe, appliquer une rotation et une mise à l’échelle du vecteur initial vers le vecteur de repos, puis ramener cette correction à l’identité sur 0–3. Prévoir un fondu court pour le passage du profil à la face. À 9 la tête est encore en retrait partiel. Interpoler le retour au repos en repassant par les poses intermédiaires avant de réafficher la boucle.

## Vérification

Décodage des 146 cellules, contrôle des dimensions et du mode RGBA, calcul des boîtes et centroïdes alpha, présence de matière autour des gueules visibles, du cœur ou du pivot de morsure. Marge minimale de 61 px pour les boucles et de 9 px pour les morsures. Comparaison pixel par pixel après assemblage et relecture PNG. Le contrôle alpha ne mesure pas la précision anatomique du centre. Raccords en combat non testés. Aucun changement dans src/boss.js, la scène source ou geo-swarm-jeu.
