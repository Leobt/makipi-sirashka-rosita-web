const WHATSAPP_NUMBER = "593999999999";

const SERVICES_INFO = {
  bordados: {
    category: "Línea de bordados · Para la warmi kayambi",
    title: "Bordados y Camisas",
    description:
      "Armado de camisas para la warmi kayambi con detalles personalizados (encajes, cristales, bordados y más), bordado personalizado a mano con colores que expresen tu personalidad y centros para todas las edades.",
    time: "Aproximadamente 4 semanas bajo pedido (50% de anticipo para agendar)."
  },
  wallkas: {
    category: "Línea de joyería · Para la warmi kayambi",
    title: "Wallkas",
    description:
      "Diseño personalizado de wallkas elaboradas a mano con materiales de calidad. También ofrecemos rediseño para darles una segunda oportunidad.",
    time: "Aproximadamente 3 días bajo pedido (50% de anticipo para agendar)."
  },
  aretes: {
    category: "Línea de joyería · Para la warmi kayambi",
    title: "Aretes",
    description:
      "Diseño personalizado de aretes elaborados a mano con materiales de calidad, inspirados en la cultura Kayambi.",
    time: "Aproximadamente 3 días bajo pedido (50% de anticipo para agendar)."
  },
  pulseras: {
    category: "Línea de joyería · Para la warmi kayambi",
    title: "Manillas y Collares",
    description:
      "Diseño personalizado de manillas y collares elaborados a mano con materiales de calidad. ¿Tienes una wallka, manilla o collar al que quieras darle una segunda oportunidad? Te ayudamos a rediseñarlo.",
    time: "Aproximadamente 3 días bajo pedido (50% de anticipo para agendar)."
  }
};

function initApp() {
  document.documentElement.classList.add("js-ready");

  const directWa = document.getElementById("whatsappDirectLink");
  if (directWa) {
    directWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
      "Hola Makipi Sirashka Rosita, me gustaría consultar información sobre sus bordados y joyería."
    )}`;
  }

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

  const progressBar = document.getElementById("scrollProgress");
  const updateProgress = () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    if (progressBar) progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  updateProgress();

  document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));

  const filterBar = document.querySelector(".filter-bar");
  const cards = Array.from(document.querySelectorAll(".service-card"));
  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      const filter = btn.dataset.filter;
      filterBar.querySelectorAll(".filter-btn").forEach((b) => b.classList.toggle("active", b === btn));
      cards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.style.display = match ? "" : "none";
      });
    });
  }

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
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  };

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".open-modal-btn");
    if (!btn) return;
    const card = btn.closest(".service-card");
    const info = SERVICES_INFO[card?.dataset.serviceId];
    if (!info || !modal) return;

    if (modalCategory) modalCategory.textContent = info.category;
    if (modalTitle) modalTitle.textContent = info.title;
    if (modalDescription) modalDescription.textContent = info.description;
    if (modalTime) modalTime.textContent = info.time;
    if (modalWa) {
      modalWa.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        `Hola Makipi Sirashka Rosita, quisiera consultar información sobre ${info.title}.`
      )}`;
    }

    modal.hidden = false;
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  });

  closeBtn?.addEventListener("click", closeModal);
  backdrop?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) closeModal();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}