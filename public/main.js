// Año dinámico en el footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

// Ocultar placeholder cuando exista la imagen real
document.querySelectorAll(".media-slot img").forEach((img) => {
  if (img.complete && img.naturalWidth > 0) {
    const placeholder = img.nextElementSibling;
    if (placeholder) placeholder.style.display = "none";
  }
});

// Efecto de sombra en la barra superior al hacer scroll
const header = document.querySelector(".site-header");
const onScroll = () => {
  if (!header) return;
  header.classList.toggle("scrolled", window.scrollY > 20);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Scroll Reveal suave y escalonado
const targets = document.querySelectorAll(
  ".hero-grid > div, .section-head, .card, .about-grid > div, .mv-box > div, .gallery-track .media-slot, .contact-box > *"
);

targets.forEach((el) => el.classList.add("reveal"));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

targets.forEach((el) => observer.observe(el));

// Pequeño desfase escalonado dentro de grillas
document
  .querySelectorAll(".cards-grid .card, .gallery-grid .media-slot")
  .forEach((el, index) => {
    el.style.transitionDelay = `${index * 80}ms`;
  });

  // Copiar correo en contacto
document.querySelectorAll(".btn-copy").forEach((btn) => {
  btn.addEventListener("click", async () => {
    const text = btn.getAttribute("data-copy");
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      const prev = btn.textContent;
      btn.textContent = "Copiado";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    } catch {
      btn.textContent = "Manual";
    }
  });
});

// Menú hamburguesa en móvil
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.getElementById("main-nav");

if (navToggle && mainNav) {
  const closeMenu = () => {
    navToggle.classList.remove("is-open");
    mainNav.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Abrir menú");
  };

  navToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

// Lightbox para ver las fotos completas al hacer clic
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxClose = document.querySelector(".lightbox-close");

if (lightbox && lightboxImg && lightboxClose) {
  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  };

  document.querySelectorAll(".media-slot img").forEach((img) => {
    img.addEventListener("click", () => {
      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}

// Carrusel de galería (flechas izquierda/derecha)
const galleryTrack = document.getElementById("gallery-track");
const prevBtn = document.querySelector(".carousel-btn--prev");
const nextBtn = document.querySelector(".carousel-btn--next");

if (galleryTrack && prevBtn && nextBtn) {
  const getScrollStep = () => {
    const firstCard = galleryTrack.querySelector(".media-slot");
    const gap = parseFloat(getComputedStyle(galleryTrack).gap) || 22;
    return firstCard ? firstCard.getBoundingClientRect().width + gap : 340;
  };

  const updateButtons = () => {
    const maxScroll = galleryTrack.scrollWidth - galleryTrack.clientWidth - 2;
    prevBtn.disabled = galleryTrack.scrollLeft <= 2;
    nextBtn.disabled = galleryTrack.scrollLeft >= maxScroll;
  };

  prevBtn.addEventListener("click", () => {
    galleryTrack.scrollBy({ left: -getScrollStep(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    galleryTrack.scrollBy({ left: getScrollStep(), behavior: "smooth" });
  });

  galleryTrack.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons, { passive: true });
  updateButtons();
}