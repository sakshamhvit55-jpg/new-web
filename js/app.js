/* ═══════════════════════════════════════════════
   ABHA LIFESTYLE — App Utilities (v2)
═══════════════════════════════════════════════ */

function initSearch() {
  document.querySelectorAll('.h-search-box input').forEach(function(inp) {
    inp.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && inp.value.trim()) {
        window.location = 'shop.html?q=' + encodeURIComponent(inp.value.trim());
      }
    });
  });
}

function initGallery() {
  var mainImg = document.getElementById('pd-main-img');
  var thumbs = document.querySelectorAll('.pd-thumb');
  if (!mainImg || !thumbs.length) return;
  thumbs.forEach(function(thumb) {
    thumb.addEventListener('click', function() {
      var src = thumb.querySelector('img').src;
      mainImg.style.opacity = '0';
      setTimeout(function() { mainImg.src = src; mainImg.style.opacity = '1'; }, 200);
      thumbs.forEach(function(t) { t.classList.remove('active'); });
      thumb.classList.add('active');
    });
  });
}

function updateWishlistBtns() {
  document.querySelectorAll('[data-wish]').forEach(function(btn) {
    if (WISHLIST.has(btn.dataset.wish)) {
      btn.innerHTML = '&#9829; Saved';
      btn.style.color = '#cc2222';
    }
  });
}

function initScrollProgress() {
  var bar = document.getElementById('scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', function() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (h > 0 ? (window.scrollY / h) * 100 : 0) + '%';
  });
}

document.addEventListener('DOMContentLoaded', function() {
  initSearch();
  initGallery();
  initScrollProgress();
  if (typeof WISHLIST !== 'undefined') updateWishlistBtns();
});

window.initSearch = initSearch;
window.initGallery = initGallery;
window.updateWishlistBtns = updateWishlistBtns;
