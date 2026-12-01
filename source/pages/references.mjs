/* Page Références : ouverture typographique (le nombre de projets en très grand), puis la liste complète par univers,
   filtrable (?cat=films) et cherchable (?q=sixtine ; sans accents ni majuscules, pluriels compris). La recherche est
   commune au site : elle trouve aussi les crédits des films et des séries photo (production, réalisation, photo),
   montrés seulement pendant une recherche. Chaque univers montre d'abord quelques noms marquants. */
import { html } from '../../outils/gabarit.mjs';
import { img, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'references', fichier: 'references', imagePartage: 'ph-tara-2-1200.webp' };

const BANDE = [['brand-content', 'bc-kenzo-2'], ['pub', 'p-tetes'], ['web', 'w-boite'], ['photo', 'ph-tara-2'], ['events', 'ev-nintendo'], ['textures', 'ph-yr-1']];
const MARQUANTS = {
  'brand-content': ['Dior', 'Chanel', 'Louboutin', 'Kenzo', 'YSL', 'Lancôme'],
  pub: ['Hermès', 'SeLoger.com', 'Danone', 'Darty Cuisine', 'Maurice Lacroix', 'Pièces Jaunes'],
  web: ['Prime Video', 'Canal+', 'Léna Situations', 'Les Pachas', 'TikTok France', 'Glucose Goddess'],
  photo: ['Gemmyo', 'Hermès', 'Tara Jarmon', 'Monoprix', 'Bonne Maman', 'Nora Hamzawi'],
  clips: ['VITAA', 'Emy LTR', 'Arslane', 'Andy Raconte'],
};

/* Crédits des films (images d'un même projet réunies) et des séries photo, pour la recherche commune. */
function creditsSite(c) {
  const vus = new Set(), out = [];
  c.donnees.films.liste.forEach((f) => {
    const cle = [f.u, f.nom, f.detail || '', f.production || '', f.real || '', f.photo || ''].join('|');
    if (vus.has(cle)) return; vus.add(cle);
    out.push({ u: f.u, nom: f.nom, detail: f.detail, production: f.production, real: f.real, photo: f.photo, url: c.url('films', '', `vue=${f.id}`), externe: true });
  });
  c.donnees.series.forEach((x) => out.push({ u: 'photo', nom: x.nom, detail: x.detail, production: x.production, photo: x.photo, role: x.role, url: c.url('photo', x.id) }));
  return out;
}

const VIGNETTES = { 'brand-content': 'bc-louboutin-2', textures: 'ph-yr-2', pub: 'p-seloger', web: 'w-pachas', photo: 'ph-gemmyo-3', events: 'ev-yeye' };

export default (c) => {
  const R = c.donnees.references;
  const C = creditsSite(c);
  const nomCat = Object.fromEntries(R.categories.map((k) => [k.cle, k.nom]));
  const ligneCredits = (x) => [x.production && `Prod. ${x.production}`, x.real && `Réal. ${x.real}`, x.photo && `Photo ${x.photo}`].filter(Boolean).join(' · ');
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
      <input id="recherche-refs" name="q" type="search" autocomplete="off" enterkeyhint="search" placeholder="${c.s('references.recherche')}" data-recherche-champ>
    </div>
    <div class="filtres" role="group" aria-label="${c.s('references.filtres')}">
      <button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${c.t('references.tout')} <span class="filtre-n">${R.total}</span></button>
      ${R.categories.map((k) => html`<button type="button" class="filtre" data-filtre="${k.cle}" aria-pressed="false">${k.nom} <span class="filtre-n">${k.liste.length}</span></button>`)}
    </div>
    <p class="filtres-compte" aria-live="polite"><b data-compte>${R.total}</b> ${c.t('references.compte')}</p>
  </div>
  <div class="refs-groupes" data-liste>
    <section class="refs-groupe refs-groupe--credits" data-groupe-cat="credits" aria-labelledby="cat-credits" hidden>
      <div class="refs-tete">
        <h2 id="cat-credits" class="refs-titre"><span class="refs-nom">${c.t('references.credits')}</span></h2>
      </div>
      <ul class="refs-lignes">
        ${C.map((x) => html`<li data-u="${x.u}" data-item data-recherche-seule><a class="refs-lien" href="${x.url}"><b>${x.nom}</b>${x.detail ? html` <span class="refs-detail">${x.detail}</span>` : ''} <span class="refs-credits generique">${nomCat[x.u] || ''}${ligneCredits(x) ? ' · ' + ligneCredits(x) : ''}</span>${x.role ? html` <span class="credit-role">${x.role}</span>` : ''}</a></li>`)}
      </ul>
    </section>
    ${R.categories.map((k) => html`<section class="refs-groupe" data-groupe-cat="${k.cle}" aria-labelledby="cat-${k.cle}">
      <div class="refs-tete">
        ${VIGNETTES[k.cle] ? img(c, VIGNETTES[k.cle], { ratio: '1 / 1', classe: 'refs-vignette', sizes: '120px', attrs: 'data-fx="zoom"' }) : ''}
        <h2 id="cat-${k.cle}" class="refs-titre" data-anime><span class="refs-nom">${k.nom}</span><span class="refs-n">${k.liste.length}</span></h2>
        ${MARQUANTS[k.cle] ? html`<p class="refs-marquants"><span class="generique">${c.t('references.parmi')}</span> ${MARQUANTS[k.cle].map((m) => html`<button type="button" data-chercher="${m}" aria-label="${c.s('references.chercherNom', { nom: m })}">${m}</button>`)}</p>` : ''}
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
