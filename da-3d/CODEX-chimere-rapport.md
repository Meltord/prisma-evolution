# Chimère — Trois têtes, un cœur

[Modèle de jeu](webgl-proto/models/chimere-rig.glb) · [Master haute résolution](chimere-rig-HIRES-master.glb) · [Montage des têtes](renders/chimere-tetes.png)

Le GLB de jeu pèse **4 682 648 octets** pour **124 885 triangles** et 68 090 sommets. Le master animé pèse 16 148 080 octets pour 524 470 triangles. La décimation conserve une rangée et une colonne sur deux des surfaces paramétriques et fusionne les pôles. Les deux fichiers utilisent le même squelette.

La silhouette flottante se referme sous le ventre. La vipère émeraude à gauche porte des crochets et une langue bifide. Le lion central a un mufle clair et trois rangs de crinière. Le bouc à droite porte des cornes annelées en spirale et une barbiche. Aucun appui.

| Maillage | Jeu | Master |
|---|---:|---:|
| Poitrail | 32 232 | 136 360 |
| ColLion | 7 368 | 30 908 |
| ColVipere | 6 312 | 26 420 |
| ColBelier | 6 312 | 26 420 |
| Lion | 26 546 | 111 952 |
| Vipere | 11 077 | 46 506 |
| Belier | 18 734 | 78 304 |
| Arc | 2 736 | 11 088 |
| Ventricule | 13 568 | 56 512 |

## Intégration

Repère glTF +Y haut, +Z vers le joueur. Animer la scène complète, pivot (0, 0, 0). Encombrement au repos XYZ de 3,368 × 3,000 × 1,665. Échelle écran pxH / 3. La largeur des cornes décale l’axe du lion et du cœur vers la gauche du centre de la boîte.

Racine `Corps`. Chaque ligne suit l’ordre parent → enfant. Les coordonnées sont locales à Corps au repos.

| Chaîne | Pivot du crâne | Pivot mandibulaire |
|---|---|---|
| neck_lion_1 → neck_lion_2 → neck_lion_3 → neck_lion_4 → neck_lion_5 → neck_lion_6 → cranium_lion → jaw_lion | (−0,1872 / 0,7194 / 0,1488) | (−0,1872 / 0,6104 / 0,2341) |
| neck_serp_1 → neck_serp_2 → neck_serp_3 → neck_serp_4 → neck_serp_5 → neck_serp_6 → cranium_serp → jaw_serp | (−1,3907 / 0,3403 / 0,0540) | (−1,3907 / 0,2740 / 0,1393) |
| neck_bouc_1 → neck_bouc_2 → neck_bouc_3 → neck_bouc_4 → neck_bouc_5 → neck_bouc_6 → cranium_bouc → jaw_bouc | (0,9879 / 0,4446 / −0,0028) | (0,9879 / 0,2835 / 0,0824) |

Les cous interpolent deux os voisins au maximum. Conserver les translations locales animées. Les mandibules tournent autour de X. Crânes et mâchoires rigides, cornes et Arc liés à cranium_bouc. Les déformations de la crinière, de la langue et de la barbe passent par des cibles de morphing.

**Centroïde du cœur** dans le repère local de Ventricule au repos, identique à Corps, (−0,18860 / −0,71263 / 0,42409). Moyenne des sommets de la primitive de matériau `Coeur`, indice matériau 13. La cible 0 ouvre les plaques et gonfle la poche, la cible 1 la rétracte à la mort. Éviter de doubler le gonflement en phase 3. Pour accentuer le battement, moduler emissiveIntensity sur Coeur et Luciferine. Conserver le mode BLEND de Membrane.

PBR métal/rugosité, import Principled dans Blender. Quatre JPEG embarqués de 1 024 × 1 024 couvrent couleur, normale tangente, rugosité en G et métal en B, émission. Les UV locaux réutilisent la même surface de détail avec des facteurs par matériau. Ce partage remplace un atlas à îlots uniques et peut rendre les motifs répétitifs en gros plan.

Les 17 matériaux par indice croissant sont Or solaire, Electrum, Bronze, Sang, Obsidienne, Ivoire, Fauve, Braise, Malachite, Jade, Iris, Fournaise, Foudre, Coeur, Membrane, Langue et Luciferine.

## Clips et synchronisation

Échantillonnage linéaire à 40 Hz, bornes incluses. Utiliser un fondu pour entrer dans core et maintenir la dernière pose pour fire_lion et death.

| Clip | Durée | Échantillons | Action |
|---|---:|---:|---|
| idle | 3 s | 121 | Boucle de lévitation et respiration déphasée |
| rear | 1 s | 41 | Trois cous dressés, mandibules entrouvertes |
| fire_lion | 1,2 s | 49 | Inspiration puis ouverture maintenue à partir de 0,66 s |
| bolt_bouc | 1 s | 41 | Tête baissée, charge puis décharge vers 0,525 s |
| spit_serp | 0,8 s | 33 | Recul puis détente maximale vers 0,45 s |
| core | 1,3 s | 53 | Boucle, flancs abaissés, lion relevé, deux pulsations |
| roar | 1,3 s | 53 | Trois gueules ouvertes, vibration puis retour |
| death | 1,5 s | 61 | Affaissement et extinction du cœur |

Les pistes KHR_animation_pointer pilotent KHR_materials_emissive_strength. Le GLTFLoader fourni ignore ces pistes. La géométrie Arc apparaît sur les cornes et le cœur se rétracte même sans extension. Pour restituer toute la variation lumineuse avec ce chargeur, animer Foudre de 0,32 à 8,32 entre 0,05 et 0,51 s puis revenir à 0,32 à 0,69 s. Monter Fournaise de 1 à 6 entre 0,25 et 0,675 s. À la mort, réduire Coeur, Membrane, Luciferine et Iris à zéro. Comme pour l’Hydre, le cône de feu, les éclairs projetés, le crachat, la riposte et le bloom relèvent du moteur. Aucun projectile dans le GLB.

## Contrôles et limites

Cycles, Blender 5.3.1, réimport du GLB de jeu. Quatre PNG fixes de 1 440 × 1 440 en pose de référence, [face](renders/chimere-face.png), [trois quarts](renders/chimere-trois-quarts.png), [profil](renders/chimere-profil.png) et [dos](renders/chimere-dos.png). Le [montage](renders/chimere-tetes.png) de 2 640 × 880 juxtapose trois vues indépendantes de 880 × 880, autres maillages masqués. Une image par fichier, aucun pivot de sprite.

Les deux GLB ont été décodés et contrôlés pour les indices, normales, UV, textures, poids normalisés, 25 articulations, durées et fermeture des deux boucles. Contrôle visuel d’une pose par clip. Lecture des huit clips avec le GLTFLoader et AnimationMixer locaux sous Node, décodage bitmap simulé pour ce test. Les textures ont été rendues dans Blender. Aucun test de performance ou de collision dans le jeu. Les volumes stylisés se chevauchent aux raccords. Des intersections restent possibles en flexion extrême.

Quota image_gen non sollicité. Code du jeu intact. assets/ inchangé par cette intervention.

## Recommandations pour les 6 autres boss

Ordre conseillé par coût et réutilisation. Valider chaque silhouette de face à la taille de jeu avant le détail, puis tester le télégraphe et la fenêtre de vulnérabilité avec le chargeur réel.

| Ordre | Boss | Silhouette et direction artistique | Clips clés et intégration |
|---|---|---|---|
| 1 | Monolithe | Mur suspendu en trois dalles, œil enchâssé et rainures runiques. Garder une arête basse horizontale lisible. | Veille, visée, levée, écrasement, recul. Synchroniser la collision sur l’arête basse. Réutiliser les dalles pour Architecte. |
| 2 | Prisme | Cristal effilé entouré de facettes satellites. Réserver le blanc au point de sortie du rayon. | Rotation, alignement, charge, laser phase 3, fissure. Simuler la réfraction par réflexion d’environnement et liserés spectraux avant de tester la transmission. |
| 3 | Éclipse | Disque solaire et croissant lunaire décalés en profondeur, couronne articulée. Préserver la découpe sombre pendant la totalité. | Aube, jour, occultation, totalité, nuit. Piloter les deux disques et la lumière avec une horloge commune. |
| 4 | Tisserand | Abdomen en fuseau, huit pattes arquées autour d’un vide central. Distinguer les filières lumineuses des articulations. | Guet, ancrage, tissage, tension, rupture. Instancier les fils côté moteur entre points d’attache animés. |
| 5 | Matriarcha | Reine suspendue, diadème de chitine, ailes repliées et couvain ventral. Ouvrir la silhouette en trois étapes. | Incubation, ponte, éclosion, deux mues, frénésie. Séparer l’essaim du rig et déclencher chaque naissance depuis les alvéoles. |
| 6 | Architecte | Colosse final en portique, deux bras de compas et plastron coulissant. Garder les murs opaques et le cœur dégagé dès le début du tracé. | Verrouillage, ouverture, tracé, fermeture, surcharge. Déduire murs et collisions des mêmes extrémités animées. Prototyper le tracé dès Monolithe afin de réserver la finition au dernier passage. |
