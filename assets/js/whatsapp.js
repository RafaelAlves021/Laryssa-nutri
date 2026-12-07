(() => {
  const config = window.SITE;
  function url(message) {
    return (
      "https://wa.me/" +
      config.whatsapp +
      "?text=" +
      encodeURIComponent(message)
    );
  }

  window.updateWhatsApp = (root = document) =>
    root.querySelectorAll("[data-whatsapp]").forEach((link) => {
      const message =
        config.mensagens[link.dataset.whatsapp] || config.mensagens.geral;
      if (config.whatsappAtivo) {
        link.href = url(message);
      } else {
        link.href = config.telefoneLink;
        if (link.textContent.trim() === "WhatsApp") link.textContent = "Ligar";
        if (link.classList.contains("floating"))
          link.setAttribute("aria-label", "Ligar para a Laryssa");
      }
    });
  window.updateWhatsApp();

  const form = document.querySelector("[data-interest]");
  if (!form) return;
  const mode = form.querySelector("[data-mode-field]");
  const status = form.querySelector("[data-form-status]");
  const appliesToMode = [
    "",
    "agendar",
    "materno",
    "infantil",
    "emagrecimento",
    "online",
  ];
  const service = form.elements.servico;
  form.querySelectorAll("option[value]").forEach((option) => {
    const configured = config.servicos[option.value];
    if (configured) option.textContent = configured.nome;
  });
  const submit = form.querySelector("button[type='submit']");
  submit.disabled = false;
  if (!config.whatsappAtivo) submit.textContent = "Ligar para a Laryssa";
  function updateMode() {
    mode.hidden = !appliesToMode.includes(service.value);
    form.elements.modalidade.disabled = mode.hidden;
    if (service.value === "online") form.elements.modalidade.value = "Online";
  }
  service.addEventListener("change", updateMode);
  const requested = new URLSearchParams(location.search).get("servico");
  if (requested && config.servicos[requested]) {
    service.value = requested;
    updateMode();
  }
  document
    .querySelectorAll("a[href='#formulario'][data-interest-service]")
    .forEach((link) => {
      link.addEventListener("click", () => {
        service.value = link.dataset.interestService;
        service.dispatchEvent(new Event("change"));
      });
    });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const name = values.get("nome").trim();
    if (!name) {
      status.textContent = "Preencha seu nome para continuar.";
      form.elements.nome.focus();
      return;
    }
    if (!config.whatsappAtivo) {
      status.textContent =
        "Use também o Instagram para conversar com a Laryssa.";
      location.href = config.telefoneLink;
      return;
    }
    const key = values.get("servico");
    const message = [
      config.mensagens[key] || config.mensagens.agendar,
      "Meu nome é " + name + ".",
      "Serviço: " +
        (config.servicos[key]?.nome || "Consulta nutricional") +
        ".",
      values.get("modalidade")
        ? "Modalidade: " + values.get("modalidade") + "."
        : "",
      values.get("periodo")
        ? "Preferência de horário para contato: " + values.get("periodo") + "."
        : "",
    ]
      .filter(Boolean)
      .join("\n");
    status.textContent =
      "Abrindo o WhatsApp para você revisar e enviar a mensagem.";
    location.href = url(message);
  });
})();
