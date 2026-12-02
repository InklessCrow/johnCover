const rectangle = document.querySelector(".rectangle");
const toggle = document.querySelector(".rectangle-toggle");

toggle.addEventListener("click", () => {
  const isRevealed = rectangle.classList.toggle("is-revealed");
  toggle.setAttribute("aria-pressed", String(isRevealed));
  toggle.setAttribute(
    "aria-label",
    isRevealed ? "Blur cover text" : "Reveal cover text"
  );
});
