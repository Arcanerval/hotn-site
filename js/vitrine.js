// Mise en scène du site (style « vitrine »). Les textes et le choix des photos sont dans js/data.js.
(() => {
  const D = HOTN, C = D.colors, esc = D.esc, t = D.t, R = D.EN ? '../' : '';
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ANIM = R + 'assets/anim/', V = D.visuels, COLS = ['blue', 'violet', 'yellow', 'magenta'];
  const al = n => `${R}assets/album/hotn-${n}.webp`;
  // Vignette légère d'une affiche (assets/soirees/mini/, créée par i18n/build_en.py) ; l'affiche entière si elle manque
  D.mini = src => `src="${src.replace('soirees/', 'soirees/mini/')}" onerror="this.onerror=null;this.src='${src}'"`;
  const pillar = k => D.pillars.find(p => p.key === k);

  /* ---------- Cadrage : garde le visage au centre, quelle que soit la forme du cadre ---------- */
  // <img data-f="x,y"> : position du visage en % de la photo
  const bw0 = i => i.parentElement.offsetWidth, bh0 = i => i.parentElement.offsetHeight;
  const aim = img => {
    const [fx, fy] = img.dataset.f.split(',').map(Number), bw = img.offsetWidth, bh = img.offsetHeight;
    const iw = +img.getAttribute('width') || img.naturalWidth, ih = +img.getAttribute('height') || img.naturalHeight;
    if (!bw || !bh || !iw || !ih) return;
    const lame = img.closest('.blade');
    if (lame) { // lame en biais : on zoome un peu s'il le faut pour que le visage reste dans la bande visible
      const ax = parseFloat(getComputedStyle(lame).getPropertyValue('--ax')) || .5, cover = Math.max(bw0(img) / iw, bh0(img) / ih);
      const W = bw0(img), H = bh0(img), x = W / 2 + (ax - .5) * lame.offsetWidth, need = Math.max(x / (fx / 100 * iw), (W - x) / ((1 - fx / 100) * iw));
      const s = Math.min(Math.max(cover, need), cover * 1.45), put = (f, full, box, at) => -Math.min(Math.max(f / 100 * full - at, 0), full - box);
      Object.assign(img.style, { inset: 'auto', width: iw * s + 'px', height: ih * s + 'px', left: put(fx, iw * s, W, x) + 'px', top: put(fy, ih * s, H, H * .42) + 'px' });
      return;
    }
    const s = Math.max(bw / iw, bh / ih), pos = (f, full, box, at) => -Math.min(Math.max(f / 100 * full - at * box, 0), full - box);
    img.style.objectPosition = `${pos(fx, iw * s, bw, .5)}px ${pos(fy, ih * s, bh, .4)}px`;
  };
  const ro = new ResizeObserver(es => es.forEach(x => aim(x.target.matches('img') ? x.target : x.target.firstElementChild)));
  const aimAll = (root = document) => $$('img[data-f]', root).forEach(i => {
    if (i.dataset.ok) return; i.dataset.ok = 1; aim(i); ro.observe(i.closest('.blade') ? i.parentElement : i);
    if (!i.getAttribute('width')) i.addEventListener('load', () => aim(i), { once: true });
  });
  const pic = (n, alt = '', lazy = true) => { const z = D.size('assets/album/hotn-' + n + '.webp'); return `<img src="${al(n)}" alt="${alt}"${z ? ` width="${z[0]}" height="${z[1]}"` : ''} data-f="${D.visage[n] || '50,35'}"${lazy ? ' loading="lazy"' : ''}>`; };
  const face = r => `data-f="${r.visage || '50,25'}"`;
  const blade = (n, i, c) => {
    const r = [...D.residents, ...D.talents].find(x => x.slug === n);
    return `<div class="blade b${i}" style="--c:${C[c]}"><div>${r ? `<img src="${r.photo}" alt="" ${face(r)}>` : pic(n, '', false)}</div></div>`;
  };

  // Réduit un titre pour que son mot le plus long tienne dans la largeur
  const fit = h => {
    if (!h) return; h.style.fontSize = '';
    const max = parseFloat(getComputedStyle(h).fontSize), w = h.clientWidth;
    if (w && h.scrollWidth > w + 1) h.style.fontSize = Math.floor(max * w / h.scrollWidth) + 'px';
  };
  const fits = new Set();
  D.fit = h => { if (!h) return; fits.add(h); fit(h); };
  const refit = () => fits.forEach(h => h.isConnected ? fit(h) : fits.delete(h));
  addEventListener('resize', refit); document.fonts && document.fonts.ready.then(refit);

  // Pose un nouveau visuel par-dessus l'ancien, qui part une fois recouvert : un clic en pleine animation repart de ce qui est à l'écran
  const lay = (box, html, still) => {
    const el = document.createElement('div'); el.className = 'layer'; el.innerHTML = html; box.append(el);
    const clean = () => { while (el.previousElementSibling && el.previousElementSibling.classList.contains('layer')) el.previousElementSibling.remove(); };
    aimAll(el);
    if (calm || still) return clean(), el;
    el.animate([{ clipPath: 'polygon(0 0,0 0,-40% 100%,0 100%)' }, { clipPath: 'polygon(0 0,140% 0,100% 100%,0 100%)' }], { duration: 620, easing: 'cubic-bezier(.16,1,.3,1)' }).finished.then(clean, () => {});
    return el;
  };
  // Flèches du clavier dans un groupe de boutons
  const keys = (root, n, get, pick) => root.addEventListener('keydown', ev => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[ev.key]; if (!d) return;
    ev.preventDefault(); const i = (get() + d + n) % n; pick(i); $(`[data-i="${i}"]`, root).focus({ preventScroll: true });
  });
  // Vidéos d'ambiance : lues seulement quand elles sont à l'écran
  const vio = new IntersectionObserver(es => es.forEach(x => {
    const b = x.target; if (x.isIntersecting) b.dataset.on = 1; else delete b.dataset.on;
    $$('video', b).forEach(v => x.isIntersecting && !calm ? v.play().catch(() => {}) : v.pause());
  }), { threshold: .15 });
  const play = box => { const v = $('.layer:last-child video', box); if (v && box.closest('[data-on]') && !calm) v.play().catch(() => {}); };
  const watch = sel => $$(sel).forEach(b => vio.observe(b));
  const VJ = { 'CØDEX': 'codex', 'D-FREK': 'd-frek', 'EL DESPERADO': 'el-desperado', 'FARFACID': 'farfacid', 'NOZYTRIP': 'nozytrip', "ORGAN'": 'organ', 'SKEPTX': 'skeptx' };
  const vj = name => VJ[name] ? `<video src="${ANIM}vj-${VJ[name]}.mp4" poster="${ANIM}vj-${VJ[name]}.webp" muted loop playsinline preload="none"></video>` : '';
  D.watch = watch; D.vj = vj; D.aim = aimAll;

  // Photos cliquables : on part de l'album complet pour garder la visionneuse, on ne garde que la sélection
  const album = (root, keep) => {
    D.mountAlbum(root);
    const by = Object.fromEntries($$('.shot', root).map(b => [D.album[b.dataset.i].match(/\d+/)[0], b]));
    root.replaceChildren(...keep.map(n => by[n]).filter(Boolean));
  };

  /* ---------- Tirage des photos : au hasard à chaque visite ---------- */
  // Pas deux fois la même photo dans une page ; celles de la visite d'avant au même endroit ne reviennent que s'il n'y a plus le choix
  const mix = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  let past = {}; try { past = JSON.parse(localStorage.getItem('hotn-photos')) || {}; } catch (e) {}
  const used = new Set(), num = f => f.match(/\d+/)[0];
  const draw = (key, n) => {
    const old = past[key] || [], free = V[key].filter(x => !used.has(x));
    const out = [...mix(free.filter(x => !old.includes(x))), ...mix(free.filter(x => old.includes(x)))].slice(0, n);
    out.forEach(x => used.add(x)); past[key] = out;
    try { localStorage.setItem('hotn-photos', JSON.stringify(past)); } catch (e) {}
    return out;
  };
  // Haut de la page Agence : seulement des gens de l'agence, un seul par groupe pour ne pas voir deux fois la même tête
  const crew = n => {
    const old = past.agence || [], all = [...D.residents, ...D.talents], seen = new Set();
    const out = [...mix(all.filter(r => !old.includes(r.slug))), ...mix(all.filter(r => old.includes(r.slug)))]
      .filter(r => { const g = r.group || r.slug; return !seen.has(g) && seen.add(g); }).slice(0, n).map(r => r.slug);
    past.agence = out; try { localStorage.setItem('hotn-photos', JSON.stringify(past)); } catch (e) {}
    return mix(out);
  };
  // Album et carrousel dans un ordre nouveau à chaque visite, le noir et blanc jamais dans les 16 premières
  { const a = mix(D.album), c = a.filter(f => V.mur.includes(num(f))).slice(0, 16); D.album = [...c, ...a.filter(f => !c.includes(f))]; }

  /* ---------- En-têtes des pages : trois lames de photos ---------- */
  D.headBlades = key => {
    const h = $('main > header');
    h.insertAdjacentHTML('afterbegin', `<div class="blades" aria-hidden="true">${(key === 'agence' ? crew(3) : draw('haut', 3)).map((n, i) => blade(n, i, COLS[(COLS.indexOf(h.dataset.c || 'violet') + i) % 4])).join('')}</div>`);
    aimAll(h); D.fit($('h1', h));
  };

  /* ---------- Sélection d'artiste ---------- */
  D.mountArtists = (big, grid, list, bookHref) => {
    let cur = -1;
    grid.innerHTML = list.map((r, i) => `<button type="button" data-i="${i}" aria-pressed="false" style="--c:${C[r.color]}"><img src="${r.photo}" alt="" loading="lazy" ${face(r)}><span>${esc(r.name)}</span></button>`).join('');
    const pick = i => {
      if (i === cur) return; const r = list[i], first = cur < 0; cur = i;
      const el = lay(big, `<img src="${r.photo}" alt="${esc(r.name)}" ${face(r)}${first ? ' loading="lazy"' : ''}><div class="card"><h3>${esc(r.name)}</h3><p>${[r.role, ...(r.styles || [])].map(x => `<b>${esc(x)}</b>`).join('')}</p>
        <p class="go"><a class="btn cut c-${r.color}" href="${bookHref(r)}" data-book="${esc(r.name)}">${t('Booker', 'Book')}</a><a class="btn ghost cut c-${r.color}" href="artiste.html?a=${r.slug}">${t('Voir la fiche', 'View profile')}</a></p></div>`, first);
      big.style.setProperty('--c', C[r.color]); D.fit($('h3', el));
      [...grid.children].forEach((b, j) => b.setAttribute('aria-pressed', j === i));
    };
    grid.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) pick(+b.dataset.i); });
    keys(grid, list.length, () => cur, pick); pick(Math.floor(Math.random() * list.length)); aimAll(grid);
  };

  /* ---------- Accueil ---------- */
  D.homeTop = () => {
    const col = ['blue', 'violet', 'yellow', 'magenta', 'blue', 'yellow'];
    $('#blades').innerHTML = draw('haut', 6).map((n, i) => blade(n, i, col[i])).join('');
    aimAll($('#blades'));
    const e = D.next();
    $('#date').textContent = e ? e.dateLabel : t('Bientôt', 'Soon');
    $('#where').textContent = e ? `${e.title} · ${e.venue}, ${e.city} · ${e.hours}` : t('Dates à consulter dans notre Agenda', 'Dates available in our Agenda');
    $('#tix').textContent = e ? t('Billets', 'Tickets') : 'Agenda';
    if (e) { $('#tix').href = e.ticketsUrl; D.mountCountdown($('#count'), e); } else $('#count').remove();
  };

  D.home = () => {
    const e = D.next();
    /* Thèmes : on choisit une soirée, toute la scène change */
    const pt = pillar('themes'), T = D.themes, rail = $('#rail'), stage = $('#stage');
    const CLIPS = ['pyjamas', 'angels-demons', 'fluo-rave', 'peace', 'jungle', 'love', 'pirates'];
    $('#themes-h').textContent = pt.title; $('#themesTxt').innerHTML = pt.html;
    rail.innerHTML = T.map((x, i) => `<button type="button" data-i="${i}" aria-pressed="false"><img ${D.mini(x.img)} width="720" height="900" alt="" loading="lazy"><span>${esc(x.name)}</span></button>`).join('');
    let cur = -1;
    const pick = i => {
      if (i === cur) return;
      const x = T[i], first = cur < 0, b = rail.children[i], clip = CLIPS.includes(x.slug); cur = i;
      stage.style.setProperty('--c', C[x.color]); stage.classList.toggle('noclip', !clip);
      $('#stName').textContent = x.name; D.fit($('#stName'));
      $('#stInfo').innerHTML = [[t('Ambiance', 'Atmosphere'), x.ambiance], [t('Musique', 'Music'), x.music.join(', ')], [t('Dresscode', 'Dress code'), x.dresscode]].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('');
      $('#stAct').innerHTML = (x.aftermovie || x.video ? D.poster('', x, 'Heroes of the ' + x.name) : '') + `<a class="lnk" href="soirees.html#${x.slug}">${t('Voir la fiche', 'View details')}</a>`;
      lay($('#stPoster'), `<img src="${x.img}" width="720" height="900" alt="${esc(t('Affiche : Heroes of the ', 'Poster: Heroes of the ') + x.name)}"${first ? ' loading="lazy"' : ''}>`, first);
      lay($('#stClip'), clip ? `<video src="${ANIM}clip-${x.slug}.mp4" muted loop playsinline preload="${calm ? 'metadata' : 'none'}" aria-hidden="true"></video>` : '', first); play($('#stClip'));
      $$('button', rail).forEach((y, j) => y.setAttribute('aria-pressed', j === i));
      if (!first) rail.scrollTo({ left: b.offsetLeft - (rail.clientWidth - b.offsetWidth) / 2, behavior: calm ? 'auto' : 'smooth' });
    };
    rail.addEventListener('click', ev => { const b = ev.target.closest('button'); if (b) pick(+b.dataset.i); });
    keys(rail, T.length, () => cur, pick); pick(0);

    /* Dernière soirée, ou line-up de la prochaine : chaque nom allume le visuel de l'artiste */
    const s = e || D.upcoming.slice().sort((a, b) => Date.parse(b.start) - Date.parse(a.start))[0];
    if (s) {
      $('#lastT').textContent = s.title;
      $('#lastM').textContent = `${e ? 'Line-up' : t('Dernière soirée', 'Last party')} · ${s.dateLabel} · ${s.city} · ${s.hours}`;
      $('#aff').innerHTML = D.poster(`<img src="${s.poster}" width="720" height="1280" alt="${esc(`${t('Affiche : ', 'Poster: ')}${s.title}, ${s.dateLabel}`)}" loading="lazy">`, s, s.title);
      $('#lu').innerHTML = s.lineup.map((a, i) => `<li><button type="button" data-i="${i}" aria-pressed="false">${esc(a.name)}${a.live ? '<i>Live</i>' : ''}</button></li>`).join('');
      const scr = $('#screen'); let on = -1;
      const show = i => {
        if (i === on) return; on = i;
        $$('#lu button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
        const v = vj(s.lineup[i].name); if (v) { lay(scr, v, true); play(scr); }
      };
      if (s.lineup.length) show(0);
      if (!s.lineup.some(a => VJ[a.name])) { scr.remove(); $('.board').classList.add('noscreen'); }
      $$('#lu button').forEach((b, i) => { b.addEventListener('pointerenter', ev => ev.pointerType === 'mouse' && show(i)); b.addEventListener('focus', () => show(i)); b.addEventListener('click', () => show(i)); });
    } else $('#prochaine').remove();

    const pm = pillar('music');
    $('#musicPic').innerHTML = pic(draw('musique', 1)[0], t('DJ en set', 'DJ playing a set'));
    $('#musicTxt').innerHTML = `<h2>${pm.title}</h2><p class="genres">${pm.short}</p>${pm.html}`;

    /* Types d'évènements : panneaux qui s'empilent */
    const PIC = [pic(draw('privates', 1)[0]), pic(draw('parties', 1)[0]), `<video src="${ANIM}clip-copacabana.mp4" poster="${ANIM}clip-copacabana.webp" muted loop playsinline preload="none" aria-hidden="true"></video>`];
    $('#stack').innerHTML = D.formats.map((f, i) => `<article class="ty cut" style="--c:${C[f.color]};--i:${i}">
      <div class="in"><h3>${f.name}</h3><ul>${f.items.map(x => `<li>${x}</li>`).join('')}</ul>
      <p class="go"><span>${f.note}</span><a class="btn cut c-${f.color}" href="${f.href}">${f.cta}</a></p></div>
      <div class="pic">${PIC[i]}</div></article>`).join('');

    const pv = pillar('values');
    $('#valT').textContent = pv.title; $('#valTxt').innerHTML = `<p class="short">${pv.short}</p>` + pv.html;
    album($('#heroes'), draw('heros', 8));
    $$('#heroes .shot').forEach(b => b.style.setProperty('--x', (D.visage[D.album[b.dataset.i].match(/\d+/)[0]] || [50])[0]));

    D.mountArtists($('#artBig'), $('#artGrid'), [...D.residents, ...D.talents], r => `artiste.html?a=${r.slug}#booking`);

    const pc = pillar('community'), wall = $('#wall');
    $('#comT').textContent = pc.title; $('#comTxt').innerHTML = pc.html;
    const mur = draw('mur', 20);
    wall.innerHTML = '<div class="row"></div><div class="row"></div>';
    [mur.slice(0, 10), mur.slice(10)].forEach((r, i) => album(wall.children[i], r));
    aimAll(); watch('#stage, #screen, .ty .pic');

    if (calm) return;
    const hero = $('.px-hero'), logo = $('#logo3d');
    hero.addEventListener('pointermove', ev => {
      if (ev.pointerType !== 'mouse') return;
      logo.style.transform = `rotateY(${(ev.clientX / innerWidth - .5) * 20}deg) rotateX(${-(ev.clientY / innerHeight - .5) * 12}deg)`;
    });
    hero.addEventListener('pointerleave', () => { logo.style.transform = ''; });
    /* Défilement : les lames coulissent, les deux rangées de photos se croisent */
    const blades = $$('#blades .blade > div'), rows = $$('.row', wall); let tick = 0;
    const move = () => {
      tick = 0; const y = scrollY, h = innerHeight;
      if (y < h * 1.1) blades.forEach((b, i) => { b.style.translate = `0 ${(i % 2 ? 1 : -1) * y * .16}px`; });
      const r = wall.getBoundingClientRect();
      if (r.top < h && r.bottom > 0) {
        const p = (h - r.top) / (h + r.height);
        rows.forEach((el, i) => { const span = Math.max(0, el.scrollWidth - wall.clientWidth); el.style.translate = `${-span * (i ? 1 - p : p)}px 0`; });
      }
    };
    if (matchMedia('(hover:hover)').matches) wall.classList.add('drift');
    addEventListener('scroll', () => { if (!tick) tick = requestAnimationFrame(move); }, { passive: true });
    move();
  };
})();
