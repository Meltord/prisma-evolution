# Hydre 3D — v5 : EMBELLIR le centre du corps (cœur toxique bioluminescent lisible)

Base : `webgl-proto/models/hydre-creature-rig.glb` (v4, 5,76 Mo, 25 os, 8 clips
idle/rear/bite/bite_l/bite_r/spit/breath/roar). +Y haut, face +Z. **Réexporter vers le
MÊME chemin.** Garder < 6,5 Mo. **Rig, os (mêmes noms), UV, 8 clips, poids : INTACTS.**
Ne change RIEN d'autre que la zone centrale décrite ci-dessous.

## Le problème (retour joueur)
En jeu, la zone **centre-bas de la carapace** (l'ancien creux, centre local du repère
`Corps` ≈ (0, 1,14, 0,815)) est un **creux de chair sombre et marbré, illisible** :
« j'ai du mal à comprendre ce qu'il y a au centre du corps ». On ne lit pas que c'est
le **point faible** de la créature. Il faut en faire quelque chose de **beau et clair**.

## À faire : un VRAI cœur toxique bioluminescent dans la cavité
Dans la cavité centrale (sans déborder de la carapace, sans arêtes dures ni facettes —
rien de « gemme »), sculpte un **cœur/poche de venin organique** qui se lit immédiatement
comme le point faible vivant de la bête :
- Une **membrane translucide bombée** (légèrement convexe, qui dépasse à peine du creux)
  sous laquelle on devine un **intérieur lumineux** : une poche de venin vert
  bioluminescent, profonde, avec de la matière en suspension (bulles/filaments).
- **Bioluminescence** par le matériau **Luciferine** déjà présent (émission verte,
  `#6cff3a`→`#9dff6e`), avec un dégradé : cœur brillant au centre, plus sombre/turquoise
  sur les bords, de façon à donner de la PROFONDEUR (pas un disque plat uniforme).
- Des **veines/nervures** organiques qui rayonnent de la cavité vers la carapace autour
  (connexion chair ↔ cœur), subtilement teintées d'émission, pour que le cœur ait l'air
  nourri par le corps et non collé dessus.
- Texture/forme **100 % organique** : chair, membrane, venin — AUCUN hexagone, facette,
  socle ni prisme. Doit rester cohérent avec la DA (créature draconique écailleuse verte).
- Encode l'intensité lumineuse dans **COLOR_0 (vertex color)** ou l'émission du matériau
  pour que le moteur puisse la lire/moduler ; garde `Luciferine` comme nom de matériau du
  cœur. Le moteur fera PULSER et SUR-BRILLER ce cœur quand il est « exposé » (fenêtre de
  cabrage) — donc fais un cœur déjà lumineux au repos, et qui a de la marge pour briller
  plus (ne sature pas tout en blanc au repos).

## Contraintes dures
- MÊME chemin de sortie, MÊMES 25 os et noms, MÊMES 8 clips (vérifie qu'ils rejouent à
  l'identique), UV conservés. Le moteur WebGL s'appuie sur tout ça.
- Les sommets de la carapace sont skinnés sur l'os **Corps** ; garde ça pour la nouvelle
  géométrie du cœur (qu'elle suive le corps). Somme des poids = 1.
- < 6,5 Mo. Pas de Draco obligatoire, mais reste raisonnable.

## Livrables
- `webgl-proto/models/hydre-creature-rig.glb` réexporté (cœur toxique embelli, reste
  intact).
- Renders 1100×1100 dans `renders/` : `hydre-v5-core-front.png` (cœur vu de FACE, net),
  `hydre-v5-core-3q.png` (3/4 pour la profondeur), `hydre-v5-idle.png` (vue d'ensemble au
  repos — prouve que le reste n'a pas bougé).
- Rapport `CODEX-hydre-v5-rapport.md` : décrit le nouveau cœur, confirme rig/clips/UV
  intacts, donne nb tris et poids final du glb.

Ne touche pas au dossier `assets/` du jeu ni au code moteur. Travaille dans `da-3d/`.
