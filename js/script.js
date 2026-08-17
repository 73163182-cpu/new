/* =========================================================
   DISEÑOS EFRAIN — script.js
   JavaScript vanilla. Sin dependencias externas.
   ========================================================= */

const WHATSAPP_NUMBER = "51998831965";
const WHATSAPP_DEFAULT_MESSAGE = "Hola, quisiera más información sobre Diseños Efrain.";

/**
 * Construye una URL de wa.me con un mensaje codificado.
 * @param {string} message
 * @returns {string}
 */
function buildWhatsAppLink(message) {
  const text = encodeURIComponent(message || WHATSAPP_DEFAULT_MESSAGE);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

/**
 * Recorre todos los elementos con [data-whatsapp] y les asigna el href
 * correspondiente. Si el elemento trae [data-wa-message], ese texto se
 * usa como mensaje contextual (ej. "Hola, quisiera información sobre
 * la tela [PRODUCTO].").
 */
function wireUpWhatsAppButtons() {
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    const customMessage = el.getAttribute("data-wa-message");
    const href = buildWhatsAppLink(customMessage);
    if (el.tagName === "A") {
      el.setAttribute("href", href);
      el.setAttribute("target", "_blank");
      el.setAttribute("rel", "noopener noreferrer");
    }
  });
}

/* ---------------------------------------------------------
   2) HEADER: sombra al hacer scroll + menú móvil
   --------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const mobileNav = document.querySelector(".mobile-nav");

  if (header) {
    const onScroll = () => {
      header.style.boxShadow = window.scrollY > 8 ? "0 8px 24px rgba(0,0,0,.28)" : "none";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const isOpen = mobileNav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileNav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }
}

/* ---------------------------------------------------------
   3) FILTROS de categoría (productos.html y galeria.html)
   Funciona con cualquier grupo de botones [data-filter] que
   controle tarjetas con [data-category].
   --------------------------------------------------------- */
function initFilters() {
  const filterGroups = document.querySelectorAll("[data-filter-group]");

  filterGroups.forEach((group) => {
    const targetSelector = group.getAttribute("data-filter-group");
    const items = document.querySelectorAll(targetSelector);
    const buttons = group.querySelectorAll(".filter-btn");

    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const value = btn.getAttribute("data-filter");

        items.forEach((item) => {
          const category = item.getAttribute("data-category");
          const show = value === "all" || category === value;
          item.style.display = show ? "" : "none";
        });
      });
    });
  });
}

/* ---------------------------------------------------------
   4) LIGHTBOX de galería
   --------------------------------------------------------- */
function initLightbox() {
  const items = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.querySelector(".lightbox");
  if (!items.length || !lightbox) return;

  const swatch = lightbox.querySelector(".swatch");
  const caption = lightbox.querySelector(".lightbox-caption");
  const closeBtn = lightbox.querySelector(".lightbox-close");
  const prevBtn = lightbox.querySelector(".lightbox-prev");
  const nextBtn = lightbox.querySelector(".lightbox-next");

  let currentIndex = 0;

  function openAt(index) {
    currentIndex = (index + items.length) % items.length;
    const item = items[currentIndex];
    caption.textContent = item.getAttribute("data-caption") || "";
    lightbox.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function close() {
    lightbox.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  items.forEach((item, index) => {
    item.addEventListener("click", () => openAt(index));
  });

  closeBtn?.addEventListener("click", close);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) close();
  });
  prevBtn?.addEventListener("click", () => openAt(currentIndex - 1));
  nextBtn?.addEventListener("click", () => openAt(currentIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("is-open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") openAt(currentIndex - 1);
    if (e.key === "ArrowRight") openAt(currentIndex + 1);
  });
}

/* ---------------------------------------------------------
   5) Animación sutil al hacer scroll (fade-in)
   --------------------------------------------------------- */
function initReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window) || !targets.length) {
    targets.forEach((t) => t.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );
  targets.forEach((t) => observer.observe(t));
}

/* ---------------------------------------------------------
   6) Año dinámico en el footer
   --------------------------------------------------------- */
function initYear() {
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------------------------------------------------------
   Inicialización
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  wireUpWhatsAppButtons();
  initHeader();
  initFilters();
  initLightbox();
  initReveal();
  initYear();
});
