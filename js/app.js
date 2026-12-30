/* ==========================================================================
   Melipop Design Lab — Interactive SPA Router & View Renderer
   Supports hash routes:
     #home
     #work | #work/S | #work/M | #work/L | #work/XL | #work/research
     #project/<id>
     #shop
     #studio | #studio/collaborators | #studio/contact
   ========================================================================== */

(function () {
  const DATA = window.MELIPOP_DATA;
  const ART = window.MELIPOP_ART;

  const mainEl = document.getElementById('app-main');
  const navEl = document.getElementById('main-nav');
  const menuToggle = document.getElementById('menu-toggle');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalBreadcrumb = document.getElementById('modal-breadcrumb');
  const modalBody = document.getElementById('modal-body');
  const modalClose = document.getElementById('modal-close');

  const lightboxEl = document.getElementById('image-lightbox');
  const lightboxStage = document.getElementById('lightbox-stage');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  const lightboxCounter = document.getElementById('lightbox-counter');

  let lightboxItems = [];
  let lightboxIndex = 0;
  let activeModalGallery = null;
  let activeModalGalleryIdx = 0;

  const state = {
    view: 'home',
    workTab: 'projects', // 'projects' | 'research'
    scaleFilter: 'ALL',  // 'ALL' | 'S' | 'M' | 'L' | 'XL'
    workCategory: 'ALL',
    homeScale: 'ALL',    // 'ALL' | 'S' | 'M' | 'L' | 'XL'
    homeCategory: 'ALL',
    studentScale: 'ALL',
    activeModalProject: null,
    zooFilter: 'all',    // 'all' | 'aves' | 'tierra'
    zooTeaser: false,
    zooAngles: {},
  };

  let tvBarsIdleTimer = null;
  let headerIdleTimer = null;
  let headerPinned = false;

  function clearTvBarsIdleTimer() {
    if (tvBarsIdleTimer) {
      clearTimeout(tvBarsIdleTimer);
      tvBarsIdleTimer = null;
    }
  }

  function clearHeaderIdleTimer() {
    if (headerIdleTimer) {
      clearTimeout(headerIdleTimer);
      headerIdleTimer = null;
    }
  }

  const siteHeaderEl = document.getElementById('site-header');

  function hideHeader() {
    clearHeaderIdleTimer();
    if (!siteHeaderEl) return;
    if (headerPinned || navEl.classList.contains('is-open')) return;
    siteHeaderEl.classList.add('is-hidden');
    document.body.classList.remove('is-header-visible');
  }

  function showHeader(idleMs = 2000) {
    if (!siteHeaderEl) return;
    siteHeaderEl.classList.remove('is-hidden');
    document.body.classList.add('is-header-visible');
    clearHeaderIdleTimer();
    if (idleMs > 0 && !headerPinned && !navEl.classList.contains('is-open')) {
      headerIdleTimer = setTimeout(hideHeader, idleMs);
    }
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function applyBrandFont(root) {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    let current;
    while ((current = walker.nextNode())) {
      const parent = current.parentElement;
      if (!parent || parent.closest('.brand-word, svg, script, style, textarea, input, option')) continue;
      if (/\bMelipop\b/.test(current.nodeValue)) {
        nodes.push(current);
      }
    }
    nodes.forEach((textNode) => {
      const frag = document.createDocumentFragment();
      const parts = textNode.nodeValue.split(/(\bMelipop\b)/g);
      parts.forEach((part) => {
        if (part === 'Melipop') {
          const span = document.createElement('span');
          span.className = 'brand-word';
          span.textContent = part;
          frag.appendChild(span);
        } else if (part) {
          frag.appendChild(document.createTextNode(part));
        }
      });
      textNode.parentNode.replaceChild(frag, textNode);
    });
  }

  function renderMedia(item, scaleOverride) {
    if (item.image) {
      return `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" />`;
    }
    return ART.getArtworkSVG(item.motif, scaleOverride || item.scale || 'S');
  }

  function renderProjectCard(project) {
    const scaleInfo = DATA.scales.find((s) => s.id === project.scale);
    const scaleLabel = scaleInfo ? scaleInfo.label : '';
    return `
      <button type="button" class="project-card" data-open-project="${escapeHtml(project.id)}">
        <div class="project-card-scale-bar" data-scale="${escapeHtml(project.scale)}">
          <span class="card-scale-letter">${renderCutoutScaleLetter(project.scale)}</span>
          <span class="card-scale-label">${renderSketchTitle(scaleLabel, project.scale)}</span>
        </div>
        <div class="project-card-media">
          ${renderMedia(project)}
          ${
            project.nextDropBadge
              ? `<span class="project-drop-sticker"><span class="project-drop-sticker-star" aria-hidden="true">✦</span> ${escapeHtml(project.nextDropBadge)}</span>`
              : ''
          }
        </div>
        <div class="project-card-body">
          <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
          <span class="project-card-sub">${escapeHtml(project.subcategory)}</span>
        </div>
      </button>
    `;
  }

  /* ------------------------------------------------------------------------
     SHARED HERO BANNER — ARCHITECTURAL MATERIAL BANDS + HANDMADE PAPER STAMPS
     ------------------------------------------------------------------------ */
  function renderCutoutScaleLetter(scaleId) {
    const fileMap = {
      S: 'assets/images/stamp-s.png',
      M: 'assets/images/stamp-m.png',
      L: 'assets/images/stamp-l.png',
      XL: 'assets/images/stamp-xl.png',
    };
    const src = fileMap[scaleId] || fileMap.S;
    return `<img class="cutout-letter-img cutout-letter--${escapeHtml(scaleId)}" src="${src}" alt="${escapeHtml(scaleId)}" decoding="async" />`;
  }

  let sketchTitleUid = 0;

  function renderSketchTitle(label, scaleId, options = {}) {
    const text = String(label || '').toUpperCase();
    const widthMap = {
      S: 344,
      M: 364,
      L: 492,
      XL: 650,
      BADGE_S: 72,
      BADGE_M: 86,
      BADGE_L: 68,
      BADGE_XL: 112,
      STUDIO: 796,
      SHOP: 590,
      SERVICES: 340,
      EDITION: 310,
      RESEARCH: 740,
      PORTAL_WORK: 214,
      PORTAL_SERVICES: 320,
      PORTAL_SHOP: 204,
      PORTAL_STUDIO: 274,
    };
    const seedMap = {
      S: 131,
      M: 257,
      L: 389,
      XL: 521,
      BADGE_S: 149,
      BADGE_M: 271,
      BADGE_L: 401,
      BADGE_XL: 541,
      STUDIO: 643,
      SHOP: 719,
      SERVICES: 769,
      EDITION: 811,
      RESEARCH: 907,
      PORTAL_WORK: 1013,
      PORTAL_SERVICES: 1069,
      PORTAL_SHOP: 1129,
      PORTAL_STUDIO: 1237,
    };
    const centered = Boolean(options.centered);
    const w = widthMap[scaleId] || Math.max(280, text.length * 40 + 40);
    const h = 82;
    const capY = 21;
    const baseY = 60;
    const padX = centered ? 12 : 16;
    const textX = centered ? w / 2 : padX;
    const anchor = centered ? 'middle' : 'start';
    const pid = `title-hatch-${scaleId}-${++sketchTitleUid}`;

    // Deterministic subtle variation for architectural fineliner drafting guidelines
    let s = seedMap[scaleId] || 173;
    const rand = () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };

    const guides = [];
    // Extended top cap-line & bottom baseline drafting guidelines with slight hand wobble
    guides.push(
      `<path d="M 4 ${(capY + (rand() - 0.5) * 1.4).toFixed(1)} Q ${(w * 0.5).toFixed(0)} ${(capY - 0.8 + (rand() - 0.5) * 1.2).toFixed(1)} ${w - 4} ${(capY + (rand() - 0.5) * 1.4).toFixed(1)}" stroke="currentColor" stroke-width="0.95" stroke-opacity="0.62" stroke-linecap="round" fill="none" />`
    );
    guides.push(
      `<path d="M 4 ${(baseY + (rand() - 0.5) * 1.4).toFixed(1)} Q ${(w * 0.5).toFixed(0)} ${(baseY + 0.7 + (rand() - 0.5) * 1.2).toFixed(1)} ${w - 4} ${(baseY + (rand() - 0.5) * 1.4).toFixed(1)}" stroke="currentColor" stroke-width="0.95" stroke-opacity="0.65" stroke-linecap="round" fill="none" />`
    );

    // Subtle per-character vertical & occasional diagonal architectural construction ticks
    const span = w - padX * 2;
    const step = span / Math.max(1, text.length);
    for (let i = 0; i <= text.length; i++) {
      if (i > 0 && i < text.length && text[i - 1] === ' ') continue;
      const x = padX + i * step + (rand() - 0.5) * 4;
      const topOvershoot = capY - (6 + rand() * 7);
      const botOvershoot = baseY + (5 + rand() * 7);
      const tilt = (rand() - 0.5) * 2.2;
      const op = (0.38 + rand() * 0.28).toFixed(2);
      guides.push(
        `<line x1="${x.toFixed(1)}" y1="${topOvershoot.toFixed(1)}" x2="${(x + tilt).toFixed(1)}" y2="${botOvershoot.toFixed(1)}" stroke="currentColor" stroke-width="0.75" stroke-opacity="${op}" stroke-linecap="round" />`
      );
      // Add subtle angled drafting tangent line on every few letters (like the reference A, R, S, G, C)
      if (i < text.length && /[ACDGKMRSVWX]/.test(text[i]) && rand() > 0.35) {
        const dx = 16 + rand() * 14;
        const yStart = capY - 4 + rand() * 10;
        const yEnd = baseY + 5 - rand() * 8;
        guides.push(
          `<line x1="${(x + 2).toFixed(1)}" y1="${yStart.toFixed(1)}" x2="${(x + dx).toFixed(1)}" y2="${yEnd.toFixed(1)}" stroke="currentColor" stroke-width="0.65" stroke-opacity="0.34" stroke-linecap="round" />`
        );
      }
    }

    return `
      <svg class="tv-bar-title-svg tv-bar-title-svg--${escapeHtml(scaleId)}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMinYMid meet" role="img" aria-label="${escapeHtml(label)}" focusable="false">
        <defs>
          <pattern id="${pid}" width="64" height="22" patternUnits="userSpaceOnUse" patternTransform="rotate(-4)">
            <path d="M0 2.0 Q18 1.3 36 2.3 T64 1.9" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" fill="none" opacity="0.92" />
            <path d="M0 5.1 Q22 5.7 42 4.8 T64 5.3" stroke="currentColor" stroke-width="1.05" stroke-linecap="round" fill="none" opacity="0.86" />
            <path d="M0 8.4 Q16 7.8 34 8.7 T64 8.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" fill="none" opacity="0.94" />
            <path d="M0 11.6 Q24 12.1 46 11.3 T64 11.8" stroke="currentColor" stroke-width="1.0" stroke-linecap="round" fill="none" opacity="0.84" />
            <path d="M0 14.9 Q18 14.2 38 15.2 T64 14.7" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" fill="none" opacity="0.92" />
            <path d="M0 18.1 Q22 18.7 44 17.8 T64 18.3" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" fill="none" opacity="0.88" />
            <path d="M0 20.9 Q20 20.4 40 21.2 T64 20.8" stroke="currentColor" stroke-width="0.95" stroke-linecap="round" fill="none" opacity="0.8" />
          </pattern>
        </defs>
        <g class="sketch-guides" aria-hidden="true">${guides.join('')}</g>
        <text x="${textX}" y="43" text-anchor="${anchor}" dominant-baseline="central" font-family="Cinzel, Georgia, serif" font-weight="800" font-size="47" letter-spacing="2.2" fill="url(#${pid})">${escapeHtml(text)}</text>
        <text x="${textX}" y="43" text-anchor="${anchor}" dominant-baseline="central" font-family="Cinzel, Georgia, serif" font-weight="800" font-size="47" letter-spacing="2.2" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round">${escapeHtml(text)}</text>
        <text x="${textX + 0.9}" y="42.3" text-anchor="${anchor}" dominant-baseline="central" font-family="Cinzel, Georgia, serif" font-weight="800" font-size="47" letter-spacing="2.2" fill="none" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.58" stroke-dasharray="15 2.5 9 2" stroke-linejoin="round" stroke-linecap="round">${escapeHtml(text)}</text>
      </svg>
    `;
  }

  function renderHeroBanner({ titleHtml, subtitleText, activeScale = 'ALL', extraHtml = '', heroClass = '' }) {
    return `
      <section class="hero hero--tv hero--materials ${heroClass}" aria-label="Scale navigation and studio banner">
        <div class="tv-bars-stage" role="group" aria-label="Filter projects by Scale">
          ${DATA.scales
            .map(
              (s, idx) => `
            <button
              type="button"
              class="tv-bar ${activeScale === s.id ? 'is-selected' : ''}"
              data-scale="${s.id}"
              style="--bar-index: ${idx};"
              aria-pressed="${activeScale === s.id}"
            >
              <span class="material-surface" aria-hidden="true"></span>
              <span class="fabric-grain-overlay" aria-hidden="true"></span>
              <span class="tv-bar-sheen" aria-hidden="true"></span>
              <span class="tv-bar-content">
                <span class="tv-bar-letter" aria-label="${s.id}">
                  ${renderCutoutScaleLetter(s.id)}
                </span>
                <span class="tv-bar-meta">
                  <strong class="tv-bar-title">${renderSketchTitle(s.label, s.id)}</strong>
                  <span class="tv-bar-desc">${escapeHtml(s.shortDesc)}</span>
                  <span class="tv-bar-touch-cta" aria-hidden="true">Explore ${s.id} →</span>
                </span>
              </span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="fabric-drape-overlay" aria-hidden="true"></div>

        <div class="hero-overlay">
          <div class="hero-station-id">
            <div class="hero-lockup">
              ${titleHtml}
              <p class="hero-discipline" aria-label="${escapeHtml(subtitleText)}">
                ${Array.from(subtitleText)
                  .map((ch) => (ch === ' ' ? '<span aria-hidden="true">&nbsp;</span>' : `<span aria-hidden="true">${escapeHtml(ch)}</span>`))
                  .join('')}
              </p>
            </div>
          </div>
          ${extraHtml ? `<div class="hero-extra-slot">${extraHtml}</div>` : ''}
        </div>

        <!-- Classic TV Color Sub-Bar in Brand Palette -->
        <div class="tv-smpte-bottom" aria-hidden="true">
          <div class="tv-smpte-castles">
            <span class="smpte-xl"></span>
            <span class="smpte-l"></span>
            <span class="smpte-m"></span>
            <span class="smpte-s"></span>
          </div>
        </div>
      </section>
    `;
  }

  function getFilteredProjects(scale, category, featuredOnlyWhenAll) {
    let list =
      scale === 'ALL'
        ? featuredOnlyWhenAll
          ? DATA.projects.filter((p) => p.featured)
          : DATA.projects
        : DATA.projects.filter((p) => p.scale === scale);
    if (category && category !== 'ALL') {
      list = list.filter((p) => p.subcategory === category);
    }
    return list;
  }

  function renderHomeProjectsBlock(scale, category) {
    const baseForScale =
      scale === 'ALL' ? DATA.projects.filter((p) => p.featured) : DATA.projects.filter((p) => p.scale === scale);
    const categories = [...new Set(baseForScale.map((p) => p.subcategory))];
    const activeCat = categories.includes(category) ? category : 'ALL';
    const items = getFilteredProjects(scale, activeCat, true);
    const scaleObj = DATA.scales.find((s) => s.id === scale);

    const headingHtml = scaleObj
      ? `<h2 class="section-title section-title--sketch">
           <span class="scale-badge scale-badge--sketch" data-scale="${scaleObj.id}">${renderSketchTitle(scaleObj.id, `BADGE_${scaleObj.id}`, { centered: true })}</span>
           <span class="scale-heading-word">${renderSketchTitle(scaleObj.label, scaleObj.id)}</span>
         </h2>`
      : `<h2 class="section-title">Featured Projects</h2>`;
    const eyebrowText = scaleObj
      ? `Filtered by Scale ${scaleObj.id} · ${items.length} project${items.length === 1 ? '' : 's'}`
      : 'Selected Across Scales · S / M / L / XL';

    return `
      <div class="section-header">
        <div>
          ${headingHtml}
          <span class="eyebrow section-sub-meta">${escapeHtml(eyebrowText)}</span>
        </div>
        <div class="header-actions-group">
          ${
            scale !== 'ALL'
              ? `<button type="button" class="rect-btn" data-home-reset="ALL">All Scales</button>`
              : ''
          }
          <div class="category-select-wrap">
            <select class="category-select" id="home-category-select" aria-label="Filter projects by category">
              <option value="ALL" ${activeCat === 'ALL' ? 'selected' : ''}>All Categories (${baseForScale.length})</option>
              ${categories
                .map((cat) => {
                  const cCount = baseForScale.filter((p) => p.subcategory === cat).length;
                  return `<option value="${escapeHtml(cat)}" ${activeCat === cat ? 'selected' : ''}>${escapeHtml(cat)} (${cCount})</option>`;
                })
                .join('')}
            </select>
          </div>
        </div>
      </div>
      <div class="project-grid">
        ${items.map(renderProjectCard).join('')}
      </div>
    `;
  }

  function renderPracticePortals(options = {}) {
    const exclude = options.exclude || '';
    const title = options.title || 'Keep Exploring';
    const portals = [
      { id: 'work', href: '#work', cls: 'is-yellow', eyebrow: 'Portfolio & Research', label: 'Work', key: 'PORTAL_WORK' },
      { id: 'services', href: '#services', cls: 'is-purple', eyebrow: 'Services & Consultation', label: 'Services', key: 'PORTAL_SERVICES' },
      { id: 'shop', href: '#shop', cls: 'is-pink', eyebrow: 'Curated Editions', label: 'Shop', key: 'PORTAL_SHOP' },
      { id: 'studio', href: '#studio', cls: 'is-blue', eyebrow: 'Profile & Collaborators', label: 'Studio', key: 'PORTAL_STUDIO' },
    ].filter((p) => p.id !== exclude);

    const gridClass = portals.length === 3 ? 'portal-grid is-three' : 'portal-grid';

    return `
      <!-- Direct Access Portals -->
      <section class="section section-bordered">
        <div class="container">
          <div class="section-header">
            <div>
              <h2 class="section-title">${escapeHtml(title)}</h2>
            </div>
          </div>
          <div class="${gridClass}">
            ${portals
              .map(
                (p) => `
              <a href="${p.href}" class="portal-card ${p.cls}">
                <span class="eyebrow">${escapeHtml(p.eyebrow)}</span>
                <h3>${renderSketchTitle(p.label, p.key)}</h3>
              </a>
            `
              )
              .join('')}
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW: HOME
     ------------------------------------------------------------------------ */
  function renderHome() {
    return `
      ${renderHeroBanner({
        titleHtml: '<h1 class="hero-title">Melipop</h1>',
        subtitleText: DATA.brand.discipline,
        activeScale: state.homeScale,
      })}

      <!-- Interactive Featured & Scale-Filtered Project Grid -->
      <section class="section reveal-on-scroll" id="featured-projects-section">
        <div class="container" id="home-projects-container">
          ${renderHomeProjectsBlock(state.homeScale, state.homeCategory)}
        </div>
      </section>

      ${renderPracticePortals({ title: 'Explore Melipop' })}
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW: WORK (Same Hero Banner & Scale Strip aesthetics + Projects / Research)
     ------------------------------------------------------------------------ */
  function renderWork() {
    const isResearch = state.workTab === 'research';
    const workTabsHtml = `
      <div class="work-mode-tabs ${isResearch ? 'banner-work-tabs' : 'hero-work-tabs'}" role="tablist" aria-label="Work sections">
        <button type="button" role="tab" aria-selected="${!isResearch}" class="work-mode-tab ${!isResearch ? 'is-active' : ''}" data-work-tab="projects">
          Projects by Scale (${DATA.projects.length})
        </button>
        <button type="button" role="tab" aria-selected="${isResearch}" class="work-mode-tab ${isResearch ? 'is-active' : ''}" data-work-tab="research">
          Research &amp; Teaching
        </button>
      </div>
    `;

    if (isResearch) {
      const rgUrl = DATA.researchAndTeaching.researchGateUrl || DATA.studio.links.researchGateUrl;
      return `
        <section class="page-banner banner-research">
          <div class="container">
            <span class="eyebrow">Work · Research, Education, Workshops &amp; Publications</span>
            <h1 class="section-title research-banner-title">${renderSketchTitle('Research & Teaching', 'RESEARCH')}</h1>
            <p class="section-lead">${escapeHtml(DATA.researchAndTeaching.intro)}</p>
            <div class="research-banner-actions">
              ${workTabsHtml}
              <a href="${escapeHtml(rgUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary research-rg-banner-btn">
                ResearchGate Profile ↗
              </a>
            </div>
          </div>
        </section>

        <section class="section" id="work-projects-section">
          <div class="container" id="work-content-container">
            ${renderResearchAndTeaching()}
          </div>
        </section>

        ${renderPracticePortals({ exclude: 'work', title: 'Keep Exploring' })}
      `;
    }

    return `
      ${renderHeroBanner({
        titleHtml: '<h1 class="hero-title hero-title--work">Projects &amp; Research</h1>',
        subtitleText: 'Work · Scale · Research · Teaching',
        activeScale: state.scaleFilter,
        extraHtml: workTabsHtml,
        heroClass: 'hero--work',
      })}

      <section class="section reveal-on-scroll" id="work-projects-section">
        <div class="container" id="work-content-container">
          ${renderProjectsByScale()}
        </div>
      </section>

      ${renderPracticePortals({ exclude: 'work', title: 'Keep Exploring' })}
    `;
  }

  function renderProjectsByScale() {
    const active = state.scaleFilter;
    const baseList = active === 'ALL' ? DATA.projects : DATA.projects.filter((p) => p.scale === active);
    const categories = [...new Set(baseList.map((p) => p.subcategory))];
    const activeCat = categories.includes(state.workCategory) ? state.workCategory : 'ALL';
    const filtered = activeCat === 'ALL' ? baseList : baseList.filter((p) => p.subcategory === activeCat);

    const filterButtons = `
      <div class="filter-bar">
        <div class="scale-filters" role="group" aria-label="Filter projects by scale">
          <button type="button" class="filter-pill ${active === 'ALL' ? 'is-active' : ''}" data-filter="ALL">
            All Scales (${DATA.projects.length})
          </button>
          ${DATA.scales
            .map((s) => {
              const count = DATA.projects.filter((p) => p.scale === s.id).length;
              return `
                <button type="button" class="filter-pill ${active === s.id ? 'is-active' : ''}" data-filter="${s.id}">
                  <strong>${s.id}</strong> ${escapeHtml(s.label)} (${count})
                </button>
              `;
            })
            .join('')}
        </div>
        <span class="filter-count">Showing ${filtered.length} project${filtered.length === 1 ? '' : 's'}</span>
      </div>
      ${
        active !== 'ALL' && categories.length > 1
          ? `
        <div class="category-filters" role="group" aria-label="Filter by category">
          <button type="button" class="filter-pill ${activeCat === 'ALL' ? 'is-active' : ''}" data-work-category="ALL">
            All Categories (${baseList.length})
          </button>
          ${categories
            .map((cat) => {
              const cCount = baseList.filter((p) => p.subcategory === cat).length;
              return `
                <button type="button" class="filter-pill ${activeCat === cat ? 'is-active' : ''}" data-work-category="${escapeHtml(cat)}">
                  ${escapeHtml(cat)} (${cCount})
                </button>
              `;
            })
            .join('')}
        </div>
      `
          : ''
      }
    `;

    if (active !== 'ALL') {
      const scaleObj = DATA.scales.find((s) => s.id === active);
      return `
        ${filterButtons}
        ${renderScaleGroup(scaleObj, filtered)}
      `;
    }

    return `
      ${filterButtons}
      ${DATA.scales
        .map((scaleObj) => {
          const items = DATA.projects.filter((p) => p.scale === scaleObj.id);
          return renderScaleGroup(scaleObj, items);
        })
        .join('')}
    `;
  }

  function renderScaleGroup(scaleObj, items) {
    const scaleTitleHtml = `
      <div class="scale-group-title">
        <span class="scale-badge scale-badge--sketch" data-scale="${scaleObj.id}">${renderSketchTitle(scaleObj.id, `BADGE_${scaleObj.id}`, { centered: true })}</span>
        <h2>${renderSketchTitle(scaleObj.label, scaleObj.id)}</h2>
      </div>
    `;

    // For S Products, preserve the two brief subcategories: Games/toys/books & Object design/prototypes
    if (scaleObj.id === 'S') {
      const subcats = [...new Set(items.map((p) => p.subcategory))];
      return `
        <div class="scale-group">
          <div class="scale-group-header">
            ${scaleTitleHtml}
            <span class="eyebrow">${items.length} projects</span>
          </div>
          ${subcats
            .map((sub) => {
              const subItems = items.filter((p) => p.subcategory === sub);
              return `
                <div class="subgroup-label">${escapeHtml(sub)}</div>
                <div class="project-grid">${subItems.map(renderProjectCard).join('')}</div>
              `;
            })
            .join('')}
        </div>
      `;
    }

    return `
      <div class="scale-group">
        <div class="scale-group-header">
          ${scaleTitleHtml}
          <span class="eyebrow">${items.length} projects</span>
        </div>
        <div class="project-grid">
          ${items.map(renderProjectCard).join('')}
        </div>
      </div>
    `;
  }

  function renderPublicationsList(publications, fallbackUrl, options = {}) {
    const compact = Boolean(options.compact);
    if (compact) {
      return `
        <ol class="publications-list is-compact">
          ${publications
            .map((pub, i) => {
              const num = String(i + 1).padStart(2, '0');
              const href = pub.url || fallbackUrl;
              const metaParts = [pub.type, pub.authors, pub.venue].filter(Boolean);
              return `
                <li class="pub-item-compact">
                  <details class="pub-row-details">
                    <summary class="pub-row-summary">
                      <span class="pub-num">${num}</span>
                      <span class="pub-summary-title">${escapeHtml(pub.title)}</span>
                      <span class="pub-row-chevron" aria-hidden="true">+</span>
                    </summary>
                    <div class="pub-row-body">
                      ${pub.year ? `<div class="pub-meta"><strong>${escapeHtml(pub.year)}</strong>${metaParts.length ? ` · ${escapeHtml(metaParts.join(' · '))}` : ''}</div>` : metaParts.length ? `<div class="pub-meta">${escapeHtml(metaParts.join(' · '))}</div>` : ''}
                      ${pub.desc ? `<p class="pub-desc">${escapeHtml(pub.desc)}</p>` : ''}
                      <div class="pub-row-actions">
                        <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="rect-btn pub-link-btn">
                          Read on ResearchGate ↗
                        </a>
                      </div>
                    </div>
                  </details>
                </li>
              `;
            })
            .join('')}
        </ol>
      `;
    }

    return `
      <ol class="publications-list">
        ${publications
          .map((pub, i) => {
            const num = String(i + 1).padStart(2, '0');
            const href = pub.url || fallbackUrl;
            const metaParts = [pub.type, pub.authors, pub.venue].filter(Boolean);
            return `
              <li class="pub-item">
                <div class="pub-index-col">
                  <span class="pub-num">${num}</span>
                  ${pub.year ? `<span class="pub-year">${escapeHtml(pub.year)}</span>` : ''}
                </div>
                <div class="pub-main">
                  <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="pub-title-link">
                    ${escapeHtml(pub.title)}
                  </a>
                  ${metaParts.length ? `<div class="pub-meta">${escapeHtml(metaParts.join(' · '))}</div>` : ''}
                  ${pub.desc ? `<p class="pub-desc">${escapeHtml(pub.desc)}</p>` : ''}
                </div>
                <div class="pub-action">
                  <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="rect-btn pub-link-btn">
                    Read ↗
                  </a>
                </div>
              </li>
            `;
          })
          .join('')}
      </ol>
    `;
  }

  function renderResearchAndTeaching() {
    const rt = DATA.researchAndTeaching;
    const rgUrl = rt.researchGateUrl || DATA.studio.links.researchGateUrl;
    const stScale = state.studentScale;
    const studentItems =
      stScale === 'ALL'
        ? rt.designEducation.parametricDesign.studentWork
        : rt.designEducation.parametricDesign.studentWork.filter((w) => w.scale === stScale);

    return `
      <div class="research-grid">
        <!-- 01. Computational Design Research -->
        <article class="research-card is-wide is-accent-yellow">
          <div class="research-card-head">
            <span class="research-num">01</span>
            <h3>Computational Design Research</h3>
          </div>
          <div class="research-two-col">
            <div class="research-subblock">
              <h4>${escapeHtml(rt.computationalResearch.applied.title)}</h4>
              <ul class="clean-list">
                ${rt.computationalResearch.applied.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
              </ul>
            </div>
            <div class="research-subblock">
              <h4>${escapeHtml(rt.computationalResearch.academic.title)}</h4>
              <ul class="clean-list">
                ${rt.computationalResearch.academic.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
              </ul>
            </div>
          </div>
        </article>

        <!-- 02. Design Education (full width with S/M/L student showcase) -->
        <article class="research-card is-wide is-accent-blue">
          <div class="research-card-head">
            <span class="research-num">02</span>
            <h3>Design Education</h3>
          </div>
          <div class="research-subblock">
            <h4>${escapeHtml(rt.designEducation.objectDesign.title)} · <span style="font-weight:400; color:var(--ink-muted)">${escapeHtml(rt.designEducation.objectDesign.institution)}</span></h4>
            <p style="margin:0; color:var(--ink-muted); font-size:0.94rem;">${escapeHtml(rt.designEducation.objectDesign.summary)}</p>
          </div>
          <div class="research-subblock">
            <h4>${escapeHtml(rt.designEducation.parametricDesign.title)} · <span style="font-weight:400; color:var(--ink-muted)">${escapeHtml(rt.designEducation.parametricDesign.institution)}</span></h4>
            <ul class="clean-list">
              ${rt.designEducation.parametricDesign.points.map((pt) => `<li>${escapeHtml(pt)}</li>`).join('')}
            </ul>

            <div class="student-showcase">
              <div class="student-showcase-head">
                <span class="eyebrow" style="font-size:0.7rem;">Selected Student Work · S / M / L</span>
                <div class="scale-filters">
                  ${['ALL', 'S', 'M', 'L']
                    .map(
                      (sc) => `
                    <button type="button" class="rect-btn student-scale-btn ${stScale === sc ? 'is-active' : ''}" data-student-scale="${sc}">
                      ${sc === 'ALL' ? 'All' : sc}
                    </button>
                  `
                    )
                    .join('')}
                </div>
              </div>
              <div class="student-grid">
                ${studentItems
                  .map(
                    (st) => `
                  <div class="student-item" data-scale="${st.scale}">
                    <span class="student-item-bar" data-scale="${st.scale}" aria-hidden="true"></span>
                    <div class="student-item-body">
                      <span class="student-item-scale">${st.scale}</span>
                      <strong>${escapeHtml(st.title)}</strong>
                      <span>${escapeHtml(st.method)}</span>
                      <div class="student-item-credit">${escapeHtml(st.student)}</div>
                    </div>
                  </div>
                `
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </article>

        <!-- 03. Workshops -->
        <article class="research-card is-wide is-accent-pink">
          <div class="research-card-head">
            <span class="research-num">03</span>
            <h3>Workshops</h3>
          </div>
          <div class="research-subblock">
            <ul class="clean-list">
              ${rt.workshops
                .map((w) => `<li><strong>${escapeHtml(w.title)}</strong> — ${escapeHtml(w.desc)}</li>`)
                .join('')}
            </ul>
          </div>
        </article>

        <!-- 04. Technical Profile, Papers & BIPV / BIM -->
        <article class="research-card is-wide is-accent-purple" id="research-publications">
          <div class="research-card-head is-split">
            <div class="research-card-title-group">
              <span class="research-num">04</span>
              <h3>Technical Profile · Papers, BIPV &amp; BIM</h3>
              <span class="eyebrow">Powered by Melicia Planchart</span>
            </div>
            <a href="technical.html" class="btn btn-blue">
              Open Technical Profile &amp; CV ↗
            </a>
          </div>
          <div class="research-subblock">
            <p style="margin:0; color:var(--ink-muted); font-size:0.95rem;">
              Computational design, BIPV façade engineering (DHL LEJ, DemoCube), Revit &amp; Rhino.Inside BIM automation, SKALA Rules App, and all ${rt.publications.length} academic ResearchGate publications live in a dedicated technical dossier and printable CV.
            </p>
          </div>
        </article>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW: SERVICES & PRICING
     ------------------------------------------------------------------------ */
  function renderServices() {
    const sv = DATA.services;
    const links = DATA.studio.links;
    return `
      <section class="page-banner banner-services">
        <div class="container">
          <span class="eyebrow">Services · ${escapeHtml(sv.availability)}</span>
          <h1 class="section-title services-banner-title">${renderSketchTitle('Services', 'SERVICES')}</h1>
          <p class="section-lead">${escapeHtml(sv.intro)}</p>
        </div>
      </section>

      <section class="section" id="services-packages">
        <div class="container">
          <div class="services-block">
            <div class="roadmap-head">
              <div>
                <span class="eyebrow">01 · Project Roadmap</span>
              </div>
              ${
                links.bookingUrl
                  ? `<a href="${escapeHtml(links.bookingUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-yellow">Book Free Initial Consultation ↗</a>`
                  : `<button type="button" class="btn btn-yellow" data-inquire-topic="Free 30-min Initial Consultation">Book Free Initial Consultation →</button>`
              }
            </div>
            <div class="roadmap-journey">
              <svg class="roadmap-wave-svg" viewBox="0 0 1200 180" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="roadmap-flow-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stop-color="#C9E600" />
                    <stop offset="35%" stop-color="#FF4A1C" />
                    <stop offset="70%" stop-color="#0033D6" />
                    <stop offset="100%" stop-color="#8B5CF6" />
                  </linearGradient>
                  <path id="roadmap-curve-path" d="M 30 88 C 65 68, 90 68, 120 68 C 220 68, 260 112, 360 112 C 460 112, 500 68, 600 68 C 700 68, 740 112, 840 112 C 940 112, 980 68, 1080 68 C 1118 68, 1146 76, 1175 88" />
                </defs>
                <use href="#roadmap-curve-path" class="roadmap-wave-base" />
                <use href="#roadmap-curve-path" class="roadmap-wave-flow" stroke="url(#roadmap-flow-grad)" />
                <circle class="roadmap-wave-dot" r="5.5" fill="#FF4A1C">
                  <animateMotion dur="7.5s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#roadmap-curve-path" />
                  </animateMotion>
                </circle>
              </svg>
              <ol class="services-roadmap">
                ${sv.roadmap
                  .map(
                    (step, idx) => `
                  <li class="roadmap-step is-accent-${escapeHtml(step.accent)} ${idx % 2 === 1 ? 'is-wave-low' : 'is-wave-high'}" style="--step-idx:${idx};">
                    <div class="roadmap-orb" aria-hidden="true">
                      <span class="roadmap-orb-aura"></span>
                      <span class="roadmap-orb-ring"></span>
                      <span class="roadmap-orb-core">${escapeHtml(step.num)}</span>
                    </div>
                    <div class="roadmap-step-body">
                      <span class="roadmap-tag ${step.isFree ? 'is-free' : ''}">${escapeHtml(step.tag)}</span>
                      <h3>${escapeHtml(step.title)}</h3>
                      <p>${escapeHtml(step.summary)}</p>
                    </div>
                  </li>
                `
                  )
                  .join('')}
              </ol>
            </div>
          </div>

          <div class="services-block services-block--list">
            <span class="eyebrow">02 · Project Services</span>
            <ul class="services-list">
              ${sv.list
                .map(
                  (item) => `
                <li class="service-row">
                  ${
                    item.scales && item.scales.length
                      ? `<span class="service-scale-pair">${item.scales
                          .map((sc) => `<span class="service-scale-pill is-${escapeHtml(sc.accent)}">${escapeHtml(sc.label)}</span>`)
                          .join('')}</span>`
                      : `<span class="service-scale-pill is-${escapeHtml(item.accent)}">${escapeHtml(item.scale)}</span>`
                  }
                  <div class="service-row-main">
                    <h3>${escapeHtml(item.title)}</h3>
                    <p>${escapeHtml(item.summary)}</p>
                  </div>
                  <span class="service-row-price">${escapeHtml(item.price)}</span>
                  <button type="button" class="rect-btn service-row-cta" data-inquire-topic="${escapeHtml(item.topic)}">Inquire →</button>
                </li>
              `
                )
                .join('')}
            </ul>
          </div>

          <div class="services-contact-panel" id="services-contact">
            <div class="services-contact-intro">
              <span class="eyebrow">03 · Direct Inquiry</span>
              <h3>Tell us about your space or project</h3>
              <p>${escapeHtml(sv.availability)} · Replies within 48 h.</p>
              <a href="mailto:${escapeHtml(links.email)}" class="btn btn-pink" style="margin-top:1rem;">Email the Studio</a>
            </div>
            <form class="contact-form" id="contact-form">
              <div class="form-row">
                <div class="field">
                  <label for="c-name">Name</label>
                  <input id="c-name" name="name" type="text" required placeholder="Your name" />
                </div>
                <div class="field">
                  <label for="c-email">Email</label>
                  <input id="c-email" name="email" type="email" required placeholder="you@example.com" />
                </div>
              </div>
              <div class="field">
                <label for="c-topic">Service</label>
                <select id="c-topic" name="topic">
                  <option>Free 30-min Initial Consultation</option>
                  <option>Space Curation</option>
                  <option>Full Project &amp; Renovation</option>
                  <option>Products, Games &amp; Objects</option>
                  <option>Computational Design &amp; BIM</option>
                  <option>Workshops &amp; Talks</option>
                  <option>Shop Edition Inquiry</option>
                  <option>General Inquiry</option>
                </select>
              </div>
              <div class="field">
                <label for="c-message">Message</label>
                <textarea id="c-message" name="message" required placeholder="Location, scope, rough timeline..."></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="justify-content:center;">Send Inquiry →</button>
              <div class="form-feedback" id="contact-feedback" role="status"></div>
            </form>
          </div>
        </div>
      </section>

      ${renderPracticePortals({ exclude: 'services', title: 'Keep Exploring' })}
    `;
  }

  /* ------------------------------------------------------------------------
     ZOOLORIKO° SERIES & NEXT DROPS HELPERS
     ------------------------------------------------------------------------ */
  function getZoolorikoSeries(onlyNextDrops) {
    const all = (DATA.shop && DATA.shop.zoolorikoSeries) || [];
    return onlyNextDrops ? all.filter((a) => a.isNextDrop) : all;
  }

  function getZooAngle(animal) {
    const stored = state.zooAngles[animal.id];
    if (stored && animal.views && animal.views[stored]) return stored;
    return animal.defaultAngle || Object.keys(animal.views || {})[0] || 'iso';
  }

  function getZooAngleLabel(key, short) {
    const mapShort = { photo: 'Box', iso: '3D', side: 'Side', rear: '3/4', sheet: 'Sheet' };
    const mapLong = {
      photo: 'Packaging / Photo',
      iso: '3D Isometric',
      side: 'Side View',
      rear: '3/4 Rear',
      sheet: 'Flat-Pack Sheet',
    };
    return (short ? mapShort[key] : mapLong[key]) || key;
  }

  function isZooPhotoView(animal, angleKey) {
    const src = (animal.views && animal.views[angleKey]) || '';
    return angleKey === 'photo' || angleKey === 'sheet' || /\.jpg$/i.test(src);
  }

  function renderZoolorikoAnimalCard(animal, { teaserMode = false } = {}) {
    const angle = getZooAngle(animal);
    const imgSrc = (animal.views && animal.views[angle]) || '';
    const isPhoto = isZooPhotoView(animal, angle);
    const viewKeys = Object.keys(animal.views || {});

    return `
      <article class="zoo-animal-card ${teaserMode ? 'is-teaser' : ''}" data-open-zoo-animal="${escapeHtml(animal.id)}" tabindex="0" role="button" aria-label="Explore ${escapeHtml(animal.name)} 3D kit">
        <div class="zoo-stage ${isPhoto ? 'is-photo' : ''}">
          <div class="zoo-stage-grid" aria-hidden="true"></div>
          <div class="zoo-stage-top">
            <span class="zoo-drop-pill ${animal.isNextDrop ? 'is-drop' : 'is-edition'}">${escapeHtml(animal.drop)}</span>
            ${
              viewKeys.length > 1
                ? `<div class="zoo-angle-pills" role="group" aria-label="Switch view for ${escapeHtml(animal.name)}">
                    ${viewKeys
                      .map(
                        (k) => `
                      <button type="button" class="zoo-angle-btn ${angle === k ? 'is-active' : ''}" data-zoo-angle-animal="${escapeHtml(animal.id)}" data-zoo-angle="${escapeHtml(k)}">
                        ${escapeHtml(getZooAngleLabel(k, true))}
                      </button>
                    `
                      )
                      .join('')}
                  </div>`
                : ''
            }
          </div>

          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(animal.name)} — ${escapeHtml(getZooAngleLabel(angle, false))}"
            class="zoo-stage-img ${isPhoto ? 'is-cover' : 'is-cutout'} ${teaserMode ? 'zoo-teaser-silhouette' : ''}"
            loading="lazy"
          />

          ${
            teaserMode
              ? `<span class="zoo-teaser-hint">Hover to reveal</span>`
              : ''
          }

          <div class="zoo-palette-dots" aria-hidden="true">
            ${(animal.palette || []).map((c) => `<span style="background:${escapeHtml(c)}"></span>`).join('')}
          </div>
        </div>

        <div class="zoo-card-body">
          <div class="zoo-card-head">
            <h3 class="zoo-card-title">${escapeHtml(animal.name)}<span class="zoo-deg">°</span></h3>
            <span class="zoo-card-badge" style="border-color:${escapeHtml(animal.accent)}; color:${escapeHtml(animal.accent)};">${escapeHtml(animal.badge)}</span>
          </div>
          <p class="zoo-card-sci">${escapeHtml(animal.scientific)} · ${escapeHtml(animal.habitat)}</p>
          <p class="zoo-card-desc">${escapeHtml(animal.description)}</p>

          <div class="zoo-specs-row">
            ${(animal.wildStats || [])
              .map(
                (st) => `<div><strong>${escapeHtml(st.value)}</strong><span>${escapeHtml(st.label)}</span></div>`
              )
              .join('')}
          </div>

          <div class="zoo-card-foot">
            <span class="zoo-card-cta">${animal.isNextDrop ? 'Explore Species &amp; Notify →' : 'Explore Species →'}</span>
          </div>
        </div>
      </article>
    `;
  }

  function renderZoolorikoNextDropsSection() {
    const allDrops = getZoolorikoSeries(true);
    if (!allDrops.length) return '';

    return `
      <section class="section section-bordered zoo-next-drops-section" id="shop-next-drops">
        <div class="container">
          <div class="zoo-drops-header">
            <div>
              <span class="eyebrow">Upcoming Editions · Amazonas Collection</span>
              <h2 class="section-title" style="margin-top:0.35rem;">Next Drops — Zooloriko°</h2>
              <p class="section-lead" style="margin-top:0.45rem; max-width:62ch;">
                Five upcoming flat-pack 3D wildlife kits currently in prototyping and production prep. Inspect each species and join the drop waitlist.
              </p>
            </div>
          </div>

          <div class="zoo-series-grid">
            ${allDrops.map((a) => renderZoolorikoAnimalCard(a, { teaserMode: false })).join('')}
          </div>

          <div class="zoo-roadmap-box">
            <div class="zoo-roadmap-head">
              <span class="eyebrow">Release Roadmap · Amazonas Series (${allDrops.length}/${allDrops.length} Designed)</span>
            </div>
            <div class="zoo-roadmap-rail">
              ${allDrops
                .map(
                  (a) => `
                <button type="button" class="zoo-roadmap-item" data-open-zoo-animal="${escapeHtml(a.id)}">
                  <span class="zoo-roadmap-drop">${escapeHtml(a.drop)}</span>
                  <strong>${escapeHtml(a.name)}°</strong>
                  <span class="zoo-roadmap-meta">${escapeHtml(a.roadmapNote || a.habitat)}</span>
                </button>
              `
                )
                .join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function openZoolorikoAnimalModal(animalId, returnProjectId) {
    const all = getZoolorikoSeries(false);
    const animal = all.find((a) => a.id === animalId);
    if (!animal) return;

    let activeAngle = getZooAngle(animal);
    let factIdx = 0;
    let uvOn = false;

    const renderInspector = () => {
      const viewKeys = Object.keys(animal.views || {});
      const imgSrc = (animal.views && animal.views[activeAngle]) || '';
      const isPhoto = isZooPhotoView(animal, activeAngle);
      const facts = animal.facts || [];

      modalBreadcrumb.innerHTML = `
        <span class="brand-pill">ZOOLORIKO°</span>
        <span>${escapeHtml(animal.drop)}</span>
        <span>·</span>
        <span>${escapeHtml(animal.badge)}</span>
      `;

      modalBody.innerHTML = `
        ${
          returnProjectId
            ? `<div class="zoo-modal-back-row">
                 <button type="button" class="rect-btn" id="zoo-back-to-project">← Back to Zooloriko Series</button>
               </div>`
            : ''
        }

        <div class="zoo-inspector-stage ${isPhoto ? 'is-photo' : ''} ${uvOn ? 'is-uv-bg' : ''}">
          <div class="zoo-stage-grid" aria-hidden="true"></div>
          ${
            animal.uvEasterEgg
              ? `<button type="button" class="zoo-uv-toggle ${uvOn ? 'is-active' : ''}" id="zoo-uv-toggle">
                   ${uvOn ? '✦ UV Light Active' : '✦ Test UV Glow'}
                 </button>`
              : ''
          }
          <img
            src="${escapeHtml(imgSrc)}"
            alt="${escapeHtml(animal.name)} — ${escapeHtml(getZooAngleLabel(activeAngle, false))}"
            class="zoo-inspector-img ${isPhoto ? 'is-cover' : 'is-cutout'} ${uvOn ? 'zoo-uv-glow' : ''}"
          />
          ${
            viewKeys.length > 1
              ? `<div class="zoo-inspector-angles" role="group" aria-label="Angle selector">
            ${viewKeys
              .map(
                (k) => `
              <button type="button" class="filter-pill ${activeAngle === k ? 'is-active' : ''}" data-inspector-angle="${escapeHtml(k)}">
                ${escapeHtml(getZooAngleLabel(k, false))}
              </button>
            `
              )
              .join('')}
          </div>`
              : ''
          }
        </div>

        <div class="detail-title-row">
          <h2 class="detail-title" id="modal-title">${escapeHtml(animal.name)}<span class="zoo-deg">°</span></h2>
          <span class="detail-status-pill ${animal.isNextDrop ? 'is-planning' : 'is-built'}">${escapeHtml(animal.isNextDrop ? `Next Drop · ${animal.drop}` : 'Small-Batch Edition')}</span>
        </div>
        <p class="detail-subtitle">${escapeHtml(animal.scientific)} · ${escapeHtml(animal.habitat)}</p>

        <div class="detail-sections">
          <div class="detail-block">
            <div class="detail-block-label">01 · Species Story</div>
            <p>${escapeHtml(animal.description)}</p>
          </div>

          <div class="detail-block">
            <div class="detail-block-label">02 · Wildlife Profile · Size, Lifespan &amp; Habits</div>
            <div class="zoo-specs-row zoo-specs-row--lg">
              ${(animal.wildStats || [])
                .map(
                  (st) => `<div><strong>${escapeHtml(st.value)}</strong><span>${escapeHtml(st.label)}</span></div>`
                )
                .join('')}
            </div>
            <p style="margin-top:0.85rem;">${escapeHtml(animal.wildNote || '')}</p>
          </div>

          ${
            facts.length
              ? `
            <div class="detail-block">
              <div class="zoo-facts-head">
                <div class="detail-block-label" style="margin:0;">03 · Did You Know? (${factIdx + 1} / ${facts.length})</div>
                <div class="zoo-facts-nav">
                  <button type="button" class="rect-btn" id="zoo-fact-prev" aria-label="Previous fact">‹</button>
                  <button type="button" class="rect-btn" id="zoo-fact-next" aria-label="Next fact">›</button>
                </div>
              </div>
              <p class="zoo-fact-quote">“${escapeHtml(facts[factIdx])}”</p>
            </div>
          `
              : ''
          }

          <div class="detail-block">
            <div class="detail-block-label">04 · ${animal.isNextDrop ? 'Reserve / Drop Notification' : 'Order Edition'}</div>
            <p style="margin-bottom:1rem;">
              ${
                animal.isNextDrop
                  ? `Want to be notified as soon as <strong>Zooloriko — ${escapeHtml(animal.name)}° (${escapeHtml(animal.drop)})</strong> launches?`
                  : `Interested in the small-batch <strong>Zooloriko — ${escapeHtml(animal.name)}°</strong> flat-pack kit?`
              }
            </p>
            <button type="button" class="btn btn-pink" id="zoo-inquire-btn">
              ${animal.isNextDrop ? `Notify me for ${escapeHtml(animal.name)}° →` : `Inquire / Order ${escapeHtml(animal.name)}° →`}
            </button>
          </div>
        </div>
      `;

      const backBtn = document.getElementById('zoo-back-to-project');
      if (backBtn && returnProjectId) {
        backBtn.addEventListener('click', () => openProjectModal(returnProjectId));
      }

      const uvBtn = document.getElementById('zoo-uv-toggle');
      if (uvBtn) {
        uvBtn.addEventListener('click', () => {
          uvOn = !uvOn;
          renderInspector();
        });
      }

      modalBody.querySelectorAll('[data-inspector-angle]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeAngle = btn.dataset.inspectorAngle;
          state.zooAngles[animal.id] = activeAngle;
          renderInspector();
        });
      });

      const prevFact = document.getElementById('zoo-fact-prev');
      const nextFact = document.getElementById('zoo-fact-next');
      if (prevFact && facts.length) {
        prevFact.addEventListener('click', () => {
          factIdx = (factIdx - 1 + facts.length) % facts.length;
          renderInspector();
        });
      }
      if (nextFact && facts.length) {
        nextFact.addEventListener('click', () => {
          factIdx = (factIdx + 1) % facts.length;
          renderInspector();
        });
      }

      const inquireBtn = document.getElementById('zoo-inquire-btn');
      if (inquireBtn) {
        inquireBtn.addEventListener('click', () => {
          state.pendingTopic = 'Shop Edition Inquiry';
          state.pendingSubject = animal.isNextDrop
            ? `Zooloriko Next Drop Waitlist: ${animal.name} (${animal.drop})`
            : `Order: Zooloriko — ${animal.name}`;
          state.pendingMessage = animal.isNextDrop
            ? `Hi Melicia,\n\nPlease notify me when Zooloriko — ${animal.name}° (${animal.drop}) is released! I'm interested in reserving this Zooloriko kit.\n\nName & Address: [Your name and address]\nCity / Country: [Your location]\n\nThank you!`
            : `Hi Melicia,\n\nI would like to inquire about ordering "Zooloriko — ${animal.name}°". Could you let me know availability, price, and shipping?\n\nName & Address: [Your name and address]\nCity / Country: [Your location]\n\nThank you!`;
          closeModal();
          window.location.hash = '#services/contact';
        });
      }

      applyBrandFont(modalBreadcrumb);
      applyBrandFont(modalBody);
      bindModalLightbox();
    };

    activeModalGallery = null;
    activeModalGalleryIdx = 0;
    renderInspector();
    showModal();
  }

  function bindZoolorikoSeriesEvents(root, returnProjectId) {
    if (!root) return;

    const refreshShopNextDrops = () => {
      const currentSection = document.getElementById('shop-next-drops');
      if (currentSection && currentSection.parentNode) {
        const wrapper = document.createElement('div');
        wrapper.innerHTML = renderZoolorikoNextDropsSection().trim();
        const nextSection = wrapper.firstElementChild;
        if (nextSection) {
          currentSection.parentNode.replaceChild(nextSection, currentSection);
          applyBrandFont(nextSection);
          bindZoolorikoSeriesEvents(nextSection, null);
          return;
        }
      }
      render();
    };

    root.querySelectorAll('[data-zoo-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.zooFilter = btn.dataset.zooFilter;
        refreshShopNextDrops();
      });
    });

    root.querySelectorAll('[data-zoo-teaser]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.zooTeaser = btn.dataset.zooTeaser === 'true';
        refreshShopNextDrops();
      });
    });

    root.querySelectorAll('[data-zoo-angle-animal]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const aId = btn.dataset.zooAngleAnimal;
        const ang = btn.dataset.zooAngle;
        state.zooAngles[aId] = ang;

        const animal = getZoolorikoSeries(false).find((a) => a.id === aId);
        const card = btn.closest('.zoo-animal-card');
        if (animal && card) {
          const stage = card.querySelector('.zoo-stage');
          const img = card.querySelector('.zoo-stage-img');
          const isPhoto = isZooPhotoView(animal, ang);
          const imgSrc = (animal.views && animal.views[ang]) || '';
          if (stage) stage.classList.toggle('is-photo', isPhoto);
          if (img && imgSrc) {
            img.src = imgSrc;
            img.alt = `${animal.name} — ${getZooAngleLabel(ang, false)}`;
            img.classList.toggle('is-cover', isPhoto);
            img.classList.toggle('is-cutout', !isPhoto);
          }
          card.querySelectorAll('[data-zoo-angle-animal]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.zooAngle === ang);
          });
          return;
        }

        if (returnProjectId) {
          openProjectModal(returnProjectId);
        } else {
          refreshShopNextDrops();
        }
      });
    });

    root.querySelectorAll('[data-open-zoo-animal]').forEach((card) => {
      const open = () => openZoolorikoAnimalModal(card.dataset.openZooAnimal, returnProjectId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     VIEW: SHOP
     ------------------------------------------------------------------------ */
  function renderShop() {
    return `
      <section class="page-banner banner-shop">
        <div class="container">
          <span class="eyebrow">Shop · Small-Batch Games &amp; Flat-Pack Editions</span>
          <h1 class="section-title shop-banner-title">${renderSketchTitle('Curated Editions', 'SHOP')}</h1>
          <p class="section-lead">${escapeHtml(DATA.shop.intro)}</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="shop-grid">
            ${DATA.shop.items
              .map(
                (item) => `
              <button type="button" class="shop-card ${item.isNextDrop ? 'shop-card--drop' : ''}" data-open-shop="${escapeHtml(item.id)}">
                <div class="project-card-scale-bar" data-scale="S">
                  <span class="card-scale-letter">${renderCutoutScaleLetter('S')}</span>
                  <span class="card-scale-label">${
                    item.isNextDrop
                      ? renderSketchTitle('Next Drop', 'NEXT DROP')
                      : renderSketchTitle('Edition', 'EDITION')
                  }</span>
                </div>
                <div class="shop-card-media">
                  ${
                    item.isNextDrop
                      ? `<span class="zoo-drop-pill is-edition">${escapeHtml(item.dropLabel || 'Next Drop')}</span>`
                      : ''
                  }
                  ${renderMedia(item, 'S')}
                </div>
                <div class="shop-card-body">
                  <h2 class="project-card-title">${escapeHtml(item.title)}</h2>
                  <span class="project-card-sub">${escapeHtml(item.status)}</span>
                </div>
              </button>
            `
              )
              .join('')}
            ${
              getZoolorikoSeries(true).length
                ? `
              <button type="button" class="shop-card shop-card--next-drops" data-scroll-to="shop-next-drops">
                <div class="shop-drops-card-strip" aria-hidden="true">
                  ${getZoolorikoSeries(true)
                    .map((a) => {
                      const img = (a.views && a.views[a.defaultAngle || 'photo']) || '';
                      return img ? `<img class="is-zoo-thumb" src="${escapeHtml(img)}" alt="" loading="lazy" />` : '';
                    })
                    .join('')}
                </div>
                <div class="shop-drops-card-body">
                  <span class="shop-drops-kicker">ZOOLORIKO° AMAZONAS · 5 UPCOMING SPECIES</span>
                  <h2 class="shop-drops-title">Next Drops ↓</h2>
                  <p class="shop-drops-sub">Explore the 5 upcoming 3D flat-pack wildlife kits</p>
                </div>
              </button>
            `
                : ''
            }
          </div>
        </div>
      </section>

      ${renderZoolorikoNextDropsSection()}

      ${renderPracticePortals({ exclude: 'shop', title: 'Keep Exploring' })}
    `;
  }

  /* ------------------------------------------------------------------------
     VIEW: STUDIO / ABOUT
     ------------------------------------------------------------------------ */
  function renderStudio() {
    const st = DATA.studio;
    const partners = st.collaborators.filter((c) => c.type === 'person');
    const orgs = st.collaborators.filter((c) => c.type !== 'person');
    const renderCollabItem = (c, idx, isClone) => {
      const sub = c.role ? `${c.role} · ${c.context}` : c.context;
      const dotAccents = ['yellow', 'pink', 'blue', 'purple'];
      const dot = dotAccents[idx % dotAccents.length];
      const cloneAttrs = isClone ? ' tabindex="-1" aria-hidden="true"' : '';
      const inner = `
        <span class="collab-dot is-${dot}" aria-hidden="true"></span>
        <span class="collab-marquee-text">
          <strong>${escapeHtml(c.name)}</strong>
          <span>${escapeHtml(sub)}</span>
        </span>
      `;
      if (c.href) {
        const extAttrs = /^https?:/i.test(c.href) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${escapeHtml(c.href)}" class="collab-marquee-item"${extAttrs}${cloneAttrs}>${inner}</a>`;
      }
      return `<button type="button" class="collab-marquee-item" ${c.projectId ? `data-open-project="${escapeHtml(c.projectId)}"` : ''}${cloneAttrs}>${inner}</button>`;
    };

    const trajAccents = ['yellow', 'pink', 'blue', 'purple', 'yellow', 'pink'];

    return `
      <section class="page-banner banner-studio">
        <div class="container">
          <span class="eyebrow">Studio · Profile, Trajectory &amp; Collaborators</span>
          <h1 class="section-title studio-banner-title">${renderSketchTitle('Make. Play. Transform.', 'STUDIO')}</h1>
        </div>
      </section>

      <section class="section">
        <div class="container studio-stack">
          <div class="studio-hero-constellation">
            ${
              st.cv && st.cv.capabilities && st.cv.capabilities.length
                ? (() => {
                    // Radial sunburst keywords: words themselves act as clean rays radiating out from each circle (zero cables)
                    const rayConfigs = [
                      {
                        f: 0,
                        accent: 'yellow',
                        cx: 380,
                        cy: 186,
                        r: 122,
                        // 9 rays fanning cleanly across upper sky (-156° to -24°); shortest word at zenith
                        startDeg: -156,
                        endDeg: -24,
                        words: [
                          'Design Thinking',
                          'Architecture',
                          'Interiors',
                          'Color Schemes',
                          'Textures',
                          'Lighting',
                          'Space Curation',
                          'Furniture',
                          'Products',
                        ],
                      },
                      {
                        f: 1,
                        accent: 'pink',
                        cx: 290,
                        cy: 342,
                        r: 122,
                        // 11 rays fanning cleanly along lower-left arc (98° to 218°)
                        startDeg: 98,
                        endDeg: 218,
                        words: [
                          'UX',
                          '3D',
                          'CNC',
                          'Laser',
                          '3D Print',
                          'Hands-On',
                          'Grasshopper',
                          'Form-Finding',
                          'Rationalization',
                          'Digital Fabrication',
                          'Parametric Modeling',
                        ],
                      },
                      {
                        f: 2,
                        accent: 'blue',
                        cx: 470,
                        cy: 342,
                        r: 122,
                        // 8 rays fanning cleanly along lower-right arc (-28° to 80°)
                        startDeg: -28,
                        endDeg: 80,
                        words: [
                          'Computational Lead',
                          'Product Development',
                          'Product Ownership',
                          'Project Coordination',
                          'Research',
                          'Teaching',
                          'Mentoring',
                          'Workshops',
                        ],
                      },
                    ];

                    const raysMarkup = rayConfigs
                      .map((cfg) => {
                        const count = cfg.words.length;
                        // Subtle artisanal off-center radial stagger (distance + gentle angle offset)
                        const distJitter = [0, 9, 3, 13, 5, 11, 2, 12, 6, 10, 4];
                        const angleJitter = [-2.2, 1.8, -1.4, 2.4, -0.8, 1.9, -2.1, 1.2, -1.5, 2.0, -1.0];
                        return cfg.words
                          .map((word, idx) => {
                            const baseDeg =
                              count === 1
                                ? (cfg.startDeg + cfg.endDeg) / 2
                                : cfg.startDeg + (idx * (cfg.endDeg - cfg.startDeg)) / (count - 1);
                            const deg = baseDeg + angleJitter[idx % angleJitter.length];
                            const rad = (deg * Math.PI) / 180;
                            const dist = cfg.r + 12 + distJitter[idx % distJitter.length];
                            const px = (cfg.cx + Math.cos(rad) * dist).toFixed(1);
                            const py = (cfg.cy + Math.sin(rad) * dist).toFixed(1);
                            // Normalize angle to -180..180 so every word stays upright & readable
                            let norm = ((deg + 180) % 360 + 360) % 360 - 180;
                            const isLeft = norm <= -90 || norm > 90;
                            const rot = (isLeft ? norm + 180 : norm).toFixed(1);
                            const anchor = isLeft ? 'end' : 'start';
                            return `
                              <g class="radial-ray is-${cfg.accent} ${isLeft ? 'is-left' : 'is-right'}" data-ray-field="${cfg.f}" style="--ray-i:${idx};" transform="translate(${px}, ${py}) rotate(${rot})">
                                <text class="radial-ray-text" text-anchor="${anchor}" dominant-baseline="central">${escapeHtml(word)}</text>
                              </g>
                            `;
                          })
                          .join('');
                      })
                      .join('');

                    return `
                  <div class="holistic-practice" id="holistic-practice" data-active="all">
                    <div class="holistic-canvas" id="holistic-canvas">
                      <svg class="holistic-svg is-radial-rays" viewBox="-40 -30 840 640" role="img" aria-label="Holistic Melipop practice with radial keywords around Design and Curate, Code and Make, and Lead and Teach">
                        <defs>
                          <path id="holistic-orbit-a" d="M 380 290 C 277 130, 483 130, 380 290 C 200 297, 249 450, 380 290 C 511 450, 560 297, 380 290 Z" />
                        </defs>

                        <g class="holistic-rings" aria-hidden="true">
                          <circle class="holistic-ring-outer" cx="380" cy="290" r="236" />
                          <circle class="holistic-ring-mid" cx="380" cy="290" r="166" />
                          <use href="#holistic-orbit-a" class="holistic-trefoil" />
                        </g>

                        <!-- Radial keyword rays (words themselves radiate outward — zero wires) -->
                        <g class="radial-rays-layer" aria-hidden="true">
                          ${raysMarkup}
                        </g>

                        <!-- Three intersecting holistic fields -->
                        <g class="holistic-field is-yellow" data-holistic="0" tabindex="0" role="button" aria-label="Design and Curate">
                          <circle cx="380" cy="186" r="122" />
                          <text class="holistic-field-label" x="380" y="138" text-anchor="middle">Design &amp; Curate</text>
                        </g>

                        <g class="holistic-field is-pink" data-holistic="1" tabindex="0" role="button" aria-label="Code and Make">
                          <circle cx="290" cy="342" r="122" />
                          <text class="holistic-field-label" x="246" y="376" text-anchor="middle">Code &amp; Make</text>
                        </g>

                        <g class="holistic-field is-blue" data-holistic="2" tabindex="0" role="button" aria-label="Lead and Teach">
                          <circle cx="470" cy="342" r="122" />
                          <text class="holistic-field-label" x="514" y="376" text-anchor="middle">Lead &amp; Teach</text>
                        </g>

                        <!-- Subtle drifting energy particles weaving through the whole -->
                        <g class="holistic-particles" aria-hidden="true">
                          <circle r="4.2" fill="#C9E600">
                            <animateMotion dur="14s" repeatCount="indefinite">
                              <mpath href="#holistic-orbit-a" />
                            </animateMotion>
                          </circle>
                          <circle r="3.8" fill="#FF4A1C">
                            <animateMotion dur="14s" begin="-4.6s" repeatCount="indefinite">
                              <mpath href="#holistic-orbit-a" />
                            </animateMotion>
                          </circle>
                          <circle r="3.8" fill="#0033D6">
                            <animateMotion dur="14s" begin="-9.3s" repeatCount="indefinite">
                              <mpath href="#holistic-orbit-a" />
                            </animateMotion>
                          </circle>
                        </g>

                        <!-- Melipop nucleus at the living center -->
                        <g class="holistic-center is-active" data-holistic="center" tabindex="0" role="button" aria-label="Melipop Holistic Practice — click for sunburst chain reaction">
                          <circle class="holistic-center-ripple" cx="380" cy="290" r="50" />
                          <circle class="holistic-center-ripple is-second" cx="380" cy="290" r="50" />
                          <circle class="holistic-center-ripple is-third" cx="380" cy="290" r="50" />
                          <circle class="holistic-center-aura" cx="380" cy="290" r="64" />
                          <circle class="holistic-center-core" cx="380" cy="290" r="52" />
                          <text id="holistic-center-text" x="380" y="290" text-anchor="middle" dominant-baseline="central" font-family="'Abril Fatface', Georgia, serif">Melipop</text>
                        </g>
                      </svg>
                    </div>
                  </div>
                `;
                  })()
                : ''
            }

          </div>

          <div class="studio-editorial-grid">
            <div class="studio-editorial-col">
              <div class="studio-profile-block">
                <span class="eyebrow">Profile</span>
                ${
                  st.profileLead
                    ? `<p class="profile-lead">${escapeHtml(st.profileLead)}</p>`
                    : ''
                }
                <p class="profile-body">${escapeHtml(st.profile)}</p>
              </div>

              ${
                st.cv
                  ? `
                <div id="studio-cv">
                  <div class="cv-grid">
                    <div class="cv-block">
                      <h4>Additional Studies</h4>
                      <ul class="clean-list">
                        ${(st.cv.furtherStudies || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                      </ul>
                    </div>
                    <div class="cv-block">
                      <h4>Base &amp; Languages</h4>
                      <ul class="clean-list">
                        ${(st.cv.languages || []).map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
                      </ul>
                    </div>
                  </div>
                </div>
              `
                  : ''
              }
            </div>

            <div class="studio-editorial-col">
              <span class="eyebrow">Selected Trajectory</span>
              <ol class="trajectory-timeline">
                ${st.trajectory
                  .map((step, i) => {
                    const parts = step.split(' — ');
                    const role = parts[0] || step;
                    const place = parts.slice(1).join(' — ');
                    const dot = trajAccents[i % trajAccents.length];
                    return `
                  <li class="trajectory-item" style="--t-idx:${i};">
                    <span class="trajectory-node is-${dot}" aria-hidden="true"></span>
                    <div class="trajectory-copy">
                      <strong>${escapeHtml(role)}</strong>
                      ${place ? `<span class="trajectory-place">${escapeHtml(place)}</span>` : ''}
                    </div>
                  </li>
                `;
                  })
                  .join('')}
              </ol>
            </div>
          </div>

          <div id="studio-collaborators">
            <div class="collab-head">
              <span class="eyebrow">Collaborators &amp; Partners</span>
              <span class="collab-hint">Hover to pause · Click to open project</span>
            </div>

            <div class="collab-marquee-group">
              <span class="collab-group-label">Project Partners</span>
              <div class="collab-marquee">
                <div class="collab-track">
                  ${partners.map((c, idx) => renderCollabItem(c, idx, false)).join('')}
                  ${partners.map((c, idx) => renderCollabItem(c, idx, true)).join('')}
                </div>
              </div>
            </div>

            <div class="collab-marquee-group">
              <span class="collab-group-label">Studios &amp; Institutions</span>
              <div class="collab-marquee">
                <div class="collab-track is-reverse">
                  ${orgs.map((c, idx) => renderCollabItem(c, idx + 1, false)).join('')}
                  ${orgs.map((c, idx) => renderCollabItem(c, idx + 1, true)).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="studio-bottom-grid">
            <div class="studio-bottom-profile">
              ${
                st.portrait
                  ? `
                <div class="studio-card studio-portrait-card">
                  <div class="studio-portrait-frame">
                    <img src="${escapeHtml(st.portrait)}" alt="${escapeHtml(st.portraitAlt || 'Melicia Planchart')}" loading="lazy" />
                  </div>
                  <div class="studio-portrait-meta">
                    <strong>Melicia Planchart</strong>
                    <span>Arch., M.Eng. Integrated Design + Lecturer</span>
                    <div class="studio-portrait-contact">
                      <span>${escapeHtml(st.links.location || 'Berlin, Germany')}</span>
                    </div>
                  </div>
                </div>
              `
                  : ''
              }
              <div class="studio-card">
                <span class="eyebrow">Studio Links</span>
                <h3 style="margin-top:0.4rem;">Connect &amp; Resources</h3>
                <div class="studio-links-grid">
                  <a href="${escapeHtml(st.links.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-blue">LinkedIn ↗</a>
                  <a href="mailto:${escapeHtml(st.links.email)}" class="btn btn-pink">Email the Studio</a>
                  <a href="technical.html" class="btn btn-primary studio-link-full">
                    Technical Profile &amp; CV · Computational Design, BIPV &amp; BIM ↗
                  </a>
                </div>
              </div>
            </div>

            <div class="studio-card" id="studio-contact">
              <span class="eyebrow">Contact</span>
              <h3 style="margin-top:0.4rem;">Start a Conversation</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--ink-muted);">
                For spatial or product commissions, workshops, research collaborations, or shop editions.
              </p>
              <form class="contact-form" id="contact-form">
                <div class="form-row">
                  <div class="field">
                    <label for="c-name">Name</label>
                    <input id="c-name" name="name" type="text" required placeholder="Your name" />
                  </div>
                  <div class="field">
                    <label for="c-email">Email</label>
                    <input id="c-email" name="email" type="email" required placeholder="you@example.com" />
                  </div>
                </div>
                <div class="field">
                  <label for="c-topic">Topic</label>
                  <select id="c-topic" name="topic">
                    <option>Free 30-min Initial Consultation</option>
                    <option>Space Curation</option>
                    <option>Full Project &amp; Renovation</option>
                    <option>Products, Games &amp; Objects</option>
                    <option>Computational Design &amp; BIM</option>
                    <option>Workshops &amp; Talks</option>
                    <option>Shop Edition Inquiry</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div class="field">
                  <label for="c-message">Message</label>
                  <textarea id="c-message" name="message" required placeholder="Tell us about your project or inquiry..."></textarea>
                </div>
                <button type="submit" class="btn btn-primary" style="justify-content:center;">Send Inquiry →</button>
                <div class="form-feedback" id="contact-feedback" role="status"></div>
              </form>
            </div>
          </div>
        </div>
      </section>

      ${renderPracticePortals({ exclude: 'studio', title: 'Keep Exploring' })}
    `;
  }

  /* ------------------------------------------------------------------------
     DETAIL MODAL (Project Page: Story / Process / Outcome / Credits)
     ------------------------------------------------------------------------ */
  function openProjectModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;
    state.activeModalProject = project.id;

    modalBreadcrumb.innerHTML = `
      <span class="scale-badge scale-badge--sketch" data-scale="${escapeHtml(project.scale)}">${renderSketchTitle(project.scale, `BADGE_${project.scale}`, { centered: true })}</span>
      <span>${escapeHtml(project.subcategory)}</span>
      <span>·</span>
      <span>${escapeHtml(project.year)}</span>
    `;

    const rawGallery = project.images && project.images.length ? project.images : project.image ? [project.image] : [];
    const gallery = rawGallery.map((item) =>
      typeof item === 'string' ? { src: item, tag: '', label: '', portrait: false } : item
    );
    const hasGallery = gallery.length > 1;
    const firstSlide = gallery[0] || null;
    activeModalGallery = gallery.map((s) => ({
      src: s.src,
      caption: s.label || project.title,
    }));
    activeModalGalleryIdx = 0;
    const tagClassFor = (tag) => {
      const t = String(tag || '').toLowerCase();
      if (t.includes('built') || t.includes('after')) return 'is-after';
      if (t.includes('before')) return 'is-before';
      return 'is-project';
    };

    const mediaMarkup = gallery.length
      ? `
        <div class="detail-gallery" id="detail-gallery">
          <div class="detail-hero detail-gallery-stage ${firstSlide && firstSlide.portrait ? 'is-portrait-slide' : ''}" id="detail-gallery-stage">
            <img id="detail-gallery-main" src="${escapeHtml(firstSlide.src)}" alt="${escapeHtml(firstSlide.label || project.title)}" />
            <span class="gallery-slide-tag ${firstSlide && firstSlide.tag ? tagClassFor(firstSlide.tag) : ''}" id="gallery-slide-tag" ${firstSlide && firstSlide.tag ? '' : 'hidden'}>${escapeHtml((firstSlide && firstSlide.tag) || '')}</span>
            ${
              hasGallery
                ? `
              <div class="detail-gallery-nav">
                <button type="button" class="gallery-arrow" id="gallery-prev" aria-label="Previous project image">←</button>
                <span class="gallery-counter" id="gallery-counter">1 / ${gallery.length}</span>
                <button type="button" class="gallery-arrow" id="gallery-next" aria-label="Next project image">→</button>
              </div>
            `
                : ''
            }
          </div>
          <p class="detail-gallery-caption" id="gallery-slide-caption" ${firstSlide && firstSlide.label ? '' : 'hidden'}>${escapeHtml((firstSlide && firstSlide.label) || '')}</p>
          ${
            hasGallery
              ? `
            <div class="detail-gallery-thumbs" role="tablist" aria-label="Project gallery thumbnails">
              ${gallery
                .map(
                  (slide, idx) => `
                <button type="button" role="tab" class="gallery-thumb ${idx === 0 ? 'is-active' : ''}" data-gallery-idx="${idx}" aria-selected="${idx === 0}" aria-label="View image ${idx + 1} of ${gallery.length}${slide.tag ? ` — ${escapeHtml(slide.tag)}` : ''}">
                  <img src="${escapeHtml(slide.src)}" alt="${escapeHtml(slide.label || `${project.title} — view ${idx + 1}`)}" loading="lazy" />
                  ${slide.tag ? `<span class="gallery-thumb-tag ${tagClassFor(slide.tag)}">${escapeHtml(slide.tag.replace(' · After', '').replace('Design ', ''))}</span>` : ''}
                </button>
              `
                )
                .join('')}
            </div>
          `
              : ''
          }
        </div>
      `
      : `<div class="detail-hero">${renderMedia(project)}</div>`;

    let beforeAfterMarkup = '';
    if (project.beforeAfter) {
      const ba = project.beforeAfter;
      if (ba.mode === 'slider') {
        beforeAfterMarkup = `
          <div class="detail-block before-after-block">
            <div class="before-after-head">
              <div>
                <div class="detail-block-label">Before &amp; After · Built Transformation</div>
                <h3 class="before-after-title">${escapeHtml(ba.title || 'Before & After')}</h3>
              </div>
              ${ba.badge ? `<span class="detail-status-pill is-built">${escapeHtml(ba.badge)}</span>` : ''}
            </div>
            ${ba.note ? `<p class="before-after-note">${escapeHtml(ba.note)}</p>` : ''}
            <div class="ba-showcase-grid">
              <div class="ba-slider-wrap">
                <div class="ba-compare" id="ba-compare" style="--ba-pos: 52%;">
                  <img class="ba-img ba-img-after" src="${escapeHtml(ba.after.src)}" alt="${escapeHtml(ba.after.label)}" loading="lazy" />
                  <div class="ba-before-clip">
                    <img class="ba-img ba-img-before" src="${escapeHtml(ba.before.src)}" alt="${escapeHtml(ba.before.label)}" loading="lazy" />
                  </div>
                  <div class="ba-divider" aria-hidden="true">
                    <span class="ba-handle">↔</span>
                  </div>
                  <span class="ba-pill ba-pill-before">${escapeHtml(ba.before.label)}</span>
                  <span class="ba-pill ba-pill-after">${escapeHtml(ba.after.label)}</span>
                  <input type="range" class="ba-range" id="ba-slider-range" min="0" max="100" value="52" aria-label="Compare before and after renovation" />
                </div>
                <span class="ba-hint">Drag slider left / right to compare</span>
              </div>
              ${
                ba.secondaryBefore && ba.secondaryAfter
                  ? `
                <div class="ba-secondary-stack">
                  <figure class="ba-mini-card">
                    <img src="${escapeHtml(ba.secondaryBefore.src)}" alt="${escapeHtml(ba.secondaryBefore.label)}" loading="lazy" />
                    <figcaption><span class="gallery-slide-tag is-before is-inline">Before</span> ${escapeHtml(ba.secondaryBefore.label.replace(/^Before\s*·\s*/i, ''))}</figcaption>
                  </figure>
                  <figure class="ba-mini-card">
                    <img src="${escapeHtml(ba.secondaryAfter.src)}" alt="${escapeHtml(ba.secondaryAfter.label)}" loading="lazy" />
                    <figcaption><span class="gallery-slide-tag is-after is-inline">Built</span> ${escapeHtml(ba.secondaryAfter.label.replace(/^After\s*·\s*/i, ''))}</figcaption>
                  </figure>
                </div>
              `
                  : ''
              }
            </div>
          </div>
        `;
      } else {
        beforeAfterMarkup = `
          <div class="detail-block before-after-block">
            <div class="before-after-head">
              <div>
                <div class="detail-block-label">Before &amp; Design Proposal</div>
                <h3 class="before-after-title">${escapeHtml(ba.title || 'Before & Design Proposal')}</h3>
              </div>
              ${ba.badge ? `<span class="detail-status-pill is-planning">${escapeHtml(ba.badge)}</span>` : ''}
            </div>
            ${ba.note ? `<p class="before-after-note">${escapeHtml(ba.note)}</p>` : ''}
            <div class="ba-proposal-grid">
              <figure class="ba-proposal-card">
                <div class="ba-proposal-media ${ba.before.portrait ? 'is-portrait' : ''}">
                  <img src="${escapeHtml(ba.before.src)}" alt="${escapeHtml(ba.before.label)}" loading="lazy" />
                  <span class="gallery-slide-tag is-before">${escapeHtml(ba.before.label)}</span>
                </div>
              </figure>
              <figure class="ba-proposal-card">
                <div class="ba-proposal-media ${ba.after.portrait ? 'is-portrait' : ''}">
                  <img src="${escapeHtml(ba.after.src)}" alt="${escapeHtml(ba.after.label)}" loading="lazy" />
                  <span class="gallery-slide-tag is-project">${escapeHtml(ba.after.label)}</span>
                </div>
              </figure>
            </div>
          </div>
        `;
      }
    }

    const zooSeriesMarkup =
      project.id === 'zooloriko'
        ? (() => {
            const allAnimals = getZoolorikoSeries(false);
            if (!allAnimals.length) return '';
            return `
              <div class="detail-block zoo-modal-series-block">
                <div class="zoo-modal-series-head">
                  <div>
                    <div class="detail-block-label">Zooloriko° · Complete Animal Series (${allAnimals.length} Species)</div>
                    <p style="margin:0.25rem 0 0; font-size:0.9rem; color:var(--ink-muted);">
                      Built collector editions (Jaguar &amp; Tucán) plus all 5 upcoming Amazonas Next Drops. Click any animal to explore its wildlife profile, habits &amp; fun facts.
                    </p>
                  </div>
                </div>
                <div class="zoo-series-grid zoo-series-grid--modal">
                  ${allAnimals.map((a) => renderZoolorikoAnimalCard(a, { teaserMode: false })).join('')}
                </div>
              </div>
            `;
          })()
        : '';

    modalBody.innerHTML = `
      ${mediaMarkup}
      <div class="detail-title-row">
        <h2 class="detail-title" id="modal-title">${escapeHtml(project.title)}</h2>
        ${
          project.status
            ? `<span class="detail-status-pill ${String(project.status).toLowerCase().includes('built') ? 'is-built' : 'is-planning'}">${escapeHtml(project.status)}</span>`
            : ''
        }
      </div>
      <p class="detail-subtitle">${escapeHtml(project.role)} · ${escapeHtml(project.studio)}</p>

      <div class="detail-sections">
        ${beforeAfterMarkup}
        ${zooSeriesMarkup}
        <div class="detail-block">
          <div class="detail-block-label">01 · Story</div>
          <p>${escapeHtml(project.story)}</p>
        </div>
        <div class="detail-block">
          <div class="detail-block-label">02 · Process</div>
          <p>${escapeHtml(project.process)}</p>
        </div>
        <div class="detail-block">
          <div class="detail-block-label">03 · Outcome</div>
          <p>${escapeHtml(project.outcome)}</p>
          ${
            project.highlights && project.highlights.length
              ? `
            <ul class="clean-list" style="margin-top:0.9rem;">
              ${project.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
            </ul>
          `
              : ''
          }
        </div>
        <div class="detail-block">
          <div class="detail-block-label">04 · Credits</div>
          <dl class="credits-table">
            <div class="credit-row"><dt>Role</dt><dd>${escapeHtml(project.role)}</dd></div>
            <div class="credit-row"><dt>Studio / Institution</dt><dd>${escapeHtml(project.studio)}</dd></div>
            <div class="credit-row"><dt>Collaborators</dt><dd>${escapeHtml(project.collaborators)}</dd></div>
            <div class="credit-row"><dt>Client</dt><dd>${escapeHtml(project.client)}</dd></div>
            <div class="credit-row"><dt>Location</dt><dd>${escapeHtml(project.location)}</dd></div>
            <div class="credit-row"><dt>Year</dt><dd>${escapeHtml(project.year)}</dd></div>
          </dl>
        </div>
        ${
          project.links && project.links.length
            ? `
          <div class="detail-block">
            <div class="detail-block-label">05 · Links &amp; Resources</div>
            <div class="detail-links">
              ${project.links
                .map((lnk) => {
                  const isInternal = String(lnk.url || '').startsWith('#');
                  return isInternal
                    ? `<a href="${escapeHtml(lnk.url)}" class="btn btn-yellow" data-modal-internal-link>${escapeHtml(lnk.label)}</a>`
                    : `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-yellow">${escapeHtml(lnk.label)}</a>`;
                })
                .join('')}
            </div>
          </div>
        `
            : ''
        }
        <div class="detail-block detail-hire-block">
          <div class="detail-hire-copy">
            <div class="detail-block-label">Work With Melipop</div>
            <p>Similar project in mind?</p>
          </div>
          <div class="detail-hire-actions">
            <a href="#services" class="btn btn-yellow" id="modal-services-link">Services &amp; Rates →</a>
            <button type="button" class="btn btn-primary" id="modal-start-project-btn" data-project-scale="${escapeHtml(project.scale)}">Start a Project</button>
          </div>
        </div>
      </div>
    `;

    const baRange = document.getElementById('ba-slider-range');
    const baCompare = document.getElementById('ba-compare');
    if (baRange && baCompare) {
      baRange.addEventListener('input', () => {
        baCompare.style.setProperty('--ba-pos', `${baRange.value}%`);
      });
    }

    if (hasGallery) {
      let currentIdx = 0;
      const stageEl = document.getElementById('detail-gallery-stage');
      const mainImg = document.getElementById('detail-gallery-main');
      const tagEl = document.getElementById('gallery-slide-tag');
      const captionEl = document.getElementById('gallery-slide-caption');
      const counter = document.getElementById('gallery-counter');
      const thumbs = modalBody.querySelectorAll('[data-gallery-idx]');
      const prev = document.getElementById('gallery-prev');
      const next = document.getElementById('gallery-next');

      function setSlide(idx) {
        currentIdx = (idx + gallery.length) % gallery.length;
        activeModalGalleryIdx = currentIdx;
        const slide = gallery[currentIdx];
        if (mainImg) {
          mainImg.src = slide.src;
          mainImg.alt = slide.label || project.title;
        }
        if (stageEl) {
          stageEl.classList.toggle('is-portrait-slide', Boolean(slide.portrait));
        }
        if (tagEl) {
          if (slide.tag) {
            tagEl.textContent = slide.tag;
            tagEl.className = `gallery-slide-tag ${tagClassFor(slide.tag)}`;
            tagEl.hidden = false;
          } else {
            tagEl.hidden = true;
          }
        }
        if (captionEl) {
          if (slide.label) {
            captionEl.textContent = slide.label;
            captionEl.hidden = false;
          } else {
            captionEl.hidden = true;
          }
        }
        if (counter) counter.textContent = `${currentIdx + 1} / ${gallery.length}`;
        thumbs.forEach((t, i) => {
          const active = i === currentIdx;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
      }

      if (prev) prev.addEventListener('click', () => setSlide(currentIdx - 1));
      if (next) next.addEventListener('click', () => setSlide(currentIdx + 1));
      thumbs.forEach((thumb) => {
        thumb.addEventListener('click', () => setSlide(Number(thumb.dataset.galleryIdx)));
      });
    }

    modalBody.querySelectorAll('[data-modal-internal-link]').forEach((lnk) => {
      lnk.addEventListener('click', () => closeModal());
    });
    const modalServicesLink = document.getElementById('modal-services-link');
    if (modalServicesLink) {
      modalServicesLink.addEventListener('click', () => closeModal());
    }
    const modalStartBtn = document.getElementById('modal-start-project-btn');
    if (modalStartBtn) {
      modalStartBtn.addEventListener('click', () => {
        const sc = modalStartBtn.dataset.projectScale;
        const topicMap = {
          S: 'Products, Games & Objects',
          M: 'Full Project & Renovation',
          L: 'Full Project & Renovation',
          XL: 'Computational Design & BIM',
        };
        state.pendingTopic = topicMap[sc] || 'General Inquiry';
        closeModal();
        window.location.hash = '#services/contact';
      });
    }

    if (project.id === 'zooloriko') {
      bindZoolorikoSeriesEvents(modalBody, 'zooloriko');
    }

    showModal();
  }

  function openShopModal(itemId) {
    if (itemId === 'shop-zooloriko-jaguar') {
      openZoolorikoAnimalModal('jaguar', null);
      return;
    }
    if (itemId === 'shop-zooloriko-tucan') {
      openZoolorikoAnimalModal('tucan', null);
      return;
    }
    const item = DATA.shop.items.find((i) => i.id === itemId);
    if (!item) return;
    activeModalGallery = null;
    activeModalGalleryIdx = 0;

    modalBreadcrumb.innerHTML = `
      <span class="brand-pill">${escapeHtml(item.brand)}</span>
      <span>${escapeHtml(item.category)}</span>
    `;

    modalBody.innerHTML = `
      <div class="detail-hero">${renderMedia(item, 'S')}</div>
      <h2 class="detail-title" id="modal-title">${escapeHtml(item.title)}</h2>
      <p class="detail-subtitle">${escapeHtml(item.status)} · ${escapeHtml(item.brand)}</p>

      <div class="detail-sections">
        <div class="detail-block">
          <div class="detail-block-label">About this Edition</div>
          <p>${escapeHtml(item.summary)}</p>
          <p style="margin-top:0.75rem; color:var(--ink-muted);">${escapeHtml(item.details)}</p>
        </div>
        <div class="detail-block">
          <div class="detail-block-label">Request / Waitlist</div>
          <p style="margin-bottom:1rem;">Interested in <strong>${escapeHtml(item.title)}</strong>? Write to the studio for current availability or digital files.</p>
          <button type="button" class="btn btn-pink" id="modal-inquire-link">${item.isNextDrop ? 'Notify me / Join Waitlist →' : 'Buy this edition →'}</button>
        </div>
      </div>
    `;

    const modalInquireBtn = document.getElementById('modal-inquire-link');
    if (modalInquireBtn) {
      modalInquireBtn.addEventListener('click', () => {
        state.pendingTopic = 'Shop Edition Inquiry';
        state.pendingSubject = `Buy: ${item.title}`;
        if (item.id === 'shop-chessboard') {
          state.pendingMessage = `Hi Melicia,\n\nI would like to buy "${item.title}" (physical board / digital cutting files). Could you please let me know the price and shipping cost?\n\nName & Address: [Your name and address]\nCity / Country: [Your location]\n\nThank you!`;
        } else if (item.id === 'shop-palanca') {
          state.pendingMessage = `Hi Melicia,\n\nI would like to buy / join the waitlist for "${item.title}". Could you please let me know the price and shipping details?\n\nName & Address: [Your name and address]\nCity / Country: [Your location]\n\nThank you!`;
        } else {
          state.pendingMessage = `Hi Melicia,\n\nI would like to buy "${item.title}". Could you please let me know the price and shipping cost?\n\nName & Address: [Your name and address]\nCity / Country: [Your location]\n\nThank you!`;
        }
        closeModal();
        window.location.hash = '#services/contact';
      });
    }

    showModal();
  }

  function renderLightboxSlide() {
    if (!lightboxEl || !lightboxImg || !lightboxItems.length) return;
    const entry = lightboxItems[lightboxIndex] || lightboxItems[0];
    if (!entry) return;
    lightboxImg.src = entry.src;
    lightboxImg.alt = entry.caption || 'Enlarged view';
    if (lightboxStage) lightboxStage.classList.remove('is-zoomed');
    lightboxImg.classList.remove('is-zoomed');

    if (lightboxCaption) {
      if (entry.caption) {
        lightboxCaption.textContent = entry.caption;
        lightboxCaption.hidden = false;
      } else {
        lightboxCaption.textContent = '';
        lightboxCaption.hidden = true;
      }
    }

    const multi = lightboxItems.length > 1;
    if (lightboxPrev) lightboxPrev.hidden = !multi;
    if (lightboxNext) lightboxNext.hidden = !multi;
    if (lightboxCounter) {
      lightboxCounter.hidden = !multi;
      lightboxCounter.textContent = multi ? `${lightboxIndex + 1} / ${lightboxItems.length}` : '';
    }
  }

  function openLightbox(items, startIndex = 0) {
    if (!lightboxEl || !items || !items.length) return;
    lightboxItems = items;
    lightboxIndex = Math.max(0, Math.min(items.length - 1, startIndex));
    renderLightboxSlide();
    lightboxEl.hidden = false;
    lightboxEl.setAttribute('aria-hidden', 'false');
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    lightboxEl.setAttribute('aria-hidden', 'true');
    if (lightboxStage) lightboxStage.classList.remove('is-zoomed');
    if (lightboxImg) {
      lightboxImg.classList.remove('is-zoomed');
      lightboxImg.src = '';
    }
  }

  function bindModalLightbox() {
    if (!modalBody) return;
    const mainGalleryImg = modalBody.querySelector('#detail-gallery-main');
    if (mainGalleryImg && !mainGalleryImg.dataset.lightboxBound) {
      mainGalleryImg.dataset.lightboxBound = '1';
      mainGalleryImg.setAttribute('draggable', 'false');
      mainGalleryImg.classList.add('is-zoomable');
      mainGalleryImg.setAttribute('title', 'Click to enlarge');
      mainGalleryImg.addEventListener('click', () => {
        if (activeModalGallery && activeModalGallery.length) {
          openLightbox(activeModalGallery, activeModalGalleryIdx);
        } else {
          openLightbox([{ src: mainGalleryImg.src, caption: mainGalleryImg.alt }], 0);
        }
      });
    }

    modalBody
      .querySelectorAll('.detail-hero img:not(#detail-gallery-main), .ba-mini-card img, .ba-proposal-media img, .zoo-inspector-img')
      .forEach((img) => {
        if (img.dataset.lightboxBound) return;
        img.dataset.lightboxBound = '1';
        img.setAttribute('draggable', 'false');
        img.classList.add('is-zoomable');
        img.setAttribute('title', 'Click to enlarge');
        img.addEventListener('click', () => {
          openLightbox([{ src: img.src, caption: img.alt }], 0);
        });
      });
  }

  function showModal() {
    applyBrandFont(modalBreadcrumb);
    applyBrandFont(modalBody);
    bindModalLightbox();
    modalBackdrop.hidden = false;
    modalBackdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  }

  function closeModal() {
    closeLightbox();
    modalBackdrop.hidden = true;
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (state.activeModalProject && window.location.hash.startsWith('#project/')) {
      window.location.hash = '#work';
    }
    state.activeModalProject = null;
  }

  /* ------------------------------------------------------------------------
     ROUTER & RENDER CYCLE
     ------------------------------------------------------------------------ */
  function parseHash() {
    const raw = (window.location.hash || '#home').replace(/^#/, '');
    const [route, sub] = raw.split('/');

    if (route === 'project' && sub) {
      state.view = 'work';
      render();
      openProjectModal(sub);
      return;
    }

    if (route === 'work') {
      state.view = 'work';
      if (sub === 'research') {
        state.workTab = 'research';
      } else if (['S', 'M', 'L', 'XL'].includes(sub)) {
        state.workTab = 'projects';
        state.scaleFilter = sub;
      } else {
        state.workTab = 'projects';
        state.scaleFilter = 'ALL';
      }
    } else if (route === 'services') {
      state.view = 'services';
    } else if (route === 'shop') {
      state.view = 'shop';
    } else if (route === 'studio') {
      state.view = 'studio';
    } else {
      state.view = 'home';
    }

    render();

    if ((route === 'studio' || route === 'services') && sub) {
      if (route === 'studio' && sub === 'publications') {
        const acc = document.getElementById('studio-pub-accordion');
        if (acc) acc.open = true;
      }
      const target = document.getElementById(`${route}-${sub}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  function updateActiveNav() {
    document.querySelectorAll('[data-nav]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.nav === state.view);
    });
    navEl.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  function render() {
    clearTvBarsIdleTimer();
    updateActiveNav();
    if (state.view === 'work') {
      mainEl.innerHTML = renderWork();
    } else if (state.view === 'services') {
      mainEl.innerHTML = renderServices();
    } else if (state.view === 'shop') {
      mainEl.innerHTML = renderShop();
    } else if (state.view === 'studio') {
      mainEl.innerHTML = renderStudio();
    } else {
      mainEl.innerHTML = renderHome();
    }
    applyBrandFont(mainEl);
    bindViewEvents();
  }

  function initTvBarsHero() {
    const heroEl = mainEl.querySelector('.hero--tv');
    const stageEl = heroEl ? heroEl.querySelector('.tv-bars-stage') : null;
    if (!heroEl || !stageEl) return;

    const bars = Array.from(stageEl.querySelectorAll('.tv-bar[data-scale]'));
    const MOUSE_IDLE_MS = 2000;
    const TOUCH_IDLE_MS = 4500;
    let lastX = null;
    let lastY = null;
    let lastPointerType = 'mouse';

    const updateHomeGrid = (scale, category) => {
      const container = document.getElementById('home-projects-container');
      if (!container) return;
      container.innerHTML = renderHomeProjectsBlock(scale, category);
      applyBrandFont(container);
      bindProjectCardClicks(container);
      bindHomeFilterButtons(container);
    };

    const scrollToProjectsSection = (sectionId) => {
      const target = document.getElementById(sectionId);
      if (!target) return;
      target.classList.add('is-visible');
      requestAnimationFrame(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    };

    const resetToInitial = (keepHeaderVisible = false) => {
      clearTvBarsIdleTimer();
      heroEl.classList.remove('is-bars-active');
      bars.forEach((b) => b.classList.remove('is-hovered'));
      if (!keepHeaderVisible) {
        hideHeader();
      }
    };

    const activateBar = (bar, idleMs) => {
      heroEl.classList.add('is-bars-active');
      bars.forEach((b) => b.classList.toggle('is-hovered', b === bar));
      showHeader(idleMs || 0);
      clearTvBarsIdleTimer();
      if (idleMs) {
        tvBarsIdleTimer = setTimeout(resetToInitial, idleMs);
      }
    };

    const isTouchInteraction = () =>
      lastPointerType === 'touch' ||
      lastPointerType === 'pen' ||
      (window.matchMedia && window.matchMedia('(hover: none), (pointer: coarse)').matches);

    const navigateToScale = (scaleId) => {
      resetToInitial();
      if (state.view === 'home') {
        state.homeScale = scaleId;
        state.homeCategory = 'ALL';
        bars.forEach((el) => {
          const selected = el.dataset.scale === state.homeScale;
          el.classList.toggle('is-selected', selected);
          el.setAttribute('aria-pressed', String(selected));
        });
        updateHomeGrid(state.homeScale, state.homeCategory);
        scrollToProjectsSection('featured-projects-section');
      } else if (state.view === 'work') {
        state.workTab = 'projects';
        state.scaleFilter = scaleId;
        state.workCategory = 'ALL';
        render();
        scrollToProjectsSection('work-projects-section');
      }
    };

    bars.forEach((item) => {
      const scaleId = item.dataset.scale;

      item.addEventListener('pointerdown', (e) => {
        lastPointerType = e.pointerType || 'mouse';
      });

      item.addEventListener('pointerenter', (e) => {
        lastPointerType = e.pointerType || 'mouse';
        if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
        lastX = e.clientX;
        lastY = e.clientY;
        activateBar(item, MOUSE_IDLE_MS);
      });

      item.addEventListener('pointermove', (e) => {
        if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
        if (e.clientX === lastX && e.clientY === lastY) return;
        lastX = e.clientX;
        lastY = e.clientY;
        activateBar(item, MOUSE_IDLE_MS);
      });

      item.addEventListener('focus', () => {
        if (item.matches(':focus-visible')) {
          activateBar(item, 0);
        }
      });

      item.addEventListener('click', () => {
        // On touch devices (mobile & tablets): 1st tap previews with zoom-slider, 2nd tap navigates to filtered projects
        if (isTouchInteraction()) {
          const alreadyExpanded = heroEl.classList.contains('is-bars-active') && item.classList.contains('is-hovered');
          if (!alreadyExpanded) {
            activateBar(item, TOUCH_IDLE_MS);
            return;
          }
        }
        item.blur();
        navigateToScale(scaleId);
      });
    });

    // Also show header when hovering/tapping anywhere on the hero banner (e.g. mobile stamp or work tabs)
    heroEl.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      showHeader(MOUSE_IDLE_MS);
    });
    heroEl.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        showHeader(TOUCH_IDLE_MS);
      }
    });

    stageEl.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      lastX = null;
      lastY = null;
      const movingToHeader = Boolean(siteHeaderEl && e.relatedTarget && siteHeaderEl.contains(e.relatedTarget));
      resetToInitial(movingToHeader);
    });

    stageEl.addEventListener('focusout', (e) => {
      if (!stageEl.contains(e.relatedTarget)) {
        resetToInitial();
      }
    });

    // Dismiss expanded touch bar if user taps outside the TV bars stage
    const handleOutsideTouch = (e) => {
      if (!heroEl.isConnected) {
        document.removeEventListener('pointerdown', handleOutsideTouch);
        return;
      }
      if (heroEl.classList.contains('is-bars-active') && !stageEl.contains(e.target)) {
        resetToInitial();
      }
    };
    document.addEventListener('pointerdown', handleOutsideTouch);
  }

  function bindProjectCardClicks(root) {
    root.querySelectorAll('[data-open-project]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectModal(btn.dataset.openProject);
      });
    });
  }

  function bindHomeFilterButtons(root) {
    const catSelect = root.querySelector('#home-category-select');
    if (catSelect) {
      catSelect.addEventListener('change', () => {
        state.homeCategory = catSelect.value;
        const container = document.getElementById('home-projects-container');
        if (container) {
          container.innerHTML = renderHomeProjectsBlock(state.homeScale, state.homeCategory);
          applyBrandFont(container);
          bindProjectCardClicks(container);
          bindHomeFilterButtons(container);
        }
      });
    }
    root.querySelectorAll('[data-home-reset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.homeScale = 'ALL';
        state.homeCategory = 'ALL';
        mainEl.querySelectorAll('.tv-bar[data-scale]').forEach((el) => {
          el.classList.remove('is-selected');
          el.setAttribute('aria-pressed', 'false');
        });
        const container = document.getElementById('home-projects-container');
        if (container) {
          container.innerHTML = renderHomeProjectsBlock('ALL', 'ALL');
          applyBrandFont(container);
          bindProjectCardClicks(container);
          bindHomeFilterButtons(container);
        }
      });
    });
  }

  function bindWorkFilterButtons(root) {
    root.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.scaleFilter = btn.dataset.filter;
        state.workCategory = 'ALL';
        render();
      });
    });
    root.querySelectorAll('[data-work-category]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.workCategory = btn.dataset.workCategory;
        render();
      });
    });
  }

  function initScrollReveal() {
    const sections = mainEl.querySelectorAll('.reveal-on-scroll');
    if (!sections.length) return;
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -40px 0px' }
    );
    sections.forEach((sec) => observer.observe(sec));
  }

  function bindViewEvents() {
    initTvBarsHero();
    initScrollReveal();
    bindProjectCardClicks(mainEl);
    bindHomeFilterButtons(mainEl);
    bindWorkFilterButtons(mainEl);

    // Work top tabs (Projects vs Research & Teaching)
    mainEl.querySelectorAll('[data-work-tab]').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.workTab = tab.dataset.workTab;
        render();
      });
    });

    // Student work scale filters
    mainEl.querySelectorAll('[data-student-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.studentScale = btn.dataset.studentScale;
        render();
      });
    });

    // Same-page anchor links (e.g. Short CV ↓, Contact, Collaborators) -> scroll every time even if hash unchanged
    mainEl.querySelectorAll('a[href^="#studio/"], a[href^="#services/"]').forEach((link) => {
      link.addEventListener('click', (ev) => {
        const href = link.getAttribute('href') || '';
        const parts = href.replace(/^#/, '').split('/');
        const targetId = parts.length === 2 ? `${parts[0]}-${parts[1]}` : '';
        const target = targetId ? document.getElementById(targetId) : null;
        if (target) {
          ev.preventDefault();
          if (window.location.hash !== href) {
            history.replaceState(null, '', href);
          }
          if (targetId === 'studio-publications') {
            const acc = document.getElementById('studio-pub-accordion');
            if (acc) acc.open = true;
          }
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    // Shop item modal
    mainEl.querySelectorAll('[data-open-shop]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openShopModal(btn.dataset.openShop);
      });
    });

    // Studio holistic Melipop radial sunburst rays (words themselves radiate out — zero wires)
    const holisticRoot = document.getElementById('holistic-practice');
    if (holisticRoot) {
      const fields = holisticRoot.querySelectorAll('.holistic-field[data-holistic]');
      const centerNode = holisticRoot.querySelector('.holistic-center[data-holistic]');
      const rays = holisticRoot.querySelectorAll('.radial-ray[data-ray-field]');
      let chainTimers = [];
      let isHovering = false;
      let pulverizeRaf = null;

      const stopManifestoPulverize = () => {
        if (pulverizeRaf) {
          cancelAnimationFrame(pulverizeRaf);
          pulverizeRaf = null;
        }
        const existing = document.getElementById('manifesto-pulverize-canvas');
        if (existing && existing.parentNode) {
          existing.parentNode.removeChild(existing);
        }
      };

      const runManifestoPulverize = () => {
        stopManifestoPulverize();

        const W = Math.max(320, window.innerWidth || document.documentElement.clientWidth);
        const H = Math.max(320, window.innerHeight || document.documentElement.clientHeight);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const reducedMotion =
          window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const canvas = document.createElement('canvas');
        canvas.id = 'manifesto-pulverize-canvas';
        canvas.className = 'manifesto-pulverize-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        canvas.width = Math.round(W * dpr);
        canvas.height = Math.round(H * dpr);
        document.body.appendChild(canvas);

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          stopManifestoPulverize();
          return;
        }
        ctx.scale(dpr, dpr);

        const stages = [
          {
            text: 'MAKE',
            start: 0,
            pulverizeAt: 520,
            color: '#C9E600',
            pulverized: false,
            particles: [],
            fontSize: 120,
            minX: 0,
            maxX: W,
          },
          {
            text: 'PLAY',
            start: 920,
            pulverizeAt: 1460,
            color: '#FF4A1C',
            pulverized: false,
            particles: [],
            fontSize: 120,
            minX: 0,
            maxX: W,
          },
          {
            text: 'TRANSFORM',
            start: 1860,
            pulverizeAt: 2480,
            color: '#FAF8F2',
            pulverized: false,
            particles: [],
            fontSize: 120,
            minX: 0,
            maxX: W,
          },
        ];

        const makeFont = (size) => `800 ${size}px "Montserrat", "Plus Jakarta Sans", sans-serif`;

        // Responsive full-width fitting across ~86vw on mobile through desktop
        stages.forEach((stage) => {
          const probe = 200;
          ctx.font = makeFont(probe);
          const measured = ctx.measureText(stage.text).width || probe * 2;
          stage.fontSize = Math.min((probe * (W * 0.86)) / measured, H * 0.36, 260);
        });

        const erosionDur = 540;

        const sampleWordParticles = (stage) => {
          const off = document.createElement('canvas');
          off.width = W;
          off.height = H;
          const octx = off.getContext('2d');
          if (!octx) return [];

          octx.font = makeFont(stage.fontSize);
          octx.textAlign = 'center';
          octx.textBaseline = 'middle';
          octx.fillStyle = stage.color;
          octx.fillText(stage.text, W / 2, H / 2);

          const imgData = octx.getImageData(0, 0, W, H).data;
          let step = Math.max(2, Math.round(Math.min(W, H) / 260));

          const collect = (stride) => {
            const pts = [];
            for (let y = 0; y < H; y += stride) {
              for (let x = 0; x < W; x += stride) {
                if (imgData[(y * W + x) * 4 + 3] > 110) {
                  pts.push(x, y);
                }
              }
            }
            return pts;
          };

          let raw = collect(step);
          const maxParticles = 4200;
          if (raw.length / 2 > maxParticles) {
            const ratio = Math.sqrt(raw.length / 2 / maxParticles);
            step = Math.max(step + 1, Math.ceil(step * ratio));
            raw = collect(step);
          }

          let minX = W;
          let maxX = 0;
          for (let i = 0; i < raw.length; i += 2) {
            const px = raw[i];
            if (px < minX) minX = px;
            if (px > maxX) maxX = px;
          }
          if (minX > maxX) {
            minX = 0;
            maxX = W;
          }
          stage.minX = minX;
          stage.maxX = maxX;
          const spanX = Math.max(1, maxX - minX);

          const particles = [];
          for (let i = 0; i < raw.length; i += 2) {
            const px = raw[i];
            const py = raw[i + 1];
            const nx = (px - minX) / spanX;
            particles.push({
              x: px,
              y: py,
              vx: 2.2 + Math.random() * 6.2,
              vy: -0.9 - Math.random() * 3.4 + (Math.random() - 0.5) * 2.2,
              gust: 0.03 + Math.random() * 0.06,
              delay: Math.max(0, nx * erosionDur + (Math.random() - 0.45) * 145),
              phase: Math.random() * Math.PI * 2,
              size: 1.2 + Math.random() * 2.0,
              alpha: 0.72 + Math.random() * 0.28,
              decay: 0.0075 + Math.random() * 0.011,
            });
          }
          return particles;
        };

        const totalDuration = reducedMotion ? 2200 : 4500;
        const startTs = performance.now();

        const tick = (now) => {
          const elapsed = now - startTs;
          ctx.clearRect(0, 0, W, H);

          // Deep Aubergine #3B0A4A atmospheric scrim (no pure black)
          let veilAlpha = 0;
          if (reducedMotion) {
            if (elapsed < 160) {
              veilAlpha = (elapsed / 160) * 0.86;
            } else if (elapsed < 1780) {
              veilAlpha = 0.86;
            } else {
              veilAlpha = Math.max(0, 1 - (elapsed - 1780) / 420) * 0.86;
            }
          } else if (elapsed < 180) {
            veilAlpha = (elapsed / 180) * 0.88;
          } else if (elapsed < 3250) {
            veilAlpha = 0.88;
          } else {
            veilAlpha = Math.max(0, 1 - (elapsed - 3250) / 1100) * 0.88;
          }

          if (veilAlpha > 0.002) {
            ctx.fillStyle = `rgba(59, 10, 74, ${veilAlpha.toFixed(3)})`;
            ctx.fillRect(0, 0, W, H);
          }

          let anyParticleAlive = false;

          if (reducedMotion) {
            const slot = 700;
            stages.forEach((stage, idx) => {
              const s = idx * slot;
              const e = s + slot;
              if (elapsed >= s && elapsed < e) {
                const local = elapsed - s;
                const alpha =
                  local < 140
                    ? local / 140
                    : local > slot - 160
                      ? Math.max(0, (slot - local) / 160)
                      : 1;
                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.font = makeFont(stage.fontSize);
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = stage.color;
                ctx.fillText(stage.text, W / 2, H / 2);
                ctx.restore();
              }
            });
          } else {
            stages.forEach((stage) => {
              if (elapsed >= stage.start && elapsed < stage.pulverizeAt) {
                const p = Math.min(1, (elapsed - stage.start) / 360);
                const ease = 1 - Math.pow(1 - p, 4);
                const scaleX = 0.72 + 0.28 * ease;
                const scaleY = 0.94 + 0.06 * ease;
                const alpha = Math.min(1, p * 2.4);

                ctx.save();
                ctx.translate(W / 2, H / 2);
                ctx.scale(scaleX, scaleY);
                ctx.globalAlpha = alpha;
                ctx.font = makeFont(stage.fontSize);
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.fillStyle = stage.color;
                ctx.fillText(stage.text, 0, 0);
                ctx.restore();
              } else if (elapsed >= stage.pulverizeAt) {
                if (!stage.pulverized) {
                  stage.pulverized = true;
                  stage.particles = sampleWordParticles(stage);
                }
                const local = elapsed - stage.pulverizeAt;

                // Keep the un-eroded right portion crisp behind a ragged, crumbling wave edge
                if (local < erosionDur) {
                  anyParticleAlive = true;
                  const frontX =
                    stage.minX + Math.min(1, local / erosionDur) * (stage.maxX - stage.minX);
                  const bandTop = Math.max(0, H / 2 - stage.fontSize * 0.75);
                  const bandBottom = Math.min(H, H / 2 + stage.fontSize * 0.75);
                  ctx.save();
                  ctx.beginPath();
                  ctx.moveTo(W, bandTop);
                  ctx.lineTo(frontX, bandTop);
                  for (let y = bandTop; y <= bandBottom; y += 16) {
                    const jag =
                      Math.sin(y * 0.045 + local * 0.018) * 14 + Math.cos(y * 0.11) * 8;
                    ctx.lineTo(frontX + jag, y);
                  }
                  ctx.lineTo(W, bandBottom);
                  ctx.closePath();
                  ctx.clip();
                  ctx.font = makeFont(stage.fontSize);
                  ctx.textAlign = 'center';
                  ctx.textBaseline = 'middle';
                  ctx.fillStyle = stage.color;
                  ctx.fillText(stage.text, W / 2, H / 2);
                  ctx.restore();
                }

                // Accentuated monochrome pigment dust plume streaming rightward
                ctx.fillStyle = stage.color;
                const t = local * 0.008;
                for (let i = 0; i < stage.particles.length; i += 1) {
                  const pt = stage.particles[i];
                  if (pt.alpha <= 0.01) continue;
                  if (local < pt.delay) {
                    anyParticleAlive = true;
                    continue;
                  }
                  anyParticleAlive = true;

                  pt.vx = pt.vx * 0.992 + pt.gust;
                  pt.vy = pt.vy * 0.986 - 0.025;
                  pt.x += pt.vx + Math.cos(t * 1.6 + pt.phase) * 0.65;
                  pt.y += pt.vy + Math.sin(t * 2.1 + pt.phase) * 0.95;
                  pt.alpha -= pt.decay;

                  if (pt.alpha <= 0.01) continue;
                  const grain = Math.max(0.75, pt.size * (0.4 + 0.6 * pt.alpha));
                  ctx.globalAlpha = pt.alpha;
                  ctx.fillRect(pt.x, pt.y, grain, grain);
                }
                ctx.globalAlpha = 1;
              }
            });
          }

          if (elapsed < totalDuration && (elapsed < 3250 || anyParticleAlive || veilAlpha > 0.01)) {
            pulverizeRaf = requestAnimationFrame(tick);
          } else {
            stopManifestoPulverize();
          }
        };

        pulverizeRaf = requestAnimationFrame(tick);
      };

      const clearChain = () => {
        chainTimers.forEach((id) => clearTimeout(id));
        chainTimers = [];
      };

      const setActiveField = (key) => {
        const k = String(key);
        holisticRoot.setAttribute('data-active', k);
        fields.forEach((f) => {
          f.classList.toggle('is-active', f.dataset.holistic === k);
        });
        if (centerNode) {
          centerNode.classList.toggle('is-active', k === 'center' || k === 'all');
        }
      };

      const triggerSunburstChain = () => {
        clearChain();
        setActiveField('all');
        runManifestoPulverize();

        holisticRoot.classList.remove('is-chain-bloom');
        fields.forEach((f) => f.classList.remove('is-chain-hit'));
        rays.forEach((r) => r.classList.remove('is-lit'));
        if (centerNode) {
          centerNode.removeAttribute('data-beat');
          centerNode.classList.remove('is-chain-pulse');
          void centerNode.getBoundingClientRect();
          centerNode.classList.add('is-chain-pulse');
        }

        const fList = Array.from(fields);

        // Cascade field flares & radial rays behind the dissolving veil
        [0, 1, 2].forEach((idx, step) => {
          const id = setTimeout(() => {
            if (!document.body.contains(holisticRoot)) return;
            if (centerNode) centerNode.setAttribute('data-beat', String(idx));
            const fieldEl = fList[idx];
            if (fieldEl) {
              fieldEl.classList.remove('is-chain-hit');
              void fieldEl.getBoundingClientRect();
              fieldEl.classList.add('is-chain-hit');
            }
            rays.forEach((r) => {
              if (Number(r.dataset.rayField) === idx) {
                r.classList.add('is-lit');
              }
            });
          }, 80 + step * 920);
          chainTimers.push(id);
        });

        // Full 360° Melipop sunburst bloom as the veil dissolves
        chainTimers.push(
          setTimeout(() => {
            if (!document.body.contains(holisticRoot)) return;
            if (centerNode) centerNode.removeAttribute('data-beat');
            holisticRoot.classList.add('is-chain-bloom');
            setActiveField('center');
          }, 3150)
        );

        // Gently retract back to serene geometry
        chainTimers.push(
          setTimeout(() => {
            if (!document.body.contains(holisticRoot)) return;
            holisticRoot.classList.remove('is-chain-bloom');
            fields.forEach((f) => f.classList.remove('is-chain-hit'));
            rays.forEach((r) => r.classList.remove('is-lit'));
            if (centerNode) {
              centerNode.removeAttribute('data-beat');
              centerNode.classList.remove('is-chain-pulse');
            }
            if (!isHovering) setActiveField('all');
          }, 4700)
        );
      };

      holisticRoot.querySelectorAll('[data-holistic]').forEach((el) => {
        const key = el.dataset.holistic;
        el.addEventListener('mouseenter', () => {
          isHovering = true;
          setActiveField(key);
        });
        el.addEventListener('focus', () => {
          setActiveField(key);
        });
        el.addEventListener('click', () => {
          if (key === 'center') {
            triggerSunburstChain();
            return;
          }
          setActiveField(key);
        });
        el.addEventListener('keydown', (ev) => {
          if (ev.key === 'Enter' || ev.key === ' ') {
            ev.preventDefault();
            if (key === 'center') {
              triggerSunburstChain();
              return;
            }
            setActiveField(key);
          }
        });
      });

      const svgCanvas = holisticRoot.querySelector('.holistic-svg');
      if (svgCanvas) {
        svgCanvas.addEventListener('mouseleave', () => {
          isHovering = false;
          setActiveField('all');
        });
      }
    }

    // Smooth scroll jump cards (e.g. Shop -> Next Drops ↓)
    mainEl.querySelectorAll('[data-scroll-to]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.dataset.scrollTo);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    // Zooloriko Next Drops & Species Series controls
    bindZoolorikoSeriesEvents(mainEl, null);

    // Services package inquire buttons -> stay on Services, pre-select topic & scroll right to form
    mainEl.querySelectorAll('[data-inquire-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.dataset.inquireTopic || 'General Inquiry';
        const formEl = document.getElementById('contact-form');
        const target = document.getElementById('services-contact');
        if (formEl && target) {
          const topicSel = formEl.querySelector('#c-topic');
          if (topicSel) {
            const match = Array.from(topicSel.options).find((o) => o.value === chosen);
            if (match) topicSel.value = chosen;
          }
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          const nameInput = formEl.querySelector('#c-name');
          if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 420);
        } else {
          state.pendingTopic = chosen;
          window.location.hash = '#services/contact';
        }
      });
    });

    // Studio contact form
    const form = document.getElementById('contact-form');
    if (form) {
      if (state.pendingTopic) {
        const topicSel = form.querySelector('#c-topic');
        if (topicSel) {
          const match = Array.from(topicSel.options).find((o) => o.value === state.pendingTopic);
          if (match) topicSel.value = state.pendingTopic;
        }
        state.pendingTopic = null;
      }
      if (state.pendingMessage) {
        const msgInput = form.querySelector('#c-message');
        if (msgInput) msgInput.value = state.pendingMessage;
        state.pendingMessage = null;
      }
      const customSubject = state.pendingSubject || '';
      state.pendingSubject = null;
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = form.querySelector('#c-name').value.trim();
        const email = form.querySelector('#c-email').value.trim();
        const topic = form.querySelector('#c-topic').value;
        const message = form.querySelector('#c-message').value.trim();
        const studioEmail = DATA.studio.links.email || 'planchart.architect@gmail.com';
        const subjPrefix = customSubject ? `[Melipop Shop] ${customSubject}` : `[Melipop Inquiry] ${topic}`;
        const subject = encodeURIComponent(`${subjPrefix} — ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
        window.location.href = `mailto:${studioEmail}?subject=${subject}&body=${body}`;
        const feedback = document.getElementById('contact-feedback');
        feedback.textContent = `Opening your email app to send your "${topic}" inquiry to ${studioEmail}. You can also write directly to ${studioEmail}.`;
        feedback.classList.add('is-visible');
        form.reset();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Global Event Listeners
     ------------------------------------------------------------------------ */
  menuToggle.addEventListener('click', () => {
    const open = navEl.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
    if (open) {
      showHeader(0);
    } else {
      showHeader(2000);
    }
  });

  // Keep header visible while pointer or keyboard focus is inside it; hide after idle once left
  if (siteHeaderEl) {
    siteHeaderEl.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      headerPinned = true;
      showHeader(0);
    });
    siteHeaderEl.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      headerPinned = false;
      showHeader(2000);
    });
    siteHeaderEl.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') {
        showHeader(4500);
      }
    });
    siteHeaderEl.addEventListener('focusin', () => {
      headerPinned = true;
      showHeader(0);
    });
    siteHeaderEl.addEventListener('focusout', (e) => {
      if (!siteHeaderEl.contains(e.relatedTarget)) {
        headerPinned = false;
        showHeader(2000);
      }
    });
    siteHeaderEl.addEventListener('click', (e) => {
      if (e.target.closest('a[data-nav]')) {
        headerPinned = false;
        showHeader(1200);
      }
    });
  }

  // Allow revealing the header anytime:
  // - Desktop: moving cursor to top edge (or hovering hero)
  // - Mobile vertical right rail: tapping/touching near the right edge or scrolling up
  const isMobileMenuLayout = () => window.matchMedia && window.matchMedia('(max-width: 720px)').matches;

  let lastGlobalX = null;
  let lastGlobalY = null;
  window.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch' || e.pointerType === 'pen') return;
      if (e.clientX === lastGlobalX && e.clientY === lastGlobalY) return;
      lastGlobalX = e.clientX;
      lastGlobalY = e.clientY;
      if (isMobileMenuLayout()) {
        if (e.clientX >= window.innerWidth - 72) {
          showHeader(2000);
        }
      } else if (e.clientY <= 72) {
        showHeader(2000);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'pointerdown',
    (e) => {
      if (!isMobileMenuLayout()) return;
      if (siteHeaderEl && siteHeaderEl.contains(e.target)) return;
      if (e.clientX >= window.innerWidth - 56) {
        showHeader(4500);
      }
    },
    { passive: true }
  );

  let lastScrollY = window.scrollY;
  window.addEventListener(
    'scroll',
    () => {
      const currentY = window.scrollY;
      if (currentY < lastScrollY - 12 && currentY > 40) {
        showHeader(isMobileMenuLayout() ? 3500 : 2500);
      }
      lastScrollY = currentY;
    },
    { passive: true }
  );

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  modalBody.addEventListener('click', (e) => {
    if (e.target.closest('#modal-inquire-link')) {
      closeModal();
    }
  });
  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }
  if (lightboxEl) {
    lightboxEl.addEventListener('click', (e) => {
      if (e.target === lightboxEl || e.target === lightboxStage) {
        closeLightbox();
      }
    });
  }
  if (lightboxImg) {
    lightboxImg.setAttribute('draggable', 'false');
    lightboxImg.addEventListener('click', (e) => {
      e.stopPropagation();
      const zoomed = lightboxImg.classList.toggle('is-zoomed');
      if (lightboxStage) lightboxStage.classList.toggle('is-zoomed', zoomed);
    });
  }
  if (lightboxPrev) {
    lightboxPrev.addEventListener('click', (e) => {
      e.stopPropagation();
      if (lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
      }
    });
  }
  if (lightboxNext) {
    lightboxNext.addEventListener('click', (e) => {
      e.stopPropagation();
      if (lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightboxSlide();
      }
    });
  }
  document.addEventListener('keydown', (e) => {
    if (lightboxEl && !lightboxEl.hidden) {
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft' && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxSlide();
      } else if (e.key === 'ArrowRight' && lightboxItems.length > 1) {
        lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
        renderLightboxSlide();
      }
      return;
    }
    if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal();
  });

  // Anti-image-theft protection (blocks save/copy/drag/long-press while preserving click-to-expand)
  (function initImageProtection() {
    let toastTimer = null;
    let shieldTimer = null;

    const showProtectToast = () => {
      let toast = document.getElementById('protect-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'protect-toast';
        toast.className = 'protect-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        toast.textContent = '© Melipop Design Lab — Images are protected';
        document.body.appendChild(toast);
      }
      toast.classList.add('is-visible');
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        toast.classList.remove('is-visible');
      }, 1800);
    };

    const ensureWatermarkShield = () => {
      let shield = document.getElementById('melipop-watermark-shield');
      if (!shield) {
        shield = document.createElement('div');
        shield.id = 'melipop-watermark-shield';
        shield.className = 'melipop-watermark-shield';
        shield.setAttribute('aria-hidden', 'true');
        const word = document.createElement('span');
        word.className = 'melipop-wm-word';
        word.textContent = 'Melipop';
        shield.appendChild(word);
        document.body.appendChild(shield);
      }
      return shield;
    };

    const flashWatermarkShield = () => {
      const shield = ensureWatermarkShield();
      shield.classList.remove('is-instant', 'is-focus-locked');
      shield.classList.add('is-active');
      if (shieldTimer) clearTimeout(shieldTimer);
      shieldTimer = setTimeout(() => {
        shield.classList.remove('is-active');
      }, 2200);
    };

    const lockWatermarkForBlur = () => {
      if (!lightboxEl || lightboxEl.hidden) return;
      if (shieldTimer) {
        clearTimeout(shieldTimer);
        shieldTimer = null;
      }
      const shield = ensureWatermarkShield();
      shield.classList.add('is-instant', 'is-focus-locked', 'is-active');
    };

    const unlockWatermarkFromBlur = () => {
      const shield = document.getElementById('melipop-watermark-shield');
      if (!shield || !shield.classList.contains('is-focus-locked')) return;
      shield.classList.remove('is-instant', 'is-focus-locked', 'is-active');
    };

    window.addEventListener('blur', lockWatermarkForBlur);
    window.addEventListener('focus', unlockWatermarkFromBlur);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) lockWatermarkForBlur();
      else unlockWatermarkFromBlur();
    });

    const triggerProtectAlert = () => {
      showProtectToast();
      flashWatermarkShield();
    };

    const IMAGE_PROTECT_SELECTOR =
      'img, .detail-hero, .detail-gallery-stage, .lightbox-stage, .lightbox-backdrop, .project-card-media, .shop-card-media, .zoo-stage, .zoo-inspector-stage, .studio-portrait-frame, .ba-compare, .ba-mini-card, .ba-proposal-media';

    document.addEventListener('contextmenu', (e) => {
      if (e.target && e.target.closest && e.target.closest(IMAGE_PROTECT_SELECTOR)) {
        e.preventDefault();
        triggerProtectAlert();
      }
    });

    document.addEventListener('dragstart', (e) => {
      if (e.target && e.target.tagName === 'IMG') {
        e.preventDefault();
        triggerProtectAlert();
      }
    });

    document.addEventListener('keydown', (e) => {
      const key = String(e.key || '').toLowerCase();
      if ((e.ctrlKey || e.metaKey) && key === 's') {
        e.preventDefault();
        triggerProtectAlert();
        return;
      }
      if (key === 'printscreen') {
        triggerProtectAlert();
        return;
      }
      if ((e.ctrlKey || e.metaKey) && key === 'c' && lightboxEl && !lightboxEl.hidden) {
        e.preventDefault();
        triggerProtectAlert();
      }
    });
  })();

  window.addEventListener('hashchange', parseHash);

  // Light / Dark Theme Toggle (persisted in localStorage)
  const themeToggleBtn = document.getElementById('theme-toggle');
  function applyTheme(theme) {
    const isDark = theme === 'dark';
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-pressed', String(isDark));
      const label = themeToggleBtn.querySelector('.theme-toggle-label');
      const icon = themeToggleBtn.querySelector('.theme-toggle-icon');
      if (label) label.textContent = isDark ? 'LIGHT' : 'DARK';
      if (icon) icon.textContent = isDark ? '☀' : '◐';
    }
  }
  const savedTheme = (() => {
    try { return localStorage.getItem('melipop-theme'); } catch { return null; }
  })();
  applyTheme(savedTheme === 'dark' ? 'dark' : 'light');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('melipop-theme', next); } catch {}
    });
  }

  // Keep --header-height synced with the actual DOM header height (0 on mobile where menu is a right-side rail)
  function syncHeaderHeight() {
    if (!siteHeaderEl) return;
    const h = isMobileMenuLayout() ? 0 : siteHeaderEl.offsetHeight;
    document.documentElement.style.setProperty('--header-height', `${h}px`);
  }
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight);
  if (typeof ResizeObserver !== 'undefined' && siteHeaderEl) {
    new ResizeObserver(syncHeaderHeight).observe(siteHeaderEl);
  }

  // Set footer year, style header/footer brand word & boot
  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
  applyBrandFont(document.querySelector('.site-header'));
  applyBrandFont(document.querySelector('.site-footer'));
  parseHash();
})();
