# Hydre 3D — v3 : cœur organique + morsure qui ALLONGE le cou + poids allégé

Base : `webgl-proto/models/hydre-creature-rig.glb` (corps flottant riggé, 25 os,
clips idle/rear/bite/spit/breath/roar, +Y haut, face +Z). Garder l'axe, le pivot,
la face, les 6 clips et les noms d'os. Scripts sources dans `src/` (full_hydra.py,
rig_hydra.py…). Réexporter vers le MÊME chemin `webgl-proto/models/hydre-creature-rig.glb`.

Le joueur a trois retours. Les trois sont dans le MODÈLE (pas le moteur) :

## 1. LE CŒUR est une « forme géométrique simple » → le rendre ORGANIQUE
Aujourd'hui le cœur est un **gros gemme hexagonal facetté** (comme une émeraude
taillée) serti au centre de la carapace. Le joueur le trouve trop géométrique,
ça DÉNOTE sur une créature biologique. À REFAIRE :
- Remplacer la gemme hexagonale par un **cœur organique toxique** : une poche /
  orifice de chair bioluminescente qui bat — surface molle, irrégulière, veinée,
  translucide, pas de facettes planes ni d'arêtes droites. Pense « sac à venin
  qui pulse » ou « œil organique toxique », pas « cristal taillé ».
- Émissif vert acide (lime #b8ff4d → cœur blanc-vert en fusion), avec des veines
  plus sombres (#3a6b2e) qui courent dessus. Normal map : relief organique
  (bosses, plis), surtout PAS un pavage hexagonal.
- Les petites plaques hexagonales de carapace AUTOUR peuvent rester (c'est la
  coque), mais le CŒUR lui-même au centre doit être rond/organique et déborder un
  peu sur elles (bourrelet de chair). Garder sa position (centre-bas de la carapace)
  et sa taille approximative pour que le point faible reste lisible.

## 2. LA MORSURE : le cou doit S'ALLONGER pour tenter de me GRAB (comme l'ancienne version 2D)
Dans la version sprite, quand l'Hydre mordait, UN cou se DÉTENDAIT très loin vers
le bas de l'écran (vers le vaisseau) pour essayer d'attraper le joueur. En 3D le
clip `bite` actuel est trop timide (plongeon central sur place). À REFAIRE le clip
`bite` (garder le nom exact `bite`, ~1,2 s) :
- La tête CENTRALE (chaîne Vertebre_C_1..6 + Cranium_C + Jaw_C) doit **s'ALLONGER
  et PLONGER très loin vers l'AVANT/BAS (vers la caméra, −Z et −Y)**, gueule grande
  ouverte (Jaw_C au max), comme un serpent qui frappe pour saisir. Le cou se DÉPLOIE
  (déroule les vertèbres), la tête sort franchement de la silhouette vers le joueur.
  Amplitude GÉNÉREUSE : la tête doit couvrir une grande distance (le moteur la
  déplacera ENSUITE vers la position exacte du vaisseau, donc vise une détente
  droite et longue vers l'avant-bas).
- Timing : 0–0,25 s recul/armement (cou qui se ramasse), 0,25–0,6 s DÉTENTE rapide
  (le cou se déploie à fond, gueule ouverte = la frappe), 0,6–0,8 s tenue gueule
  ouverte (la saisie), 0,8–1,2 s retour glissé à la silhouette, gueule qui se ferme.
- Les deux autres têtes (L, R) suivent légèrement (réaction) mais restent en retrait.
- BONUS si simple : un clip `grab` séparé (~1 s) = variante encore plus extrême,
  tête centrale déployée au MAXIMUM vers la caméra, gueule béante tenue (prise).
  Sinon, mettre toute l'amplitude dans `bite`.

## 3. POIDS : le glb fait 24,6 Mo → il charge lentement et le boss « apparaît en 2D puis saute en 3D »
Réduire franchement le poids pour un chargement quasi instantané :
- Décimer le maillage (actuellement ~466 k tris) vers ~120–160 k tris en gardant la
  silhouette, les 3 têtes/dents et le relief du cœur.
- Réduire les textures embarquées (actuellement 4 images lourdes) à 1 k ou 2 k max,
  compresser en JPEG qualité ~85 dans le glb si possible.
- CIBLE : glb final **< 8 Mo** (idéalement 4–6 Mo). Garder le rig (25 os) et les 6
  clips fonctionnels. Pas de Draco (le moteur ne décode pas Draco pour l'instant) —
  réduire par décimation + textures, pas par compression de flux.

## Livrables
- `webgl-proto/models/hydre-creature-rig.glb` réexporté (< 8 Mo, cœur organique,
  bite allongé, 6 clips, 25 os, mêmes noms).
- Renders de contrôle 1100×1100 dans `renders/` : `hydre-v3-heart.png` (cœur de
  près), `hydre-v3-bite-0.png` … `hydre-v3-bite-3.png` (4 poses de la détente du
  cou de profil 3/4 pour VOIR l'allongement), `hydre-v3-idle.png`.
- Rapport `CODEX-hydre-v3-rapport.md` : poids final, nb tris, taille textures, noms
  exacts des clips, et confirmation que le cou s'allonge franchement sur `bite`.

Ne touche pas au dossier `assets/` du jeu ni au code moteur. Travaille dans `da-3d/`.
