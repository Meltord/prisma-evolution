# Hydre complète — prototype statique flottant

[GLB autonome](webgl-proto/models/hydre-creature-proto.glb) · [Face](renders/hydre-flottant-face.png) · [Trois-quarts](renders/hydre-flottant-3-4.png) · [Profil gauche](renders/hydre-flottant-profil.png) · [Dos](renders/hydre-flottant-dos.png)

## Base flottante

Les six pattes, genoux, pieds et griffes de marche ont été retirés. Cinq rangées de plaques prolongent la coque vers une pointe médiane. Huit bras carénés se déploient en quatre paires autour du ventre. Leurs épines suivent la courbe ascendante des extrémités. Seul le ventre descend sous cette couronne. La vue de trois-quarts en légère contre-plongée montre le dessous.

Les têtes, les cous, le dôme supérieur, ses crêtes et le cœur conservent leur géométrie et leurs matériaux. Le recentrage porte sur Hydre. Les pivots locaux restent identiques. Le rig précédent est conservé séparément et devra être adapté après validation.

## Lecture en rotation

Les trois gueules se détachent de face. La pose en éventail décale les deux têtes latérales en hauteur et en profondeur. Le profil gauche permet de distinguer les trois mâchoires. Sur le profil droit, la tête proche masque largement celle du fond. Les épines et les rangées de plaques prolongent le relief des cous jusqu'au dos. Le cœur émissif se lit surtout de face et de trois-quarts.

Contrôle sur le binaire réimporté dans Blender 5.3.1 avec Cycles. Quatre PNG fixes de 1 400 × 1 400, caméra orthographique, sans bloom. Le rendu Three.js, les performances et les déformations restent à tester.

## Construction et limites

- Trois cous coniques sur courbes cubiques, scutes ventraux, rangées d'écailles latérales et épines à gaine. Chaque tête reprend les maillages Skull et Jaw du prototype à 61 % avec le pivot mandibulaire initial.
- Dôme porteur couvert de 112 plaques hexagonales carénées en sept rangées décalées, trois crêtes dorsales. Le cœur combine une couronne de douze plaques, une enveloppe verte émissive et un noyau clair.
- Les volumes se chevauchent sous les collerettes et dans le dôme. Les bases des cous et les racines des bras ont des raccords visibles à courte distance. Les pièces ne sont pas soudées et certaines extrémités de surface restent ouvertes. Prévoir un contrôle des intersections et des ouvertures lors du futur skinning.
- UV locaux sans projection caméra. Réemploi des quatre cartes procédurales 2 048² embarquées du prototype, couleur, normales tangentes, rugosité et émission. Quatre matériaux PBR compatibles Principled, dont une variante verte pour le cœur. Les motifs de chitine se répètent. Les nouvelles pièces laissent le calcul des tangentes au moteur.

## Intégration

Repère glTF +Y haut, face +Z. Pivot global au centre de la boîte à l'origine de la scène, dimensions XYZ 5,289 × 5,677 × 4,278. Conserver la translation de recentrage du nœud Hydre. Les nœuds Cou et Tete portent les suffixes L, C et R, de gauche à droite en vue de face. Carapace inclut le ventre, les huit bras et le cœur. Aucun os, skin ou clip.

22 936 316 octets, six maillages distincts, 480 248 triangles affichés en comptant les instances. Normales unitaires vérifiées. Sources de construction et de rendu dans [full_hydra.py](src/full_hydra.py) et [full_views.py](src/full_views.py), à lancer depuis da-3d avec Python 3 et Blender respectivement.

Aucun quota image utilisé. GLB antérieurs conservés, aucun déploiement, aucune opération Git, assets/ inchangé.
