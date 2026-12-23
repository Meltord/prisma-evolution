# L’Architecte — Celui qui redessine la salle

| Livrable | Triangles | Sommets glTF | Octets |
|---|---:|---:|---:|
| [Jeu](webgl-proto/models/architecte-rig.glb) | 127 404 | 73 250 | 4 646 948 |
| [Master animé](architecte-rig-HIRES-master.glb) | 494 428 | 265 090 | 16 211 512 |

Modélisation paramétrique. Décimation à la construction par division par deux des subdivisions angulaires dans les deux directions des anneaux et passage de cinq segments à un sur les chanfreins. Même hiérarchie et mêmes clips. Les anneaux des articulations et du réacteur concentrent le budget géométrique.

## Repères d’intégration

+Y haut, face +Z, origine de Structure (0, 0, 0). Au repos, bornes XYZ de (−1,809 / −1,448 / −0,498) à (1,809 / 1,500 / 0,659). Hauteur 2,948 unités. Prévoir un cadrage élargi pendant le tracé et une marge en haut pour l’ouverture.

Un maillage, huit primitives, 24 os, une influence de poids 1 par sommet. Les coordonnées suivantes sont absolues au repos. Le signe négatif correspond à g vu de face.

| Os | Parent | Pivot XYZ |
|---|---|---|
| pilier_g / pilier_d | Structure | ±0,65 / 0,2 / 0 |
| bras_compas_g / bras_compas_d | pilier correspondant | ±1,04 / 0,47 / 0 |
| bras_compas_g_b / bras_compas_d_b | bras correspondant | ±1,59 / −0,32 / 0 |
| pointe_g / pointe_d | segment _b correspondant | ±1,09 / −1,448 / 0,12 |
| plastron | Structure | 0 / −0,16 / 0,52 |
| coeur | Structure | 0 / −0,16 / 0,20 |
| couronne | Structure | 0 / 0,82 / 0 |
| radiance | Structure | 0 / 0 / 0 |

Onze enfants lueur_* reprennent le pivot de leur parent. Lire les origines monde de pointe_g et pointe_d après animation pour dessiner les murs côté moteur. Le centroïde des sommets Coeur au repos vaut (0 / −0,160 / 0,3328) en jeu et (0 / −0,160 / 0,36635) sur le master. Appliquer la matrice monde de lueur_coeur au point local (0 / 0 / 0,1328) en jeu. La différence de profondeur provient de la densité des chanfreins.

## Matières et mouvement

PBR métal/rugosité. Trois JPEG embarqués repris de la Chimère pour couleur, normale et rugosité/métal. Matériaux par indice glTF de 0 à 7 — Sodalite #27498c, Cobalt #4a7de0, Encre, Platine #f2ecff, Plan, Coeur, Membrane et Luciferine. Filets blancs #dfe9ff en relief, cœur blanc, émission KHR_materials_emissive_strength. Bloom à appliquer côté moteur. La surcharge expose des inserts supplémentaires et fait vibrer les éléments lumineux. À la mort les inserts se rétractent puis la structure disparaît par réduction d’échelle. L’intensité des matériaux reste fixe.

55 pistes linéaires par clip à 40 Hz, bornes incluses.

| Clip | Durée | Échantillons | Action |
|---|---:|---:|---|
| idle | 3 s | 121 | Boucle de lévitation, bras repliés |
| verrouillage | 1 s | 41 | Alignement et arrêt |
| ouverture | 1 s | 41 | Plastron relevé de 0,997 et couronne de 0,32 |
| trace | 1,3 s | 53 | Boucle de balayage symétrique, cœur exposé |
| fermeture | 1 s | 41 | Retour des bras et descente du plastron |
| surcharge | 1,3 s | 53 | Boucle de vibration, couronne dilatée et lignes supplémentaires |
| core | 1,3 s | 53 | Boucle ouverte, deux pulsations à 134 % |
| death | 1,5 s | 61 | Séparation des piliers et extinction, maintenir la dernière pose |

## Contrôles

[Face](renders/architecte-face.png) · [Trois quarts](renders/architecte-trois-quarts.png) · [Profil](renders/architecte-profil.png) · [Dos](renders/architecte-dos.png)

PNG 1 200 × 1 200, Blender 5.3.1 Cycles, GLB de jeu réimporté en idle. Vérification supplémentaire de trace en vue frontale, cœur dégagé. Décodage des deux GLB pour contrôler indices, normales, poids, valeurs finies, cadence et raccord des quatre boucles. Aucun test en moteur. Aucun quota image_gen consommé. assets/ inchangé par cette tâche.
