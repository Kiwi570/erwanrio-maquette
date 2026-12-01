/* Page « Pub et contenus » (fichier films, adresse /films) : ouverture « numéro en très grand » avec une bande d'images
   qui glisse, puis « À la une » sur fond d'encre (les grandes maisons, en grand), puis une section par univers :
   publicité, brand content, vidéos web (miniatures en petit), événements. Les images d'un même projet sont réunies ;
   chacune s'ouvre dans la visionneuse et a son propre lien (?vue=id). */
import { html } from '../../outils/gabarit.mjs';
import { img, credits, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'films', fichier: 'films', imagePartage: 'bc-louboutin-2-1010.webp' };

const BANDE = ['bc-louboutin-2', 'p-seloger', 'bc-kenzo', 'w-canal', 'ev-yeye', 'bc-dior'];

/* Projets : les images qui portent le même nom, le même détail et les mêmes crédits sont réunies. */
function projets(liste) {
  const parCle = new Map();
  liste.forEach((f) => {
    const cle = [f.u, f.nom, f.detail || '', f.production || '', f.real || '', f.photo || ''].join('|');
    if (!parCle.has(cle)) parCle.set(cle, { ...f, images: [] });
    parCle.get(cle).images.push(f);
  });
  return [...parCle.values()];
}

export default (c) => {
  const F = c.donnees.films;
  const tous = projets(F.liste);
  const parId = Object.fromEntries(tous.map((p) => [p.id, p]));
  const une = F.une.map((id) => parId[id]);
  const nImages = F.liste.length;
  const titreVue = (p) => p.nom + (p.detail ? ' · ' + p.detail : '');
  const creditsVue = (p) => [p.production && 'Prod. ' + p.production, p.real && 'Réal. ' + p.real, p.photo && 'Photo ' + p.photo].filter(Boolean).join(' · ');
  const compte = (p) => (p.images.length > 1 ? html`<p class="projet-compte generique">${p.images.length} ${c.t('films.images')}</p>` : '');
  /* Lien de visionneuse autour d'une image du projet. */
  const vue = (p, f, o) => html`<a class="vignette ${o.classe || ''}" href="${c.url('films', '', `vue=${f.id}`)}" data-sans-transition data-vue="${f.id}" data-groupe="films" data-titre="${titreVue(p)}" data-credits="${creditsVue(p)}" aria-label="${c.s('commun.voir')} : ${(c.donnees.images[f.image] || {}).alt || titreVue(p)}">
    ${img(c, f.image, { ratio: o.ratio, classe: 'projet-media', priorite: !!o.priorite, sizes: o.sizes })}
  </a>`;
  const autres = (p, sizes) => (p.images.length > 1 ? html`<ul class="projet-autres">${p.images.slice(1).map((f) => html`<li>${vue(p, f, { ratio: '1 / 1', sizes })}</li>`)}</ul>` : '');
  const texte = (p, titre = 'h3') => html`<div class="projet-texte">
    ${titre === 'h3' ? html`<h3 class="projet-nom">${p.nom}</h3>` : html`<h2 class="projet-nom">${p.nom}</h2>`}
    ${p.detail ? html`<p class="projet-detail">${p.detail}</p>` : ''}
    ${credits(c, p)}
    ${compte(p)}
  </div>`;
  const RATIOS = { pub: '16 / 9', 'brand-content': '4 / 3', web: '16 / 9', events: '4 / 3' };
  const TAILLES = {
    pub: '(max-width: 560px) 92vw, (max-width: 1099px) 46vw, 23vw',
    'brand-content': '(max-width: 560px) 92vw, (max-width: 1099px) 46vw, 31vw',
    web: '(max-width: 560px) 46vw, (max-width: 1099px) 31vw, 23vw',
    events: '(max-width: 560px) 92vw, 46vw',
  };
  return html`
<section class="ouv-films" id="debut">
  <div class="ouv-films-texte">
      <p class="surtitre hero-anime">${c.t('films.surtitre')}</p>
      <h1 class="titre-nombre"><span class="l-masque"><span class="l nombre-geant">${tous.length}</span></span><span class="l-masque"><span class="l">${c.t('films.titre')}</span></span></h1>
      <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('films.texte')}</p>
      <div class="hero-actions hero-anime">
        <a class="bouton" href="#une" data-action-principale data-survol="magnetique">${c.t('films.action')}</a>
        <p class="hero-info" data-info-cle>${c.t('films.info', { m: nImages })}</p>
      </div>
      <nav class="raccourcis hero-anime" aria-label="${c.s('films.raccourcis')}">
        <a class="filtre filtre--petit" href="#une">${c.t('films.une')} <span class="filtre-n">${une.length}</span></a>
        ${F.univers.map((u) => html`<a class="filtre filtre--petit" href="#${F.ancres[u.cle]}">${u.nom} <span class="filtre-n">${tous.filter((p) => p.u === u.cle).length}</span></a>`)}
      </nav>
  </div>
  <div class="bande" data-iris-centre>
    ${[0, 1].map((col) => html`<div class="bande-col bande-col--${col}" data-effet="bande">
      ${BANDE.filter((_, i) => i % 2 === col).map((nom, i) => img(c, nom, { ratio: '4 / 5', classe: 'bande-media', priorite: col === 0 && i === 0, sizes: '(max-width: 760px) 40vw, 17vw' }))}
    </div>`)}
  </div>
</section>

<section class="une" id="une">
  <div class="conteneur">
    <header class="tete-section tete-section--deux">
      <div>
        <p class="surtitre surtitre--clair" data-anime>${c.t('films.une')}</p>
        <h2 class="titre-xl" data-anime="lignes">${c.t('films.uneTitre1')} <em>${c.t('films.uneTitre2')}</em></h2>
      </div>
      <p data-anime>${c.t('films.uneTexte')}</p>
    </header>
    <ul class="une-grille" data-anime="cascade">
      ${une.map((p, k) => html`<li class="projet une-carte ${k === 0 ? 'une-carte--grand' : 'une-carte--petit'}">
        ${vue(p, p.images[0], { ratio: '4 / 5', priorite: false, sizes: k === 0 ? '(max-width: 760px) 92vw, (max-width: 1099px) 46vw, 31vw' : '(max-width: 760px) 92vw, 31vw', classe: 'projet-principal' })}
        ${autres(p, k === 0 ? '(max-width: 760px) 22vw, (max-width: 1099px) 22vw, 15vw' : '84px')}
        ${texte(p)}
      </li>`)}
    </ul>
  </div>
</section>

${F.univers.map((u) => {
  const liste = (F.ordre[u.cle] || []).map((id) => parId[id]).filter(Boolean);
  const reste = tous.filter((p) => p.u === u.cle && !F.une.includes(p.id) && !liste.includes(p));
  const projetsU = [...liste, ...reste];
  const totalU = tous.filter((p) => p.u === u.cle);
  return html`<section class="univers-films univers-films--${u.cle}" id="${F.ancres[u.cle]}">
  <div class="conteneur">
    <header class="univers-films-tete">
      <h2 class="titre-xl" data-anime="lignes">${u.nom}</h2>
      <p class="univers-films-compte generique" data-anime>${totalU.length} ${c.t(totalU.length > 1 ? 'films.projets' : 'films.projet')} · ${totalU.reduce((n, p) => n + p.images.length, 0)} ${c.t('films.images')}</p>
      <p class="univers-films-texte" data-anime>${c.t('films.textes.' + u.cle)}${u.cle === 'brand-content' ? html` <a href="#une" class="lien-fleche">${c.t('films.uneRappel')}</a>` : ''}</p>
    </header>
    <ul class="projets projets--${u.cle}" data-anime="cascade">
      ${projetsU.map((p, k) => html`<li class="projet${u.cle === 'pub' && k === 0 ? ' projet--grand' : ''}" data-u="${p.u}">
        ${vue(p, p.images[0], { ratio: RATIOS[u.cle], sizes: u.cle === 'pub' && k === 0 ? '(max-width: 560px) 92vw, (max-width: 1099px) 92vw, 46vw' : TAILLES[u.cle], classe: 'projet-principal' })}
        ${autres(p, '72px')}
        ${texte(p)}
      </li>`)}
    </ul>
  </div>
</section>`;
})}

${appelFinal(c, { id: 'projet', sujet: 'pub' })}
`;
};
