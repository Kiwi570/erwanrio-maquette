/* Accueil d'Erwan Rio, direction « Plateau » (v2). Le disque bleu du logo devient le hublot de l'ouverture
   (intro versObjet, data-iris-centre="disque"), un plateau tournant qu'on fait tourner à la main ; puis les séries,
   le plateau Tara Jarmon en plein écran et son cadre de caméra, les six univers et leurs projets phares, les marques
   et les productions (noms cliquables), l'appel final. Une section, au moins un effet visible. */
import { html, brut } from '../../outils/gabarit.mjs';
import { img, credits, appelFinal, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'h-gemmyo-1280.webp' };

const graduations = (n, r1, r2, r3) => Array.from({ length: n }, (_, i) => `<line x1="100" y1="${r1}" x2="100" y2="${i % 6 ? r2 : r3}" transform="rotate(${(i * 360) / n} 100 100)"/>`).join('');

/* Petite image d'aperçu d'une marque (survol des mots géants) : la plus petite largeur produite. */
const apercu = (c, nom) => { const i = c.donnees.images[nom]; return i ? `/assets/images/${nom}-${i.largeurs[0]}.webp` : ''; };

export default (c) => {
  const A = c.donnees.accueil;
  const R = c.donnees.references;
  const refs = Object.fromEntries(R.categories.map((x) => [x.cle, x.liste.length]));
  const series = Object.fromEntries(c.donnees.series.map((s) => [s.id, s]));
  const nomU = { photo: 'nomPhoto', pub: 'nomPub', brand: 'nomBrand', web: 'nomWeb', events: 'nomEvents', textures: 'nomTextures' };
  const chercher = (q) => c.url('references', 'liste', `q=${encodeURIComponent(q)}`);
  const motsRangee = (liste) => liste.map((m) => html`<a href="${chercher(m.nom)}" tabindex="-1"${m.image ? brut(` data-apercu="${apercu(c, m.image)}"`) : ''}>${m.nom}</a><span class="mots-point"> · </span>`);
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-anime">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="titre-hero">${lignes(c.t('accueil.hero.titre1'), c.t('accueil.hero.titre2'), html`<em>${c.t('accueil.hero.titre3')}</em>`)}</h1>
    <p class="hero-preuve generique hero-anime"><b>${c.t('accueil.hero.preuve')}</b> <span>${c.t('accueil.hero.preuveNoms')}</span></p>
    <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('accueil.hero.texte')}</p>
    <div class="hero-actions hero-anime">
      ${c.lien('photo', { classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('contact', { ancre: 'demande', classe: 'bouton bouton--contour', texte: c.t('accueil.hero.action2') })}
    </div>
    <p class="hero-info hero-anime" data-info-cle>${c.t('accueil.hero.info')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
  </div>
  <div class="hero-hublot">
    <div class="hublot" data-iris-centre="disque" data-effet="hublot" data-grille="manipuler" role="group" aria-roledescription="plateau tournant" aria-label="${c.s('accueil.hero.hublot')}" tabindex="0">
      <div class="hublot-cadre" aria-hidden="true"><svg class="hublot-anneau" viewBox="0 0 200 200"><g>${brut(graduations(72, 2, 5, 8))}</g></svg></div>
      <div class="hublot-disque" aria-hidden="true">
        ${A.hublot.map((h, i) => img(c, h.image, { ratio: false, classe: 'hublot-image' + (i === 0 ? ' est-active' : ''), priorite: i === 0, sizes: '(max-width: 760px) 80vw, 42vw', attrs: `data-hublot="${i}"` }))}
      </div>
      <span class="hublot-repere" aria-hidden="true"></span>
      <button type="button" class="hublot-fleche hublot-fleche--prec" data-hublot-aller="-1" aria-label="${c.s('accueil.hero.precedent')}"><span aria-hidden="true">←</span></button>
      <button type="button" class="hublot-fleche hublot-fleche--suiv" data-hublot-aller="1" aria-label="${c.s('accueil.hero.suivant')}"><span aria-hidden="true">→</span></button>
    </div>
    <div class="hublot-bas">
      <p class="hublot-legende">${A.hublot.map((h, i) => html`<a class="hublot-texte${i === 0 ? ' est-active' : ''}" href="${c.url('photo', h.serie)}" data-hublot-texte="${i}"><b>${h.nom}</b> <span>${h.credit}</span> <span class="hublot-voir">${c.t('accueil.hero.voirSerie')}</span></a>`)}</p>
      <button type="button" class="pastille-pause" data-hublot-pause aria-pressed="false" data-libelle-pause="${c.s('accueil.hero.pause')}" data-libelle-lecture="${c.s('accueil.hero.lecture')}" aria-label="${c.s('accueil.hero.pause')}"><span class="icone-pause" aria-hidden="true"></span></button>
    </div>
    <p class="hublot-indice generique" aria-hidden="true">${c.t('accueil.hero.indice')}</p>
  </div>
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
    <div class="viseur" data-fx-apres aria-hidden="true" data-superpose>
      <div class="viseur-cadre" data-souris>
        <span class="viseur-coin viseur-coin--1"></span><span class="viseur-coin viseur-coin--2"></span><span class="viseur-coin viseur-coin--3"></span><span class="viseur-coin viseur-coin--4"></span>
        <span class="viseur-libelle generique"><span class="viseur-rec"></span>${c.t('accueil.plateau.viseur')} · <span class="viseur-souris">${c.t('accueil.plateau.viseurSouris')}</span><span class="viseur-doigt">${c.t('accueil.plateau.viseurDoigt')}</span></span>
      </div>
    </div>
    <div class="plateau-legende" data-fx-apres>
      <p>${c.t('accueil.plateau.texte')}</p>
      <p class="credits">${c.t('accueil.plateau.legende')}</p>
    </div>
  </div>
</section>

<section class="univers conteneur" id="univers">
  <header class="tete-section tete-section--deux">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.univers.surtitre')}</p>
      <h2 class="titre-xl" data-anime="lignes">${c.t('accueil.univers.titre1')} <em>${c.t('accueil.univers.titre2')}</em></h2>
    </div>
    <p data-anime>${c.t('accueil.univers.aussi')} ${c.lien('references', { classe: 'lien-fleche', texte: c.t('accueil.univers.aussiLien') })}</p>
  </header>
  <ul class="univers-grille" data-anime="cascade">
    ${A.univers.map((u) => html`<li class="carte-univers">
      ${img(c, u.image, { classe: 'carte-univers-media', sizes: '(max-width: 760px) 92vw, (max-width: 1100px) 46vw, 31vw' })}
      <div class="carte-univers-corps">
        <p class="carte-univers-nombre"><span class="chiffre">${refs[u.ref]}</span> <span class="generique">${c.t('accueil.univers.projets')}</span></p>
        <h3>${c.lien(u.page, { ancre: u.ancre || '', classe: 'lien-carte', texte: c.t('accueil.univers.' + nomU[u.cle]) })}</h3>
        <p>${c.t('accueil.univers.' + u.cle)}</p>
        <ul class="phares" aria-label="${c.s('accueil.univers.phares')}">${u.phares.map((x) => html`<li>${c.lien(x.page, { ancre: x.ancre || '', params: x.params || '', texte: html`${x.nom}` })}</li>`)}</ul>
      </div>
    </li>`)}
  </ul>
</section>

<section class="maisons" id="marques">
  <div class="conteneur maisons-tete">
    <div>
      <p class="surtitre" data-anime>${c.t('accueil.maisons.surtitre')}</p>
      <h2 class="titre-xl" data-anime="lignes">${c.t('accueil.maisons.titre1')} <em>${c.t('accueil.maisons.titre2')}</em></h2>
    </div>
    <p data-anime>${c.t('accueil.maisons.texte')} ${c.lien('references', { classe: 'lien-fleche', texte: c.t('accueil.univers.aussiLien') })}</p>
  </div>
  <div class="mots" data-fx="mots-geants" data-fx-force="22" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee>${motsRangee(A.marques.rangee1)}</p>
    <p data-fx-rangee data-sens="-1" class="mots-contour">${motsRangee(A.marques.rangee2)}</p>
  </div>
  <div class="conteneur maisons-bas">
    <div class="maisons-productions">
      <h3>${c.t('accueil.maisons.productions')}</h3>
      <p data-anime>${c.t('accueil.maisons.productionsTexte')}</p>
      <ul class="pastilles" data-anime="cascade">${A.productions.map((p) => html`<li><a href="${chercher(p)}">${p}</a></li>`)}</ul>
    </div>
    <dl class="compteurs">
      <div><dt><span class="chiffre" data-compteur="${R.total}">${R.total}</span></dt><dd>${c.t('accueil.maisons.c1')}</dd></div>
      <div><dt><span class="chiffre" data-compteur="${refs['brand-content']}">${refs['brand-content']}</span></dt><dd>${c.t('accueil.maisons.c2')}</dd></div>
      <div><dt><span class="chiffre" data-compteur="${refs.pub}">${refs.pub}</span></dt><dd>${c.t('accueil.maisons.c3')}</dd></div>
      <div><dt><span class="chiffre" data-compteur="${refs.clips}">${refs.clips}</span></dt><dd>${c.t('accueil.maisons.c4')}</dd></div>
    </dl>
  </div>
</section>

${appelFinal(c)}
`;
};
