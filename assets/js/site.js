/* Effets propres à Erwan Rio (direction « Plateau »). Le socle gère l'ouverture, les transitions, l'en-tête,
   le menu, les boucles, les mesures et la bibliothèque d'effets (posés par attributs dans les pages).
   Ici : l'intro (le disque « ER » devient le hublot), le hublot qui change de décor (« hublot »),
   la rangée des séries (« rangee »), le disque de l'appel final (« disque »), la bande des films (« bande »),
   les filtres et la recherche, la visionneuse, le bouton qui copie l'adresse e-mail. */
import { demarrer, etat, versObjet, quand, rafraichir, bloquerDefilement, debloquerDefilement, suivre, lacher } from './socle/index.js?v=1';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const largeEcran = () => matchMedia('(min-width: 761px)').matches;

/* ---------- Hublot : six décors, chacun révélé par un balayage circulaire, comme un plateau qui tourne ---------- */
function hublot() {
  const h = $('.hublot');
  if (!h || !gsap) return;
  const images = $$('[data-hublot]', h), textes = $$('[data-hublot-texte]');
  const anneau = $('.hublot-anneau g', h);
  const bouton = $('[data-hublot-pause]');
  if (images.length < 2) return;
  let i = 0, enPause = false, visible = true, prochain = null, enCours = null;
  /* Les images suivantes sont chargées tout de suite après l'ouverture : jamais de case vide au balayage. */
  quand('pret', () => images.forEach((f) => { const im = $('img', f); if (im) { im.loading = 'eager'; im.decode && im.decode().catch(() => {}); } }));
  const changer = () => {
    prochain = null;
    if (enPause || !visible || document.hidden) return;
    const suivant = (i + 1) % images.length;
    const a = images[i], b = images[suivant];
    b.classList.add('en-entree');
    b.style.setProperty('--balaye', '0deg');
    enCours = gsap.timeline({ onComplete: () => {
      a.classList.remove('est-active'); b.classList.add('est-active'); b.classList.remove('en-entree'); b.style.removeProperty('--balaye');
      i = suivant; enCours = null; planifier();
    } });
    enCours.to(b, { '--balaye': '361deg', duration: 1.15, ease: 'power2.inOut' }, 0);
    if (anneau) enCours.to(anneau, { rotation: '+=60', svgOrigin: '100 100', duration: 1.15, ease: 'power2.inOut' }, 0);
    textes.forEach((t, k) => t.classList.toggle('est-active', k === suivant));
  };
  let premier = true;
  const planifier = () => { if (!prochain && !enPause) { prochain = gsap.delayedCall(premier ? 2.4 : 2.6, changer); premier = false; } };
  const arreter = () => { if (prochain) { prochain.kill(); prochain = null; } };
  /* L'anneau gradué tourne lentement tant que le hublot est à l'écran (arrêté par le bouton pause). */
  const tour = $('.hublot-anneau', h) ? gsap.to($('.hublot-anneau', h), { rotation: '+=360', duration: 90, ease: 'none', repeat: -1, paused: true }) : null;
  const suivreTour = () => { if (!tour) return; if (!enPause && visible && !document.hidden && etat.pret) tour.play(); else tour.pause(); };
  new IntersectionObserver((es) => es.forEach((e) => { visible = e.isIntersecting; if (visible && etat.pret) planifier(); else arreter(); suivreTour(); })).observe(h);
  document.addEventListener('visibilitychange', () => { if (document.hidden) arreter(); else if (visible && etat.pret) planifier(); suivreTour(); });
  if (bouton) bouton.addEventListener('click', () => {
    enPause = !enPause;
    bouton.setAttribute('aria-pressed', String(enPause));
    bouton.setAttribute('aria-label', enPause ? bouton.dataset.libelleLecture : bouton.dataset.libellePause);
    if (enPause) arreter(); else planifier();
    suivreTour();
  });
  /* Le hublot entier tourne un peu avec le défilement de l'ouverture. */
  const disque = $('.hublot-disque', h);
  if (disque && window.ScrollTrigger) gsap.fromTo(disque, { rotation: 0 }, { rotation: 24, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  quand('pret', () => { planifier(); suivreTour(); });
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

/* ---------- Filtres et recherche (Films, Références) : filtres gardés dans l'adresse, aucun moment vide ---------- */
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
    const textes = items.map((it) => { const t = sansAccent(it.textContent); return { mots: t.split(/[^a-z0-9+&]+/).filter(Boolean), colle: t.replace(/[^a-z0-9]/g, '') }; });
    let filtre = 'tout';
    const correspond = (k, mots) => !mots.length || mots.every((m) => textes[k].mots.some((t) => t.startsWith(m)) || textes[k].colle.includes(m));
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
    $$('[data-effacer]', zone).forEach((b) => b.addEventListener('click', () => { if (champ) champ.value = ''; choisir('tout'); appliquer(false); champ && champ.focus(); }));
    /* Raccourcis de l'ouverture : ils choisissent l'univers et descendent jusqu'à la grille. */
    $$('[data-filtre-externe]').forEach((b) => b.addEventListener('click', () => {
      choisir(b.dataset.filtreExterne); appliquer(false);
      const cible = $('.filtres', zone) || zone;
      const h = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h')) || 70;
      window.scrollTo({ top: cible.getBoundingClientRect().top + window.scrollY - h - 16, behavior: 'instant' });
      const actif = $(`button[data-filtre="${b.dataset.filtreExterne}"]`, zone); actif && actif.focus({ preventScroll: true });
    }));
    const depart = new URLSearchParams(location.search).get(param);
    if (depart) { choisir(depart, false); appliquer(false); }
  });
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
    hublot(); rangee(); disques(); bande(); filtres(); visionneuse(); copier();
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
