/**
 * Orquestra a UI: header, menu, galeria, filtros, contato e animações.
 */
(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reducedMotion) {
    document.body.classList.add("reduced-motion");
  }

  /* ---------- Ano do footer ---------- */
  const yearEl = document.getElementById("current-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Hero: prova social + CTA WhatsApp ---------- */
  const reviewsCount =
    typeof reviews !== "undefined" && Array.isArray(reviews)
      ? reviews.length
      : typeof siteConfig !== "undefined"
        ? siteConfig.reviewedProjectsCount
        : null;

  function getContactConfig() {
    if (typeof siteConfig === "undefined") return {};
    const c = siteConfig.contact || {};
    const number = String(c.whatsappNumber || "")
      .replace(/\D/g, "");
    const email = String(c.email || "").replace(/^mailto:/i, "").trim();
    const freelas99Url = c.freelas99Url || c.freelas99 || "";
    const workanaUrl = c.workanaUrl || c.workana || "";
    const instagramUrl = c.instagramUrl || c.instagram || "";
    return {
      whatsappNumber: number,
      email,
      freelas99Url,
      workanaUrl,
      instagramUrl,
      whatsappQuoteMessage: c.whatsappQuoteMessage || "",
      whatsappUrl: number ? `https://wa.me/${number}` : "",
      emailUrl: email ? `mailto:${email}` : "",
    };
  }

  function buildWhatsAppUrl(message) {
    const { whatsappUrl } = getContactConfig();
    if (!whatsappUrl) return "#";
    if (!message) return whatsappUrl;
    return `${whatsappUrl}?text=${encodeURIComponent(message)}`;
  }

  function markExternalLink(el) {
    if (!el || !el.getAttribute) return;
    const href = el.getAttribute("href") || "";
    if (!/^https?:\/\//i.test(href)) return;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  }

  function enforceExternalLinkAttrs(root = document) {
    root.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(markExternalLink);
  }

  if (typeof siteConfig !== "undefined") {
    const contact = getContactConfig();
    const reviewedCountEl = document.getElementById("hero-reviewed-count");
    if (reviewedCountEl && reviewsCount != null) {
      reviewedCountEl.textContent = String(reviewsCount);
    }

    const quoteMessage = contact.whatsappQuoteMessage;
    const heroCta = document.getElementById("hero-whatsapp-cta");
    if (heroCta && quoteMessage) {
      heroCta.href = buildWhatsAppUrl(quoteMessage);
      markExternalLink(heroCta);
    }

    const contactWhatsapp = document.getElementById("contact-whatsapp-cta");
    if (contactWhatsapp && quoteMessage) {
      contactWhatsapp.href = buildWhatsAppUrl(quoteMessage);
      markExternalLink(contactWhatsapp);
    }

    const fab = document.getElementById("whatsapp-fab");
    if (fab && quoteMessage) {
      fab.href = buildWhatsAppUrl(quoteMessage);
      markExternalLink(fab);
    }

    const freelasLink = document.getElementById("testimonials-99freelas-link");
    if (freelasLink && contact.freelas99Url) {
      freelasLink.href = contact.freelas99Url;
      markExternalLink(freelasLink);
    }

    document.querySelectorAll(".service-quote-link[data-service]").forEach((link) => {
      const service = link.getAttribute("data-service");
      if (!service) return;
      link.href = buildWhatsAppUrl(`Olá Gabriel, quero orçar o serviço: ${service}`);
      markExternalLink(link);
    });

    const processCfg = siteConfig.process || {};
    document.querySelectorAll("[data-process-prazo]").forEach((el) => {
      if (processCfg.firstVersionDeadline != null) {
        el.textContent = String(processCfg.firstVersionDeadline);
      }
    });
    document.querySelectorAll("[data-process-revisoes]").forEach((el) => {
      if (processCfg.includedRevisions != null) {
        el.textContent = String(processCfg.includedRevisions);
      }
    });

    const aboutCfg = siteConfig.about || {};
    document.querySelectorAll("[data-about-projects]").forEach((el) => {
      if (aboutCfg.projectsDelivered != null) {
        el.textContent = String(aboutCfg.projectsDelivered);
      }
    });
    document.querySelectorAll("[data-about-rating]").forEach((el) => {
      if (aboutCfg.rating != null) {
        el.textContent = String(aboutCfg.rating);
      }
    });
    document.querySelectorAll("[data-about-prazo]").forEach((el) => {
      if (aboutCfg.deliveryDeadline != null) {
        el.textContent = String(aboutCfg.deliveryDeadline);
      }
    });
  }

  /* ---------- Header scroll ---------- */
  const header = document.getElementById("site-header");
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.getElementById("nav-mobile");

  function setMenuOpen(open) {
    if (!toggle || !mobileNav || !header) return;
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mobileNav.hidden = !open;
    header.classList.toggle("is-menu-open", open);
  }

  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    setMenuOpen(open);
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
    }
  });

  /* ---------- Contato / footer links ---------- */
  const brandIcons = {
    freelas99: {
      src: "/assets/icons/99freelas.webp",
      srcSm: "/assets/icons/99freelas-sm.webp",
      width: 20,
      height: 20,
      alt: "Logo 99Freelas"
    }
  };

  const contactIcons = {
    whatsapp: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.96.55 3.8 1.5 5.38L2 22l4.95-1.6a9.86 9.86 0 0 0 5.09 1.4h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2zm5.75 14.07c-.24.67-1.4 1.23-1.93 1.31-.5.07-1.13.1-1.82-.11-.42-.13-.96-.31-1.65-.6-2.9-1.26-4.79-4.2-4.93-4.4-.14-.19-1.17-1.56-1.17-2.98 0-1.42.74-2.12 1-2.41.26-.29.57-.36.76-.36h.55c.17 0 .4-.07.63.48.24.56.82 2 .89 2.14.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.29-.12.56.17.28.74 1.22 1.59 1.97 1.1.97 2.02 1.27 2.3 1.41.29.14.45.12.62-.07.17-.19.71-.83.9-1.11.19-.28.38-.24.64-.14.26.1 1.65.78 1.93.92.28.14.47.21.54.33.07.12.07.69-.17 1.36z"/></svg>`,
    email: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 7 9-7"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4H7.6zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/></svg>`,
    workana: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 17 8.5 7l3.5 7 3.5-7L20 17"/><path d="M6.5 13h4M13.5 13h4"/></svg>`
  };

  function brandIconMarkup(key, { small = false } = {}) {
    const icon = brandIcons[key];
    if (!icon) return contactIcons[key] || "";
    const src = small ? icon.srcSm : icon.src;
    const size = small ? 16 : icon.width;
    return `<img class="brand-icon" src="${src}" alt="" width="${size}" height="${size}" loading="lazy" decoding="async" aria-hidden="true" />`;
  }

  function renderContactLinks() {
    const container = document.getElementById("contact-links");
    const footerSocial = document.getElementById("footer-social");
    if (typeof siteConfig === "undefined") return;

    const contact = getContactConfig();
    if (container) container.innerHTML = "";
    if (footerSocial) footerSocial.innerHTML = "";

    if (container && contact.email) {
      const emailLink = document.createElement("a");
      emailLink.className = "contact-secondary-link contact-secondary-link--email";
      emailLink.href = contact.emailUrl;
      emailLink.innerHTML = `${contactIcons.email}<span></span>`;
      emailLink.querySelector("span").textContent = contact.email;
      container.appendChild(emailLink);
    }

    if (container && contact.instagramUrl) {
      const instagramLink = document.createElement("a");
      instagramLink.className = "contact-secondary-link contact-secondary-link--instagram";
      instagramLink.href = contact.instagramUrl;
      instagramLink.innerHTML = `${contactIcons.instagram}<span>@gabrieledit.studio</span>`;
      markExternalLink(instagramLink);
      container.appendChild(instagramLink);
    }

    if (container && contact.freelas99Url) {
      const freelasLink = document.createElement("a");
      freelasLink.className = "contact-secondary-link contact-secondary-link--freelas99";
      freelasLink.href = contact.freelas99Url;
      freelasLink.innerHTML = `${brandIconMarkup("freelas99")}<span>Perfil no 99Freelas</span>`;
      markExternalLink(freelasLink);
      container.appendChild(freelasLink);
    }

    const footerItems = [
      { key: "whatsapp", label: "WhatsApp", href: buildWhatsAppUrl(contact.whatsappQuoteMessage) },
      { key: "email", label: "E-mail", href: contact.emailUrl },
      { key: "instagram", label: "Instagram", href: contact.instagramUrl },
      { key: "freelas99", label: "99Freelas", href: contact.freelas99Url },
    ];

    footerItems.forEach(({ key, label, href }) => {
      if (!footerSocial || !href) return;
      const foot = document.createElement("a");
      foot.className = `footer-social-link footer-social-link--${key}`;
      foot.href = href;
      foot.setAttribute("aria-label", label);
      foot.title = label;
      foot.innerHTML = brandIconMarkup(key, { small: false }) || contactIcons[key] || "";
      markExternalLink(foot);
      footerSocial.appendChild(foot);
    });
  }

  function setupWhatsappFab() {
    const fab = document.getElementById("whatsapp-fab");
    if (!fab) return;
    const hero = document.getElementById("inicio");

    const updateFab = () => {
      const pastHero = hero ? hero.getBoundingClientRect().bottom <= 0 : window.scrollY > 24;
      fab.hidden = !pastHero;
      fab.classList.toggle("is-visible", pastHero);
    };

    updateFab();
    window.addEventListener("scroll", updateFab, { passive: true });
    window.addEventListener("resize", updateFab);
  }

  /* ---------- Galeria de projetos ---------- */
  const isProjectsPage =
    document.body.dataset.page === "projetos" ||
    /\/projetos(\/|\/index\.html)?$/.test(window.location.pathname);
  const isHomePage = !isProjectsPage;
  const featuredRoot = document.getElementById("projects-featured");
  const catalogRoot = document.getElementById("projects-catalog");
  const emptyEl = document.getElementById("projects-empty");
  const projectById = new Map();

  function escapeHtml(str) {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function projectTitle(project) {
    return project.titulo || project.title || "";
  }

  function projectOrientation(project) {
    if (project.formato) return String(project.formato).toLowerCase();
    return project.orientation || "horizontal";
  }

  function sortByOrdem(list) {
    return [...list].sort((a, b) => {
      const ordemA = Number(a.ordem ?? a.id);
      const ordemB = Number(b.ordem ?? b.id);
      if (ordemA !== ordemB) return ordemA - ordemB;
      return Number(a.id) - Number(b.id);
    });
  }

  function projectsByFormat(formato, source = projects) {
    return sortByOrdem(
      source.filter((project) => projectOrientation(project) === formato)
    );
  }

  function openLinkedReview(reviewId) {
    if (isProjectsPage) {
      window.location.href = reviewId
        ? `/#avaliacao-${reviewId}`
        : "/#avaliacoes";
      return;
    }

    const card = document.getElementById(`avaliacao-${reviewId}`);
    const section = document.getElementById("avaliacoes");
    if (section) {
      section.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }
    if (!card) return;

    window.setTimeout(() => {
      card.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
      card.classList.add("is-highlighted");
      window.setTimeout(() => card.classList.remove("is-highlighted"), 2200);
    }, reducedMotion ? 0 : 280);
  }

  function openProjectVideo(project) {
    if (window.VideoPlayer) window.VideoPlayer.open(project);
  }

  function createProjectCard(project, { detailed = false } = {}) {
    const article = document.createElement("article");
    const title = projectTitle(project);
    const orientation = projectOrientation(project);
    const formato = project.formato || (orientation === "vertical" ? "Vertical" : "Horizontal");
    const categoria = project.categoria || project.category || "";
    const descricao = project.descricao || project.description || "";
    const isPlaceholder = project.placeholder || !project.videoId;
    const width = orientation === "vertical" ? 540 : 960;
    const height = orientation === "vertical" ? 960 : 540;

    article.className = `project-card project-card--${orientation}`;
    article.dataset.id = String(project.id);
    article.dataset.orientation = orientation;
    article.setAttribute("role", "group");
    article.setAttribute("aria-label", title);

    const prazoHtml =
      detailed && project.prazo && String(project.prazo).trim()
        ? `<p class="project-prazo">${escapeHtml(project.prazo)}</p>`
        : "";
    const reviewHtml =
      detailed && project.reviewId != null && project.reviewId !== ""
        ? `<a class="project-review-seal" href="/#avaliacao-${escapeHtml(String(project.reviewId))}">★ 5.0 — avaliado pelo cliente</a>`
        : "";
    const tagsHtml = detailed
      ? `<ul class="project-tags" aria-label="Categoria e formato">
          <li>${escapeHtml(categoria)}</li>
          <li>${escapeHtml(formato)}</li>
        </ul>`
      : `<p class="project-category">${escapeHtml(categoria)}</p>`;
    const descHtml = String(descricao).trim()
      ? `<p class="project-desc">${escapeHtml(descricao)}</p>`
      : "";

    article.innerHTML = `
      <div class="project-media">
        <button type="button" class="project-play" aria-label="Abrir vídeo: ${escapeHtml(title)}">
          <img
            class="project-poster"
            src="${escapeHtml(project.thumbnail)}"
            alt="Thumbnail do projeto ${escapeHtml(title)}"
            loading="lazy"
            decoding="async"
            width="${width}"
            height="${height}"
          />
          <span class="project-thumb-overlay">
            <span class="play-btn" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5L8 5.5z"/></svg>
            </span>
          </span>
          ${isPlaceholder ? '<span class="project-badge placeholder">Placeholder</span>' : ""}
        </button>
      </div>
      <div class="project-body">
        <h3 class="project-title">${escapeHtml(title)}</h3>
        ${tagsHtml}
        ${descHtml}
        ${prazoHtml}
        ${reviewHtml}
      </div>
    `;

    article.querySelector(".project-play")?.addEventListener("click", () => {
      openProjectVideo(project);
    });

    return article;
  }

  function appendFormatBlocks(container, list, { detailed = false, showTitles = false } = {}) {
    const horizontal = projectsByFormat("horizontal", list);
    const vertical = projectsByFormat("vertical", list);

    const appendBlock = (key, title, items) => {
      if (!items.length) return;
      const block = document.createElement("div");
      block.className = `projects-block projects-block--${key}`;
      if (showTitles) {
        const heading = document.createElement("h3");
        heading.className = "projects-block-title";
        heading.textContent = title;
        block.appendChild(heading);
      }
      const grid = document.createElement("div");
      grid.className = `projects-grid projects-grid--${key}`;
      items.forEach((project) => grid.appendChild(createProjectCard(project, { detailed })));
      block.appendChild(grid);
      container.appendChild(block);
    };

    appendBlock("horizontal", "YouTube e vídeos longos", horizontal);
    appendBlock("vertical", "Reels, Shorts e TikTok", vertical);
  }

  function renderHomeProjects() {
    if (!featuredRoot || typeof projects === "undefined") return;
    featuredRoot.innerHTML = "";
    projectById.clear();
    projects.forEach((project) => projectById.set(String(project.id), project));

    const featured = sortByOrdem(projects.filter((p) => p.destaque)).slice(0, 8);
    appendFormatBlocks(featuredRoot, featured, { detailed: false, showTitles: false });

    const viewAll = document.getElementById("projects-view-all");
    if (viewAll) {
      viewAll.href = "/projetos";
      viewAll.textContent = `Ver todos os projetos (${projects.length})`;
    }

    if (emptyEl) emptyEl.hidden = featured.length > 0;
    observeReveals();
  }

  function getCatalogFilterFromUrl() {
    const value = new URLSearchParams(window.location.search).get("formato");
    if (value === "vertical" || value === "horizontal") return value;
    return "todos";
  }

  function setCatalogFilter(filter, { push = true } = {}) {
    const url = new URL(window.location.href);
    if (!filter || filter === "todos") url.searchParams.delete("formato");
    else url.searchParams.set("formato", filter);
    if (push) window.history.pushState({}, "", url);
    else window.history.replaceState({}, "", url);
    renderProjectsCatalog();
  }

  function showcaseClientNames() {
    if (typeof clientShowcases === "undefined" || !Array.isArray(clientShowcases)) {
      return new Set();
    }
    return new Set(clientShowcases.map((item) => item.client).filter(Boolean));
  }

  function isShowcaseProject(project) {
    return Boolean(project.client) && showcaseClientNames().has(project.client);
  }

  function projectsForShowcase(showcase) {
    return projects
      .filter((project) => project.client === showcase.client)
      .sort((a, b) => {
        const orderA = Number.isFinite(Number(a.clientOrder)) ? Number(a.clientOrder) : Number.MAX_SAFE_INTEGER;
        const orderB = Number.isFinite(Number(b.clientOrder)) ? Number(b.clientOrder) : Number.MAX_SAFE_INTEGER;
        if (orderA !== orderB) return orderA - orderB;
        const ordemA = Number(a.ordem ?? a.id);
        const ordemB = Number(b.ordem ?? b.id);
        if (ordemA !== ordemB) return ordemA - ordemB;
        return Number(a.id) - Number(b.id);
      });
  }

  function renderClientShowcases() {
    const root = document.getElementById("client-showcases");
    if (!root || typeof clientShowcases === "undefined" || typeof projects === "undefined") return;
    root.innerHTML = "";

    clientShowcases.forEach((showcase) => {
      const list = projectsForShowcase(showcase);
      if (!list.length) return;

      const section = document.createElement("section");
      section.className = "client-showcase";
      section.setAttribute("aria-labelledby", `client-showcase-${showcase.id}`);

      const countLabel = list.length === 1 ? "1 vídeo" : `${list.length} vídeos`;
      const header = document.createElement("header");
      header.className = "client-showcase-header";
      header.innerHTML = `
        <p class="section-eyebrow">${escapeHtml(showcase.eyebrow || "Cliente")}</p>
        <div class="client-showcase-heading">
          <h2 id="client-showcase-${escapeHtml(showcase.id)}" class="client-showcase-title">${escapeHtml(showcase.titulo || showcase.client)}</h2>
          <p class="client-showcase-count">${escapeHtml(countLabel)}</p>
        </div>
        ${
          showcase.descricao
            ? `<p class="section-desc">${escapeHtml(showcase.descricao)}</p>`
            : ""
        }
      `;

      const grid = document.createElement("div");
      grid.className = "client-showcase-grid";
      list.forEach((project) => {
        projectById.set(String(project.id), project);
        grid.appendChild(createProjectCard(project, { detailed: true }));
      });

      section.appendChild(header);
      section.appendChild(grid);
      root.appendChild(section);
    });
  }

  function renderProjectsCatalog() {
    if (!catalogRoot || typeof projects === "undefined") return;
    catalogRoot.innerHTML = "";
    projectById.clear();
    projects.forEach((project) => projectById.set(String(project.id), project));

    const filter = getCatalogFilterFromUrl();
    document.querySelectorAll(".projects-filter-btn").forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const catalogProjects = projects.filter((project) => !isShowcaseProject(project));
    let list = sortByOrdem(catalogProjects);
    if (filter === "vertical" || filter === "horizontal") {
      list = projectsByFormat(filter, catalogProjects);
      const grid = document.createElement("div");
      grid.className = `projects-grid projects-grid--${filter}`;
      list.forEach((project) => grid.appendChild(createProjectCard(project, { detailed: true })));
      catalogRoot.appendChild(grid);
    } else {
      appendFormatBlocks(catalogRoot, list, { detailed: true, showTitles: true });
    }

    if (emptyEl) emptyEl.hidden = list.length > 0;
    observeReveals();
  }

  function setupProjectsFilters() {
    const filters = document.getElementById("projects-filters");
    if (!filters) return;

    filters.querySelectorAll(".projects-filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCatalogFilter(btn.dataset.filter || "todos", { push: true });
      });
    });

    window.addEventListener("popstate", () => renderProjectsCatalog());
    setCatalogFilter(getCatalogFilterFromUrl(), { push: false });
  }

  function setupSiteNav() {
    const projectsHref = isHomePage ? "#projetos" : "/projetos";
    const homeHref = isHomePage ? "#inicio" : "/#inicio";

    document.querySelectorAll('a[href="#projetos"], a[href="/projetos"], a[data-nav="projetos"]').forEach((link) => {
      link.href = projectsHref;
    });

    if (!isHomePage) {
      document.querySelectorAll(".brand[href='#inicio'], .brand[href='#']").forEach((link) => {
        link.href = "/";
      });
      document.querySelectorAll('a[href="#inicio"]').forEach((link) => {
        link.href = homeHref;
      });
      document.querySelectorAll('a[href="#avaliacoes"]').forEach((link) => {
        link.href = "/#avaliacoes";
      });
      document.querySelectorAll('a[href="#servicos"]').forEach((link) => {
        link.href = "/#servicos";
      });
      document.querySelectorAll('a[href="#como-funciona"]').forEach((link) => {
        link.href = "/#como-funciona";
      });
      document.querySelectorAll('a[href="#sobre"]').forEach((link) => {
        link.href = "/#sobre";
      });
      document.querySelectorAll('a[href="#contato"]').forEach((link) => {
        link.href = "/#contato";
      });
    }

    const pageCta = document.getElementById("projects-page-whatsapp");
    if (pageCta && typeof siteConfig !== "undefined") {
      const message =
        siteConfig.contact?.whatsappQuoteMessage ||
        "Olá Gabriel, vi seu portfólio e quero orçar uma edição de vídeo";
      pageCta.href = buildWhatsAppUrl(message);
      markExternalLink(pageCta);
    }
  }

  function renderProjects() {
    if (isProjectsPage) {
      renderClientShowcases();
      setupProjectsFilters();
      return;
    }
    renderHomeProjects();
  }

  /* ---------- Avaliações ---------- */
  const STAR_PATH =
    "M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9L12 2.5z";

  function starsMarkup(nota) {
    const count = Math.max(0, Math.min(5, Math.round(Number(nota) || 0)));
    const svgs = Array.from({ length: count }, () =>
      `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`
    ).join("");
    return `<span class="stars" role="img" aria-label="Nota ${String(nota).replace(".", ",")} de 5 estrelas">${svgs}</span>`;
  }

  function reviewProjectIds(review) {
    const ids = [];
    if (Array.isArray(review.projetoIds)) {
      review.projetoIds.forEach((id) => {
        if (id != null && id !== "") ids.push(id);
      });
    }
    if (review.projetoId != null && review.projetoId !== "") {
      ids.push(review.projetoId);
    }
    return [...new Set(ids.map(String))];
  }

  function focusProjectCards(projectIds) {
    const ids = (projectIds || []).map(String).filter(Boolean);
    const cards = ids
      .map((id) => document.querySelector(`.project-card[data-id="${id}"]`))
      .filter(Boolean);
    if (!cards.length) return null;

    cards[0].scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "center",
      inline: "nearest",
    });
    cards.forEach((card) => card.classList.add("is-highlighted"));
    window.setTimeout(() => {
      cards.forEach((card) => card.classList.remove("is-highlighted"));
    }, 2200);

    return cards;
  }

  function openLinkedProject(projectId) {
    if (typeof projects === "undefined") return;
    const project = projects.find((item) => String(item.id) === String(projectId));
    if (!project) return;

    const projectsSection = document.getElementById("projetos");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }

    window.setTimeout(() => {
      focusProjectCards([projectId]);
      openProjectVideo(project);
    }, reducedMotion ? 0 : 350);
  }

  function openLinkedProjects(projectIds) {
    const ids = (projectIds || []).map(String).filter(Boolean);
    if (!ids.length) return;

    if (ids.length === 1) {
      openLinkedProject(ids[0]);
      return;
    }

    const projectsSection = document.getElementById("projetos");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    }

    window.setTimeout(() => {
      focusProjectCards(ids);
      const first = projectById.get(ids[0]) || projects.find((item) => String(item.id) === ids[0]);
      if (first) openProjectVideo(first);
    }, reducedMotion ? 0 : 350);
  }

  function createReviewCard(review) {
    const card = document.createElement("figure");
    card.className = "testimonial-card reveal";
    card.id = `avaliacao-${review.id}`;
    card.dataset.reviewId = String(review.id);

    const top = document.createElement("div");
    top.className = "testimonial-top";
    top.innerHTML = `${starsMarkup(review.nota)}<span class="testimonial-date">${review.data || ""}</span>`;

    const title = document.createElement("h3");
    title.className = "testimonial-title";
    title.textContent = review.titulo || "";

    const highlight = document.createElement("p");
    highlight.className = "testimonial-highlight";
    highlight.textContent = review.destaque || "";

    const body = document.createElement("blockquote");
    body.className = "testimonial-body";
    body.textContent = review.texto || "";

    const footer = document.createElement("figcaption");
    footer.className = "testimonial-footer";

    const verified = document.createElement("span");
    verified.className = "testimonial-verified";
    verified.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
        <circle cx="12" cy="12" r="9"></circle>
        <path d="m8.5 12.2 2.2 2.2 4.8-4.8"></path>
      </svg>
      <span>Cliente verificado · ${review.plataforma || "99Freelas"}</span>
    `;
    footer.appendChild(verified);

    const linkedIds = reviewProjectIds(review);
    if (linkedIds.length) {
      const link = document.createElement("button");
      link.type = "button";
      link.className = "testimonial-project-link";
      link.textContent =
        linkedIds.length > 1
          ? "Ver os vídeos deste projeto"
          : "Ver o vídeo deste projeto";
      link.addEventListener("click", () => openLinkedProjects(linkedIds));
      footer.appendChild(link);
    }

    card.append(top, title, highlight, body, footer);
    return card;
  }

  function renderReviews() {
    const track = document.getElementById("testimonials-track");
    if (!track || typeof reviews === "undefined" || !Array.isArray(reviews)) return;

    const countEl = document.getElementById("reviews-verified-count");
    if (countEl) countEl.textContent = String(reviews.length);

    track.innerHTML = "";
    reviews.forEach((review) => track.appendChild(createReviewCard(review)));
  }

  /* ---------- IntersectionObserver reveals ---------- */
  let observer;

  function isInViewport(el) {
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight || document.documentElement.clientHeight;
    return rect.top < vh && rect.bottom > 0;
  }

  function observeReveals() {
    const nodes = document.querySelectorAll(".reveal:not(.is-visible)");
    if (reducedMotion) {
      nodes.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!observer) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.01, rootMargin: "0px 0px -5% 0px" }
      );
    }
    nodes.forEach((el) => {
      if (isInViewport(el)) {
        el.classList.add("is-visible");
        return;
      }
      observer.observe(el);
    });
  }

  function highlightReviewFromHash() {
    const match = window.location.hash.match(/^#avaliacao-(.+)$/);
    if (!match || isProjectsPage) return;
    const reviewId = match[1];
    window.setTimeout(() => openLinkedReview(reviewId), 120);
  }

  /* ---------- Hero: apresentação no YouTube, só depois do play ---------- */
  function initHeroPromo() {
    const play = document.querySelector(".hero-promo-play");
    const embed = document.querySelector(".hero-promo-embed");
    if (!play || !embed) return;

    play.addEventListener("click", () => {
      const id = play.dataset.youtubeId;
      if (!id || embed.dataset.loaded) return;

      const params = new URLSearchParams({
        autoplay: "1",
        rel: "0",
        modestbranding: "1",
        playsinline: "1",
      });
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?${params}`;
      iframe.title = "Apresentação do portfólio Gabriel.Edit";
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      embed.appendChild(iframe);
      embed.hidden = false;
      embed.dataset.loaded = "true";
      play.hidden = true;
    });
  }

  /* ---------- Tema claro / escuro ---------- */
  function setupThemeToggle() {
    const toggle = document.getElementById("theme-toggle");
    const metaTheme = document.querySelector('meta[name="theme-color"]');

    function currentTheme() {
      const attr = document.documentElement.getAttribute("data-theme");
      return attr === "light" ? "light" : "dark";
    }

    function applyTheme(theme) {
      const next = theme === "light" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch (_) {
        /* ignore */
      }
      if (metaTheme) {
        const styles = getComputedStyle(document.documentElement);
        metaTheme.setAttribute("content", styles.getPropertyValue("--theme-meta").trim() || (next === "light" ? "#f4f4f5" : "#09090b"));
      }
      if (toggle) {
        toggle.setAttribute(
          "aria-label",
          next === "light" ? "Alternar para tema escuro" : "Alternar para tema claro"
        );
      }
    }

    applyTheme(currentTheme());
    toggle?.addEventListener("click", () => {
      applyTheme(currentTheme() === "light" ? "dark" : "light");
    });
  }

  /* ---------- Init ---------- */
  setupSiteNav();
  setupThemeToggle();
  renderContactLinks();
  renderProjects();
  if (isHomePage) renderReviews();
  setupWhatsappFab();
  initHeroPromo();
  enforceExternalLinkAttrs();
  observeReveals();
  highlightReviewFromHash();
})();
