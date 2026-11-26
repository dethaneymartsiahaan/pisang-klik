/**
 * PISANG KLIK — ANIMATIONS.JS v3.1 (Ultra-Smooth Scroll Edition)
 * Lenis Smooth Scroll + GSAP ScrollTrigger + Optimized Compositor
 */

// ——— 1. Lenis Smooth Scroll (Optimized 60/120fps) ———
let lenis;

function initLenis() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion) return;

  if (typeof Lenis !== "undefined") {
    // Single Lenis instance with standard butter-smooth physics
    lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.6,
      infinite: false,
    });

    window.lenis = lenis;

    // Connect Lenis to GSAP ScrollTrigger ticker ONLY.
    // NOTE: DO NOT use a separate requestAnimationFrame loop!
    // Running both causes dual raf calls with different timestamps per frame,
    // which was the root cause of the stuttering ("patah-patah").
    if (typeof ScrollTrigger !== "undefined") {
      lenis.on("scroll", ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      // Fallback if GSAP is not loaded
      function fallbackRaf(time) {
        lenis.raf(time);
        requestAnimationFrame(fallbackRaf);
      }
      requestAnimationFrame(fallbackRaf);
    }

    // Unified smooth scrolling for all anchor links on the page
    initAnchorScrolling();
  }
}

// Smooth scroll handler for anchor links
function initAnchorScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId && targetId !== "#" && targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          if (lenis) {
            lenis.scrollTo(targetEl, { offset: -68, duration: 1.1 });
          } else {
            targetEl.scrollIntoView({ behavior: "smooth" });
          }
        }
      }
    });
  });
}

// Global scroll-to helper for buttons
window.scrollToSection = function (targetSelector, offset = -68) {
  if (lenis) {
    lenis.scrollTo(targetSelector, { offset, duration: 1.1 });
  } else {
    const el = document.querySelector(targetSelector);
    el?.scrollIntoView({ behavior: "smooth" });
  }
};

// ——— 2. Word-by-word Title Animation ———
function animateTitles() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const selectors = [
    ".section-title",
    ".hero__title",
    ".about__title",
  ];

  selectors.forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => {
      if (!el.querySelector(".word-wrap")) {
        const text = el.innerText.trim();
        const words = text.split(/\s+/);
        el.innerHTML = words
          .map((w) => `<span class="word-wrap"><span class="word-inner">${w}</span></span>`)
          .join(" ");

        gsap.from(el.querySelectorAll(".word-inner"), {
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          y: "110%",
          opacity: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: "power3.out",
        });
      }
    });
  });
}

// ——— 3. Motion-Style Entrance & Hover on Cards ———
function animateCards() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  // Product cards entrance
  const productCards = gsap.utils.toArray(".product-card");
  if (productCards.length) {
    gsap.from(productCards, {
      scrollTrigger: {
        trigger: "#menu",
        start: "top 80%",
        once: true,
      },
      y: 40,
      opacity: 0,
      scale: 0.95,
      duration: 0.55,
      stagger: 0.1,
      ease: "power3.out",
    });

    // Smooth hover motion (GPU accelerated)
    productCards.forEach((card) => {
      card.addEventListener("mouseenter", () => {
        gsap.to(card, {
          y: -6,
          duration: 0.25,
          ease: "power2.out",
          boxShadow: "0 18px 40px rgba(45, 24, 16, 0.14)",
        });
      });
      card.addEventListener("mouseleave", () => {
        gsap.to(card, {
          y: 0,
          duration: 0.25,
          ease: "power2.out",
          boxShadow: "0 2px 8px rgba(45, 24, 16, 0.06)",
        });
      });
    });
  }

  // About cards entrance
  const aboutCards = gsap.utils.toArray(".about__card");
  if (aboutCards.length) {
    gsap.from(aboutCards, {
      scrollTrigger: {
        trigger: ".about__cards",
        start: "top 84%",
        once: true,
      },
      y: 30,
      opacity: 0,
      scale: 0.94,
      duration: 0.45,
      stagger: 0.08,
      ease: "back.out(1.3)",
    });
  }
}

// ——— 4. Lightweight Parallax (Optimized to prevent paint repaints) ———
function initParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const kliko = document.querySelector(".hero__kliko");
  if (kliko) {
    gsap.to(kliko, {
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      y: -35,
      ease: "none",
    });
  }

  // Lightweight translation only (no rotation on large radial gradients)
  const bgBlob = document.querySelector(".hero__bg-blob");
  if (bgBlob) {
    gsap.to(bgBlob, {
      scrollTrigger: {
        trigger: ".hero",
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
      y: 60,
      ease: "none",
    });
  }
}

// ——— 5. Section Scroll Reveals ———
function initReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  gsap.utils.toArray(".reveal").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      y: 30,
      opacity: 0,
      duration: 0.55,
      ease: "power3.out",
    });
  });

  gsap.utils.toArray(".reveal-left").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      x: -35,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  gsap.utils.toArray(".reveal-right").forEach((el) => {
    gsap.from(el, {
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      x: 35,
      opacity: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  });
}

// ——— 6. Navbar Scroll & Active Link Spy ———
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar__nav a, .navbar__mobile a");

  if (typeof ScrollTrigger !== "undefined") {
    ScrollTrigger.create({
      start: "top -60",
      onUpdate: (self) => {
        navbar?.classList.toggle("scrolled", self.progress > 0);
      },
    });

    sections.forEach((sec) => {
      ScrollTrigger.create({
        trigger: sec,
        start: "top 45%",
        end: "bottom 45%",
        onEnter: () => setActive(sec.id),
        onEnterBack: () => setActive(sec.id),
      });
    });
  }

  function setActive(id) {
    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      link.classList.toggle("active", href === "#" + id);
    });
  }
}

// ——— 7. FAQ Accordion ———
function initFaq() {
  document.querySelectorAll(".faq-item").forEach((item) => {
    const btn = item.querySelector(".faq-btn");
    const body = item.querySelector(".faq-body");
    const icon = item.querySelector(".faq-icon i");

    if (!btn || !body) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      // Close all other items
      document.querySelectorAll(".faq-item.open").forEach((other) => {
        if (other !== item) {
          const ob = other.querySelector(".faq-body");
          const oi = other.querySelector(".faq-icon i");
          const obtn = other.querySelector(".faq-btn");
          other.classList.remove("open");
          obtn?.setAttribute("aria-expanded", "false");
          if (oi) oi.className = "bi bi-plus-lg";
          gsap.to(ob, { height: 0, opacity: 0, duration: 0.28, ease: "power2.inOut" });
        }
      });

      // Toggle current item
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
        if (icon) icon.className = "bi bi-dash-lg";
        gsap.set(body, { height: "auto" });
        const h = body.offsetHeight;
        gsap.fromTo(
          body,
          { height: 0, opacity: 0 },
          { height: h, opacity: 1, duration: 0.32, ease: "power2.out", onComplete: () => {
            if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
          }}
        );
      } else {
        item.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        if (icon) icon.className = "bi bi-plus-lg";
        gsap.to(body, { height: 0, opacity: 0, duration: 0.28, ease: "power2.inOut", onComplete: () => {
          if (typeof ScrollTrigger !== "undefined") ScrollTrigger.refresh();
        }});
      }
    });

    // Initial state: collapsed
    gsap.set(body, { height: 0, opacity: 0 });
  });
}

// ——— 8. Interactive 3D Product Viewer Controls ———
function init3DViewer() {
  const viewer = document.getElementById("model3d");
  const fallback = document.getElementById("viewer-fallback");
  const checkBtn = document.getElementById("btn-check-glb");

  function checkGLBAvailability() {
    fetch("assets/pisang-klik.glb", { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          if (viewer) viewer.style.display = "block";
          if (fallback) fallback.style.display = "none";
        } else {
          if (viewer) viewer.style.display = "none";
          if (fallback) fallback.style.display = "flex";
        }
      })
      .catch(() => {
        if (viewer) viewer.style.display = "none";
        if (fallback) fallback.style.display = "flex";
      });
  }

  checkGLBAvailability();

  if (checkBtn) {
    checkBtn.addEventListener("click", () => {
      checkBtn.innerHTML = `<i class="bi bi-arrow-repeat spin"></i> Memeriksa...`;
      setTimeout(() => {
        checkGLBAvailability();
        checkBtn.innerHTML = `<i class="bi bi-arrow-clockwise"></i> Cek Ulang Ketersediaan File`;
      }, 500);
    });
  }

  // 3D Toolbar Controls
  const resetBtn = document.getElementById("btn-3d-reset");
  const rotateBtn = document.getElementById("btn-3d-rotate");
  const zoomInBtn = document.getElementById("btn-3d-zoomin");
  const zoomOutBtn = document.getElementById("btn-3d-zoomout");
  const fsBtn = document.getElementById("btn-3d-fullscreen");

  if (viewer) {
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        viewer.cameraOrbit = "0deg 75deg 105%";
        viewer.fieldOfView = "auto";
        viewer.jumpCameraToGoal();
        showToast("Sudut pandang 3D direset!");
      });
    }

    if (rotateBtn) {
      let isRotating = true;
      rotateBtn.addEventListener("click", () => {
        isRotating = !isRotating;
        viewer.autoRotate = isRotating;
        rotateBtn.classList.toggle("active", isRotating);
        showToast(isRotating ? "Putar otomatis aktif" : "Putar otomatis dijeda");
      });
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener("click", () => { viewer.zoom(1); });
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener("click", () => { viewer.zoom(-1); });
    }

    if (fsBtn) {
      fsBtn.addEventListener("click", () => {
        const container = document.querySelector(".experience__viewer-box");
        if (!document.fullscreenElement) {
          container?.requestFullscreen().catch(() => {});
        } else {
          document.exitFullscreen().catch(() => {});
        }
      });
    }
  }
}

// ——— 9. Hero Image Carousel ———
function initHeroCarousel() {
  const heroImg = document.getElementById("hero-product-img");
  if (!heroImg) return;

  const images = [
    "assets/produk-cokelat.jpg",
    "assets/produk-stroberi.jpg",
    "assets/produk-matcha.jpg",
  ];
  let idx = 0;

  setInterval(() => {
    idx = (idx + 1) % images.length;
    gsap.to(heroImg, {
      opacity: 0,
      scale: 0.97,
      duration: 0.25,
      ease: "power2.in",
      onComplete: () => {
        heroImg.src = images[idx];
        gsap.to(heroImg, {
          opacity: 1,
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
        });
      },
    });
  }, 4200);
}

// ——— 10. Mobile Hamburger Menu ———
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const menu = document.getElementById("mobile-menu");
  if (!btn || !menu) return;

  btn.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("open");
    btn.classList.toggle("open", isOpen);
    btn.setAttribute("aria-expanded", isOpen);
    if (isOpen) {
      gsap.from(menu.querySelectorAll("a"), {
        y: -12,
        opacity: 0,
        duration: 0.22,
        stagger: 0.04,
        ease: "power2.out",
      });
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      btn.classList.remove("open");
      btn.setAttribute("aria-expanded", "false");
    });
  });
}

// ——— BOOT INITIALIZER ———
document.addEventListener("DOMContentLoaded", () => {
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Initialize immediately without artificial delay
  initLenis();
  initNavbar();
  animateTitles();
  animateCards();
  initParallax();
  initReveal();
  initFaq();
  init3DViewer();
  initHeroCarousel();
  initHamburger();
});
