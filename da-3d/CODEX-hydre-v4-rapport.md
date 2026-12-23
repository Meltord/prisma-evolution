# Hydre v4 — carapace et morsures

Le modèle `webgl-proto/models/hydre-creature-rig.glb` pèse **5 758 324 octets**. Il contient **182 911 triangles** en scène, dont 112 015 triangles uniques après partage des crânes et des mandibules. Les 25 os conservent leurs noms et leur ordre.

## Centre ventral

La gemme, son socle, les douze plaques qui l’entouraient et le maillage SacVenin ont été supprimés. Le matériau Coeur et les pistes de pulsation du sac ont également disparu. La surface continue de la carapace forme un creux sombre à normales lissées. Les écailles qui le bordent sont aplaties et arrondies, sans points verts sur la face centrale. Le halo reste à la charge du moteur.

Pivot racine (0, 0, 0). Centre du creux dans le repère local de Corps ≈ (0, 1,14, 0,815). Conserver les couleurs de sommets COLOR_0 et les translations locales animées.

## Animation

| Clip | Durée (s) | Action |
|---|---:|---|
| idle | 3 | Repos |
| rear | 1 | Cabrage |
| bite | 1,2 | Morsure centrale |
| bite_l | 1,2 | Morsure gauche |
| bite_r | 1,2 | Morsure droite |
| spit | 0,8 | Crachat |
| breath | 1,5 | Souffle |
| roar | 1,3 | Rugissement |

Les pistes squelettiques existantes des six clips v3 ont été comparées échantillon par échantillon et sont identiques. La détente centrale atteint donc toujours son maximum à 0,60 s. Les deux nouveaux clips arment jusqu’à 0,25 s, frappent à 0,40 s, tiennent jusqu’à 0,80 s et reviennent au repos à 1,20 s. Chaque clip déploie les six vertèbres du côté actif et ouvre sa mâchoire à 55°. Les deux autres têtes se retirent.

L’avant du GLB est +Z, comme dans bite. Les frappes suivent donc +Z et −Y malgré la mention −Z du brief. À la prise, les crânes gauche et droit atteignent respectivement (−0,70, −1,16, 4,24) et (+0,70, −1,16, 4,24). La longueur de chaîne passe de 2,69 à 5,62 à gauche et de 2,97 à 5,62 à droite.

## Contrôles

GLB décodé puis réimporté dans Blender. Indices, normales, sommes des poids, poses de prise et retour au repos vérifiés. Cinq vues Cycles fixes de 1 100 × 1 100 px, une image chacune, sans pivot de sprite.

- `renders/hydre-v4-heart.png` montre le creux de face.
- `renders/hydre-v4-idle.png` montre le repos à 1,25 s.
- `renders/hydre-v4-biteL-2.png` et `renders/hydre-v4-biteR-2.png` montrent les détentes latérales à 0,40 s.
- `renders/hydre-v4-bite-2.png` montre la détente centrale à 0,60 s.

Aucun essai en jeu. Quota image_gen inchangé. Code moteur inchangé. `assets/` inchangé par cette intervention.
