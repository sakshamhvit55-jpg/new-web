/* ═══════════════════════════════════════════════
   ABHA LIFESTYLE — Shared Cart Module
═══════════════════════════════════════════════ */
var CART = {
  KEY: 'al_cart_v4',
  items: [],

  load: function() {
    try { this.items = JSON.parse(localStorage.getItem(this.KEY) || '[]'); } catch(e) { this.items = []; }
    return this;
  },

  save: function() {
    localStorage.setItem(this.KEY, JSON.stringify(this.items));
    this.updateBadge();
    if (typeof renderCartDrawer === 'function') renderCartDrawer();
  },

  add: function(product) {
    this.load();
    var found = null;
    for (var i = 0; i < this.items.length; i++) {
      if (this.items[i].id === product.id && this.items[i].size === product.size) { found = this.items[i]; break; }
    }
    if (found) { found.qty++; }
    else {
      var item = { id:product.id, name:product.name, cat:product.cat, price:product.price,
                   img:product.img, section:product.section, size:product.size, qty:1 };
      this.items.push(item);
    }
    this.save();
    if (typeof showToast === 'function') showToast(product.name + ' added to bag', '&#10003;');
    if (typeof openCartDrawer === 'function') openCartDrawer();
  },

  remove: function(id, size) {
    this.load();
    this.items = this.items.filter(function(i){ return !(i.id === id && i.size === size); });
    this.save();
  },

  setQty: function(id, size, qty) {
    this.load();
    this.items.forEach(function(i){ if (i.id === id && i.size === size) i.qty = Math.max(1, qty); });
    this.save();
  },

  changeQty: function(id, size, d) {
    this.load();
    this.items.forEach(function(i){ if (i.id === id && i.size === size) i.qty = Math.max(1, i.qty + d); });
    this.save();
  },

  total: function() {
    this.load();
    return this.items.reduce(function(s,i){ return s + i.price * i.qty; }, 0);
  },

  count: function() {
    this.load();
    return this.items.reduce(function(s,i){ return s + i.qty; }, 0);
  },

  updateBadge: function() {
    var c = this.count();
    document.querySelectorAll('.cart-badge').forEach(function(el) {
      el.textContent = c > 9 ? '9+' : (c || '');
      el.style.display = c > 0 ? 'flex' : 'none';
    });
  },

  clear: function() {
    this.items = [];
    this.save();
  },
};

/* Wishlist */
var WISHLIST = {
  KEY: 'al_wish_v1',
  items: [],
  load: function() { try { this.items = JSON.parse(localStorage.getItem(this.KEY) || '[]'); } catch(e) { this.items = []; } return this; },
  save: function() { localStorage.setItem(this.KEY, JSON.stringify(this.items)); },
  toggle: function(id) {
    this.load();
    var idx = this.items.indexOf(id);
    if (idx > -1) { this.items.splice(idx, 1); this.save(); return false; }
    else { this.items.push(id); this.save(); return true; }
  },
  has: function(id) { this.load(); return this.items.indexOf(id) > -1; },
};

/* Toast */
function showToast(msg, icon) {
  var stack = document.getElementById('toast-stack');
  if (!stack) return;
  var el = document.createElement('div');
  el.className = 'toast';
  el.innerHTML = '<span class="t-ico">' + (icon || '&#10003;') + '</span>' + msg;
  stack.appendChild(el);
  setTimeout(function() {
    el.classList.add('toast-out');
    setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 400);
  }, 3000);
}

/* Scroll animations */
function initScrollAnim() {
  var els = document.querySelectorAll('.anim');
  if (!window.IntersectionObserver) { els.forEach(function(e){ e.classList.add('anim-in'); }); return; }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('anim-in'); obs.unobserve(e.target); } });
  }, { threshold: 0.07 });
  els.forEach(function(e){ obs.observe(e); });
}

/* Counter */
function initCounters() {
  var els = document.querySelectorAll('[data-count]');
  if (!window.IntersectionObserver) { els.forEach(function(e){ e.textContent = e.dataset.count + (e.dataset.suffix||''); }); return; }
  var obs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (!entry.isIntersecting) return;
      var el = entry.target, t = parseInt(el.dataset.count), sf = el.dataset.suffix || '', s = Date.now(), d = 1600;
      obs.unobserve(el);
      (function tick(){ var p = Math.min((Date.now()-s)/d,1), e = 1-Math.pow(1-p,3); el.textContent = Math.round(e*t)+sf; if(p<1) requestAnimationFrame(tick); })();
    });
  }, { threshold: 0.3 });
  els.forEach(function(e){ obs.observe(e); });
}

/* Header scroll */
function initHeaderScroll() {
  var h = document.getElementById('site-header');
  if (!h) return;
  window.addEventListener('scroll', function(){ h.classList.toggle('scrolled', window.scrollY > 60); });
}

/* Back to top */
function initBtt() {
  var b = document.getElementById('btt');
  if (!b) return;
  window.addEventListener('scroll', function(){ b.classList.toggle('show', window.scrollY > 500); });
  b.onclick = function(){ window.scrollTo({top:0, behavior:'smooth'}); };
}

/* Mobile nav */
function openNav() {
  var n = document.getElementById('mob-nav'); if (n) n.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeNav() {
  var n = document.getElementById('mob-nav'); if (n) n.classList.remove('open');
  document.body.style.overflow = '';
}

/* Cart Drawer */
function openCartDrawer() {
  var d = document.getElementById('cart-drawer'), o = document.getElementById('cart-overlay');
  if (d) d.classList.add('open');
  if (o) o.classList.add('open');
  document.body.style.overflow = 'hidden';
  renderCartDrawer();
}
function closeCartDrawer() {
  var d = document.getElementById('cart-drawer'), o = document.getElementById('cart-overlay');
  if (d) d.classList.remove('open');
  if (o) o.classList.remove('open');
  document.body.style.overflow = '';
}

function renderCartDrawer() {
  var bd = document.getElementById('cart-drawer-body');
  var tot = document.getElementById('cart-drawer-total');
  var cnt = document.getElementById('cart-drawer-count');
  if (!bd) return;
  CART.load();
  if (!CART.items.length) {
    bd.innerHTML = '<div class="cd-empty"><div style="font-size:48px;opacity:.2;margin-bottom:16px">&#128716;</div><div style="font-family:\'Playfair Display\',serif;font-size:20px;font-weight:700;margin-bottom:8px">Your bag is empty</div><p style="font-size:13px;color:#999">Discover our collection</p></div>';
  } else {
    bd.innerHTML = CART.items.map(function(item) {
      return '<div class="cd-item">' +
        '<div class="cd-img"><img src="' + item.img + '" alt="' + item.name + '" onerror="this.style.opacity=\'.3\'"></div>' +
        '<div class="cd-info">' +
          '<div class="cd-cat">' + item.cat + '</div>' +
          '<div class="cd-name">' + item.name + '</div>' +
          '<div class="cd-size">Size: ' + item.size + '</div>' +
          '<div class="cd-row">' +
            '<div class="qty-ctrl">' +
              '<button class="qb" onclick="CART.changeQty(\'' + item.id + '\',\'' + item.size + '\',-1)">&#8722;</button>' +
              '<span class="qn">' + item.qty + '</span>' +
              '<button class="qb" onclick="CART.changeQty(\'' + item.id + '\',\'' + item.size + '\',1)">&#43;</button>' +
            '</div>' +
            '<div class="cd-price">&#8377;' + (item.price * item.qty).toLocaleString('en-IN') + '</div>' +
          '</div>' +
        '</div>' +
        '<button class="cd-rm" onclick="CART.remove(\'' + item.id + '\',\'' + item.size + '\')">&#215;</button>' +
      '</div>';
    }).join('');
  }
  if (tot) tot.innerHTML = '&#8377;' + CART.total().toLocaleString('en-IN');
  if (cnt) { var c = CART.count(); cnt.textContent = c + (c === 1 ? ' item' : ' items'); }
}

/* Newsletter */
function initNewsletter() {
  document.querySelectorAll('.nl-form').forEach(function(form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      var inp = form.querySelector('input[type="email"]');
      if (!inp || !inp.value.includes('@')) { showToast('Please enter a valid email','&#9993;'); return; }
      showToast('You are now subscribed. Thank you!','&#10003;');
      inp.value = '';
    });
  });
}

/* ── 3D Scroll & Hover FX ── */
function init3DFX() {
  /* 1. Scroll progress bar */
  var prog = document.createElement('div');
  prog.id = 'scroll-prog';
  document.body.appendChild(prog);
  window.addEventListener('scroll', function() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (h > 0) prog.style.width = (window.scrollY / h * 100) + '%';
  }, { passive: true });

  /* 2. Hero image — float + parallax via rAF */
  var heroImg = document.querySelector('.hero-right img');
  if (heroImg) {
    var _t = 0, _sy = 0;
    window.addEventListener('scroll', function() { _sy = window.scrollY; }, { passive: true });
    (function tick() {
      _t += 0.012;
      var floatY = Math.sin(_t) * 15;
      heroImg.style.transform = 'translateY(' + (floatY + _sy * 0.08) + 'px) scale(1.06)';
      requestAnimationFrame(tick);
    })();
  }

  /* 3. Product card 3D tilt — event delegation (works with dynamic cards) */
  document.addEventListener('mousemove', function(e) {
    var card = e.target && e.target.closest && e.target.closest('.pcard');
    if (!card) return;
    var r = card.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    card.style.transform = 'perspective(620px) rotateY(' + (x * 16) + 'deg) rotateX(' + (-y * 12) + 'deg) translateZ(10px) scale(1.025)';
    card.style.boxShadow = '0 ' + (20 - y * 14) + 'px ' + (52 + Math.abs(x) * 24) + 'px rgba(0,0,0,' + (0.08 + Math.abs(x) * 0.06) + ')';
  }, { passive: true });

  document.addEventListener('mouseout', function(e) {
    var card = e.target && e.target.closest && e.target.closest('.pcard');
    if (card && !card.contains(e.relatedTarget)) {
      card.style.transform = '';
      card.style.boxShadow = '';
    }
  });

  /* 4. Parallax on .para-img elements on scroll */
  window.addEventListener('scroll', function() {
    var sy = window.scrollY;
    document.querySelectorAll('.para-img').forEach(function(el) {
      var top = el.getBoundingClientRect().top + sy;
      var offset = (sy - top + window.innerHeight * 0.5) * 0.18;
      el.style.transform = 'translateY(' + offset + 'px)';
    });
  }, { passive: true });
}

/* Common init */
document.addEventListener('DOMContentLoaded', function() {
  var pl = document.getElementById('preloader');
  if (pl) setTimeout(function(){ pl.classList.add('hide'); setTimeout(function(){ if(pl.parentNode) pl.parentNode.removeChild(pl); }, 600); }, 1200);
  CART.load();
  CART.updateBadge();
  initScrollAnim();
  initCounters();
  initHeaderScroll();
  initBtt();
  initNewsletter();
  init3DFX();
  var co = document.getElementById('cart-overlay');
  if (co) co.addEventListener('click', closeCartDrawer);
});

window.CART = CART;
window.WISHLIST = WISHLIST;
window.showToast = showToast;
window.openCartDrawer = openCartDrawer;
window.closeCartDrawer = closeCartDrawer;
window.openNav = openNav;
window.closeNav = closeNav;
window.CART_ADD = function(id) {
  if (typeof getProduct === 'function') {
    var p = getProduct(id);
    if (p) { var item = {}; for (var k in p) item[k] = p[k]; item.size = p.sizes[0]; CART.add(item); }
  }
};
