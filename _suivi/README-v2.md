# Erwan Rio · maquette (v2)

Maquette de présentation du futur site d'Erwan Rio, décorateur et set designer.
Adresse prévue : https://erwanrio-maquette.vercel.app · direction « Plateau » (fond cyclo blanc cassé, béton clair, encre, bleu cobalt du logo « ER », police Archivo).

## Pages

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | Plateau tournant (le hublot se fait tourner à la main, un clic ouvre la série), ligne de preuve et bouton « Proposer un tournage », séries photo en rangée, plateau Tara Jarmon en plein écran et cadre de caméra à déplacer, six univers avec leurs projets phares, marques (mots géants cliquables) et productions (liens vers leurs crédits), chiffres, appel final |
| Photo | `/photo` | 10 séries (Gemmyo, Tara Jarmon, Hermès, Vidéo Club, Coiff & Co, Atelier Intermède, Shine, Yves Rocher, Nora Hamzawi, Bonne Maman), barre des séries collée sous l'en-tête, visionneuse avec un lien par photo (`/photo?vue=gemmyo-3`) |
| Pub et contenus | `/films` | 43 projets, 52 images : « À la une » (Louboutin, Dior, Hermès, Kenzo), puis une section par univers (`/films#publicite`, `#brand-content`, `#web`, `#evenements` ; l'ancien `?univers=pub` y mène aussi), visionneuse (`/films?vue=louboutin`) |
| Références | `/references` | Les 155 projets de la page « projets » du site actuel, par univers, noms marquants en tête ; recherche commune au site (elle trouve aussi les productions, réalisateurs et photographes des films et des séries), gardée dans l'adresse (`/references?q=sixtine`), filtre (`/references?cat=films`) |
| Contact | `/contact` | Téléphone, e-mail (copier), demande de tournage simulée en trois étapes, préremplie par `?type=photo`, feuille de service qui se remplit et tampon « Bien reçu » |
| 404 | `/404` | Page introuvable aux couleurs du site |

## Fiche : ce que le client doit fournir

- **Mentions légales** : à compléter (nom ou raison sociale, statut, adresse, SIRET, responsable de la publication).
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse relevée le 30 novembre 2026 dans les conditions publiées par Vercel ; à revérifier à la mise en ligne).
- **Politique de confidentialité** : à compléter (formulaire de demande).
- **Assurance professionnelle** : si Erwan souhaite l'afficher.
- **Crédits des illustrations générées** : 4 images créées avec Grok, marquées « Illustration générée » (studio vide du contact, en version ordinateur et téléphone ; table de travail du contact ; coin d'atelier de la 404). La mention est à garder sur le site final.
- **Textes de présentation** : le site actuel n'a aucun texte sur Erwan. Les phrases de la maquette (accroche « Le décor, avant l'image », descriptions des univers et des séries, conseils « Pour un premier échange ») sont à faire valider par lui.
- **Ville ou zone d'intervention, délai de réponse** : absents du site actuel, donc absents de la maquette (ils iraient sur la page Contact).
- **Portrait d'Erwan, façon de travailler, photos de making-of** : aucune n'est revenue du site actuel. Avec eux, l'accueil gagnerait une section « Comment il travaille » et un curseur avant / après le décor (prévus au plan d'améliorations, en attente de ces contenus).
- **Vidéos** : les pages pubs, brand content et web du site actuel montrent des vignettes ; si Erwan a les liens des films (Vimeo, YouTube), la visionneuse peut les lire.
- **Années des projets** : absentes partout ; elles rendraient la liste des références plus parlante.

## À vérifier avec Erwan

- **Projets réunis (v2)** : sur la page Pub et contenus, les images qui portent le même nom et les mêmes crédits sont présentées comme un seul projet (Louboutin : 5 images ; Dior, Hermès, Kenzo, Castorama, Info Tri : 2). À confirmer avec Erwan.
- **Noms mis en avant** : les « noms marquants » des Références, les projets phares des univers et la ligne de preuve de l'accueil sont un choix de la maquette parmi ses projets réels ; Erwan peut préférer d'autres noms.
- **Attribution des vignettes de films** : sur le site Wix, les noms de fichiers des vignettes sont décalés d'un cran (une image nommée « se-loger » montre 123 Pare-Brise, par exemple). Chaque vignette de la page Films a été rattachée à une marque d'après ce qu'on voit à l'image (logo, produit). Les crédits de production et de réalisation ne sont affichés que quand la marque n'a qu'un crédit possible. À relire ligne par ligne.
- **Rôles** : sur *Le Redoutable* et *Vive la crise*, Erwan était stagiaire ; *Délocalisés* : renfort retakes ; *La Maison* : renfort accessoiriste ; *Guépardes* et *Qui sera le plus nul ?* : accessoiriste ; *Neknomination* : chef déco ; Hermès : accessoiriste. La maquette reprend ces rôles tels quels.
- **Orthographes harmonisées** (accents) : Avène, Elsève, Hermès, Nestlé, Têtes Brûlées, Ève et sa quête, Léna Situations, Guépardes, Maître Coq, Réghalal. « Al Hyunh » (réalisateur Castorama) est gardé tel quel : vérifier s'il s'agit d'Al Huynh.

## Incohérences du site actuel (à signaler au client)

- Le site actuel est en `noindex` : il n'apparaît pas dans Google.
- Adresses qui ne correspondent pas aux onglets : « web » → `/copie-de-pub-tv`, « events » → `/copie-de-brand-content`, « photos » → `/copie-de-photos`, et les séries sous des adresses d'autres séries (`/copie-de-gemmyo` montre Tara Jarmon).
- Doublons dans les galeries (Info Tri ×3, Océane ×4, Prime Video ×10, Louboutin ×7), lien « Vidéo Club » qui mène à Coiff & Co.
- Aucun texte de présentation, aucun appel à l'action, aucune ville.

## À retirer ou remplacer à la mise en ligne définitive

- `noindex` : balise robots dans `source/gabarits/commun.mjs` et en-tête `X-Robots-Tag` dans `vercel.json`.
- Le formulaire simulé du contact (le brancher sur un vrai service d'envoi).
- Les mentions « à compléter » du pied de page et du formulaire, à remplacer par les vraies pages légales.
- À garder : la mention « Illustration générée » sur les images créées par IA.

## Construire et vérifier

```
node outils/generer.mjs                 pages HTML générées depuis donnees/ et source/
node _audit/audit.mjs                   audit standard (rapport dans _audit/rapport/rapport.md)
```

- Textes : `donnees/textes/fr.json` ; séries photo : `donnees/series.json` ; films (dont « À la une » et l'ordre de chaque univers) : `donnees/films.json` ; références : `donnees/references.json` ; accueil (hublot, projets phares, marques) : `donnees/accueil.json`.
- Images : `plan-images.json` (quelle image va où, texte alternatif, note de beauté), produites en WebP dans `assets/images/` par le pipeline de la bibliothèque. Les originaux (`recu/`) ne sont ni dans le zip ni en ligne : ils se récupèrent avec le bloc Terminal de la skill.
- Ne jamais modifier les pages `.html` à la main : elles sont réécrites par `outils/generer.mjs`.
