/* Page Photo : ouverture scindée (titre, sommaire des séries, la neige d'Hermès), puis une « salle » par série,
   mises en page alternées, sous une barre collée qui dit la série en cours (01 à 10, data-sommaire du socle). Chaque photo s'ouvre dans la visionneuse et a son propre lien (?vue=serie-n). */
import { html } from '../../outils/gabarit.mjs';
import { img, credits, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'photo', fichier: 'photo', imagePartage: 'ph-gemmyo-2-1200.webp' };

const SIZES = {
  a: ['(max-width: 760px) 92vw, 36vw', '(max-width: 760px) 46vw, 18vw'],
  b: ['(max-width: 760px) 92vw, 62vw', '(max-width: 760px) 46vw, 30vw'],
  c: ['(max-width: 760px) 46vw, 23vw', '(max-width: 760px) 46vw, 23vw'],
  d: ['(max-width: 760px) 92vw, 46vw', '(max-width: 760px) 46vw, 23vw'],
  e: ['(max-width: 760px) 46vw, 19vw', '(max-width: 760px) 46vw, 19vw'],
  f: ['(max-width: 760px) 46vw, 24vw', '(max-width: 760px) 46vw, 24vw'],
};

export default (c) => {
  const S = c.donnees.series;
  const total = S.reduce((n, s) => n + s.images.length, 0);
  return html`
<section class="ouv-photo" id="debut">
  <div class="ouv-photo-texte">
    <p class="surtitre hero-anime">${c.t('photo.surtitre', { n: S.length })}</p>
    <h1 class="titre-hero titre-hero--page">${lignes(c.t('photo.titre1'), html`<em>${c.t('photo.titre2')}</em>`)}</h1>
    <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('photo.texte')}</p>
    <div class="hero-actions hero-anime">
      <a class="bouton" href="#gemmyo" data-action-principale data-survol="magnetique">${c.t('photo.action')}</a>
      <p class="hero-info" data-info-cle>${c.t('photo.info', { n: S.length, m: total })}</p>
    </div>
    <nav class="sommaire-series hero-anime masque-ecran-bas" aria-label="${c.s('photo.sommaire')}">
      <ol>${S.map((s, i) => html`<li><a href="#${s.id}"><span>${String(i + 1).padStart(2, '0')}</span> ${s.nom}</a></li>`)}</ol>
    </nav>
  </div>
  ${img(c, 'ph-ouverture', { classe: 'ouv-photo-media', priorite: true, sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<div class="salles">
<nav class="barre-series" data-sommaire aria-label="${c.s('photo.barre')}">
  <div class="barre-series-dedans">
    <p class="barre-titre generique" aria-hidden="true">${c.t('photo.barre')}</p>
    <ol>${S.map((s, i) => html`<li><a href="#${s.id}"><span class="barre-num">${String(i + 1).padStart(2, '0')}</span><span class="barre-nom">${s.nom}</span></a></li>`)}</ol>
    <p class="barre-courante" aria-hidden="true"><span class="barre-courante-num generique" data-barre-num>01 / ${String(S.length).padStart(2, '0')}</span> <b data-barre-nom>${S[0].nom}</b></p>
    <a class="barre-fleche" href="#debut" data-barre-prec aria-label="${c.s('photo.precedente')}"><span aria-hidden="true">←</span></a>
    <a class="barre-fleche" href="#${S[1].id}" data-barre-suiv aria-label="${c.s('photo.suivante')}"><span aria-hidden="true">→</span></a>
  </div>
</nav>
${S.map((s, i) => {
  const [grand, petit] = SIZES[s.mise] || SIZES.d;
  const role = s.role ? { ...s, role: c.s('photo.accessoiriste') } : s;
  return html`<section class="salle salle--${s.mise}" id="${s.id}">
  <header class="salle-tete">
    <p class="salle-num" data-anime>${String(i + 1).padStart(2, '0')}</p>
    <h2 class="titre-l" data-anime="lignes">${s.nom}</h2>
    ${s.detail ? html`<p class="salle-detail" data-anime>${s.detail}</p>` : ''}
    <div data-anime>${credits(c, role)}</div>
    <p class="salle-texte" data-anime>${s.texte}</p>
  </header>
  <div class="salle-images">
    ${s.images.map((nom, k) => html`<a class="vignette vignette--${k}" href="${c.url('photo', '', `vue=${s.id}-${k + 1}`)}" data-sans-transition data-vue="${s.id}-${k + 1}" data-groupe="photo" data-titre="${s.nom}" data-credits="${[s.production && 'Prod. ' + s.production, s.photo && 'Photo ' + s.photo, s.role && c.s('photo.accessoiriste')].filter(Boolean).join(' · ')}" aria-label="${c.s('commun.voir')} : ${(c.donnees.images[nom] || {}).alt || s.nom}">
      ${img(c, nom, { classe: 'vignette-media', sizes: k === 0 ? grand : petit, attrs: k === 0 ? 'data-anime="rideau"' : 'data-fx="parallaxe" data-fx-force="5"' })}
    </a>`)}
  </div>
</section>`;
})}
</div>

${appelFinal(c, { id: 'projet', sujet: 'photo' })}
`;
};
