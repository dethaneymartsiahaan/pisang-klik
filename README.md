# 🍌 PISANG KLIK — Modern Interactive Food Commerce Website

**Tagline:** SNACK & TECH — since 2026  
**Website:** Single-Page Application (HTML5, CSS3, Vanilla JavaScript, GSAP, Lenis, Google Model Viewer)

---

## 🚀 Ringkasan Pembaruan & Fitur Utama (v3.0)

Website **Pisang Klik** telah diperbarui secara menyeluruh berdasarkan Product Requirements Document (PRD) dengan inspirasi tata letak modern seperti referensi DESERVE tanpa menghilangkan identitas brand Pisang Klik.

### ✨ Fitur Unggulan:

1. **Header & Navigation Modern (DESERVE-Inspired):**
   - Logo Pisang Klik dengan badge avatar maskot Kliko.
   - Navigasi responsif: **Beranda**, **Tentang Kami**, **Menu**, **Studio Racik**, **3D Viewer**, dan **FAQ**.
   - Tombol CTA **"Pesan Sekarang"** dan tombol **Keranjang Interaktif** dengan badge counter pesanan.
   - Sticky header transparan dengan efek backdrop blur saat di-scroll.
   - Menu mobile hamburger dengan animasi dropdown yang halus.

2. **Interactive Food Preparation Animation (Studio Racik):**
   - Visualisasi peracikan produk secara bertahap (multi-stage food assembly):
     - **Tahap 1:** Pisang Crispy Keemasan di atas piring saji kayu.
     - **Tahap 2:** Kucuran Saus Topping (Chocolate, Strawberry, atau Matcha) dengan animasi aliran SVG yang mengalir nyata.
     - **Tahap 3:** Taburan Topping Renyah (dark choco chips, white chips, cookie crumbs) yang berjatuhan dinamis.
     - **Tahap 4:** Sajian Gourmet Siap Saji dengan garnish daun mint segar dan banner siap dinikmati.
   - **Kontrol Pengguna:**
     - Stepper pill navigation untuk berpindah tahap racikan.
     - Tombol **Ulangi (Replay)** dan **Putar Otomatis (Play)**.
     - **Sound Effects sintetis (Web Audio API)** yang menghasilkan suara renyah (*crispy crunch*), kucuran saus (*drizzle*), taburan (*sprinkles*), dan nada sukses (*success chime*).
     - Pilihan varian rasa (Chocolate, Strawberry, Matcha) yang langsung mengubah warna saus dan topping secara live.
     - Pilihan paket (Paket Mini 2 pcs Rp 5.000 / Paket Hemat 5 pcs Rp 10.000) dan tombol langsung **"Masukkan ke Keranjang"**.

3. **Interactive 3D Product Viewer (Google Model Viewer):**
   - Integrasi penuh dengan Google `<model-viewer>`.
   - Mendukung rotasi 360°, sentuhan mouse drag & touch HP, dan pinch/scroll zoom.
   - **Toolbar Kontrol 3D:**
     - Tombol **Reset Sudut Pandang** (mengembalikan kamera ke sudut standar).
     - Tombol **Toggle Putar Otomatis** (Auto-Rotate).
     - Tombol **Zoom In (+)** dan **Zoom Out (-)**.
     - Tombol **Layar Penuh (Fullscreen)**.
   - **Fallback Halus:** Jika file model `assets/pisang-klik.glb` belum diletakkan di folder, ditampilkan kartu preview produk dengan petunjuk penambahan file dan tombol **"Cek Ulang Ketersediaan File"**.

4. **FAQ Section (Interactive Accordion):**
   - 6 pertanyaan resmi dari PRD dengan jawaban terstruktur dan akurat:
     1. *Apa itu Pisang Klik?*
     2. *Apa saja varian rasa yang tersedia?*
     3. *Bagaimana cara melakukan pemesanan?*
     4. *Apakah tersedia pickup dan delivery?*
     5. *Bagaimana proses pembayaran?*
     6. *Bagaimana cara menghubungi admin?*
   - Indikator buka/tutup dinamis (`bi-plus-lg` / `bi-dash-lg`) dengan animasi GSAP yang halus.

5. **Footer Profesional (DESERVE-Inspired 4-Column Grid):**
   - **Kolom 1:** Logo, filosofi brand, dan quality pill badges (*100% Pisang Pilihan*, *Goreng Fresh Dadakan*).
   - **Kolom 2:** Navigasi cepat ke seluruh section halaman.
   - **Kolom 3:** Informasi area layanan, kemudahan *Self-Pickup* (Bebas Ongkir), dan *Delivery*.
   - **Kolom 4:** Kartu kontak interaktif Instagram (**@pisangklik**) dan WhatsApp resmi (**+62 857-0947-9848**).
   - Baris copyright resmi dan catatan alur pemesanan.

6. **Keranjang & WhatsApp Checkout:**
   - Keranjang belanja interaktif berbasis session (tambah produk, ubah jumlah, hapus item, hitung total).
   - Formulir checkout: Nama, Nomor WhatsApp, Pilihan Pickup/Delivery (dengan animasi buka/tutup input alamat), dan Catatan pesanan.
   - Checkout langsung membuka WhatsApp dengan format pesan rapi:
     ```
     HALO ADMIN PISANG KLIK!
     Saya ingin melakukan pemesanan.
     ... (data pelanggan & detail pesanan) ...
     ```

---

## 📁 Struktur File Proyek

```
pisang-klik/
│
├── index.html              ← Halaman utama single-page
│
├── css/
│   └── style.css           ← Desain responsif lengkap (Design system v3.0)
│
├── js/
│   ├── config.js           ← Konfigurasi brand, kontak WA, paket harga, & topping
│   ├── products.js         ← Render katalog menu kartu produk
│   ├── cart.js             ← State manajemen keranjang belanja
│   ├── whatsapp.js         ← Validasi formulir & generator pesan WhatsApp
│   ├── studio.js           ← 4-Tahap animasi racik pisang & SoundEngine
│   └── animations.js       ← Lenis smooth scroll, GSAP ScrollTrigger, 3D viewer, & FAQ
│
├── assets/
│   ├── logo.png            ← Logo brand resmi Pisang Klik
│   ├── kliko.png           ← Maskot Kliko
│   ├── produk-cokelat.jpg  ← Foto produk Chocolate
│   ├── produk-stroberi.jpg ← Foto produk Strawberry
│   ├── produk-matcha.jpg   ← Foto produk Matcha
│   ├── kemasan.jpg         ← Foto kemasan box packaging
│   └── pisang-klik.glb     ← [OPSIONAL] Model 3D format GLB
│
└── README.md               ← Dokumentasi ini
```

---

## 📦 Panduan Menambahkan Model 3D (`.glb`)

1. Siapkan file model 3D pisang dalam format **GLB** (binary glTF) yang telah dioptimasi.
2. Beri nama file: `pisang-klik.glb`.
3. Letakkan file tersebut di dalam folder `assets/`, sehingga jalurnya menjadi:
   ```
   pisang-klik/assets/pisang-klik.glb
   ```
4. Buka kembali website di browser &mdash; komponen Google `<model-viewer>` akan otomatis mendeteksi ketersediaan file dan langsung menampilkan model 3D yang dapat diputar 360 derajat!

---

## 🌐 Cara Menjalankan & Testing Secara Lokal

Karena website menggunakan `<model-viewer>` dan script ES modules, disarankan dijalankan melalui local HTTP server:

```powershell
# Menggunakan Python
cd "c:\Coding\Kuliah\Pisang-Klik Workspace\pisang-klik"
python -m http.server 8000
```
Buka browser dan akses: `http://localhost:8000`

---

## 🚀 Panduan Deployment ke GitHub Pages

1. Inisialisasi git repository di folder `pisang-klik/` atau upload seluruh isi folder ke repository GitHub kamu.
2. Masuk ke tab **Settings** di repository GitHub &rarr; pilih menu **Pages**.
3. Di bagian **Build and deployment** &rarr; pilih branch `main` (atau `master`) dan folder `/ (root)`.
4. Klik **Save**. Dalam 1–2 menit, website Pisang Klik akan live di URL:  
   `https://<username>.github.io/<nama-repo>/`

---

*© 2026 Pisang Klik &bull; SNACK &amp; TECH &bull; All rights reserved.*
