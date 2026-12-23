# Chimère v2 — Lion d’orage

[Jeu](webgl-proto/models/chimere-rig.glb) · [Master animé](webgl-proto/models/chimere-v2-HIRES-master.glb)

[Face](renders/chimere-v2-face.png) · [Trois quarts](renders/chimere-v2-trois-quarts.png) · [Profil](renders/chimere-v2-profil.png) · [Dos](renders/chimere-v2-dos.png) · [Tête](renders/chimere-v2-tete.png) · [Queue](renders/chimere-v2-queue.png)

Les six contrôles de 1 200 × 1 200 px ont été rendus avec Cycles dans Blender 5.3.1 en ligne de commande après réimport du GLB de jeu, en pose de repos. La vue de face confirme une seule tête de lion cornue. Le profil et le dos montrent le départ de la vipère à l’arrière du bloc flottant. Le parseur confirme un seul cranium et une seule chaîne cervicale. Seule la chaîne caudale porte tail_head.

## Géométrie

| Maillage | Triangles jeu | Triangles master |
|---|---:|---:|
| Bloc | 19 168 | 70 832 |
| Ventricule | 5 668 | 21 880 |
| Lion | 18 576 | 72 624 |
| Criniere | 36 268 | 133 472 |
| Cornes | 19 028 | 72 416 |
| Queue | 17 516 | 65 216 |
| **Total** | **116 224** | **436 440** |
| Octets | 5 030 188 | 15 678 416 |

Géométrie et rig reconstruits par surfaces paramétriques et export binaire par script. Décimation par réduction de moitié des subdivisions sur chaque axe des surfaces du master, avec recalcul des repères locaux. Blender a servi au contrôle des poses et au rendu. Le modèle garde des surfaces superposées et des extrémités resserrées, sans garantie d’étanchéité pour l’impression.

Repère glTF +Y haut, face +Z, pivot (0, 0, 0). Encombrement au repos XYZ de 3,36964 × 3,00000 × 2,53036. Utiliser pxH / 3. Les animations peuvent dépasser cette boîte.

## Intégration

Le centroïde local de **Coeur** dans Ventricule vaut **(−0,000773 / −0,816229 / 0,560843)**, moyenne des sommets exportés de la primitive au repos, couture UV comprise. Poche en mode BLEND, double face, alpha 0,82. L’os pouls assure déjà une dilatation dans core. Moduler emissiveIntensity sur Coeur pour la pulsation lumineuse et doser tout gonflement supplémentaire.

| Repère | Parent | XYZ dans le modèle au repos |
|---|---|---|
| emit_fire | cranium | −0,004502 / −0,153899 / 1,145521 |
| emit_bolt | cranium | −0,004502 / 0,364089 / 0,860491 |
| emit_spit | tail_head | 0,817701 / 1,257550 / 0,601953 |

Lire les matrices monde après animation. emit_fire se déplace avec l’ouverture pendant le souffle. emit_bolt est à mi-distance des extrémités géométriques des spirales. Les pivots horn_l_tip et horn_r_tip sont légèrement en retrait des extrémités.

Hiérarchie vérifiée dans les deux GLB, 35 os, deux influences actives au maximum.

- Corps → neck_1 → neck_2 → neck_3 → neck_4 → cranium → jaw
- cranium → horn_l → horn_l_tip et cranium → horn_r → horn_r_tip
- Corps → tail_1 → tail_2 → tail_3 → tail_4 → tail_5 → tail_6 → tail_7 → tail_8 → tail_9 → tail_10 → tail_head → tail_jaw
- Les trois repères ci-dessus complètent les chaînes. Corps porte aussi plaque_l, plaque_r, pouls et braises. cranium porte feu_l, feu_r, charge, orage et eclair.

## Clips

| Nom exact | Durée | Action |
|---|---:|---|
| idle | 3 s | Flottement, oscillation de la queue et de la crinière, boucle |
| rear | 1 s | Armement, queue levée et arcs |
| fire_lion | 1,2 s | Inspiration puis ouverture maintenue |
| bolt_bouc | 1 s | Inclinaison, charge et détente |
| spit_serp | 0,8 s | Recul puis fouetté caudal |
| core | 1,3 s | Plaques écartées, tête en retrait, cœur pulsant, boucle |
| roar | 1,3 s | Rugissement et expansion de la crinière |
| death | 1,5 s | Affaissement et rétraction du cœur |

Le décodage des deux GLB confirme les huit noms, les durées, chaque pas à 40 Hz et l’égalité des poses aux extrémités de idle et core. Conserver les pistes de translation et d’échelle.

## Matériaux et limites

Basalte, Obsidienne, Or, Fauve, Mufle, Ivoire, Onyx, Lave, Braise, Flamme, Iris, Foudre, Amethyste, Cristal, Coeur, Langue.

Quatre JPEG PBR de détail de la v1 réutilisés et embarqués à 1 024 × 1 024, couleur, normale, rugosité/métal et émission. Le parseur a contrôlé les indices, les normales unitaires, les poids normalisés et les UV finis dans [0,1] avec aire UV positive pour chaque triangle. Les surfaces partagent les mêmes coordonnées de texture, sans atlas unique.

Les clips animent la surface lumineuse visible par transformation des os. L’intensité des matériaux reste fixe dans le GLB. À la mort, le cœur se rétracte et certaines braises disparaissent, mais la crinière et les arcs fixes restent lumineux. Pour une extinction complète, réduire leur intensité côté moteur. Aucun essai dans le moteur WebGL. Aucun changement apporté au code ni à assets/ pour cette tâche. Quota de génération d’images non sollicité.
