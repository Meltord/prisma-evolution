# Prisme flottant

| Livraison | Octets | Triangles | Sommets glTF |
|---|---:|---:|---:|
| [Jeu](webgl-proto/models/prisme-rig.glb) | 1 016 308 | 5 200 | 11 216 |
| [Master animé](prisme-rig-HIRES-master.glb) | 4 445 012 | 32 848 | 66 512 |

Décimation à la construction dans Blender 5.3.1. Les chanfreins passent de cinq segments à un et la résolution angulaire des arcs de 36 à 10 segments par radian. Les deux versions gardent les mêmes pivots et animations.

## Intégration

Repère glTF +Y haut, face +Z. Pivot de Cristal à l’origine. Bornes XYZ au repos de (−1,238 / −1,479 / −0,823) à (1,238 / 1,481 / 0,862). Hauteur 2,960. Aucun socle. Animer la scène entière.

38 os, une influence de poids 1 par sommet. Cristal porte directement les six facette_1 à facette_6, canon, coeur, les seize eclat_0 à eclat_15, six segments orbite_1 à orbite_6, six lames iris_0 à iris_5 et renvoi.

- Centroïde de Coeur mesuré sur les sommets au repos (0 / 0 / 0) à 10⁻⁷ près. Suivre l’origine monde de coeur. Dans core, son centre avance à Z = 0,52.
- Sortie du laser au pivot de canon (0 / 0,42 / 0,56). Après animation, prendre sa position monde et son axe +Z transformé et normalisé. La visée vers le joueur et le faisceau sont côté moteur.
- Pivots des satellites en partant de la droite, sens antihoraire, par pas de 60°. Rayons XY 0,99 pour 1 et 4, 1,14 pour les autres. Z alterne entre +0,68 et −0,68 à partir de la première facette.

## PBR

Un maillage, neuf primitives. Matériaux dans l’ordre glTF `Glacier`, `Cyan`, `Saphir`, `Spectre`, `Luciferine`, `Coeur`, `Indigo`, `Membrane`, `Sortie`. Verre #8fd0ff et #9ff3ff en alpha BLEND double face. Réfraction simulée par plans superposés et chanfreins irisés. Une texture PNG 512 × 4 embarquée alimente la couleur et l’émission de Spectre. Les reflets évoluent avec l’orientation. Blanc pur limité à Sortie. Conserver KHR_materials_emissive_strength. La charge agrandit la surface émissive à intensité constante. Le bloom dépend du moteur.

## Clips

Échantillonnage linéaire à 40 Hz, bornes incluses.

| Clip | Durée | Échantillons | Pistes | Mouvement |
|---|---:|---:|---:|---|
| idle | 3 s | 121 | 22 | Boucle de flottement et oscillation orbitale |
| align | 1 s | 41 | 23 | Redressement vers +Z sur un plan commun |
| charge | 1,2 s | 49 | 40 | Convergence des arcs et satellites, expansion lumineuse |
| laser | 1 s | 41 | 40 | Boucle avec iris ouvert et sortie pulsante |
| reflect | 0,6 s | 25 | 21 | Flash radial et vibration amortie |
| core | 1,3 s | 53 | 25 | Boucle avec éclats écartés et cœur pulsant |
| spin | 1,3 s | 53 | 20 | Deux tours de couronne |
| death | 1,5 s | 61 | 99 | Fracture progressive puis dispersion |

Enchaîner align, charge et laser. Utiliser un fondu court depuis idle. Maintenir la dernière pose de death puis retirer le modèle.

## Contrôles

Décodage des deux GLB, vérification des indices, poids, articulations référencées, temps des pistes, valeurs finies des animations et raccord des trois boucles à rotation équivalente. Réimport du GLB de jeu dans Blender avec huit actions. Les quatre PNG Cycles en pose de repos font 1 000 × 1 000 px chacun. Pivot projeté (500 / 500). Le tri des transparences et le bloom restent à vérifier dans le moteur WebGL.

[Face](renders/prisme-face.png) · [Trois quarts](renders/prisme-trois-quarts.png) · [Profil](renders/prisme-profil.png) · [Dos](renders/prisme-dos.png)

Rendus locaux Blender, aucun quota image_gen consommé. Code du jeu et assets/ inchangés par cette intervention.
