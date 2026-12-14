const tabs = document.querySelectorAll(".segment");
const screens = document.querySelectorAll(".screen");

function showScreen(number) {
  screens.forEach((screen) => screen.classList.toggle("active", screen.id === `screen-${number}`));
  tabs.forEach((tab) => {
    const selected = tab.dataset.screen === String(number);
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-pressed", String(selected));
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
}

tabs.forEach((tab) => tab.addEventListener("click", () => showScreen(tab.dataset.screen)));

document.getElementById("buy-fast").addEventListener("click", () => {
  document.getElementById("fast-message").textContent = "¡Compra registrada! Tu pedido está listo para seguimiento (simulación).";
});

document.getElementById("compare-button").addEventListener("click", () => {
  const count = document.querySelectorAll(".compare-check input:checked").length;
  document.getElementById("compare-message").textContent = count > 1
    ? "Comparación lista: revisa precio, calificación y opiniones."
    : "Selecciona al menos dos productos para compararlos.";
});

document.getElementById("buy-tech").addEventListener("click", () => {
  document.getElementById("tech-message").textContent = "Producto agregado a tu compra (simulación).";
});

document.querySelectorAll(".bottom-link").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    document.querySelectorAll(".bottom-link").forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});