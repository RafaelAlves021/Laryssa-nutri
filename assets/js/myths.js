(() => {
  const myths = document.querySelector("[data-myths]");
  if (myths) {
    const cards = [...myths.querySelectorAll("details")];
    cards.forEach((card) =>
      card.addEventListener("toggle", () => {
        if (card.open)
          cards
            .filter((other) => other !== card)
            .forEach((other) => {
              other.open = false;
            });
      }),
    );
  }
  const orbit = document.querySelector("[data-orbit]");
  if (!orbit) return;
  const options = [...orbit.querySelectorAll("button")];
  const output = orbit.querySelector("#orbit-output");
  options.forEach((option) =>
    option.addEventListener("click", () => {
      options.forEach((button) =>
        button.setAttribute("aria-pressed", String(button === option)),
      );
      output.textContent = option.dataset.tip;
      output.classList.remove("panel-enter");
      requestAnimationFrame(() => output.classList.add("panel-enter"));
    }),
  );
})();
