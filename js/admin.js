// ============================================================
//  ABHA LIFESTYLE — ADMIN PANEL (Complete Order Management)
// ============================================================

// ===== DEFAULT DATA =====
const DEFAULT_PRODUCTS = [
  { id: 1, name: "Banarasi Silk Saree", category: "Saree", price: 4500, originalPrice: 6000, emoji: "🥻", badge: "hot", rating: 4.8, reviews: 234, description: "Handwoven Banarasi silk saree with gold zari work.", sizes: ["S","M","L","XL"], colors: ["#8B0000","#FF8C00","#006400"], stock: 15 },
  { id: 2, name: "Anarkali Suit Set",   category: "Salwar Kameez", price: 2800, originalPrice: 3500, emoji: "👗", badge: "new", rating: 4.6, reviews: 156, description: "Gorgeous flared Anarkali suit with embroidery.",         sizes: ["XS","S","M","L","XL"], colors: ["#4B0082","#B22222","#228B22"], stock: 22 },
  { id: 3, name: "Bridal Lehenga Choli",category: "Lehenga",       price: 12000,originalPrice:18000, emoji: "👰", badge: "sale",rating: 4.9, reviews: 89,  description: "Stunning bridal lehenga with heavy embroidery.",          sizes: ["S","M","L"], colors: ["#DC143C","#FFD700","#800080"], stock: 8  },
  { id: 4, name: "Men's Kurta Pajama",  category: "Kurta",          price: 1800, originalPrice: 2200, emoji: "👘", badge: "new", rating: 4.5, reviews: 312, description: "Premium cotton kurta pajama set for men.",               sizes: ["S","M","L","XL","XXL"], colors: ["#2F4F4F","#8B4513","#000080"], stock: 30 },
  { id: 5, name: "Designer Dupatta",    category: "Dupatta",        price: 950,  originalPrice: 1400, emoji: "🧣", badge: "sale",rating: 4.3, reviews: 198, description: "Pure georgette dupatta with heavy border.",               sizes: ["Free Size"], colors: ["#FF69B4","#9370DB","#20B2AA"], stock: 3  },
  { id: 6, name: "Sharara Set",         category: "Sharara",        price: 3200, originalPrice: 4000, emoji: "✨", badge: "hot", rating: 4.7, reviews: 143, description: "Trendy sharara set with crop top.",                      sizes: ["XS","S","M","L","XL"], colors: ["#FF1493","#DAA520","#483D8B"], stock: 18 },
  { id: 7, name: "Cotton Kurti",        category: "Kurti",          price: 799,  originalPrice: 1200, emoji: "👕", badge: "sale",rating: 4.4, reviews: 567, description: "Casual daily wear cotton kurti.",                        sizes: ["XS","S","M","L","XL","XXL"], colors: ["#FF8C00","#3CB371","#1E90FF"], stock: 45 },
  { id: 8, name: "Sherwani Set",        category: "Sherwani",       price: 8500, originalPrice:12000, emoji: "🤵", badge: "hot", rating: 4.8, reviews: 76,  description: "Royal embroidered sherwani with churidar.",              sizes: ["S","M","L","XL","XXL"], colors: ["#8B0000","#000000","#2F4F4F"], stock: 10 },
];

const DEFAULT_ORDERS = [
  { id: "ORD-1001", customerId: 1, customerName: "Priya Sharma",   phone: "9876543210", email: "priya@gmail.com",   address: "12, Lajpat Nagar, Delhi",     product: "Banarasi Silk Saree",  productId: 1, qty: 1, size: "M",  color: "#8B0000", amount: 4500,  paymentMethod: "UPI",  paymentStatus: "paid",    orderStatus: "delivered",  orderDate: "2026-06-15", deliveryDate: "2026-06-18", notes: "" },
  { id: "ORD-1002", customerId: 2, customerName: "Rahul Gupta",    phone: "9812345678", email: "rahul@gmail.com",   address: "45, Andheri West, Mumbai",    product: "Sherwani Set",          productId: 8, qty: 1, size: "L",  color: "#8B0000", amount: 8500,  paymentMethod: "Card", paymentStatus: "paid",    orderStatus: "shipped",    orderDate: "2026-06-18", deliveryDate: "2026-06-22", notes: "Gift wrap requested" },
  { id: "ORD-1003", customerId: 3, customerName: "Anjali Singh",   phone: "9999888877", email: "anjali@gmail.com",  address: "8, Vaishali Nagar, Jaipur",   product: "Bridal Lehenga Choli", productId: 3, qty: 1, size: "S",  color: "#DC143C", amount: 12000, paymentMethod: "COD",  paymentStatus: "pending", orderStatus: "confirmed",  orderDate: "2026-06-19", deliveryDate: "2026-06-25", notes: "Required before 25 June" },
  { id: "ORD-1004", customerId: 4, customerName: "Vikram Patel",   phone: "9765432109", email: "vikram@gmail.com",  address: "33, Navrangpura, Ahmedabad",  product: "Men's Kurta Pajama",   productId: 4, qty: 2, size: "XL", color: "#2F4F4F", amount: 3600,  paymentMethod: "UPI",  paymentStatus: "paid",    orderStatus: "delivered",  orderDate: "2026-06-14", deliveryDate: "2026-06-17", notes: "" },
  { id: "ORD-1005", customerId: 5, customerName: "Neha Malhotra",  phone: "9811122233", email: "neha@gmail.com",    address: "21, Sector 18, Noida",        product: "Anarkali Suit Set",    productId: 2, qty: 1, size: "M",  color: "#4B0082", amount: 2800,  paymentMethod: "Card", paymentStatus: "refunded",orderStatus: "cancelled",  orderDate: "2026-06-13", deliveryDate: null,         notes: "Size did not fit" },
  { id: "ORD-1006", customerId: 6, customerName: "Sunita Devi",    phone: "9700011122", email: "sunita@gmail.com",  address: "5, Hazratganj, Lucknow",      product: "Sharara Set",          productId: 6, qty: 1, size: "L",  color: "#FF1493", amount: 3200,  paymentMethod: "COD",  paymentStatus: "pending", orderStatus: "pending",    orderDate: "2026-06-20", deliveryDate: "2026-06-26", notes: "Urgent delivery required" },
  { id: "ORD-1007", customerId: 7, customerName: "Kavita Joshi",   phone: "9988776655", email: "kavita@gmail.com",  address: "14, Koregaon Park, Pune",     product: "Cotton Kurti",         productId: 7, qty: 3, size: "M",  color: "#FF8C00", amount: 2397,  paymentMethod: "UPI",  paymentStatus: "paid",    orderStatus: "processing", orderDate: "2026-06-20", deliveryDate: "2026-06-24", notes: "" },
  { id: "ORD-1008", customerId: 8, customerName: "Mohit Sharma",   phone: "9654321098", email: "mohit@gmail.com",   address: "77, Malviya Nagar, Delhi",    product: "Sherwani Set",         productId: 8, qty: 1, size: "M",  color: "#000000", amount: 8500,  paymentMethod: "Card", paymentStatus: "paid",    orderStatus: "confirmed",  orderDate: "2026-06-21", deliveryDate: "2026-06-27", notes: "" },
  { id: "ORD-1009", customerId: 1, customerName: "Priya Sharma",   phone: "9876543210", email: "priya@gmail.com",   address: "12, Lajpat Nagar, Delhi",     product: "Designer Dupatta",     productId: 5, qty: 2, size: "Free Size", color: "#FF69B4", amount: 1900, paymentMethod: "UPI", paymentStatus: "paid", orderStatus: "shipped", orderDate: "2026-06-20", deliveryDate: "2026-06-23", notes: "" },
  { id: "ORD-1010", customerId: 9, customerName: "Deepika Rao",    phone: "9123456789", email: "deepika@gmail.com", address: "3, JP Nagar, Bangalore",      product: "Bridal Lehenga Choli", productId: 3, qty: 1, size: "M",  color: "#FFD700", amount: 12000, paymentMethod: "Card", paymentStatus: "paid", orderStatus: "pending", orderDate: "2026-06-21", deliveryDate: "2026-06-28", notes: "Wedding date July 2" },
];

const DEFAULT_RETURNS = [
  { id: "RET-001", orderId: "ORD-1005", customerName: "Neha Malhotra", phone: "9811122233", product: "Anarkali Suit Set", reason: "size", reasonDetail: "Size M was too large", requestDate: "2026-06-16", status: "approved", refundAmount: 2800, refundMethod: "Card" },
  { id: "RET-002", orderId: "ORD-1001", customerName: "Priya Sharma",  phone: "9876543210", product: "Banarasi Silk Saree", reason: "quality", reasonDetail: "Colour was slightly different from the photo", requestDate: "2026-06-20", status: "pending", refundAmount: 4500, refundMethod: "UPI" },
];

const CLOTHING_EMOJIS = ['👗','👘','🥻','👙','👚','👕','👔','🩱','🩲','🩳','👖','🧣','🧤','🧢','👒','🎩','💍','👜','👛','👝','🎀','✨','👰','🤵','🥿','👠','👡','👢','🧥','🥾'];
const CATEGORIES = ['Saree','Salwar Kameez','Lehenga','Kurta','Kurti','Sharara','Sherwani','Dupatta','Anarkali','Other'];

// ===== STATE =====
let products  = JSON.parse(localStorage.getItem('ifProducts'))  || JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
let orders    = JSON.parse(localStorage.getItem('ifOrders'))    || JSON.parse(JSON.stringify(DEFAULT_ORDERS));
let returns   = JSON.parse(localStorage.getItem('ifReturns'))   || JSON.parse(JSON.stringify(DEFAULT_RETURNS));
let editingProductId = null;
let viewingOrderId   = null;
let selectedEmoji    = '👗';
let orderFilter      = 'all';
let orderSearch      = '';
let productSearch    = '';
let productCatFilter = 'all';

// ===== SAVE =====
const save = () => {
  localStorage.setItem('ifProducts', JSON.stringify(products));
  localStorage.setItem('ifOrders',   JSON.stringify(orders));
  localStorage.setItem('ifReturns',  JSON.stringify(returns));
};

// ===== NAVIGATION =====
function showSection(name, el) {
  document.querySelectorAll('.page-section').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.sidebar-nav a').forEach(a => a.classList.remove('active'));
  const sec = document.getElementById('section-' + name);
  if (sec) sec.classList.add('active');
  if (el) el.classList.add('active');
  const labels = { dashboard:'Dashboard', products:'Products', orders:'Order Management', returns:'Returns & Refunds', customers:'Customers', settings:'Settings' };
  const bc = document.getElementById('breadcrumb');
  if (bc) bc.innerHTML = `Admin / <strong>${labels[name] || name}</strong>`;
  if (name === 'orders')    renderOrdersTable();
  if (name === 'products')  renderProductsTable();
  if (name === 'returns')   renderReturnsTable();
  if (name === 'customers') renderCustomers();
  if (name === 'dashboard') renderDashboard();
}

// ===== DASHBOARD =====
function renderDashboard() {
  const totalRevenue  = orders.filter(o => o.paymentStatus === 'paid').reduce((s,o) => s + o.amount, 0);
  const totalOrders   = orders.length;
  const pendingOrders = orders.filter(o => o.orderStatus === 'pending').length;
  const inStockItems  = products.filter(p => p.stock > 5).length;

  setText('statRevenue',  '₹' + totalRevenue.toLocaleString('en-IN'));
  setText('statOrders',   totalOrders);
  setText('statPending',  pendingOrders);
  setText('statProducts', products.length);

  // Recent orders
  const tbody = document.getElementById('dashRecentOrders');
  if (tbody) {
    tbody.innerHTML = orders.slice().reverse().slice(0,5).map(o => `
      <tr>
        <td><span class="order-id">#${o.id}</span></td>
        <td><strong>${o.customerName}</strong><br><small style="color:#999">${o.phone}</small></td>
        <td>${o.product}</td>
        <td><strong>₹${o.amount.toLocaleString('en-IN')}</strong></td>
        <td>${paymentBadge(o.paymentStatus)}</td>
        <td>${statusBadge(o.orderStatus)}</td>
        <td><button class="action-btn view" onclick="openOrderDetail('${o.id}')">👁️</button></td>
      </tr>`).join('');
  }

  // Low stock
  const lowEl = document.getElementById('dashLowStock');
  if (lowEl) {
    const low = products.filter(p => p.stock <= 5);
    lowEl.innerHTML = low.length === 0
      ? '<p style="color:#aaa;text-align:center;padding:20px">All products are in stock ✅</p>'
      : low.map(p => `
        <div class="low-stock-row">
          <span>${p.emoji} ${p.name}</span>
          <span class="stock-badge ${p.stock === 0 ? 'out' : 'low'}">${p.stock === 0 ? '❌ Out' : `⚠️ ${p.stock} left`}</span>
        </div>`).join('');
  }

  // Returns pending
  const retEl = document.getElementById('dashPendingReturns');
  if (retEl) {
    const pend = returns.filter(r => r.status === 'pending');
    retEl.innerHTML = pend.length === 0
      ? '<p style="color:#aaa;text-align:center;padding:20px">No pending returns ✅</p>'
      : pend.map(r => `
        <div class="low-stock-row">
          <span>🔄 ${r.customerName} — ${r.product}</span>
          <button class="action-btn view" onclick="showSection('returns',null)">View</button>
        </div>`).join('');
  }

  // Monthly chart (simple bar chart)
  renderMiniChart();
}

function renderMiniChart() {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const months = ['Jan','Feb','Mar','Apr','May','Jun'];
  const data   = [18000, 24000, 19000, 32000, 28000, orders.filter(o=>o.paymentStatus==='paid').reduce((s,o)=>s+o.amount,0)];
  const max    = Math.max(...data);
  const W = canvas.width, H = canvas.height;
  const barW = 50, gap = (W - months.length * barW) / (months.length + 1);

  ctx.clearRect(0,0,W,H);

  months.forEach((m, i) => {
    const x   = gap + i * (barW + gap);
    const bh  = ((data[i] / max) * (H - 50));
    const y   = H - bh - 30;
    const isLast = i === months.length - 1;

    const grad = ctx.createLinearGradient(0, y, 0, H - 30);
    grad.addColorStop(0, isLast ? '#b5451b' : '#e8a88a');
    grad.addColorStop(1, isLast ? '#e85d2f' : '#f5d0c0');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(x, y, barW, bh, [6,6,0,0]);
    ctx.fill();

    ctx.fillStyle = '#666';
    ctx.font = '11px Segoe UI';
    ctx.textAlign = 'center';
    ctx.fillText(m, x + barW/2, H - 10);

    if (isLast) {
      ctx.fillStyle = '#b5451b';
      ctx.font = 'bold 11px Segoe UI';
      ctx.fillText('₹' + (data[i]/1000).toFixed(0) + 'K', x + barW/2, y - 6);
    }
  });
}

// ===== ORDERS TABLE =====
function renderOrdersTable() {
  const tbody = document.getElementById('ordersBody');
  if (!tbody) return;

  let filtered = [...orders].reverse();
  if (orderFilter !== 'all') filtered = filtered.filter(o => o.orderStatus === orderFilter);
  if (orderSearch) {
    const q = orderSearch.toLowerCase();
    filtered = filtered.filter(o =>
      o.id.toLowerCase().includes(q) ||
      o.customerName.toLowerCase().includes(q) ||
      o.product.toLowerCase().includes(q) ||
      o.phone.includes(q)
    );
  }

  // Update tab counts
  const statuses = ['pending','confirmed','processing','shipped','delivered','cancelled'];
  statuses.forEach(s => {
    const el = document.getElementById('tab-count-' + s);
    if (el) el.textContent = orders.filter(o => o.orderStatus === s).length;
  });
  const allEl = document.getElementById('tab-count-all');
  if (allEl) allEl.textContent = orders.length;

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:40px;color:#aaa">No orders found 📦</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map(o => `
    <tr>
      <td><span class="order-id">#${o.id}</span><br><small style="color:#aaa">${o.orderDate}</small></td>
      <td>
        <strong>${o.customerName}</strong><br>
        <small style="color:#999">📞 ${o.phone}</small>
      </td>
      <td>
        <span style="font-size:18px">${products.find(p=>p.id===o.productId)?.emoji || '📦'}</span>
        ${o.product}<br>
        <small style="color:#aaa">Size: ${o.size} | Qty: ${o.qty}</small>
      </td>
      <td>
        <strong>₹${o.amount.toLocaleString('en-IN')}</strong><br>
        <small>${o.paymentMethod}</small>
      </td>
      <td>${paymentBadge(o.paymentStatus)}</td>
      <td>
        <select class="status-select" onchange="updateOrderStatus('${o.id}', this.value)" style="border:none;background:transparent;font-weight:700;cursor:pointer;outline:none">
          ${['pending','confirmed','processing','shipped','delivered','cancelled'].map(s =>
            `<option value="${s}" ${o.orderStatus===s?'selected':''}>${statusLabel(s)}</option>`
          ).join('')}
        </select>
      </td>
      <td>${o.deliveryDate || '—'}</td>
      <td>
        <div class="action-btns">
          <button class="action-btn view"   onclick="openOrderDetail('${o.id}')" title="Details">👁️</button>
          <button class="action-btn edit"   onclick="openOrderEdit('${o.id}')"   title="Edit">✏️</button>
          <button class="action-btn delete" onclick="cancelOrder('${o.id}')"     title="Cancel">❌</button>
        </div>
      </td>
    </tr>`).join('');
}

function statusLabel(s) {
  return { pending:'⏳ Pending', confirmed:'✅ Confirmed', processing:'🔄 Processing', shipped:'🚚 Shipped', delivered:'📦 Delivered', cancelled:'❌ Cancelled' }[s] || s;
}

function statusBadge(s) {
  const cls = { pending:'pending', confirmed:'confirmed', processing:'processing', shipped:'shipped', delivered:'delivered', cancelled:'cancelled' };
  return `<span class="status-badge ${cls[s]||''}">${statusLabel(s)}</span>`;
}

function paymentBadge(s) {
  const map = { paid:'💚 Paid', pending:'🟡 Pending', refunded:'🔵 Refunded', failed:'🔴 Failed' };
  const cls = { paid:'pay-paid', pending:'pay-pending', refunded:'pay-refunded', failed:'pay-failed' };
  return `<span class="payment-badge ${cls[s]||''}">${map[s]||s}</span>`;
}

// ===== ORDER STATUS UPDATE =====
function updateOrderStatus(orderId, newStatus) {
  const order = orders.find(o => o.id === orderId);
  if (!order) return;
  order.orderStatus = newStatus;
  if (newStatus === 'delivered' && order.paymentMethod === 'COD') order.paymentStatus = 'paid';
  if (newStatus === 'cancelled') order.paymentStatus = order.paymentStatus === 'paid' ? 'refunded' : 'pending';
  save();
  renderOrdersTable();
  showToast(`Order #${orderId} → ${statusLabel(newStatus)}`, 'success');
}

// ===== ORDER DETAIL MODAL =====
function openOrderDetail(orderId) {
  const o = orders.find(x => x.id === orderId);
  if (!o) return;
  viewingOrderId = orderId;
  const p = products.find(x => x.id === o.productId);

  document.getElementById('detailOrderId').textContent   = '#' + o.id;
  document.getElementById('detailOrderDate').textContent = o.orderDate;
  document.getElementById('detailCustomer').textContent  = o.customerName;
  document.getElementById('detailPhone').textContent     = o.phone;
  document.getElementById('detailEmail').textContent     = o.email;
  document.getElementById('detailAddress').textContent   = o.address;
  document.getElementById('detailProduct').textContent   = `${p?.emoji||'📦'} ${o.product}`;
  document.getElementById('detailSize').textContent      = o.size;
  document.getElementById('detailQty').textContent       = o.qty;
  document.getElementById('detailAmount').textContent    = '₹' + o.amount.toLocaleString('en-IN');
  document.getElementById('detailPayMethod').textContent = o.paymentMethod;
  document.getElementById('detailPayStatus').innerHTML   = paymentBadge(o.paymentStatus);
  document.getElementById('detailOrderStatus').innerHTML = statusBadge(o.orderStatus);
  document.getElementById('detailDelivery').textContent  = o.deliveryDate || 'Not set';
  document.getElementById('detailNotes').textContent     = o.notes || '—';

  // Timeline
  const timeline = ['pending','confirmed','processing','shipped','delivered'];
  const currentIdx = timeline.indexOf(o.orderStatus);
  document.getElementById('orderTimeline').innerHTML = timeline.map((s,i) => `
    <div class="timeline-step ${i <= currentIdx && o.orderStatus !== 'cancelled' ? 'done' : ''} ${s === o.orderStatus && o.orderStatus !== 'cancelled' ? 'current' : ''}">
      <div class="timeline-dot">${i < currentIdx && o.orderStatus !== 'cancelled' ? '✓' : i+1}</div>
      <div class="timeline-label">${statusLabel(s).split(' ')[1]}</div>
    </div>
    ${i < timeline.length-1 ? '<div class="timeline-line '+(i < currentIdx && o.orderStatus !== 'cancelled' ? 'done' : '')+'"></div>' : ''}`).join('');

  if (o.orderStatus === 'cancelled') {
    document.getElementById('orderTimeline').innerHTML += '<div class="timeline-cancelled">❌ Order Cancelled</div>';
  }

  openModal('orderDetailModal');
}

// ===== ORDER EDIT =====
function openOrderEdit(orderId) {
  const o = orders.find(x => x.id === orderId);
  if (!o) return;
  viewingOrderId = orderId;
  document.getElementById('editOrderId').textContent       = '#' + o.id;
  document.getElementById('editCustomerName').value        = o.customerName;
  document.getElementById('editPhone').value               = o.phone;
  document.getElementById('editEmail').value               = o.email;
  document.getElementById('editAddress').value             = o.address;
  document.getElementById('editSize').value                = o.size;
  document.getElementById('editQty').value                 = o.qty;
  document.getElementById('editPayMethod').value           = o.paymentMethod;
  document.getElementById('editPayStatus').value           = o.paymentStatus;
  document.getElementById('editOrderStatus').value         = o.orderStatus;
  document.getElementById('editDeliveryDate').value        = o.deliveryDate || '';
  document.getElementById('editNotes').value               = o.notes || '';
  openModal('orderEditModal');
}

function saveOrderEdit() {
  const o = orders.find(x => x.id === viewingOrderId);
  if (!o) return;
  o.customerName  = document.getElementById('editCustomerName').value;
  o.phone         = document.getElementById('editPhone').value;
  o.email         = document.getElementById('editEmail').value;
  o.address       = document.getElementById('editAddress').value;
  o.size          = document.getElementById('editSize').value;
  o.qty           = parseInt(document.getElementById('editQty').value) || 1;
  o.paymentMethod = document.getElementById('editPayMethod').value;
  o.paymentStatus = document.getElementById('editPayStatus').value;
  o.orderStatus   = document.getElementById('editOrderStatus').value;
  o.deliveryDate  = document.getElementById('editDeliveryDate').value;
  o.notes         = document.getElementById('editNotes').value;
  save();
  closeModal('orderEditModal');
  renderOrdersTable();
  showToast(`Order #${o.id} updated successfully ✅`, 'success');
}

// ===== ADD NEW ORDER =====
function openAddOrderModal() {
  document.getElementById('addOrderForm').reset();
  // Populate product dropdown
  const sel = document.getElementById('newOrderProduct');
  if (sel) {
    sel.innerHTML = products.map(p => `<option value="${p.id}" data-price="${p.price}" data-name="${p.name}">${p.emoji} ${p.name} — ₹${p.price.toLocaleString('en-IN')}</option>`).join('');
  }
  openModal('addOrderModal');
}

function calcNewOrderTotal() {
  const sel   = document.getElementById('newOrderProduct');
  const qty   = parseInt(document.getElementById('newOrderQty').value) || 1;
  const opt   = sel.selectedOptions[0];
  const price = parseInt(opt?.dataset.price || 0);
  document.getElementById('newOrderTotal').textContent = '₹' + (price * qty).toLocaleString('en-IN');
}

function saveNewOrder() {
  const name    = document.getElementById('newOrderName').value.trim();
  const phone   = document.getElementById('newOrderPhone').value.trim();
  const email   = document.getElementById('newOrderEmail').value.trim();
  const address = document.getElementById('newOrderAddress').value.trim();
  const sel     = document.getElementById('newOrderProduct');
  const qty     = parseInt(document.getElementById('newOrderQty').value) || 1;
  const size    = document.getElementById('newOrderSize').value;
  const payM    = document.getElementById('newOrderPayMethod').value;
  const payS    = document.getElementById('newOrderPayStatus').value;
  const notes   = document.getElementById('newOrderNotes').value;
  const delivery= document.getElementById('newOrderDelivery').value;

  if (!name || !phone || !address) {
    showToast('Please fill in name, phone and address.', 'error'); return;
  }

  const pid   = parseInt(sel.value);
  const prod  = products.find(p => p.id === pid);
  const amount= (prod?.price || 0) * qty;
  const newId = 'ORD-' + (1000 + orders.length + 1);

  orders.push({
    id: newId,
    customerId: Date.now(),
    customerName: name,
    phone, email, address,
    product: prod?.name || '—',
    productId: pid,
    qty, size, amount,
    paymentMethod: payM,
    paymentStatus: payS,
    orderStatus: 'pending',
    orderDate: new Date().toISOString().slice(0,10),
    deliveryDate: delivery || null,
    notes,
  });

  // Deduct stock
  if (prod) prod.stock = Math.max(0, prod.stock - qty);

  save();
  closeModal('addOrderModal');
  renderOrdersTable();
  renderDashboard();
  showToast(`New order #${newId} has been added! 🎉`, 'success');
}

// ===== CANCEL ORDER =====
function cancelOrder(orderId) {
  if (!confirm(`Are you sure you want to cancel Order #${orderId}?`)) return;
  const o = orders.find(x => x.id === orderId);
  if (!o || o.orderStatus === 'delivered') {
    showToast('A delivered order cannot be cancelled.', 'error'); return;
  }
  o.orderStatus   = 'cancelled';
  o.paymentStatus = o.paymentStatus === 'paid' ? 'refunded' : o.paymentStatus;
  save();
  renderOrdersTable();
  showToast(`Order #${orderId} has been cancelled`, 'info');
}

// ===== ORDER FILTER TABS =====
function filterOrders(status, el) {
  orderFilter = status;
  document.querySelectorAll('.order-tab').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  renderOrdersTable();
}

function searchOrders(val) {
  orderSearch = val;
  renderOrdersTable();
}

// ===== RETURNS =====
function renderReturnsTable() {
  const tbody = document.getElementById('returnsBody');
  if (!tbody) return;
  const statusMap = { pending:'⏳ Pending', approved:'✅ Approved', rejected:'❌ Rejected', refunded:'💰 Refunded' };
  const reasonMap = { size:'Size issue', quality:'Quality issue', wrong:'Wrong product', damage:'Damaged', other:'Other' };

  tbody.innerHTML = returns.length === 0
    ? `<tr><td colspan="8" style="text-align:center;padding:40px;color:#aaa">No return requests ✅</td></tr>`
    : returns.map(r => `
      <tr>
        <td><span class="order-id">#${r.id}</span></td>
        <td><span class="order-id">#${r.orderId}</span></td>
        <td><strong>${r.customerName}</strong><br><small>${r.phone}</small></td>
        <td>${r.product}</td>
        <td title="${r.reasonDetail}">${reasonMap[r.reason]||r.reason}</td>
        <td><strong>₹${r.refundAmount.toLocaleString('en-IN')}</strong></td>
        <td><span class="status-badge ${r.status}">${statusMap[r.status]||r.status}</span></td>
        <td>
          <div class="action-btns">
            ${r.status === 'pending' ? `
              <button class="action-btn view"   onclick="approveReturn('${r.id}')" title="Approve">✅</button>
              <button class="action-btn delete" onclick="rejectReturn('${r.id}')"  title="Reject">❌</button>
            ` : r.status === 'approved' ? `
              <button class="action-btn view" onclick="processRefund('${r.id}')" title="Process Refund">💰</button>
            ` : '<span style="color:#aaa;font-size:12px">Done</span>'}
          </div>
        </td>
      </tr>`).join('');
}

function approveReturn(id) {
  const r = returns.find(x => x.id === id);
  if (!r) return;
  r.status = 'approved';
  save(); renderReturnsTable();
  showToast(`Return #${id} approved ✅`, 'success');
}

function rejectReturn(id) {
  if (!confirm('Are you sure you want to reject this return?')) return;
  const r = returns.find(x => x.id === id);
  if (!r) return;
  r.status = 'rejected';
  save(); renderReturnsTable();
  showToast(`Return #${id} has been rejected`, 'info');
}

function processRefund(id) {
  const r = returns.find(x => x.id === id);
  if (!r) return;
  r.status = 'refunded';
  const o = orders.find(x => x.id === r.orderId);
  if (o) o.paymentStatus = 'refunded';
  save(); renderReturnsTable();
  showToast(`₹${r.refundAmount.toLocaleString('en-IN')} refund processed successfully 💰`, 'success');
}

function openAddReturnModal() {
  document.getElementById('addReturnForm').reset();
  openModal('addReturnModal');
}

function saveReturn() {
  const orderId = document.getElementById('retOrderId').value.trim();
  const name    = document.getElementById('retCustomerName').value.trim();
  const phone   = document.getElementById('retPhone').value.trim();
  const product = document.getElementById('retProduct').value.trim();
  const reason  = document.getElementById('retReason').value;
  const detail  = document.getElementById('retDetail').value.trim();
  const amount  = parseInt(document.getElementById('retAmount').value) || 0;
  const method  = document.getElementById('retMethod').value;

  if (!orderId || !name || !product || !amount) {
    showToast('Please fill in all required fields.', 'error'); return;
  }

  const newId = 'RET-' + String(returns.length + 1).padStart(3, '0');
  returns.push({ id: newId, orderId, customerName: name, phone, product, reason, reasonDetail: detail, requestDate: new Date().toISOString().slice(0,10), status: 'pending', refundAmount: amount, refundMethod: method });
  save();
  closeModal('addReturnModal');
  renderReturnsTable();
  showToast(`Return request #${newId} has been added ✅`, 'success');
}

// ===== CUSTOMERS =====
function renderCustomers() {
  const container = document.getElementById('customersGrid');
  if (!container) return;
  const customerMap = {};
  orders.forEach(o => {
    if (!customerMap[o.phone]) {
      customerMap[o.phone] = { name: o.customerName, phone: o.phone, email: o.email, orders: [], totalSpent: 0 };
    }
    customerMap[o.phone].orders.push(o);
    if (o.paymentStatus === 'paid') customerMap[o.phone].totalSpent += o.amount;
  });
  const customers = Object.values(customerMap).sort((a,b) => b.totalSpent - a.totalSpent);

  container.innerHTML = customers.map(c => `
    <div class="customer-card">
      <div class="customer-avatar">${c.name.charAt(0)}</div>
      <div class="customer-info">
        <strong>${c.name}</strong>
        <span>📞 ${c.phone}</span>
        <span>📧 ${c.email || '—'}</span>
      </div>
      <div class="customer-stats">
        <div class="cstat"><strong>${c.orders.length}</strong><span>Orders</span></div>
        <div class="cstat"><strong>₹${c.totalSpent.toLocaleString('en-IN')}</strong><span>Spent</span></div>
      </div>
      <span class="customer-tag ${c.totalSpent >= 10000 ? 'vip' : c.totalSpent >= 5000 ? 'regular' : 'new'}">${c.totalSpent >= 10000 ? '⭐ VIP' : c.totalSpent >= 5000 ? '👍 Regular' : '🆕 New'}</span>
    </div>`).join('');
}

// ===== PRODUCTS MANAGEMENT =====
function renderProductsTable() {
  const tbody = document.getElementById('productsBody');
  if (!tbody) return;

  let filtered = products;
  if (productCatFilter !== 'all') filtered = filtered.filter(p => p.category === productCatFilter);
  if (productSearch) {
    const q = productSearch.toLowerCase();
    filtered = filtered.filter(p => p.name.toLowerCase().includes(q));
  }

  tbody.innerHTML = filtered.length === 0
    ? `<tr><td colspan="7" style="text-align:center;padding:40px;color:#aaa">No products found 🔍</td></tr>`
    : filtered.map(p => {
        const st  = p.stock === 0 ? 'out' : p.stock <= 5 ? 'low' : 'in';
        const stl = p.stock === 0 ? '❌ Out of Stock' : p.stock <= 5 ? `⚠️ ${p.stock} remaining` : `✅ ${p.stock} units`;
        const disc = p.originalPrice ? Math.round((1 - p.price/p.originalPrice)*100) : 0;
        return `<tr>
          <td><div class="product-thumb">${p.emoji}</div></td>
          <td><strong>${p.name}</strong><br><small style="color:#aaa">#${p.id}</small></td>
          <td>${p.category}</td>
          <td><strong>₹${p.price.toLocaleString('en-IN')}</strong>${disc>0?`<br><small style="color:#27ae60">${disc}% off</small>`:''}</td>
          <td>
            <div style="display:flex;align-items:center;gap:8px">
              <input type="number" value="${p.stock}" min="0" style="width:65px;padding:5px 8px;border:1.5px solid #ddd;border-radius:7px;font-size:13px;outline:none" onchange="updateStock(${p.id}, this.value)" />
              <span class="stock-badge ${st}">${stl}</span>
            </div>
          </td>
          <td>⭐ ${p.rating} (${p.reviews})</td>
          <td>
            <div class="action-btns">
              <button class="action-btn edit"   onclick="editProduct(${p.id})"   title="Edit">✏️</button>
              <button class="action-btn delete" onclick="deleteProduct(${p.id})" title="Delete">🗑️</button>
            </div>
          </td>
        </tr>`;
      }).join('');
}

function updateStock(id, val) {
  const p = products.find(x => x.id === id);
  if (p) { p.stock = Math.max(0, parseInt(val) || 0); save(); renderProductsTable(); showToast('Stock updated successfully ✅', 'success'); }
}

function openAddProductForm() {
  editingProductId = null;
  selectedEmoji = '👗';
  document.getElementById('productForm').reset();
  document.getElementById('formTitle').textContent = '➕ Add New Product';
  setText('emojiPreview', selectedEmoji);
  document.querySelectorAll('.emoji-opt').forEach(e => e.classList.toggle('selected', e.dataset.emoji === selectedEmoji));
  openModal('productFormModal');
}

function editProduct(id) {
  const p = products.find(x => x.id === id);
  if (!p) return;
  editingProductId = id;
  selectedEmoji = p.emoji || '👗';
  document.getElementById('formTitle').textContent = '✏️ Edit Product';
  document.getElementById('fName').value        = p.name;
  document.getElementById('fCategory').value    = p.category;
  document.getElementById('fPrice').value       = p.price;
  document.getElementById('fOrigPrice').value   = p.originalPrice || '';
  document.getElementById('fStock').value       = p.stock || 0;
  document.getElementById('fBadge').value       = p.badge || '';
  document.getElementById('fDescription').value = p.description || '';
  setText('emojiPreview', selectedEmoji);
  document.querySelectorAll('.emoji-opt').forEach(e => e.classList.toggle('selected', e.dataset.emoji === selectedEmoji));
  openModal('productFormModal');
}

function saveProduct() {
  const name   = document.getElementById('fName').value.trim();
  const cat    = document.getElementById('fCategory').value;
  const price  = parseInt(document.getElementById('fPrice').value);
  const orig   = parseInt(document.getElementById('fOrigPrice').value) || null;
  const stock  = parseInt(document.getElementById('fStock').value) || 0;
  const badge  = document.getElementById('fBadge').value;
  const desc   = document.getElementById('fDescription').value.trim();

  if (!name || !cat || !price) { showToast('Please fill in name, category and price.', 'error'); return; }

  if (editingProductId) {
    const idx = products.findIndex(p => p.id === editingProductId);
    if (idx !== -1) { products[idx] = { ...products[idx], name, category: cat, price, originalPrice: orig, emoji: selectedEmoji, stock, badge, description: desc }; }
    showToast('Product updated successfully ✅', 'success');
  } else {
    const newId = Math.max(0, ...products.map(p => p.id)) + 1;
    products.push({ id: newId, name, category: cat, price, originalPrice: orig, emoji: selectedEmoji, badge, stock, description: desc, rating: 4.5, reviews: 0, sizes: ['S','M','L','XL'], colors: ['#8B0000'] });
    showToast('New product has been added! 🎉', 'success');
  }
  save(); closeModal('productFormModal'); renderProductsTable(); renderDashboard();
}

function deleteProduct(id) {
  if (!confirm('Are you sure you want to delete this product?')) return;
  products = products.filter(p => p.id !== id);
  save(); renderProductsTable(); renderDashboard();
  showToast('Product has been deleted', 'info');
}

function searchProducts(val) { productSearch = val; renderProductsTable(); }
function filterProductsByCategory(val) { productCatFilter = val; renderProductsTable(); }

// ===== EMOJI PICKER =====
function initEmojiPicker() {
  const grid = document.getElementById('emojiGrid');
  if (!grid) return;
  grid.innerHTML = CLOTHING_EMOJIS.map(e =>
    `<button class="emoji-opt${e===selectedEmoji?' selected':''}" data-emoji="${e}" onclick="pickEmoji('${e}')">${e}</button>`
  ).join('');
}

function pickEmoji(e) {
  selectedEmoji = e;
  setText('emojiPreview', e);
  document.querySelectorAll('.emoji-opt').forEach(b => b.classList.toggle('selected', b.dataset.emoji === e));
}

function populateCategoryOptions() {
  const sel = document.getElementById('fCategory');
  if (sel) sel.innerHTML = `<option value="">-- Select Category --</option>` + CATEGORIES.map(c => `<option value="${c}">${c}</option>`).join('');
}

// ===== SETTINGS =====
function toggleSetting(el) { el.classList.toggle('on'); showToast('Setting saved ✅', 'success'); }

function saveStoreSettings() {
  showToast('Store settings saved successfully ✅', 'success');
}

// ===== MODAL HELPERS =====
function openModal(id) {
  document.getElementById(id)?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeModal(id) {
  document.getElementById(id)?.classList.remove('open');
  document.body.style.overflow = '';
}
function closeAllModals() {
  document.querySelectorAll('.form-modal-overlay').forEach(m => m.classList.remove('open'));
  document.body.style.overflow = '';
}

// ===== TOAST =====
function showToast(msg, type = 'info') {
  const c = document.getElementById('toastContainer');
  if (!c) return;
  const icon = { success:'✅', error:'❌', info:'ℹ️' }[type] || 'ℹ️';
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<span>${icon}</span><span>${msg}</span>`;
  c.appendChild(t);
  setTimeout(() => t.remove(), 3500);
}

// ===== UTILS =====
function setText(id, val) { const el = document.getElementById(id); if (el) el.textContent = val; }
function toggleSidebar() { document.querySelector('.sidebar')?.classList.toggle('mobile-open'); }
function viewSite() { window.open('index.html', '_blank'); }
function resetAll() { if (!confirm('All data will be reset. Are you sure?')) return; localStorage.clear(); location.reload(); }
function exportOrders() {
  const rows = [['Order ID','Customer','Phone','Product','Amount','Payment','Status','Date']];
  orders.forEach(o => rows.push([o.id, o.customerName, o.phone, o.product, o.amount, o.paymentMethod+' ('+o.paymentStatus+')', o.orderStatus, o.orderDate]));
  const csv  = rows.map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], {type:'text/csv'});
  const a    = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'orders.csv'; a.click();
  showToast('Orders exported successfully 📥', 'success');
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  save();
  initEmojiPicker();
  populateCategoryOptions();
  renderDashboard();
});
