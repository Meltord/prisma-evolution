# BRIEF — HYDRE : LE CORPS VIVANT + LES BRAS QUI BOUGENT (round « vie »)

## Contexte
L'Hydre 3D (sprite-sheets `assets/boss/hydre3d/`, rendues depuis
`da-3d/src/hydre_creature.blend`, Blender EEVEE) est validée par le joueur côté
TÊTES : elles ondulent, mordent, ouvrent/ferment la gueule. **MAIS le CORPS est
quasi figé** : la carapace ne respire pas, le CŒUR vert ne pulse pas, et les
**pointes/pattes épineuses à la base** (ce que le joueur appelle « les bras »)
ne bougent pas du tout. On veut qu'elle paraisse **vraiment vivante**.

Retour joueur VERBATIM : « j'aimerai que tu retravail le corps pour qu'on ait
l'impression qu'elle soit vraiment vivante, les bras aussi j'aimerais qu'ils
bougent ».

## Objectif
Ajouter une COUCHE D'ANIMATION DU CORPS aux états « idle » (en boucle), SANS
toucher aux têtes/cous (déjà bons) ni au contrat d'ancres.

1. **RESPIRATION du corps** : la carapace blindée se dilate / se contracte
   doucement (≈ ±2-3 % d'échelle ou un gonflement des plaques) sur la boucle —
   un cycle respiratoire lent et organique, pas un simple scale uniforme :
   les plaques du haut et du bas respirent légèrement en décalage.
2. **CŒUR qui PULSE** : le cœur vert toxique au centre bat (glow/emission qui
   monte et descend, ~1 battement sur la boucle, avec un petit « double-battement »
   cardiaque si possible). C'est le point focal — il doit attirer l'œil.
3. **LES « BRAS » (pointes/pattes épineuses de la base) BOUGENT** : les
   appendices épineux au pourtour inférieur du corps ondulent / se crispent /
   s'écartent-resserrent lentement, comme les pattes d'un crabe ou les bras d'une
   pieuvre au repos. Mouvement FLUIDE et continu, déphasé entre gauche et droite.

## Contraintes STRICTES (drop-in — ne RIEN casser)
- **anchors.json : AUCUNE modification** des sockets de têtes, bcx/bcy, cell,
  frames, mouth_per_frame. Le code (boss.js, markers H3D*) en dépend au pixel.
  Le CORPS bouge mais les SOCLES DES TÊTES (HYD3D_SOCK) restent aux mêmes px.
  → Donc : la respiration du corps ne doit PAS déplacer les bases de cou.
- **Caméra / ortho_scale / loc / rot : INCHANGÉES** (contrat : cell 512,
  ortho_scale 8.4, loc [0,-7.6,4], rot X 62°).
- **Mêmes dimensions de feuilles** (512 × 512 par cellule), **mêmes nombres de
  frames** par état (repos 12, coeur 12, sansC/L/R/LC/LR/CR 12), même ordre.
- Fond transparent (alpha) comme les feuilles actuelles.
- N'écris QUE dans `assets/boss/hydre3d/` et `da-3d/` du dépôt DEV
  (`/Users/melty/Documents/projet_dev/geo-swarm`). PAS de code. PAS de geo-swarm-jeu.

## Livraison par ÉTAPES (plusieurs allers-retours)
- **Étape 1** : ne re-render QUE `hydre-repos.png` (12 frames) avec la respiration
  + cœur qui pulse + bras qui bougent. On valide le look sur l'idle principal.
- **Étape 2** (après validation) : propager EXACTEMENT la même couche de vie
  aux boucles qui montrent le corps : `coeur`, `sansC/L/R/LC/LR/CR`. La MÊME
  phase de respiration/battement partout (cohérence quand une tête part mordre).
- Complète `da-3d/CODEX-hydre-corps-rapport.md` (diagnostic + ce qui a changé
  dans le .blend + vérif dims/anchors identiques).

## Vérifs à faire toi-même avant de rendre la main
- `anchors.json` byte-identique à avant (diff) — sauf si une raison documentée.
- dims des PNG inchangées (512 par cellule, même largeur totale).
- Les bases de cou n'ont pas bougé entre repos frame 0 ancienne vs nouvelle.
