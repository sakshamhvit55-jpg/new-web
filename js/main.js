// ============================================================
//  ABHA LIFESTYLE — Main Website JS
// ============================================================

// ===== DEFAULT PRODUCTS (Abha Lifestyle) =====
const DEFAULT_PRODUCTS = [
  { id:1,  name:"Banarasi Silk Saree",       category:"Saree",        price:4499,  originalPrice:6999,  emoji:"🥻", badge:"hot",   rating:4.9, reviews:89,  desc:"Handwoven Banarasi pure silk saree with zari border aur pallu. Wedding aur special occasions ke liye perfect.",         sizes:["S","M","L","XL"],      colors:["#8B0000","#FF8C00","#006400","#800080"], bg:"linear-gradient(135deg,#fce3e8,#f9b0c0)" },
  { id:2,  name:"Ladies Cotton Kurti",        category:"Kurti",        price:699,   originalPrice:1200,  emoji:"👕", badge:"sale",  rating:4.5, reviews:312, desc:"Daily wear comfortable cotton kurti with hand block print. Light fabric, perfect for summer.",                          sizes:["XS","S","M","L","XL","XXL"], colors:["#FF8C00","#3CB371","#1E90FF","#FF69B4"], bg:"linear-gradient(135deg,#fce8d3,#f9d4b0)" },
  { id:3,  name:"Designer Silk Kurti",        category:"Silk Kurti",   price:1299,  originalPrice:2100,  emoji:"🎀", badge:"new",   rating:4.7, reviews:156, desc:"Premium silk kurti with embroidery work. Party aur occasion wear ke liye best choice.",                               sizes:["XS","S","M","L","XL"],      colors:["#800080","#8B0000","#DAA520","#20B2AA"], bg:"linear-gradient(135deg,#f5e3fc,#e0b0f5)" },
  { id:4,  name:"Anarkali Salwar Suit",       category:"Salwar Suit",  price:2199,  originalPrice:3500,  emoji:"✨", badge:"trend", rating:4.6, reviews:203, desc:"Gorgeous flared Anarkali suit with dupatta. Embroidery work ke saath ek shahi look.",                                 sizes:["XS","S","M","L","XL"],      colors:["#4B0082","#B22222","#228B22","#FF8C00"], bg:"linear-gradient(135deg,#e3f5e8,#bcefd1)" },
  { id:5,  name:"Bridal Lehenga Choli",       category:"Lehenga",      price:8999,  originalPrice:14000, emoji:"👗", badge:"hot",   rating:4.9, reviews:67,  desc:"Stunning bridal lehenga with heavy zardozi embroidery, mirror work aur sequins. Ek perfect wedding look.",           sizes:["S","M","L"],              colors:["#DC143C","#FFD700","#800080","#FF69B4"], bg:"linear-gradient(135deg,#fff0e3,#ffd090)" },
  { id:6,  name:"Georgette Printed Saree",    category:"Saree",        price:1899,  originalPrice:2800,  emoji:"🌸", badge:"sale",  rating:4.4, reviews:178, desc:"Light georgette fabric saree with floral print. Office aur casual outings ke liye comfortable choice.",              sizes:["Free Size"],              colors:["#FF69B4","#9370DB","#20B2AA","#FF8C00"], bg:"linear-gradient(135deg,#fce3e8,#f9b0c0)" },
  { id:7,  name:"Cotton Churidar Legging",    category:"Legging",      price:349,   originalPrice:599,   emoji:"🩱", badge:"sale",  rating:4.3, reviews:445, desc:"Stretchable cotton churidar legging. Kurti ke saath perfect pairing. Comfortable aur durable.",                     sizes:["XS","S","M","L","XL","XXL"], colors:["#000000","#2F4F4F","#8B0000","#4B0082"], bg:"linear-gradient(135deg,#ede3fc,#d4bef5)" },
  { id:8,  name:"Block Print Cotton Kurti",   category:"Printed Kurti",price:849,   originalPrice:1400,  emoji:"🎨", badge:"new",   rating:4.6, reviews:234, desc:"Handmade Rajasthani block print kurti. Eco-friendly natural dyes. Unique aur stylish design.",                      sizes:["XS","S","M","L","XL"],      colors:["#FF8C00","#008B8B","#8B0000","#2E8B57"], bg:"linear-gradient(135deg,#e8f5fc,#a8d8f0)" },
  { id:9,  name:"Straight Cut Kurti Set",     category:"Kurti",        price:1199,  originalPrice:1800,  emoji:"👔", badge:"new",   rating:4.5, reviews:167, desc:"Straight cut kurti with palazzo set. Office se party tak — ek hi outfit mein dono looks.",                          sizes:["S","M","L","XL","XXL"],    colors:["#4B0082","#2F4F4F","#8B4513","#DAA520"], bg:"linear-gradient(135deg,#fce8d3,#f9d4b0)" },
  { id:10, name:"Silk Saree with Blouse",     category:"Silk Kurti",   price:3499,  originalPrice:5500,  emoji:"🥻", badge:"hot",   rating:4.8, reviews:112, desc:"Pure Kanjivaram silk saree with matching blouse piece. Zari border ke saath traditional aur elegant look.",         sizes:["Free Size"],              colors:["#8B0000","#800080","#006400","#8B4513"], bg:"linear-gradient(135deg,#fce3e8,#f9b0c0)" },
  { id:11, name:"Rayon Kurti with Dupatta",   category:"Kurti",        price:799,   originalPrice:1299,  emoji:"🌺", badge:"sale",  rating:4.4, reviews:289, desc:"Soft rayon kurti with matching dupatta. Eid aur festivals ke liye perfect choice.",                                sizes:["XS","S","M","L","XL"],      colors:["#FF1493","#DAA520","#483D8B","#20B2AA"], bg:"linear-gradient(135deg,#fce8d3,#f9d4b0)" },
  { id:12, name:"Velvet Legging (Pack of 2)", category:"Legging",      price:499,   originalPrice:899,   emoji:"🖤", badge:"trend", rating:4.5, reviews:356, desc:"Premium velvet legging jo soft aur warm hai. Winter special. Pack of 2 mein zyada savings.",                        sizes:["S","M","L","XL","XXL"],    colors:["#000000","#800000","#003366","#2F4F4F"], bg:"linear-gradient(135deg,#ede3fc,#d4bef5)" },
];

// ===== STATE =====
let products   = JSON.parse(localStorage.getItem('abhaProducts')) || DEFAULT_PRODUCTS;
let cart       = JSON.parse(localStorage.getItem('abhaCart'))     || [];
let wishlist   = JSON.parse(localStorage.getItem('abhaWishlist')) || [];
let activeFilter = 'all';
let searchQuery  = '';
let currentProdId = null;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  // Preloader
  setTimeout(() => document.getElementById('preloader')?.classList.add('hide'), 2000);

  syncProductsFromAdmin();
  renderProducts();
  renderNewArrivals();
  updateCartBadge();
  updateCartUI();
  startCountdown();
  initScrollEvents();
});

// Keep website in sync with admin panel changes
function syncProductsFromAdmin() {
  const adminProds = localStorage.getItem('ifProducts');
  if (adminProds) {
    try { products = JSON.parse(adminProds); } catch(e) {}
  }
}

// ===== RENDER PRODUCTS =====
function renderProducts(filter = activeFilter, query = searchQuery) {
  const grid = document.getElementById('prodGrid');
  if (!grid) return;

  let list = [...products];
  if (filter !== 'all') list = list.filter(p => p.category === filter);
  if (query) {
    const q = query.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
  }

  if (list.length === 0) {
    grid.innerHTML = `<div class="no-products"><div class="e">🔍</div><h3>Koi product nahi mila</h3><p>Dusra search karein</p></div>`;
    return;
  }

  grid.innerHTML = list.map(p => productCard(p)).join('');
}

function productCard(p) {
  const disc = p.originalPrice ? Math.round((1 - p.price / p.originalPrice) * 100) : 0;
  const isW  = wishlist.includes(p.id);
  const stars = '★'.repeat(Math.floor(p.rating)) + (p.rating % 1 >= 0.5 ? '★' : '☆');
  const bgClass = getBgClass(p.category);

  return `
    <div class="prod-card" onclick="openProdModal(${p.id})">
      <div class="prod-img ${bgClass}">
        ${p.badge ? `<span class="prod-badge badge-${p.badge}">${badgeLabel(p.badge)}</span>` : ''}
        <button class="prod-wish ${isW?'wishlisted':''}" onclick="event.stopPropagation();toggleWish(${p.id},this)">${isW?'❤️':'🤍'}</button>
        <span>${p.emoji}</span>
        <div class="prod-overlay">
          <button class="ovl-btn ovl-cart" onclick="event.stopPropagation();addToCart(${p.id})">🛒 Cart</button>
          <button class="ovl-btn ovl-view" onclick="event.stopPropagation();openProdModal(${p.id})">👁️ View</button>
        </div>
      </div>
      <div class="prod-info">
        <div class="prod-cat">${p.category}</div>
        <div class="prod-name">${p.name}</div>
        <div class="prod-stars">${stars} <span>(${p.reviews})</span></div>
        <div class="prod-price">
          <span class="price-now">₹${p.price.toLocaleString('en-IN')}</span>
          ${p.originalPrice ? `<span class="price-was">₹${p.originalPrice.toLocaleString('en-IN')}</span>` : ''}
          ${disc > 0 ? `<span class="price-pct">${disc}% OFF</span>` : ''}
        </div>
      </div>
    </div>`;
}

function getBgClass(cat) {
  const map = { 'Kurti':'prod-img-kurti','Silk Kurti':'prod-img-silk','Printed Kurti':'prod-img-default','Saree':'prod-img-saree','Legging':'prod-img-legging','Salwar Suit':'prod-img-salwar','Lehenga':'prod-img-lehenga' };
  return map[cat] || 'prod-img-default';
}

function badgeLabel(b) {
  return { new:'NEW', sale:'SALE', hot:'🔥 HOT', trend:'TRENDING' }[b] || b.toUpperCase();
}

// ===== NEW ARRIVALS =====
function renderNewArrivals() {
  const grid = document.getElementById('newArrivalsGrid');
  if (!grid) return;
  const recent = [...products].slice(-4).reverse();
  grid.innerHTML = recent.map(p => {
    const bgClass = getBgClass(p.category);
    return `
      <div class="arrival-mini" onclick="openProdModal(${p.id})">
        <div class="arrival-mini-img ${bgClass}">${p.emoji}</div>
        <div class="arrival-mini-info">
          <div class="cat">${p.category}</div>
          <h4>${p.name}</h4>
          <div class="pr">₹${p.price.toLocaleString('en-IN')}</div>
        </div>
      </div>`;
  }).join('');
}

// ===== FILTER =====
function filterProducts(cat, btnEl) {
  activeFilter = cat;
  document.querySelectorAll('.filt-btn').forEach(b => b.classList.remove('active'));
  if (btnEl) btnEl.classList.add('active');
  else {
    document.querySelectorAll('.filt-btn').forEach(b => {
      if (b.textContent.trim() === cat || (cat === 'all' && b.textContent.trim() === 'Sab')) b.classList.add('active');
    });
  }
  renderProducts();
  smoothTo('products-sec');
}

// ===== SEARCH =====
function handleSearch(val) {
  searchQuery = val;
  renderProducts(activeFilter, val);
}

// ===== WISHLIST =====
function toggleWish(id, btn) {
  const idx = wishlist.indexOf(id);
  if (idx === -1) {
    wishlist.push(id);
    btn.innerHTML = '❤️'; btn.classList.add('wishlisted');
    toast('Wishlist mein add ho gaya ❤️', 's');
  } else {
    wishlist.splice(idx, 1);
    btn.innerHTML = '🤍'; btn.classList.remove('wishlisted');
    toast('Wishlist se remove ho gaya', 'i');
  }
  localStorage.setItem('abhaWishlist', JSON.stringify(wishlist));
}

function toggleWishlistPanel() { toast('Wishlist feature coming soon!', 'i'); }

// ===== CART =====
function addToCart(id, qty = 1) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  const ex = cart.find(i => i.id === id);
  if (ex) ex.qty += qty;
  else cart.push({ ...p, qty });
  saveCart();
  updateCartBadge();
  updateCartUI();
  toast(`${p.name} cart mein add ho gaya! 🛒`, 's');
}

function removeFromCart(id) {
  cart = cart.filter(i => i.id !== id);
  saveCart(); updateCartBadge(); updateCartUI();
}

function changeQty(id, d) {
  const item = cart.find(i => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + d);
  saveCart(); updateCartUI();
}

function saveCart() { localStorage.setItem('abhaCart', JSON.stringify(cart)); }

function updateCartBadge() {
  const total = cart.reduce((s,i) => s + i.qty, 0);
  const badge = document.getElementById('cartBadge');
  if (badge) { badge.textContent = total; badge.style.display = total ? 'flex' : 'none'; }
}

function updateCartUI() {
  const body  = document.getElementById('cartBody');
  const ctxt  = document.getElementById('cartCountTxt');
  const sub   = document.getElementById('cartSubtotal');
  const tot   = document.getElementById('cartTotal');
  if (!body) return;

  const count = cart.reduce((s,i) => s + i.qty, 0);
  const total = cart.reduce((s,i) => s + i.price * i.qty, 0);
  if (ctxt) ctxt.textContent = `${count} item${count !== 1 ? 's' : ''}`;
  if (sub)  sub.textContent  = `₹${total.toLocaleString('en-IN')}`;
  if (tot)  tot.textContent  = `₹${total.toLocaleString('en-IN')}`;

  if (cart.length === 0) {
    body.innerHTML = `<div class="cart-empty-state"><div class="e">🛒</div><h4>Cart Khaali Hai</h4><p>Kuch products add karein</p></div>`;
    return;
  }

  body.innerHTML = cart.map(item => `
    <div class="cart-item">
      <div class="ci-img">${item.emoji}</div>
      <div class="ci-details">
        <h4>${item.name}</h4>
        <div class="ci-cat">${item.category}</div>
        <div class="ci-row">
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeQty(${item.id},-1)">−</button>
            <span class="qty-val">${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${item.id},1)">+</button>
          </div>
          <span class="ci-price">₹${(item.price*item.qty).toLocaleString('en-IN')}</span>
        </div>
      </div>
      <button class="ci-rm" onclick="removeFromCart(${item.id})">✕</button>
    </div>`).join('');
}

function openCart()  { document.getElementById('cartSidebar')?.classList.add('open'); document.getElementById('cartOverlay')?.classList.add('open'); document.body.style.overflow='hidden'; }
function closeCart() { document.getElementById('cartSidebar')?.classList.remove('open'); document.getElementById('cartOverlay')?.classList.remove('open'); document.body.style.overflow=''; }

function checkout() {
  if (!cart.length) { toast('Cart khaali hai! Pehle products add karein', 'e'); return; }
  cart = []; saveCart(); updateCartBadge(); updateCartUI(); closeCart();
  toast('Shukriya! Aapka order place ho gaya hai 🎉 Abha Lifestyle se contact karein: +91 98111 43255', 's');
}

// ===== PRODUCT MODAL =====
function openProdModal(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  currentProdId = id;

  const disc = p.originalPrice ? Math.round((1-p.price/p.originalPrice)*100) : 0;
  const bgClass = getBgClass(p.category);

  const imgArea = document.getElementById('modalImg');
  if (imgArea) { imgArea.className = `modal-img-area ${bgClass}`; imgArea.textContent = p.emoji; }

  setText('modalCat',  p.category);
  setText('modalName', p.name);
  setText('modalDesc', p.desc || 'High quality Indian ethnic wear.');
  setText('modalNow',  '₹' + p.price.toLocaleString('en-IN'));
  setText('modalWas',  p.originalPrice ? '₹' + p.originalPrice.toLocaleString('en-IN') : '');
  setText('modalPct',  disc > 0 ? disc + '% OFF' : '');

  const sizesEl = document.getElementById('modalSizes');
  if (sizesEl && p.sizes) {
    sizesEl.innerHTML = p.sizes.map((s,i) => `<button class="sz-btn${i===0?' active':''}" onclick="selectSz(this)">${s}</button>`).join('');
  }

  const colorsEl = document.getElementById('modalColors');
  if (colorsEl && p.colors) {
    colorsEl.innerHTML = p.colors.map((c,i) => `<button class="clr-btn${i===0?' active':''}" style="background:${c}" onclick="selectClr(this)"></button>`).join('');
  }

  const wBtn = document.getElementById('modalWishBtn');
  if (wBtn) wBtn.innerHTML = wishlist.includes(id) ? '❤️' : '🤍';

  document.getElementById('modalOverlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() { document.getElementById('modalOverlay')?.classList.remove('open'); document.body.style.overflow=''; }
function selectSz(btn)  { btn.closest('.size-row')?.querySelectorAll('.sz-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); }
function selectClr(btn) { btn.closest('.color-row')?.querySelectorAll('.clr-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); }

function addToCartFromModal() {
  if (currentProdId) addToCart(currentProdId);
  closeModal();
}

function modalToggleWish() {
  const btn = document.getElementById('modalWishBtn');
  const idx = wishlist.indexOf(currentProdId);
  if (idx === -1) { wishlist.push(currentProdId); if (btn) btn.innerHTML='❤️'; toast('Wishlist mein add ho gaya ❤️','s'); }
  else { wishlist.splice(idx,1); if (btn) btn.innerHTML='🤍'; toast('Wishlist se remove ho gaya','i'); }
  localStorage.setItem('abhaWishlist', JSON.stringify(wishlist));
}

// ===== COUNTDOWN =====
function startCountdown() {
  const end = new Date(); end.setHours(end.getHours()+23,end.getMinutes()+59,end.getSeconds()+59);
  function tick() {
    const diff = end - new Date();
    if (diff <= 0) return;
    setText('cdH', pad(Math.floor(diff/3600000)));
    setText('cdM', pad(Math.floor((diff%3600000)/60000)));
    setText('cdS', pad(Math.floor((diff%60000)/1000)));
  }
  tick(); setInterval(tick, 1000);
}

// ===== SCROLL =====
function initScrollEvents() {
  const btt = document.getElementById('btt');
  window.addEventListener('scroll', () => {
    if (btt) btt.classList.toggle('show', window.scrollY > 500);
  });
}

// ===== NEWSLETTER =====
function subscribeNewsletter() {
  const inp = document.getElementById('nlEmail');
  if (!inp?.value || !inp.value.includes('@')) { toast('Sahi email address dalein!', 'e'); return; }
  toast('Subscribe ho gaye! Shukriya 🎉', 's');
  inp.value = '';
}

// ===== MOBILE MENU =====
function toggleMobileMenu() {
  document.getElementById('mobileMenu')?.classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobileMenu')?.classList.remove('open');
}

// ===== TOAST =====
function toast(msg, type = 'i') {
  const wrap = document.getElementById('toastWrap');
  if (!wrap) return;
  const icon = {s:'✅',e:'❌',i:'ℹ️'}[type] || 'ℹ️';
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  wrap.appendChild(t);
  setTimeout(() => t.remove(), 3800);
}

// ===== HELPERS =====
function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function pad(n) { return String(n).padStart(2,'0'); }
function smoothTo(id) {
  const el = document.getElementById(id);
  if (el) { setTimeout(() => el.scrollIntoView({behavior:'smooth', block:'start'}), 100); }
}
