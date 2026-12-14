/* =====================================================================
   main.js - builds the page from js/content.js and runs the motion.
   You do not need to edit this file to update content.
   Smooth scrolling uses Lenis (loaded from a CDN). If it fails to load,
   the page falls back to normal scrolling and everything still works.
   ===================================================================== */
(() => {
  'use strict';

  const S = window.SITE;
  const root = document.documentElement;
  if (!S) { root.classList.remove('anim', 'loading'); return; }

  /* Content validation - runs before rendering to catch typos/missing fields */
  function validateContent() {
    const errors = [];
    // Required top-level fields
    ['name', 'role', 'status', 'location', 'tagline', 'email', 'github', 'linkedin', 'resume'].forEach(f => {
      if (!S[f]) errors.push(`Missing required field: ${f}`);
    });
    // Projects validation
    if (Array.isArray(S.projects)) {
      S.projects.forEach((p, i) => {
        const prefix = `projects[${i}] (${p.id || 'no-id'})`;
        ['id', 'title', 'tagline', 'event', 'art', 'stack', 'summary', 'bullets', 'links'].forEach(f => {
          if (!(f in p)) errors.push(`${prefix}: missing field "${f}"`);
        });
        if (p.links && (p.links.live === undefined || p.links.github === undefined)) {
          errors.push(`${prefix}: links must have "live" and "github" (empty string to hide)`);
        }
        if (p.metrics && !Array.isArray(p.metrics)) errors.push(`${prefix}: metrics must be an array`);
        if (!['graph', 'bars', 'chat', 'orbit'].includes(p.art)) {
          errors.push(`${prefix}: art must be one of: graph, bars, chat, orbit`);
        }
      });
    } else {
      errors.push('projects must be an array');
    }
    // Skills validation
    if (Array.isArray(S.skills)) {
      S.skills.forEach((g, i) => {
        if (!g.group || !Array.isArray(g.items)) errors.push(`skills[${i}]: must have "group" string and "items" array`);
      });
    }
    // Hackathons validation
    if (Array.isArray(S.hackathons)) {
      S.hackathons.forEach((h, i) => {
        ['date', 'title', 'org', 'note'].forEach(f => { if (!h[f]) errors.push(`hackathons[${i}]: missing "${f}"`); });
      });
    }
    // Certificates validation
    if (Array.isArray(S.certificates)) {
      S.certificates.forEach((c, i) => {
        ['title', 'issuer', 'date'].forEach(f => { if (!c[f]) errors.push(`certificates[${i}]: missing "${f}"`); });
      });
    }
    // Education validation
    if (Array.isArray(S.education)) {
      S.education.forEach((e, i) => {
        ['period', 'school', 'place', 'degree', 'grade'].forEach(f => { if (!e[f]) errors.push(`education[${i}]: missing "${f}"`); });
      });
    }
    // About validation
    if (S.about && Array.isArray(S.about.paragraphs)) {
      if (S.about.paragraphs.length === 0) errors.push('about.paragraphs must have at least one paragraph');
    } else {
      errors.push('about.paragraphs must be an array');
    }
    // Nav validation
    if (Array.isArray(S.nav)) {
      S.nav.forEach((n, i) => { if (!n.label || !n.target) errors.push(`nav[${i}]: missing label or target`); });
    }
    if (errors.length) {
      console.group('⚠️ Content validation errors (js/content.js)');
      errors.forEach(e => console.error(e));
      console.groupEnd();
    }
  }
  validateContent();

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const raf = requestAnimationFrame;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let lenis = null;

  /* -------------------------------------------------------------------
     1. Generated artwork for projects (used when no image is set)
     ------------------------------------------------------------------- */
  function art(kind) {
    const A = 'var(--accent)', M = 'var(--mute)', L = 'var(--line)', B = 'var(--bg-2)', F = 'var(--fg)';
    const txt = (x, y, s, fill = M, size = 10) =>
      `<text x="${x}" y="${y}" font-family="JetBrains Mono, monospace" font-size="${size}" fill="${fill}" letter-spacing="0.5">${s}</text>`;
    const wrap = (inner) =>
      `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="300" fill="${B}"/>${inner}</svg>`;

    if (kind === 'graph') {
      const n = [[60, 70], [120, 40], [170, 95], [110, 140], [50, 190], [130, 225], [200, 170], [250, 60], [300, 110], [340, 50], [270, 190], [330, 225], [210, 255], [360, 160]];
      const e = [[0, 1], [1, 2], [0, 3], [2, 3], [3, 4], [3, 5], [3, 6], [2, 6], [2, 7], [7, 8], [8, 9], [8, 10], [6, 10], [10, 11], [10, 13], [8, 13], [5, 12], [6, 12]];
      const hot = [3, 6, 10];
      const lines = e.map(([a, b]) => {
        const on = hot.includes(a) && hot.includes(b);
        return `<line x1="${n[a][0]}" y1="${n[a][1]}" x2="${n[b][0]}" y2="${n[b][1]}" stroke="${on ? A : L}" stroke-width="${on ? 2 : 1.2}"/>`;
      }).join('');
      const dots = n.map(([x, y], i) => {
        const on = hot.includes(i);
        return `<circle cx="${x}" cy="${y}" r="${on ? 8 : 4.5}" fill="${on ? A : B}" stroke="${on ? A : M}" stroke-width="1.4"/>`;
      }).join('');
      return wrap(lines + dots + txt(122, 128, 'profile', F) + txt(212, 160, 'scheme', F) + txt(284, 182, 'eligible', A));
    }

    if (kind === 'bars') {
      const rows = [['positive', 0.64, A], ['neutral', 0.22, M], ['negative', 0.14, L]];
      const bars = rows.map(([label, v, c], i) => {
        const y = 70 + i * 52;
        return txt(40, y - 8, label) +
          `<rect x="40" y="${y}" width="320" height="12" fill="${L}" opacity="0.6"/>` +
          `<rect x="40" y="${y}" width="${320 * v}" height="12" fill="${c}"/>` +
          txt(330, y - 8, Math.round(v * 100) + '%', F);
      }).join('');
      const pills = ['urgent', 'billing', 'delivery'].map((t, i) =>
        `<rect x="${40 + i * 84}" y="236" width="74" height="22" rx="2" fill="none" stroke="${i === 0 ? A : M}"/>` + txt(50 + i * 84, 251, t, i === 0 ? A : M, 9)
      ).join('');
      return wrap(txt(40, 40, 'SENTIMENT · TOPIC · URGENCY', F, 10) + bars + pills);
    }

    if (kind === 'chat') {
      return wrap(
        `<rect x="40" y="52" width="210" height="52" rx="4" fill="none" stroke="${A}" stroke-width="1.5"/>` + txt(56, 83, 'Explain photosynthesis', F, 11) +
        `<rect x="150" y="124" width="210" height="70" rx="4" fill="${A}"/>` +
        `<line x1="168" y1="148" x2="338" y2="148" stroke="#07101f" stroke-width="2"/><line x1="168" y1="164" x2="300" y2="164" stroke="#07101f" stroke-width="2"/><line x1="168" y1="180" x2="322" y2="180" stroke="#07101f" stroke-width="2"/>` +
        `<rect x="40" y="214" width="170" height="40" rx="4" fill="none" stroke="${M}" stroke-dasharray="4 4"/>` + txt(54, 238, 'Celebrity gossip?', M, 11) +
        `<line x1="214" y1="234" x2="254" y2="234" stroke="${M}"/>` + txt(262, 238, 'declined', M, 10)
      );
    }

    /* orbit */
    return wrap(
      `<g transform="rotate(-18 200 150)"><ellipse cx="200" cy="150" rx="158" ry="56" fill="none" stroke="${L}" stroke-width="1.4"/></g>` +
      `<g transform="rotate(24 200 150)"><ellipse cx="200" cy="150" rx="118" ry="42" fill="none" stroke="${M}" stroke-width="1" stroke-dasharray="3 5"/></g>` +
      `<circle cx="200" cy="150" r="28" fill="${B}" stroke="${F}" stroke-width="1.4"/>` +
      `<path d="M172 150 Q200 132 228 150 M178 138 Q200 150 222 162" fill="none" stroke="${M}" stroke-width="1"/>` +
      `<circle cx="338" cy="118" r="5" fill="${A}"/><circle cx="74" cy="176" r="4" fill="${F}"/><circle cx="262" cy="196" r="3.5" fill="${A}"/>` +
      `<path d="M40 262 Q170 60 356 42" fill="none" stroke="${A}" stroke-width="1.6" stroke-dasharray="6 6"/>` +
      `<circle cx="356" cy="42" r="6" fill="${A}"/>` + txt(40, 282, 'T+00:00:00', M) + txt(290, 34, 'ISS', A)
    );
  }
  function certArt() {
    const A = 'var(--accent)', M = 'var(--mute)', L = 'var(--line)', B = 'var(--bg-2)', F = 'var(--fg)';
    const t = (x, y, v, f = M, z = 11) => `<text x="${x}" y="${y}" font-family="JetBrains Mono, monospace" font-size="${z}" fill="${f}" letter-spacing="2">${v}</text>`;
    return `<svg viewBox="0 0 400 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false"><rect width="400" height="280" fill="${B}"/>` +
      `<rect x="14" y="14" width="372" height="252" fill="none" stroke="${L}"/><rect x="24" y="24" width="352" height="232" fill="none" stroke="${M}" stroke-dasharray="2 5" opacity=".6"/>` +
      t(56, 74, 'CERTIFICATE', F, 13) + `<line x1="56" y1="92" x2="200" y2="92" stroke="${A}" stroke-width="1.6"/>` +
      `<line x1="56" y1="132" x2="250" y2="132" stroke="${L}" stroke-width="3"/><line x1="56" y1="152" x2="210" y2="152" stroke="${L}" stroke-width="3"/><line x1="56" y1="172" x2="236" y2="172" stroke="${L}" stroke-width="3"/>` +
      `<circle cx="322" cy="196" r="30" fill="none" stroke="${A}" stroke-width="1.6"/><circle cx="322" cy="196" r="22" fill="${A}" opacity=".16"/><path d="M310 196l8 8 16-17" fill="none" stroke="${A}" stroke-width="2.4"/>` +
      `</svg>`;
  }
  const isImg = (f) => /\.(png|jpe?g|webp|gif|avif|svg)$/i.test(f || '');
  const media = (p, context = 'list') => {
    if (p.image) {
      const alt = context === 'detail' ? `${esc(p.title)} project screenshot` : '';
      // Explicit dimensions for CLS prevention (aspect-ratio handled in CSS)
      return `<img src="${esc(p.image)}" alt="${alt}" loading="lazy" width="1600" height="900">`;
    }
    return art(p.art);
  };

  /* -------------------------------------------------------------------
     2. Render content
     ------------------------------------------------------------------- */
  const bindText = {
    role: S.role, location: S.location, tagline: S.tagline, status: S.status,
    email: S.email, year: String(new Date().getFullYear()),
    'about-note': S.about.note,
  };
  $$('[data-bind]').forEach((n) => { const k = n.getAttribute('data-bind'); if (k in bindText) n.textContent = bindText[k]; });
  const hrefs = { email: 'mailto:' + S.email, resume: S.resume, github: S.github, linkedin: S.linkedin };
  $$('[data-bind-href]').forEach((a) => { const k = a.getAttribute('data-bind-href'); if (hrefs[k]) a.setAttribute('href', hrefs[k]); });

  /* Name, split into masked lines */
  const nameEl = $('[data-bind-name]');
  if (nameEl) {
    nameEl.setAttribute('aria-label', S.name);
    nameEl.innerHTML = S.name.split(' ')
      .map((w, i) => `<span class="mask" data-mask style="--d:${i * 110}ms" aria-hidden="true"><span>${esc(w)}</span></span>`).join('');
  }

  /* Sections with no data disappear (and so do their menu links) */
  const lists = { work: S.projects, internships: S.internships, hackathons: S.hackathons, certificates: S.certificates };
  $$('[data-section]').forEach((sec) => {
    const k = sec.getAttribute('data-section');
    if (k in lists && !(lists[k] && lists[k].length)) sec.remove();
  });
  const mount = (n, html) => { const el = $(`[data-mount="${n}"]`); if (el) el.innerHTML = html; };
  $$('.sec__label .mono').forEach((el, i) => { el.textContent = String(i + 1).padStart(2, '0') + ' / ' + el.textContent; });
  const navItems = S.nav.filter((n) => document.getElementById(n.target));

  $('[data-mount="menu"]').innerHTML = navItems
    .map((n, i) => `<li><a href="#${esc(n.target)}" data-nav="${esc(n.target)}" style="--i:${i}">${esc(n.label)}</a></li>`).join('');

  $('[data-mount="stats"]').innerHTML = S.stats
    .map((s, i) => `<div data-reveal style="--d:${500 + i * 80}ms"><dt>${esc(s.value)}</dt><dd>${esc(s.label)}</dd></div>`).join('');

  const marq = S.marquee.map((t) => `<span>${esc(t)}</span>`).join('');
  $('[data-mount="marquee"]').innerHTML = marq + marq + marq + marq;

  $('[data-mount="projects"]').innerHTML = S.projects.map((p, i) => `
    <li class="row" data-reveal style="--d:${i * 70}ms">
      <a class="row__link" href="#${esc(p.id)}" data-project="${esc(p.id)}" data-cursor="open" aria-label="View ${esc(p.title)} project details">
        <span class="row__num">${String(i + 1).padStart(2, '0')}</span>
        <span class="row__title">${esc(p.title)}</span>
        <span class="row__type">${esc(p.event || 'Personal project')}</span>
        <span class="row__arrow" aria-hidden="true">↗</span>
        <span class="row__thumb" aria-hidden="true">${media(p)}</span>
      </a>
    </li>`).join('');

  $('[data-mount="education"]').innerHTML = S.education.map((e) => `
    <li data-reveal>
      <span class="edu__period">${esc(e.period)}</span>
      <span><span class="edu__school">${esc(e.school)}</span><br><span class="edu__meta">${esc(e.degree)} · ${esc(e.place)}</span></span>
      <span class="edu__grade">${esc(e.grade)}</span>
    </li>`).join('');

  $('[data-mount="skills"]').innerHTML = S.skills.map((g, i) => `
    <div data-reveal style="--d:${i * 80}ms"><h3>${esc(g.group)}</h3>
      <ul class="tags">${g.items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>`).join('');

  /* About: multiple paragraphs with scroll-lit words */
  const aboutEl = $('[data-mount="about"]');
  if (aboutEl && S.about && S.about.paragraphs && S.about.paragraphs.length) {
    aboutEl.innerHTML = S.about.paragraphs.map((para, pi) => `
      <p class="about__para" data-reveal style="--d:${pi * 100}ms">
        ${para.trim().split(/\s+/).map((w) => `<span class="w">${esc(w)}</span>`).join(' ')}
      </p>`).join('');
  }

  mount('internships', (S.internships || []).map((it, i) => `
    <li data-reveal style="--d:${i * 70}ms">
      <span class="interns__period">${esc(it.period || '')}</span>
      <span class="interns__main">
        <span class="interns__role">${esc(it.role)}</span>
        <span class="interns__co">${it.link ? `<a href="${esc(it.link)}" target="_blank" rel="noopener noreferrer">${esc(it.company)} ↗</a>` : esc(it.company)}${it.location ? ` · ${esc(it.location)}` : ''}</span>
        ${it.summary ? `<span class="interns__sum">${esc(it.summary)}</span>` : ''}
        ${(it.bullets || []).length ? `<ul class="interns__list">${it.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>` : ''}
        ${(it.stack || []).length ? `<ul class="tags">${it.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>` : ''}
      </span>
    </li>`).join(''));

  mount('certificates', (S.certificates || []).map((c, i) => {
    const imgAttrs = 'width="400" height="280" loading="lazy"';
    const thumb = c.image ? `<img src="${esc(c.image)}" alt="" ${imgAttrs}>` : isImg(c.file) ? `<img src="${esc(c.file)}" alt="" ${imgAttrs}>` : certArt();
    const inner = `<span class="cert__thumb">${thumb}</span><span class="cert__title">${esc(c.title)}</span><span class="cert__meta">${esc([c.issuer, c.date].filter(Boolean).join(' · '))}</span>${c.file ? '<span class="cert__open">View ↗</span>' : ''}`;
    return `<li data-reveal style="--d:${(i % 3) * 70}ms">${c.file ? `<a class="cert" href="${esc(c.file)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<div class="cert">${inner}</div>`}</li>`;
  }).join(''));

  $('[data-mount="hackathons"]') && ($('[data-mount="hackathons"]').innerHTML = S.hackathons.map((h, i) => `
    <li data-reveal style="--d:${i * 70}ms">
      <span class="hacks__date">${esc(h.date)}</span>
      <span><span class="hacks__title">${esc(h.title)}</span><br><span class="hacks__org">${esc([h.org, h.team].filter(Boolean).join(' · '))}</span></span>
      <span class="hacks__note">${esc(h.note || '')}</span>
    </li>`).join(''));

  /* Inject project JSON-LD for rich results */
  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': S.projects.map((p, i) => ({
      '@type': 'ListItem',
      'position': i + 1,
      'item': {
        '@type': 'SoftwareApplication',
        'name': p.title,
        'description': p.summary,
        'applicationCategory': 'AI/ML Application',
        'operatingSystem': 'Web',
        'url': p.links?.live || p.links?.github || `https://ameygovalkar01.github.io/#${p.id}`,
        'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD' }
      }
    }))
  };
  const schemaScript = document.createElement('script');
  schemaScript.type = 'application/ld+json';
  schemaScript.textContent = JSON.stringify(projectSchema);
  document.head.appendChild(schemaScript);

  /* Education JSON-LD */
  const eduSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    'name': S.name,
    'alumniOf': S.education.map(e => ({
      '@type': 'EducationalOrganization',
      'name': e.school,
      'address': { '@type': 'PostalAddress', 'addressLocality': e.place }
    }))
  };
  const eduScript = document.createElement('script');
  eduScript.type = 'application/ld+json';
  eduScript.textContent = JSON.stringify(eduSchema);
  document.head.appendChild(eduScript);

  /* WebSite schema for sitelinks searchbox */
  const siteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    'url': 'https://ameygovalkar01.github.io/',
    'name': 'Amey Govalkar — AI/ML Engineer Portfolio',
    'potentialAction': {
      '@type': 'SearchAction',
      'target': { '@type': 'EntryPoint', 'urlTemplate': 'https://ameygovalkar01.github.io/?q={search_term_string}' },
      'query-input': 'required name=search_term_string'
    }
  };
  const siteScript = document.createElement('script');
  siteScript.type = 'application/ld+json';
  siteScript.textContent = JSON.stringify(siteSchema);
  document.head.appendChild(siteScript);

  /* About text: words light up as you scroll past (supports multiple paragraphs) */
  const aboutText = $('.about__text');
  let aboutWords = [];
  if (aboutText) {
    aboutWords = $$('.w', aboutText);
  }
  function lightLead() {
    if (!aboutWords.length) return;
    if (reduce) { aboutWords.forEach((w) => w.classList.add('on')); return; }
    const r = aboutText.getBoundingClientRect(), vh = innerHeight;
    const prog = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.25), 0, 1.05);
    const n = Math.round(prog * aboutWords.length);
    aboutWords.forEach((w, i) => w.classList.toggle('on', i < n));
  }

  /* -------------------------------------------------------------------
     3. Clock (Mumbai time)
     ------------------------------------------------------------------- */
  const clockEl = $('[data-bind="clock"]');
  function tickClock() {
    if (!clockEl) return;
    try {
      const t = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', hour12: false, timeZone: S.timezone }).format(new Date());
      clockEl.textContent = `${S.location.split(',')[0]} ${t} IST`;
    } catch (_) { clockEl.textContent = S.location; }
  }
  tickClock(); setInterval(tickClock, 20000);

  /* -------------------------------------------------------------------
     4. Smooth scroll + anchor links
     ------------------------------------------------------------------- */
  if (!reduce && typeof window.Lenis === 'function') {
    try {
      lenis = new window.Lenis({ lerp: 0.09, smoothWheel: true });
      const loop = (t) => { lenis.raf(t); raf(loop); };
      raf(loop);
    } catch (_) { lenis = null; }
  }
  function scrollToId(id) {
    const t = document.getElementById(id);
    if (!t) return;
    if (id === 'top') { lenis ? lenis.scrollTo(0) : scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); return; }
    lenis ? lenis.scrollTo(t, { offset: -10 }) : t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-nav]');
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute('data-nav');
    if (root.classList.contains('menu-open')) { toggleMenu(false); setTimeout(() => scrollToId(id), 450); } else scrollToId(id);
  });

  /* -------------------------------------------------------------------
     5. Menu
     ------------------------------------------------------------------- */
  const menu = $('#menu'), menuBtn = $('.nav__menu');
  function toggleMenu(open) {
    const next = typeof open === 'boolean' ? open : !root.classList.contains('menu-open');
    root.classList.toggle('menu-open', next);
    menuBtn.setAttribute('aria-expanded', String(next));
    menu.setAttribute('aria-hidden', String(!next));
    if (lenis) next ? lenis.stop() : lenis.start();
  }
  menuBtn.addEventListener('click', () => toggleMenu());

  /* -------------------------------------------------------------------
     6. Nav hides on scroll down, returns on scroll up. Hero parallax.
     ------------------------------------------------------------------- */
  const nav = $('#nav'), hero = $('.hero'), heroInner = $('.hero__inner');
  let lastY = scrollY, ticking = false, vel = 0;
  function onScroll() {
    ticking = false;
    const y = scrollY;
    vel = y - lastY;
    if (!root.classList.contains('menu-open')) {
      if (y > 140 && vel > 2) nav.classList.add('is-hidden');
      else if (vel < -2 || y < 140) nav.classList.remove('is-hidden');
    }
    nav.classList.toggle('is-solid', y > 40);
    lightLead();
    if (!reduce && hero && heroInner) {
      const h = hero.offsetHeight;
      if (y < h * 1.1) {
        const t = clamp(y / h, 0, 1);
        heroInner.style.transform = `translate3d(0, ${(y * 0.16).toFixed(1)}px, 0)`;
        heroInner.style.opacity = String((1 - t * 0.85).toFixed(3));
      }
    }
    lastY = y;
  }
  addEventListener('scroll', () => { if (!ticking) { ticking = true; raf(onScroll); } }, { passive: true });

  /* -------------------------------------------------------------------
     7. Marquee (speeds up with scroll)
     ------------------------------------------------------------------- */
  const track = $('.marquee__track');
  let mx = 0, boost = 0;
  function marqueeLoop() {
    if (!track) return;
    const half = track.scrollWidth / 2;
    boost += (Math.abs(vel) * 0.35 - boost) * 0.08;
    vel *= 0.9;
    mx -= 0.55 + boost;
    if (half && -mx >= half) mx += half;
    track.style.transform = `translate3d(${mx.toFixed(2)}px,0,0)`;
    raf(marqueeLoop);
  }
  if (!reduce) raf(marqueeLoop);

  /* -------------------------------------------------------------------
     8. Hero field: points that link to their nearest neighbours
     ------------------------------------------------------------------- */
  (function field() {
    const c = $('#field');
    if (!c || !c.getContext) return;
    const ctx = c.getContext('2d');
    const rgb = getComputedStyle(root).getPropertyValue('--accent-rgb').trim() || '143,184,255';
    let w = 0, h = 0, dpr = 1, pts = [], visible = true;
    const mouse = { x: 0, y: 0, active: false, last: 0 };

    function resize() {
      const r = hero.getBoundingClientRect();
      dpr = Math.min(devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(clamp((w * h) / 13000, 40, 130));
      pts = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.28, vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.3 + 0.7,
      }));
    }

    function frame(now) {
      ctx.clearRect(0, 0, w, h);

      /* The virtual cursor wanders on its own until a real pointer shows up */
      let cx = mouse.x, cy = mouse.y, live = mouse.active && now - mouse.last < 2500;
      if (!live) {
        const t = now / 1000;
        cx = w * (0.5 + 0.32 * Math.sin(t * 0.45));
        cy = h * (0.52 + 0.28 * Math.sin(t * 0.31 + 1.3));
      }

      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < -10) p.x = w + 10; else if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10; else if (p.y > h + 10) p.y = -10;
      }

      /* faint links between close points */
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const dx = pts[i].x - pts[j].x, dy = pts[i].y - pts[j].y, d2 = dx * dx + dy * dy;
          if (d2 < 9600) {
            ctx.strokeStyle = `rgba(${rgb},${(0.12 * (1 - d2 / 9600)).toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(pts[i].x, pts[i].y); ctx.lineTo(pts[j].x, pts[j].y); ctx.stroke();
          }
        }
      }

      /* k = 5 nearest neighbours of the cursor */
      const near = pts
        .map((p) => ({ p, d: Math.hypot(p.x - cx, p.y - cy) }))
        .sort((a, b) => a.d - b.d).slice(0, 5);
      const near1 = new Set(near.map((n) => n.p));
      for (const { p, d } of near) {
        ctx.strokeStyle = `rgba(${rgb},${clamp(0.9 - d / 420, 0.15, 0.85).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(p.x, p.y); ctx.stroke();
      }

      for (const p of pts) {
        const on = near1.has(p);
        ctx.fillStyle = on ? `rgba(${rgb},1)` : `rgba(${rgb},0.5)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, on ? p.r + 1.6 : p.r, 0, 6.2832); ctx.fill();
      }

      /* the query point */
      ctx.strokeStyle = `rgba(${rgb},0.9)`; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 6.2832); ctx.stroke();
      ctx.fillStyle = `rgba(${rgb},0.85)`;
      ctx.font = '11px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillText('k = 5', cx + 12, cy - 10);
    }

    let id = 0;
    function loop(now) { if (visible) frame(now); id = raf(loop); }

    resize();
    if ('ResizeObserver' in window) {
      let lastW = w, lastH = h;
      new ResizeObserver(() => {
        const r = hero.getBoundingClientRect();
        if (Math.abs(r.width - lastW) > 1 || Math.abs(r.height - lastH) > 1) { lastW = r.width; lastH = r.height; resize(); }
      }).observe(hero);
    } else {
      addEventListener('resize', () => { clearTimeout(resize.t); resize.t = setTimeout(resize, 150); });
    }
    hero.addEventListener('pointerdown', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true; mouse.last = performance.now();
      for (let i = 0; i < 4; i++) pts.push({ x: mouse.x + (Math.random() - 0.5) * 60, y: mouse.y + (Math.random() - 0.5) * 60, vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5, r: Math.random() * 1.3 + 0.7 });
      while (pts.length > 170) pts.shift();
    });
    hero.addEventListener('pointermove', (e) => {
      const r = hero.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true; mouse.last = performance.now();
    });
    if ('IntersectionObserver' in window) new IntersectionObserver((en) => { visible = en[0].isIntersecting; }).observe(hero);

    if (reduce) frame(1000); else id = raf(loop);
  })();

  /* -------------------------------------------------------------------
     9. Cursor ring and project hover preview (mouse only)
     ------------------------------------------------------------------- */
  const cursor = $('.cursor'), cLabel = $('.cursor__label');
  const peek = $('.peek');
  if (fine && cursor) {
    let tx = 0, ty = 0, x = 0, y = 0, shown = false;
    addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      if (!shown) { shown = true; x = tx; y = ty; cursor.classList.add('on'); }
      const lab = e.target.closest && e.target.closest('[data-cursor]');
      const link = e.target.closest && e.target.closest('a, button');
      cursor.classList.toggle('has-label', !!lab);
      cursor.classList.toggle('is-link', !!link && !lab);
      if (lab) cLabel.textContent = lab.getAttribute('data-cursor');
    }, { passive: true });
    document.documentElement.addEventListener('mouseleave', () => cursor.classList.remove('on'));
    document.documentElement.addEventListener('mouseenter', () => { if (shown) cursor.classList.add('on'); });
    (function cl() {
      x += (tx - x) * 0.2; y += (ty - y) * 0.2;
      cursor.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      raf(cl);
    })();

    /* Preview card follows the pointer while it is over the project list */
    peek.innerHTML = S.projects.map((p) => `<div class="peek__img" data-id="${esc(p.id)}">${media(p)}</div>`).join('');
    let px = 0, py = 0, qx = 0, qy = 0, rot = 0, over = false;
    const list = $('[data-mount="projects"]');
    list.addEventListener('pointermove', (e) => { px = e.clientX; py = e.clientY; });
    list.addEventListener('pointerover', (e) => {
      const l = e.target.closest('.row__link');
      if (!l) return;
      const id = l.getAttribute('data-project');
      $$('.peek__img', peek).forEach((n) => n.classList.toggle('on', n.getAttribute('data-id') === id));
      if (!over) { qx = px = e.clientX; qy = py = e.clientY; }
      over = true; peek.classList.add('on');
    });
    list.addEventListener('pointerleave', () => { over = false; peek.classList.remove('on'); });
    (function pl() {
      const nx = qx + (px - qx) * 0.12, ny = qy + (py - qy) * 0.12;
      rot += (clamp((nx - qx) * 1.4, -9, 9) - rot) * 0.15;
      qx = nx; qy = ny;
      peek.style.transform = `translate3d(${(qx + 28).toFixed(1)}px,${(qy - peek.offsetHeight / 2).toFixed(1)}px,0) rotate(${rot.toFixed(2)}deg)`;
      raf(pl);
    })();
  }

  /* -------------------------------------------------------------------
     10. Magnetic buttons
     ------------------------------------------------------------------- */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach((b) => {
      let tx = 0, ty = 0, x = 0, y = 0, id = 0;
      const step = () => {
        x += (tx - x) * 0.18; y += (ty - y) * 0.18;
        b.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0)`;
        id = (Math.abs(tx - x) > 0.1 || Math.abs(ty - y) > 0.1) ? raf(step) : 0;
        if (!id && tx === 0 && ty === 0) b.style.transform = '';
      };
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * 0.3;
        ty = (e.clientY - (r.top + r.height / 2)) * 0.4;
        if (!id) id = raf(step);
      });
      b.addEventListener('pointerleave', () => { tx = 0; ty = 0; if (!id) id = raf(step); });
    });
  }

  /* -------------------------------------------------------------------
     11. Copy email
     ------------------------------------------------------------------- */
  const copyBtn = $('[data-copy]');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    const original = copyBtn.textContent;
    try { await navigator.clipboard.writeText(S.email); copyBtn.textContent = 'Copied'; }
    catch (_) {
      const m = $('.contact__mail');
      const range = document.createRange(); range.selectNodeContents(m);
      const sel = getSelection(); sel.removeAllRanges(); sel.addRange(range);
      copyBtn.textContent = 'Press Ctrl+C';
    }
    setTimeout(() => { copyBtn.textContent = original; }, 1800);
  });

  /* -------------------------------------------------------------------
     12. Page transition + project detail
     ------------------------------------------------------------------- */
  const curtain = $('.curtain'), slats = $$('.curtain i');
  const caseEl = $('#case'), caseScroll = $('.case__scroll', caseEl);
  let caseOpen = false, lastTrigger = null, busy = false;

  async function wipe(mid) {
    if (reduce || !slats[0].animate) { mid(); return; }
    curtain.hidden = false;
    const opts = (i) => ({ duration: 520, delay: i * 55, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
    slats.forEach((s) => { s.style.transformOrigin = 'bottom'; });
    const a = slats.map((s, i) => s.animate([{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], opts(i)));
    await Promise.all(a.map((x) => x.finished));
    mid();
    slats.forEach((s) => { s.style.transformOrigin = 'top'; });
    const b = slats.map((s, i) => s.animate([{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }], opts(i)));
    await Promise.all(b.map((x) => x.finished));
    [...a, ...b].forEach((x) => x.cancel());
    curtain.hidden = true;
  }

  function caseHTML(p, idx) {
    const next = S.projects[(idx + 1) % S.projects.length];
    const links = [];
    if (p.links && p.links.live) links.push(`<a class="btn btn--solid" href="${esc(p.links.live)}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>`);
    if (p.links && p.links.github) links.push(`<a class="btn" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`);
    const metrics = (p.metrics || []).length
      ? `<dl class="metrics" data-in style="--i:3">${p.metrics.map((m) => `<div><dt>${esc(m.value)}</dt><dd>${esc(m.label)}</dd></div>`).join('')}</dl>` : '';
    return `
      <button class="case__close" type="button" data-close>Close</button>
      <div class="wrap">
        <p class="mono case__event" data-in style="--i:0">${esc(p.event)}</p>
        <h2 class="case__title" id="case-title" data-in style="--i:1">${esc(p.title)}</h2>
        <p class="case__lede" data-in style="--i:2">${esc(p.summary)}</p>
        <div class="case__art" data-in style="--i:3">${media(p, 'detail').replace('xMidYMid slice', 'xMidYMid meet')}</div>
        ${metrics}
        <div class="case__cols" data-in style="--i:4">
          <div><h3>What I built</h3><ul class="case__list">${p.bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul></div>
          <div><h3>Built with</h3><ul class="tags">${p.stack.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
            ${links.length ? `<div class="case__links">${links.join('')}</div>` : ''}</div>
        </div>
        <a class="case__next" href="#${esc(next.id)}" data-in style="--i:5"><span class="mono">Next project</span><strong>${esc(next.title)} →</strong></a>
      </div>`;
  }

  // Focus trap for case overlay
  function trapFocus(el) {
    const focusable = el.querySelectorAll(
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    function handler(e) {
      if (e.key !== 'Tab') return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    }
    el.addEventListener('keydown', handler);
    return () => el.removeEventListener('keydown', handler);
  }

  async function openCase(p) {
    if (busy) return;
    busy = true;
    const idx = S.projects.indexOf(p);
    await wipe(() => {
      caseScroll.innerHTML = caseHTML(p, idx);
      caseScroll.scrollTop = 0;
      caseEl.hidden = false;
      caseEl.classList.remove('is-open'); void caseEl.offsetWidth; caseEl.classList.add('is-open');
      root.classList.add('case-open');
      if (lenis) lenis.stop();
      document.title = `${p.title} · ${S.name}`;
      const cb = $('[data-close]', caseEl);
      if (cb) cb.focus({ preventScroll: true });
      // Focus trap
      caseEl._trapCleanup = trapFocus(caseEl);
    });
    caseOpen = true; busy = false;
  }
  async function closeCase() {
    if (busy || !caseOpen) return;
    busy = true;
    await wipe(() => {
      caseEl.hidden = true; caseEl.classList.remove('is-open');
      root.classList.remove('case-open');
      if (lenis) lenis.start();
      document.title = S.name;
      if (caseEl._trapCleanup) { caseEl._trapCleanup(); caseEl._trapCleanup = null; }
      if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });
    caseOpen = false; busy = false;
  }
  function route() {
    const id = decodeURIComponent(location.hash.slice(1));
    const p = S.projects.find((x) => x.id === id);
    if (p) openCase(p); else if (caseOpen) closeCase();
  }
  addEventListener('hashchange', route);

  document.addEventListener('click', (e) => {
    const link = e.target.closest('.row__link');
    if (link) lastTrigger = link;
    const close = e.target.closest('[data-close]');
    if (close) {
      try { history.pushState(null, '', location.pathname + location.search); route(); }
      catch (_) { location.hash = ''; }
    }
    // Next project link
    const next = e.target.closest('.case__next');
    if (next) {
      lastTrigger = next;
    }
  });
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (caseOpen) { try { history.pushState(null, '', location.pathname + location.search); route(); } catch (_) { location.hash = ''; } }
    else if (root.classList.contains('menu-open')) toggleMenu(false);
  });

  /* -------------------------------------------------------------------
     13. Loader, then reveal on scroll
     ------------------------------------------------------------------- */
  function startReveals() {
    const items = $$('[data-reveal], [data-mask]');
    if (!('IntersectionObserver' in window)) { items.forEach((n) => n.classList.add('in')); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });
    items.forEach((n) => io.observe(n));
    /* Safety net: never leave content hidden */
    setTimeout(() => $$('[data-reveal]:not(.in), [data-mask]:not(.in)').forEach((n) => {
      const r = n.getBoundingClientRect(); if (r.top < innerHeight) n.classList.add('in');
    }), 2500);
  }

  /* Hero greeting: cycles through the words in content.js */
  function startHello() {
    const stage = $('.hello__stage'), words = (S.greetings && S.greetings.length ? S.greetings : ['Hello']);
    if (!stage) return;
    const els = words.map((w, i) => { const e = document.createElement('span'); e.className = 'hello__word'; e.textContent = w; if (i) e.style.opacity = '0'; stage.appendChild(e); return e; });
    const fit = (e) => { stage.style.width = e.offsetWidth + 'px'; };
    let i = 0; fit(els[0]);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => fit(els[i]));
    if (reduce || words.length < 2) return;
    setInterval(() => {
      const out = els[i]; i = (i + 1) % els.length; const inn = els[i];
      out.animate([{ transform: 'none', opacity: 1 }, { transform: 'translateY(-110%)', opacity: 0 }], { duration: 600, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' });
      inn.animate([{ transform: 'translateY(110%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 600, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'forwards' });
      fit(inn);
    }, 2400);
  }

  function runLoader() {
    return new Promise((resolve) => {
      const L = $('.loader');
      const words = (S.greetings && S.greetings.length ? S.greetings : ['Hello']);
      let seen = false;
      try { seen = sessionStorage.getItem('ag-seen') === '1'; sessionStorage.setItem('ag-seen', '1'); } catch (_) {}
      if (!L || reduce) { root.classList.remove('loading'); resolve(); return; }
      const bar = $('.loader__bar i', L), ep = $('.loader__epoch', L), lo = $('.loader__loss', L), wd = $('.loader__word', L);
      /* Time each word is on screen: the first one lingers, the last one lands softly */
      const hold = seen ? [380] : words.map((_, i) => (i === 0 ? 650 : i === words.length - 1 ? 520 : 190));
      const total = hold.reduce((a, b) => a + b, 0);
      const t0 = performance.now(), maxWait = total + 1600;
      let loaded = document.readyState === 'complete', shown = -1;
      addEventListener('load', () => { loaded = true; }, { once: true });
      (function tick(now) {
        const t = now - t0;
        let acc = 0, idx = 0;
        for (; idx < hold.length - 1 && t >= acc + hold[idx]; idx++) acc += hold[idx];
        if (idx !== shown) { shown = idx; wd.textContent = seen ? words[0] : words[idx]; }
        let p = clamp(t / total, 0, 1);
        if (!loaded && t < maxWait) p = Math.min(p, 0.94);
        bar.style.transform = `scaleX(${p.toFixed(3)})`;
        ep.textContent = `epoch ${Math.round(p * 10)}/10`;
        lo.textContent = `loss ${(0.126 + 0.874 * Math.pow(1 - p, 2)).toFixed(3)}`;
        if (p < 1) { raf(tick); return; }
        L.classList.add('is-done');
        setTimeout(resolve, 350);
        setTimeout(() => root.classList.remove('loading'), 1100);
      })(t0);
    });
  }

  /* Page-load choreography: hero elements enter after loader */
  function heroEntrance() {
    const heroInner = $('.hero__inner');
    if (!heroInner) return;
    // Force reflow then animate in
    void heroInner.offsetWidth;
    heroInner.style.transition = 'opacity 1s var(--ease), transform 1s var(--ease)';
    heroInner.style.opacity = '1';
    heroInner.style.transform = 'none';
  }

  runLoader().then(() => { heroEntrance(); startReveals(); startHello(); lightLead(); route(); });
  /* If JS stalls for some reason, never leave the loader up */
  setTimeout(() => root.classList.remove('loading'), 6000);

  /* Service Worker registration for offline caching */
  if ('serviceWorker' in navigator) {
    addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {}); // Silently fail if SW not supported
    });
  }
})();
