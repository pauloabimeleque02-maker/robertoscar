import {
  SERVICOS_AUTOMOTIVOS,
  DIFERENCIAIS,
  GALERIA
} from "./config.js";

import {
  getWhatsAppLink,
  renderHeader,
  renderProdutos,
  renderGaleria,
  renderDiferenciais,
  renderContato,
  renderFooter
} from "../components/components.js";

function init() {
  const headerEl = document.getElementById("app-header");
  const produtosEl = document.getElementById("produtos-grid");
  const galeriaEl = document.getElementById("galeria-grid");
  const diferenciaisEl = document.getElementById("diferenciais-grid");
  const contatoEl = document.getElementById("contato-container");
  const footerEl = document.getElementById("app-footer");

  if (headerEl) headerEl.innerHTML = renderHeader();
  if (produtosEl) produtosEl.innerHTML = renderProdutos(SERVICOS_AUTOMOTIVOS);
  if (galeriaEl) galeriaEl.innerHTML = renderGaleria(GALERIA);
  if (diferenciaisEl) diferenciaisEl.innerHTML = renderDiferenciais(DIFERENCIAIS);
  if (contatoEl) contatoEl.innerHTML = renderContato();
  if (footerEl) footerEl.innerHTML = renderFooter();

  document.querySelectorAll(".js-whatsapp-link").forEach((link) => {
    link.setAttribute("href", getWhatsAppLink());
  });

  // Menu mobile
  const toggleBtn = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Animação leve ao rolar mantendo visibilidade garantida
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible", "reveal-animate");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.addEventListener("DOMContentLoaded", init);