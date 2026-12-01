# Erwan Rio · maquette (v1)

Maquette de présentation du futur site d'Erwan Rio, décorateur et set designer.
Adresse prévue : https://erwanrio-maquette.vercel.app · direction « Plateau » (fond cyclo blanc cassé, béton clair, encre, bleu cobalt du logo « ER », police Archivo).

## Pages

| Page | Adresse | Contenu |
|---|---|---|
| Accueil | `/` | Hublot rond qui fait tourner six décors, six univers, séries photo en rangée, plateau Tara Jarmon en plein écran, marques en mots géants, brand content, productions et chiffres, appel final |
| Photo | `/photo` | 10 séries (Gemmyo, Tara Jarmon, Hermès, Vidéo Club, Coiff & Co, Atelier Intermède, Shine, Yves Rocher, Nora Hamzawi, Bonne Maman), visionneuse avec un lien par photo (`/photo?vue=gemmyo-3`) |
| Films | `/films` | 52 projets en images (pub, brand content, web, événements), filtres gardés dans l'adresse (`/films?univers=pub`), visionneuse (`/films?vue=louboutin`) |
| Références | `/references` | Les 155 lignes de la page « projets » du site actuel, par univers, recherche sans accents, filtre dans l'adresse (`/references?cat=films`) |
| Contact | `/contact` | Téléphone, e-mail (copier), demande de tournage simulée, préremplie par `?type=photo` |
| 404 | `/404` | Page introuvable aux couleurs du site |

## Fiche : ce que le client doit fournir

- **Mentions légales** : à compléter (nom ou raison sociale, statut, adresse, SIRET, responsable de la publication).
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse relevée le 30 novembre 2026 dans les conditions publiées par Vercel ; à revérifier à la mise en ligne).
- **Politique de confidentialité** : à compléter (formulaire de demande).
- **Assurance professionnelle** : si Erwan souhaite l'afficher.
- **Crédits des illustrations générées** : 4 images créées avec Grok, marquées « Illustration générée » (studio vide du contact, en version ordinateur et téléphone ; table de travail du contact ; coin d'atelier de la 404). La mention est à garder sur le site final.
- **Textes de présentation** : le site actuel n'a aucun texte sur Erwan. Les phrases de la maquette (accroche « Le décor, avant l'image », descriptions des univers et des séries, conseils « Pour un premier échange ») sont à faire valider par lui.
- **Ville ou zone d'intervention** : absente du site actuel, donc absente de la maquette.
- **Portrait d'Erwan, photos de making-of** : aucune n'est revenue du site actuel ; une page « Le métier » pourrait les accueillir en v2.
- **Vidéos** : les pages pubs, brand content et web du site actuel montrent des vignettes ; si Erwan a les liens des films (Vimeo, YouTube), la visionneuse peut les lire.

## À vérifier avec Erwan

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

- Textes : `donnees/textes/fr.json` ; séries photo : `donnees/series.json` ; films : `donnees/films.json` ; références : `donnees/references.json` ; accueil : `donnees/accueil.json`.
- Images : `plan-images.json` (quelle image va où, texte alternatif, note de beauté), produites en WebP dans `assets/images/` par le pipeline de la bibliothèque. Les originaux (`recu/`) ne sont ni dans le zip ni en ligne : ils se récupèrent avec le bloc Terminal de la skill.
- Ne jamais modifier les pages `.html` à la main : elles sont réécrites par `outils/generer.mjs`.
