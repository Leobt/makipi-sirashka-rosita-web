// Configura aquí el número real de WhatsApp (formato internacional sin + ni espacios, ej. 593987654321)
const WHATSAPP_NUMBER = "593999999999";

const SERVICES_INFO = {
  bordados: {
    category: "Línea de bordados · Warmi Kayambi",
    title: "Bordados y Camisas",
    description:
      "Armado y bordado personalizado a mano para camisas tradicionales Kayambi con encajes, cristales, colores propios y centros para todas las edades.",
    time: "Aproximadamente 4 semanas bajo pedido."
  },
  wallkas: {
    category: "Línea de joyería artesanal",
    title: "Wallkas",
    description:
      "Diseño personalizado de wallkas hechas a mano con materiales de calidad. Incluye opción de rediseño para dar una segunda oportunidad a piezas existentes.",
    time: "Aproximadamente 3 días bajo pedido."
  },
  aretes: {
    category: "Línea de joyería artesanal",
    title: "Aretes",
    description:
      "Aretes artesanales inspirados en la identidad Kayambi, elaborados a mano para acompañar ocasiones culturales o de uso diario.",
    time: "Aproximadamente 3 días bajo pedido."
  },
  pulseras: {
    category: "Línea de joyería artesanal",
    title: "Manillas y Collares",
    description:
      "Manillas y collares elaborados a mano con posibilidad de personalización o rediseño artesanal según tu preferencia.",
    time: "Aproximadamente 3 días bajo pedido."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  // Enlace directo de WhatsApp
  const directWa = document.getElementById("whatsappDirectLink");
  if (directWa) {
    directWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hola Makipi Sirashka Rosita, me gustaría consultar información sobre sus bordados y joyería."
    )}`;
  }

  // Menú móvil
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("is-open");
    });
    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Barra de progreso de lectura
  const progressBar = document.getElementById("scrollProgress");
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  }, { passive: true });

  // Resaltado de enlace activo según sección visible
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".main-nav .nav-link");
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${id}`));
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((sec) => sectionObserver.observe(sec));

  // Animación de aparición (reveal)
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach((el) => revealObserver.observe(el));

  // Filtro de servicios
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".service-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // Modal informativo de servicio
  const modal = document.getElementById("serviceModal");
  const backdrop = document.getElementById("modalBackdrop");
  const closeBtn = document.getElementById("modalClose");
  const modalCategory = document.getElementById("modalCategory");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalTime = document.getElementById("modalTime");
  const modalWa = document.getElementById("modalWhatsappBtn");

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = "";
  };

  document.querySelectorAll(".service-card .open-modal-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".service-card");
      const info = SERVICES_INFO[card?.dataset.serviceId];
      if (!info || !modal) return;

      modalCategory.textContent = info.category;
      modalTitle.textContent = info.title;
      modalDescription.textContent = info.description;
      modalTime.textContent = info.time;
      modalWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hola Makipi Sirashka Rosita, quisiera consultar información sobre ${info.title}.`
      )}`;

      modal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
});