(() => {
  const panel = document.querySelector("#planner-panel");
  if (!panel) return;
  const days = [...document.querySelectorAll("[data-day]")];
  days.forEach((button) =>
    button.addEventListener("click", () => {
      days.forEach((day) =>
        day.setAttribute("aria-pressed", String(day === button)),
      );
      panel.querySelector("h3").textContent = button.dataset.title;
      panel.querySelector("p").textContent = button.dataset.copy;
      const icon = document.createElement("i");
      icon.dataset.lucide = button.dataset.icon;
      panel.firstElementChild.replaceWith(icon);
      window.refreshIcons();
      panel.classList.remove("panel-enter");
      requestAnimationFrame(() => panel.classList.add("panel-enter"));
    }),
  );
})();
