/* Page Films (page de catégorie) : ouverture « numéro en très grand » avec une bande d'images qui glisse,
   puis la grille filtrable par univers (filtres dans l'adresse, ?univers=pub), visionneuse (?vue=id). */
import { html } from '../../outils/gabarit.mjs';
import { img, credits, appelFinal } from '../gabarits/blocs.mjs';

export const page = { cle: 'films', fichier: 'films', imagePartage: 'bc-louboutin-2-1010.webp' };

const BANDE = ['bc-louboutin-2', 'p-seloger', 'bc-kenzo', 'w-canal', 'ev-yeye', 'bc-dior'];

export default (c) => {
  const F = c.donnees.films;
  const n = F.liste.length;
  const nomU = Object.fromEntries(F.univers.map((u) => [u.cle, u.nom]));
  const compte = (u) => F.liste.filter((f) => f.u === u).length;
  return html`
<section class="ouv-films" id="debut">
  <div class="ouv-films-texte">
      <p class="surtitre hero-anime">${c.t('films.surtitre')}</p>
      <h1 class="titre-nombre"><span class="l-masque"><span class="l nombre-geant">${n}</span></span><span class="l-masque"><span class="l">${c.t('films.titre')}</span></span></h1>
      <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('films.texte')}</p>
      <div class="hero-actions hero-anime">
        <a class="bouton" href="#grille" data-action-principale data-survol="magnetique">${c.t('films.action')}</a>
      </div>
      <div class="raccourcis hero-anime" data-info-cle role="group" aria-label="${c.s('films.filtres')}">
        ${F.univers.map((u) => html`<button type="button" class="filtre filtre--petit" data-filtre-externe="${u.cle}">${u.nom} <span class="filtre-n">${compte(u.cle)}</span></button>`)}
      </div>
  </div>
  <div class="bande" data-iris-centre>
    ${[0, 1].map((col) => html`<div class="bande-col bande-col--${col}" data-effet="bande">
      ${BANDE.filter((_, i) => i % 2 === col).map((nom, i) => img(c, nom, { ratio: '4 / 5', classe: 'bande-media', priorite: col === 0 && i === 0, sizes: '(max-width: 760px) 40vw, 17vw' }))}
    </div>`)}
  </div>
</section>

<section class="grille-films conteneur" id="grille" data-filtrable data-param="univers" data-flip>
  <div class="filtres" role="group" aria-label="${c.s('films.filtres')}">
    <button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${c.t('films.tout')} <span class="filtre-n">${n}</span></button>
    ${F.univers.map((u) => html`<button type="button" class="filtre" data-filtre="${u.cle}" aria-pressed="false">${u.nom} <span class="filtre-n">${compte(u.cle)}</span></button>`)}
  </div>
  <p class="filtres-compte" aria-live="polite"><b data-compte>${n}</b> ${c.t('films.compte')}</p>
  <ul class="films-grille" data-anime="cascade" data-liste>
    ${F.liste.map((f) => html`<li class="carte-film" data-u="${f.u}" data-item>
      <a class="vignette" href="${c.url('films', '', `vue=${f.id}`)}" data-sans-transition data-vue="${f.id}" data-groupe="films" data-titre="${f.nom}${f.detail ? ' · ' + f.detail : ''}" data-credits="${[f.production && 'Prod. ' + f.production, f.real && 'Réal. ' + f.real, f.photo && 'Photo ' + f.photo].filter(Boolean).join(' · ')}" aria-label="${c.s('commun.voir')} : ${f.nom}${f.detail ? ', ' + f.detail : ''}">
        ${img(c, f.image, { ratio: '4 / 3', classe: 'carte-film-media', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 30vw' })}
      </a>
      <p class="carte-film-u">${nomU[f.u]}</p>
      <h2 class="carte-film-nom">${f.nom}</h2>
      ${f.detail ? html`<p class="carte-film-detail">${f.detail}</p>` : ''}
      ${credits(c, f)}
    </li>`)}
  </ul>
  <p class="filtres-vide" data-vide hidden>${c.t('films.aucun')}</p>
</section>

${appelFinal(c, { id: 'projet', sujet: 'pub' })}
`;
};
