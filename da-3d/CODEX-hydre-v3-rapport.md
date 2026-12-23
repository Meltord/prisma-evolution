# Hydre v3 — poche à venin et saisie

Le fichier `webgl-proto/models/hydre-creature-rig.glb` passe de 24 638 880 à **4 166 468 octets** (−83,1 %). La scène compte **153 737 triangles** après décimation, dont 82 841 stockés une seule fois grâce au partage des crânes et des mâchoires. Aucun Draco. Les quatre atlas JPEG de 1 024 × 1 024 sont encodés en qualité 87. Deux JPEG de 512 × 512 en qualité 94 portent la couleur émissive et les normales du cœur.

## Modèle et intégration

Pivot racine (0, 0, 0), décalage initial de Corps (0, −1,993306, −0,07107), +Y haut et face +Z conservés. Les 25 articulations gardent leurs noms et leur ordre. Le nouveau maillage SacVenin est enfant de Corps, avec pivot local (0, 1,14, 1,485). La membrane irrégulière déborde sur les plaques. Ses veines et plis ont été calculés pour le relief 3D. Le matériau combine émission lime, centre blanc-vert et transparence alpha légère. Sa pulsation anime son échelle dans les six clips.

| Clip | Durée en secondes |
|---|---:|
| idle | 3 |
| rear | 1 |
| bite | 1,2 |
| spit | 0,8 |
| breath | 1,5 |
| roar | 1,3 |

La saisie est intégrée à `bite`. Le moteur doit lire les translations locales en plus des rotations. Les autres clips rétablissent les longueurs de repos. L'avant correspond à +Z dans le GLB, conformément à la face du modèle malgré la mention −Z dans la consigne de frappe.

| Temps (s) | Longueur de Vertebre_C_1 à Cranium_C | Y du crâne | Z du crâne |
|---|---:|---:|---:|
| 0 | 2,976 | 2,007 | 0,319 |
| 0,25 | 2,669 | 1,773 | −0,772 |
| 0,60 à 0,80 | 5,408 | −1,162 | 3,982 |
| 1,20 | 2,976 | 2,007 | 0,319 |

Le cou central s'allonge de **82 %** par rapport au repos. La mâchoire atteint 55° et reste ouverte pendant la prise. Les deux têtes latérales restent en retrait.

## Contrôles

GLB relu et réimporté dans Blender. Vérification des noms, indices, normales, sommes des poids et trajectoire par composition des transformations du squelette. Six vues fixes Cycles de 1 100 × 1 100 px dans `renders/`, chacune d'une seule frame, sans pivot de sprite.

- `hydre-v3-heart.png` montre la poche de près.
- `hydre-v3-bite-0.png` à `hydre-v3-bite-3.png` montrent la pose initiale, le recul, la détente et la prise à 0, 0,25, 0,395 et 0,65 s, caméra fixe de trois quarts.
- `hydre-v3-idle.png` montre la silhouette à 1,25 s.

Pas d'essai en jeu ni de mesure du temps de chargement WebGL. Aucun appel image_gen, quota inchangé. Code moteur inchangé. `assets/` inchangé par cette intervention.
