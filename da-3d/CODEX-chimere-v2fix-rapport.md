# Chimère v2 — correction du modèle de jeu

[GLB corrigé](webgl-proto/models/chimere-rig.glb) · [Face](renders/chimere-v2fix-face.png) · [Trois quarts](renders/chimere-v2fix-trois-quarts.png) · [Profil](renders/chimere-v2fix-profil.png) · [Dos](renders/chimere-v2fix-dos.png) · [Crachat à mi-course](renders/chimere-v2fix-anim.png)

Le générateur d'origine reproduisait le binaire de départ à l’octet près. La correction reprend ses surfaces paramétriques et les textures du GLB existant. Le master haute résolution reste en v2 initiale. Les cinq vues de 1 200 × 1 200 px proviennent du GLB de jeu réimporté dans Blender 5.3.1 avec Cycles.

## Corrections

- La queue part du haut du dos. Son premier coude s’écarte du bloc avant de remonter. La flexion se concentre vers le bout de la chaîne pendant le crachat. Les amplitudes du cou, du col et de la queue ont été ajustées, y compris pendant la mort.
- Le col frontal comporte deux rangs raccourcis. Les mèches basses s’écartent de la mâchoire. Les plaques du torse reculent sous le cou et les cristaux latéraux ont des bases plus étroites et espacées.
- Les cornes s’ouvrent vers les côtés et reviennent en arrière. Les pointes restent libres. **Foudre plate supprimée**. Les seules primitives des cornes sont Obsidienne, Or et Nervures, avec des anneaux émissifs #7a6cff. Les anciens os eclair et orage restent sans sommets pondérés.
- Le poitrail est creusé autour d’une poche ellipsoïdale translucide Coeur, avec un noyau Luciferine et huit veines internes. Le fond et les griffes de maintien suivent pouls. Coeur utilise BLEND, alpha 0,39, double face. Le clip core assure la dilatation.

## Contrôle de géométrie

Blender a évalué les six maillages déformés et testé les 15 paires par recouvrement de triangles avec BVHTree au repos et sur les 452 images clés à 40 Hz, extrémités comprises. Pour spit_serp, le rendu utilise l’image Blender 17 sur 33, à 0,40 s. Les contrôles incluent également les milieux de idle, fire_lion et core.

Aucune intersection détectée entre queue et lion, cornes, col ou cœur. Aucune entre col et bloc ou cornes. Les cinq paires suivantes conservent des intersections d’assemblage à chaque image. Les groupes et matériaux des triangles concernés ont été relevés sur tout le parcours.

| Paire | Zone de contact |
|---|---|
| Bloc / Queue | Embase dorsale, pondérations tail_1 et tail_2 uniquement |
| Bloc / Lion | Cou et base du crâne |
| Lion / Criniere | Pourtour fixe du crâne, Fauve et Or, mâchoire libre |
| Lion / Cornes | Racines en obsidienne sur Fauve, aucune pointe ni aucun œil |
| Bloc / Ventricule | Support mobile et membrane Coeur, aucune veine |

Le test porte sur les intersections entre maillages distincts. Il ne certifie ni les auto-intersections internes à un même maillage, notamment les cristaux du Bloc, ni les instants entre échantillons, ni les mélanges de clips en jeu. Les raccords se chevauchent localement. Un zéro absolu d’intersections de triangles ne peut donc pas être annoncé.

## Intégration et parse du fichier final

4 975 268 octets, 115 128 triangles, quatre JPEG embarqués de 1 024 × 1 024 px. Pivot (0, 0, 0), face +Z, haut +Y, dimensions XYZ au repos 3,2431 × 3 × 2,5578. Une tête de lion, un cranium, une chaîne neck_1 à neck_4, une tête de serpent. Le skin conserve les 35 entrées, dont les trois locators. Le parseur a vérifié la hiérarchie, les indices, normales, UV, poids, données finies et temps des huit clips idle, rear, fire_lion, bolt_bouc, spit_serp, core, roar et death.

| Repère local glTF au repos | X | Y | Z |
|---|---:|---:|---:|
| Coeur, moyenne des sommets exportés | 0,021515 | −0,869965 | 0,643408 |
| emit_fire sur cranium | 0,018639 | −0,259686 | 1,168669 |
| emit_bolt sur cranium | 0,018639 | −0,106484 | 0,532295 |
| emit_spit sur tail_head | 0,776227 | 1,284953 | 0,688863 |

Aucune génération d’image par API. Quota image non sollicité. assets/ inchangé par cette passe.
