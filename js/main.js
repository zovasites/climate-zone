/* ==========================================================================
   Climate Zone — Shared Interactive Logic
   Handles: Header scroll state, Mobile navigation, Scroll reveal,
            Service filtering (What We Do), FAQ accordion, Booking Modal
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* 1. Sticky Header Scroll State */
  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* 2. Mobile Navigation Toggle */
  const menuToggle = document.querySelector("[data-menu-toggle]");
  if (header && menuToggle) {
    menuToggle.addEventListener("click", () => {
      const open = header.classList.toggle("menu-open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });

    header.querySelectorAll(".nav-links a").forEach((link) => {
      link.addEventListener("click", () => {
        header.classList.remove("menu-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* 3. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* 4. Filter Pills (What We Do Page) */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const filterItems = document.querySelectorAll("[data-category]");
  if (filterButtons.length && filterItems.length) {
    const applyFilter = (target) => {
      filterButtons.forEach((btn) => {
        const isActive = btn.dataset.filter === target;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });
      filterItems.forEach((card) => {
        const cats = (card.dataset.category || "").split(" ");
        const show = target === "all" || cats.includes(target);
        card.classList.toggle("hidden-item", !show);
      });
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
    });
  }

  /* 5. FAQ Accordion */
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const panel = item.querySelector(".faq-panel");
      const isOpen = item.classList.contains("open");

      document.querySelectorAll(".faq-item.open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".faq-trigger").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-panel").style.maxHeight = null;
        }
      });

      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
      panel.style.maxHeight = !isOpen ? `${panel.scrollHeight}px` : null;
    });
  });

  /* 6. Dynamic Service Options per Appliance */
  const SERVICES_BY_APPLIANCE = {
    "Air Conditioner (AC)": [
      "Refurbished Sales",
      "Sell Used Product (Any Condition)",
      "Complaint Service",
      "Changing Failure Parts",
      "Full Service (Deep Clean)",
      "Jet Pump Service",
      "General Service"
    ],
    "Washing Machine": [
      "Refurbished Sales",
      "Sell Used Product (Any Condition)",
      "Complaint Service",
      "Changing Failure Parts",
      "Full Service (Deep Clean)",
      "General Service"
    ],
    "Refrigerator (Fridge)": [
      "Refurbished Sales",
      "Sell Used Product (Any Condition)",
      "Complaint Service",
      "Changing Failure Parts",
      "Full Service (Deep Clean)",
      "General Service"
    ],
    "LED / Smart TV": [
      "Refurbished Sales",
      "Sell Used Product (Any Condition)",
      "Complaint Service",
      "Changing Failure Parts",
      "Service"
    ],
    "RO Water Purifier": [
      "Refurbished Sales",
      "Sell Used Product (Any Condition)",
      "Complaint Service",
      "Changing Failure Parts",
      "Service"
    ]
  };

  const mapServiceValue = (value, options) => {
    if (!value) return options[0];
    if (options.includes(value)) return value;
    const lower = value.toLowerCase();
    if (lower.includes("sell") || lower.includes("used") || lower.includes("buy")) return options.find((o) => o.toLowerCase().includes("sell used")) || options[0];
    if (lower.includes("complaint")) return options.find((o) => o.toLowerCase().includes("complaint")) || options[0];
    if (lower.includes("part") || lower.includes("failure")) return options.find((o) => o.toLowerCase().includes("failure parts")) || options[0];
    if (lower.includes("refurbished")) return options.find((o) => o.toLowerCase().includes("refurbished")) || options[0];
    if (lower.includes("jet") && options.includes("Jet Pump Service")) return "Jet Pump Service";
    if (lower.includes("general") && options.includes("General Service")) return "General Service";
    if (lower.includes("full") && options.includes("Full Service (Deep Clean)")) return "Full Service (Deep Clean)";
    return options.find((o) => o !== "Refurbished Sales") || options[0];
  };

  const syncServiceOptions = (appEl, svcEl, preferred) => {
    if (!appEl || !svcEl) return;
    const opts = SERVICES_BY_APPLIANCE[appEl.value] || ["Refurbished Sales", "Service"];
    const targetValue = mapServiceValue(preferred ?? svcEl.value, opts);
    svcEl.innerHTML = "";
    opts.forEach((label) => {
      const opt = document.createElement("option");
      opt.value = label;
      opt.textContent = label;
      svcEl.appendChild(opt);
    });
    svcEl.value = targetValue;
  };

  /* Booking & Inquiry Modal */
  const modal = document.getElementById("inquiryModal");
  const form = document.getElementById("inquiryForm");
  const successBox = document.getElementById("inquirySuccess");
  const applianceSelect = document.getElementById("inquiryAppliance");
  const serviceSelect = document.getElementById("inquiryType");
  const summaryText = document.getElementById("inquirySummaryText");

  if (applianceSelect && serviceSelect) {
    syncServiceOptions(applianceSelect, serviceSelect);
    applianceSelect.addEventListener("change", () => syncServiceOptions(applianceSelect, serviceSelect));
  }

  const openModal = (appliance, serviceType) => {
    if (!modal) return;
    if (applianceSelect && appliance) applianceSelect.value = appliance;
    if (applianceSelect && serviceSelect) {
      syncServiceOptions(applianceSelect, serviceSelect, serviceType);
    }
    if (form) form.style.display = "grid";
    if (successBox) successBox.classList.remove("visible");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const firstInput = modal.querySelector("input[name='name']");
    if (firstInput) setTimeout(() => firstInput.focus(), 180);
  };

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-inquiry]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.dataset.appliance || "", btn.dataset.service || "");
    });
  });

  document.querySelectorAll("[data-close-inquiry]").forEach((btn) => {
    btn.addEventListener("click", closeModal);
  });

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
    });
  }

  const WHATSAPP_NUMBER = "919597227429";

  const sendToWhatsApp = (text) => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = form.elements.name.value.trim();
      const phone = form.elements.phone.value.trim();
      const appliance = applianceSelect ? applianceSelect.value : "Appliance";
      const type = serviceSelect ? serviceSelect.value : "Service";
      const notes = form.elements.notes ? form.elements.notes.value.trim() : "";
      const msg = [
        "Hello Climate Zone,",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Appliance: ${appliance}`,
        `Need: ${type}`,
        notes ? `Details: ${notes}` : ""
      ].filter(Boolean).join("\n");
      sendToWhatsApp(msg);
      if (summaryText) {
        summaryText.textContent = `Thank you, ${name}. WhatsApp is opening with your ${type.toLowerCase()} enquiry for ${appliance}. You can also call us directly at 63806 39029.`;
      }
      form.style.display = "none";
      if (successBox) successBox.classList.add("visible");
      form.reset();
      syncServiceOptions(applianceSelect, serviceSelect);
    });
  }

  /* 6b. Contact Page WhatsApp Form */
  const contactForm = document.getElementById("contactWhatsAppForm");
  const cAppliance = document.getElementById("cAppliance");
  const cNeed = document.getElementById("cNeed");
  if (cAppliance && cNeed) {
    syncServiceOptions(cAppliance, cNeed);
    cAppliance.addEventListener("change", () => syncServiceOptions(cAppliance, cNeed));
  }
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = contactForm.elements.name.value.trim();
      const phone = contactForm.elements.phone.value.trim();
      const appliance = contactForm.elements.appliance.value;
      const need = contactForm.elements.need.value;
      const message = contactForm.elements.message.value.trim();
      const text = [
        "Hello Climate Zone,",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Product: ${appliance}`,
        `Need: ${need}`,
        message ? `Details: ${message}` : ""
      ].filter(Boolean).join("\n");
      sendToWhatsApp(text);
    });
  }

  /* 7. Scroll-Spy Active Nav Highlighting (Single-Page Scroll) */
  const spySections = document.querySelectorAll("main > section[id]");
  const spyLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  if (spySections.length && spyLinks.length) {
    const updateActiveNav = () => {
      const scrollPos = window.scrollY + (header ? header.offsetHeight : 82) + 80;
      let currentId = spySections[0].id;
      spySections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) currentId = sec.id;
      });
      spyLinks.forEach((link) => {
        const match = link.getAttribute("href") === `#${currentId}`;
        link.classList.toggle("active", match);
      });
    };
    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
  }

  /* 8. Product Gallery Lightbox */
  const lightboxTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  if (lightboxTriggers.length) {
    let currentIndex = 0;
    const backdrop = document.createElement("div");
    backdrop.className = "lightbox-backdrop";
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-hidden", "true");
    backdrop.innerHTML = `
      <button type="button" class="lightbox-close" data-lb-close aria-label="Close image preview">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
      ${lightboxTriggers.length > 1 ? `
        <button type="button" class="lightbox-nav lightbox-prev" data-lb-prev aria-label="Previous image">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>
        </button>
        <button type="button" class="lightbox-nav lightbox-next" data-lb-next aria-label="Next image">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>
        </button>
      ` : ""}
      <div class="lightbox-content">
        <img src="" alt="" data-lb-img />
        <p class="lightbox-caption" data-lb-caption></p>
      </div>
    `;
    document.body.appendChild(backdrop);

    const lbImg = backdrop.querySelector("[data-lb-img]");
    const lbCaption = backdrop.querySelector("[data-lb-caption]");

    const showIndex = (idx) => {
      currentIndex = (idx + lightboxTriggers.length) % lightboxTriggers.length;
      const el = lightboxTriggers[currentIndex];
      lbImg.src = el.dataset.lightboxSrc;
      lbImg.alt = el.dataset.lightboxCaption || "";
      lbCaption.textContent = el.dataset.lightboxCaption || "";
    };

    const openLightbox = (idx) => {
      showIndex(idx);
      backdrop.classList.add("open");
      backdrop.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };

    const closeLightbox = () => {
      backdrop.classList.remove("open");
      backdrop.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    };

    lightboxTriggers.forEach((trigger, idx) => {
      trigger.addEventListener("click", () => openLightbox(idx));
    });

    backdrop.querySelector("[data-lb-close]").addEventListener("click", closeLightbox);
    const prevBtn = backdrop.querySelector("[data-lb-prev]");
    const nextBtn = backdrop.querySelector("[data-lb-next]");
    if (prevBtn) prevBtn.addEventListener("click", () => showIndex(currentIndex - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showIndex(currentIndex + 1));

    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeLightbox();
    });

    document.addEventListener("keydown", (e) => {
      if (!backdrop.classList.contains("open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && prevBtn) showIndex(currentIndex - 1);
      if (e.key === "ArrowRight" && nextBtn) showIndex(currentIndex + 1);
    });
  }

  /* 9. Dynamic Footer Year */
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
});
