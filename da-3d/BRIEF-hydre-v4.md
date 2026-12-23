# Hydre 3D — v4 : SUPPRIMER le cœur-gemme + morsure PAR TÊTE (gauche/centre/droite)

Base : `webgl-proto/models/hydre-creature-rig.glb` (v3, 4,17 Mo, 25 os, clips
idle/rear/bite/spit/breath/roar + maillage SacVenin). +Y haut, face +Z, mêmes os.
Réexporter vers le MÊME chemin. Garder < 6 Mo, rig intact.

Deux retours du joueur, nets :

## 1. LE CŒUR : « il y a toujours le cœur bizarre qui dénote de la DA, SUPPRIME-le »
En jeu, le centre-bas de la carapace montre encore une **GROSSE GEMME HEXAGONALE
FACETTÉE** (hexagone à facettes, arêtes droites, cœur brillant) — c'est la
géométrie d'origine du cœur (objet type `Coeur`/`Core`/`Heart` dans full_hydra.py,
un prisme/polygone facetté). En v3 tu as AJOUTÉ `SacVenin` par-dessus mais tu n'as
PAS enlevé la gemme : elle domine toujours. À FAIRE :
- **SUPPRIMER complètement la gemme hexagonale facettée** (la géométrie dure du
  cœur) ET le `SacVenin` s'il lit encore comme une forme géométrique.
- NE PAS la remplacer par un autre objet dur. À la place : laisser à cet endroit
  une **zone de carapace organique continue**, légèrement CREUSE et plus SOMBRE
  (une membrane molle, concave, sans aucune arête ni facette) — juste un creux de
  chair. Le moteur posera un halo toxique 2D par-dessus pour marquer le point
  faible ; le modèle ne doit porter AUCUNE forme géométrique dure là.
- Pareil pour les **petites plaques hexagonales à dot vert** juste au-dessus du
  cœur si elles lisent comme des gemmes : aplatis-les en écailles organiques.
- Objectif : au centre-bas, PLUS AUCUN hexagone/facette. Que de la chair/écailles.

## 2. LES 3 TÊTES mordent À TOUR DE RÔLE en allongeant LEUR cou (comme la 2D)
Aujourd'hui un seul clip `bite` allonge la tête CENTRALE. Le joueur veut que
CHAQUE tête, quand c'est son tour, allonge SON cou pour atteindre le vaisseau
(une par une). Il faut donc DEUX clips de plus :
- `bite_l` (~1,2 s) : c'est la tête de GAUCHE (chaîne `Vertebre_L_1..6` + `Cranium_L`
  + `Jaw_L`) qui s'ARMATURE, puis DÉTEND son cou loin vers l'AVANT/BAS (−Z, −Y),
  gueule grande ouverte, pour saisir — exactement comme `bite` mais sur la tête L.
  Les têtes C et R restent en retrait.
- `bite_r` (~1,2 s) : idem sur la tête de DROITE (chaîne `Vertebre_R_*` + `Cranium_R`
  + `Jaw_R`).
- Même phrasé temporel que `bite` : armement 0–0,25 s, détente 0,25–0,4 s, prise
  tenue 0,4–0,8 s, retour 0,8–1,2 s. Amplitude GÉNÉREUSE (le cou se déploie loin).
- GARDER `bite` (tête centrale) tel quel. Résultat : **8 clips** —
  idle, rear, bite, bite_l, bite_r, spit, breath, roar. Noms EXACTS en minuscules.

## Livrables
- `webgl-proto/models/hydre-creature-rig.glb` réexporté (< 6 Mo, cœur-gemme
  SUPPRIMÉ, 8 clips, 25 os, mêmes noms d'os).
- Renders 1100×1100 dans `renders/` : `hydre-v4-heart.png` (centre-bas vu de face,
  pour prouver qu'il n'y a PLUS de gemme), `hydre-v4-biteL-2.png` (détente tête
  gauche), `hydre-v4-biteR-2.png` (détente tête droite), `hydre-v4-bite-2.png`
  (détente tête centrale), `hydre-v4-idle.png`.
- Rapport `CODEX-hydre-v4-rapport.md` : confirme la SUPPRESSION de la gemme, liste
  les 8 clips exacts, poids final, nb tris.

Ne touche pas au dossier `assets/` du jeu ni au code moteur. Travaille dans `da-3d/`.
