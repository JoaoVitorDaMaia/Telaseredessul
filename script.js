/**
 * TELAS E REDES SUL — script.js
 * Funcionalidades: Hero Slider, Menu, Scroll Reveal,
 * Contadores, Testimonials, Galeria/Lightbox, Formulário
 */

"use strict";

/* =====================================================
   1. HERO SLIDER
   ===================================================== */
(function heroSlider() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".hero__dots .dot");
  let current = 0;
  let autoTimer = null;
  const INTERVAL = 4000;

  function goTo(index) {
    slides[current].classList.remove("slide--active");
    dots[current].classList.remove("dot--active");
    current = (index + slides.length) % slides.length;
    slides[current].classList.add("slide--active");
    dots[current].classList.add("dot--active");
  }

  function next() {
    goTo(current + 1);
  }

  function startAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, INTERVAL);
  }

  // Dot click
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goTo(i);
      startAuto(); // reinicia timer
    });
  });

  // Touch swipe no hero
  const hero = document.querySelector(".hero");
  let touchStartX = 0;

  hero.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );

  hero.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) {
        dx < 0 ? goTo(current + 1) : goTo(current - 1);
        startAuto();
      }
    },
    { passive: true },
  );

  // Pausa quando a página não está visível
  document.addEventListener("visibilitychange", () => {
    document.hidden ? clearInterval(autoTimer) : startAuto();
  });

  startAuto();
})();

/* =====================================================
   2. HEADER — scroll + hamburger
   ===================================================== */
(function header() {
  const headerEl = document.getElementById("header");
  const hamburger = document.getElementById("hamburger");
  const nav = document.getElementById("nav");

  // Scroll: adiciona classe .scrolled
  let lastY = 0;
  window.addEventListener(
    "scroll",
    () => {
      const y = window.scrollY;
      headerEl.classList.toggle("scrolled", y > 40);
      lastY = y;
    },
    { passive: true },
  );

  // Hambúrguer
  hamburger.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
  });

  // Fechar ao clicar em link
  nav.querySelectorAll(".nav__link, .nav__cta").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  // Fechar ao clicar fora
  document.addEventListener("click", (e) => {
    if (nav.classList.contains("open") && !headerEl.contains(e.target)) {
      nav.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  });
})();

/* =====================================================
   3. SCROLL REVEAL (Intersection Observer)
   ===================================================== */
(function scrollReveal() {
  const revealEls = document.querySelectorAll(".reveal");
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealEls.forEach((el) => observer.observe(el));
})();

/* =====================================================
   4. CONTADORES ANIMADOS
   ===================================================== */
(function counters() {
  const counters = document.querySelectorAll("[data-count]");
  if (!counters.length) return;

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1800;
    const start = performance.now();

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const val = Math.round(easeOutQuart(progress) * target);
      el.textContent = val.toLocaleString("pt-BR");
      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((el) => obs.observe(el));
})();

/* =====================================================
   5. TESTIMONIALS SLIDER
   ===================================================== */
(function testimonials() {
  const cards = document.querySelectorAll(".testimonial-card");
  const dotsWrap = document.getElementById("testimonialDots");
  const btnPrev = document.getElementById("testimonialPrev");
  const btnNext = document.getElementById("testimonialNext");
  if (!cards.length) return;

  let current = 0;
  let autoTimer = null;

  // Criar dots
  cards.forEach((_, i) => {
    const d = document.createElement("button");
    d.className = "dot" + (i === 0 ? " dot--active" : "");
    d.setAttribute("aria-label", `Depoimento ${i + 1}`);
    d.addEventListener("click", () => {
      goTo(i);
      resetAuto();
    });
    dotsWrap.appendChild(d);
  });

  const dotBtns = dotsWrap.querySelectorAll(".dot");

  function goTo(index) {
    cards[current].classList.remove("active");
    dotBtns[current].classList.remove("dot--active");
    current = (index + cards.length) % cards.length;
    cards[current].classList.add("active");
    dotBtns[current].classList.add("dot--active");
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    autoTimer = setInterval(next, 5000);
  }

  // Inicializa
  cards[0].classList.add("active");

  btnPrev.addEventListener("click", () => {
    prev();
    resetAuto();
  });
  btnNext.addEventListener("click", () => {
    next();
    resetAuto();
  });

  // Swipe
  const slider = document.querySelector(".testimonials-slider");
  let startX = 0;
  slider.addEventListener(
    "touchstart",
    (e) => {
      startX = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  slider.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 40) {
        dx < 0 ? next() : prev();
        resetAuto();
      }
    },
    { passive: true },
  );

  resetAuto();
})();

/* =====================================================
   6. GALERIA — FILTROS + LIGHTBOX
   ===================================================== */
(function gallery() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const closeBtn = document.getElementById("lightboxClose");
  const prevBtn = document.getElementById("lightboxPrev");
  const nextBtn = document.getElementById("lightboxNext");

  if (!lightbox) return;

  let activeItems = [...galleryItems]; // itens visíveis
  let currentIdx = 0;

  // ---- Filtros ----
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
      btn.classList.add("filter-btn--active");

      const filter = btn.dataset.filter;
      activeItems = [];

      galleryItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.style.display = match ? "" : "none";
        if (match) activeItems.push(item);
      });
    });
  });

  // ---- Lightbox ----
  function openLightbox(index) {
    currentIdx = index;
    const img = activeItems[currentIdx].querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("active");
    document.body.style.overflow = "";
  }

  function showPrev() {
    currentIdx = (currentIdx - 1 + activeItems.length) % activeItems.length;
    const img = activeItems[currentIdx].querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }

  function showNext() {
    currentIdx = (currentIdx + 1) % activeItems.length;
    const img = activeItems[currentIdx].querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
  }

  galleryItems.forEach((item, i) => {
    item.addEventListener("click", () => {
      // Calcula índice dentro dos itens visíveis
      const idx = activeItems.indexOf(item);
      if (idx !== -1) openLightbox(idx);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", showPrev);
  nextBtn.addEventListener("click", showNext);

  // Fechar ao clicar no backdrop
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  // Teclado
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("active")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });

  // Swipe no lightbox
  let lbTouchStart = 0;
  lightbox.addEventListener(
    "touchstart",
    (e) => {
      lbTouchStart = e.changedTouches[0].clientX;
    },
    { passive: true },
  );
  lightbox.addEventListener(
    "touchend",
    (e) => {
      const dx = e.changedTouches[0].clientX - lbTouchStart;
      if (Math.abs(dx) > 40) dx < 0 ? showNext() : showPrev();
    },
    { passive: true },
  );
})();

/* =====================================================
   7. FORMULÁRIO DE CONTATO → WhatsApp
   ===================================================== */
(function contactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  // Máscara de telefone
  const telInput = document.getElementById("telefone");
  if (telInput) {
    telInput.addEventListener("input", function () {
      let val = this.value.replace(/\D/g, "").substring(0, 11);
      if (val.length > 10) {
        val = val.replace(/^(\d{2})(\d{5})(\d{4})$/, "($1) $2-$3");
      } else if (val.length > 6) {
        val = val.replace(/^(\d{2})(\d{4})(\d*)$/, "($1) $2-$3");
      } else if (val.length > 2) {
        val = val.replace(/^(\d{2})(\d*)$/, "($1) $2");
      }
      this.value = val;
    });
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const telefone = document.getElementById("telefone").value.trim();
    const servico = document.getElementById("servico").value;
    const mensagem = document.getElementById("mensagem").value.trim();

    if (!nome || !telefone) {
      showToast("Por favor, preencha nome e telefone.", "error");
      return;
    }

    // Monta a mensagem para o WhatsApp
    let msg = `Olá! Vim pelo site e gostaria de um orçamento.%0A%0A`;
    msg += `*Nome:* ${encodeURIComponent(nome)}%0A`;
    msg += `*Telefone:* ${encodeURIComponent(telefone)}%0A`;
    if (servico) msg += `*Serviço:* ${encodeURIComponent(servico)}%0A`;
    if (mensagem) msg += `*Mensagem:* ${encodeURIComponent(mensagem)}`;

    const whatsappURL = `https://wa.me/5548984924606?text=${msg}`;
    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    form.reset();
    showToast("Redirecionando para o WhatsApp...", "success");
  });
})();

/* =====================================================
   8. TOAST NOTIFICATION
   ===================================================== */
function showToast(message, type = "success") {
  // Remove toast existente
  const old = document.querySelector(".toast");
  if (old) old.remove();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "alert");
  toast.setAttribute("aria-live", "polite");

  const color = type === "success" ? "#25d366" : "#ef4444";
  toast.style.cssText = `
    position: fixed;
    bottom: 80px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #111827;
    color: #fff;
    border-left: 4px solid ${color};
    padding: .875rem 1.5rem;
    border-radius: 12px;
    font-size: .9rem;
    font-weight: 600;
    font-family: 'Inter', sans-serif;
    box-shadow: 0 10px 40px rgba(0,0,0,.3);
    z-index: 9999;
    opacity: 0;
    transition: all .3s cubic-bezier(.4,0,.2,1);
    white-space: nowrap;
    max-width: 90vw;
  `;
  toast.textContent = message;
  document.body.appendChild(toast);

  // Animate in
  requestAnimationFrame(() => {
    toast.style.opacity = "1";
    toast.style.transform = "translateX(-50%) translateY(0)";
  });

  // Remove após 3.5s
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

/* =====================================================
   9. SMOOTH SCROLL para âncoras
   ===================================================== */
(function smoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href === "#") return;

      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();

      const headerHeight = document.getElementById("header").offsetHeight;
      const top =
        target.getBoundingClientRect().top + window.scrollY - headerHeight - 12;

      window.scrollTo({ top, behavior: "smooth" });
    });
  });
})();

/* =====================================================
   10. ACTIVE NAV HIGHLIGHT (scroll spy)
   ===================================================== */
(function scrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav__link");

  if (!sections.length || !navLinks.length) return;

  const headerH = 80;

  window.addEventListener(
    "scroll",
    () => {
      let currentSection = "";

      sections.forEach((section) => {
        const top = section.offsetTop - headerH - 40;
        if (window.scrollY >= top) {
          currentSection = section.id;
        }
      });

      navLinks.forEach((link) => {
        link.style.color = "";
        link.style.background = "";
        if (link.getAttribute("href") === `#${currentSection}`) {
          link.style.color = "var(--blue)";
          link.style.background = "var(--blue-light)";
        }
      });
    },
    { passive: true },
  );
})();

/* =====================================================
   11. LAZY LOADING nativo fallback (para navegadores antigos)
   ===================================================== */
(function lazyLoad() {
  if ("loading" in HTMLImageElement.prototype) return; // nativo

  const images = document.querySelectorAll('img[loading="lazy"]');
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute("data-src");
          }
          obs.unobserve(img);
        }
      });
    },
    { rootMargin: "200px" },
  );

  images.forEach((img) => obs.observe(img));
})();

/* =====================================================
   12. PERFORMANCE — preload hero image on first slide
   ===================================================== */
(function preloadHero() {
  const firstBg = document.querySelector(".slide--active .slide__bg");
  if (!firstBg) return;

  const bg = window.getComputedStyle(firstBg).backgroundImage;
  const match = bg.match(/url\(["']?(.+?)["']?\)/);
  if (!match) return;

  const link = document.createElement("link");
  link.rel = "preload";
  link.as = "image";
  link.href = match[1];
  document.head.appendChild(link);
})();
