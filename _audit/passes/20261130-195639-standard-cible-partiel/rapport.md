# Rapport d’audit

Projet : `erwanrio-maquette` · 30/11/2026 21:03:45 · 7 min · 2 page(s) · audit standard ciblé sur /,/references (étapes : films, bords, mouvement, fluidite, parcours)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261130-195639-standard-cible-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : films d’ouverture (4), films de transition (4), bords de l’écran (3), intro accélérable et passable (7), menu (1), clavier (2), liens et boutons (2), liens profonds (13), liens vers la page en cours (2), changements de hauteur (2), parcours du projet (1), fluidité (4), défilement selon l’appareil (5), mouvement (4), effets du plan (4), souris immobile (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-185635-standard | standard | toutes | toutes | 133 | 84 | 2 | échecs |
| 20261130-192108-standard | standard | toutes | toutes | 0 | 5 | 102 | INCOMPLET |
| 20261130-192213-standard | standard | toutes | toutes | 8 | 12 | 1 | échecs |
| 20261130-194306-standard-cible-partiel | standard | /,/references | mesures, ecran | 0 | 0 | 0 | complet |
| 20261130-194422-complet-partiel | complet | toutes | mesures, ecran | 7 | 0 | 0 | échecs |
| 20261130-195146-complet-cible-partiel | complet | /,/contact,/films,/references | fichiers, mesures | 0 | 1 | 0 | complet |
| **20261130-195639-standard-cible-partiel** (celle-ci) | standard | /,/references | films, bords, mouvement, fluidite, parcours | 0 | 4 | 0 | complet |

## Échecs

Aucun.

## À regarder

### au retour arrière, élément qui réapparaît en s’animant (2)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.hublot > div.hublot-disque > figure.media.hublot-image _(1366×768 retour arrière, 390×844 retour arrière)_
- **au retour arrière, élément qui réapparaît en s’animant** — `/` — figure.media.hublot-image > picture > img « Invitée en léopard derrière une caméra d » _(1366×768 retour arrière, 390×844 retour arrière)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/` — à 1417 ms (différence 20 %) (films/ouverture-390.png) _(390×844 film)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ol.rangee-piste — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /, /references.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2723 ms depuis le premier octet
- Ouverture /references (1366×768) : 2638 ms depuis le premier octet
- Ouverture / (390×844) : 2746 ms depuis le premier octet
- Ouverture /references (390×844) : 2672 ms depuis le premier octet
- Bords de l’écran : 179 images d’intro, 19 de voile et 58 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 373, tâche la plus longue 0 ms
- Fluidité /references 1366×768 (molette) : 0 % d'images lentes sur 338, tâche la plus longue 51 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1439, tâche la plus longue 0 ms
- Fluidité /references 390×844 (doigt) : 0 % d'images lentes sur 1359, tâche la plus longue 0 ms

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
