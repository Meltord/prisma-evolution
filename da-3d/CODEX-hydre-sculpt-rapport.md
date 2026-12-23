# Hydre — prototype de tête sculptée

**Verdict** — Le relief tient en rotation dans les vues contrôlées. Les arcades, la crête et les plaques de la collerette restent lisibles de profil et de dos. Les écailles sous la mandibule résistent aussi à la contre-plongée. Je juge le détail suffisant à taille de jeu. En gros plan, les rangées de plaques, les cellules rondes des joues et les raccords entre les cornes et leurs gaines restent plus réguliers que sur le concept A. La face interne de la bouche est simplifiée et certaines pointes se superposent visuellement. Le rendu reste stylisé.

## Fichiers et contrôles

- [GLB autonome](webgl-proto/models/hydre-head-proto.glb) — une tête ouverte, deux maillages, cinq primitives glTF, 126 840 triangles. Environ 19,7 Mo. Pas de mesure de performance navigateur.
- PNG 1200 × 1200, une vue fixe chacun — [face](renders/hydre-head-proto-face.png), [trois-quarts](renders/hydre-head-proto-trois-quarts.png), [profil](renders/hydre-head-proto-profil.png), [dos légèrement plongeant](renders/hydre-head-proto-dos.png).
- Réimport du GLB dans une scène vide Blender 5.3.1, Cycles, caméra orthographique, éclairage principal chaud, appoint froid et contre-jours vert et bleu. Contrôles supplémentaires du dessus, du dessous et du trois-quarts arrière avant recentrage vertical. Pas de zone dépourvue de matière observée. Le contrôle visuel par échantillonnage ne garantit pas chaque angle. Three.js et le bloom du harnais restent à vérifier.

## Construction et intégration

Volumes interpolés, subdivision Catmull-Clark et déplacement bruité du crâne et de la mandibule. Plaques carénées, épines, gaines, dents, langue, gencives, yeux et pupilles en géométrie. Les volumes se chevauchent aux raccords. UV locaux déroulés autour des formes, sans caméra ni projection mono-angle. Les îlots partagent 16 zones de matière. Le calcul procédural est précalculé directement en espace UV avec bruit, Voronoï et stries. Quatre PNG intégrés de 2048 × 2048 vérifiés dans le binaire couvrent couleur, normale tangente, rugosité et émission. Les motifs peuvent se répéter à courte distance.

Trois matériaux Principled diélectriques, métal à zéro. Émission des yeux et des cellules via KHR_materials_emissive_strength à 2,2. La faible diffusion sous-cutanée réglée sur les muqueuses dans Blender ne se transmet pas en glTF standard. Les vues montrent le résultat exporté sans cette diffusion.

Repère glTF +Y haut, museau +Z. Encombrement XYZ d'environ 1,80 × 2,29 × 2,83 unités, boîte centrée à l'origine. Utiliser la scène importée comme pivot global. Le nœud Skull est décalé de (0, −0,33476, 0,025). Jaw est son enfant, pivot local (0, −0,098, −0,176), axe X local, ouverture initiale +0,394 rad. Conserver cette hiérarchie. Fermeture et collisions dentaires non testées, aucune animation.

Référence existante consultée — variante A. Aucune nouvelle référence image_gen, aucun quota image consommé. Aucun cou, corps ou rig produit. Aucun déploiement, aucune opération git. Repli hydre-head.glb préservé, assets/ inchangé.
