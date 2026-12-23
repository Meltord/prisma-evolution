# Éclipse · Soleil noir

| Fichier | Octets | Triangles | Sommets glTF |
|---|---:|---:|---:|
| [Jeu](webgl-proto/models/eclipse-rig.glb) | 2 292 748 | 45 676 | 34 524 |
| [Master animé](eclipse-rig-HIRES-master.glb) | 9 565 448 | 270 472 | 148 444 |

Décimation à la construction par réduction des subdivisions des surfaces courbes, de 192 à 64 segments pour les arcs principaux. Réduction de 83,1 % des triangles. Les deux versions partagent le rig et les clips.

## Repère et intégration

+Y haut, face +Z. Au repos, X et Y vont de −1,5 à +1,5 et Z de −0,5 à +0,415. Aucun appui. Prévoir une marge de cadrage pour les rayons qui jaillissent dans flare.

12 os. Astre à l’origine porte directement soleil à l’origine, lune en (0,53 / 0,13 / −0,39), coeur en (0 / 0 / 0,32) et rayon_1 à rayon_8 sur un cercle de rayon 0,79, depuis +X par pas antihoraires de 45°. Chaque sommet a une seule influence de poids 1. Le centroïde des sommets de Coeur mesuré dans les deux fichiers vaut (0 / 0 / 0,320000002) au repos. Suivre la position monde de coeur pour le point faible.

Un maillage et neuf matériaux PBR. Ombre #241f33 et Amethyste #3a2f58 forment le disque. Or #ffcf5c, Aureole #ffe9a3 et Ambre composent la couronne. Lune, Givre et Etain composent le croissant. Coeur est émissif. PNG de rugosité Obsidienne embarqué. Préserver KHR_materials_emissive_strength. La surface lumineuse varie par animation géométrique à émission constante. Le bloom, la lumière du monde et les multiplicateurs de dégâts relèvent du moteur.

## Animation

40 Hz dès t = 0, bornes incluses. Les pistes constantes sont simplifiées à deux clés.

| Clip | Secondes | Échantillons | Action |
|---|---:|---:|---|
| idle | 3 | 121 | Boucle de flottement, rotation et dérive lunaire |
| aube | 1 | 41 | Ouverture de la couronne et sursaut du cœur |
| jour | 1,3 | 53 | Boucle en pleine expansion |
| occultation | 1 | 41 | Passage du croissant au premier plan puis résorption au centre |
| totalite | 1,3 | 53 | Boucle avec croissant masqué dans le cœur, disque dégagé et double pulsation |
| nuit | 1,3 | 53 | Boucle avec lune agrandie au premier plan et rayons rétractés |
| flare | 1 | 41 | Éruption à 0,42 s puis repli |
| death | 1,5 | 61 | Extinction du cœur et effondrement en rotation |

Utiliser un fondu entre totalite et nuit pour faire réapparaître le croissant. Masquer le modèle à la fin de death, qui conserve une échelle résiduelle de 0,001.

## Vérification

Lecture des accesseurs binaires des deux GLB pour les dimensions, poids, centroïdes, temps et raccords de boucle. Réimport du GLB de jeu dans Blender 5.3.1, contrôle des poses jour, occultation, totalite et nuit. Aucun essai dans le moteur WebGL.

Contrôles Cycles au repos, une image PNG 1 200 × 1 200 par angle, pivot projeté au centre (600 / 600). [Face](renders/eclipse-face.png) · [Trois-quarts](renders/eclipse-trois-quarts.png) · [Profil](renders/eclipse-profil.png) · [Dos](renders/eclipse-dos.png)

Quota image_gen non sollicité. Code du jeu et assets/ inchangés.
