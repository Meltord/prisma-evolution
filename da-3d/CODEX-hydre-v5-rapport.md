# Hydre v5 — cœur toxique

Le modèle `webgl-proto/models/hydre-creature-rig.glb` pèse **6 431 448 octets**. Il compte **202 779 triangles en scène**, dont 131 883 uniques et 19 868 ajoutés au centre de la carapace.

## Cœur et intégration

La poche bombée occupe le creux autour de (0, 1,14, 0,815) dans le repère de Corps. Une membrane translucide recouvre 37 bulles et 11 filaments. Le vert lumineux du centre passe au turquoise sombre sur les bords. Quatorze nervures ramifiées rejoignent le relief environnant.

Le pivot racine reste (0, 0, 0), avec +Y vers le haut et +Z vers l’avant. Les trois primitives ajoutées à Carapace suivent Corps à 100 %. Les indices ci-dessous commencent à zéro.

- La primitive 2 porte la poche, les filaments et les nervures. Son matériau 3 est une variante dédiée nommée `Luciferine`. Le dégradé d’émission utilise une texture et un facteur RVB de (0,93, 0,93, 0,93). COLOR_0 module la couleur de base.
- La primitive 3 réutilise la `Luciferine` d’origine (matériau 2) pour les bulles. Pour faire pulser uniquement la poche, cibler le matériau 3 sur Carapace. Une recherche par nom seul peut aussi sélectionner les autres zones lumineuses de la créature.
- La primitive 4 porte la membrane en mode BLEND. Conserver la transparence et les normales lissées.

## Contrôles

Le bloc binaire v4 est conservé octet pour octet en tête du nouveau bloc. Les nœuds, les 25 os, leurs noms et leur ordre, les matrices de liaison, les primitives existantes, leurs UV et leurs poids restent identiques. Les indices, les normales et les sommes de poids des ajouts ont été vérifiés au décodage.

Les huit définitions d’animation et toutes leurs données sont identiques. Après réimport dans Blender, les matrices des 25 os concordent à six décimales au début, au milieu et à la fin de chaque clip (24 poses comparées) pour idle, rear, bite, bite_l, bite_r, spit, breath et roar. Aucun essai dans le moteur WebGL.

## Rendus

Trois PNG fixes de 1 100 × 1 100 px, une image chacun, sans pivot de sprite. Pose idle à 1,25 s.

- `renders/hydre-v5-core-front.png` — face.
- `renders/hydre-v5-core-3q.png` — trois quarts à 39°.
- `renders/hydre-v5-idle.png` — vue d’ensemble.

Rendus Cycles. Quota image_gen non sollicité. Code moteur inchangé. `assets/` inchangé par cette intervention.
