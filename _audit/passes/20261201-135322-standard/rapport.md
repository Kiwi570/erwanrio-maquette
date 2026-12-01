# Rapport d’audit

Projet : `erwanrio-maquette` · 01/12/2026 15:13:46 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261201-135322-standard` · version ?v=2
- Échecs : **15**
- À regarder : **9**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (6), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /contact |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-134456-rapide | rapide | toutes | toutes | 3 | 9 | 1 | échecs |
| **20261201-135322-standard** (celle-ci) | standard | toutes | toutes | 15 | 9 | 1 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/films` — section#debut > div.ouv-films-texte:nth-of-type(1) > nav.raccourcis.hero-anime « À la une 4 Publicité 12 Brand content 13 Web 16 Év » _(320×568 normal, 320×568 sansJs)_

### photo faible affichée en grand (3)

- **photo faible affichée en grand** — `/films` — a.vignette.projet-principal > figure.media.projet-media > picture > img « Modèle assise sur un pouf rouge, plateau gris bleu » — bc-louboutin-2 (5/5, faible, 39 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/films` — a.vignette.projet-principal > figure.media.projet-media > picture > img « Salon rose, coussins à motifs et cœurs rouges, la  » — ev-yeye (4/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/films` — a.vignette.projet-principal > figure.media.projet-media > picture > img « Mur violet où s'affiche « Everybody 1-2-Switch »,  » — ev-nintendo (3/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### zone tactile sous 44 px (10)

- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(1) > a « 01 Gemmyo » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(2) > a « 02 Tara Jarmon » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(3) > a « 03 Hermès » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(4) > a « 04 Vidéo Club » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(5) > a « 05 Coiff & Co » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(6) > a « 06 Atelier Intermède » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(7) > a « 07 Shine » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(8) > a « 08 Yves Rocher » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(9) > a « 09 Nora Hamzawi » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — div.barre-series-dedans > ol > li:nth-of-type(10) > a « 10 Bonne Maman » — 44 × 40 px _(768×1024 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/photo` — a[href$="#shine"] > .barre-num — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#demande « Votre demande Trois étapes courtes. La feuille de  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### ouverture : changement brusque (2)

- **ouverture : changement brusque** — `/films` — à 1383 ms (différence 22 %) (films/ouverture-films-390.png) _(390×844 film)_
- **ouverture : changement brusque** — `/photo` — à 1383 ms (différence 22 %) (films/ouverture-photo-390.png) _(390×844 film)_

### au retour arrière, élément qui réapparaît en s’animant (2)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.hublot > div.hublot-disque > figure.media.hublot-image _(390×844 retour arrière)_
- **au retour arrière, élément qui réapparaît en s’animant** — `/` — figure.media.hublot-image > picture > img « Invitée en léopard derrière une caméra d » _(390×844 retour arrière)_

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

- Numéro de version des fichiers : ?v=2
- Journal v2 : 1 étape(s) notée(s), 29 min de travail pour 90 min de budget, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /contact, /films, /photo, /references.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2688 ms depuis le premier octet
- film de l'ouverture / 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2661 ms depuis le premier octet
- Ouverture /films (1366×768) : 2587 ms depuis le premier octet
- film de l'ouverture /films 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /photo (1366×768) : 2619 ms depuis le premier octet
- Ouverture /references (1366×768) : 2627 ms depuis le premier octet
- Ouverture / (390×844) : 2738 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2632 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /films (390×844) : 2602 ms depuis le premier octet
- Ouverture /photo (390×844) : 2576 ms depuis le premier octet
- Ouverture /references (390×844) : 2644 ms depuis le premier octet
- film de l'ouverture /references 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /films 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 499 images d’intro, 32 de voile et 128 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /photo : aucune section épinglée ou plein écran.
- Tient dans l'écran /references : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 339, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 174, tâche la plus longue 0 ms
- Fluidité /films 1366×768 (molette) : 0 % d'images lentes sur 447, tâche la plus longue 0 ms
- Fluidité /photo 1366×768 (molette) : 0 % d'images lentes sur 593, tâche la plus longue 0 ms
- Fluidité /references 1366×768 (molette) : 0 % d'images lentes sur 330, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 0, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /films 390×844 (doigt) : 0 % d'images lentes sur 1337, tâche la plus longue 0 ms
- Fluidité /photo 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /references 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Vitesse / : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /films : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /photo : 0.44 s de calcul au chargement (téléphone ralenti).
- Vitesse /references : 0.48 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/films,/photo --seulement=fichiers,mesures
```
