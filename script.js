const DATA_PATH = "./data/projects.json";

const PORTFOLIO_CAROUSEL_MOCK = [
  {
    type: "image",
    src: "./images/project1/persp-1.png",
    caption: "Mock 01",
    alt: "Imagen mock 01"
  },
  {
    type: "image",
    src: "./images/project1/vista.jpg",
    caption: "Mock 02",
    alt: "Imagen mock 02"
  },
  {
    type: "image",
    src: "./images/project1/planta-alta.jpg",
    caption: "Mock 03",
    alt: "Imagen mock 03"
  }
];

window.PORTFOLIO_CAROUSEL_MOCK = PORTFOLIO_CAROUSEL_MOCK;

async function loadProjectsData() {
  const response = await fetch(DATA_PATH);
  if (!response.ok) {
    throw new Error("No se pudieron cargar los proyectos.");
  }
  return response.json();
}

function isProjectVisible(project) {
  return project?.hidden !== true;
}

function isProjectAccessible(project) {
  return project?.disabled !== true;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getProjectCover(project) {
  if (project.previewHero?.type === "image" && project.previewHero?.src) {
    return {
      type: "image",
      src: project.previewHero.src,
      alt: project.previewHero.alt || `Portada de ${project.title}`
    };
  }

  if (project.hero?.type === "image" && project.hero?.src) {
    return {
      type: "image",
      src: project.hero.src,
      alt: project.hero.alt || `Portada de ${project.title}`
    };
  }

  return {
    type: "placeholder",
    label: project.hero?.placeholderText || "Vista previa"
  };
}

function renderPreviewCard(project) {
  const cover = getProjectCover(project);
  const accessible = isProjectAccessible(project);
  const thumb = cover.type === "image"
    ? `<div class="project-thumb"><img class="project-thumb-image" src="${cover.src}" alt="${escapeHtml(cover.alt)}" /></div>`
    : `<div class="project-thumb project-thumb-placeholder"><span>${escapeHtml(cover.label)}</span></div>`;
  const tag = accessible ? "a" : "div";
  const href = accessible ? ` href="./project.html?slug=${encodeURIComponent(project.slug)}"` : "";
  const extraAttrs = accessible ? "" : ` aria-disabled="true"`;

  return `
    <${tag} class="preview-card"${href}${extraAttrs}>
      ${thumb}
      <span class="preview-type">${escapeHtml(project.previewType)}</span>
      <h3>${escapeHtml(project.title)}</h3>
      ${project.previewDescription ? `<p>${escapeHtml(project.previewDescription)}</p>` : ""}
      <span class="preview-meta">${escapeHtml(project.year)}</span>
    </${tag}>
  `;
}

function renderProjectCard(project) {
  const cover = getProjectCover(project);
  const accessible = isProjectAccessible(project);
  const thumb = cover.type === "image"
    ? `<div class="project-thumb"><img class="project-thumb-image" src="${cover.src}" alt="${escapeHtml(cover.alt)}" /></div>`
    : `<div class="project-thumb project-thumb-placeholder"><span>${escapeHtml(cover.label)}</span></div>`;
  const tag = accessible ? "a" : "div";
  const href = accessible ? ` href="./project.html?slug=${encodeURIComponent(project.slug)}"` : "";
  const extraAttrs = accessible ? "" : ` aria-disabled="true"`;
  const cta = accessible ? "Abrir proyecto" : "Próximamente";

  return `
    <${tag} class="project-card"${href}${extraAttrs}>
      ${thumb}
      <span class="project-meta">${escapeHtml(project.year)} / ${escapeHtml(project.type)}</span>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.previewDescription)}</p>
      <span class="button button-light">${cta}</span>
    </${tag}>
  `;
}

function renderPlaceholder(item) {
  const variant = item.placeholderVariant ? ` ${item.placeholderVariant}` : "";
  return `
    <figure class="media-card ${item.classes || ""}">
      <div class="media-button placeholder-panel${variant}">
        <div class="placeholder-copy">
          <span>${escapeHtml(item.placeholderText || "Imagen")}</span>
        </div>
      </div>
      ${item.caption ? `<figcaption class="media-caption">${escapeHtml(item.caption)}</figcaption>` : ""}
    </figure>
  `;
}

function renderMediaFigure(item) {
  if (item.type === "placeholder") {
    return renderPlaceholder(item);
  }

  const caption = item.caption ? `<figcaption class="media-caption">${escapeHtml(item.caption)}</figcaption>` : "";
  const classes = item.classes || "";
  const galleryId = item.lightboxId ? `data-gallery-id="${escapeHtml(item.lightboxId)}"` : "";
  const isCompactGalleryItem = classes.includes("compact-gallery-item");
  const fullscreenControl = isCompactGalleryItem
    ? `
      <button
        class="media-fullscreen-button"
        type="button"
        data-carousel-fullscreen
        aria-label="Abrir imagen en pantalla completa"
      >
        <span aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
          </svg>
        </span>
      </button>
    `
    : "";

  if (item.type === "pdf") {
    return `
      <figure class="media-card ${classes}">
        <button
          class="media-button"
          type="button"
          data-gallery-item
          ${galleryId}
          data-type="pdf"
          data-src="${item.src}"
          data-caption="${escapeHtml(item.caption || "")}"
        >
          <object class="media-element media-pdf" data="${item.src}" type="application/pdf">
            <a href="${item.src}">Abrir documento</a>
          </object>
        </button>
        ${fullscreenControl}
        ${caption}
      </figure>
    `;
  }

  return `
    <figure class="media-card ${classes}">
      <button
        class="media-button"
        type="button"
        data-gallery-item
        ${galleryId}
        data-type="image"
        data-src="${item.src}"
        data-caption="${escapeHtml(item.caption || "")}"
        >
          <img class="media-element" src="${item.src}" alt="${escapeHtml(item.alt || item.caption || item.title || "Imagen del proyecto")}" draggable="false" />
        </button>
        ${fullscreenControl}
        ${caption}
      </figure>
  `;
}

function renderMediaNoteBody(item) {
  return [
    item.noteIntro ? `<p class="media-note-text">${escapeHtml(item.noteIntro)}</p>` : "",
    item.noteList?.length
      ? `
        <ul class="media-note-list">
          ${item.noteList.map((entry) => `<li>${escapeHtml(entry)}</li>`).join("")}
        </ul>
      `
      : "",
    item.noteOutro ? `<p class="media-note-text media-note-text-outro">${escapeHtml(item.noteOutro)}</p>` : "",
    !item.noteIntro && !item.noteList?.length && item.noteText ? `<p class="media-note-text">${escapeHtml(item.noteText)}</p>` : ""
  ].join("");
}

function renderMediaCard(item) {
  const figure = renderMediaFigure(item);

  if (!item.noteTitle && !item.noteText && !item.noteIntro && !item.noteList?.length && !item.noteOutro) {
    return figure;
  }

  const noteBody = renderMediaNoteBody(item);

  return `
    <article class="media-note-card ${(item.classes || "").trim()} ${(item.noteClasses || "").trim()}">
      <div class="media-note-figure">
        ${figure}
      </div>
      <div class="media-note-copy">
        ${item.noteTitle ? `<h3 class="media-note-title">${escapeHtml(item.noteTitle)}</h3>` : ""}
        ${noteBody}
      </div>
    </article>
  `;
}

function renderEditorialSequenceSection(section) {
  const sectionClass = section.sectionClass ? ` ${section.sectionClass}` : "";
  const shellStyles = [
    section.sequenceWidth ? `--editorial-sequence-media-width:${section.sequenceWidth}` : "",
    section.sequenceHeight ? `--editorial-sequence-media-height:${section.sequenceHeight}` : "",
    section.sequenceTextWidth ? `--editorial-sequence-text-width:${section.sequenceTextWidth}` : ""
  ].filter(Boolean).join(";");
  const header = section.title
    ? `
      <div class="board-section-head">
        <h2>${escapeHtml(section.title)}</h2>
      </div>
    `
    : "";
  const outroClass = section.outroVariant ? ` board-section-outro-${section.outroVariant}` : "";
  const outro = section.outroTitle || section.outroText
    ? `
      <div class="board-section-outro${outroClass}">
        ${section.outroTitle ? `<h3>${escapeHtml(section.outroTitle)}</h3>` : ""}
        ${section.outroText ? `<p>${escapeHtml(section.outroText)}</p>` : ""}
      </div>
    `
    : "";
  const slides = section.items.map((item, index) => {
    const figure = renderMediaFigure({
      ...item,
      lightboxId: `${section.id || "sequence"}-${index}`,
      classes: `${item.classes || ""} editorial-sequence-figure`.trim()
    });
    const noteBody = renderMediaNoteBody(item);
    const slideTitle = item.noteTitle || item.caption || `Lamina ${index + 1}`;

    return `
      <article
        class="editorial-sequence-slide${index === 0 ? " is-active" : ""}"
        data-editorial-slide
        aria-hidden="${index === 0 ? "false" : "true"}"
      >
        <div class="editorial-sequence-media">
          ${figure}
        </div>
        <div class="editorial-sequence-copy">
          <p class="editorial-sequence-index">${String(index + 1).padStart(2, "0")}</p>
          <h3 class="editorial-sequence-title">${escapeHtml(slideTitle)}</h3>
          ${noteBody || (item.caption ? `<p class="media-note-text">${escapeHtml(item.caption)}</p>` : "")}
        </div>
      </article>
    `;
  }).join("");

  return `
    <section class="board-section editorial-sequence-section${sectionClass}">
      ${header}
      <div class="editorial-sequence-shell" ${shellStyles ? `style="${shellStyles}"` : ""} data-editorial-sequence tabindex="0" aria-label="${escapeHtml(section.title || "Secuencia editorial")}">
        <div class="editorial-sequence-stage">
          ${slides}
        </div>
        <div class="editorial-sequence-controls">
          <button class="editorial-sequence-arrow" type="button" data-editorial-prev aria-label="Anterior">&#9664;</button>
          <p class="editorial-sequence-counter"><span data-editorial-current>1</span>/<span data-editorial-total>${section.items.length}</span></p>
          <button class="editorial-sequence-arrow" type="button" data-editorial-next aria-label="Siguiente">&#9654;</button>
        </div>
      </div>
      ${outro}
    </section>
  `;
}

function renderSection(section) {
  if (!section?.items?.length) {
    return "";
  }

  if (section.layout === "editorial-sequence") {
    return renderEditorialSequenceSection(section);
  }

  const items = section.items.map(renderMediaCard).join("");
  const gridClass = section.gridClass ? ` ${section.gridClass}` : "";
  const sectionClass = section.sectionClass ? ` ${section.sectionClass}` : "";
  const header = section.title
    ? `
      <div class="board-section-head">
        <h2>${escapeHtml(section.title)}</h2>
      </div>
    `
    : "";
  const outroClass = section.outroVariant ? ` board-section-outro-${section.outroVariant}` : "";
  const outro = section.outroTitle || section.outroText
    ? `
      <div class="board-section-outro${outroClass}">
        ${section.outroTitle ? `<h3>${escapeHtml(section.outroTitle)}</h3>` : ""}
        ${section.outroText ? `<p>${escapeHtml(section.outroText)}</p>` : ""}
      </div>
    `
    : "";

  return `
    <section class="board-section${sectionClass}">
      ${header}
      <div class="board-grid${gridClass}">
        ${items}
      </div>
      ${outro}
    </section>
  `;
}

function renderHero(hero) {
  const heroStyle = hero.height ? ` style="--project-hero-height:${escapeHtml(hero.height)}"` : "";
  const heroNote = hero.note
    ? `
      <div class="hero-note-panel">
        ${hero.note.title ? `<p class="hero-note-heading">${escapeHtml(hero.note.title)}</p>` : ""}
        ${(hero.note.paragraphs || []).map((paragraph) => `
          <p class="hero-note-paragraph">${escapeHtml(paragraph)}</p>
        `).join("")}
        ${(hero.note.groups || []).map((group) => `
          <div class="hero-note-group">
            ${group.title ? `<p class="hero-note-heading">${escapeHtml(group.title)}</p>` : ""}
            ${(group.items || []).map((item) => `
              <p class="hero-note-paragraph">${escapeHtml(item)}</p>
            `).join("")}
          </div>
        `).join("")}
      </div>
    `
    : "";

  if (hero.type === "placeholder") {
    const variant = hero.placeholderVariant ? ` ${hero.placeholderVariant}` : "";
    return `
      <section class="board-section board-hero-section">
        <article class="hero-layout${hero.note ? " hero-layout-with-note" : ""}">
          <figure class="media-card hero-block">
            <div class="media-button placeholder-panel${variant}">
              <div class="placeholder-copy">
                <span>${escapeHtml(hero.placeholderText || "Hero")}</span>
              </div>
            </div>
          </figure>
          ${heroNote}
        </article>
      </section>
    `;
  }

  return `
    <section class="board-section board-hero-section">
      <article class="hero-layout${hero.note ? " hero-layout-with-note" : ""}">
        <figure class="media-card hero-block">
          <button
            class="media-button"
            type="button"
            ${heroStyle}
            data-gallery-item
            data-gallery-id="hero-image"
            data-type="${hero.type}"
            data-src="${hero.src}"
            data-caption="${escapeHtml(hero.caption || "")}"
          >
            <img class="media-element" src="${hero.src}" alt="${escapeHtml(hero.alt || "Imagen principal del proyecto")}" />
          </button>
        </figure>
        ${heroNote}
      </article>
    </section>
  `;
}

function getCarouselControlLabel(item, index) {
  const baseLabel = item.controlLabel || item.shortLabel || item.caption || item.title || `Lámina ${index + 1}`;

  return baseLabel
    .replace(/^Perspectiva exterior\s*/i, "P. ext. ")
    .replace(/^Vista general$/i, "Vista")
    .replace(/^Planta baja$/i, "P. baja")
    .replace(/^Planta alta$/i, "P. alta")
    .replace(/^Corte principal$/i, "Corte")
    .replace(/^Implantación$/i, "Impl.")
    .replace(/^Detalle\s*/i, "Det. ");
}

function renderCompactGallery(items) {
  const galleryItems = items?.length ? items : PORTFOLIO_CAROUSEL_MOCK;
  if (!galleryItems.length) {
    return "";
  }

  const cards = galleryItems.map((item, index) => renderMediaCard({
    ...item,
    lightboxId: `compact-${index}`,
    classes: `${item.classes || ""} compact-gallery-item`.trim()
  })).join("");

  return `
    <section class="board-section compact-gallery-section">
      <div class="board-section-head">
        <h2>Galeria del proyecto</h2>
      </div>
      <div
        class="compact-gallery-shell"
        data-carousel
        data-drag-factor="1"
      >
        <div class="compact-gallery-viewport" data-carousel-viewport tabindex="0" aria-label="Galeria horizontal de proyecto">
          <div class="compact-gallery-track" data-carousel-track>
            ${cards}
          </div>
        </div>
        <div class="compact-gallery-controls" data-carousel-controls>
          <button class="compact-gallery-control compact-gallery-arrow" type="button" data-carousel-prev aria-label="Anterior">&#9664;</button>
          <div class="compact-gallery-pagination" data-carousel-pagination role="tablist" aria-label="Navegacion circular de laminas"></div>
          <button class="compact-gallery-control compact-gallery-arrow" type="button" data-carousel-next aria-label="Siguiente">&#9654;</button>
        </div>
      </div>
    </section>
  `;
}

function getProjectTechnicalData(project) {
  if (project.technicalData?.length) {
    return project.technicalData;
  }

  return [
    { label: "Año", value: project.year },
    { label: "Tipo", value: project.type },
    { label: "Ubicación", value: project.location }
  ].filter((item) => item.value);
}

function renderNarrativeBlock(narrative) {
  if (!narrative) {
    return "";
  }

  const hasGrid = narrative.justification || narrative.idea;

  return `
    <section class="board-section board-narrative-section">
      <div class="board-narrative">
        ${narrative.definition ? `
          <div class="board-narrative-definition">
            <p>${escapeHtml(narrative.definition)}</p>
          </div>
        ` : ""}

        ${hasGrid ? `
          <div class="board-narrative-grid">
            ${narrative.justification ? `
              <article class="board-narrative-block">
                <h2>Justificación</h2>
                <p>${escapeHtml(narrative.justification)}</p>
              </article>
            ` : ""}

            ${narrative.idea ? `
              <article class="board-narrative-block">
                <h2>Idea generatriz</h2>
                <p>${escapeHtml(narrative.idea)}</p>
              </article>
            ` : ""}
          </div>
        ` : ""}
      </div>
    </section>
  `;
}

function renderProjectDetail(project) {
  const sections = (project.sections || []).map(renderSection).join("");
  const finalGallery = renderCompactGallery(project.finalGallery);
  const technicalData = getProjectTechnicalData(project)
    .map((item) => `
      <div class="board-meta-item">
        <span class="board-meta-label">${escapeHtml(item.label)}</span>
        <span class="board-meta-value">${escapeHtml(item.value)}</span>
      </div>
    `)
    .join("");

  return `
    <main class="presentation-board">
      <section class="board-intro">
        <div class="board-intro-copy">
          <h1 class="board-title">${escapeHtml(project.title)}</h1>
          <p class="board-summary">${escapeHtml(project.summary)}</p>
        </div>
        <div class="board-meta">
          ${technicalData}
        </div>
      </section>
      ${renderNarrativeBlock(project.narrative)}
      ${renderHero(project.hero)}
      ${sections}
      ${finalGallery}
    </main>
  `;
}

function setupLightbox() {
  const galleryButtons = Array.from(document.querySelectorAll("[data-gallery-item]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxStage = document.getElementById("lightbox-stage");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const prevButton = document.querySelector(".lightbox-prev");
  const nextButton = document.querySelector(".lightbox-next");
  const closeButtons = Array.from(document.querySelectorAll("[data-lightbox-close]"));

  if (!lightbox || galleryButtons.length === 0) {
    return;
  }

  const uniqueItems = [];
  const idToIndex = new Map();
  let fallbackIndex = 0;

  galleryButtons.forEach((button) => {
    const key = button.dataset.galleryId || `gallery-${fallbackIndex++}`;
    button.dataset.galleryResolvedId = key;
    if (!idToIndex.has(key)) {
      idToIndex.set(key, uniqueItems.length);
      uniqueItems.push(button);
    }
  });

  let currentIndex = 0;
  let zoomLevel = 1;
  let isPanning = false;
  let panPointerId = null;
  let panStartX = 0;
  let panStartY = 0;
  let panStartScrollLeft = 0;
  let panStartScrollTop = 0;

  function getActiveLightboxImage() {
    return lightboxStage.querySelector("img.lightbox-media");
  }

  function storeBaseImageSize(image) {
    if (!image) {
      return;
    }

    if (!image.dataset.baseWidth || !image.dataset.baseHeight) {
      const rect = image.getBoundingClientRect();
      image.dataset.baseWidth = String(rect.width);
      image.dataset.baseHeight = String(rect.height);
    }
  }

  function applyZoom() {
    const image = getActiveLightboxImage();
    if (!image) {
      lightboxStage.classList.remove("is-zoomable", "is-zoomed", "is-panning");
      return;
    }

    storeBaseImageSize(image);

    if (zoomLevel <= 1) {
      image.style.width = "";
      image.style.height = "";
      image.style.maxWidth = "";
      image.style.maxHeight = "";
      lightboxStage.scrollLeft = 0;
      lightboxStage.scrollTop = 0;
    } else {
      const baseWidth = Number.parseFloat(image.dataset.baseWidth || "0");
      const baseHeight = Number.parseFloat(image.dataset.baseHeight || "0");
      image.style.maxWidth = "none";
      image.style.maxHeight = "none";
      image.style.width = `${baseWidth * zoomLevel}px`;
      image.style.height = `${baseHeight * zoomLevel}px`;
    }

    lightboxStage.classList.add("is-zoomable");
    lightboxStage.classList.toggle("is-zoomed", zoomLevel > 1);
    lightboxStage.classList.toggle("is-panning", isPanning && zoomLevel > 1);
  }

  function resetZoom() {
    zoomLevel = 1;
    isPanning = false;
    panPointerId = null;
    applyZoom();
  }

  function setZoom(nextZoom) {
    const image = getActiveLightboxImage();
    if (!image) {
      return;
    }

    const previousZoom = zoomLevel;
    zoomLevel = Math.min(4, Math.max(1, nextZoom));
    applyZoom();

    if (previousZoom <= 1 && zoomLevel > 1) {
      requestAnimationFrame(() => {
        lightboxStage.scrollLeft = Math.max(0, (lightboxStage.scrollWidth - lightboxStage.clientWidth) / 2);
        lightboxStage.scrollTop = Math.max(0, (lightboxStage.scrollHeight - lightboxStage.clientHeight) / 2);
      });
    }
  }

  function buildLightboxContent(item) {
    const type = item.dataset.type;
    const src = item.dataset.src;

    lightboxStage.innerHTML = "";

    if (type === "pdf") {
      const frame = document.createElement("iframe");
      frame.className = "lightbox-media lightbox-pdf";
      frame.src = src;
      frame.title = item.dataset.caption || "Documento ampliado";
      lightboxStage.appendChild(frame);
      resetZoom();
      return;
    }

    const image = document.createElement("img");
    image.className = "lightbox-media";
    image.src = src;
    image.alt = item.dataset.caption || "Imagen ampliada";
    image.draggable = false;
    image.addEventListener("load", () => {
      image.dataset.baseWidth = "";
      image.dataset.baseHeight = "";
      applyZoom();
    }, { once: true });
    lightboxStage.appendChild(image);
    resetZoom();
  }

  function renderLightbox(index) {
    const item = uniqueItems[index];
    if (!item) {
      return;
    }
    currentIndex = index;
    buildLightboxContent(item);
    lightboxCaption.textContent = item.dataset.caption || "";
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  }

  function closeLightbox() {
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    lightboxStage.innerHTML = "";
    resetZoom();
  }

  function showRelative(step) {
    const nextIndex = (currentIndex + step + uniqueItems.length) % uniqueItems.length;
    renderLightbox(nextIndex);
  }

  galleryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const resolvedId = button.dataset.galleryResolvedId;
      openLightbox(idToIndex.get(resolvedId) || 0);
    });
  });

  if (prevButton) {
    prevButton.onclick = () => showRelative(-1);
  }

  if (nextButton) {
    nextButton.onclick = () => showRelative(1);
  }

  closeButtons.forEach((button) => {
    button.onclick = closeLightbox;
  });

  lightboxStage.addEventListener("wheel", (event) => {
    const image = getActiveLightboxImage();
    if (!image) {
      return;
    }

    event.preventDefault();
    const delta = event.deltaY < 0 ? 0.25 : -0.25;
    setZoom(zoomLevel + delta);
  }, { passive: false });

  lightboxStage.addEventListener("dblclick", () => {
    if (!getActiveLightboxImage()) {
      return;
    }
    setZoom(zoomLevel > 1 ? 1 : 2);
  });

  lightboxStage.addEventListener("pointerdown", (event) => {
    if (zoomLevel <= 1 || !getActiveLightboxImage()) {
      return;
    }

    isPanning = true;
    panPointerId = event.pointerId;
    panStartX = event.clientX;
    panStartY = event.clientY;
    panStartScrollLeft = lightboxStage.scrollLeft;
    panStartScrollTop = lightboxStage.scrollTop;
    lightboxStage.setPointerCapture(event.pointerId);
    applyZoom();
    event.preventDefault();
  });

  lightboxStage.addEventListener("pointermove", (event) => {
    if (!isPanning || event.pointerId !== panPointerId) {
      return;
    }

    lightboxStage.scrollLeft = panStartScrollLeft - (event.clientX - panStartX);
    lightboxStage.scrollTop = panStartScrollTop - (event.clientY - panStartY);
    applyZoom();
    event.preventDefault();
  });

  function stopPanning(event) {
    if (!isPanning || (event && event.pointerId !== panPointerId)) {
      return;
    }

    isPanning = false;
    if (event && lightboxStage.hasPointerCapture(event.pointerId)) {
      lightboxStage.releasePointerCapture(event.pointerId);
    }
    panPointerId = null;
    applyZoom();
  }

  lightboxStage.addEventListener("pointerup", stopPanning);
  lightboxStage.addEventListener("pointercancel", stopPanning);

  document.addEventListener("keydown", (event) => {
    if (lightbox.getAttribute("aria-hidden") === "true") {
      return;
    }
    if (event.key === "Escape") {
      closeLightbox();
    }
    if (event.key === "ArrowLeft") {
      showRelative(-1);
    }
    if (event.key === "ArrowRight") {
      showRelative(1);
    }
    if ((event.key === "+" || event.key === "=") && getActiveLightboxImage()) {
      event.preventDefault();
      setZoom(zoomLevel + 0.25);
    }
    if (event.key === "-" && getActiveLightboxImage()) {
      event.preventDefault();
      setZoom(zoomLevel - 0.25);
    }
    if (event.key === "0" && getActiveLightboxImage()) {
      event.preventDefault();
      resetZoom();
    }
  });
}

function setupInfiniteCarousels() {
  const carousels = Array.from(document.querySelectorAll("[data-carousel]"));

  carousels.forEach((carousel) => {
    const viewport = carousel.querySelector("[data-carousel-viewport]");
    const track = carousel.querySelector("[data-carousel-track]");
    const pagination = carousel.querySelector("[data-carousel-pagination]");

    if (!viewport || !track) {
      return;
    }

    const originalItems = Array.from(track.children);
    if (originalItems.length < 2) {
      return;
    }

    const dragFactor = Number.parseFloat(carousel.dataset.dragFactor || "1");
    const wheelFactor = 1.25;
    const dragSnapThreshold = 24;
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const originalMarkup = originalItems.map((item) => item.outerHTML);
    track.innerHTML = `${originalMarkup.join("")}${originalMarkup.join("")}${originalMarkup.join("")}`;

    const allItems = Array.from(track.children);
    const segmentLength = originalItems.length;
    const leadingItems = allItems.slice(0, segmentLength);
    const middleItems = allItems.slice(segmentLength, segmentLength * 2);
    const trailingItems = allItems.slice(segmentLength * 2);

    allItems.forEach((item, index) => {
      const nestedButton = item.querySelector("[data-gallery-item]");
      if (nestedButton) {
        nestedButton.dataset.clone = index < segmentLength || index >= segmentLength * 2 ? "true" : "false";
      }
    });

    let segmentWidth = 0;
    let isDragging = false;
    let dragMoved = false;
    let dragStartIndex = 0;
    let startX = 0;
    let startScrollLeft = 0;
    let lastDeltaX = 0;
    let minCenteredScrollLeft = 0;
    let maxCenteredScrollLeft = 0;

    function updateFullscreenButtonPosition(item) {
      const mediaButton = item?.querySelector(".media-button");
      const media = item?.querySelector(".media-element");
      const fullscreenButton = item?.querySelector(".media-fullscreen-button");

      if (!mediaButton || !fullscreenButton) {
        return;
      }

      if (!(media instanceof HTMLImageElement) || !media.naturalWidth || !media.naturalHeight) {
        fullscreenButton.style.top = "16px";
        fullscreenButton.style.right = "16px";
        return;
      }

      const containerWidth = mediaButton.clientWidth;
      const containerHeight = mediaButton.clientHeight;

      if (!containerWidth || !containerHeight) {
        return;
      }

      const scale = Math.min(
        containerWidth / media.naturalWidth,
        containerHeight / media.naturalHeight
      );
      const renderedWidth = media.naturalWidth * scale;
      const renderedHeight = media.naturalHeight * scale;
      const offsetX = (containerWidth - renderedWidth) / 2;
      const offsetY = (containerHeight - renderedHeight) / 2;
      const inset = Math.max(12, Math.min(22, containerWidth * 0.018));

      fullscreenButton.style.top = `${Math.max(12, offsetY + inset)}px`;
      fullscreenButton.style.right = `${Math.max(12, offsetX + inset)}px`;
    }

    function updateFullscreenButtons() {
      allItems.forEach((item) => {
        updateFullscreenButtonPosition(item);
      });
    }

    function getCenteredScrollLeft(item) {
      if (!item) {
        return viewport.scrollLeft;
      }
      const itemWidth = item.getBoundingClientRect().width;
      return item.offsetLeft - (viewport.clientWidth - itemWidth) / 2;
    }

    function getClosestMiddleIndex() {
      if (!middleItems.length) {
        return 0;
      }
      const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      middleItems.forEach((item, index) => {
        const itemCenter = item.offsetLeft + item.getBoundingClientRect().width / 2;
        const distance = Math.abs(itemCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    }

    function getClosestLogicalIndex() {
      if (!allItems.length) {
        return 0;
      }
      const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      allItems.forEach((item, index) => {
        const itemCenter = item.offsetLeft + item.getBoundingClientRect().width / 2;
        const distance = Math.abs(itemCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex % segmentLength;
    }

    function getClosestPhysicalIndex() {
      if (!allItems.length) {
        return 0;
      }

      const viewportCenter = viewport.scrollLeft + viewport.clientWidth / 2;
      let closestIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;

      allItems.forEach((item, index) => {
        const itemCenter = item.offsetLeft + item.getBoundingClientRect().width / 2;
        const distance = Math.abs(itemCenter - viewportCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      return closestIndex;
    }

    function measureSegment() {
      if (!middleItems.length || !trailingItems.length) {
        return;
      }
      segmentWidth = trailingItems[0].offsetLeft - middleItems[0].offsetLeft;
      minCenteredScrollLeft = getCenteredScrollLeft(middleItems[0]);
      maxCenteredScrollLeft = getCenteredScrollLeft(middleItems[middleItems.length - 1]);
      if (segmentWidth > 0 && viewport.scrollLeft === 0) {
        viewport.scrollLeft = minCenteredScrollLeft;
      }
    }

    function normalizeScrollPosition() {
      if (!segmentWidth) {
        return;
      }
      const leadingBoundary = minCenteredScrollLeft - segmentWidth / 2;
      const trailingBoundary = maxCenteredScrollLeft + segmentWidth / 2;

      if (viewport.scrollLeft < leadingBoundary) {
        viewport.scrollLeft += segmentWidth;
      } else if (viewport.scrollLeft > trailingBoundary) {
        viewport.scrollLeft -= segmentWidth;
      }
    }

    function snapToIndex(index) {
      const safeIndex = ((index % middleItems.length) + middleItems.length) % middleItems.length;
      let targetItem = middleItems[safeIndex];

      if (index < 0) {
        targetItem = leadingItems[safeIndex];
      } else if (index >= middleItems.length) {
        targetItem = trailingItems[safeIndex];
      }

      viewport.scrollLeft = getCenteredScrollLeft(targetItem);

      if (index < 0 || index >= middleItems.length) {
        requestAnimationFrame(() => {
          normalizeScrollPosition();
          updateControls();
        });
        return;
      }

      updateControls();
    }

    function snapToClosest() {
      snapToIndex(getClosestMiddleIndex());
    }

    function updateControls() {
      const activePhysicalIndex = getClosestPhysicalIndex();
      const activeIndex = getClosestLogicalIndex();
      const prevIndex = (activeIndex - 1 + segmentLength) % segmentLength;
      const nextIndex = (activeIndex + 1) % segmentLength;
      const prevPhysicalIndex = (activePhysicalIndex - 1 + allItems.length) % allItems.length;
      const nextPhysicalIndex = (activePhysicalIndex + 1) % allItems.length;

      carousel.dataset.activeIndex = String(activeIndex);

      allItems.forEach((item) => {
        item.classList.remove("is-active", "is-prev", "is-next");
      });

      allItems[activePhysicalIndex]?.classList.add("is-active");
      allItems[prevPhysicalIndex]?.classList.add("is-prev");
      allItems[nextPhysicalIndex]?.classList.add("is-next");

      if (pagination) {
        pagination.innerHTML = [
          { index: prevIndex, role: "prev", current: false },
          { index: activeIndex, role: "active", current: true },
          { index: nextIndex, role: "next", current: false }
        ].map(({ index, role, current }) => `
          <button
            class="compact-gallery-dot ${current ? "is-active" : ""}"
            type="button"
            data-carousel-jump="${index}"
            data-carousel-role="${role}"
            aria-label="Ir a ${escapeHtml(getCarouselControlLabel(originalItems[index], index))}"
            aria-selected="${current ? "true" : "false"}"
          >
            <span class="compact-gallery-dot-number">${index + 1}</span>
          </button>
        `).join("");
      }
    }

    function openActiveSlide() {
      const activeSlide = middleItems[getClosestMiddleIndex()];
      const activeButton = activeSlide?.querySelector("[data-gallery-item]");
      activeButton?.click();
    }

    function endDrag() {
      if (isDragging && dragMoved) {
        if (Math.abs(lastDeltaX) > dragSnapThreshold) {
          snapToIndex(dragStartIndex + (lastDeltaX < 0 ? 1 : -1));
        } else {
          snapToIndex(getClosestLogicalIndex());
        }
      }
      isDragging = false;
      dragMoved = false;
      lastDeltaX = 0;
      carousel.classList.remove("is-dragging");
      updateControls();
    }

    viewport.addEventListener("scroll", () => {
      normalizeScrollPosition();
      updateControls();
    }, { passive: true });

    window.addEventListener("resize", () => {
      segmentWidth = 0;
      measureSegment();
      normalizeScrollPosition();
      updateFullscreenButtons();
    });

    if (!isCoarsePointer) {
      viewport.addEventListener("pointerdown", (event) => {
        if (event.target.closest("[data-carousel-fullscreen]")) {
          return;
        }
        if (event.button !== 0) {
          return;
        }
        isDragging = true;
        dragMoved = false;
        dragStartIndex = getClosestLogicalIndex();
        startX = event.clientX;
        startScrollLeft = viewport.scrollLeft;
        carousel.classList.add("is-dragging");
        event.preventDefault();
        viewport.setPointerCapture(event.pointerId);
      });

      viewport.addEventListener("pointermove", (event) => {
        if (!isDragging) {
          return;
        }
        const deltaX = event.clientX - startX;
        lastDeltaX = deltaX;
        if (Math.abs(deltaX) > 6) {
          dragMoved = true;
        }
        event.preventDefault();
        viewport.scrollLeft = startScrollLeft - deltaX * dragFactor;
      });

      viewport.addEventListener("pointerup", endDrag);
      viewport.addEventListener("pointercancel", endDrag);
      viewport.addEventListener("pointerleave", endDrag);

      viewport.addEventListener("click", (event) => {
        if (event.target.closest("[data-carousel-fullscreen]")) {
          return;
        }
        if (!dragMoved) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
      }, true);

      viewport.addEventListener("wheel", (event) => {
        const horizontalIntent = Math.abs(event.deltaX) > 2 || event.shiftKey;
        if (!horizontalIntent) {
          return;
        }

        const delta = Math.abs(event.deltaX) > 2 ? event.deltaX : event.deltaY;
        if (!delta) {
          return;
        }
        event.preventDefault();
        viewport.scrollLeft += delta * wheelFactor;
      }, { passive: false });

      viewport.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          snapToIndex(getClosestMiddleIndex() - 1);
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          snapToIndex(getClosestMiddleIndex() + 1);
        }
        if (event.key === "Enter") {
          event.preventDefault();
          openActiveSlide();
        }
      });
    }

    carousel.addEventListener("click", (event) => {
      const prevControl = event.target.closest("[data-carousel-prev]");
      if (prevControl) {
        snapToIndex(Number.parseInt(carousel.dataset.activeIndex || "0", 10) - 1);
        return;
      }

      const nextControl = event.target.closest("[data-carousel-next]");
      if (nextControl) {
        snapToIndex(Number.parseInt(carousel.dataset.activeIndex || "0", 10) + 1);
        return;
      }

      const jumpControl = event.target.closest("[data-carousel-jump]");
      if (jumpControl) {
        const targetIndex = Number.parseInt(jumpControl.dataset.carouselJump || "0", 10);
        snapToIndex(targetIndex);
        return;
      }

      const fullscreenControl = event.target.closest("[data-carousel-fullscreen]");
      if (fullscreenControl) {
        event.preventDefault();
        event.stopPropagation();
        const slide = fullscreenControl.closest(".compact-gallery-item");
        const slideButton = slide?.querySelector("[data-gallery-item]");
        slideButton?.click();
      }
    });

    requestAnimationFrame(() => {
      measureSegment();
      updateFullscreenButtons();
      snapToClosest();
      updateControls();
    });

    allItems.forEach((item) => {
      const media = item.querySelector(".media-element");
      if (media instanceof HTMLImageElement) {
        if (media.complete) {
          updateFullscreenButtonPosition(item);
        } else {
          media.addEventListener("load", () => updateFullscreenButtonPosition(item), { once: true });
        }
      }
    });
  });
}

function setupEditorialSequences() {
  const sequences = Array.from(document.querySelectorAll("[data-editorial-sequence]"));

  sequences.forEach((sequence) => {
    const slides = Array.from(sequence.querySelectorAll("[data-editorial-slide]"));
    const current = sequence.querySelector("[data-editorial-current]");

    if (slides.length < 2) {
      return;
    }

    let activeIndex = 0;

    function render() {
      slides.forEach((slide, index) => {
        const isActive = index === activeIndex;
        slide.classList.toggle("is-active", isActive);
        slide.setAttribute("aria-hidden", isActive ? "false" : "true");
      });

      if (current) {
        current.textContent = String(activeIndex + 1);
      }
    }

    function step(offset) {
      activeIndex = (activeIndex + offset + slides.length) % slides.length;
      render();
    }

    sequence.addEventListener("click", (event) => {
      const prev = event.target.closest("[data-editorial-prev]");
      if (prev) {
        step(-1);
        return;
      }

      const next = event.target.closest("[data-editorial-next]");
      if (next) {
        step(1);
      }
    });

    sequence.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    });

    render();
  });
}

function renderError(target) {
  if (!target) {
    return;
  }

  target.innerHTML = `
    <section class="page-heading">
      <p class="eyebrow">Error</p>
      <h1>No se pudieron cargar los datos del portafolio.</h1>
      <p>Abrí el proyecto con un servidor local para que el archivo JSON pueda leerse correctamente.</p>
    </section>
  `;
}

async function init() {
  const page = document.body.dataset.page;
  let data;

  try {
    data = await loadProjectsData();
  } catch (error) {
    renderError(
      document.getElementById("home-projects")?.parentElement ||
      document.getElementById("projects-list")?.parentElement ||
      document.getElementById("project-detail-root")
    );
    return;
  }

  const projects = data.projects || [];
  const visibleProjects = projects.filter(isProjectVisible);
  const accessibleProjects = visibleProjects.filter(isProjectAccessible);

  if (page === "home") {
    const container = document.getElementById("home-projects");
    if (container) {
      container.innerHTML = visibleProjects.slice(0, 3).map(renderPreviewCard).join("");
    }
    return;
  }

  if (page === "projects") {
    const container = document.getElementById("projects-list");
    if (container) {
      container.innerHTML = visibleProjects.map(renderProjectCard).join("");
    }
    return;
  }

  if (page === "project-detail") {
    const container = document.getElementById("project-detail-root");
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    const project = accessibleProjects.find((item) => item.slug === slug) || accessibleProjects[0];

    if (!container || !project) {
      renderError(container);
      return;
    }

    if (slug !== project.slug) {
      const nextUrl = `./project.html?slug=${encodeURIComponent(project.slug)}`;
      window.history.replaceState({}, "", nextUrl);
    }

    document.title = `${project.title} | Cristhian Benitez`;
    container.outerHTML = renderProjectDetail(project);
    setupEditorialSequences();
    setupInfiniteCarousels();
    setupLightbox();
  }
}

init();

