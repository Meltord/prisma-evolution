# Matriarcha · La Ruche mère

| GLB animé | Octets | Triangles | Sommets glTF |
|---|---:|---:|---:|
| [Jeu](webgl-proto/models/matriarcha-rig.glb) | 1 099 220 | 22 272 | 14 068 |
| [Master](matriarcha-rig-HIRES-master.glb) | 6 572 212 | 174 996 | 95 434 |

Modélisation paramétrique sous Blender 5.3.1. Décimation à la construction par réduction des subdivisions longitudinales et radiales. Même squelette, mêmes clips. Seul le fichier jeu est destiné au chargement WebGL.

## Repère et intégration

+Y haut, face +Z. Reine suspendue sans socle. Bornes XYZ du jeu au repos de (−1,437 / −1,520 / −0,643) à (1,437 / 1,530 / 0,733). Hauteur 3,050. Prévoir le débattement des ailes et la chute dans les limites de visibilité.

Neuf os, une influence de poids 1 par sommet. Pivots absolus XYZ au repos, en unités glTF.

| Os | Parent | X | Y | Z |
|---|---|---:|---:|---:|
| Reine | — | 0 | 0 | 0 |
| diademe | Reine | 0 | 0,85 | 0 |
| aile_g / aile_d | Reine | −0,39 / +0,39 | 0,54 | 0 |
| abdomen | Reine | 0 | 0,13 | 0 |
| couvain | abdomen | 0 | −0,61 | 0,39 |
| coeur | couvain | 0 | −0,61 | 0,49 |
| valve_g / valve_d | abdomen | −0,47 / +0,47 | −0,28 | 0,35 |

Le centroïde des positions distinctes de Coeur au repos coïncide avec le pivot de coeur à 0,00001 unité près. Suivre cet os en coordonnées monde pour cibler le point faible. Les valves supplémentaires dégagent la poche indépendamment des dix œufs périphériques.

## PBR

Un maillage, neuf primitives et neuf matériaux. Obsidienne, Chitine (#8b3fd6), Nacre (#ff7bb0), Or (#ffd166), Luciferine (#ffd1e8), Coeur, Membrane, Opale et Elytre. PNG strié 256 × 256 embarqué pour la couleur de surface. Membrane et Elytre utilisent le mélange alpha double face. Plaques du corps opaques. Conserver KHR_materials_emissive_strength. La pulsation et l’extinction du couvain passent par la surface émissive visible, à intensité constante. Les yeux restent allumés. Bloom côté moteur.

## Animation à 40 Hz

| Clip | Durée (s) | Échantillons, extrémités incluses | Usage |
|---|---:|---:|---|
| idle | 3 | 121 | Boucle d’incubation, ailes repliées |
| ponte | 1,2 | 49 | Contraction et ouverture maximale à 0,6 s, lâcher côté moteur |
| eclosion | 1 | 41 | Pulsation et expansion lumineuse à 0,5 s |
| mue1 | 1 | 41 | Ouverture à 31,5° par aile |
| mue2 | 1 | 41 | De 31,5° à 75,6° par aile |
| frenzy | 1,3 | 53 | Boucle ouverte, cinq battements |
| core | 1,3 | 53 | Boucle ouverte, deux pulsations |
| death | 1,5 | 61 | Affaissement depuis la phase 3, ailes tombantes et rétraction des œufs |

Les clips sont absolus. Conserver la pose finale de chaque mue. Pour rejouer idle, ponte ou eclosion en phase avancée, conserver côté moteur l’ouverture des ailes et des valves. Prévoir un fondu vers core pour l’avancée de la poche.

## Contrôles

Décodage des deux GLB, vérification des tailles, indices, normales unitaires, poids, cadence, raccord des trois boucles et continuité mue1 → mue2. Réimport du GLB jeu dans Blender et quatre rendus Cycles au repos, 960 × 960 px chacun. Aucun essai dans le moteur WebGL.

[Face](renders/matriarcha-face.png) · [Trois-quarts](renders/matriarcha-trois-quarts.png) · [Profil](renders/matriarcha-profil.png) · [Dos](renders/matriarcha-dos.png)

Quota image_gen non sollicité. Aucun code du jeu modifié. assets/ inchangé.
