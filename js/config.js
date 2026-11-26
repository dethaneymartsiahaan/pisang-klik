/**
 * PISANG KLIK — CONFIG.JS v2.0
 * Edit file ini untuk mengubah harga, nomor WA, dan konfigurasi lainnya.
 */

const CONFIG = {
  brand: {
    name: "Pisang Klik",
    tagline: "SNACK & TECH — since 2026",
    description: "Pisang crispy renyah premium dengan topping kekinian.",
    year: "2026",
  },

  contact: {
    whatsapp: "6285709479848",
    instagram: "@pisangklik",
    instagramUrl: "https://www.instagram.com/pisangklik",
  },

  // Paket ukuran (isi qty pisang)
  packages: [
    { id: "small", label: "Paket Mini",  desc: "2 pcs pisang crispy", qty: 2,  price: 5000  },
    { id: "large", label: "Paket Hemat", desc: "5 pcs pisang crispy", qty: 5,  price: 10000 },
  ],

  // Topping pilihan
  toppings: [
    {
      id: "chocolate",
      name: "Chocolate",
      desc: "Dark chocolate premium, manis gurih, bikin nagih!",
      image: "assets/produk-cokelat.jpg",
      drizzleColor: "#3D1A0A",
      drizzleColor2: "#6B3A2A",
      colorLight: "#FDF0E6",
      badge: "Best Seller",
    },
    {
      id: "strawberry",
      name: "Strawberry",
      desc: "Saus strawberry segar, warna cantik, rasa juicy!",
      image: "assets/produk-stroberi.jpg",
      drizzleColor: "#C2185B",
      drizzleColor2: "#FF4081",
      colorLight: "#FDE8F1",
      badge: "Fan Fave",
    },
    {
      id: "matcha",
      name: "Matcha",
      desc: "Matcha premium + choco chips, paduan unik memanjakan!",
      image: "assets/produk-matcha.jpg",
      drizzleColor: "#2E7D32",
      drizzleColor2: "#66BB6A",
      colorLight: "#E8F5E9",
      badge: "New Vibes",
    },
  ],

  delivery: {
    shipping_cost: null,
    shipping_note: "Ongkos kirim dikonfirmasi admin sesuai jarak pengiriman.",
  },

  // Konfigurasi Chatbot Kliko Assistant
  chatbot: {
    enabled: true,
    botName: "Kliko Assistant",
    subtitle: "Asisten Virtual Pisang Klik",
    avatar: "assets/kliko.png",
    // Opsional: isi URL backend/proxy AI (misal endpoint Gemini/OpenAI) jika ingin mode AI eksternal.
    // Kosongkan ("") untuk menggunakan mode Smart Assistant bawaan (100% gratis & langsung jalan).
    apiEndpoint: "",
  },
};

// ——— Helpers ———
function formatRupiah(angka) {
  if (angka === null || angka === undefined) return "Hubungi Admin";
  return "Rp " + angka.toLocaleString("id-ID");
}

function getToppingById(id) {
  return CONFIG.toppings.find(t => t.id === id) || null;
}

function getPackageById(id) {
  return CONFIG.packages.find(p => p.id === id) || null;
}
