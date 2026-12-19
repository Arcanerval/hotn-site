// Menu, footer et petits outils communs à toutes les pages.
// Logos des réseaux sociaux (SVG, couleur du texte)
HOTN.icon = name => '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">' + ({
  Instagram: '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.2" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.4" cy="6.6" r="1.3" fill="currentColor"/>',
  TikTok: '<path fill="currentColor" d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2.9-2.9c.3 0 .6 0 .9.1V9.1a6.3 6.3 0 1 0 5.3 6.2V8.6a7.6 7.6 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.7z"/>',
  YouTube: '<path fill="currentColor" fill-rule="evenodd" d="M21.6 7.2a2.6 2.6 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.6 2.6 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.6 2.6 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.6 2.6 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"/>'
}[name] || '') + '</svg>';
(function () {
  const D = window.HOTN, C = D.colors;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  // Langue : les pages anglaises sont dans en/ (html lang="en") et chargent js/data.en.js
  const EN = document.documentElement.lang === 'en', R = EN ? '../' : '';
  const t = (fr, en) => EN ? en : fr;
  D.EN = EN; D.t = t;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // Drapeaux du bouton de langue
  const FLAG_FR = '<svg viewBox="0 0 3 2" aria-hidden="true"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>';
  const FLAG_EN = '<svg viewBox="0 0 60 30" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><clipPath id="uk-t"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath><rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/><path d="M0,0L60,30M60,0L0,30" clip-path="url(#uk-t)" stroke="#C8102E" stroke-width="4"/><path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>';
  const PAGES = [
    ['index.html', t('Accueil', 'Home'), 'accueil'],
    ['soirees.html', t('Soirées', 'Parties'), 'soirees'],
    ['agence.html', t('Agence', 'Agency'), 'agence', 'agency'],
    ['privatiser.html', t('Privatiser', 'Privates'), 'privatiser'],
    ['communaute.html', t('Communauté', 'Community'), 'communaute'],
    ['contact.html', 'Contact', 'contact']
  ];
  const page = document.body.dataset.page || '';

  // Prochaine soirée à venir (ou en cours)
  D.next = () => D.upcoming.filter(e => Date.parse(e.end) > Date.now()).sort((a, b) => Date.parse(a.start) - Date.parse(b.start))[0];
  D.countdown = ev => {
    const now = Date.now(), start = Date.parse(ev.start), end = Date.parse(ev.end);
    if (now >= end) return { state: 'fini' };
    if (now >= start) return { state: 'en-cours' };
    let t = Math.floor((start - now) / 1000);
    const d = Math.floor(t / 86400); t -= d * 86400;
    const h = Math.floor(t / 3600); t -= h * 3600;
    const m = Math.floor(t / 60);
    return { state: 'avant', d, h, m, s: t - m * 60 };
  };
  // Remplit un bloc .count et le met à jour chaque seconde
  D.mountCountdown = (el, ev) => {
    const draw = () => {
      const c = ev ? D.countdown(ev) : { state: 'fini' };
      if (c.state === 'avant') {
        el.className = 'count';
        el.innerHTML = [['d', t('jours', 'days')], ['h', t('heures', 'hours')], ['m', 'min'], ['s', 'sec']]
          .map(([k, l]) => `<div><b>${String(c[k]).padStart(2, '0')}</b><span>${l}</span></div>`).join('');
      } else {
        el.className = 'count live';
        el.textContent = c.state === 'en-cours' ? t("C'est maintenant. Viens.", "It's happening now. Come.") : t('Prochaine date bientôt annoncée.', 'Next date coming soon.');
      }
    };
    draw(); setInterval(draw, 1000);
  };
  D.fmtDate = iso => iso.split('-').reverse().join('.');
  D.esc = esc;
  D.mail = (subject, body = '') => `mailto:${D.contact}?subject=${encodeURIComponent(subject)}${body ? '&body=' + encodeURIComponent(body) : ''}`;

  // Toutes les dates passées, thèmes + éditions, triées de la plus récente à la plus ancienne
  D.archive = () => {
    const out = [];
    D.themes.forEach(t => t.dates.forEach(d => out.push({ date: d, title: 'Heroes of the ' + t.name, sub: t.ambiance + ' · ' + t.music.join(' / '), color: t.color, href: 'soirees.html#' + t.slug })));
    D.editions.forEach(e => e.parts.forEach(p => p.dates.forEach(d => out.push({ date: d, title: p.name, sub: p.ambiance + ' · ' + p.music.join(' / '), color: e.color, href: 'edition.html?e=' + e.slug }))));
    const today = new Date().toISOString().slice(0, 10);
    return out.filter(x => x.date < today).sort((a, b) => b.date.localeCompare(a.date));
  };

  // NAV
  const nav = document.createElement('nav');
  nav.className = 'nav' + (page === 'accueil' ? '' : ' always');
  nav.id = 'nav';
  nav.setAttribute('aria-label', t('Navigation principale', 'Main navigation'));
  // Lien vers la même page dans l'autre langue
  const file = location.pathname.split('/').pop() || 'index.html';
  const other = (EN ? '../' : 'en/') + file + location.search + location.hash;
  nav.innerHTML = `<div class="wrap">
    <a class="brand" href="index.html" aria-label="${t('Heroes of the Night, accueil', 'Heroes of the Night, home')}"><img src="${R}assets/logo-sm.webp" alt="">HOTN</a>
    <ul id="navlist">${PAGES.map(([href, label, key, cls]) =>
      `<li><a href="${href}"${cls ? ` class="${cls}"` : ''}${key === page ? ' aria-current="page"' : ''}>${label}</a></li>`).join('')}
      <li class="m"><a class="btn cut" href="agenda.html"${page === 'agenda' ? ' aria-current="page"' : ''}>Agenda</a></li></ul>
    <a class="lang" href="${other}" hreflang="${EN ? 'fr' : 'en'}" lang="${EN ? 'fr' : 'en'}" aria-label="${t('English version', 'Version française')}"><span class="flag${EN ? '' : ' on'}" title="Français">${FLAG_FR}</span><span class="flag${EN ? ' on' : ''}" title="English">${FLAG_EN}</span></a>
    <button class="search-btn" type="button" aria-label="${t('Rechercher', 'Search')}" aria-expanded="false" aria-controls="search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button>
    <a class="btn cut sm cta" href="agenda.html"${page === 'agenda' ? ' aria-current="page"' : ''}>Agenda</a>
    <button class="burger" aria-expanded="false" aria-controls="navlist">Menu</button>
  </div>`;
  const skip = document.createElement('a');
  skip.className = 'skip'; skip.href = '#main'; skip.textContent = t('Aller au contenu', 'Skip to content');
  document.body.prepend(nav); document.body.prepend(skip);
  if (page === 'accueil') addEventListener('scroll', () => nav.classList.toggle('solid', scrollY > 40), { passive: true });
  $('.burger', nav).addEventListener('click', ev => {
    const o = nav.classList.toggle('open'); ev.currentTarget.setAttribute('aria-expanded', o);
    ev.currentTarget.textContent = o ? t('Fermer', 'Close') : 'Menu';
  });

  // RECHERCHE : thèmes, éditions, artistes, pages, styles de musique
  const norm = t => String(t).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const IDX = [
    ...PAGES.map(([href, label]) => ({ t: label, k: 'Page', href })),
    { t: t('Agenda · Billets', 'Agenda · Tickets'), k: 'Page', href: 'agenda.html' },
    { t: t('Booker un DJ', 'Book a DJ'), k: t('Agence', 'Agency'), href: 'agence.html#booking' },
    { t: 'Heroes Media', k: t('Studio créatif', 'Creative studio'), sub: t('Teasers, visuels, boucles VJ, packs VJ, identité, captation', 'Teasers, visuals, VJ loops, VJ packs, branding, filming'), href: 'agence.html#media' },
    { t: 'Heroes Records', k: t('Agence', 'Agency'), sub: t('Lives, sets et future maison de disques', 'Lives, sets and our future record label'), href: 'agence.html#records' },
    ...(D.talents || []).map(x => ({ t: x.name, k: x.role, href: x.slug ? 'artiste.html?a=' + x.slug : 'agence.html#organisateurs' })),
    { t: t('Demander un devis', 'Request a quote'), k: t('Privatiser', 'Privates'), href: 'privatiser.html#devis' },
    { t: 'Newsletter', k: t('Communauté', 'Community'), href: 'index.html#communaute' },
    ...D.themes.map(x => ({ t: 'Heroes of the ' + x.name, k: t('Thème', 'Theme'), sub: x.ambiance + ' · ' + x.dresscode, extra: x.music.join(' '), href: 'soirees.html#' + x.slug })),
    ...D.editions.map(e => ({ t: e.name, k: 'Special Edition', sub: e.tagline, extra: e.parts.map(p => p.name + ' ' + p.ambiance + ' ' + p.music.join(' ')).join(' '), href: 'edition.html?e=' + e.slug })),
    ...D.residents.map(r => ({ t: r.name, k: t('Artiste', 'Artist'), sub: r.role, extra: (r.styles || []).join(' '), href: 'artiste.html?a=' + r.slug })),
    ...D.formats.map(f => ({ t: f.name, k: t('Type d\'évènement', 'Event type'), sub: f.items.join(' · '), href: f.href }))
  ].map(x => ({ ...x, q: norm([x.t, x.k, x.sub, x.extra].join(' ')) }));
  const sp = document.createElement('div');
  sp.className = 'search'; sp.id = 'search'; sp.hidden = true;
  sp.innerHTML = `<div class="wrap"><input type="search" placeholder="${t('Rechercher un thème, un artiste, un style…', 'Search a theme, an artist, a style…')}" aria-label="${t('Rechercher sur le site', 'Search the site')}" autocomplete="off"><ul role="listbox"></ul></div>`;
  nav.append(sp);
  const sBtn = $('.search-btn', nav), sIn = $('input', sp), sOut = $('ul', sp);
  const openSearch = o => { sp.hidden = !o; sBtn.setAttribute('aria-expanded', o); nav.classList.toggle('searching', o); if (o) sIn.focus(); };
  sBtn.addEventListener('click', () => openSearch(sp.hidden));
  addEventListener('keydown', ev => {
    if (ev.key === 'Escape' && !sp.hidden) openSearch(false);
    if (ev.key === '/' && sp.hidden && !/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) { ev.preventDefault(); openSearch(true); }
  });
  sIn.addEventListener('input', () => {
    const words = norm(sIn.value).split(/\s+/).filter(Boolean);
    const hits = words.length ? IDX.filter(x => words.every(w => x.q.includes(w))).slice(0, 8) : [];
    sOut.innerHTML = hits.map(x => `<li><a href="${x.href}"><span class="k">${esc(x.k)}</span><b>${esc(x.t)}</b>${x.sub ? `<small>${esc(x.sub)}</small>` : ''}</a></li>`).join('')
      || (words.length ? `<li class="none">${t('Aucun résultat', 'No results')}</li>` : '');
  });
  sIn.addEventListener('keydown', ev => { if (ev.key === 'Enter') { const a = $('a', sOut); if (a) location.href = a.href; } });

  // FOOTER
  const f = document.createElement('footer');
  f.className = 'site';
  f.innerHTML = `<div class="wrap">
    <div class="cols">
      <div><a class="brand" href="index.html"><img src="${R}assets/logo-sm.webp" alt="">Heroes of the Night</a>
        <p style="margin-top:16px;max-width:40ch">${D.about}</p></div>
      <div><h4>${t('Sortir', 'Go out')}</h4><ul><li><a href="agenda.html">Agenda</a></li><li><a href="soirees.html">${t('Nos soirées', 'Our parties')}</a></li><li><a href="communaute.html#valeurs">${t('Nos valeurs', 'Our values')}</a></li></ul></div>
      <div><h4>${t('Travailler avec nous', 'Work with us')}</h4><ul><li><a href="agence.html">${t('Booker un DJ', 'Book a DJ')}</a></li><li><a href="privatiser.html">${t('Privatiser une soirée', 'Book a private party')}</a></li><li><a href="communaute.html#artistes">${t("Rejoindre l'équipe", 'Join the team')}</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:${D.contact}">${D.contact}</a></li></ul>
        <div class="soc" style="margin-top:18px">${D.socials.map(s => `<a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.name}" title="${s.name}">${D.icon(s.name)}</a>`).join('')}</div></div>
    </div>
    <div class="legal"><span>© ${new Date().getFullYear()} Heroes of the Night</span><span>${t('Safe word en soirée :', 'Safe word at our parties:')} <b style="color:var(--yellow)">Éclair</b></span></div>
  </div>`;
  document.body.append(f);

  // FOND : formes géométriques flottantes sur toute la hauteur de la page
  const SH = {
    disc: c => `<circle cx="50" cy="50" r="46" fill="${c}"/>`,
    ring: c => `<circle cx="50" cy="50" r="40" fill="none" stroke="${c}" stroke-width="10"/>`,
    arc: c => `<path d="M10 50a40 40 0 0 1 80 0" fill="none" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`,
    tri: c => `<path d="M50 6 94 90H6z" fill="${c}"/>`,
    triline: c => `<path d="M50 12 88 84H12z" fill="none" stroke="${c}" stroke-width="9" stroke-linejoin="round"/>`,
    square: c => `<rect x="14" y="14" width="72" height="72" rx="10" fill="${c}"/>`,
    dots: c => [0, 1, 2].flatMap(i => [0, 1, 2].map(j => `<circle cx="${20 + i * 30}" cy="${20 + j * 30}" r="8" fill="${c}"/>`)).join('')
  };
  // Un « écran » de formes : [forme, couleur, x %, y % de la bande, taille px, rotation, durée s]
  const BAND = [
    ['tri', 'blue', 6, 18, 74, -15, 17], ['disc', 'violet', 15, 8, 30, 0, 13], ['dots', 'yellow', 4, 62, 64, 0, 19],
    ['ring', 'magenta', 17, 44, 46, 0, 15], ['square', 'violet', 10, 82, 52, 24, 18], ['arc', 'blue', 22, 70, 58, -30, 14],
    ['triline', 'yellow', 26, 22, 40, 10, 16], ['disc', 'yellow', 29, 90, 22, 0, 12],
    ['square', 'blue', 88, 14, 58, -12, 18], ['disc', 'magenta', 80, 6, 26, 0, 12], ['ring', 'yellow', 93, 46, 52, 0, 16],
    ['tri', 'violet', 78, 34, 44, 30, 15], ['dots', 'blue', 84, 72, 60, 0, 20], ['triline', 'magenta', 92, 86, 50, -20, 17],
    ['arc', 'violet', 72, 58, 48, 40, 14], ['disc', 'blue', 70, 90, 18, 0, 11], ['square', 'yellow', 37, 4, 20, 40, 13], ['tri', 'magenta', 62, 6, 24, -8, 14]
  ];
  const ROT = ['blue', 'violet', 'yellow', 'magenta'];
  const bg = document.createElement('div');
  bg.className = 'floats'; bg.setAttribute('aria-hidden', 'true');
  document.body.prepend(bg);
  // Tout ce qui porte du contenu : aucune forme ne doit passer dessous
  const OBST = 'h1,h2,h3,h4,p,li,dt,dd,a,img,iframe,input,select,textarea,button,label,table,.cut,.pillar,.count,.label,.date,.where,.word,.chrome,.chips';
  let sig = '', raf = 0;
  const paint = () => {
    const W = document.documentElement.clientWidth, H = document.body.scrollHeight;
    if (W + 'x' + H === sig) return;
    sig = W + 'x' + H; bg.style.height = H + 'px';
    const narrow = innerWidth < 760, k = narrow ? .6 : 1, pad = 30, sy = scrollY;
    const rects = $$(OBST).filter(el => !bg.contains(el) && !el.closest('.nav')).map(el => el.getBoundingClientRect())
      .filter(r => r.width && r.height).map(r => [r.left, r.top + sy, r.right, r.bottom + sy]);
    rects.push([0, 0, W, nav.offsetHeight + 10]); // rien sous le menu en haut de page
    const free = (x, y, s) => !rects.some(([l, t, rr, bb]) => x - pad < rr && x + s + pad > l && y - pad < bb && y + s + pad > t);
    const bandH = Math.max(innerHeight, 760), n = Math.ceil(H / bandH);
    let out = '';
    // Deux passes décalées d'une demi-bande : plus de candidates, on ne garde que celles qui tombent dans le vide
    for (const off of [0, .5]) for (let b = 0; b < n; b++) BAND.forEach(([kind, c, x, y, s, r, d], i) => {
      const m = (b + off * 2) % 2; // miroir horizontal une fois sur deux, pour éviter l'effet papier peint
      const xx = m ? 100 - x - 3 : x, col = C[b || off ? ROT[(ROT.indexOf(c) + b + off * 4 + 1) % 4] : c];
      const top = (b + off) * bandH + y / 100 * bandH, j = b * 18 + i + off * 9, sz = s * k;
      if (off && page === 'accueil' && top < bandH) return; // l'écran d'accueil garde sa composition
      const px = xx / 100 * W;
      if (top + sz > H || !free(px, top, sz)) return;
      rects.push([px, top, px + sz, top + sz]); // pas de formes empilées
      out += `<svg viewBox="0 0 100 100" style="--x:${xx}%;--y:${top | 0}px;--s:${s}px;--r:${r + b * 17}deg;--d:${d}s;--dl:-${(j * 1.3) % 20}s;--dx:${j % 2 ? 16 : -14}px;--dy:${j % 3 ? -20 : 18}px;--c:${col};--o:${top < bandH ? .85 : .7}">${SH[kind](col)}</svg>`;
    });
    bg.innerHTML = out;
  };
  const schedule = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(paint); };
  new ResizeObserver(schedule).observe(document.body);
  addEventListener('load', () => { sig = ''; schedule(); });
  document.fonts && document.fonts.ready.then(() => { sig = ''; schedule(); });

  // Inscription newsletter (simulée tant qu'aucun outil e-mail n'est branché)
  $$('form[data-newsletter]').forEach(form => form.addEventListener('submit', ev => {
    ev.preventDefault();
    const v = $('input[type=email]', form).value.trim(), msg = $('.msg', form);
    msg.textContent = /.+@.+\..+/.test(v) ? t('Maquette : inscription simulée, à brancher sur votre outil e-mail.', 'Mock-up: sign-up simulated, not yet connected to an email tool.') : t('Il manque un e-mail valide, du type hero@exemple.fr.', 'Please enter a valid email, like hero@example.com.');
  }));

  // Formulaires qui préparent un e-mail complet (pas de serveur nécessaire)
  $$('form[data-mailto]').forEach(form => form.addEventListener('submit', ev => {
    ev.preventDefault();
    const msg = $('.msg', form);
    const missing = $$('[required]', form).filter(i => !i.value.trim());
    if (missing.length) { msg.textContent = t('Il manque : ', 'Missing: ') + missing.map(i => $(`label[for="${i.id}"]`, form).firstChild.textContent.trim().toLowerCase()).join(', ') + '.'; missing[0].focus(); return; }
    const lines = $$('input,select,textarea', form).filter(i => i.value.trim())
      .map(i => `${$(`label[for="${i.id}"]`, form).firstChild.textContent.trim()}${t(' : ', ': ')}${i.value.trim()}`);
    const subj = form.dataset.mailto + (form.subject && form.subject.value ? ' · ' + form.subject.value : '');
    location.href = D.mail(subj, lines.join('\n'));
    msg.textContent = t('Votre messagerie s\'ouvre avec le message prêt. Il ne reste qu\'à l\'envoyer.', 'Your email app opens with the message ready. You just have to send it.');
  }));

  // Couleurs des boutons : celle de la carte qui les contient, sinon jaune / bleu / violet tirés au hasard à chaque chargement
  // (deux boutons voisins n'ont jamais la même couleur)
  // (le bouton Agenda du menu reste jaune). Pour forcer une couleur : ajouter la classe c-yellow, c-blue, c-violet ou c-magenta.
  const HEX = Object.fromEntries(Object.entries(C).map(([k, v]) => [v.toLowerCase(), k]));
  const CYCLE = ['yellow', 'blue', 'violet'].sort(() => Math.random() - .5);
  const ctxColor = el => {
    const box = el.parentElement && el.parentElement.closest('[style*="--c:"],[style*="--edge:"]');
    if (!box || box.matches('header, .page-head')) return null; // les en-têtes de page alternent
    const m = box.getAttribute('style').match(/--(?:c|edge):\s*(?:var\(--(\w+)\)|(#[0-9a-f]{6}))/i);
    const name = m && (m[1] || HEX[(m[2] || '').toLowerCase()]);
    return C[name] ? name : null;
  };
  const off = Array.from({ length: 50 }, () => Math.floor(Math.random() * 3));
  D.colorButtons = () => $$('main > header, main > section, main > div').forEach((sec, i) =>
    $$('.btn', sec).filter(b => !/\bc-\w/.test(b.className)).forEach((b, j) => b.classList.add('c-' + (ctxColor(b) || CYCLE[(i + j + off[i]) % 3]))));
  document.addEventListener('DOMContentLoaded', D.colorButtons);

  // Apparitions au scroll
  const io = new IntersectionObserver(es => es.forEach(x => x.isIntersecting && (x.target.classList.add('in'), io.unobserve(x.target))), { threshold: .12 });
  D.observe = () => $$('.reveal:not(.in)').forEach(el => io.observe(el));
  document.addEventListener('DOMContentLoaded', D.observe);
})();

// Album photo : carrousel (Communauté), grille complète (photos.html) et visionneuse partagée
(function () {
  const D = window.HOTN, t = D.t, R = D.EN ? '../' : '';
  const src = f => R + 'assets/album/' + f;
  const alt = i => t('Photo de soirée Heroes of the Night ', 'Heroes of the Night party photo ') + (i + 1);
  let lb, img, cur = 0;
  const show = i => { cur = (i + D.album.length) % D.album.length; img.src = src(D.album[cur]); img.alt = alt(cur); };
  const close = () => { lb.hidden = true; document.body.style.overflow = ''; };
  const open = i => {
    if (!lb) {
      lb = document.createElement('div');
      lb.className = 'lightbox'; lb.hidden = true;
      lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Photo');
      lb.innerHTML = `<button class="lb-close" type="button" aria-label="${t('Fermer', 'Close')}">×</button>
        <button class="lb-prev" type="button" aria-label="${t('Photo précédente', 'Previous photo')}">‹</button><img alt="">
        <button class="lb-next" type="button" aria-label="${t('Photo suivante', 'Next photo')}">›</button>`;
      document.body.append(lb);
      img = lb.querySelector('img');
      lb.querySelector('.lb-close').onclick = close;
      lb.querySelector('.lb-prev').onclick = () => show(cur - 1);
      lb.querySelector('.lb-next').onclick = () => show(cur + 1);
      lb.addEventListener('click', ev => { if (ev.target === lb) close(); });
      addEventListener('keydown', ev => { if (lb.hidden) return; if (ev.key === 'Escape') close(); if (ev.key === 'ArrowLeft') show(cur - 1); if (ev.key === 'ArrowRight') show(cur + 1); });
    }
    show(i); lb.hidden = false; document.body.style.overflow = 'hidden'; lb.querySelector('.lb-close').focus();
  };
  const shots = (list, cls) => list.map((f, i) => `<button type="button" class="${cls}" data-i="${i}"><img src="${src(f)}" alt="${alt(i)}" loading="lazy"></button>`).join('');
  const bind = root => root.addEventListener('click', ev => { const b = ev.target.closest('[data-i]'); if (b) open(+b.dataset.i); });

  // Carrousel horizontal : les premières photos, flèches + glisser au doigt / à la molette
  D.mountCarousel = (root, n = 16) => {
    root.innerHTML = `<div class="car-track" tabindex="0" aria-label="${t('Photos de soirées, faire défiler', 'Party photos, scroll')}">${shots(D.album.slice(0, n), 'car-shot')}</div>
      <button class="car-btn prev" type="button" aria-label="${t('Photos précédentes', 'Previous photos')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4 7 12l8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"/></svg></button>
      <button class="car-btn next" type="button" aria-label="${t('Photos suivantes', 'Next photos')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 4 8 8-8 8" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="square"/></svg></button>`;
    const track = root.querySelector('.car-track'), prev = root.querySelector('.prev'), next = root.querySelector('.next');
    const step = dir => track.scrollBy({ left: dir * track.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    prev.onclick = () => step(-1); next.onclick = () => step(1);
    const sync = () => { prev.disabled = track.scrollLeft < 8; next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8; };
    track.addEventListener('scroll', sync, { passive: true }); addEventListener('resize', sync); sync();
    // Glisser à la souris (au doigt, le défilement natif suffit) ; un glisser n'ouvre pas la photo
    let x0 = 0, s0 = 0, drag = false, moved = false;
    track.addEventListener('pointerdown', ev => {
      if (ev.pointerType !== 'mouse' || ev.button !== 0) return;
      drag = true; moved = false; x0 = ev.clientX; s0 = track.scrollLeft;
    });
    addEventListener('pointermove', ev => {
      if (!drag) return;
      const dx = ev.clientX - x0;
      if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add('dragging'); }
      if (moved) { track.scrollLeft = s0 - dx; ev.preventDefault(); }
    });
    addEventListener('pointerup', () => {
      if (!drag) return; drag = false;
      if (moved) { track.classList.remove('dragging'); const w = track.querySelector('.car-shot').offsetWidth + 12; track.scrollTo({ left: Math.round(track.scrollLeft / w) * w, behavior: 'smooth' }); }
    });
    track.addEventListener('click', ev => { if (moved) { ev.stopPropagation(); ev.preventDefault(); moved = false; } }, true);
    track.addEventListener('dragstart', ev => ev.preventDefault());
    bind(track);
  };
  // Grille de toutes les photos
  D.mountAlbum = root => { root.innerHTML = shots(D.album, 'shot'); bind(root); };
})();

// Affiche cliquable : avec une vidéo (assets/aftermovies/), elle ouvre l'aftermovie en grand sur le site ;
// avec seulement un lien Instagram ou YouTube, elle l'ouvre dans un nouvel onglet.
(function () {
  const D = window.HOTN, t = D.t, R = D.EN ? '../' : '';
  const PLAY = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="currentColor" d="M7 4.5v15l12.5-7.5z"/></svg>';
  const tag = `<span class="am-tag" aria-hidden="true">${PLAY}Aftermovie</span>`;
  D.poster = (imgHtml, item, name) => {
    const url = item && item.aftermovie, video = item && item.video;
    const yt = url && (url.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/) || [])[1];
    if (yt && !video) return `<button type="button" class="aftermovie" data-yt="${yt}" data-src="${url}" data-name="${D.esc(name)}" aria-label="${D.esc(t(`Voir l'aftermovie de ${name}`, `Watch the ${name} aftermovie`))}">${imgHtml}${tag}</button>`;
    if (video) return `<button type="button" class="aftermovie" data-video="${R + video}" data-src="${url || ''}" data-name="${D.esc(name)}" aria-label="${D.esc(t(`Voir l'aftermovie de ${name}`, `Watch the ${name} aftermovie`))}">${imgHtml}${tag}</button>`;
    if (!url) return imgHtml;
    const where = /instagram\.com/.test(url) ? 'Instagram' : /youtu\.?be/.test(url) ? 'YouTube' : '';
    const label = t(`Voir l'aftermovie de ${name}`, `Watch the ${name} aftermovie`) + (where ? ` (${where})` : '');
    return `<a class="aftermovie" href="${url}" target="_blank" rel="noopener" aria-label="${D.esc(label)}">${imgHtml}${tag}</a>`;
  };
  // Lecteur plein écran
  let box, vid, frame, link, title, back;
  const close = () => { if (!box || box.hidden) return; vid.pause(); vid.removeAttribute('src'); vid.load(); frame.removeAttribute('src'); box.hidden = true; document.body.style.overflow = ''; back && back.focus(); };
  const open = btn => {
    if (!box) {
      box = document.createElement('div');
      box.className = 'vbox'; box.hidden = true;
      box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true');
      box.innerHTML = `<button class="lb-close" type="button" aria-label="${t('Fermer', 'Close')}">×</button>
        <figure><video controls playsinline preload="auto"></video><iframe title="Aftermovie" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen hidden></iframe>
        <figcaption><b></b><a target="_blank" rel="noopener">${t('Voir sur Instagram', 'See it on Instagram')}</a></figcaption></figure>`;
      document.body.append(box);
      vid = box.querySelector('video'); frame = box.querySelector('iframe'); link = box.querySelector('figcaption a'); title = box.querySelector('figcaption b');
      box.querySelector('.lb-close').onclick = close;
      box.addEventListener('click', ev => { if (ev.target === box) close(); });
      addEventListener('keydown', ev => { if (ev.key === 'Escape') close(); });
    }
    back = btn;
    title.textContent = 'Aftermovie · ' + btn.dataset.name;
    box.setAttribute('aria-label', title.textContent);
    link.hidden = !btn.dataset.src; if (btn.dataset.src) { link.href = btn.dataset.src; link.textContent = /youtu\.?be/.test(btn.dataset.src) ? t('Voir sur YouTube', 'See it on YouTube') : t('Voir sur Instagram', 'See it on Instagram'); }
    const yt = btn.dataset.yt;
    vid.hidden = !!yt; frame.hidden = !yt;
    if (yt) frame.src = `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;
    else vid.src = btn.dataset.video;
    box.hidden = false; document.body.style.overflow = 'hidden';
    if (!yt) vid.play().catch(() => {});
    box.querySelector('.lb-close').focus();
  };
  document.addEventListener('click', ev => { const b = ev.target.closest('button.aftermovie'); if (b) open(b); });
})();

// Propositions de fonds : ?fond=0…5 dans l'adresse, mémorisé ; ?fond=off retire le sélecteur
(function () {
  const t = HOTN.t, K = 'hotn-fond', q = new URLSearchParams(location.search).get('fond');
  if (q === 'off') localStorage.removeItem(K); else if (q != null && /^[0-5]$/.test(q)) localStorage.setItem(K, q);
  const cur = localStorage.getItem(K);
  if (cur == null) return;
  const names = [t('Actuel', 'Current'), t('Grille', 'Grid'), t('Trame', 'Halftone'), t('Éclairs', 'Bolts'), t('Faisceaux', 'Beams'), t('Formes + grille', 'Shapes + grid')];
  const set = v => { document.documentElement.dataset.fond = v; localStorage.setItem(K, v); pick.querySelectorAll('[data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); pick.querySelector('span').textContent = t('Fond', 'Background') + ' · ' + names[v]; };
  const pick = document.createElement('div');
  pick.className = 'fond-pick'; pick.setAttribute('role', 'group'); pick.setAttribute('aria-label', t('Choix du fond', 'Background choice'));
  pick.innerHTML = `<span>${t('Fond', 'Background')}</span>` + names.map((n, i) => `<button type="button" data-v="${i}" title="${n}">${i || '0'}</button>`).join('') + `<button type="button" class="x" aria-label="${t('Fermer le sélecteur', 'Close the picker')}">×</button>`;
  pick.addEventListener('click', ev => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.classList.contains('x')) { localStorage.removeItem(K); delete document.documentElement.dataset.fond; pick.remove(); return; }
    set(b.dataset.v);
  });
  document.body.append(pick); set(cur);
})();
