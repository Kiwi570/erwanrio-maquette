# Rapport d’audit

Projet : `erwanrio-maquette` · 30/11/2026 20:16:09 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **133 échec(s)**
- Passe : `20261130-185635-standard` · version ?v=1
- Échecs : **133**
- À regarder : **84**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (9), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (15), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (5), vitesse (5), captures (1)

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

## Échecs

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info.hero-anime:nth-of-type(3) « Un tournage en vue ? 06 99 84 75 46 » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-contact-texte > dl.coord.hero-anime « TÉLÉPHONE 06 99 84 75 46 E-MAIL erwan@erwanrio.fr  » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/films` — section#debut > div.ouv-films-texte:nth-of-type(1) > div.raccourcis.hero-anime:nth-of-type(2) « Publicité 13 Brand content 21 Web 16 Événements 2 » _(320×568 normal, 320×568 sansJs)_

### zone tactile sous 44 px (18)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(2) > a « Films » — 42 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(3) > a « Films » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(2) > a « Photo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(2) > a « Photo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(3) > a « Films » — 39 × 44 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(2) > a « Films » — 42 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(2) > a « Photo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(3) > a « Films » — 39 × 44 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/contact` — nav > ul > li:nth-of-type(2) > a « Films » — 42 × 44 px _(844×390 normal, 768×1024 normal)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(2) > a « Films » — 42 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(3) > a « Films » — 41 × 44 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/films` — nav > ul > li:nth-of-type(2) > a « Photo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — nav > ul > li:nth-of-type(2) > a « Photo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/photo` — nav > ul > li:nth-of-type(3) > a « Films » — 39 × 44 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/photo` — nav > ul > li:nth-of-type(2) > a « Films » — 42 × 44 px _(768×1024 normal, 844×390 normal)_
- **zone tactile sous 44 px** — `/references` — nav > ul > li:nth-of-type(2) > a « Photo » — 43 × 44 px _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/references` — nav > ul > li:nth-of-type(3) > a « Films » — 39 × 44 px _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **zone tactile sous 44 px** — `/references` — nav > ul > li:nth-of-type(2) > a « Films » — 42 × 44 px _(844×390 normal, 768×1024 normal)_

### texte coupé (11)

- **texte coupé** — `/` — ol.rangee-piste > li.carte-serie:nth-of-type(3) > p.credits:nth-of-type(2) > span.credit-role:nth-of-type(2) « accessoiriste » — coupé par section#series > div.rangee-fenetre:nth-of-type(2) « 01 GEMMYO Prod. ALFA & CO Photo Mathieu Fabiani 02 » _(768×1024 normal)_
- **texte coupé** — `/` — section#plateau > div > p.plateau-mots > span:nth-of-type(1) « PLATEAU » — coupé par section#plateau > div « PLATEAU VINTAGE » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — section#plateau > div > p.plateau-mots > span:nth-of-type(2) « VINTAGE » — coupé par section#plateau > div « PLATEAU VINTAGE » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **texte coupé** — `/` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » — coupé par section#projet « UN PROJET ? UN TOURNAGE EN PRÉPARATION ? Appelez E » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/` — ol.rangee-piste > li.carte-serie:nth-of-type(4) > h3 > a.lien-carte « VIDÉO CLUB » — coupé par section#series > div.rangee-fenetre:nth-of-type(2) « 01 GEMMYO Prod. ALFA & CO Photo Mathieu Fabiani 02 » _(1366×768 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/` — ol.rangee-piste > li.carte-serie:nth-of-type(4) > p.credits:nth-of-type(2) > span:nth-of-type(2) « Photo AKATRE » — coupé par section#series > div.rangee-fenetre:nth-of-type(2) « 01 GEMMYO Prod. ALFA & CO Photo Mathieu Fabiani 02 » _(1366×768 normal, 1366×768 sansWebgl)_
- **texte coupé** — `/` — ol.rangee-piste > li.carte-serie:nth-of-type(5) > h3 > a.lien-carte « COIFF & CO » — coupé par section#series > div.rangee-fenetre:nth-of-type(2) « 01 GEMMYO Prod. ALFA & CO Photo Mathieu Fabiani 02 » _(1920×1080 normal)_
- **texte coupé** — `/` — ol.rangee-piste > li.carte-serie:nth-of-type(5) > p.credits:nth-of-type(2) > span:nth-of-type(2) « Photo Alan Marty » — coupé par section#series > div.rangee-fenetre:nth-of-type(2) « 01 GEMMYO Prod. ALFA & CO Photo Mathieu Fabiani 02 » _(1920×1080 normal)_
- **texte coupé** — `/films` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » — coupé par section#projet « UN PROJET ? UN TOURNAGE EN PRÉPARATION ? Appelez E » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/photo` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » — coupé par section#projet « UN PROJET ? UN TOURNAGE EN PRÉPARATION ? Appelez E » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/references` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » — coupé par section#projet « UN PROJET ? UN TOURNAGE EN PRÉPARATION ? Appelez E » _(320×568 normal, 320×568 sansJs)_

### textes qui se chevauchent (80)

- **textes qui se chevauchent** — `/` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(1) « UN TOURNAGE » — avec div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » _(768×1024 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansJs, +1)_
- **textes qui se chevauchent** — `/films` — div.ouv-films-texte:nth-of-type(1) > h1.titre-nombre > span.l-masque:nth-of-type(1) > span.l.nombre-geant « 52 » — avec div.ouv-films-texte:nth-of-type(1) > h1.titre-nombre > span.l-masque:nth-of-type(2) > span.l « PROJETS EN IMAGES » _(768×1024 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/films` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(1) « UN TOURNAGE » — avec div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » _(768×1024 normal, 390×844 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansJs, +1)_
- **textes qui se chevauchent** — `/films` — section#debut > div.ouv-films-texte:nth-of-type(1) > p.surtitre.hero-anime:nth-of-type(1) « FILMS » — avec div.ouv-films-texte:nth-of-type(1) > h1.titre-nombre > span.l-masque:nth-of-type(1) > span.l.nombre-geant « 52 » _(1920×1080 normal)_
- **textes qui se chevauchent** — `/photo` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(1) « UN TOURNAGE » — avec div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » _(390×844 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansJs, +1)_
- **textes qui se chevauchent** — `/references` — h2#cat-web > span:nth-of-type(1) « YOUTUBE ET WEB » — avec h2#cat-web > span.refs-n:nth-of-type(2) « 26 » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > b « Djilsi » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.refs-detail « Roi du silence 2, avec Squeezie, Gotaga et Billy » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > b « Djilsi » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail « 1 h pour s’échapper d’un camion qui roule droit ve » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > b « Les Pachas (Mayadorable) » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > span.refs-detail « création de leur studio » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(4) > b « Mayadorable » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(4) > span.refs-detail « Qui fera notre première partie à l’Olympia ? » _(390×844 normal, 320×568 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(15) > b « Amazon Prime Video » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(15) > span.refs-detail « C’est dans la boîte, avec Bilal Hassani et Léna Si » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(16) > b « Amazon Prime Video » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(16) > span.refs-detail « C’est dans la boîte, avec Claude et Zoé » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(17) > b « Amazon Prime Video » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(17) > span.refs-detail « C’est dans la boîte, avec Emy LTR et Diego Alary » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(5) > ul.refs-lignes.fx-fini > li:nth-of-type(10) > b « Euphories » — avec section.refs-groupe:nth-of-type(5) > ul.refs-lignes.fx-fini > li:nth-of-type(10) > span.refs-detail « Vidéo Club, photos pour l’album et la promo » _(390×844 normal, 320×568 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(5) > ul.refs-lignes.fx-fini > li:nth-of-type(11) > b « Nora Hamzawi » — avec section.refs-groupe:nth-of-type(5) > ul.refs-lignes.fx-fini > li:nth-of-type(11) > span.refs-detail « roman-photo, Seuil, photographe Stephan Gladieu » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > b « Qui sera le plus nul ? » — avec section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.refs-detail:nth-of-type(1) « BBC pour TF1 » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.refs-detail:nth-of-type(1) « BBC pour TF1 » — avec section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.credit-role:nth-of-type(2) « accessoiriste » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > b « Qui sera le plus nul ? 2 » — avec section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail:nth-of-type(1) « BBC pour TF1 » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail:nth-of-type(1) « BBC pour TF1 » — avec section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.credit-role:nth-of-type(2) « accessoiriste » _(390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — h2#cat-clips > span:nth-of-type(1) « COURTS-MÉTRAGES ET CLIPS » — avec h2#cat-clips > span.refs-n:nth-of-type(2) « 13 » _(390×844 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +3)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(9) > b « Ève et sa quête » — avec section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(9) > span.refs-detail « Jérémie Dethelot, réalisé par Haroun Saifi » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(10) > b « Bora Bora » — avec section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(10) > span.refs-detail « réalisé par Frédéric De Poncharra, Dacor Productio » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(13) > b « Il faut sauver le cinéma français » — avec section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(13) > span.refs-detail « réalisé par Max Chabat » _(390×844 normal, 320×568 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > b « Guépardes » — avec section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail:nth-of-type(1) « Bangumi pour TF1 Séries Films, 180 épisodes, réali » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail:nth-of-type(1) « Bangumi pour TF1 Séries Films, 180 épisodes, réali » — avec section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.credit-role:nth-of-type(2) « accessoiriste » _(390×844 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +1)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > b « Neknomination » — avec section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > span.refs-detail:nth-of-type(1) « web-série, 10 épisodes » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > span.refs-detail:nth-of-type(1) « web-série, 10 épisodes » — avec section.refs-groupe:nth-of-type(9) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > span.credit-role:nth-of-type(2) « chef déco » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > b « La Yéyé Room » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.refs-detail « Atmosphera x Cha Cha Pop x Grazia, Westfield Les 4 » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > b « Nintendo » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail « Everybody 1-2-Switch chez TikTok France » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > b « Cluse x Justezoé » — avec section.refs-groupe:nth-of-type(10) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > span.refs-detail « soirée de lancement sur une péniche » _(390×844 normal, 320×568 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(11) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > b « Jacques de Bascher » — avec section.refs-groupe:nth-of-type(11) > ul.refs-lignes.fx-fini > li:nth-of-type(1) > span.refs-detail « de et avec Gabriel Marc, mise en scène Guila Braou » _(390×844 normal, 320×568 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(11) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > b « Podkatz » — avec section.refs-groupe:nth-of-type(11) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail « le live de Juliette Katz, alias Coucou les girls » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/references` — div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(1) « UN TOURNAGE » — avec div.conteneur.appel-grille > div.appel-texte:nth-of-type(1) > h2.titre-xl > span:nth-of-type(2) « EN PRÉPARATION ? » _(390×844 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansJs, +1)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(3) > ul.refs-lignes.fx-fini > li:nth-of-type(30) > b « SeLoger.com » — avec section.refs-groupe:nth-of-type(3) > ul.refs-lignes.fx-fini > li:nth-of-type(30) > span.refs-detail « billboard 2021 avant Koh-Lanta » _(320×568 normal)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(7) > b « Prime Video » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(7) > span.refs-detail « 4 potes et 1 bouton, saisons 1, 2 et 3 » _(320×568 normal)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(8) > b « Léna Situations » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(8) > span.refs-detail « On a un record du monde » _(320×568 normal)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(18) > b « Amazon Prime Video » — avec section.refs-groupe:nth-of-type(4) > ul.refs-lignes.fx-fini > li:nth-of-type(18) > span.refs-detail « avec Emy LTR et Riadh » _(320×568 normal)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > b « Soirée Pyjama avec Vincent Dedienne » — avec section.refs-groupe:nth-of-type(6) > ul.refs-lignes.fx-fini > li:nth-of-type(3) > span.refs-detail « Bangumi » _(320×568 normal)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(8) > b « Sudéris II » — avec section.refs-groupe:nth-of-type(7) > ul.refs-lignes.fx-fini > li:nth-of-type(8) > span.refs-detail « Emy LTR, réalisé par Haroun Saifi » _(320×568 normal)_
- **textes qui se chevauchent** — `/references` — section.refs-groupe:nth-of-type(8) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > b « Le Redoutable » — avec section.refs-groupe:nth-of-type(8) > ul.refs-lignes.fx-fini > li:nth-of-type(2) > span.refs-detail:nth-of-type(1) « Michel Hazanavicius » _(320×568 normal)_
- … et 40 autres (rapport.json)

### contraste insuffisant (1)

- **contraste insuffisant** — `/` — section#maisons > div.mots:nth-of-type(2) > p.mots-contour:nth-of-type(2) « PRIME VIDEO · CANAL+ · L'ORÉAL · YVES ROCHER · COC » — 1.00:1 (minimum 3:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### accessibilité (axe) : listitem (1)

- **accessibilité (axe) : listitem** — `/` — .carte-serie[data-fx="vitesse"][data-fx-force="2"]:nth-child(1) ; .carte-serie[data-fx="vitesse"][data-fx-force="2"]:nth-child(2) ; .carte-serie[data-fx="vitesse"][data-fx-force="2"]:nth-child(3) — <li> elements must be contained in a <ul> or <ol> _(390×844 normal)_

### élément recouvert (8)

- **élément recouvert** — `/404` — section#debut > div.ouv-404-texte > h1.titre-hero.titre-hero--page « CE DÉCOR N'EST PAS MONTÉ. » — par section#debut > figure.media.ouv-404-media > picture > img « Coin d'atelier de décor : châssis de bois, pots de » _(768×1024 normal)_
- **élément recouvert** — `/404` — section#debut > div.ouv-404-texte > p.hero-actions.hero-anime:nth-of-type(3) > a.bouton « Revenir à l'accueil » — par section#debut > figure.media.ouv-404-media > picture > img « Coin d'atelier de décor : châssis de bois, pots de » _(768×1024 normal)_
- **élément recouvert** — `/404` — section#debut > div.ouv-404-texte > p.hero-actions.hero-anime:nth-of-type(3) > span.hero-info « 06 99 84 75 46 » — par section#debut > figure.media.ouv-404-media > picture > img « Coin d'atelier de décor : châssis de bois, pots de » _(768×1024 normal)_
- **élément recouvert** — `/photo` — section#debut > div.ouv-photo-texte > h1.titre-hero.titre-hero--page « SÉRIES PHOTO » — par section#debut > figure.media.ouv-photo-media > picture > img « Vue du dessus : une silhouette couchée au centre d » _(768×1024 normal)_
- **élément recouvert** — `/photo` — section#debut > div.ouv-photo-texte > div.hero-actions.hero-anime > a.bouton « Commencer par Gemmyo » — par section#debut > figure.media.ouv-photo-media > picture > img « Vue du dessus : une silhouette couchée au centre d » _(768×1024 normal)_
- **élément recouvert** — `/photo` — section#debut > div.ouv-photo-texte > div.hero-actions.hero-anime > p.hero-info « 10 séries, 47 photos » — par section#debut > figure.media.ouv-photo-media > picture > img « Vue du dessus : une silhouette couchée au centre d » _(768×1024 normal)_
- **élément recouvert** — `/references` — section#debut > div.ouv-refs-texte > h1.titre-hero.titre-hero--page « TOUTE LA LISTE » — par section#debut > figure.media.ouv-refs-media > picture > img « Moniteur Sony d'époque qui affiche une invitée en  » _(768×1024 normal)_
- **élément recouvert** — `/references` — section#debut > div.ouv-refs-texte > div.hero-actions.hero-anime > p.hero-info « 11 univers, de la pub au théâtre » — par section#debut > figure.media.ouv-refs-media > picture > img « Moniteur Sony d'époque qui affiche une invitée en  » _(768×1024 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-contact-texte > p.hero-actions.hero-anime:nth-of-type(3) > a.bouton « Décrire le projet » _(320×568 normal, 320×568 sansJs)_

### image non chargée (4)

- **image non chargée** — `/films` — body#haut > div.visionneuse:nth-of-type(5) > div.vis-scene > img.vis-img _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **image non chargée** — `/films` — body#haut > div.visionneuse:nth-of-type(6) > div.vis-scene > img.vis-img _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **image non chargée** — `/photo` — body#haut > div.visionneuse:nth-of-type(5) > div.vis-scene > img.vis-img _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **image non chargée** — `/photo` — body#haut > div.visionneuse:nth-of-type(6) > div.vis-scene > img.vis-img _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### ouverture : élément qui apparaît puis disparaît (2)

- **ouverture : élément qui apparaît puis disparaît** — `/` — div.hublot > div.hublot-disque > figure.media.hublot-image _(1366×768 film, 390×844 film)_
- **ouverture : élément qui apparaît puis disparaît** — `/` — figure.media.hublot-image > picture > img « Longue table dressée sous un lustre, bou » _(1366×768 film, 390×844 film)_

### recherche (1)

- **recherche** — `/references` — « loreal » donne 0 ligne(s) _(390×844, 1366×768)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/` — section#plateau > div > p.plateau-mots « PLATEAU VINTAGE » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#plateau > div > p.plateau-mots « PLATEAU VINTAGE » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#plateau > div > p.plateau-mots « PLATEAU VINTAGE » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1280×720 épinglé, 1366×768 épinglé, 1440×900 épinglé, 1920×1080 épinglé)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### texte de contenu sous 13 px (ordinateur) (74)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre.hero-anime:nth-of-type(1) « ERWAN RIO · DÉCORATEUR, SET DESIGNER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#series > div.conteneur.rangee-tete:nth-of-type(1) > div:nth-of-type(1) > p.surtitre « SÉRIES PHOTO » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ol.rangee-piste > li.carte-serie:nth-of-type(3) > p.credits:nth-of-type(2) > span.credit-role:nth-of-type(2) « accessoiriste » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#brand-content > header.tete-section.tete-section--deux > div:nth-of-type(1) > p.surtitre « BRAND CONTENT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#productions > div.conteneur.productions-grille > div.productions-texte > p.surtitre:nth-of-type(1) « SUR LES PLATEAUX » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.appel-coord:nth-of-type(2) > dl.appel-liste.fx-fini > div:nth-of-type(1) > dt « PAR TÉLÉPHONE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.appel-coord:nth-of-type(2) > dl.appel-liste > div:nth-of-type(1) > dt « PAR TÉLÉPHONE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-404-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouv-contact-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#echange > div.conteneur.echange-grille > figure.media.echange-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(2) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(3) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(5) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(8) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(10) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(12) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(14) > p.carte-film-u « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(17) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(20) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(21) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(24) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(25) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(28) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(30) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/films` — section#grille > ul.films-grille.fx-fini > li.carte-film:nth-of-type(32) > p.carte-film-u:nth-of-type(1) « BRAND CONTENT » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- … et 49 autres (rapport.json)

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#demande « VOTRE DEMANDE Trois étapes courtes. Rien n'est env » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_

### au retour arrière, élément qui réapparaît en s’animant (2)

- **au retour arrière, élément qui réapparaît en s’animant** — `/` — div.hublot > div.hublot-disque > figure.media.hublot-image _(1366×768 retour arrière, 390×844 retour arrière)_
- **au retour arrière, élément qui réapparaît en s’animant** — `/` — figure.media.hublot-image > picture > img « Invitée en léopard derrière une caméra d » _(1366×768 retour arrière, 390×844 retour arrière)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ol.rangee-piste — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **film de l'ouverture /photo 390×844** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Audit standard : étapes lourdes sur /, /contact, /films, /photo, /references.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2668 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2617 ms depuis le premier octet
- Ouverture /films (1366×768) : 2607 ms depuis le premier octet
- Ouverture /photo (1366×768) : 2605 ms depuis le premier octet
- Ouverture /references (1366×768) : 2587 ms depuis le premier octet
- film de l'ouverture /references 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2645 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2617 ms depuis le premier octet
- Ouverture /films (390×844) : 2599 ms depuis le premier octet
- Ouverture /references (390×844) : 2569 ms depuis le premier octet
- Bords de l’écran : 538 images d’intro, 29 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /films : aucune section épinglée ou plein écran.
- Tient dans l'écran /photo : aucune section épinglée ou plein écran.
- Tient dans l'écran /references : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 377, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /films 1366×768 (molette) : 0 % d'images lentes sur 463, tâche la plus longue 50 ms
- Fluidité /photo 1366×768 (molette) : 0 % d'images lentes sur 589, tâche la plus longue 0 ms
- Fluidité /references 1366×768 (molette) : 0 % d'images lentes sur 342, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /films 390×844 (doigt) : 0 % d'images lentes sur 1334, tâche la plus longue 0 ms
- Fluidité /photo 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /references 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Vitesse / : 0.41 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /films : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /photo : 0.31 s de calcul au chargement (téléphone ralenti).
- Vitesse /references : 0.31 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films,parcours,ecran
```
