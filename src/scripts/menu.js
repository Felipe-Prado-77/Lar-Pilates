const menu = document.querySelector("#menu");
const abertura = document.querySelector("#abertura") || document.querySelector(".hero-video");
const toggle = document.querySelector("#menu-toggle");
const links = document.querySelectorAll("#menu-nav a");

function atualizarMenu() {
  if (!menu || !abertura) return;

  const fimDoVideo = abertura.offsetHeight - 80;

  if (window.scrollY >= fimDoVideo) {
    menu.classList.add("ativo");
  } else {
    menu.classList.remove("ativo", "aberto");
    toggle?.setAttribute("aria-expanded", "false");
  }
}

toggle?.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  toggle.setAttribute("aria-expanded", String(aberto));
});

links.forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("aberto");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("scroll", atualizarMenu, { passive: true });
window.addEventListener("resize", atualizarMenu);
atualizarMenu();