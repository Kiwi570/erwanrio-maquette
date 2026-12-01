/* Effets propres à Erwan Rio (direction « Plateau »). Le socle gère l'ouverture, les transitions, l'en-tête,
   le menu, les boucles, les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Ici : l'intro (le disque « ER » devient le hublot), le hublot qui change de décor (« hublot »),
   la rangée des séries (« rangee »), le disque de l'appel final (« disque »), la bande des films (« bande »),
   les filtres et la recherche, la visionneuse, le bouton qui copie l'adresse e-mail. */
import { demarrer, etat, versObjet, quand, rafraichir, bloquerDefilement, debloquerDefilement, suivre, lacher } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const largeEcran = () => matchMedia('(min-width: 761px)').matches;

/* ---------- Plateau tournant : le hublot change de décor tout seul (balayage circulaire), et se fait tourner à la main :
   glisser (souris ou doigt), flèches du clavier, boutons ; un clic ouvre la série. ---------- */
function hublot() {
  const h = $('.hublot');
  if (!h || !gsap) return;
  const images = $$('[data-hublot]', h), textes = $$('[data-hublot-texte]');
  const anneau = $('.hublot-anneau g', h);
  const bouton = $('[data-hublot-pause]');
  const indice = $('.hublot-indice');
  const n = images.length;
  if (n < 2) return;
  let i = 0, enPause = false, visible = true, prochain = null, enCours = null, reprise = null, premier = true;
  /* Les images suivantes sont chargées tout de suite après l'ouverture : jamais de case vide au balayage. */
  quand('pret', () => images.forEach((f) => { const im = $('img', f); if (im) { im.loading = 'eager'; im.decode && im.decode().catch(() => {}); } }));
  const legende = (k) => textes.forEach((t, j) => t.classList.toggle('est-active', j === k));
  const nettoyer = (b) => { b.classList.remove('en-entree', 'en-entree--inverse'); b.style.removeProperty('--balaye'); };
  /* Une entrée : l'image suivante (sens 1) ou précédente (sens -1) se dévoile depuis le repère du haut. */
  const entree = (sens) => {
    const suivant = (i + sens + n) % n, b = images[suivant];
    b.classList.add('en-entree'); b.classList.toggle('en-entree--inverse', sens < 0);
    b.style.setProperty('--balaye', '0deg');
    return { suivant, b, sens, p: 0 };
  };
  const finir = (e, duree = 1.15) => {
    const a = images[i];
    enCours = gsap.timeline({ onComplete: () => {
      a.classList.remove('est-active'); e.b.classList.add('est-active'); nettoyer(e.b);
      i = e.suivant; enCours = null; planifier();
    } });
    enCours.to(e.b, { '--balaye': '361deg', duration: duree, ease: 'power2.inOut' }, 0);
    if (anneau) enCours.to(anneau, { rotation: `+=${60 * e.sens * (1 - e.p)}`, svgOrigin: '100 100', duration: duree, ease: 'power2.inOut' }, 0);
    legende(e.suivant);
  };
  const annuler = (e) => {
    enCours = gsap.timeline({ onComplete: () => { nettoyer(e.b); enCours = null; planifier(); } });
    enCours.to(e.b, { '--balaye': '0deg', duration: 0.35, ease: 'power2.out' }, 0);
    if (anneau) enCours.to(anneau, { rotation: `-=${60 * e.sens * e.p}`, svgOrigin: '100 100', duration: 0.35, ease: 'power2.out' }, 0);
  };
  const aller = (sens) => {
    if (enCours) enCours.progress(1);
    arreter();
    finir(entree(sens), 0.8);
  };
  const changer = () => { prochain = null; if (enPause || !visible || document.hidden || enCours) return; finir(entree(1)); };
  const planifier = () => { if (!prochain && !enPause && !reprise) { prochain = gsap.delayedCall(premier ? 2.4 : 2.6, changer); premier = false; } };
  const arreter = () => { if (prochain) { prochain.kill(); prochain = null; } };
  /* Après un geste du visiteur, le défilement automatique attend 7 s avant de reprendre. */
  const geste = () => {
    arreter(); if (reprise) reprise.kill();
    reprise = gsap.delayedCall(7, () => { reprise = null; planifier(); });
    if (indice && !indice.classList.contains('vu')) { indice.classList.add('vu'); gsap.to(indice, { autoAlpha: 0, duration: 0.4 }); }
  };
  /* L'anneau gradué tourne lentement tant que le hublot est à l'écran (arrêté par le bouton pause). */
  const tour = $('.hublot-anneau', h) ? gsap.to($('.hublot-anneau', h), { rotation: '+=360', duration: 90, ease: 'none', repeat: -1, paused: true }) : null;
  const suivreTour = () => { if (!tour) return; if (!enPause && visible && !document.hidden && etat.pret) tour.play(); else tour.pause(); };
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible && etat.pret) planifier(); else arreter(); suivreTour(); })).observe(h);
  document.addEventListener('visibilitychange', () => { if (document.hidden) arreter(); else if (visible && etat.pret) planifier(); suivreTour(); });
  if (bouton) bouton.addEventListener('click', () => {
    enPause = !enPause;
    bouton.setAttribute('aria-pressed', String(enPause));
    bouton.setAttribute('aria-label', enPause ? bouton.dataset.libelleLecture : bouton.dataset.libellePause);
    if (enPause) { arreter(); if (reprise) { reprise.kill(); reprise = null; } } else planifier();
    suivreTour();
  });
  $$('[data-hublot-aller]', h).forEach((b) => b.addEventListener('click', () => { geste(); aller(+b.dataset.hublotAller); }));
  h.addEventListener('keydown', (e) => {
    if (e.target !== h) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); geste(); aller(e.key === 'ArrowRight' ? 1 : -1); }
    else if (e.key === 'Enter') { const l = textes[i]; if (l) l.click(); }
  });
  /* Glisser : la distance parcourue dévoile le décor voisin ; relâché après un tiers (ou d'un geste vif), il s'installe. */
  let g = null;
  h.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || e.target.closest('button')) return;
    if (enCours) enCours.progress(1);
    g = { x0: e.clientX, y0: e.clientY, t0: performance.now(), dx: 0, e: null, id: e.pointerId, actif: false, xs: [[e.clientX, performance.now()]] };
  });
  h.addEventListener('pointermove', (e) => {
    if (!g || e.pointerId !== g.id) return;
    g.dx = e.clientX - g.x0;
    if (!g.actif) {
      if (Math.abs(g.dx) < 8) return;
      if (Math.abs(e.clientY - g.y0) > Math.abs(g.dx)) { g = null; return; }
      g.actif = true; h.classList.add('en-glisse'); geste();
      g.r0 = anneau ? (+gsap.getProperty(anneau, 'rotation') || 0) : 0;
      try { h.setPointerCapture(e.pointerId); } catch {}
    }
    const sens = g.dx < 0 ? 1 : -1;
    if (!g.e || g.e.sens !== sens) { if (g.e) nettoyer(g.e.b); g.e = entree(sens); }
    g.e.p = Math.min(1, Math.abs(g.dx) / (h.clientWidth * 0.6));
    g.e.b.style.setProperty('--balaye', (g.e.p * 361).toFixed(1) + 'deg');
    if (anneau) gsap.set(anneau, { rotation: g.r0 + 60 * g.e.sens * g.e.p, svgOrigin: '100 100' });
    g.xs.push([e.clientX, performance.now()]); if (g.xs.length > 5) g.xs.shift();
  });
  const relacher = (e) => {
    if (!g || (e && e.pointerId !== g.id)) return;
    const fin = g; g = null; h.classList.remove('en-glisse');
    if (!fin.actif) {
      /* Simple clic (souris ou doigt) : la série du décor affiché s'ouvre. */
      if (e && e.type === 'pointerup' && performance.now() - fin.t0 < 500) { const l = textes[i]; if (l) l.click(); }
      return;
    }
    const [a, b] = [fin.xs[0], fin.xs[fin.xs.length - 1]];
    const v = (b[0] - a[0]) / Math.max(16, b[1] - a[1]);
    if (!fin.e) return;
    if (fin.e.p > 0.33 || (Math.abs(v) > 0.6 && Math.sign(-v) === fin.e.sens)) finir(fin.e, 0.25 + 0.6 * (1 - fin.e.p));
    else annuler(fin.e);
  };
  h.addEventListener('pointerup', relacher);
  h.addEventListener('pointercancel', relacher);
  h.addEventListener('lostpointercapture', (e) => { if (g && g.actif) relacher(e); });
  h.addEventListener('dragstart', (e) => e.preventDefault());
  /* Le hublot entier tourne un peu avec le défilement de l'ouverture. */
  const disque = $('.hublot-disque', h);
  if (disque && window.ScrollTrigger) gsap.fromTo(disque, { rotation: 0 }, { rotation: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  quand('pret', () => { planifier(); suivreTour(); });
}

/* ---------- Cadre de la caméra, à la fin du plateau Tara Jarmon : un viseur 16:9 que l'on déplace sur le studio ---------- */
function viseur() {
  const cadre = $('.viseur-cadre'), zone = $('.plateau [data-collant]');
  if (!cadre || !zone || !gsap) return;
  const poserX = gsap.quickSetter(cadre, 'x', 'px'), poserY = gsap.quickSetter(cadre, 'y', 'px');
  let tx = 0, ty = 0, x = 0, y = 0, actif = false;
  /* Lissage : la boucle ne tourne que pendant le mouvement et s'arrête une fois le cadre arrivé. */
  const boucle = () => {
    x += (tx - x) * 0.16; y += (ty - y) * 0.16;
    if (Math.abs(tx - x) + Math.abs(ty - y) < 0.4) { x = tx; y = ty; poserX(x); poserY(y); gsap.ticker.remove(boucle); actif = false; return; }
    poserX(x); poserY(y);
  };
  const lancer = () => { if (!actif) { actif = true; gsap.ticker.add(boucle); } };
  let dims = null;
  const mesurer = () => { const r = zone.getBoundingClientRect(); dims = { l: r.left, t: r.top, w: r.width, h: r.height, cw: cadre.offsetWidth, ch: cadre.offsetHeight }; };
  const borner = (v, m) => Math.max(-m, Math.min(m, v));
  const viser = (cx, cy) => {
    if (!dims) mesurer();
    tx = borner(cx - dims.l - dims.w / 2, (dims.w - dims.cw) / 2);
    ty = borner(cy - dims.t - dims.h / 2, (dims.h - dims.ch) / 2);
    lancer();
  };
  window.addEventListener('scroll', () => { dims = null; }, { passive: true });
  window.addEventListener('resize', () => { dims = null; });
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    zone.addEventListener('pointermove', (e) => { if (getComputedStyle(cadre.parentElement).visibility !== 'hidden') viser(e.clientX, e.clientY); });
    zone.addEventListener('pointerleave', () => { tx = 0; ty = 0; lancer(); });
  } else {
    /* Au doigt : on fait glisser le cadre à l'horizontale (le défilement vertical reste libre). */
    let d = null;
    cadre.addEventListener('pointerdown', (e) => { mesurer(); d = { x0: e.clientX, b: tx }; });
    cadre.addEventListener('pointermove', (e) => { if (!d) return; tx = borner(d.b + e.clientX - d.x0, (dims.w - dims.cw) / 2); lancer(); });
    const fin = () => { d = null; };
    cadre.addEventListener('pointerup', fin); cadre.addEventListener('pointercancel', fin);
  }
}

/* Les mots « Plateau vintage » s'effacent quand le cadre de la caméra arrive (fin de la scène). */
function motsPlateau() {
  const m = $('.plateau-mots'), s = $('.plateau');
  if (!m || !s || !gsap || !window.ScrollTrigger) return;
  gsap.timeline({ scrollTrigger: { trigger: s, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } })
    .fromTo(m, { opacity: 1 }, { opacity: 1, duration: 0.62 }).to(m, { opacity: 0, duration: 0.16, ease: 'power1.in' }).to(m, { opacity: 0, duration: 0.22 });
}

/* ---------- Marques en mots géants : chaque nom mène à ses projets ; au survol, une vignette suit la souris ---------- */
function marques() {
  const zone = $('.mots');
  if (!zone || !gsap || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  /* La vignette n'est créée qu'au premier survol d'un nom qui en a une (jamais d'image vide dans la page). */
  let ap = null, im = null, poserX = null, poserY = null;
  const creer = () => {
    ap = document.createElement('div');
    ap.className = 'apercu-marque'; ap.setAttribute('aria-hidden', 'true');
    im = document.createElement('img'); im.alt = ''; im.decoding = 'async'; ap.appendChild(im);
    document.body.appendChild(ap);
    poserX = gsap.quickSetter(ap, 'x', 'px'); poserY = gsap.quickSetter(ap, 'y', 'px');
    gsap.set(ap, { scale: 0.85 });
  };
  let tx = 0, ty = 0, x = 0, y = 0, actif = false, montre = false;
  const boucle = () => {
    x += (tx - x) * 0.2; y += (ty - y) * 0.2;
    if (Math.abs(tx - x) + Math.abs(ty - y) < 0.4) { x = tx; y = ty; poserX(x); poserY(y); gsap.ticker.remove(boucle); actif = false; return; }
    poserX(x); poserY(y);
  };
  const lancer = () => { if (!actif) { actif = true; gsap.ticker.add(boucle); } };
  let bouge = 0;
  zone.addEventListener('pointermove', (e) => {
    bouge = performance.now();
    if (!ap) return;
    tx = e.clientX + 24; ty = e.clientY - ap.offsetHeight / 2;
    if (!montre) { x = tx; y = ty; poserX(x); poserY(y); }
    lancer();
  });
  /* Le défilement fait passer les mots sous une souris immobile : la vignette ne vient qu'avec un vrai geste. */
  window.addEventListener('scroll', () => { if (montre && performance.now() - bouge > 300) { montre = false; gsap.to(ap, { autoAlpha: 0, scale: 0.85, rotation: 0, duration: 0.2, overwrite: 'auto' }); } }, { passive: true });
  zone.addEventListener('pointerover', (e) => {
    const a = e.target.closest('[data-apercu]');
    if (!a || performance.now() - bouge > 300) return;
    if (!ap) { creer(); tx = e.clientX + 24; ty = e.clientY - 120; x = tx; y = ty; poserX(x); poserY(y); }
    if (im.getAttribute('src') !== a.dataset.apercu) im.src = a.dataset.apercu;
    montre = true;
    gsap.to(ap, { autoAlpha: 1, scale: 1, rotation: -3, duration: 0.3, ease: 'power3.out', overwrite: 'auto' });
  });
  zone.addEventListener('pointerout', (e) => {
    const a = e.target.closest('[data-apercu]');
    if (!a || !ap || (e.relatedTarget && a.contains(e.relatedTarget))) return;
    montre = false;
    gsap.to(ap, { autoAlpha: 0, scale: 0.85, rotation: 0, duration: 0.25, ease: 'power2.in', overwrite: 'auto' });
  });
}

/* ---------- Rangée des séries : elle glisse à l'horizontale pendant que la section passe (sans épinglage) ---------- */
function rangee() {
  const piste = $('.rangee-piste'), fenetre = $('.rangee-fenetre');
  if (!piste || !fenetre || !gsap || !window.ScrollTrigger) return;
  gsap.matchMedia().add('(min-width: 761px)', () => {
    const garde = ['tabindex', 'role', 'aria-label'].map((a) => [a, fenetre.getAttribute(a)]);
    garde.forEach(([a]) => fenetre.removeAttribute(a));
    const distance = () => Math.max(0, piste.scrollWidth - fenetre.clientWidth);
    const tw = gsap.fromTo(piste, { x: () => Math.min(80, distance() * 0.08) }, {
      x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: '.rangee', start: 'top 70%', end: 'bottom 20%', scrub: 0.6, invalidateOnRefresh: true },
    });
    /* Au clavier : la carte qui reçoit le focus est amenée à l'écran. */
    const focus = (e) => {
      const st = tw.scrollTrigger, carte = e.target.closest('.carte-serie');
      if (!st || !carte || !distance()) return;
      const p = Math.min(1, Math.max(0, (carte.offsetLeft - fenetre.clientWidth / 3) / distance()));
      window.scrollTo({ top: st.start + p * (st.end - st.start), behavior: 'instant' });
    };
    piste.addEventListener('focusin', focus);
    return () => { piste.removeEventListener('focusin', focus); garde.forEach(([a, v]) => { if (v !== null) fenetre.setAttribute(a, v); }); };
  });
}

/* ---------- Disque « ER » de l'appel final (et du contact) : il roule au défilement ---------- */
function disques() {
  if (!gsap || !window.ScrollTrigger) return;
  $$('[data-effet="disque"]').forEach((d) => {
    const im = $('img', d);
    gsap.fromTo(im, { rotation: -120, x: -30 }, { rotation: 140, x: 30, ease: 'none', scrollTrigger: { trigger: d.closest('section') || d, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
  });
}

/* ---------- Bande des films : deux colonnes d'images qui défilent en sens contraire ---------- */
function bande() {
  if (!gsap || !window.ScrollTrigger) return;
  const cols = $$('.bande-col');
  if (!cols.length) return;
  cols.forEach((col, k) => {
    gsap.fromTo(col, { yPercent: k ? -14 : 0 }, { yPercent: k ? 0 : -14, ease: 'none', scrollTrigger: { trigger: '.ouv-films', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  });
}

/* ---------- Filtres et recherche (Références) : filtre et recherche gardés dans l'adresse (?cat=…&q=…), aucun moment vide.
   Les lignes [data-recherche-seule] (crédits des films et des séries) n'apparaissent que pendant une recherche. ---------- */
const sansAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const racine = (m) => m.replace(/(?:es|s|x)$/, '');
function filtres() {
  $$('[data-filtrable]').forEach((zone) => {
    const boutons = $$('button[data-filtre]', zone);
    const items = $$('[data-item]', zone);
    const groupes = $$('[data-groupe-cat]', zone);
    const champ = $('[data-recherche-champ]', zone);
    const compte = $('[data-compte]', zone), vide = $('[data-vide]', zone);
    const param = zone.dataset.param || 'filtre';
    const liste = $('[data-liste]', zone);
    const flip = zone.hasAttribute('data-flip') && window.Flip;
    if (flip) gsap.registerPlugin(window.Flip);
    const textes = items.map((it) => { const t = sansAccent(it.textContent); return { mots: t.split(/[^a-z0-9+&]+/).filter(Boolean), colle: t.replace(/[^a-z0-9]/g, ''), seule: it.hasAttribute('data-recherche-seule') }; });
    let filtre = 'tout';
    const correspond = (k, mots) => (mots.length ? mots.every((m) => textes[k].mots.some((t) => t.startsWith(m)) || textes[k].colle.includes(m)) : !textes[k].seule);
    const appliquer = (anime = true) => {
      const mots = champ ? sansAccent(champ.value.trim()).split(/[^a-z0-9+&]+/).filter(Boolean).map((m) => (m.length > 3 ? racine(m) : m)) : [];
      const etatFlip = flip && anime ? window.Flip.getState(items) : null;
      let n = 0;
      items.forEach((it, k) => { const ok = (filtre === 'tout' || it.dataset.u === filtre) && correspond(k, mots); it.hidden = !ok; if (ok) n++; });
      groupes.forEach((g) => { g.hidden = !$$('[data-item]', g).some((it) => !it.hidden); });
      /* Une rubrique qui ne donnerait rien est grisée ; son nombre suit la recherche. */
      boutons.forEach((b) => {
        const u = b.dataset.filtre;
        const m = items.filter((it, k) => (u === 'tout' || it.dataset.u === u) && correspond(k, mots)).length;
        const nb = $('.filtre-n', b); if (nb) nb.textContent = m;
        const inactif = m === 0 && u !== filtre;
        b.toggleAttribute('aria-disabled', inactif); if (inactif) b.setAttribute('aria-disabled', 'true');
      });
      if (compte) compte.textContent = n;
      if (vide) vide.hidden = n > 0;
      zone.classList.toggle('en-recherche', mots.length > 0);
      if (champ) {
        const u = new URL(location.href), q = champ.value.trim();
        if (q) u.searchParams.set('q', q); else u.searchParams.delete('q');
        history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      }
      if (etatFlip) window.Flip.from(etatFlip, { duration: 0.55, ease: 'power2.inOut', absolute: true, scale: false, onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.45 }), onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.3 }), onComplete: () => rafraichir && rafraichir() });
      else if (rafraichir) rafraichir();
    };
    const choisir = (f, ecrire = true) => {
      filtre = boutons.some((b) => b.dataset.filtre === f) ? f : 'tout';
      boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filtre === filtre)));
      if (ecrire) {
        const u = new URL(location.href);
        if (filtre === 'tout') u.searchParams.delete(param); else u.searchParams.set(param, filtre);
        history.replaceState(history.state, '', u.pathname + u.search + u.hash);
      }
    };
    boutons.forEach((b) => b.addEventListener('click', () => {
      if (b.getAttribute('aria-disabled') === 'true') return;
      choisir(b.dataset.filtre);
      appliquer();
      /* Si la liste a raccourci sous le visiteur, on revient au début de la liste. */
      const haut = (liste || zone).getBoundingClientRect().top;
      if (haut < 0) window.scrollTo({ top: window.scrollY + haut - (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 70) - 120, behavior: 'instant' });
    }));
    if (champ) {
      let t = 0;
      champ.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => appliquer(false), 120); });
    }
    /* Noms marquants : un clic lance la recherche sur ce nom. */
    $$('[data-chercher]', zone).forEach((b) => b.addEventListener('click', () => {
      if (!champ) return;
      champ.value = b.dataset.chercher; choisir('tout'); appliquer(false);
      const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 70;
      window.scrollTo({ top: champ.getBoundingClientRect().top + window.scrollY - h - 24, behavior: 'instant' });
      champ.focus({ preventScroll: true });
    }));
    $$('[data-effacer]', zone).forEach((b) => b.addEventListener('click', () => { if (champ) champ.value = ''; choisir('tout'); appliquer(false); champ && champ.focus(); }));
    /* Raccourcis de l'ouverture : ils choisissent l'univers et descendent jusqu'à la grille. */
    $$('[data-filtre-externe]').forEach((b) => b.addEventListener('click', () => {
      choisir(b.dataset.filtreExterne); appliquer(false);
      const cible = $('.filtres', zone) || zone;
      const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 70;
      window.scrollTo({ top: cible.getBoundingClientRect().top + window.scrollY - h - 16, behavior: 'instant' });
      const actif = $(`button[data-filtre="${b.dataset.filtreExterne}"]`, zone); actif && actif.focus({ preventScroll: true });
    }));
    const ps = new URLSearchParams(location.search), depart = ps.get(param), q = ps.get('q');
    if (champ && q) champ.value = q;
    if (depart) choisir(depart, false);
    if (depart || (champ && q)) appliquer(false);
  });
}

/* ---------- Photo : barre des séries (le socle pose aria-current sur la série lue) ; sur téléphone, nom et flèches ---------- */
function barreSeries() {
  const nav = $('.barre-series');
  if (!nav) return;
  const liens = $$('ol a', nav), num = $('[data-barre-num]', nav), nom = $('[data-barre-nom]', nav);
  const prec = $('[data-barre-prec]', nav), suiv = $('[data-barre-suiv]', nav);
  const total = String(liens.length).padStart(2, '0');
  const maj = () => {
    const k = Math.max(0, liens.findIndex((a) => a.hasAttribute('aria-current')));
    if (num) num.textContent = `${String(k + 1).padStart(2, '0')} / ${total}`;
    if (nom) nom.textContent = $('.barre-nom', liens[k]).textContent;
    if (prec) prec.setAttribute('href', k > 0 ? liens[k - 1].getAttribute('href') : '#debut');
    if (suiv) { suiv.setAttribute('href', k < liens.length - 1 ? liens[k + 1].getAttribute('href') : '#projet'); }
  };
  new MutationObserver(maj).observe(nav, { subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  maj();
}

/* ---------- Pub et contenus : un ancien lien ?univers=pub mène à la section de l'univers ---------- */
function ancreUnivers() {
  const u = new URLSearchParams(location.search).get('univers');
  const cible = u && document.getElementById({ pub: 'publicite', events: 'evenements' }[u] || u);
  if (cible && cible.classList.contains('univers-films')) quand('pret', () => cible.scrollIntoView({ block: 'start' }));
}

/* ---------- Visionneuse : chaque image a son lien (?vue=…), clavier, glissement, Échap ---------- */
function visionneuse() {
  const liens = $$('[data-vue]');
  if (!liens.length) return;
  const v = document.createElement('div');
  v.className = 'visionneuse';
  v.hidden = true;
  v.setAttribute('role', 'dialog'); v.setAttribute('aria-modal', 'true'); v.setAttribute('aria-label', 'Visionneuse');
  v.setAttribute('data-recouvrement', '');
  v.innerHTML = '<div class="vis-scene"></div><p class="vis-legende" aria-live="polite"><b></b><span class="vis-credits"></span><span class="vis-compte"></span></p>'
    + '<button type="button" class="vis-bouton vis-fermer">Fermer</button><button type="button" class="vis-bouton vis-prec" aria-label="Image précédente">←</button><button type="button" class="vis-bouton vis-suiv" aria-label="Image suivante">→</button>';
  document.body.appendChild(v);
  const scene = $('.vis-scene', v), titre = $('.vis-legende b', v), cred = $('.vis-credits', v), cpt = $('.vis-compte', v);
  let im = null, x0 = null;
  const creerImage = () => {
    im = document.createElement('img'); im.className = 'vis-img'; im.alt = ''; scene.appendChild(im);
    im.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    im.addEventListener('pointerup', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 40) aller(e.clientX < x0 ? 1 : -1); x0 = null; });
  };
  let courant = null, retourFocus = null;
  const groupe = () => liens.filter((l) => l.dataset.groupe === courant.dataset.groupe && !l.closest('[hidden]'));
  const plusGrande = (img) => {
    const s = (img.getAttribute('srcset') || '').split(',').map((x) => x.trim().split(/\s+/)).filter((x) => x[0]);
    s.sort((a, b) => parseInt(b[1]) - parseInt(a[1]));
    return s.length ? s[0][0] : img.currentSrc || img.src;
  };
  const montrer = (lien) => {
    courant = lien;
    const src = $('img', lien);
    im.src = src.currentSrc || src.src;
    im.alt = src.alt;
    const grande = new Image(); grande.src = plusGrande(src);
    grande.decode ? grande.decode().then(() => { if (courant === lien) im.src = grande.src; }).catch(() => {}) : null;
    titre.textContent = lien.dataset.titre || '';
    cred.textContent = lien.dataset.credits || '';
    const g = groupe(); cpt.textContent = `${g.indexOf(lien) + 1} / ${g.length}`;
    const u = new URL(location.href); u.searchParams.set('vue', lien.dataset.vue);
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
  };
  const ouvrir = (lien) => {
    retourFocus = document.activeElement && document.activeElement !== document.body ? document.activeElement : lien;
    if (!im) creerImage();
    montrer(lien);
    v.hidden = false;
    bloquerDefilement && bloquerDefilement();
    suivre && suivre(v);
    gsap && gsap.fromTo(v, { opacity: 0 }, { opacity: 1, duration: 0.3 });
    gsap && gsap.fromTo(im, { scale: 0.94 }, { scale: 1, duration: 0.45, ease: 'power3.out' });
    $('.vis-fermer', v).focus();
  };
  const fermer = () => {
    if (v.hidden) return;
    v.hidden = true;
    if (im) { im.remove(); im = null; }
    lacher && lacher(v);
    debloquerDefilement && debloquerDefilement();
    const u = new URL(location.href); u.searchParams.delete('vue');
    history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    (retourFocus || courant) && (retourFocus || courant).focus({ preventScroll: true });
  };
  const aller = (d) => { const g = groupe(); const k = g.indexOf(courant); montrer(g[(k + d + g.length) % g.length]); gsap && gsap.fromTo(im, { x: 24 * d, opacity: 0.4 }, { x: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }); };
  liens.forEach((l) => l.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); ouvrir(l); }));
  $('.vis-fermer', v).addEventListener('click', fermer);
  $('.vis-prec', v).addEventListener('click', () => aller(-1));
  $('.vis-suiv', v).addEventListener('click', () => aller(1));
  v.addEventListener('click', (e) => { if (e.target === v || e.target.classList.contains('vis-scene')) fermer(); });
  v.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); }
    else if (e.key === 'ArrowLeft') aller(-1);
    else if (e.key === 'ArrowRight') aller(1);
    else if (e.key === 'Tab') {
      const f = $$('button', v); const k = f.indexOf(document.activeElement);
      e.preventDefault(); f[(k + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  /* Lien direct vers une image : elle s'ouvre une fois la page ouverte. */
  const vue = new URLSearchParams(location.search).get('vue');
  if (vue) quand('pret', () => { const l = liens.find((x) => x.dataset.vue === vue); if (l) { l.scrollIntoView({ block: 'center' }); ouvrir(l); } });
}

/* ---------- Contact : trois étapes, feuille de service qui se remplit, tampon « bien reçu » à l'envoi ---------- */
function demande() {
  const f = $('[data-formulaire]'), feuille = $('[data-feuille]');
  if (!f || !feuille) return;
  const etapes = $$('fieldset[data-etape]', f), envoi = $('[data-envoi]', f), reperes = $$('[data-etape-repere]');
  const L = feuille.dataset;
  /* La feuille suit le formulaire. */
  const champs = $$('[data-feuille-champ]', feuille);
  const vide = champs[1] ? champs[1].textContent : '';
  const remplir = () => champs.forEach((dd) => {
    const v = dd.dataset.feuilleChamp.split(' ').map((n) => {
      const c = f.elements[n]; if (!c) return '';
      return c.tagName === 'SELECT' ? c.options[c.selectedIndex].text : c.value.trim();
    }).filter(Boolean).join(' · ');
    dd.textContent = v || vide; dd.classList.toggle('est-vide', !v);
  });
  f.addEventListener('input', remplir); f.addEventListener('change', remplir);
  remplir();
  /* Trois étapes : une à la fois, avec Retour et Étape suivante ; l'envoi n'apparaît qu'à la dernière. */
  let k = 0;
  const montrer = (n, focus) => {
    k = n;
    etapes.forEach((e, j) => { e.hidden = j !== k; });
    if (envoi) envoi.hidden = k !== etapes.length - 1;
    reperes.forEach((r, j) => { r.classList.toggle('est-courante', j === k); r.classList.toggle('est-faite', j < k); });
    if (focus) {
      const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 70;
      const haut = f.getBoundingClientRect().top;
      if (haut < h) window.scrollTo({ top: window.scrollY + haut - h - 20, behavior: 'instant' });
      const premier = $('input, select, textarea', etapes[k]); premier && premier.focus({ preventScroll: true });
    }
    rafraichir && rafraichir();
  };
  etapes.forEach((e, j) => {
    const nav = document.createElement('div'); nav.className = 'etape-nav';
    if (j > 0) { const b = document.createElement('button'); b.type = 'button'; b.className = 'bouton bouton--contour'; b.textContent = L.libellePrecedent; b.addEventListener('click', () => montrer(j - 1, true)); nav.appendChild(b); }
    if (j < etapes.length - 1) { const b = document.createElement('button'); b.type = 'button'; b.className = 'bouton'; b.textContent = L.libelleSuivant; b.addEventListener('click', () => montrer(j + 1, true)); nav.appendChild(b); }
    const sur = document.createElement('p'); sur.className = 'etape-sur generique'; sur.textContent = (L.libelleEtape || '').replace('{n}', j + 1); nav.appendChild(sur);
    e.appendChild(nav);
  });
  /* Entrée dans un champ d'une étape intermédiaire : étape suivante plutôt qu'envoi. */
  f.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.tagName === 'INPUT' && k < etapes.length - 1) { e.preventDefault(); montrer(k + 1, true); } });
  f.addEventListener('submit', () => setTimeout(() => {
    const bouton = $('[type="submit"]', f);
    if (!bouton || !bouton.disabled) {
      const err = $('[aria-invalid="true"]', f), e = err && err.closest('fieldset[data-etape]');
      if (e && e.hidden) { montrer(+e.dataset.etape, false); err.focus(); }
      return;
    }
    remplir();
    feuille.classList.add('est-tamponnee');
    const t = $('.feuille-tampon', feuille);
    if (gsap && t) gsap.fromTo(t, { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(2.2)' });
    if (gsap) gsap.fromTo(feuille, { y: 0 }, { y: 4, duration: 0.08, yoyo: true, repeat: 1, delay: 0.32, ease: 'power1.inOut' });
  }, 0));
  montrer(0, false);
}

/* ---------- Copier l'adresse e-mail ---------- */
function copier() {
  $$('[data-copier]').forEach((b) => b.addEventListener('click', async () => {
    const texte = b.dataset.copier, avant = b.textContent;
    try { await navigator.clipboard.writeText(texte); } catch {
      const r = document.createRange(), s = b.parentElement.querySelector('.email-texte');
      if (s) { r.selectNodeContents(s); const sel = getSelection(); sel.removeAllRanges(); sel.addRange(r); }
    }
    b.textContent = b.dataset.libelleCopie || avant;
    setTimeout(() => { b.textContent = avant; }, 2200);
  }));
}

/* ---------- Ouverture ---------- */
const LIGNES = '#debut .l', ANIMES = '#debut .hero-anime';

demarrer({
  preparer() {
    hublot(); viseur(); motsPlateau(); marques(); rangee(); disques(); bande(); filtres(); ancreUnivers(); barreSeries(); demande(); visionneuse(); copier();
  },
  /* Intro (moins de 3 s) : le disque « ER » se pose, l'anneau se trace, le nom apparaît ; puis le disque glisse
     et grandit jusqu'à l'objet d'ouverture de la page (le hublot sur l'accueil) et le panneau s'ouvre depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const trait = $('.ouverture-anneau .anneau-trait');
    if (trait) { trait.setAttribute('pathLength', '1'); trait.style.strokeDasharray = '1 1.2'; }
    tl.fromTo('.ouverture-logo', { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(1.6)' }, 0.1)
      .fromTo(trait, { strokeDashoffset: 1.1 }, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.inOut' }, 0.15)
      .fromTo('.anneau-graduations', { rotation: -40, svgOrigin: '100 100', opacity: 0 }, { rotation: 0, svgOrigin: '100 100', opacity: 1, duration: 0.8 }, 0.15)
      .fromTo('.ouverture-nom, .ouverture-ligne', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.08 }, 0.4)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-anneau', { opacity: 0, duration: 0.25 }, 0.95);
    versObjet(tl, { a: 1.05, duree: 0.5, ouverture: 0.8, echelleMax: 9 });
    tl.fromTo(LIGNES, { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.1 }, 1.45)
      .fromTo(ANIMES, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 }, 1.6);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(LIGNES, { yPercent: 0, y: 0 });
    gsap.set(ANIMES, { y: 0, opacity: 1 });
  },
  arrivee() {
    if (!gsap) return;
    gsap.fromTo(LIGNES, { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.1, ease: 'power3.out', delay: 0.1 });
    gsap.fromTo(ANIMES, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out', delay: 0.3 });
  },
});
