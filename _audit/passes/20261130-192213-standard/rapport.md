# Rapport d’audit

Projet : `erwanrio-maquette` · 30/11/2026 20:42:17 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261130-192213-standard` · version ?v=1
- Échecs : **8**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (15), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-185635-standard | standard | toutes | toutes | 133 | 84 | 2 | échecs |
| 20261130-192108-standard | standard | toutes | toutes | 0 | 5 | 102 | INCOMPLET |
| **20261130-192213-standard** (celle-ci) | standard | toutes | toutes | 8 | 12 | 1 | échecs |

## Échecs

### élément recouvert (1)

- **élément recouvert** — `/` — section#debut > div.hero-hublot:nth-of-type(2) > div.hublot-bas:nth-of-type(2) > button.pastille-pause « Arrêter le défilement des décors » — par section#debut > div.hero-hublot:nth-of-type(2) > div.hublot:nth-of-type(1) > svg.hublot-anneau _(1366×768 normal, 1920×1080 normal)_

### textes qui se chevauchent (7)

- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(5) > a.lien-carte > b « ÉVÉNEMENTS » — avec ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(6) > a.lien-carte > b « TEXTURES » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(1) > a.lien-carte > b « BRAND CONTENT » — avec ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(2) > a.lien-carte > b « PUBLICITÉ » _(844×390 normal)_
- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(1) > a.lien-carte > b « BRAND CONTENT » — avec ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(2) > a.lien-carte > span « 34 » _(844×390 normal)_
- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(2) > a.lien-carte > b « PUBLICITÉ » — avec ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(3) > a.lien-carte > b « YOUTUBE ET WEB » _(844×390 normal)_
- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(3) > a.lien-carte > b « YOUTUBE ET WEB » — avec ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(4) > a.lien-carte > b « PHOTO » _(844×390 normal)_
- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(3) > a.lien-carte > b « YOUTUBE ET WEB » — avec ul.ouv-refs-bande.fx-fini > li.bande-univers:nth-of-type(4) > a.lien-carte > span « 11 » _(844×390 normal)_
- **textes qui se chevauchent** — `/references` — ul.ouv-refs-bande > li.bande-univers:nth-of-type(5) > a.lien-carte > b « ÉVÉNEMENTS » — avec ul.ouv-refs-bande > li.bande-univers:nth-of-type(6) > a.lien-carte > b « TEXTURES » _(390×844 sansJs, 320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-404-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#echange > div.conteneur.echange-grille > figure.media.echange-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### au retour arrière, élément qui réapparaît en s’animant (2)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.hublot > div.hublot-disque > figure.media.hublot-image _(1366×768 retour arrière, 390×844 retour arrière)_
- **au retour arrière, élément qui réapparaît en s’animant** — `/` — figure.media.hublot-image > picture > img « Invitée en léopard derrière une caméra d » _(1366×768 retour arrière, 390×844 retour arrière)_

### ouverture : changement brusque (1)

- **ouverture : changement brusque** — `/photo` — à 1400 ms (différence 20 %) (films/ouverture-photo-390.png) _(390×844 film)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ol.rangee-piste — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 76 min de travail pour 115 min de budget, 11 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /films, /photo, /references.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2817 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2745 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /films (1366×768) : 2705 ms depuis le premier octet
- Ouverture /photo (1366×768) : 2640 ms depuis le premier octet
- Ouverture /references (1366×768) : 2606 ms depuis le premier octet
- Ouverture / (390×844) : 2672 ms depuis le premier octet
- Ouverture /contact (390×844) : 2630 ms depuis le premier octet
- Ouverture /films (390×844) : 2604 ms depuis le premier octet
- Ouverture /photo (390×844) : 2660 ms depuis le premier octet
- Ouverture /references (390×844) : 2602 ms depuis le premier octet
- Bords de l’écran : 510 images d’intro, 35 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /photo : aucune section épinglée ou plein écran.
- Tient dans l'écran /references : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 391, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 192, tâche la plus longue 0 ms
- Fluidité /films 1366×768 (molette) : 0 % d'images lentes sur 437, tâche la plus longue 0 ms
- Fluidité /photo 1366×768 (molette) : 0 % d'images lentes sur 607, tâche la plus longue 0 ms
- Fluidité /references 1366×768 (molette) : 0 % d'images lentes sur 351, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1411, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /films 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /photo 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /references 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Vitesse / : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.34 s de calcul au chargement (téléphone ralenti).
- Vitesse /films : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /photo : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /references : 0.54 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/references --seulement=fichiers,mesures
```
