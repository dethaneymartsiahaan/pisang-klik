/* ================================================================
   PISANG KLIK — DATA PRODUK & RENDER MENU INTERAKTIF
   ================================================================ */

const PRODUCTS = [
  {
    id: 'cokelat',
    cartToppingId: 'chocolate',
    name: 'Pisang Klik Chocolate',
    badgeLabel: 'Best Seller',
    flavorTag: 'Chocolate Drizzle',
    tagStyle: 'background:#FDF0E6; color:#6B3A2A;',
    image: 'assets/produk-cokelat.jpg',
    fallbackImage: 'assets/EditPisangC.webp',
    description: 'Dark chocolate premium, manis gurih, bikin nagih!',
    sizes: [
      { pkgId: 'small', qty: 2, label: '2 pcs', price: 5000 },
      { pkgId: 'large', qty: 5, label: '5 pcs', price: 10000 }
    ]
  },
  {
    id: 'stroberi',
    cartToppingId: 'strawberry',
    name: 'Pisang Klik Strawberry',
    badgeLabel: 'Fan Fave',
    flavorTag: 'Strawberry Drizzle',
    tagStyle: 'background:#FDE8F1; color:#C2185B;',
    image: 'assets/produk-stroberi.jpg',
    fallbackImage: 'assets/EditPisangS.webp',
    description: 'Saus strawberry segar, warna cantik, rasa juicy!',
    sizes: [
      { pkgId: 'small', qty: 2, label: '2 pcs', price: 5000 },
      { pkgId: 'large', qty: 5, label: '5 pcs', price: 10000 }
    ]
  },
  {
    id: 'matcha',
    cartToppingId: 'matcha',
    name: 'Pisang Klik Matcha',
    badgeLabel: 'New Vibes',
    flavorTag: 'Matcha Drizzle',
    tagStyle: 'background:#E8F5E9; color:#2E7D32;',
    image: 'assets/produk-matcha.jpg',
    fallbackImage: 'assets/EditPisangM.webp',
    description: 'Matcha premium + choco chips, paduan unik memanjakan!',
    sizes: [
      { pkgId: 'small', qty: 2, label: '2 pcs', price: 5000 },
      { pkgId: 'large', qty: 5, label: '5 pcs', price: 10000 }
    ]
  }
];

function renderProductCards() {
  const grid = document.getElementById('product-grid');
  if (!grid) return;

  grid.innerHTML = PRODUCTS.map((product) => {
    const defaultSize = product.sizes[1]; // Default 5 pcs (bisa diklik ganti ke 2 pcs)
    return `
      <article class="product-card" role="listitem" data-product-id="${product.id}" data-selected-pkg="${defaultSize.pkgId}">
        <span class="product-card__badge">${product.badgeLabel}</span>
        <div class="product-card__img-wrap">
          <img
            src="${product.image}"
            alt="${product.name}"
            class="product-card__img"
            loading="lazy"
            onerror="if(this.src.indexOf('${product.fallbackImage}')===-1){this.src='${product.fallbackImage}';}"
          />
        </div>

        <div class="product-card__body">

          <h3 class="product-card__name">${product.name}</h3>
          <p class="product-card__desc">${product.description}</p>

          <!-- Pilihan Porsi Interaktif (2 pcs / 5 pcs) -->
          <div class="product-card__pricing" role="radiogroup" aria-label="Pilih porsi ${product.name}">
            ${product.sizes.map((size) => {
      const isSelected = size.pkgId === defaultSize.pkgId;
      return `
                <button
                  type="button"
                  class="price-tier ${isSelected ? 'active' : ''}"
                  data-pkg-id="${size.pkgId}"
                  data-label="${size.label}"
                  role="radio"
                  aria-checked="${isSelected ? 'true' : 'false'}"
                  onclick="selectMenuTier(this, '${size.pkgId}', '${size.label}')"
                >
                  <div class="price-tier__top">
                    <span class="price-tier__qty">
                      <i class="bi bi-box-seam" aria-hidden="true"></i> ${size.label}
                    </span>
                    ${size.pkgId === 'large' ? '<span class="price-tier__hemat">Hemat</span>' : ''}
                  </div>
                  <span class="price-tier__price">${formatRupiah(size.price)}</span>
                </button>
              `;
    }).join('')}
          </div>

          <!-- Tombol Langsung Tambah ke Keranjang -->
          <button
            type="button"
            class="product-card__add-btn btn-add-cart"
            onclick="addMenuProductToCart(this, '${product.cartToppingId}', '${product.name}')"
          >
            <i class="bi bi-bag-plus" aria-hidden="true"></i>
            <span class="btn-add-cart__text">Tambah ke Keranjang (${defaultSize.label})</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

function selectMenuTier(btn, pkgId, sizeLabel) {
  const card = btn.closest('.product-card');
  if (!card) return;

  card.querySelectorAll('.price-tier').forEach((el) => {
    el.classList.remove('active');
    el.setAttribute('aria-checked', 'false');
  });

  btn.classList.add('active');
  btn.setAttribute('aria-checked', 'true');
  card.setAttribute('data-selected-pkg', pkgId);

  const btnText = card.querySelector('.btn-add-cart__text');
  if (btnText) {
    btnText.textContent = `Tambah ke Keranjang (${sizeLabel})`;
  }
}

function addMenuProductToCart(btn, toppingId, productName) {
  const card = btn.closest('.product-card');
  const pkgId = card ? card.getAttribute('data-selected-pkg') : 'large';
  const pkg = typeof getPackageById === 'function' ? getPackageById(pkgId) : null;

  if (typeof SoundEngine !== 'undefined' && SoundEngine.playPop) {
    SoundEngine.playPop();
  }

  if (typeof addItemToCart === 'function') {
    addItemToCart(toppingId, pkgId, 1);
  }

  const labelInfo = pkg ? pkg.label : (pkgId === 'small' ? '2 pcs' : '5 pcs');
  if (typeof showToast === 'function') {
    showToast(`${productName} (${labelInfo}) ditambahkan ke keranjang!`);
  }

  // Umpan balik interaktif 1.2 detik
  const icon = btn.querySelector('i');
  const textEl = btn.querySelector('.btn-add-cart__text');
  const prevText = textEl ? textEl.textContent : `Tambah ke Keranjang (${labelInfo})`;

  btn.classList.add('is-added');
  if (icon) icon.className = 'bi bi-check2';
  if (textEl) textEl.textContent = 'Ditambahkan';

  clearTimeout(btn._addedTimer);
  btn._addedTimer = setTimeout(() => {
    btn.classList.remove('is-added');
    if (icon) icon.className = 'bi bi-bag-plus';
    if (textEl) textEl.textContent = prevText;
  }, 1200);
}

document.addEventListener('DOMContentLoaded', renderProductCards);