/* Parcours propres à la maquette d'Erwan Rio (v2) : plateau tournant de l'accueil (flèches, boutons, glisser, clic),
   Pub et contenus (sections par univers, ancien lien ?univers=, visionneuse d'un projet), recherche commune des
   Références (?q=, crédits des films et des séries, noms marquants), barre des séries de la page Photo, visionneuse,
   demande en trois étapes du Contact (feuille de service, tampon). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  for (const taille of ['390×844', '1366×768']) {
    const { ctx, page } = await contexte({ taille: T(taille) });
    const tel = taille.startsWith('390');
    try {
      /* Plateau tournant : flèche du clavier, bouton « suivant », glisser, puis un clic ouvre la série. */
      await page.goto(BASE + '/', { waitUntil: 'load' });
      await attendrePret(page);
      const actif = () => page.evaluate(() => [...document.querySelectorAll('[data-hublot-texte]')].findIndex((x) => x.classList.contains('est-active')));
      await page.locator('[data-hublot-pause]').click();
      await attendre(200);
      const i0 = await actif();
      await page.locator('[data-hublot-aller="1"]').click();
      await attendre(1100);
      const i1 = await actif();
      if (i1 !== (i0 + 1) % 6) R.echec('plateau tournant', `bouton suivant : décor ${i1} au lieu de ${(i0 + 1) % 6}`, { page: '/', taille });
      await page.locator('.hublot').focus();
      await page.keyboard.press('ArrowLeft');
      await attendre(1100);
      const i2 = await actif();
      if (i2 !== i0) R.echec('plateau tournant', `flèche gauche : décor ${i2} au lieu de ${i0}`, { page: '/', taille });
      if (!tel) {
        const b = await page.locator('.hublot').boundingBox();
        await page.mouse.move(b.x + b.width * 0.7, b.y + b.height / 2);
        await page.mouse.down();
        for (let k = 1; k <= 10; k++) { await page.mouse.move(b.x + b.width * 0.7 - k * 30, b.y + b.height / 2); await attendre(16); }
        await page.mouse.up();
        await attendre(1200);
        const i3 = await actif();
        if (i3 !== (i0 + 1) % 6) R.echec('plateau tournant', `glisser vers la gauche : décor ${i3} au lieu de ${(i0 + 1) % 6}`, { page: '/', taille });
        const serie = await page.evaluate(() => document.querySelector('[data-hublot-texte].est-active').getAttribute('href'));
        await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2);
        await attendre(2500);
        if (!page.url().includes(serie.split('#')[0]) || !page.url().includes(serie.split('#')[1] || '')) R.echec('plateau tournant', `un clic sur le hublot mène à ${page.url()} au lieu de ${serie}`, { page: '/', taille });
      }

      /* Pub et contenus : un ancien lien ?univers=web amène à la section Web ; la visionneuse s'ouvre sur un projet. */
      await page.goto(BASE + '/films?univers=web', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(800);
      const web = await page.evaluate(() => { const r = document.getElementById('web').getBoundingClientRect(); return Math.round(r.top); });
      if (Math.abs(web) > 240) R.echec('univers', `?univers=web : la section Web est à ${web} px du haut de l'écran`, { page: '/films', taille });
      await page.goto(BASE + '/films?vue=louboutin-3', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(700);
      const vf = await page.evaluate(() => { const v = document.querySelector('.visionneuse'); return !!v && !v.hidden && /Louboutin/.test(document.querySelector('.vis-legende b').textContent); });
      if (!vf) R.echec('visionneuse', 'le lien ?vue=louboutin-3 n’ouvre pas la visionneuse sur Louboutin', { page: '/films', taille });
      await page.keyboard.press('Escape');

      /* Visionneuse des séries : lien direct, flèche, Échap, focus rendu. */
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

      /* Photo : la barre des séries suit la lecture. */
      await page.goto(BASE + '/photo#hermes', { waitUntil: 'load' });
      await attendrePret(page);
      await attendre(900);
      const cour = await page.evaluate(() => { const a = document.querySelector('.barre-series a[aria-current]'); return a ? a.getAttribute('href') : null; });
      if (cour !== '#hermes') R.echec('barre des séries', `sur #hermes, la barre montre ${cour}`, { page: '/photo', taille });

      /* Références : recherche commune (?q=sixtine trouve les crédits des films), « loreal », noms marquants, rien. */
      await page.goto(BASE + '/references?q=sixtine', { waitUntil: 'load' });
      await attendrePret(page);
      const sx = await page.evaluate(() => ({ n: [...document.querySelectorAll('#liste [data-item]')].filter((x) => !x.hidden).length, credits: !document.querySelector('[data-groupe-cat="credits"]').hidden, champ: document.querySelector('#recherche-refs').value }));
      if (sx.n < 10 || !sx.credits || sx.champ !== 'sixtine') R.echec('recherche', `?q=sixtine : ${sx.n} ligne(s), crédits ${sx.credits ? 'visibles' : 'cachés'}, champ « ${sx.champ} »`, { page: '/references', taille });
      await page.locator('#recherche-refs').fill('loreal');
      await attendre(500);
      const lo = await page.evaluate(() => [...document.querySelectorAll('#liste [data-item]')].filter((x) => !x.hidden).map((x) => x.textContent));
      if (!lo.length || !lo.every((t) => /Oréal/i.test(t))) R.echec('recherche', `« loreal » donne ${lo.length} ligne(s)`, { page: '/references', taille });
      await page.locator('#recherche-refs').fill('');
      await attendre(400);
      const cache = await page.evaluate(() => document.querySelector('[data-groupe-cat="credits"]').hidden);
      if (!cache) R.echec('recherche', 'les crédits des films restent affichés sans recherche', { page: '/references', taille });
      await page.locator('[data-chercher="Dior"]').click();
      await attendre(500);
      const di = await page.evaluate(() => ({ v: document.querySelector('#recherche-refs').value, n: [...document.querySelectorAll('#liste [data-item]')].filter((x) => !x.hidden).length }));
      if (di.v !== 'Dior' || di.n < 2) R.echec('recherche', `nom marquant Dior : champ « ${di.v} », ${di.n} ligne(s)`, { page: '/references', taille });
      await page.locator('#recherche-refs').fill('zzzz');
      await attendre(500);
      const vide = await page.evaluate(() => !document.querySelector('#liste [data-vide]').hidden);
      if (!vide) R.echec('recherche', 'aucun message quand la recherche ne trouve rien', { page: '/references', taille });

      /* Contact : trois étapes, feuille de service préremplie par ?type=, erreurs à l'envoi, tampon. */
      await page.goto(BASE + '/contact?type=pub', { waitUntil: 'load' });
      await attendrePret(page);
      const etapes = () => page.evaluate(() => [...document.querySelectorAll('fieldset[data-etape]')].map((f) => (f.hidden ? 0 : 1)).join(''));
      const f0 = await page.evaluate(() => document.querySelector('[data-feuille-champ="type"]').textContent.trim());
      if (f0 !== 'Publicité' || (await etapes()) !== '100') R.echec('demande', `départ : feuille « ${f0} », étapes ${await etapes()}`, { page: '/contact', taille });
      await page.locator('#f-univers').fill('Un salon des années 70');
      await page.locator('fieldset[data-etape="0"] .etape-nav .bouton:not(.bouton--contour)').click();
      await attendre(300);
      await page.locator('#f-dates').fill('12 mars');
      await page.locator('fieldset[data-etape="1"] .etape-nav .bouton:not(.bouton--contour)').click();
      await attendre(300);
      if ((await etapes()) !== '001') R.echec('demande', `après deux « Étape suivante » : ${await etapes()}`, { page: '/contact', taille });
      await page.locator('[type="submit"]').click();
      await attendre(300);
      const erreurs = await page.evaluate(() => document.querySelectorAll('[aria-invalid="true"]').length);
      if (erreurs < 2) R.echec('demande', `envoi sans nom ni e-mail : ${erreurs} erreur(s)`, { page: '/contact', taille });
      await page.locator('#f-nom').fill('Camille Martin');
      await page.locator('#f-email').fill('camille@exemple.fr');
      await page.locator('[type="submit"]').click();
      await page.locator('[type="submit"]').click({ force: true }).catch(() => {});
      await attendre(800);
      const fin = await page.evaluate(() => ({ t: document.querySelector('[data-feuille]').classList.contains('est-tamponnee'), u: document.querySelector('[data-feuille-champ="univers"]').textContent, m: !document.querySelector('[data-message-envoi]').hidden }));
      if (!fin.t || !fin.m || !/années 70/.test(fin.u)) R.echec('demande', `envoi : tampon ${fin.t}, message ${fin.m}, feuille « ${fin.u} »`, { page: '/contact', taille });
    } finally { await ctx.close(); }
  }
}
