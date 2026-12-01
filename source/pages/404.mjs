/* Page 404 aux couleurs d'Erwan Rio, avec son image (coin d'atelier, illustration générée). */
import { html } from '../../outils/gabarit.mjs';
import { img, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv-404" id="debut">
  <div class="ouv-404-texte">
    <p class="surtitre hero-anime">404</p>
    <h1 class="titre-hero titre-hero--page">${lignes(c.t('introuvable.titre1'), html`<em>${c.t('introuvable.titre2')}</em>`)}</h1>
    <p class="hero-intro hero-anime">${c.t('introuvable.texte')}</p>
    <p class="hero-actions hero-anime">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} <span class="hero-info" data-info-cle><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></span></p>
  </div>
  ${img(c, 'grok/atelier', { classe: 'ouv-404-media', priorite: true, sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>
`;
