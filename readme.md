# 🍌 PISANG KLIK - Interactive F&B Web Storefront

Website etalase interaktif untuk UMKM kuliner **Pisang Klik** dengan pratinjau produk 3D, simulasi kustomisasi racikan, sistem checkout tanpa database via WhatsApp, dan asisten virtual berbasis AI.

## 📋 Deskripsi Project

**PISANG KLIK** adalah platform etalase digital modern untuk usaha kuliner pisang krispi lumer dengan varian rasa cokelat, stroberi, dan matcha. Website ini menyediakan katalog menu dengan pilihan paket porsi, simulasi peracikan saus dan *topping* (*Studio Racik*), pratinjau model 3D 360°, serta layanan asisten pelanggan otomatis **Kliko AI** yang terintegrasi langsung dengan pemesanan WhatsApp tanpa memerlukan database tradisional.

### Core Features
- ✅ Pratinjau produk 3D interaktif (`.glb`) dengan rotasi 360° & kontrol *zoom*
- ✅ Studio Racik dengan animasi penyajian bertahap & efek suara sintetis
- ✅ Asisten virtual **Kliko AI** berbasis Google Gemini API (Serverless)
- ✅ Katalog menu dengan pilihan porsi (Paket Mini 2 pcs & Paket Hemat 5 pcs)
- ✅ Keranjang belanja interaktif dengan penyimpanan otomatis (`localStorage`)
- ✅ Checkout otomatis terformat ke WhatsApp (QRIS, COD, SeaBank)
- ✅ Pengaturan opsi pengiriman area kampus Indralaya
- ✅ Responsive design (mobile-friendly) dengan *sticky header* efek *backdrop blur*
- ✅ UI/UX modern dengan tema *Snack & Tech* dan maskot brand **Kliko**

## 🎨 Brand Identity

### Visual Identity
- **Color Palette**: Banana Yellow (`#FACC15`), Tosca (`#14B8A6`), Warm Brown (`#451A03`), Cream (`#FFFBEB`)
- **Typography**: 
  - Headings: Poppins / Fredoka (Bold & Playful — *Modern F&B*)
  - Body: Plus Jakarta Sans / Inter (Clean & Readable)
- **Aesthetic**: *Snack & Tech* modern dengan karakter maskot **Kliko** (kacamata VR & kursor QR)

### Tagline
*"Crispy Outside, Melty Inside."* — Click It, Crunch It, Love It! (*SNACK & TECH - since 2026*)

## 📁 Struktur Folder

```text
pisang-klik/
│
├── index.html                  (Beranda - Etalase utama, Studio Racik, 3D Viewer, FAQ)
│
├── css/
│   └── style.css               (Stylesheet lengkap dengan CSS variables & animasi UI)
│
├── js/
│   ├── config.js               (Konfigurasi endpoint API & pengaturan aplikasi)
│   ├── products.js             (Database katalog varian rasa & paket porsi)
│   ├── studio.js               (Logika kontrol tahapan kustomisasi Studio Racik)
│   ├── animations.js           (Animasi penyajian SVG & Web Audio API sound effects)
│   ├── cart.js                 (Manajemen keranjang belanja & localStorage)
│   ├── whatsapp.js             (Generator format pesan checkout WhatsApp)
│   └── chatbot.js              (Antarmuka & logika klien Kliko AI Assistant)
│
├── netlify/
│   └── functions/
│       └── chat.js             (Serverless function untuk koneksi Google Gemini API)
│
├── assets/
│   ├── pisang-klik.glb         (Model 3D produk pisang krispi)
│   ├── kliko.png               (Maskot utama brand Kliko)
│   ├── KlikoLambaiTangan.png  (Ilustrasi maskot untuk bagian About Us)
│   ├── kemasan.jpg             (Foto kemasan produk kraft box)
│   ├── logo.png                (Logo resmi Pisang Klik)
│   └── produk-*.jpg            (Foto katalog varian: cokelat, matcha, stroberi)
│
└── README.md                   (Dokumentasi ini)
```

## 🚀 Cara Menggunakan

### 1. Setup Awal (Lokal)
- Untuk menjalankan tampilan statis saja, buka `index.html` melalui Live Server (`localhost:5500`) di browser modern.
- Untuk menjalankan fitur chatbot **Kliko AI** secara penuh di lokal, jalankan melalui Netlify CLI:
  ```bash
  netlify dev
  ```

### 2. Konfigurasi API Key (Serverless)
Untuk mengaktifkan **Kliko AI Assistant** pada deployment Netlify, tambahkan variabel lingkungan di dashboard Netlify (**Site configuration** -> **Environment variables**):
- **Key**: `GEMINI_API_KEY` (mendukung rotasi multi-key `GEMINI_API_KEY2`, dst.)
- **Value**: API Key dari Google AI Studio

### 3. Flow Pengguna
1. **Eksplorasi Produk** - Pelanggan melihat pratinjau produk 3D 360° dan membaca informasi brand.
2. **Simulasi Studio Racik** - Pelanggan mencoba meracik varian saus dan *topping* secara interaktif.
3. **Pilih Menu & Porsi** - Pelanggan memilih varian rasa (Cokelat, Stroberi, Matcha) dan ukuran paket (2 pcs atau 5 pcs).
4. **Konsultasi Kliko AI** - Pelanggan menanyakan rekomendasi rasa, harga, atau ongkir lewat widget chat Kliko AI.
5. **Checkout WhatsApp** - Pelanggan mengisi nama, alamat pengiriman area Indralaya, dan metode pembayaran (QRIS/COD/SeaBank), lalu diarahkan otomatis ke WhatsApp admin.

## 🔧 Tech Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla ES6+)
- **3D Rendering**: Google `<model-viewer>` (WebGL / `.glb`)
- **Audio Synthesis**: Web Audio API (efek suara interaktif tanpa file audio eksternal)
- **Backend / Serverless**: Netlify Functions (Node.js)
- **Artificial Intelligence**: Google Gemini API (`gemini-2.5-flash`)
- **Storage**: LocalStorage (Browser)
- **Deployment**: Netlify (`pisangkklik.netlify.app`)

## 📄 File Descriptions

### HTML & Serverless

| File | Deskripsi |
|------|-----------|
| `index.html` | Single-page storefront berisi Hero section, About Us, Menu, Studio Racik, 3D Viewer, FAQ, Modal Keranjang, dan Widget Kliko AI |
| `netlify/functions/chat.js` | Fungsi serverless backend untuk meneruskan prompt pelanggan ke Google Gemini API secara aman tanpa mengekspos API Key di sisi klien |

### CSS

**`css/style.css`** - Stylesheet utama yang mencakup:
- CSS Variables untuk palet warna brand (`#FACC15`, `#14B8A6`, `#451A03`, `#FFFBEB`)
- Layout responsif menggunakan CSS Grid dan Flexbox
- Sticky navigation bar dengan efek *glassmorphism / backdrop-filter*
- Animasi transisi kartu produk, tombol interaktif, dan tahapan Studio Racik
- Styling modal keranjang belanja dan jendela floating chatbot Kliko AI

### JavaScript

**`js/products.js` & `js/cart.js`** - Katalog & manajemen keranjang:
```javascript
- Data katalog varian rasa (Cokelat, Stroberi, Matcha) & harga paket (2 pcs / 5 pcs)
- Penambahan, pengurangan kuantitas, dan penghapusan item keranjang
- Kalkulasi subtotal otomatis & sinkronisasi ke browser LocalStorage
```

**`js/studio.js` & `js/animations.js`** - Simulasi racik & efek audio:
```javascript
- Stepper navigasi 4 tahap penyajian (Pisang Crispy -> Saus -> Topping -> Siap Saji)
- Mode putar otomatis (Play) dan ulangi (Replay)
- Web Audio API generator untuk suara renyah (crunch), kucuran saus (drizzle), dan taburan (sprinkles)
```

**`js/whatsapp.js` & `js/chatbot.js`** - Integrasi checkout & AI:
```javascript
- Validasi data pengiriman Indralaya & metode pembayaran (QRIS, COD, SeaBank)
- Encoding format pesan struk pesanan otomatis ke URL WhatsApp API
- Pengelolaan riwayat percakapan klien dan pengiriman request ke /.netlify/functions/chat
```

## 🎯 Fitur Utama

### 1. Interactive 3D Product Viewer
- Menggunakan komponen resmi Google `<model-viewer>` untuk merender aset `assets/pisang-klik.glb`.
- Mendukung rotasi bebas 360° menggunakan *mouse drag* maupun sentuhan layar HP (*touch gesture*).
- Dilengkapi kontrol *zoom* serta tombol **Reset Sudut Pandang** untuk mengembalikan posisi kamera ke sudut awal.

### 2. Studio Racik (Multi-Stage Food Assembly)
Simulasi interaktif sebelum pelanggan memutuskan membeli:
1. **Tahap 1 — Pisang Crispy:** Penyajian pisang goreng krispi keemasan di atas piring saji.
2. **Tahap 2 — Kucuran Saus:** Pemilihan varian saus lumer (*Chocolate*, *Strawberry*, atau *Matcha*) dengan animasi aliran visual.
3. **Tahap 3 — Taburan Topping:** Penambahan *dark choco chips*, *white chips*, atau *cookie crumbs*.
4. **Tahap 4 — Siap Saji:** Tampilan akhir produk lengkap dengan tombol pintasan **"Masukkan ke Keranjang"**.

### 3. Kliko AI Assistant
- Asisten virtual dengan persona ramah sesuai karakter maskot **Kliko**.
- Dibekali *system prompt* khusus berisi daftar menu, harga paket, metode pembayaran, dan area pengantaran Indralaya.
- Arsitektur *serverless* memastikan API Key Google Gemini tersimpan aman di server Netlify.

### 4. Database-Free WhatsApp Checkout
- Menghilangkan hambatan pembuatan akun (*zero-friction checkout*) bagi pelanggan UMKM.
- Format pesan WhatsApp otomatis memuat rincian varian, jumlah porsi, total harga, metode bayar (**QRIS**, **COD**, atau **SeaBank**), dan titik antar.

## 💾 Data Structure

### Cart Item Object (`localStorage`)
```javascript
{
  id: "cokelat-5pcs",
  name: "Pisang Klik Cokelat Lumer",
  size: "Paket Hemat (5 pcs)",
  price: 10000,
  quantity: 2,
  image: "assets/produk-cokelat.jpg"
}
```

### Chat Payload (`/.netlify/functions/chat`)
```javascript
{
  message: "Varian rasa apa yang paling best seller dan berapa harganya?",
  history: [
    { role: "user", text: "Halo Kliko!" },
    { role: "model", text: "Halo Kak! Selamat datang di Pisang Klik..." }
  ]
}
```

## 🎨 Customization

### Ubah Color Palette
Edit `:root` di `css/style.css`:
```css
:root {
    --primary: #FACC15;      /* Banana Yellow */
    --secondary: #14B8A6;    /* Tosca Accent */
    --dark: #451A03;         /* Warm Brown */
    --light: #FFFBEB;        /* Cream Background */
}
```

### Ubah Nomor WhatsApp Admin & Ongkir
Edit konfigurasi di `js/config.js` atau `js/whatsapp.js`:
```javascript
const STORE_CONFIG = {
    whatsappNumber: "628XXXXXXXXXX",
    deliveryAreas: ["Indralaya Utara", "Indralaya Mulya", "Timbangan", "Gerbang Unsri"]
};
```

## 🔒 Data Privacy & Security

- **API Key Protection**: Seluruh pemanggilan Google Gemini API diproses melalui `netlify/functions/chat.js` menggunakan *Environment Variables* sehingga tidak pernah terekspos di kode frontend.
- **Client-Side Storage**: Data keranjang belanja disimpan secara lokal di browser pengguna (`localStorage`) tanpa mengumpulkan data pribadi sensitif di server eksternal.

## 📱 Browser Support

- ✅ Chrome 90+ (Direkomendasikan untuk WebGL 3D & Web Audio API)
- ✅ Firefox 88+
- ✅ Safari 14+ (iOS & macOS)
- ✅ Edge 90+

## 🚀 Deployment

### Deploy ke Netlify (Direkomendasikan)
1. Push repositori proyek ke GitHub.
2. Hubungkan repositori ke dashboard **Netlify**.
3. Tambahkan `GEMINI_API_KEY` pada menu **Environment Variables**.
4. Deploy situs (otomatis mendeteksi folder `netlify/functions` untuk backend chatbot).

## 🐛 Known Limitations

1. Riwayat percakapan **Kliko AI** dan keranjang belanja akan ter-reset jika pengguna membersihkan *cache/storage* browser.
2. Perenderan model 3D `.glb` memerlukan dukungan WebGL aktif pada perangkat pengguna.
3. Konfirmasi pembayaran QRIS dan pengiriman diproses secara manual oleh admin melalui WhatsApp.

## 📝 Saran Improvement

Untuk pengembangan tahap berikutnya:
1. [ ] Integrasi *payment gateway* otomatis (QRIS dinamis dengan verifikasi status bayar)
2. [ ] Dashboard admin ringan untuk mengelola stok harian & rekap pesanan masuk
3. [ ] Fitur ulasan dan galeri testimoni pelanggan
4. [ ] Dukungan PWA (*Progressive Web App*) agar dapat diinstal di layar utama HP pelanggan
5. [ ] Tracking estimasi waktu pengantaran kurir area Indralaya

## 📞 Support

### Contact Information
- **Website**: [pisangkklik.netlify.app](https://pisangkklik.netlify.app)
- **Area Layanan**: Indralaya & Sekitar Kampus Universitas Sriwijaya (UNSRI)

## 📄 License

Project ini dikembangkan sebagai proyek kewirausahaan berbasis teknologi (*Technopreneurship*) dan portofolio pengembangan web. Bebas digunakan untuk keperluan pembelajaran dan referensi.

## 🙏 Credits

- **Design System**: *Snack & Tech* Modern F&B Aesthetic
- **3D Rendering**: Google `<model-viewer>` Web Component
- **AI Engine**: Google Gemini API
- **Hosting & Serverless**: Netlify

## 🆕 Changelog

### v1.2.0 (Latest)
- ✨ **NEW**: Integrasi **Kliko AI Assistant** menggunakan Google Gemini API & Netlify Serverless Functions
- ✨ **NEW**: Fitur **Studio Racik** dengan 4 tahap simulasi visual dan efek suara Web Audio API
- 🛒 **IMPROVED**: Checkout WhatsApp dengan dukungan pilihan pembayaran QRIS, COD, dan SeaBank

### v1.1.0
- ✨ **NEW**: Penambahan pratinjau produk 3D interaktif (`pisang-klik.glb`)
- 🎨 **IMPROVED**: Penambahan pilihan paket porsi (Mini 2 pcs & Hemat 5 pcs) pada katalog menu

### v1.0.0
- Initial release etalase statis Pisang Klik

---

**PISANG KLIK © 2026**  
*Crispy Outside, Melty Inside.*