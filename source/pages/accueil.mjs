/* Accueil d'Erwan Rio, direction « Plateau ». Le disque bleu du logo devient le hublot de l'ouverture
   (intro versObjet, data-iris-centre="disque"), puis le voile en iris entre les pages.
   Une section, au moins un effet visible au défilement ou qui bouge seul. */
import { html, brut } from '../../outils/gabarit.mjs';
import { img, credits, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'h-gemmyo-1280.webp' };

const graduations = (n, r1, r2, r3) => Array.from({ length: n }, (_, i) => `<line x1="100" y1="${r1}" x2="100" y2="${i % 6 ? r2 : r3}" transform="rotate(${(i * 360) / n} 100 100)"/>`).join('');

export default (c) => {
  const A = c.donnees.accueil;
  const refs = Object.fromEntries(c.donnees.references.categories.map((x) => [x.cle, x.liste.length]));
  const series = Object.fromEntries(c.donnees.series.map((s) => [s.id, s]));
  const films = Object.fromEntries(c.donnees.films.liste.map((f) => [f.id, f]));
  const nomU = { photo: 'nomPhoto', pub: 'nomPub', brand: 'nomBrand', web: 'nomWeb', events: 'nomEvents', textures: 'nomTextures' };
  const clips = refs.clips;
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-anime">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="titre-hero">${lignes(c.t('accueil.hero.titre1'), c.t('accueil.hero.titre2'), html`<em>${c.t('accueil.hero.titre3')}</em>`)}</h1>
    <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions hero-anime">
      ${c.lien('photo', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('films', { classe: 'lien-fleche masque-ecran-tres-bas', texte: c.t('accueil.hero.action2') })}
    </div>
    <p class="hero-info hero-anime" data-info-cle>${c.t('accueil.hero.info')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
  <div class="hero-hublot">
    <div class="hublot" data-iris-centre="disque" data-effet="hublot" role="img" aria-label="${c.s('accueil.hero.hublot')}">
      <div class="hublot-cadre" aria-hidden="true"><svg class="hublot-anneau" viewBox="0 0 200 200"><g>${brut(graduations(72, 2, 5, 8))}</g></svg></div>
      <div class="hublot-disque">
        ${A.hublot.map((h, i) => img(c, h.image, { ratio: false, classe: 'hublot-image' + (i === 0 ? ' est-active' : ''), priorite: i === 0, sizes: '(max-width: 760px) 80vw, 42vw', attrs: `data-hublot="${i}"` }))}
      </div>
      <span class="hublot-repere" aria-hidden="true"></span>
    </div>
    <div class="hublot-bas">
      <p class="hublot-legende" aria-hidden="true">${A.hublot.map((h, i) => html`<span class="hublot-texte${i === 0 ? ' est-active' : ''}" data-hublot-texte="${i}"><b>${h.nom}</b> ${h.credit}</span>`)}</p>
      <button type="button" class="pastille-pause" data-hublot-pause aria-pressed="false" data-libelle-pause="${c.s('accueil.hero.pause')}" data-libelle-lecture="${c.s('accueil.hero.lecture')}" aria-label="${c.s('accueil.hero.pause')}"><span class="icone-pause" aria-hidden="true"></span></button>
    </div>
  </div>
</section>

<section class="univers conteneur" id="univers">
  <header class="tete-section">
    <p class="surtitre" data-anime>${c.t('accueil.univers.surtitre')}</p>
    <h2 class="titre-xl" data-anime="lignes">${c.t('accueil.univers.titre1')} <em>${c.t('accueil.univers.titre2')}</em></h2>
  </header>
  <ul class="univers-grille" data-anime="cascade">
    ${A.univers.map((u) => html`<li class="carte-univers">
      ${img(c, u.image, { classe: 'carte-univers-media', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 31vw' })}
      <div class="carte-univers-corps">
        <p class="carte-univers-nombre"><span class="chiffre">${refs[u.ref]}</span> ${c.t('accueil.univers.projets')}</p>
        <h3>${c.lien(u.page, { ancre: u.ancre || '', params: u.params || '', classe: 'lien-carte', texte: c.t('accueil.univers.' + nomU[u.cle]) })}</h3>
        <p>${c.t('accueil.univers.' + u.cle)}</p>
      </div>
    </li>`)}
  </ul>
  <p class="univers-aussi" data-anime>${c.t('accueil.univers.aussi')} ${c.lien('references', { classe: 'lien-fleche', texte: c.t('accueil.univers.aussiLien') })}</p>
</section>

<section class="rangee" id="series">
  <div class="conteneur rangee-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.series.surtitre')}</p>
      <h2 class="titre-xl" data-anime="lignes">${c.t('accueil.series.titre1')} <em>${c.t('accueil.series.titre2')}</em></h2>
    </div>
    <div>
      <p data-anime>${c.t('accueil.series.texte')}</p>
      <p data-anime>${c.lien('photo', { classe: 'bouton bouton--contour', texte: c.t('accueil.series.action') })}</p>
    </div>
  </div>
  <div class="rangee-fenetre" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.series.region')}">
    <ol class="rangee-piste" data-effet="rangee">
      ${A.series.map((s, i) => { const x = series[s.id]; return html`<li class="carte-serie" data-fx="vitesse" data-fx-force="2">
        ${img(c, s.image, { classe: 'carte-serie-media', sizes: '(max-width: 760px) 72vw, 30vw' })}
        <p class="carte-serie-num">${String(i + 1).padStart(2, '0')}</p>
        <h3>${c.lien('photo', { ancre: x.id, classe: 'lien-carte', texte: html`${x.nom}` })}</h3>
        ${credits(c, x)}
      </li>`; })}
    </ol>
  </div>
</section>

<section class="plateau" id="plateau" data-fx="plein-ecran" data-fx-depart="inset(18% 30% 18% 30% round 999px)">
  <h2 class="visuellement-cache">${c.t('accueil.plateau.titre')}</h2>
  <div data-collant>
    ${img(c, 'pe-tara', { ratio: false, classe: 'plateau-media', sizes: '100vw' })}
    <p class="plateau-mots" aria-hidden="true" data-superpose data-ruban><span data-fx-ecarte="g">${c.t('accueil.plateau.mot1')}</span><span data-fx-ecarte="d">${c.t('accueil.plateau.mot2')}</span></p>
    <div class="plateau-legende" data-fx-apres>
      <p>${c.t('accueil.plateau.texte')}</p>
      <p class="credits">${c.t('accueil.plateau.legende')}</p>
    </div>
  </div>
</section>

<section class="maisons" id="maisons">
  <div class="conteneur maisons-tete">
    <h2 class="titre-l" data-anime="lignes">${c.t('accueil.maisons.titre')}</h2>
    <p data-anime>${c.t('accueil.maisons.texte')} ${c.lien('references', { classe: 'lien-fleche', texte: c.t('accueil.univers.aussiLien') })}</p>
  </div>
  <div class="mots" data-fx="mots-geants" data-fx-force="22" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee>${c.t('accueil.maisons.rangee1')}</p>
    <p data-fx-rangee data-sens="-1" class="mots-contour">${c.t('accueil.maisons.rangee2')}</p>
  </div>
</section>

<section class="brand conteneur" id="brand-content">
  <header class="tete-section tete-section--deux">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.brand.surtitre')}</p>
      <h2 class="titre-xl" data-anime="lignes">${c.t('accueil.brand.titre1')} <em>${c.t('accueil.brand.titre2')}</em></h2>
    </div>
    <div>
      <p data-anime>${c.t('accueil.brand.texte')}</p>
      <p data-anime>${c.lien('films', { params: 'univers=brand-content', classe: 'bouton bouton--contour', texte: c.t('accueil.brand.action') })}</p>
    </div>
  </header>
  <ul class="brand-grille" data-anime="cascade">
    ${A.brand.map((id) => { const f = films[id]; return html`<li class="carte-film">
      ${img(c, f.image, { classe: 'carte-film-media', sizes: '(max-width: 760px) 46vw, 23vw' })}
      <h3>${c.lien('films', { params: `vue=${f.id}`, classe: 'lien-carte', texte: html`${f.nom}` })}</h3>
      ${credits(c, f)}
    </li>`; })}
  </ul>
</section>

<section class="productions" id="productions">
  <div class="conteneur productions-grille">
    <div class="productions-texte">
      <p class="surtitre" data-anime>${c.t('accueil.productions.surtitre')}</p>
      <h2 class="titre-xl" data-anime="lignes">${c.t('accueil.productions.titre1')} <em>${c.t('accueil.productions.titre2')}</em></h2>
      <p data-anime>${c.t('accueil.productions.texte')}</p>
      <ul class="pastilles" data-anime="cascade">${A.productions.map((p) => html`<li>${p}</li>`)}</ul>
    </div>
    ${img(c, 'pr-visuel', { classe: 'productions-media', sizes: '(max-width: 760px) 92vw, 34vw', attrs: 'data-anime="rideau"' })}
    <dl class="compteurs">
      <div><dt><span class="chiffre" data-compteur="${c.donnees.references.total}">${c.donnees.references.total}</span></dt><dd>${c.t('accueil.productions.c1')}</dd></div>
      <div><dt><span class="chiffre" data-compteur="${refs['brand-content']}">${refs['brand-content']}</span></dt><dd>${c.t('accueil.productions.c2')}</dd></div>
      <div><dt><span class="chiffre" data-compteur="${refs.pub}">${refs.pub}</span></dt><dd>${c.t('accueil.productions.c3')}</dd></div>
      <div><dt><span class="chiffre" data-compteur="${clips}">${clips}</span></dt><dd>${c.t('accueil.productions.c4')}</dd></div>
    </dl>
  </div>
</section>

${appelFinal(c)}
`;
};
