# Hydre — étape A

La vue de face restitue les trois gueules, les cornes et les griffes. Je recommande de rester à ±5° de lacet. Sur les essais à ±10°, des fragments apparaissent entre les cous et les contours se décalent. À +20°, la gueule gauche se dédouble et les écailles s’étirent. La projection unique ne décrit ni les flancs ni le dos. Pour des rotations amples, il faudra modéliser les reliefs et texturer les surfaces cachées.

## Livraison

- `webgl-proto/models/hydre-head.glb` contient un maillage statique de 3 144 triangles et un PNG RGBA 2 048 × 2 048 embarqué. Dimensions XYZ de 4,529 × 4,736 × 2,576 unités, pivot au centre des bornes (0, 0, 0), +Y en haut, face +Z. Transformations appliquées. Aucun squelette ni clip.
- `renders/hydre-head-controle.png` est une vue transparente de 1 024 × 1 280 px, recadrée sans redimensionnement. Rendu Cycles du GLB réimporté avec faces arrière masquées, caméra du harnais (0, 2.1, 11.5) visant (0, 1.7, 0), champ vertical de 42°. Trois éclairages directionnels approchent le harnais. Le modèle centré apparaît bas dans le cadre complet. Le navigateur n’a pas été testé.

## Fabrication

Depuis `src/hydre_creature.blend`, ajustement en mémoire des sept volumes et de la projection du concept ensemble pour limiter la coupe des têtes. Correction des normales, Smart UV Project puis cuisson Cycles EMIT à 8 échantillons, marge de 6 px. Masque dérivé du fond noir après cuisson pour préserver les écailles sombres. Les détails fins peuvent disparaître à petite taille.

Le Principled utilise le même atlas en couleur de base et en émission à 0,56 pour conserver la lumière du concept. Rugosité de 0,85, métal à zéro, alpha MASK à 0,5. Pas d’émission verte séparée pour le cœur.

Aucune génération d’image supplémentaire ni consommation de quota image. Étape B non engagée. Source Blender, harnais et assets/ inchangés. Aucun déploiement ni opération Git.
