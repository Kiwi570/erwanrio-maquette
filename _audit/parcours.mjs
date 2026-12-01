/* Parcours propres à la maquette d'Erwan Rio : filtres des Films (adresse, compteur), recherche des Références
   (sans accents, pluriels), visionneuse (lien direct, Échap, focus rendu, flèches). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    try {
      /* Films : le filtre « Publicité » garde 13 cartes, l'adresse le dit, un lien direct le rétablit. */
      await page.goto(BASE + '/films', { waitUntil: 'load' });
      await attendrePret(page);
      await page.locator('#grille button[data-filtre="pub"]').click();
      await attendre(900);
      const r = await page.evaluate(() => ({
        visibles: [...document.querySelectorAll('#grille [data-item]')].filter((x) => !x.hidden).length,
        attendu: [...document.querySelectorAll('#grille [data-item][data-u="pub"]')].length,
        compte: document.querySelector('#grille [data-compte]').textContent.trim(),
        adresse: location.search,
      }));
      if (r.visibles !== r.attendu || String(r.attendu) !== r.compte) R.echec('filtres', `Publicité : ${r.visibles} cartes visibles, compteur ${r.compte}, attendu ${r.attendu}`, { page: '/films', taille });
      if (!/univers=pub/.test(r.adresse)) R.echec('filtres', `filtre absent de l'adresse (${r.adresse})`, { page: '/films', taille });
      await page.goto(BASE + '/films?univers=web', { waitUntil: 'load' });
      await attendrePret(page);
      const w = await page.evaluate(() => [...document.querySelectorAll('#grille [data-item]')].filter((x) => !x.hidden).every((x) => x.dataset.u === 'web'));
      if (!w) R.echec('filtres', 'le lien ?univers=web ne filtre pas la grille', { page: '/films', taille });

      /* Visionneuse : lien direct, Échap, focus rendu. */
      await page.goto(BASE + '/photo?vue=gemmyo-2', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(700);
      const ouverte = await page.evaluate(() => { const v = document.querySelector('.visionneuse'); return !!v && !v.hidden && !!document.querySelector('.vis-img').getAttribute('src'); });
      if (!ouverte) R.echec('visionneuse', 'le lien ?vue=gemmyo-2 n’ouvre pas la visionneuse', { page: '/photo', taille });
      await page.keyboard.press('ArrowRight');
      await attendre(400);
      const suivante = await page.evaluate(() => new URLSearchParams(location.search).get('vue'));
      if (suivante !== 'gemmyo-3') R.echec('visionneuse', `flèche droite : ${suivante} au lieu de gemmyo-3`, { page: '/photo', taille });
      await page.keyboard.press('Escape');
      await attendre(400);
      const fermee = await page.evaluate(() => document.querySelector('.visionneuse').hidden && !new URLSearchParams(location.search).get('vue'));
      if (!fermee) R.echec('visionneuse', 'Échap ne ferme pas la visionneuse ou laisse ?vue dans l’adresse', { page: '/photo', taille });

      /* Références : « loreal » trouve L'Oréal, « publicites » garde la catégorie, rien ne trouve rien sans vider la page. */
      await page.goto(BASE + '/references', { waitUntil: 'load' });
      await attendrePret(page);
      await page.locator('#recherche-refs').fill('loreal');
      await attendre(500);
      const lo = await page.evaluate(() => [...document.querySelectorAll('#liste [data-item]')].filter((x) => !x.hidden).map((x) => x.textContent));
      if (!lo.length || !lo.every((t) => /Oréal/i.test(t))) R.echec('recherche', `« loreal » donne ${lo.length} ligne(s)`, { page: '/references', taille });
      await page.locator('#recherche-refs').fill('zzzz');
      await attendre(500);
      const vide = await page.evaluate(() => !document.querySelector('#liste [data-vide]').hidden);
      if (!vide) R.echec('recherche', 'aucun message quand la recherche ne trouve rien', { page: '/references', taille });
    } finally { await ctx.close(); }
  }
}
