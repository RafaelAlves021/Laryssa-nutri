(() => {
  const panel = document.querySelector("#service-panel");
  if (!panel) return;
  const buttons = [...document.querySelectorAll("[data-service]")];
  const title = panel.querySelector("h3");
  const description = panel.querySelector("p");
  const list = panel.querySelector("ul");
  const [details, contact] = panel.querySelectorAll("a");
  buttons.forEach((button) =>
    button.addEventListener("click", () => {
      buttons.forEach((option) =>
        option.setAttribute("aria-pressed", String(option === button)),
      );
      const key = button.dataset.service;
      const service = window.SITE.servicos[key];
      title.textContent = service.nome;
      description.textContent = service.descricao;
      list.replaceChildren(
        ...service.beneficios.map((benefit) => {
          const item = document.createElement("li");
          item.textContent = benefit;
          return item;
        }),
      );
      const icon = document.createElement("i");
      icon.dataset.lucide = service.icone;
      panel.firstElementChild.replaceWith(icon);
      details.href = service.url;
      contact.dataset.whatsapp = key;
      window.updateWhatsApp(panel);
      window.refreshIcons();
      panel.classList.remove("panel-enter");
      requestAnimationFrame(() => panel.classList.add("panel-enter"));
    }),
  );
})();
