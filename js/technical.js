/* ==========================================================================
   Technical Profile & CV — Powered by Melicia Planchart
   Reads technical projects, publications & CV from window.MELIPOP_DATA
   ========================================================================== */
(function () {
  'use strict';

  const DATA = window.MELIPOP_DATA;
  if (!DATA) return;

  const esc = (s) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  // Theme toggle
  const themeBtn = document.getElementById('tech-theme-btn');
  const applyTheme = (mode) => {
    document.documentElement.setAttribute('data-tech-theme', mode);
    if (themeBtn) themeBtn.textContent = mode === 'dark' ? 'Light' : 'Dark';
    try { localStorage.setItem('melicia_tech_theme', mode); } catch (_) {}
  };
  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem('melicia_tech_theme') || 'light'; } catch (_) {}
  applyTheme(savedTheme);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-tech-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
    });
  }

  // Print / Save PDF CV
  ['tech-print-btn', 'tech-print-btn-2'].forEach((id) => {
    const b = document.getElementById(id);
    if (b) b.addEventListener('click', () => window.print());
  });

  // Combine dedicated technical BIPV/BIM projects + selected computational projects from Melipop
  const extraIds = ['abm-high-rise', 'formosa-hub', 'glasstec-live-glt-prototype'];
  const allTechProjects = [
    ...(DATA.technicalProjects || []),
    ...(DATA.projects || []).filter((p) => extraIds.includes(p.id)),
  ];

  const getDomain = (p) => {
    if (p.techCategory) return p.techCategory;
    if (p.id === 'glasstec-live-glt-prototype') return 'bipv';
    return 'research';
  };

  const domainLabel = {
    bipv: 'BIPV & Solar Façades',
    bim: 'BIM & Digital Tools',
    research: 'Computational Research',
  };

  let activeFilter = 'all';
  const gridEl = document.getElementById('tech-projects-grid');

  function renderProjects() {
    if (!gridEl) return;
    const list =
      activeFilter === 'all'
        ? allTechProjects
        : allTechProjects.filter((p) => getDomain(p) === activeFilter);

    gridEl.innerHTML = list
      .map((p) => {
        const dom = getDomain(p);
        return `
          <button type="button" class="tech-proj-card" data-open-tech="${esc(p.id)}">
            <div class="tech-proj-media">
              <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" />
              <span class="tech-proj-tag">${esc(domainLabel[dom] || p.subcategory)}</span>
            </div>
            <div class="tech-proj-body">
              <span class="tech-proj-meta">${esc(p.year)} · ${esc(p.location)}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(p.story)}</p>
              <span class="tech-proj-foot">Inspect Technical Case Study →</span>
            </div>
          </button>
        `;
      })
      .join('');

    gridEl.querySelectorAll('[data-open-tech]').forEach((btn) => {
      btn.addEventListener('click', () => openModal(btn.dataset.openTech));
    });
  }

  document.querySelectorAll('[data-tech-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.techFilter;
      document.querySelectorAll('[data-tech-filter]').forEach((b) =>
        b.classList.toggle('is-active', b === btn)
      );
      renderProjects();
    });
  });

  // Publications
  const pubsEl = document.getElementById('tech-pubs-list');
  const pubs = (DATA.researchAndTeaching && DATA.researchAndTeaching.publications) || [];
  if (pubsEl) {
    pubsEl.innerHTML = pubs
      .map((pub, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        return `
          <article class="tech-pub-row">
            <span class="tech-pub-num">${num}</span>
            <div class="tech-pub-year">
              <div>${esc(pub.year)}</div>
              <span class="tech-pub-type">${esc(pub.type)}</span>
            </div>
            <div class="tech-pub-main">
              <h3>${esc(pub.title)}</h3>
              <p class="tech-pub-authors">${esc(pub.authors)} · ${esc(pub.venue)}</p>
              <p class="tech-pub-desc">${esc(pub.desc)}</p>
            </div>
            <div class="tech-pub-action">
              <a href="${esc(pub.url || DATA.studio.links.researchGateUrl)}" target="_blank" rel="noopener noreferrer" class="tech-btn tech-btn--outline">Read ↗</a>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // Technical CV
  const cvEl = document.getElementById('tech-cv-grid');
  const cv = DATA.studio && DATA.studio.cv;
  if (cvEl && cv) {
    cvEl.innerHTML = `
      <div>
        <div class="tech-cv-card">
          <h3>Professional &amp; Technical Experience</h3>
          <ul class="tech-cv-list">
            ${(DATA.studio.trajectory || [])
              .slice()
              .reverse()
              .map((step, i) => `<li><span>0${i + 1}</span><div>${esc(step)}</div></li>`)
              .join('')}
          </ul>
        </div>
        <div class="tech-cv-card">
          <h3>Education &amp; Academic Training</h3>
          <ul class="tech-cv-list">
            ${(cv.education || [])
              .map((ed, i) => `<li><span>0${i + 1}</span><div>${esc(ed)}</div></li>`)
              .join('')}
          </ul>
        </div>
      </div>
      <div>
        <div class="tech-cv-card">
          <h3>Technical Stack &amp; Capabilities</h3>
          ${Object.entries(cv.skills || {})
            .map(
              ([cat, items]) => `
            <div class="tech-stack-group">
              <h4>${esc(cat)}</h4>
              <div class="tech-chips">
                ${items.map((sk) => `<span>${esc(sk)}</span>`).join('')}
              </div>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="tech-cv-card">
          <h3>Contact &amp; Credentials</h3>
          <ul class="tech-cv-list">
            <li><span>LOC</span><div>Berlin 10629, Germany · Remote Worldwide</div></li>
            <li><span>LNG</span><div>Spanish (Native) · English (Fluent) · German · French</div></li>
            <li><span>WEB</span><div><a href="mailto:${esc(DATA.studio.links.email)}" style="color:var(--t-accent);">${esc(DATA.studio.links.email)}</a></div></li>
          </ul>
        </div>
      </div>
    `;
  }

  // Modal
  const modal = document.getElementById('tech-modal');
  const modalCrumb = document.getElementById('tech-modal-crumb');
  const modalBody = document.getElementById('tech-modal-body');
  const modalClose = document.getElementById('tech-modal-close');

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openModal(id) {
    const p = allTechProjects.find((x) => x.id === id);
    if (!p || !modal || !modalBody) return;
    const raw = p.images && p.images.length ? p.images : p.image ? [p.image] : [];
    const gallery = raw.map((it) => (typeof it === 'string' ? { src: it, label: '', portrait: false } : it));
    let idx = 0;

    modalCrumb.textContent = `${domainLabel[getDomain(p)] || p.subcategory} // ${p.year}`;
    modalBody.innerHTML = `
      <div class="tech-gallery-stage ${gallery[0] && gallery[0].portrait ? 'is-portrait' : ''}" id="tm-stage">
        <img id="tm-img" src="${esc(gallery[0] ? gallery[0].src : '')}" alt="${esc(p.title)}" />
        ${
          gallery.length > 1
            ? `<div class="tech-gallery-nav">
                 <button type="button" id="tm-prev" aria-label="Previous">←</button>
                 <span id="tm-count">1 / ${gallery.length}</span>
                 <button type="button" id="tm-next" aria-label="Next">→</button>
               </div>`
            : ''
        }
      </div>
      ${
        gallery.length > 1
          ? `<div class="tech-gallery-thumbs">
               ${gallery
                 .map(
                   (g, i) => `
                 <button type="button" class="tech-thumb ${i === 0 ? 'is-active' : ''}" data-tm-idx="${i}">
                   <img src="${esc(g.src)}" alt="${esc(g.label || p.title)}" loading="lazy" />
                 </button>
               `
                 )
                 .join('')}
             </div>`
          : ''
      }
      <h2 class="tech-modal-title" id="tech-modal-title">${esc(p.title)}</h2>
      <p class="tech-modal-sub">${esc(p.role)} · ${esc(p.studio)} · ${esc(p.location)}</p>

      <div class="tech-modal-block">
        <h4>01 // Overview</h4>
        <p>${esc(p.story)}</p>
      </div>
      <div class="tech-modal-block">
        <h4>02 // Computational &amp; Technical Process</h4>
        <p>${esc(p.process)}</p>
      </div>
      <div class="tech-modal-block">
        <h4>03 // Outcome &amp; Deliverables</h4>
        <p>${esc(p.outcome)}</p>
        ${p.highlights && p.highlights.length ? `<ul>${p.highlights.map((h) => `<li>${esc(h)}</li>`).join('')}</ul>` : ''}
      </div>
      ${
        p.links && p.links.length
          ? `<div class="tech-modal-block">
               <h4>04 // Links &amp; Live Tools</h4>
               <div class="tech-hero-ctas">
                 ${p.links
                   .map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer" class="tech-btn tech-btn--primary">${esc(l.label)}</a>`)
                   .join('')}
               </div>
             </div>`
          : ''
      }
    `;

    const setSlide = (n) => {
      idx = (n + gallery.length) % gallery.length;
      const g = gallery[idx];
      const img = document.getElementById('tm-img');
      const stg = document.getElementById('tm-stage');
      const cnt = document.getElementById('tm-count');
      if (img) img.src = g.src;
      if (stg) stg.classList.toggle('is-portrait', Boolean(g.portrait));
      if (cnt) cnt.textContent = `${idx + 1} / ${gallery.length}`;
      modalBody.querySelectorAll('[data-tm-idx]').forEach((t, i) => t.classList.toggle('is-active', i === idx));
    };

    const prev = document.getElementById('tm-prev');
    const next = document.getElementById('tm-next');
    if (prev) prev.addEventListener('click', () => setSlide(idx - 1));
    if (next) next.addEventListener('click', () => setSlide(idx + 1));
    modalBody.querySelectorAll('[data-tm-idx]').forEach((t) =>
      t.addEventListener('click', () => setSlide(Number(t.dataset.tmIdx)))
    );

    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
  });

  renderProjects();
})();
