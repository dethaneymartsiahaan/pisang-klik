/**
 * PISANG KLIK — STUDIO.JS v4.1
 * Interactive Vector Illustration, Multi-Sauce Mixer, Crunch Toppings & Tasting Meter
 */

// ============================================================
// 1. SOUND ENGINE (Web Audio API sintetis)
// ============================================================
const SoundEngine = {
  ctx: null,
  muted: false,

  _ensure() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  },

  toggle() {
    this.muted = !this.muted;
    return this.muted;
  },

  playPop(freqStart = 680, freqEnd = 320) {
    if (this.muted) return;
    this._ensure();
    if (!this.ctx) return;
    const ctx = this.ctx;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freqStart, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freqEnd, ctx.currentTime + 0.13);
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  },

  playSprinkle() {
    if (this.muted) return;
    this._ensure();
    if (!this.ctx) return;
    const ctx = this.ctx;
    [0, 0.06, 0.12].forEach((delay) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(1150 + Math.random() * 550, ctx.currentTime + delay);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + delay);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.07);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + delay);
      osc.stop(ctx.currentTime + delay + 0.08);
    });
  },

  playCrunchTaste() {
    if (this.muted) return;
    this._ensure();
    if (!this.ctx) return;
    const ctx = this.ctx;

    // Suara kriuk renyah saat garpu mencicipi
    const dur = 0.26;
    const bufSize = Math.floor(ctx.sampleRate * dur);
    const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;

    const src = ctx.createBufferSource();
    src.buffer = buf;
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.value = 2600;
    filter.Q.value = 1.4;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.24, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    src.start();
    src.stop(ctx.currentTime + dur);

    // Melodi ceria setelah gigitan
    const notes = [587.33, 783.99, 987.77];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + 0.16 + idx * 0.08;
      g.gain.setValueAtTime(0.14, start);
      g.gain.exponentialRampToValueAtTime(0.001, start + 0.32);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.34);
    });
  }
};

// ============================================================
// 2. DATA SAUS & TOPPING RENYAH STUDIO RACIK
// ============================================================
const STUDIO_SAUCES = [
  {
    id: "chocolate",
    name: "Saus Chocolate",
    desc: "Dark chocolate lumer yang pekat, manis gurih, dan klasik.",
    color: "#4A2010",
    sweet: 25,
    melty: 30,
    crunch: 5
  },
  {
    id: "strawberry",
    name: "Saus Strawberry",
    desc: "Glasir stroberi manis-segar dengan warna pink menggoda.",
    color: "#EC4899",
    sweet: 28,
    melty: 26,
    crunch: 5
  },
  {
    id: "matcha",
    name: "Saus Matcha",
    desc: "Matcha creamy harum yang lembut dan seimbang di lidah.",
    color: "#4D7C0F",
    sweet: 20,
    melty: 28,
    crunch: 5
  }
];

const STUDIO_TOPPINGS = [
  {
    id: "meses",
    name: "Meses Cokelat",
    desc: "Butiran cokelat klasik renyah yang lumer saat bertemu pisang hangat.",
    color: "#3E1C0C",
    shape: "meses",
    sweet: 6,
    melty: 3,
    crunch: 7
  },
  {
    id: "keju",
    name: "Parutan Keju",
    desc: "Keju cheddar gurih melimpah untuk perpaduan manis-asin yang nagih.",
    color: "#FBBF24",
    shape: "keju",
    sweet: 2,
    melty: 4,
    crunch: 6
  },
  {
    id: "oreo",
    name: "Remahan Oreo",
    desc: "Crumbs biskuit cokelat hitam super crunchy di setiap gigitan.",
    color: "#111827",
    shape: "oreo",
    sweet: 5,
    melty: 2,
    crunch: 9
  }
];

// ============================================================
// 3. KONTROL UTAMA STUDIO RACIK
// ============================================================
const Studio = {
  activeSauces: ["chocolate"],
  toppingCounts: {
    meses: 0,
    keju: 0,
    oreo: 0
  },
  selectedPackage: "large",

  init() {
    this.renderSauces();
    this.renderToppings();
    this.renderPackages();
    this.bindInteractions();
    this.syncVisualIllustration();
    this.hideTastingCard();
    this.updateTasteProfile();
    this.updateAddButton();
  },

  renderSauces() {
    const container = document.getElementById("sauce-grid");
    if (!container) return;

    container.innerHTML = STUDIO_SAUCES.map((s) => {
      const isActive = this.activeSauces.includes(s.id);
      return `
        <button
          type="button"
          class="sauce-option ${isActive ? "is-active" : ""}"
          data-sauce-id="${s.id}"
          aria-pressed="${isActive ? "true" : "false"}"
          onclick="Studio.toggleSauce('${s.id}')"
        >
          <div class="sauce-option__top">
            <span class="sauce-option__swatch" style="background:${s.color};"></span>
            <span class="sauce-option__name">${s.name}</span>
            <span class="sauce-option__status">${isActive ? '<i class="bi bi-check-lg" aria-hidden="true"></i> Aktif' : '<i class="bi bi-plus-lg" aria-hidden="true"></i> Pilih'}</span>
          </div>
          <p class="sauce-option__desc">${s.desc}</p>
        </button>
      `;
    }).join("");
  },

  renderToppings() {
    const container = document.getElementById("extra-topping-grid");
    if (!container) return;

    container.innerHTML = STUDIO_TOPPINGS.map((t) => {
      const count = this.toppingCounts[t.id] || 0;
      return `
        <div class="topping-stepper-card ${count > 0 ? "has-qty" : ""}" data-topping-id="${t.id}">
          <div class="topping-stepper-card__head">
            <span class="topping-dot" style="background:${t.color};"></span>
            <strong class="topping-stepper-card__name">${t.name}</strong>
          </div>
          <p class="topping-stepper-card__desc">${t.desc}</p>
          <div class="topping-stepper-card__footer">
            <span class="topping-portion-label">Takaran: <strong>${count} tabur</strong></span>
            <div class="stepper-ctrl">
              <button type="button" class="stepper-btn" onclick="Studio.changeTopping('${t.id}', -1)" aria-label="Kurangi ${t.name}">−</button>
              <span class="stepper-val">${count}</span>
              <button type="button" class="stepper-btn" onclick="Studio.changeTopping('${t.id}', 1)" aria-label="Tambah ${t.name}">+</button>
            </div>
          </div>
        </div>
      `;
    }).join("");
  },

  renderPackages() {
    const grid = document.getElementById("package-grid");
    if (!grid || typeof CONFIG === "undefined") return;

    grid.innerHTML = CONFIG.packages.map((p) => {
      const active = p.id === this.selectedPackage ? "active" : "";
      return `
        <div class="pkg-card ${active}" data-id="${p.id}"
          role="radio" aria-checked="${p.id === this.selectedPackage}" tabindex="0"
          onclick="Studio.selectPackage('${p.id}')"
          onkeydown="if(event.key==='Enter'||event.key===' ')Studio.selectPackage('${p.id}')">
          <div class="pkg-card__icon">
            <i class="bi bi-${p.id === 'small' ? 'box2' : 'box2-fill'}"></i>
          </div>
          <div class="pkg-card__label">${p.label}</div>
          <div class="pkg-card__desc">${p.desc}</div>
          <div class="pkg-card__price">${formatRupiah(p.price)}</div>
        </div>
      `;
    }).join("");
  },

  toggleSauce(sauceId) {
    const idx = this.activeSauces.indexOf(sauceId);
    if (idx > -1) {
      if (this.activeSauces.length === 1) {
        if (typeof showToast === "function") {
          showToast("Minimal 1 varian saus harus aktif ya!", "warn");
        }
        return;
      }
      this.activeSauces.splice(idx, 1);
      SoundEngine.playPop(460, 260);
    } else {
      this.activeSauces.push(sauceId);
      SoundEngine.playPop(580, 820);
    }

    this.renderSauces();
    this.syncVisualIllustration();
    this.bounceDish();
    this.hideTastingCard();
    this.updateTasteProfile();
    this.updateAddButton();
  },

  changeTopping(toppingId, delta) {
    const current = this.toppingCounts[toppingId] || 0;
    const next = Math.max(0, Math.min(3, current + delta));
    if (next === current) return;

    this.toppingCounts[toppingId] = next;
    if (delta > 0) {
      SoundEngine.playSprinkle();
    } else {
      SoundEngine.playPop(420, 240);
    }

    this.renderToppings();
    this.renderToppingParticles();
    this.bounceDish();
    this.hideTastingCard();
    this.updateTasteProfile();
    this.updateAddButton();
  },

  selectPackage(pkgId) {
    this.selectedPackage = pkgId;
    this.renderPackages();
    this.updateAddButton();
    SoundEngine.playPop(620, 420);
  },

  syncVisualIllustration() {
    ["chocolate", "strawberry", "matcha"].forEach((id) => {
      const el = document.getElementById(`sauce-${id}`);
      if (!el) return;
      const isVisible = this.activeSauces.includes(id);

      const orderIdx = this.activeSauces.indexOf(id);
      const offsetX = orderIdx > 0 ? (orderIdx === 1 ? 8 : -8) : 0;

      if (typeof gsap !== "undefined") {
        gsap.to(el, {
          opacity: isVisible ? 0.96 : 0,
          x: offsetX,
          duration: 0.35,
          ease: "power2.out"
        });
      } else {
        el.style.opacity = isVisible ? "0.96" : "0";
      }
    });
  },

  renderToppingParticles() {
    const layer = document.getElementById("toppings-layer");
    if (!layer) return;

    const coords = [
      [105, 114], [128, 122], [152, 108], [176, 118], [202, 114],
      [96, 136], [122, 142], [148, 134], [174, 140], [198, 135],
      [115, 158], [142, 154], [168, 158], [194, 154], [132, 170],
      [160, 168], [186, 170], [110, 126], [164, 124], [212, 128]
    ];

    let svgMarkup = "";
    let slot = 0;

    // 1. Meses Cokelat
    const mesesQty = this.toppingCounts.meses * 5;
    for (let i = 0; i < mesesQty && slot < coords.length; i++, slot++) {
      const [x, y] = coords[slot];
      const rot = (slot * 37) % 180;
      svgMarkup += `<rect class="topping-bit" x="${x}" y="${y}" width="7" height="2.6" rx="1.3" fill="#2D1206" transform="rotate(${rot} ${x} ${y})" />`;
    }

    // 2. Parutan Keju
    const kejuQty = this.toppingCounts.keju * 5;
    for (let i = 0; i < kejuQty && slot < coords.length; i++, slot++) {
      const [x, y] = coords[slot];
      const rot = ((slot * 53) % 140) - 70;
      svgMarkup += `<rect class="topping-bit" x="${x}" y="${y}" width="11" height="2.8" rx="1.4" fill="#FDE047" stroke="#D97706" stroke-width="0.6" transform="rotate(${rot} ${x} ${y})" />`;
    }

    // 3. Remahan Oreo
    const oreoQty = this.toppingCounts.oreo * 5;
    for (let i = 0; i < oreoQty && slot < coords.length; i++, slot++) {
      const [x, y] = coords[slot];
      svgMarkup += `<circle class="topping-bit" cx="${x}" cy="${y}" r="3.4" fill="#111827" stroke="#F9FAFB" stroke-width="0.8" />`;
    }

    layer.innerHTML = svgMarkup;

    if (typeof gsap !== "undefined") {
      gsap.fromTo(
        layer.querySelectorAll(".topping-bit"),
        { y: -18, opacity: 0, scale: 0.4 },
        { y: 0, opacity: 1, scale: 1, duration: 0.38, stagger: 0.02, ease: "bounce.out" }
      );
    }
  },

  bounceDish() {
    const group = document.getElementById("dish-bounce-group");
    if (!group || typeof gsap === "undefined") return;

    gsap.killTweensOf(group);
    gsap.fromTo(
      group,
      { scaleX: 1.06, scaleY: 0.93, rotation: -1.8 },
      { scaleX: 1, scaleY: 1, rotation: 0, duration: 0.55, ease: "elastic.out(1.2, 0.4)" }
    );
  },

  hideTastingCard() {
    const card = document.getElementById("tasting-card");
    if (card && !card.hidden) {
      card.hidden = true;
    }
  },

  triggerTasting() {
    const fork = document.getElementById("tasting-fork");
    const card = document.getElementById("tasting-card");
    SoundEngine.playCrunchTaste();
    this.bounceDish();
    this.updateTasteProfile();

    if (fork && typeof gsap !== "undefined") {
      gsap.killTweensOf(fork);
      gsap.timeline()
        .to(fork, { x: -125, y: 24, rotation: 24, duration: 0.26, ease: "power2.in" })
        .to(fork, { y: 32, duration: 0.12, yoyo: true, repeat: 1 })
        .to(fork, { x: 0, y: 0, rotation: 0, duration: 0.45, ease: "back.out(1.5)" });
    }

    if (card) {
      const wasHidden = card.hidden;
      card.hidden = false;
      if (typeof gsap !== "undefined") {
        gsap.fromTo(
          card,
          { opacity: wasHidden ? 0 : 0.75, y: wasHidden ? 14 : 4, scale: 0.97 },
          { opacity: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.5)" }
        );
      }
    }
  },

  updateTasteProfile() {
    let sweet = 48;
    let melty = 45;
    let crunch = 62;

    this.activeSauces.forEach((id) => {
      const s = STUDIO_SAUCES.find((item) => item.id === id);
      if (s) {
        sweet += s.sweet;
        melty += s.melty;
        crunch += s.crunch;
      }
    });

    Object.entries(this.toppingCounts).forEach(([id, count]) => {
      const t = STUDIO_TOPPINGS.find((item) => item.id === id);
      if (t && count > 0) {
        sweet += t.sweet * count;
        melty += t.melty * count;
        crunch += t.crunch * count;
      }
    });

    sweet = Math.min(99, sweet);
    melty = Math.min(99, melty);
    crunch = Math.min(99, crunch);

    const setBar = (valId, barId, pct) => {
      const v = document.getElementById(valId);
      const b = document.getElementById(barId);
      if (v) v.textContent = `${pct}%`;
      if (b) b.style.width = `${pct}%`;
    };
    setBar("meter-sweet-val", "meter-sweet-bar", sweet);
    setBar("meter-melty-val", "meter-melty-bar", melty);
    setBar("meter-crunch-val", "meter-crunch-bar", crunch);

    const badgeEl = document.getElementById("taste-combo-badge");
    const titleEl = document.getElementById("taste-title");
    const descEl = document.getElementById("taste-desc");

    const sauceNames = this.activeSauces.map((id) => {
      const found = STUDIO_SAUCES.find((s) => s.id === id);
      return found ? found.name.replace("Saus ", "") : id;
    });

    const activeToppings = Object.entries(this.toppingCounts)
      .filter(([, count]) => count > 0)
      .map(([id]) => {
        const found = STUDIO_TOPPINGS.find((t) => t.id === id);
        return found ? found.name : id;
      });

    if (badgeEl) {
      badgeEl.innerHTML = this.activeSauces.length >= 2
        ? `<i class="bi bi-award-fill"></i> Kombo Sultan`
        : `<i class="bi bi-award-fill"></i> Racikan Spesial`;
    }

    if (titleEl) {
      titleEl.textContent = this.activeSauces.length > 1
        ? `Harmoni Multi-Saus (${sauceNames.join(" + ")})`
        : `Pisang Crispy Saus ${sauceNames[0]}`;
    }

    if (descEl) {
      const toppingText = activeToppings.length > 0
        ? ` dengan taburan ${activeToppings.join(", ")} yang ekstra renyah di setiap gigitan.`
        : ` yang lumer berpadu dengan tekstur pisang nugget keemasan renyah di luar, lembut di dalam.`;
      descEl.textContent = `Perpaduan saus ${sauceNames.join(" & ")}${toppingText}`;
    }
  },

  updateAddButton() {
    const btn = document.getElementById("studio-add-btn");
    if (!btn || typeof getPackageById !== "function") return;

    const pkg = getPackageById(this.selectedPackage);
    const sauceLabel = this.activeSauces
      .map((id) => id.charAt(0).toUpperCase() + id.slice(1))
      .join(" + ");

    if (pkg) {
      btn.innerHTML = `
        <i class="bi bi-cart-plus-fill"></i>
        <span>Tambah ${sauceLabel} (${pkg.label}) — ${formatRupiah(pkg.price)}</span>
      `;
    }
  },

  addToCart() {
    const primarySauce = this.activeSauces[0] || "chocolate";
    const pkg = typeof getPackageById === "function" ? getPackageById(this.selectedPackage) : null;

    if (typeof addItemToCart === "function") {
      addItemToCart(primarySauce, this.selectedPackage, 1);
    }

    SoundEngine.playPop(720, 960);

    const extraSauces = this.activeSauces.length > 1 ? `Kombinasi Saus: ${this.activeSauces.join(" + ")}` : "";
    const extraToppings = Object.entries(this.toppingCounts)
      .filter(([, c]) => c > 0)
      .map(([id, c]) => `${id} (${c}x)`)
      .join(", ");

    const noteField = document.getElementById("cust-note");
    const customSummary = [extraSauces, extraToppings ? `Topping: ${extraToppings}` : ""].filter(Boolean).join(" | ");
    if (noteField && customSummary) {
      noteField.value = customSummary;
    }

    if (typeof showToast === "function") {
      const label = pkg ? pkg.label : "Paket Hemat";
      showToast(`Racikan ${label} berhasil masuk keranjang!`);
    }
  },

  resetStudio() {
    this.activeSauces = ["chocolate"];
    this.toppingCounts = { meses: 0, keju: 0, oreo: 0 };
    this.renderSauces();
    this.renderToppings();
    this.syncVisualIllustration();
    this.renderToppingParticles();
    this.hideTastingCard();
    this.updateTasteProfile();
    this.updateAddButton();
    this.bounceDish();
    SoundEngine.playPop(500, 300);
  },

  bindInteractions() {
    document.getElementById("dish-bounce-group")?.addEventListener("click", () => {
      SoundEngine.playPop(540, 360);
      this.bounceDish();
    });

    document.getElementById("tasting-fork")?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.triggerTasting();
    });

    document.getElementById("btn-taste-now")?.addEventListener("click", () => {
      this.triggerTasting();
    });

    document.getElementById("studio-reset-btn")?.addEventListener("click", () => {
      this.resetStudio();
    });

    const soundBtn = document.getElementById("studio-sound-toggle");
    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        const muted = SoundEngine.toggle();
        soundBtn.innerHTML = muted
          ? `<i class="bi bi-volume-mute-fill"></i>`
          : `<i class="bi bi-volume-up-fill"></i>`;
      });
    }

    document.getElementById("studio-add-btn")?.addEventListener("click", () => {
      this.addToCart();
    });
  }
};

function goToStudio(toppingId) {
  const l = window.lenis || (typeof lenis !== "undefined" ? lenis : null);
  if (l) {
    l.scrollTo("#studio", { offset: -68, duration: 1.1 });
  } else {
    document.getElementById("studio")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  setTimeout(() => {
    Studio.activeSauces = [toppingId];
    Studio.renderSauces();
    Studio.syncVisualIllustration();
    Studio.hideTastingCard();
    Studio.updateTasteProfile();
    Studio.updateAddButton();
    Studio.bounceDish();
  }, 550);
}

document.addEventListener("DOMContentLoaded", () => {
  Studio.init();
});