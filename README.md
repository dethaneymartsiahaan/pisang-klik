# 🍌 PISANG KLIK - Interactive F&B Web Storefront

Website etalase interaktif untuk UMKM kuliner **Pisang Klik** (*"Crispy Outside, Melty Inside."*) dengan pratinjau produk 3D, kustomisasi racikan interaktif, asisten virtual AI, dan sistem checkout otomatis via WhatsApp.

## 📋 Deskripsi Project

**PISANG KLIK** adalah solusi etalase digital modern untuk usaha kuliner pisang krispi lumer dengan varian rasa cokelat, stroberi, dan matcha. Website ini menyediakan katalog menu dengan pilihan porsi, simulasi peracikan *topping* interaktif (*Studio Racik*), visualisasi produk 3D 360°, serta layanan asisten pelanggan otomatis **Kliko AI** yang terhubung langsung dengan pemesanan WhatsApp tanpa memerlukan database tradisional.

## Core Features

* ✅ **Interactive 3D Product Viewer:** Pratinjau model 3D produk (`pisang-klik.glb`) menggunakan Google `<model-viewer>` dengan rotasi 360°, kontrol *zoom*, dan tombol *reset* sudut pandang[cite: 14].
* ✅ **Studio Racik (Interactive Food Assembly):** Simulasi meracik saus (Chocolate, Strawberry, Matcha) dan taburan *topping* bertahap dengan animasi visual serta efek suara interaktif[cite: 14].
* ✅ **Kliko AI Assistant:** Chatbot layanan pelanggan berbasis **Google Gemini API** melalui *Netlify Serverless Functions* untuk menjawab pertanyaan menu, harga, dan pemesanan secara *real-time*.
* ✅ **Menu & Pilihan Porsi Fleksibel:** Pemilihan varian rasa dan ukuran paket (**Paket Mini 2 pcs** & **Paket Hemat 5 pcs**) yang langsung terhubung ke keranjang belanja[cite: 14].
* ✅ **Database-Free WhatsApp Checkout:** Rekap pesanan otomatis terformat ke pesan WhatsApp lengkap dengan opsi metode pembayaran (**QRIS**, **COD**, **SeaBank**) dan pengiriman area Indralaya.
* ✅ **Local Storage Cart Persistence:** Menyimpan data keranjang belanja pengguna secara otomatis di browser.
* ✅ **Responsive Design (Mobile-Friendly):** Tampilan adaptif dengan *sticky header* efek *backdrop blur* dan navigasi *mobile* yang mulus[cite: 14].

## 🎨 Brand Identity

### Visual Identity
* **Color Palette:** Banana Yellow (`#FACC15`), Tosca (`#14B8A6`), Warm Brown (`#451A03`), Cream (`#FFFBEB`)
* **Typography:**
  * **Headings:** Poppins / Fredoka (Bold & Playful — *Modern F&B*)
  * **Body:** Plus Jakarta Sans / Inter (Clean & Readable)
* **Aesthetic:** *Snack & Tech* modern dengan karakter maskot **Kliko** dan perpaduan warna kontras yang menggugah selera.

### Tagline
* **Primary Slogan:** *"Crispy Outside, Melty Inside."*
* **Brand Tagline:** *"Click It, Crunch It, Love It!"* — *SNACK & TECH - since 2026*

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, Vanilla JavaScript (ES6+)
* **3D Web Rendering:** Google Model Viewer (`.glb`)
* **Serverless Backend:** Netlify Functions (Node.js)
* **Artificial Intelligence:** Google Gemini API
* **Deployment:** Netlify (`pisangkklik.netlify.app`)

## 📁 Struktur Project

```text
pisang-klik/
├── assets/
│   ├── pisang-klik.glb        # Model 3D produk pisang krispi
│   ├── kliko.png              # Maskot utama brand Kliko
│   ├── KlikoLambaiTangan.png  # Ilustrasi maskot bagian About Us
│   ├── kemasan.jpg            # Foto kemasan produk
│   └── produk-*.jpg           # Foto katalog varian (cokelat, matcha, stroberi)
├── css/
│   └── style.css              # Styling utama, responsif, & animasi UI
├── js/
│   ├── animations.js          # Logika animasi & audio efek Studio Racik
│   ├── cart.js                # Manajemen keranjang belanja (localStorage)
│   ├── chatbot.js             # Antarmuka & logika klien Kliko AI
│   ├── config.js              # Konfigurasi endpoint & aplikasi
│   ├── products.js            # Data katalog menu & harga paket
│   ├── studio.js              # Kontrol tahapan kustomisasi Studio Racik
│   └── whatsapp.js            # Generator format pesan checkout WhatsApp
├── netlify/
│   └── functions/
│       └── chat.js            # Serverless function untuk koneksi Gemini API
├── index.html                 # Halaman utama storefront
└── README.md                  # Dokumentasi proyek