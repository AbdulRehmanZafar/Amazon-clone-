// ======================= Product data =======================
const PRODUCTS = [
  { id: 'p1', title: 'Wireless Noise-Cancelling Headphones, Over-Ear', category: 'Electronics', price: 79.99, oldPrice: 129.99, rating: 4.5, reviews: 3021, emoji: '🎧', gradient: 'linear-gradient(135deg,#f3e0ff,#ddb3ff)', badge: 'Deal' },
  { id: 'p2', title: 'Mechanical Keyboard, RGB Backlit, 87-Key', category: 'Electronics', price: 45.5, oldPrice: null, rating: 4.3, reviews: 1290, emoji: '⌨️', gradient: 'linear-gradient(135deg,#e0f2ff,#b3dcff)' },
  { id: 'p3', title: '4K Ultra HD Smart Monitor, 27-inch', category: 'Electronics', price: 219.0, oldPrice: 279.0, rating: 4.6, reviews: 872, emoji: '🖥️', gradient: 'linear-gradient(135deg,#eaffea,#c8ffc8)', badge: 'Best Seller' },
  { id: 'p4', title: 'Wireless Ergonomic Mouse', category: 'Electronics', price: 19.99, oldPrice: null, rating: 4.2, reviews: 5410, emoji: '🖱️', gradient: 'linear-gradient(135deg,#fff0e0,#ffd9b3)' },
  { id: 'p5', title: 'Smart Watch, Fitness &amp; Heart Rate Tracker', category: 'Electronics', price: 59.99, oldPrice: 89.99, rating: 4.1, reviews: 2140, emoji: '⌚', gradient: 'linear-gradient(135deg,#f0ffe0,#d9ffb3)' },

  { id: 'p6', title: 'Ceramic Pour-Over Coffee Maker Set', category: 'Home', price: 34.99, oldPrice: null, rating: 4.7, reviews: 640, emoji: '☕', gradient: 'linear-gradient(135deg,#e0fff5,#b3ffe4)' },
  { id: 'p7', title: 'Self-Watering Ceramic Planter, Set of 3', category: 'Home', price: 28.5, oldPrice: 39.99, rating: 4.4, reviews: 980, emoji: '🪴', gradient: 'linear-gradient(135deg,#fff8e0,#ffe9b3)', badge: 'Deal' },
  { id: 'p8', title: 'Soy Wax Scented Candle, 3-Pack', category: 'Home', price: 16.99, oldPrice: null, rating: 4.6, reviews: 1523, emoji: '🕯️', gradient: 'linear-gradient(135deg,#ffe0e8,#ffb3c6)' },
  { id: 'p9', title: 'Mid-Century Accent Chair', category: 'Home', price: 189.0, oldPrice: 249.0, rating: 4.5, reviews: 312, emoji: '🛋️', gradient: 'linear-gradient(135deg,#e0e8ff,#b3c6ff)' },
  { id: 'p10', title: 'Stainless Steel Kitchen Knife Set', category: 'Home', price: 42.0, oldPrice: null, rating: 4.8, reviews: 2760, emoji: '🔪', gradient: 'linear-gradient(135deg,#f0f0f0,#dcdcdc)' },

  { id: 'p11', title: "Men's Running Shoes, Lightweight", category: 'Fashion', price: 54.99, oldPrice: 74.99, rating: 4.3, reviews: 4102, emoji: '👟', gradient: 'linear-gradient(135deg,#ffe0f0,#ffb3d9)', badge: 'Deal' },
  { id: 'p12', title: 'Canvas Everyday Backpack', category: 'Fashion', price: 32.99, oldPrice: null, rating: 4.5, reviews: 1870, emoji: '🎒', gradient: 'linear-gradient(135deg,#e0f0ff,#b3d9ff)' },
  { id: 'p13', title: 'Polarized Sunglasses, UV Protection', category: 'Fashion', price: 21.99, oldPrice: 29.99, rating: 4.2, reviews: 960, emoji: '🕶️', gradient: 'linear-gradient(135deg,#fff0f5,#ffd9e8)' },
  { id: 'p14', title: 'Classic Leather Analog Watch', category: 'Fashion', price: 68.0, oldPrice: null, rating: 4.4, reviews: 730, emoji: '⌚', gradient: 'linear-gradient(135deg,#f0ffe0,#d9ffb3)' },

  { id: 'p15', title: '2-Person Camping Tent, Waterproof', category: 'Sports', price: 89.99, oldPrice: 119.99, rating: 4.6, reviews: 540, emoji: '⛺', gradient: 'linear-gradient(135deg,#e8ffe0,#c6ffb3)', badge: 'Deal' },
  { id: 'p16', title: 'Waterproof Hiking Boots', category: 'Sports', price: 74.5, oldPrice: null, rating: 4.5, reviews: 1120, emoji: '🥾', gradient: 'linear-gradient(135deg,#e0fffa,#b3ffee)' },
  { id: 'p17', title: 'Official Size Basketball', category: 'Sports', price: 24.99, oldPrice: null, rating: 4.7, reviews: 2210, emoji: '🏀', gradient: 'linear-gradient(135deg,#fff5e0,#ffe0b3)' },
  { id: 'p18', title: 'Mountain Bike Helmet, Adjustable Fit', category: 'Sports', price: 38.0, oldPrice: 49.0, rating: 4.4, reviews: 690, emoji: '🚴', gradient: 'linear-gradient(135deg,#f0e0ff,#d9b3ff)' },
];

// ======================= State =======================
let cart = JSON.parse(localStorage.getItem('amazin-cart') || '{}'); // { productId: quantity }
let activeCategory = 'all';
let searchQuery = '';

function saveCart() {
  localStorage.setItem('amazin-cart', JSON.stringify(cart));
}

function formatPrice(num) {
  return num.toFixed(2);
}

function starString(rating) {
  const full = Math.round(rating * 2) / 2;
  let str = '';
  for (let i = 1; i <= 5; i++) {
    if (full >= i) str += '★';
    else if (full >= i - 0.5) str += '⯨';
    else str += '☆';
  }
  return str;
}

// ======================= Rendering products =======================
const productGrid = document.getElementById('product-grid');

function renderProducts() {
  const query = searchQuery.trim().toLowerCase();
  const filtered = PRODUCTS.filter((p) => {
    const matchesCategory = activeCategory === 'all' || p.category === activeCategory;
    const matchesQuery = !query || p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  if (filtered.length === 0) {
    productGrid.innerHTML = '<div class="empty-state">No products match your search.</div>';
    return;
  }

  productGrid.innerHTML = filtered.map((p) => `
    <div class="product-card" data-id="${p.id}">
      ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
      <div class="product-art" style="background:${p.gradient}">${p.emoji}</div>
      <p class="product-title">${p.title}</p>
      <div class="product-rating">
        <span class="stars">${starString(p.rating)}</span>
        <span>${p.reviews.toLocaleString()}</span>
      </div>
      <div class="product-price">${formatPrice(p.price).split('.')[0]}<span class="cents">${formatPrice(p.price).split('.')[1]}</span></div>
      ${p.oldPrice ? `<div class="product-old-price">List: $${formatPrice(p.oldPrice)}</div>` : ''}
      <div class="product-prime"><span>✓ prime</span> FREE delivery</div>
      <button class="add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
    </div>
  `).join('');
}

// ======================= Cart logic =======================
const cartCountEl = document.getElementById('cart-count');
const cartItemsEl = document.getElementById('cart-items');
const cartSubtotalEl = document.getElementById('cart-subtotal');
const checkoutBtn = document.getElementById('checkout-btn');

function cartTotalItems() {
  return Object.values(cart).reduce((sum, qty) => sum + qty, 0);
}

function cartSubtotal() {
  return Object.entries(cart).reduce((sum, [id, qty]) => {
    const product = PRODUCTS.find((p) => p.id === id);
    return product ? sum + product.price * qty : sum;
  }, 0);
}

function renderCart() {
  cartCountEl.textContent = cartTotalItems();

  const entries = Object.entries(cart).filter(([, qty]) => qty > 0);

  if (entries.length === 0) {
    cartItemsEl.innerHTML = '<div class="cart-empty">Your cart is empty.<br>Find something you love!</div>';
    checkoutBtn.disabled = true;
  } else {
    cartItemsEl.innerHTML = entries.map(([id, qty]) => {
      const product = PRODUCTS.find((p) => p.id === id);
      if (!product) return '';
      return `
        <div class="cart-item" data-id="${id}">
          <div class="cart-item-art" style="background:${product.gradient}">${product.emoji}</div>
          <div>
            <p class="cart-item-title">${product.title}</p>
            <div class="cart-item-price">$${formatPrice(product.price)}</div>
            <div class="cart-item-controls">
              <button class="qty-btn" data-action="decrease" data-id="${id}">&minus;</button>
              <span class="qty-value">${qty}</span>
              <button class="qty-btn" data-action="increase" data-id="${id}">&plus;</button>
            </div>
          </div>
          <button class="remove-item" data-id="${id}">Remove</button>
        </div>
      `;
    }).join('');
    checkoutBtn.disabled = false;
  }

  cartSubtotalEl.textContent = `$${formatPrice(cartSubtotal())}`;
  saveCart();
}

function addToCart(id, btn) {
  cart[id] = (cart[id] || 0) + 1;
  renderCart();
  showToast('Added to cart');
  if (btn) {
    btn.textContent = 'Added ✓';
    btn.classList.add('added');
    setTimeout(() => {
      btn.textContent = 'Add to Cart';
      btn.classList.remove('added');
    }, 1200);
  }
}

function changeQty(id, delta) {
  if (!cart[id]) return;
  cart[id] += delta;
  if (cart[id] <= 0) delete cart[id];
  renderCart();
}

function removeFromCart(id) {
  delete cart[id];
  renderCart();
}

// ======================= Cart drawer open/close =======================
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');

function openCart() {
  cartDrawer.classList.add('open');
  cartOverlay.classList.add('open');
}

function closeCart() {
  cartDrawer.classList.remove('open');
  cartOverlay.classList.remove('open');
}

document.getElementById('cart-open-btn').addEventListener('click', openCart);
document.getElementById('cart-close-btn').addEventListener('click', closeCart);
cartOverlay.addEventListener('click', closeCart);

// ======================= Toast =======================
const toastEl = document.getElementById('toast');
let toastTimeout;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('show');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toastEl.classList.remove('show'), 1800);
}

// ======================= Event delegation =======================
productGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('.add-to-cart-btn');
  if (btn) {
    addToCart(btn.dataset.id, btn);
  }
});

cartItemsEl.addEventListener('click', (e) => {
  const qtyBtn = e.target.closest('.qty-btn');
  const removeBtn = e.target.closest('.remove-item');
  if (qtyBtn) {
    const delta = qtyBtn.dataset.action === 'increase' ? 1 : -1;
    changeQty(qtyBtn.dataset.id, delta);
  } else if (removeBtn) {
    removeFromCart(removeBtn.dataset.id);
  }
});

checkoutBtn.addEventListener('click', () => {
  if (checkoutBtn.disabled) return;
  const total = formatPrice(cartSubtotal());
  alert(`Order placed! Your total was $${total}.\n\n(This is a demo clone — no real purchase was made.)`);
  cart = {};
  renderCart();
  closeCart();
});

// ======================= Search =======================
const searchForm = document.getElementById('search-form');
const searchInput = document.getElementById('search-input');

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  searchQuery = searchInput.value;
  renderProducts();
});

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  renderProducts();
});

// ======================= Category filter chips =======================
const filterBar = document.getElementById('filter-bar');
filterBar.addEventListener('click', (e) => {
  const chip = e.target.closest('.filter-chip');
  if (!chip) return;
  activeCategory = chip.dataset.category;
  document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
  chip.classList.add('active');
  renderProducts();
});

// ======================= Deal thumbnails jump to category =======================
document.querySelectorAll('.deal-card-footer').forEach((footer) => {
  footer.addEventListener('click', () => {
    const map = {
      'Shop electronics': 'Electronics',
      'Shop home & kitchen': 'Home',
      'Shop fashion': 'Fashion',
      'Shop sports & outdoors': 'Sports',
    };
    const category = map[footer.textContent.trim()] || 'all';
    activeCategory = category;
    document.querySelectorAll('.filter-chip').forEach((c) => {
      c.classList.toggle('active', c.dataset.category === category);
    });
    renderProducts();
    document.getElementById('product-grid').scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ======================= Hero carousel =======================
const heroTrack = document.getElementById('hero-track');
const heroDotsContainer = document.getElementById('hero-dots');
const slideCount = heroTrack.children.length;
let currentSlide = 0;
let autoplayInterval;

for (let i = 0; i < slideCount; i++) {
  const dot = document.createElement('button');
  dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
  dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
  dot.addEventListener('click', () => goToSlide(i));
  heroDotsContainer.appendChild(dot);
}

function goToSlide(index) {
  currentSlide = (index + slideCount) % slideCount;
  heroTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
  document.querySelectorAll('.hero-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentSlide);
  });
}

function startAutoplay() {
  autoplayInterval = setInterval(() => goToSlide(currentSlide + 1), 5000);
}

function stopAutoplay() {
  clearInterval(autoplayInterval);
}

document.getElementById('hero-prev').addEventListener('click', () => {
  goToSlide(currentSlide - 1);
  stopAutoplay();
  startAutoplay();
});

document.getElementById('hero-next').addEventListener('click', () => {
  goToSlide(currentSlide + 1);
  stopAutoplay();
  startAutoplay();
});

startAutoplay();

// ======================= Back to top =======================
document.getElementById('back-to-top').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ======================= Init =======================
renderProducts();
renderCart();
