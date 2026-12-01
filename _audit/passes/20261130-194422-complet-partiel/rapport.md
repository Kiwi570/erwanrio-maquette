# Rapport d’audit

Projet : `erwanrio-maquette` · 30/11/2026 20:51:12 · 7 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **7 échec(s)**
- Passe : `20261130-194422-complet-partiel` · version ?v=1
- Échecs : **7**
- À regarder : **0**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-185635-standard | standard | toutes | toutes | 133 | 84 | 2 | échecs |
| 20261130-192108-standard | standard | toutes | toutes | 0 | 5 | 102 | INCOMPLET |
| 20261130-192213-standard | standard | toutes | toutes | 8 | 12 | 1 | échecs |
| 20261130-194306-standard-cible-partiel | standard | /,/references | mesures, ecran | 0 | 0 | 0 | complet |
| **20261130-194422-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 7 | 0 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info.hero-anime:nth-of-type(3) « Un tournage en vue ? 06 99 84 75 46 » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/films` — section#debut > div.ouv-films-texte:nth-of-type(1) > div.raccourcis.hero-anime:nth-of-type(2) « Publicité 13 Brand content 21 Web 16 Événements 2 » _(1000×560 normal, 844×390 sansJs, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-contact-texte > p.hero-actions.hero-anime:nth-of-type(3) > a.bouton « Décrire le projet » _(1000×560 sansJs)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/references` — h2#cat-events > span.refs-nom:nth-of-type(1) « ÉVÉNEMENTS » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > b « La Yéyé Room » _(1024×768 normal, 1000×560 normal, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/references` — h2#cat-events > span.refs-nom:nth-of-type(1) « ÉVÉNEMENTS » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.refs-detail « Atmosphera x Cha Cha Pop x Grazia, Westfield Les 4 » _(1024×768 normal, 1000×560 normal, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **textes qui se chevauchent** — `/references` — h2#cat-events > span.refs-nom:nth-of-type(1) « ÉVÉNEMENTS » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes > li:nth-of-type(1) > b « La Yéyé Room » _(1024×768 sansJs, 1000×560 sansJs)_
- **textes qui se chevauchent** — `/references` — h2#cat-events > span.refs-nom:nth-of-type(1) « ÉVÉNEMENTS » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes > li:nth-of-type(1) > span.refs-detail « Atmosphera x Cha Cha Pop x Grazia, Westfield Les 4 » _(1024×768 sansJs, 1000×560 sansJs)_

## À regarder

Rien.

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /photo : aucune section épinglée ou plein écran.
- Tient dans l'écran /references : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/contact,/films,/references --seulement=fichiers,mesures
```
