/**
 * PISANG KLIK — WHATSAPP.JS v2.1
 * Validasi form + alamat Indralaya + 3 metode pembayaran + checkout WA
 */

(function () {
  "use strict";

  function safeFormatRupiah(num) {
    if (typeof window.formatRupiah === "function") {
      return window.formatRupiah(num);
    }
    return "Rp " + Number(num || 0).toLocaleString("id-ID");
  }

  function safeShowToast(msg, type) {
    if (typeof window.showToast === "function") {
      window.showToast(msg, type);
      return;
    }
    alert(msg);
  }

  function getWaNumber() {
    if (window.CONFIG && window.CONFIG.contact && window.CONFIG.contact.whatsapp) {
      return String(window.CONFIG.contact.whatsapp).replace(/\D/g, "");
    }
    if (window.APP_CONFIG && window.APP_CONFIG.whatsappNumber) {
      return String(window.APP_CONFIG.whatsappNumber).replace(/\D/g, "");
    }
    return "6285709479848";
  }

  function getShippingCost() {
    if (
      window.CONFIG &&
      window.CONFIG.delivery &&
      Object.prototype.hasOwnProperty.call(window.CONFIG.delivery, "shipping_cost")
    ) {
      return window.CONFIG.delivery.shipping_cost;
    }
    return null;
  }

  function getActiveCart() {
    if (Array.isArray(window.cart) && window.cart.length > 0) {
      return window.cart;
    }
    try {
      const saved =
        JSON.parse(localStorage.getItem("pisangklik_cart") || "null") ||
        JSON.parse(localStorage.getItem("pisang_klik_cart") || "null") ||
        [];
      return Array.isArray(saved) ? saved : [];
    } catch (_) {
      return [];
    }
  }

  function getCartCountSafe() {
    if (typeof window.getCartItemCount === "function") {
      return Number(window.getCartItemCount() || 0);
    }
    return getActiveCart().reduce(
      (sum, item) => sum + Number(item.qty || item.quantity || 1),
      0
    );
  }

  function getSelectedPaymentMethod() {
    const checked = document.querySelector('input[name="payment-method"]:checked');
    return checked ? checked.value : "QRIS (E-Wallet & Semua Bank)";
  }

  function validateCheckout() {
    const name = document.getElementById("cust-name")?.value.trim() || "";
    const waRaw = document.getElementById("cust-wa")?.value.trim() || "";
    const waDigits = waRaw.replace(/\D/g, "");
    const method = document.querySelector('input[name="pickup-method"]:checked')?.value || "";
    const address = document.getElementById("cust-address")?.value.trim() || "";
    const errors = [];

    if (!name) errors.push("name");
    if (!waDigits || !/^[0-9]{9,15}$/.test(waDigits)) errors.push("wa");
    if (!method) errors.push("method");
    if (method === "delivery" && !address) errors.push("address");
    if (getCartCountSafe() <= 0) errors.push("cart");

    return errors;
  }

  function syncCheckoutButtonState() {
    const btn = document.getElementById("btn-checkout");
    if (!btn) return;
    btn.disabled = validateCheckout().length > 0;
  }

  function buildWhatsAppMessage() {
    const name = document.getElementById("cust-name")?.value.trim() || "-";
    const wa = document.getElementById("cust-wa")?.value.trim() || "-";
    const method = document.querySelector('input[name="pickup-method"]:checked')?.value || "pickup";
    const zone = document.getElementById("indralaya-zone")?.value || "Indralaya";
    const address = document.getElementById("cust-address")?.value.trim() || "-";
    const payment = getSelectedPaymentMethod();
    const note = document.getElementById("cust-note")?.value.trim() || "-";

    const items = getActiveCart();
    let itemLines = "";
    let total = 0;

    items.forEach((item, idx) => {
      const qty = Number(item.qty || item.quantity || 1);
      let label = item.name || "Item Pisang Klik";
      let unitPrice = Number(item.price || 0);

      if (typeof window.getToppingById === "function" && typeof window.getPackageById === "function") {
        const topping = window.getToppingById(item.toppingId);
        const pkg = window.getPackageById(item.packageId);
        if (topping && pkg) {
          label = `${topping.name} Drizzle (${pkg.label})`;
          unitPrice = Number(pkg.price || 0);
        }
      } else if (item.variant || item.pkgLabel) {
        label = `${label} (${item.variant || item.pkgLabel})`;
      }

      const sub = unitPrice * qty;
      total += sub;
      itemLines += `  ${idx + 1}. ${label} x${qty} = ${safeFormatRupiah(sub)}\n`;
    });

    const isDelivery = method === "delivery";
    const methodLabel = isDelivery ? "Delivery (Area Indralaya)" : "Pickup (Ambil Sendiri)";
    const shippingCost = getShippingCost();

    let areaLine = "";
    let addressLine = "";
    let ongkirLine = "";

    if (isDelivery) {
      areaLine = `\nArea          : ${zone}`;
      addressLine = `\nAlamat        : ${address}`;
      if (shippingCost === null || shippingCost === undefined) {
        ongkirLine = "\nOngkos Kirim  : Dikonfirmasi admin (area Indralaya)";
      } else if (Number(shippingCost) === 0) {
        ongkirLine = "\nOngkos Kirim  : GRATIS";
      } else {
        total += Number(shippingCost);
        ongkirLine = `\nOngkos Kirim  : ${safeFormatRupiah(shippingCost)}`;
      }
    } else {
      addressLine = "\nAlamat        : Pickup di lokasi (Tanpa ongkir)";
    }

    const totalLine =
      isDelivery && (shippingCost === null || shippingCost === undefined)
        ? `${safeFormatRupiah(total)} + ongkir (dikonfirmasi admin)`
        : safeFormatRupiah(total);

    return `HALO ADMIN PISANG KLIK!

Saya ingin melakukan pemesanan.

━━━━━━━━━━━━━━━━━
DATA PELANGGAN
━━━━━━━━━━━━━━━━━
Nama          : ${name}
No. WhatsApp  : ${wa}

━━━━━━━━━━━━━━━━━
DETAIL PESANAN
━━━━━━━━━━━━━━━━━
${(itemLines || "  - (Lihat rincian di keranjang)\n").trimEnd()}

Metode        : ${methodLabel}${areaLine}${addressLine}${ongkirLine}
Pembayaran    : ${payment}
Catatan       : ${note}

━━━━━━━━━━━━━━━━━
TOTAL PEMBAYARAN
━━━━━━━━━━━━━━━━━
${totalLine}

Mohon konfirmasi pesanan saya dan kirimkan instruksi pembayaran sesuai metode yang dipilih.

Terima kasih!`;
  }

  function checkoutWhatsApp(e) {
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    const errors = validateCheckout();

    ["cust-name", "cust-wa", "cust-address"].forEach((id) => {
      document.getElementById(id)?.classList.remove("input--error");
    });

    if (errors.includes("cart")) {
      safeShowToast("Keranjang masih kosong. Tambahkan produk terlebih dahulu.", "warn");
      return;
    }
    if (errors.includes("name")) {
      document.getElementById("cust-name")?.classList.add("input--error");
      safeShowToast("Nama pelanggan wajib diisi.", "warn");
      return;
    }
    if (errors.includes("wa")) {
      document.getElementById("cust-wa")?.classList.add("input--error");
      safeShowToast("Nomor WhatsApp tidak valid.", "warn");
      return;
    }
    if (errors.includes("method")) {
      safeShowToast("Pilih metode pengambilan terlebih dahulu.", "warn");
      return;
    }
    if (errors.includes("address")) {
      document.getElementById("cust-address")?.classList.add("input--error");
      safeShowToast("Detail alamat di Indralaya wajib diisi untuk Delivery.", "warn");
      return;
    }

    const msg = buildWhatsAppMessage();
    const url = `https://wa.me/${getWaNumber()}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
    safeShowToast("Membuka WhatsApp...");
  }

  function handleMethodChange() {
    const method = document.querySelector('input[name="pickup-method"]:checked')?.value;
    const addressGroup = document.getElementById("address-group");
    const ongkirNote = document.getElementById("ongkir-note");
    if (!addressGroup) return;

    const show = method === "delivery";
    addressGroup.style.display = show ? "block" : "none";
    addressGroup.style.opacity = show ? "1" : "";
    if (ongkirNote) ongkirNote.style.display = show ? "flex" : "none";

    syncCheckoutButtonState();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll('input[name="pickup-method"]').forEach((r) => {
      r.addEventListener("change", handleMethodChange);
    });

    document.querySelectorAll('input[name="payment-method"]').forEach((r) => {
      r.addEventListener("change", syncCheckoutButtonState);
    });

    document.getElementById("btn-checkout")?.addEventListener("click", checkoutWhatsApp);

    ["cust-name", "cust-wa", "cust-address", "indralaya-zone"].forEach((id) => {
      const el = document.getElementById(id);
      el?.addEventListener("input", function () {
        this.classList.remove("input--error");
        syncCheckoutButtonState();
      });
      el?.addEventListener("change", syncCheckoutButtonState);
    });

    handleMethodChange();
    setInterval(syncCheckoutButtonState, 500);
  });

  window.validateCheckout = validateCheckout;
  window.buildWhatsAppMessage = buildWhatsAppMessage;
  window.checkoutWhatsApp = checkoutWhatsApp;
})();