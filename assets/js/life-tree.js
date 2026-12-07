(() => {
  const board = document.querySelector(".tree-board");
  const panel = document.querySelector("#tree-panel");
  if (!board || !panel) return;
  const buttons = [...board.querySelectorAll("[data-phase]")];
  const entries = {
    infantil: {
      titulo: "Cuidando hoje dos hábitos que acompanharão o amanhã.",
      descricao:
        "Um acompanhamento que considera as necessidades da criança, sua rotina e a participação da família na construção de hábitos alimentares.",
    },
    emagrecimento: {
      titulo: "Cuidar de você faz parte da rotina.",
      descricao:
        "Conheça o acompanhamento nutricional que considera suas necessidades, objetivos e possibilidades no cotidiano.",
    },
    familia: {
      titulo: "Cuidado que encontra lugar à mesa.",
      descricao:
        "Organize a alimentação da família com atenção aos hábitos, ao tempo disponível e às preferências de quem compartilha as refeições.",
    },
  };
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      buttons.forEach((option) =>
        option.setAttribute("aria-pressed", String(option === button)),
      );
      const key = button.dataset.phase;
      const entry = { ...window.SITE.servicos[key], ...entries[key] };
      const photo = panel.querySelector("img");
      photo.src = "assets/images/" + entry.imagem;
      photo.srcset = entry.imagemMenor
        ? "assets/images/" + entry.imagemMenor + " 400w, " + photo.src + " 800w"
        : "";
      panel.querySelector(".eyebrow").textContent = entry.nome;
      panel.querySelector("h3").textContent = entry.titulo;
      panel.querySelector("p").textContent = entry.descricao;
      const link = panel.querySelector("a");
      link.textContent = entry.cta;
      link.href = entry.url;
      const copy = panel.querySelector("div");
      copy.classList.remove("panel-enter");
      requestAnimationFrame(() => copy.classList.add("panel-enter"));
    }),
  );

  const drawing = board.querySelector(".tree-svg");
  if (location.protocol === "file:") return;
  fetch("assets/images/arvore-da-vida.svg")
    .then((response) => {
      if (!response.ok) throw new Error("Ilustração indisponível");
      return response.text();
    })
    .then((source) => {
      const svg = new DOMParser().parseFromString(
        source,
        "image/svg+xml",
      ).documentElement;
      if (svg.localName !== "svg") return;
      drawing.replaceChildren(svg);
      if (!("IntersectionObserver" in window)) return;
      const observer = new IntersectionObserver(
        async ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          if (!(await window.loadSiteMotion?.())) return;
          window.gsap
            .matchMedia()
            .add("(prefers-reduced-motion: no-preference)", () => {
              svg
                .querySelectorAll('g[stroke="#789383"] path')
                .forEach((path) => {
                  const length = path.getTotalLength();
                  window.gsap.fromTo(
                    path,
                    { strokeDasharray: length, strokeDashoffset: length },
                    {
                      strokeDashoffset: 0,
                      duration: 1.15,
                      ease: "power2.out",
                      onComplete: () => {
                        path.style.removeProperty("stroke-dashoffset");
                        path.style.removeProperty("stroke-dasharray");
                      },
                    },
                  );
                });
            });
        },
        { threshold: 0.16 },
      );
      observer.observe(board);
    })
    .catch(() => {
      /* A imagem de fundo continua disponível. */
    });
})();
