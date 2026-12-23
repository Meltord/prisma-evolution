# BRIEF — Hydre full SCULPT + PBR (rotation libre) — PROTO TÊTE d'abord

## Décision user (15 déc)
On abandonne la texture par PROJECTION mono-angle (elle ne tient qu'à ±5° de
lacet — flancs/dos non peints). Le user veut une **vraie 3D à rotation libre** :
géométrie en RELIEF réel + matières **PBR procédurales** qui tiennent sous TOUS
les angles. Rendu cible : le navigateur via Three.js (`da-3d/webgl-proto/`).

## Cap qualité (honnête)
Pas besoin de matcher au pixel le concept IA. Cible = **belle tête de dragon
qualité jeu** : crâne reptilien, museau, arcades, **cornes balayées en arrière**,
**mâchoire articulée** (mesh séparé), **crocs** haut+bas, **yeux fendus
lumineux**, collerette/épines, **écailles** en relief, accents **verts
bioluminescents** (la chair de ruche). Cohérent avec les concepts
`da-revue/concept-hydre-3d/` et le look actuel (olive sombre + vert).

## CE RUN — PROTO : UNE seule tête, validée SOUS TOUS LES ANGLES
1. **Géométrie en relief** (le détail doit être dans le MESH, pas juste la
   texture, pour tenir de profil/dos) : base low/mid-poly + Subdivision Surface,
   reliefs par sculpt/déplacement procédural (Voronoi/bruit pour les écailles,
   arêtes dorsales, plaques). Mâchoire inférieure = objet séparé, pivot net.
   Cornes, crocs, yeux en géométrie.
2. **Matières PBR procédurales, SANS projection** (donc valides 360°) :
   - baseColor olive/vert sombre avec variation ; **normal/bump** d'écailles ;
     **roughness** variée (plus lisse sur les crocs/cornes, mate sur l'écaille) ;
     metallic ~0 ; une pointe de **subsurface** pour la chair ; **émission
     verte** sur les cellules/yeux.
   - Node Principled uniquement (exportable glTF). Pas de node non-glTF.
3. **UV + BAKE** les maps (baseColor, normal, roughness, emissive) vers un atlas
   (2048²) pour l'export glTF.
4. **Export** `da-3d/webgl-proto/models/hydre-head-proto.glb` (binaire, maps
   embarquées, +Y up, échelle ~2-3 u, centré origine, face +Z).
5. **Rends 4 PNG de contrôle** (face, 3/4, profil, dos) dans `da-3d/renders/`
   pour PROUVER que ça tient sous tous les angles — c'est LE critère de ce run.
   Éclairage ~ harnais (3 points + rim vert).

Livrable : le `.glb` tête + les 4 rendus multi-angles + rapport
`da-3d/CODEX-hydre-sculpt-rapport.md` (technique, et surtout : est-ce que le
niveau de détail est au rendez-vous ? où ça pèche ?). Si tu génères des refs
concept multi-vues (image_gen) pour guider le sculpt, dis-le dans le rapport.

## APRÈS (ne PAS faire ce run)
Si le look tête est validé : cous (scutes + arêtes), corps (carapace alvéolée en
plaques), assemblage créature complète, PUIS armature + anims (idle/bite/roar),
ré-export.

## Règles
- NE touche À RIEN hors `da-3d/` (ni `src/`, ni le jeu, ni `assets/boss/`).
- Dev only, aucun déploiement, aucun git.
- Blender : `/Applications/Blender.app/Contents/MacOS/Blender -b -P <script>`.
- Le `.glb` par projection actuel (`hydre-head.glb`) RESTE comme repli — ne le
  supprime pas.
