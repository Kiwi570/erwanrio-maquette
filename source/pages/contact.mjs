/* Page Contact : ouverture plein cadre (studio vide, illustration générée), coordonnées dans le premier écran,
   demande de tournage simulée en trois étapes (préremplie par ?type=photo) ; à côté, la feuille de service se remplit
   pendant qu'on écrit, et un tampon « bien reçu » s'y pose à l'envoi. Puis les conseils pour un premier échange.
   Sans JavaScript : les trois étapes l'une sous l'autre, le formulaire reste complet. */
import { html, brut } from '../../outils/gabarit.mjs';
import { img, lignes } from '../gabarits/blocs.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/studio-1440.webp' };

const TYPES = ['photo', 'pub', 'brand', 'web', 'events', 'fiction'];

export default (c) => html`
<section class="ouv-contact ecran" id="debut">
  ${img(c, 'grok/studio', { ratio: false, classe: 'ouv-contact-media', priorite: true, sizes: '100vw', alt: c.s('contact.alt'), attrs: 'data-iris-centre data-fx="zoom" data-fx-force="8"' })}
  <div class="conteneur ouv-contact-texte">
    <p class="surtitre hero-anime">${c.t('contact.surtitre')}</p>
    <h1 class="titre-hero titre-hero--page">${lignes(c.t('contact.titre1'), c.t('contact.titre2'), html`<em>${c.t('contact.titre3')}</em>`)}</h1>
    <p class="hero-intro hero-anime masque-ecran-tres-bas">${c.t('contact.texte')}</p>
    <dl class="coord hero-anime" data-info-cle>
      <div><dt>${c.t('contact.tel')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
      <div><dt>${c.t('contact.email')}</dt><dd><span class="email-texte">${c.site.contact.email}</span> <button type="button" class="copier" data-copier="${c.site.contact.email}" data-libelle-copie="${c.s('commun.copie')}">${c.t('commun.copier')}</button></dd></div>
    </dl>
    <p class="hero-actions hero-anime"><a class="bouton" href="#demande" data-action-principale data-survol="magnetique">${c.t('contact.action')}</a></p>
  </div>
</section>

<section class="demande conteneur" id="demande">
  <header class="demande-tete">
    <h2 class="titre-xl" data-anime="lignes">${c.t('contact.demande.titre')}</h2>
    <p data-anime>${c.t('contact.demande.texte')}</p>
    <ol class="demande-etapes" data-anime="cascade" aria-hidden="true">
      <li data-etape-repere="0"><span>1</span> ${c.t('contact.demande.etape1')}</li><li data-etape-repere="1"><span>2</span> ${c.t('contact.demande.etape2')}</li><li data-etape-repere="2"><span>3</span> ${c.t('contact.demande.etape3')}</li>
    </ol>
  </header>
  <form class="formulaire" data-formulaire action="#" novalidate data-anime>
    <fieldset data-etape="0">
      <legend><span>1</span> ${c.t('contact.demande.etape1')}</legend>
      <div class="champ">
        <label for="f-type">${c.t('contact.demande.type')}</label>
        <select id="f-type" name="type" required>
          ${TYPES.map((t) => html`<option value="${t}">${c.t('contact.demande.' + t)}</option>`)}
        </select>
      </div>
      <div class="champ">
        <label for="f-univers">${c.t('contact.demande.univers')}</label>
        <textarea id="f-univers" name="univers" rows="3" aria-describedby="aide-univers"></textarea>
        <p class="champ-aide" id="aide-univers">${c.t('contact.demande.universAide')}</p>
      </div>
    </fieldset>
    <fieldset data-etape="1">
      <legend><span>2</span> ${c.t('contact.demande.etape2')}</legend>
      <div class="champs-deux">
        <div class="champ"><label for="f-dates">${c.t('contact.demande.dates')}</label><input id="f-dates" name="dates"></div>
        <div class="champ"><label for="f-lieu">${c.t('contact.demande.lieu')}</label><input id="f-lieu" name="lieu" aria-describedby="aide-lieu"><p class="champ-aide" id="aide-lieu">${c.t('contact.demande.lieuAide')}</p></div>
      </div>
    </fieldset>
    <fieldset data-etape="2">
      <legend><span>3</span> ${c.t('contact.demande.etape3')}</legend>
      <div class="champs-deux">
        <div class="champ"><label for="f-nom">${c.t('contact.demande.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
        <div class="champ"><label for="f-societe">${c.t('contact.demande.societe')}</label><input id="f-societe" name="societe" autocomplete="organization"></div>
        <div class="champ"><label for="f-email">${c.t('contact.demande.email')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
        <div class="champ"><label for="f-tel">${c.t('contact.demande.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      </div>
    </fieldset>
    <div class="demande-envoi" data-envoi>
      <p class="mention-donnees">${c.tb('contact.demande.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.demande.envoyer')}</button>
    </div>
    <p data-message-envoi role="status" tabindex="-1" hidden></p>
  </form>
  <aside class="feuille" aria-labelledby="feuille-titre" data-feuille data-grille="retour" data-visuel data-libelle-suivant="${c.s('contact.demande.suivant')}" data-libelle-precedent="${c.s('contact.demande.precedent')}" data-libelle-etape="${c.s('contact.demande.etapeSur')}">
    <div class="feuille-tete">
      <p id="feuille-titre" class="generique">${c.t('contact.demande.feuille')}</p>
      <p class="generique feuille-num">${c.t('contact.demande.fNumero')}</p>
    </div>
    <p class="feuille-nom">${c.site.nom} · <span>${c.t('commun.metier')}</span></p>
    <dl class="feuille-lignes">
      <div><dt class="generique">${c.t('contact.demande.fProjet')}</dt><dd data-feuille-champ="type">${c.t('contact.demande.photo')}</dd></div>
      <div><dt class="generique">${c.t('contact.demande.fUnivers')}</dt><dd data-feuille-champ="univers" class="est-vide">${c.t('contact.demande.fVide')}</dd></div>
      <div><dt class="generique">${c.t('contact.demande.fDates')}</dt><dd data-feuille-champ="dates" class="est-vide">${c.t('contact.demande.fVide')}</dd></div>
      <div><dt class="generique">${c.t('contact.demande.fLieu')}</dt><dd data-feuille-champ="lieu" class="est-vide">${c.t('contact.demande.fVide')}</dd></div>
      <div><dt class="generique">${c.t('contact.demande.fContact')}</dt><dd data-feuille-champ="nom societe" class="est-vide">${c.t('contact.demande.fVide')}</dd></div>
    </dl>
    <p class="feuille-tampon" aria-hidden="true" data-superpose><span>${c.t('contact.demande.tampon')}</span></p>
  </aside>
</section>

<section class="echange" id="echange">
  <div class="conteneur echange-grille">
    <div>
      <h2 class="titre-xl" data-anime="lignes">${c.t('contact.echange.titre1')} <em>${c.t('contact.echange.titre2')}</em></h2>
      <p data-anime>${c.t('contact.echange.texte')}</p>
      <ul class="liste-coches" data-anime="cascade">
        ${['l1', 'l2', 'l3', 'l4', 'l5'].map((k) => html`<li>${c.t('contact.echange.' + k)}</li>`)}
      </ul>
    </div>
    ${img(c, 'grok/table', { classe: 'echange-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  </div>
</section>
`;
