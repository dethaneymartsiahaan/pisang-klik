/**
 * PISANG KLIK — CART.JS v2.0
 * Cart items: { cartId, toppingId, packageId, qty }
 */

let cart = [];   // Array of cart items

// ——— Add item ———
function addItemToCart(toppingId, packageId, qty = 1) {
  const existing = cart.find(i => i.toppingId === toppingId && i.packageId === packageId);
  if (existing) {
    existing.qty += qty;
  } else {
    const topping = getToppingById(toppingId);
    const pkg     = getPackageById(packageId);
    if (!topping || !pkg) return;
    cart.push({
      cartId: toppingId + "-" + packageId + "-" + Date.now(),
      toppingId,
      packageId,
      qty,
    });
  }
  renderCart();
  updateCartBadge();
}

// ——— Remove item ———
function removeCartItem(cartId) {
  cart = cart.filter(i => i.cartId !== cartId);
  renderCart();
  updateCartBadge();
}

// ——— Update qty ———
function updateCartItemQty(cartId, delta) {
  const item = cart.find(i => i.cartId === cartId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter(i => i.cartId !== cartId);
  renderCart();
  updateCartBadge();
}

// ——— Totals ———
function getCartTotal() {
  return cart.reduce((sum, item) => {
    const pkg = getPackageById(item.packageId);
    return sum + (pkg ? pkg.price * item.qty : 0);
  }, 0);
}

function getCartItemCount() {
  return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ——— Render cart ———
function renderCart() {
  const cartList    = document.getElementById("cart-list");
  const cartEmpty   = document.getElementById("cart-empty");
  const cartSummary = document.getElementById("cart-summary");
  const totalEl     = document.getElementById("cart-total");
  const checkoutBtn = document.getElementById("btn-checkout");

  if (!cart.length) {
    if (cartEmpty)   cartEmpty.style.display   = "flex";
    if (cartList)    cartList.innerHTML = "";
    if (cartSummary) cartSummary.style.display  = "none";
    if (checkoutBtn) checkoutBtn.disabled        = true;
    return;
  }

  if (cartEmpty)   cartEmpty.style.display   = "none";
  if (cartSummary) cartSummary.style.display  = "block";
  if (checkoutBtn) checkoutBtn.disabled        = false;

  if (cartList) {
    cartList.innerHTML = cart.map(item => {
      const topping = getToppingById(item.toppingId);
      const pkg     = getPackageById(item.packageId);
      if (!topping || !pkg) return "";
      const sub = formatRupiah(pkg.price * item.qty);
      return `
      <div class="cart-row" data-cart-id="${item.cartId}">
        <img src="${topping.image}" alt="${topping.name}" class="cart-row__img"
          onerror="this.src='assets/logo.png'; this.style.objectFit='contain';" />
        <div class="cart-row__info">
          <p class="cart-row__name">${topping.name} Drizzle</p>
          <p class="cart-row__price">${pkg.label} · ${formatRupiah(pkg.price)}</p>
        </div>
        <div class="cart-row__controls">
          <button class="cart-qty-btn" onclick="updateCartItemQty('${item.cartId}',-1)" aria-label="Kurangi">
            <i class="bi bi-dash"></i>
          </button>
          <span class="cart-qty-num">${item.qty}</span>
          <button class="cart-qty-btn" onclick="updateCartItemQty('${item.cartId}',1)" aria-label="Tambah">
            <i class="bi bi-plus"></i>
          </button>
        </div>
        <div class="cart-row__sub">${sub}</div>
        <button class="cart-row__remove" onclick="removeCartItem('${item.cartId}')" aria-label="Hapus">
          <i class="bi bi-x-lg"></i>
        </button>
      </div>`;
    }).join("");
  }

  if (totalEl) totalEl.textContent = formatRupiah(getCartTotal());
}

// ——— Badge ———
function updateCartBadge() {
  const badge = document.getElementById("cart-badge");
  const count = getCartItemCount();
  if (badge) {
    badge.textContent = count;
    badge.style.display = count > 0 ? "flex" : "none";
  }
}

// ——— Toast ———
function showToast(message, type = "success") {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    document.body.appendChild(toast);
  }
  toast.innerHTML = `<i class="bi bi-check-circle-fill"></i> ${message}`;
  if (type === "warn") toast.innerHTML = `<i class="bi bi-exclamation-triangle-fill"></i> ${message}`;
  toast.className = "toast toast--" + type + " toast--show";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("toast--show"), 2800);
}

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  updateCartBadge();
});
