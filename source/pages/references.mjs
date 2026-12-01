/* Page Références : ouverture typographique (le nombre de lignes en très grand, la recherche), puis la liste
   complète par univers, filtrable (?cat=films) et cherchable (sans accents ni majuscules, pluriels compris). */
import { html } from '../../outils/gabarit.mjs';
import { img, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'references', fichier: 'references', imagePartage: 'ph-tara-2-1200.webp' };

const BANDE = [['brand-content', 'bc-kenzo-2'], ['pub', 'p-tetes'], ['web', 'w-boite'], ['photo', 'ph-tara-2'], ['events', 'ev-nintendo'], ['textures', 'ph-yr-1']];
const VIGNETTES = { 'brand-content': 'bc-louboutin-2', textures: 'ph-yr-2', pub: 'p-seloger', web: 'w-pachas', photo: 'ph-gemmyo-3', events: 'ev-yeye' };

export default (c) => {
  const R = c.donnees.references;
  return html`
<section class="ouv-refs" id="debut">
  <div class="ouv-refs-tete">
    <div>
      <p class="surtitre hero-anime">${c.t('references.surtitre')}</p>
      <h1 class="titre-hero titre-hero--page">${lignes(c.t('references.titre1'), html`<em>${c.t('references.titre2')}</em>`)}</h1>
    </div>
    <div class="ouv-refs-texte">
      <p class="refs-total hero-anime"><span class="chiffre" data-compteur="${R.total}">${R.total}</span> ${c.t('references.lignes')}</p>
      <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('references.texte')}</p>
      <div class="hero-actions hero-anime">
        <a class="bouton" href="#liste" data-action-principale data-survol="magnetique">${c.t('references.action')}</a>
        <p class="hero-info" data-info-cle>${c.t('references.info', { n: R.categories.length })}</p>
      </div>
    </div>
  </div>
  <ul class="ouv-refs-bande" data-anime="cascade" data-iris-centre>
    ${BANDE.map(([cle, nom]) => { const k = R.categories.find((x) => x.cle === cle); return html`<li class="bande-univers">
      ${img(c, nom, { ratio: '1 / 1', classe: 'bande-univers-media', priorite: cle === 'brand-content', sizes: '(max-width: 760px) 30vw, 15vw' })}
      <a class="lien-carte" href="#cat-${cle}"><b>${k.nom}</b> <span>${k.liste.length}</span></a>
    </li>`; })}
  </ul>
</section>

<section class="liste-refs conteneur" id="liste" data-filtrable data-param="cat" data-recherche>
  <div class="refs-outils">
    <div class="champ champ--recherche">
      <label for="recherche-refs">${c.t('references.rechercheCourt')}</label>
      <input id="recherche-refs" name="q" type="search" autocomplete="off" placeholder="${c.s('references.recherche')}" data-recherche-champ>
    </div>
    <div class="filtres" role="group" aria-label="${c.s('references.filtres')}">
      <button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${c.t('references.tout')} <span class="filtre-n">${R.total}</span></button>
      ${R.categories.map((k) => html`<button type="button" class="filtre" data-filtre="${k.cle}" aria-pressed="false">${k.nom} <span class="filtre-n">${k.liste.length}</span></button>`)}
    </div>
    <p class="filtres-compte" aria-live="polite"><b data-compte>${R.total}</b> ${c.t('references.compte')}</p>
  </div>
  <div class="refs-groupes" data-liste>
    ${R.categories.map((k) => html`<section class="refs-groupe" data-groupe-cat="${k.cle}" aria-labelledby="cat-${k.cle}">
      <div class="refs-tete">
        ${VIGNETTES[k.cle] ? img(c, VIGNETTES[k.cle], { ratio: '1 / 1', classe: 'refs-vignette', sizes: '120px', attrs: 'data-fx="zoom"' }) : ''}
        <h2 id="cat-${k.cle}" class="refs-titre" data-anime><span class="refs-nom">${k.nom}</span><span class="refs-n">${k.liste.length}</span></h2>
      </div>
      <ul class="refs-lignes" data-anime="cascade">
        ${k.liste.map((x) => html`<li data-u="${k.cle}" data-item><b>${x.nom}</b>${x.detail ? html` <span class="refs-detail">${x.detail}</span>` : ''}${x.role ? html` <span class="credit-role">${x.role}</span>` : ''}</li>`)}
      </ul>
    </section>`)}
  </div>
  <p class="filtres-vide" data-vide hidden>${c.t('references.aucun')} <button type="button" class="lien" data-effacer>${c.t('references.effacer')}</button></p>
</section>

${appelFinal(c, { id: 'projet' })}
`;
};
