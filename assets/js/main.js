(() => {
  const config = window.SITE;
  const header = document.querySelector(".site-header");
  const nav = document.querySelector("#site-nav");
  const toggle = document.querySelector(".menu-toggle");
  const reading = document.querySelector(".reading");
  const query = (selector) => document.querySelector(selector);
  const all = (selector) => [...document.querySelectorAll(selector)];

  window.refreshIcons = () =>
    window.lucide?.createIcons({ attrs: { "aria-hidden": "true" } });
  window.refreshIcons();
  document.documentElement.classList.add("js");

  function setConfig(selector, handler) {
    all(selector).forEach(handler);
  }

  setConfig("[data-config]", (node) => {
    node.textContent = config[node.dataset.config];
  });
  setConfig("[data-brand-name]", (node) => {
    node.textContent = config.nome.toLocaleLowerCase("pt-BR") + ".";
  });
  setConfig("[data-link]", (node) => {
    node.href = config[node.dataset.link];
  });
  setConfig("[data-rating]", (node) => {
    node.textContent = config.avaliacoes.nota;
  });
  setConfig("[data-review-count]", (node) => {
    node.textContent = config.avaliacoes.total;
  });
  setConfig("[data-review-link]", (node) => {
    node.href = config.avaliacoes.link;
  });
  setConfig("[data-year]", (node) => {
    node.textContent = new Date().getFullYear();
  });
  setConfig("[data-ebook-title]", (node) => {
    node.textContent = config.ebook.titulo;
  });
  setConfig("[data-ebook-shop]", (node) => {
    if (config.ebook.compra) {
      node.href = config.ebook.compra;
      node.hidden = false;
    }
  });
  setConfig("[data-crn]", (node) => {
    if (config.crn) {
      node.textContent = config.crn;
      node.hidden = false;
    }
  });
  setConfig("[data-section-option]", (node) => {
    const section = node.dataset.sectionOption;
    if (config.secoes[section] !== false) return;
    if (section === "planner") {
      node.hidden = true;
      query("#familia .section-head h2").textContent =
        "Organize a alimentação da sua família.";
    } else if (section === "depoimentos") {
      node.querySelector(".carousel").hidden = true;
      query("#depoimentos .section-head h2").textContent =
        "Avaliações no Google";
    } else {
      node.closest("section").hidden = true;
    }
  });

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("open", open);
  }

  toggle.addEventListener("click", () =>
    setMenu(toggle.getAttribute("aria-expanded") !== "true"),
  );
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      const destination = event.target.closest("a").getAttribute("href");
      if (nav.classList.contains("open") && destination.startsWith("#")) {
        const section = document.getElementById(destination.slice(1));
        if (section) {
          section.setAttribute("tabindex", "-1");
          section.focus({ preventScroll: true });
        }
      }
      setMenu(false);
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("pointerdown", (event) => {
    if (!header.contains(event.target) && nav.classList.contains("open"))
      setMenu(false);
  });
  matchMedia("(max-width: 69rem)").addEventListener("change", () =>
    setMenu(false),
  );

  const anchors = all("#site-nav a")
    .map((link) => {
      const href = link.getAttribute("href");
      return {
        link,
        section: href.startsWith("#")
          ? document.getElementById(href.slice(1))
          : null,
      };
    })
    .filter(({ section }) => section)
    .sort((a, b) =>
      a.section.compareDocumentPosition(b.section) &
      Node.DOCUMENT_POSITION_FOLLOWING
        ? -1
        : 1,
    );

  function updateScroll() {
    const height = document.documentElement.scrollHeight - innerHeight;
    const y = scrollY;
    reading.style.transform =
      "scaleX(" + Math.max(0, Math.min(1, height > 0 ? y / height : 0)) + ")";
    header.classList.toggle("scrolled", y > 14);
    const active =
      anchors
        .filter(
          ({ section }) =>
            section.getBoundingClientRect().top <= header.offsetHeight + 70,
        )
        .at(-1) || anchors[0];
    anchors.forEach(({ link }) => {
      if (link === active?.link) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  let scrollFrame;
  function requestScrollUpdate() {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = null;
      updateScroll();
    });
  }
  addEventListener("scroll", requestScrollUpdate, { passive: true });
  addEventListener("resize", requestScrollUpdate);
  updateScroll();

  const mapLink = query("[data-maps-link]");
  if (mapLink)
    mapLink.href =
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(config.mapsQuery);
  query("[data-load-map]")?.addEventListener("click", () => {
    const frame = document.createElement("iframe");
    frame.title = "Mapa do endereço informado na Barra da Tijuca";
    frame.src =
      "https://maps.google.com/maps?q=" +
      encodeURIComponent(config.mapsQuery) +
      "&output=embed";
    frame.referrerPolicy = "no-referrer-when-downgrade";
    query("[data-map]").replaceChildren(frame);
    frame.focus();
  });

  all("[data-dialog]").forEach((link) =>
    link.addEventListener("click", (event) => {
      const dialog = document.getElementById(link.dataset.dialog);
      if (!dialog?.showModal) return;
      event.preventDefault();
      dialog.showModal();
    }),
  );

  all(".carousel").forEach((carousel) => {
    const slides = [...carousel.querySelectorAll("[data-slide]")];
    let current = 0;
    function show(step) {
      slides[current].hidden = true;
      current = (current + step + slides.length) % slides.length;
      slides[current].hidden = false;
      slides[current].classList.add("panel-enter");
      carousel.querySelector("[data-slide-count]").textContent =
        current + 1 + " / " + slides.length;
    }
    carousel
      .querySelector("[data-slide-prev]")
      .addEventListener("click", () => show(-1));
    carousel
      .querySelector("[data-slide-next]")
      .addEventListener("click", () => show(1));
    carousel.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        show(event.key === "ArrowLeft" ? -1 : 1);
      }
    });
  });
})();
