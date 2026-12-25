const {
  UI_COPY,
  WORKS,
  EXHIBITIONS,
  DOC_PLATES,
  PRACTICE_SECTIONS,
  OBJKT_COLLECTIONS
} = window.TAIMEI_ARCHIVE;

const state = {
  lang: "en",
  theme: "gallery",
  filter: "all",
  showAllCollections: false,
  lightboxItems: [],
  lightboxIndex: -1,
  loupeActive: false,
  noteOpen: false
};

const $ = (sel) => document.querySelector(sel);

function t() {
  return UI_COPY[state.lang];
}

function renderNav() {
  const nav = $("#rail-nav");
  nav.innerHTML = t().nav
    .map(
      (item, i) => `
      <a href="#${item.id}" class="nav-link${i === 0 ? " is-active" : ""}" data-section="${item.id}">
        <span class="nav-code">${item.code}</span>
        <span>${item.label}</span>
      </a>`
    )
    .join("");
}

function renderOpening() {
  $("#opening-lead").textContent = t().lead;
  $("#hero-inspect-btn").textContent = `${t().heroInspect} ↗`;
  $("#status-ledger").innerHTML = t().statusRows
    .map(
      (r) => `
      <div class="status-row">
        <span class="status-key">${r.key}</span>
        <span>${r.val}</span>
      </div>`
    )
    .join("");
}

function renderFilters() {
  const bar = $("#filter-bar");
  bar.innerHTML = t().filters
    .map(
      (f) => `
      <button type="button" role="tab" aria-selected="${state.filter === f.id}" class="filter-tab${state.filter === f.id ? " is-active" : ""}" data-filter="${f.id}">
        ${f.label}
      </button>`
    )
    .join("");

  const preface = $("#series-preface");
  if (state.filter !== "all" && t().seriesNotes[state.filter]) {
    preface.textContent = t().seriesNotes[state.filter];
    preface.hidden = false;
  } else {
    preface.hidden = true;
  }
}

function visibleWorks() {
  if (state.filter === "all") {
    return WORKS.filter((w) => w.featured && w.id !== "paradox");
  }
  return WORKS.filter((w) => w.series === state.filter);
}

function buildJustifiedRows(items, containerWidth, targetH = 365, gap = 22) {
  if (!items.length) return [];
  if (containerWidth < 680) {
    return items.map((item) => ({ height: null, items: [{ item, width: containerWidth }] }));
  }

  const rows = [];
  let current = [];
  let sumR = 0;

  for (const item of items) {
    const r = item.ratio || 1.25;
    current.push(item);
    sumR += r;
    const h = (containerWidth - gap * (current.length - 1)) / sumR;
    if (h <= targetH && current.length >= 2) {
      rows.push({ items: current, sumR });
      current = [];
      sumR = 0;
    }
  }
  if (current.length) {
    // Rebalance if last row has 1 lonely item and previous row had 3+
    if (current.length === 1 && rows.length > 0 && rows[rows.length - 1].items.length >= 3) {
      const prev = rows[rows.length - 1];
      const moved = prev.items.pop();
      prev.sumR -= moved.ratio || 1.25;
      current.unshift(moved);
      sumR += moved.ratio || 1.25;
    }
    rows.push({ items: current, sumR });
  }

  return rows.map((row) => {
    const availW = containerWidth - gap * (row.items.length - 1);
    const rawH = availW / row.sumR;
    const height = row.items.length === 1 ? Math.min(470, rawH) : Math.max(240, Math.min(480, rawH));
    const laidOut = row.items.map((item) => ({
      item,
      width: Math.floor(height * (item.ratio || 1.25))
    }));
    // Snap exact width on multi-item rows so right edge is flush
    if (row.items.length >= 2 && rawH <= 480) {
      const used = laidOut.reduce((acc, x) => acc + x.width, 0);
      laidOut[laidOut.length - 1].width += Math.round(availW - used);
    }
    return { height: Math.round(height), items: laidOut };
  });
}

function renderWorks() {
  $("#works-heading").textContent = t().worksHeading;
  $("#works-hint").textContent = t().worksHint;

  const list = visibleWorks();
  const wall = $("#works-wall");
  const containerWidth = wall.clientWidth || 960;
  const rows = buildJustifiedRows(list, containerWidth, 355, 22);

  wall.innerHTML = rows
    .map((row) => {
      const cardsHtml = row.items
        .map(({ item: w, width }) => {
          const title = w.title[state.lang];
          const seriesTag = w.seriesLabel[state.lang];
          let mediaHtml = "";

          if (w.type === "video") {
            const poster = w.src.replace(/\.mp4$/, "-poster.webp");
            mediaHtml = `
              <video src="${w.src}" poster="${poster}" autoplay muted loop playsinline preload="auto" aria-label="${title}"></video>`;
          } else if (w.type === "diptych") {
            mediaHtml = `
              <div class="diptych-pair">
                <img src="${w.src}" alt="End (盡)" loading="lazy" />
                <img src="${w.srcPair}" alt="Less (無)" loading="lazy" />
              </div>`;
          } else {
            mediaHtml = `<img src="${w.src}" alt="${title}" loading="lazy" />`;
          }

          const rightLabel =
            w.type === "diptych"
              ? `${t().diptychHint} · ${w.year}`
              : state.filter === "all"
                ? `${seriesTag} · ${w.year}`
                : w.year;

          const cardStyle = row.height ? `style="width:${width}px"` : "";
          const frameStyle = row.height ? `style="height:${row.height}px"` : "";

          return `
            <figure class="work-card" ${cardStyle}>
              <button type="button" class="work-frame" ${frameStyle} data-open-work="${w.id}" aria-label="${title}">
                ${mediaHtml}
              </button>
              <figcaption class="work-meta">
                <span class="work-title">${title}</span>
                <span class="work-right">${rightLabel}</span>
              </figcaption>
            </figure>`;
        })
        .join("");

      return `<div class="gallery-row">${cardsHtml}</div>`;
    })
    .join("");
}

function renderExhibitions() {
  $("#exhibitions-heading").textContent = t().exhibitionsHeading;
  $("#doc-heading").textContent = t().docHeading;

  $("#exhibition-ledger").innerHTML = EXHIBITIONS.map(
    (e) => {
      const linksHtml = e.links
        ? `<div class="ex-links">${e.links
            .map((lk) => `<a href="${lk.url}" target="_blank" rel="noreferrer">${lk.label[state.lang]}</a>`)
            .join("")}</div>`
        : "";
      return `
      <article class="ex-row">
        <div class="ex-year">${e.year}</div>
        <div class="ex-kind">${e.kind[state.lang]}</div>
        <div>
          <h3 class="ex-title">${e.title[state.lang]}</h3>
          <p class="ex-detail">${e.detail[state.lang]}</p>
          ${linksHtml}
        </div>
        <div class="ex-place">${e.place[state.lang]}</div>
      </article>`;
    }
  ).join("");

  const docGrid = $("#doc-grid");
  const docWidth = docGrid.clientWidth || 960;
  // Let panoramic plates (ratio >= 2.4) breathe full-width cleanly on their own row
  const docRows = [];
  const remainingDocs = [];
  for (const d of DOC_PLATES) {
    if ((d.ratio || 1) >= 2.4 && docWidth >= 680) {
      docRows.push({ height: Math.round(docWidth / d.ratio), items: [{ item: d, width: docWidth }] });
    } else {
      remainingDocs.push(d);
    }
  }
  docRows.push(...buildJustifiedRows(remainingDocs, docWidth, 340, 22));

  docGrid.innerHTML = docRows
    .map((row) => {
      const cardsHtml = row.items
        .map(({ item: d, width }) => {
          const cardStyle = row.height ? `style="width:${width}px"` : "";
          const btnStyle = row.height ? `style="height:${row.height}px"` : "";
          const mediaHtml =
            d.type === "video"
              ? `<video src="${d.src}" poster="${d.src.replace(/\.mp4$/, "-poster.webp")}" autoplay muted loop playsinline preload="auto" aria-label="${d.title[state.lang]}"></video>`
              : `<img src="${d.src}" alt="${d.title[state.lang]}" loading="lazy" />`;
          return `
            <figure class="doc-card" ${cardStyle}>
              <button type="button" ${btnStyle} data-open-doc="${d.id}" aria-label="${d.title[state.lang]}">
                ${mediaHtml}
              </button>
              <figcaption class="doc-cap">
                <div class="doc-title">${d.title[state.lang]}</div>
                <div class="doc-meta">${d.meta[state.lang]}</div>
              </figcaption>
            </figure>`;
        })
        .join("");
      return `<div class="gallery-row">${cardsHtml}</div>`;
    })
    .join("");
}

function renderPractice() {
  $("#practice-heading").textContent = t().practiceHeading;
  $("#practice-columns").innerHTML = PRACTICE_SECTIONS[state.lang]
    .map(
      (sec) => `
      <div class="practice-block">
        <h3>${sec.heading}</h3>
        ${sec.body.map((p) => `<p>${p}</p>`).join("")}
      </div>`
    )
    .join("");
}

function renderArchive() {
  $("#archive-heading").textContent = t().archiveHeading;
  $("#collections-heading").textContent = t().collectionsHeading;
  $("#collections-toggle").textContent = state.showAllCollections
    ? t().showCoreCollections
    : t().showAllCollections;

  const list = state.showAllCollections
    ? OBJKT_COLLECTIONS
    : OBJKT_COLLECTIONS.filter((c) => c.core);

  $("#collections-grid").innerHTML = list
    .map(
      (c) => `
      <a class="col-item" href="https://objkt.com/collections/${c.contract}" target="_blank" rel="noreferrer">
        <span>${c.name}</span>
        <span class="col-count">${c.items} ↗</span>
      </a>`
    )
    .join("");
}

const VALID_THEMES = ["gallery", "darkroom"];

function updateThemeUI() {
  document.documentElement.dataset.theme = state.theme;
  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    const active = btn.dataset.themePick === state.theme;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function updateLangUI() {
  document.documentElement.lang = state.lang === "zh" ? "zh-Hant" : "en";
  $("#lang-toggle").textContent = state.lang === "en" ? "繁中" : "EN";
  const zh = state.lang === "zh";
  const sfEye = $("#series-feature-eyebrow");
  if (sfEye) sfEye.textContent = zh ? "迷你系列與專文" : "MINI-SERIES & ESSAYS";
  const sfDesc = $("#series-feature-desc");
  if (sfDesc) {
    sfDesc.textContent = zh
      ? "完整中英文創作自述、原始證件照起點、六件核心完成作品（#21—#26）與延伸研究。"
      : "Full bilingual statement, origin ID photograph, all six finished works (#21—#26), and process studies.";
  }
  const sfCard = $("#series-feature-card");
  if (sfCard) sfCard.href = zh ? "void-sanctuary.html?lang=zh" : "void-sanctuary.html";
  const sfTag = $("#series-feature-tag");
  if (sfTag) sfTag.textContent = zh ? "迷你系列 · 2025" : "MINI-SERIES · 2025";
  const sfCta = $("#series-feature-cta");
  if (sfCta) sfCta.textContent = zh ? "進入系列專文 →" : "Open mini-series post →";
  const etCard = $("#essay-taimei-card");
  if (etCard) etCard.href = zh ? "about-tai-mei.html?lang=zh" : "about-tai-mei.html";
  const etTag = $("#essay-taimei-tag");
  if (etTag) etTag.textContent = zh ? "專文 · 中英雙語 · 2025 年 5 月" : "ESSAY · EN & 繁中 · MAY 2025";
  const etDesc = $("#essay-taimei-desc");
  if (etDesc) {
    etDesc.textContent = zh
      ? "我的名字，我的選擇。收錄 Substack 中英文兩篇完整專文：從台客、台妹歷史到台灣意識與自我命名。"
      : "My Name, My Choice. Both Substack essays on Tai Ke, Tai Mei, Taiwanese Consciousness, and reclaiming the name.";
  }
  const etCta = $("#essay-taimei-cta");
  if (etCta) etCta.textContent = zh ? "閱讀完整專文 →" : "Read bilingual essay →";
}

function renderAll() {
  updateLangUI();
  updateThemeUI();
  renderNav();
  renderOpening();
  renderFilters();
  renderWorks();
  renderExhibitions();
  renderPractice();
  renderArchive();
}

/* Lightbox + Closer-to-Resolution Pixel Loupe */
function openLightbox(items, startIndex) {
  state.lightboxItems = items;
  state.lightboxIndex = startIndex;
  state.loupeActive = false;
  state.noteOpen = false;
  $("#lightbox").hidden = false;
  document.body.style.overflow = "hidden";
  renderLightboxFrame();
}

function closeLightbox() {
  $("#lightbox").hidden = true;
  $("#lb-loupe").hidden = true;
  state.loupeActive = false;
  document.body.style.overflow = "";
}

function renderLightboxFrame() {
  const item = state.lightboxItems[state.lightboxIndex];
  if (!item) return;

  const total = state.lightboxItems.length;
  $("#lb-counter").textContent = `${String(state.lightboxIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
  $("#lb-title").textContent = item.title[state.lang];

  const metaParts = [];
  if (item.seriesLabel) metaParts.push(item.seriesLabel[state.lang]);
  if (item.year) metaParts.push(item.year);
  if (item.medium) metaParts.push(item.medium[state.lang]);
  if (item.meta) metaParts.push(item.meta[state.lang]);
  $("#lb-meta").textContent = metaParts.join(" · ");

  const wrap = $("#lb-media-wrap");
  wrap.classList.toggle("is-diptych", item.type === "diptych");
  wrap.classList.toggle("loupe-enabled", state.loupeActive && item.type !== "video");

  if (item.type === "video") {
    wrap.innerHTML = `<video src="${item.src}" autoplay muted loop controls playsinline></video>`;
  } else if (item.type === "diptych") {
    wrap.innerHTML = `
      <img src="${item.src}" alt="End (盡)" />
      <img src="${item.srcPair}" alt="Less (無)" />`;
  } else {
    wrap.innerHTML = `<img src="${item.src}" alt="${item.title[state.lang]}" />`;
  }

  const loupeBtn = $("#lb-loupe-btn");
  loupeBtn.hidden = item.type === "video";
  loupeBtn.textContent = state.loupeActive ? t().lightboxLoupeOn : t().lightboxLoupe;
  loupeBtn.classList.toggle("is-active", state.loupeActive);
  if (!state.loupeActive) $("#lb-loupe").hidden = true;

  const noteBtn = $("#lb-note-btn");
  const noteEl = $("#lb-note");
  const hasNote = Boolean(item.note && item.note[state.lang]);
  noteBtn.hidden = !hasNote;
  noteBtn.textContent = t().lightboxNoteToggle;
  noteBtn.classList.toggle("is-active", state.noteOpen && hasNote);
  if (hasNote && state.noteOpen) {
    noteEl.textContent = item.note[state.lang];
    noteEl.hidden = false;
  } else {
    noteEl.hidden = true;
  }

  const objktLink = $("#lb-objkt-link");
  if (item.objktUrl) {
    objktLink.href = item.objktUrl;
    objktLink.textContent = `${t().lightboxObjkt} ↗`;
    objktLink.hidden = false;
  } else {
    objktLink.hidden = true;
  }
}

function handleLoupeMove(e) {
  if (!state.loupeActive) return;
  const img = e.target.closest("#lb-media-wrap img");
  const loupe = $("#lb-loupe");
  if (!img) {
    loupe.hidden = true;
    return;
  }
  const rect = img.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
    loupe.hidden = true;
    return;
  }
  const zoom = 4.2;
  const lw = 210;
  const lh = 210;
  loupe.hidden = false;
  loupe.style.left = `${Math.min(window.innerWidth - lw - 12, Math.max(12, e.clientX + 20))}px`;
  loupe.style.top = `${Math.min(window.innerHeight - lh - 12, Math.max(12, e.clientY - lh / 2))}px`;
  loupe.style.backgroundImage = `url("${img.src}")`;
  loupe.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
  loupe.style.backgroundPosition = `${-(x * zoom - lw / 2)}px ${-(y * zoom - lh / 2)}px`;
}

/* Event Wiring */
document.addEventListener("click", (e) => {
  const filterBtn = e.target.closest("[data-filter]");
  if (filterBtn) {
    state.filter = filterBtn.dataset.filter;
    renderFilters();
    renderWorks();
    return;
  }

  const openWorkBtn = e.target.closest("[data-open-work]");
  if (openWorkBtn) {
    const id = openWorkBtn.dataset.openWork;
    const list = visibleWorks();
    let idx = list.findIndex((w) => w.id === id);
    if (idx === -1) {
      idx = WORKS.findIndex((w) => w.id === id);
      openLightbox(WORKS, Math.max(0, idx));
    } else {
      openLightbox(list, idx);
    }
    return;
  }

  const openDocBtn = e.target.closest("[data-open-doc]");
  if (openDocBtn) {
    const id = openDocBtn.dataset.openDoc;
    const idx = DOC_PLATES.findIndex((d) => d.id === id);
    openLightbox(DOC_PLATES, Math.max(0, idx));
    return;
  }

  const themeBtn = e.target.closest(".swatch-btn");
  if (themeBtn && VALID_THEMES.includes(themeBtn.dataset.themePick)) {
    state.theme = themeBtn.dataset.themePick;
    try { localStorage.setItem("taimei_theme_v2", state.theme); } catch {}
    updateThemeUI();
    return;
  }

  if (e.target.id === "lang-toggle") {
    state.lang = state.lang === "en" ? "zh" : "en";
    try {
  const savedTheme = localStorage.getItem("taimei_theme_v2");
  if (savedTheme && VALID_THEMES.includes(savedTheme)) state.theme = savedTheme;
} catch {}
renderAll();
    if (!$("#lightbox").hidden) renderLightboxFrame();
    return;
  }

  if (e.target.id === "collections-toggle") {
    state.showAllCollections = !state.showAllCollections;
    renderArchive();
    return;
  }

  if (e.target.id === "lb-close" || e.target.id === "lb-viewport") {
    closeLightbox();
    return;
  }

  if (e.target.id === "lb-prev") {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxFrame();
    return;
  }

  if (e.target.id === "lb-next") {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightboxFrame();
    return;
  }

  if (e.target.id === "lb-note-btn") {
    state.noteOpen = !state.noteOpen;
    renderLightboxFrame();
    return;
  }

  if (e.target.id === "lb-loupe-btn") {
    state.loupeActive = !state.loupeActive;
    renderLightboxFrame();
    return;
  }
});

document.addEventListener("mousemove", handleLoupeMove);

document.addEventListener("keydown", (e) => {
  if ($("#lightbox").hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") {
    state.lightboxIndex = (state.lightboxIndex - 1 + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxFrame();
  }
  if (e.key === "ArrowRight") {
    state.lightboxIndex = (state.lightboxIndex + 1) % state.lightboxItems.length;
    renderLightboxFrame();
  }
});

/* Active Section Observer */
const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const id = entry.target.id;
      document.querySelectorAll(".nav-link").forEach((el) => {
        el.classList.toggle("is-active", el.dataset.section === id);
      });
    }
  },
  { rootMargin: "-25% 0px -60% 0px" }
);

try {
  const savedTheme = localStorage.getItem("taimei_theme_v2");
  if (savedTheme && VALID_THEMES.includes(savedTheme)) state.theme = savedTheme;
} catch {}
renderAll();
document.querySelectorAll("section.band").forEach((sec) => observer.observe(sec));

let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    renderWorks();
    renderExhibitions();
  }, 120);
});
