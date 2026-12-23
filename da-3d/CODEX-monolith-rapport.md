# Monolithe — mur runique suspendu

| Fichier | Octets | Triangles | Sommets glTF |
|---|---:|---:|---:|
| [GLB de jeu](webgl-proto/models/monolith-rig.glb) | 2 600 076 | 18 304 | 34 740 |
| [Master animé](monolith-rig-HIRES-master.glb) | 8 911 852 | 76 776 | 149 372 |

Modélisation paramétrique à arêtes chanfreinées. Décimation à la construction par réduction des chanfreins de cinq segments à un et division par trois de la résolution angulaire des surfaces courbes. Les deux versions partagent le rig et les clips.

## Intégration

Repère glTF +Y haut, +Z vers le joueur. Animer la scène entière. Pivot de Bloc (0, 0, 0). Au repos, étendue XYZ de 4,740 × 3,000 × 1,336, profondeur de −0,582 à +0,754. Échelle écran pxH / 3. Trois dalles rigides sans appui. Arête basse à Y = −1,500 en pose neutre. Pendant slam, prendre la ligne basse transformée par Bloc. À 0,200 s, le bloc retrouve son aplomb et la ligne atteint Y = −2,620 dans le repère initial.

14 os, une influence de poids 1 par sommet. Pivots exprimés au repos dans le repère de Bloc.

| Parent | Os | Pivot XYZ |
|---|---|---|
| Bloc | dalle_g, dalle_c, dalle_r | (−1,59 / 0 / 0), origine, (+1,59 / 0 / 0) |
| dalle_c | paupiere_h, paupiere_b, iris | (0 / 0,26 / 0,56) |
| dalle_g, dalle_r | rune_1, rune_2 respectivement | origine |
| dalle_c | rune_3, rune_4 | origine |
| dalle_c | faille_g, faille_r, noyau | (0 / −0,84 / 0,45) |

Le clip aim fournit un balayage autonome. Pour suivre le joueur réel, après la mise à jour du mixeur, remplacer X et Y locaux de iris autour de (0 / 0,26) selon la direction du joueur dans le repère de dalle_c. Amplitudes conseillées ±0,126 et ±0,048. Conserver Z et les échelles animées. Le GLB seul ne reçoit aucune position du joueur.

**Centroïde du cœur** (0 / −0,840 / 0,456), moyenne des sommets de la primitive Coeur au repos, matériau 7. Pour le suivre en animation, appliquer la matrice monde de noyau au point local (0 / 0 / 0,006). Le clip core ouvre les deux volets et fait varier l’échelle du noyau de 0,83 à 1,17. Moduler emissiveIntensity de Coeur et Membrane si un battement lumineux supplémentaire est souhaité. Luciferine est aussi utilisée sur l’œil et les glyphes.

## Matières

Un maillage, neuf primitives. Matériaux par indice croissant Basalte, Fer noir, Titane, Obsidienne, Runes, Luciferine, Filament, Coeur, Membrane. PBR métal/rugosité, import Principled dans Blender. Trois JPEG 1 024 × 1 024 embarqués réutilisent les détails de la Chimère pour la couleur, la normale tangente et la rugosité G / métal B. UV locaux répétitifs. Émission #b06cff convertie en linéaire et amplifiée par KHR_materials_emissive_strength. Les rainures sont simulées par des profils sombres en relief et des inserts lumineux qui émergent selon la translation Z de rune_1 à rune_4. Le bloom relève du moteur.

## Animation

22 pistes par clip, interpolation linéaire à 40 Hz, bornes incluses.

| Clip | Durée | Échantillons | Lecture |
|---|---:|---:|---|
| idle | 3 s | 121 | Boucle de lévitation, œil entrouvert et runes faibles |
| wake | 1 s | 41 | Ouverture et allumage |
| aim | 1 s | 41 | Boucle de visée et pulsation |
| rear | 0,9 s | 37 | Montée de 0,83 et recul de 0,28 |
| slam | 0,7 s | 29 | Impact à 0,200 s puis vibration amortie |
| retract | 0,9 s | 37 | Retour à la position de visée |
| core | 1,3 s | 53 | Boucle de vulnérabilité, deux battements |
| death | 1,5 s | 61 | Ouverture de la faille, séparation et chute des dalles |

Enchaîner rear → slam → retract sans réinitialiser Bloc. Entrer dans core et death par fondu. Maintenir la dernière pose de death.

## Contrôles

Réimport du GLB de jeu dans Blender 5.3.1, Cycles, début de aim. Quatre PNG fixes de 1 440 × 1 440, une vue par fichier, sans pivot de sprite. [Face](renders/monolith-face.png) · [Trois quarts](renders/monolith-trois-quarts.png) · [Profil](renders/monolith-profil.png) · [Dos](renders/monolith-dos.png).

Décodage des deux GLB, vérification des indices, normales, UV, images, articulations, poids, matériaux, durées et pas temporels. Fermeture vérifiée sur idle, aim et core. Les éléments d’armure se chevauchent aux raccords. Suivi dynamique, collisions et performances en jeu non testés.

Quota image_gen non sollicité. Aucun fichier de code du jeu modifié. assets/ inchangé par cette intervention.
