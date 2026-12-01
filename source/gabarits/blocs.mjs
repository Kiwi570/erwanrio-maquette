/* Blocs communs aux pages d'Erwan Rio : image d'après donnees/images.json, crédits, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Image produite par le pipeline : alt, cadrage et proportion repris de donnees/images.json. */
export function img(c, nom, o = {}) {
  const i = (c.donnees.images || {})[nom] || {};
  const ratio = o.ratio === false ? undefined : (o.ratio || (i.ratio ? i.ratio.replace(':', ' / ') : undefined));
  return c.media({
    nom, alt: o.alt ?? i.alt ?? '', cadrage: o.cadrage || i.cadrage || '50% 50%',
    cadrageMobile: o.cadrageMobile || (i.mobile && i.mobile.cadrage) || undefined,
    sizes: o.sizes || '(max-width: 760px) 100vw, 50vw', priorite: !!o.priorite, classe: o.classe || '', ratio,
    legende: o.legende, attrs: o.attrs || '',
  });
}

/* Ligne de crédits : production, réalisation ou photo, rôle. Seulement ce qui est connu. */
export function credits(c, x) {
  const parts = [];
  if (x.production) parts.push(html`<span><abbr title="${c.s('commun.production')}">Prod.</abbr> ${x.production}</span>`);
  if (x.real) parts.push(html`<span><abbr title="${c.s('commun.realisation')}">Réal.</abbr> ${x.real}</span>`);
  if (x.photo) parts.push(html`<span>${c.t('commun.photo')} ${x.photo}</span>`);
  if (x.role) parts.push(html`<span class="credit-role">${x.role}</span>`);
  return parts.length ? html`<p class="credits">${parts}</p>` : '';
}

/* Appel final, sur fond cobalt : le disque « ER » roule au défilement (effet « disque »). */
export function appelFinal(c, { id = 'projet', sujet = '' } = {}) {
  return html`<section class="appel" id="${id}" data-section>
  <div class="conteneur appel-grille">
    <div class="appel-texte">
      <p class="surtitre surtitre--clair" data-anime>${c.t('commun.fin.surtitre')}</p>
      <h2 class="titre-xl" data-anime="lignes">${c.t('commun.fin.titre1')} ${c.t('commun.fin.titre2')}</h2>
      <p class="appel-intro" data-anime>${c.t('commun.fin.texte')}</p>
      <p class="appel-actions" data-anime>${c.lien('contact', { ancre: 'demande', params: sujet ? `type=${sujet}` : '', classe: 'bouton bouton--blanc', texte: c.t('commun.fin.action'), attrs: 'data-survol="magnetique"' })}</p>
    </div>
    <div class="appel-coord">
      <div class="appel-disque" data-effet="disque" aria-hidden="true" data-visuel>
        <img src="/assets/images/logo-clair.svg" alt="" width="220" height="220" loading="lazy">
      </div>
      <dl class="appel-liste" data-anime="cascade">
        <div><dt>${c.t('commun.fin.tel')}</dt><dd><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></dd></div>
        <div><dt>${c.t('commun.fin.email')}</dt><dd><span class="email-texte">${c.site.contact.email}</span> <button type="button" class="copier" data-copier="${c.site.contact.email}" data-libelle-copie="${c.s('commun.copie')}">${c.t('commun.copier')}</button></dd></div>
      </dl>
    </div>
  </div>
</section>`;
}

/* Titre d'ouverture en lignes animées par le projet (état de départ en CSS, fromTo dans site.js). */
export function lignes(...morceaux) {
  return morceaux.map((m) => html`<span class="l-masque"><span class="l">${m}</span></span>`);
}

export { html, brut };
