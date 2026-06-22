/* ═══════════════════════════════════════════════
   ABHA LIFESTYLE — Product Data (15 Products)
   All prices ₹999 | Abha Lifestyle, New Delhi
═══════════════════════════════════════════════ */
var PRODUCTS = [

  /* ───── MEN ───── */
  {
    id:'m1', section:'men', cat:'Kurta',
    name:'White Mirror-Work Celebration Kurta',
    price:999, badge:'new', rating:4.8, reviews:156,
    img:'images/men-kurta.jpg',
    imgs:['images/men-kurta.jpg','images/men-sherwani.jpg'],
    sizes:['S','M','L','XL','XXL'],
    colors:['#f0f0f0','#c9a84c','#cccccc'],
    desc:'Stunning white kurta adorned with intricate silver mirror-work all over the fabric. The mandarin collar and full sleeves lend it a regal character. Perfect for Eid, weddings, and every celebration that deserves a grand entrance.',
    material:'Premium Cotton Blend with Mirror Work',
    care:'Dry clean recommended. Avoid wringing.',
    sku:'AL-MK-001', stock:18,
  },
  {
    id:'m2', section:'men', cat:'Dhoti Kurta Set',
    name:'Mustard Dhoti Kurta Set',
    price:999, badge:'hot', rating:4.7, reviews:112,
    img:'images/men-formal.jpg',
    imgs:['images/men-formal.jpg','images/men-ethnic.jpg'],
    sizes:['S','M','L','XL','XXL'],
    colors:['#c9a02a','#8b6914','#d4aa50'],
    desc:'Earthy mustard kurta paired with a draped dhoti in complementary beige — the complete traditional set for the confident Indian man. Subtle all-over texture adds depth and elegance to every movement.',
    material:'Premium Linen-Cotton Blend',
    care:'Dry clean or gentle hand wash in cold water.',
    sku:'AL-MD-002', stock:22,
  },
  {
    id:'m3', section:'men', cat:'Sherwani Kurta',
    name:'Silver Sherwani Long Kurta',
    price:999, badge:'new', rating:4.9, reviews:88,
    img:'images/men-sherwani.jpg',
    imgs:['images/men-sherwani.jpg','images/men-kurta.jpg'],
    sizes:['S','M','L','XL','XXL'],
    colors:['#c0c0c0','#a0a0a0','#2a2a2a'],
    desc:'A commanding silver-grey sherwani-style long kurta with an ornate embroidered placket at the neck. The rich dupion silk fabric catches light beautifully. Wear it to a wedding or formal event and leave a lasting impression.',
    material:'Premium Dupion Silk with Zari Embroidery',
    care:'Dry clean only to preserve embroidery.',
    sku:'AL-MS-003', stock:12,
  },
  {
    id:'m4', section:'men', cat:'Casual Kurta',
    name:'Orange Bhagalpuri Silk Kurta',
    price:999, badge:'', rating:4.6, reviews:74,
    img:'images/men-ethnic.jpg',
    imgs:['images/men-ethnic.jpg','images/men-formal.jpg'],
    sizes:['S','M','L','XL','XXL'],
    colors:['#e07820','#c05010','#d4700a'],
    desc:'Vibrant orange Bhagalpuri silk kurta with a rich maroon embroidered panel running vertically — a bold statement of contemporary Indian style. The slim silhouette and mandarin collar make this kurta equally suited to casual outings and festive gatherings.',
    material:'Bhagalpuri Silk with Hand Embroidery',
    care:'Dry clean recommended. Light iron on reverse side.',
    sku:'AL-MC-004', stock:29,
  },

  /* ───── WOMEN ───── */
  {
    id:'w1', section:'women', cat:'Salwar Suit',
    name:'Navy Blue Embroidered Salwar Suit',
    price:999, badge:'new', rating:4.9, reviews:234,
    img:'images/women-purple.jpg',
    imgs:['images/women-purple.jpg','images/women-grey.jpg'],
    sizes:['XS','S','M','L','XL'],
    colors:['#1a2060','#c0388a','#2a4080'],
    desc:'An exquisite navy blue salwar suit with a mandala-style embroidered medallion on the front. Paired with a vibrant pink dupatta, it creates a striking contrast that is both modern and deeply rooted in Indian tradition. Perfect for college functions, family gatherings, and festive occasions.',
    material:'Premium Georgette with Thread & Mirror Work',
    care:'Dry clean recommended to preserve embroidery.',
    sku:'AL-WN-001', stock:31,
  },
  {
    id:'w2', section:'women', cat:'Embroidered Suit',
    name:'Crimson Mirror-Work Salwar Set',
    price:999, badge:'hot', rating:4.8, reviews:189,
    img:'images/women-grey.jpg',
    imgs:['images/women-grey.jpg','images/women-navy.jpg'],
    sizes:['XS','S','M','L','XL'],
    colors:['#cc2222','#e04444','#aa1111'],
    desc:'Bold crimson salwar suit with intricate mirror and kundan embroidery on the neck and yoke. Worn at a festival, it radiates pure joy and cultural pride. The light flowing fabric ensures comfort during long celebrations without sacrificing an ounce of elegance.',
    material:'Premium Chanderi Silk with Mirror Work',
    care:'Dry clean only.',
    sku:'AL-WC-002', stock:24,
  },
  {
    id:'w3', section:'women', cat:'Anarkali Kurta',
    name:'Red Anarkali Kurta with Floral Dupatta',
    price:999, badge:'', rating:4.7, reviews:147,
    img:'images/women-navy.jpg',
    imgs:['images/women-navy.jpg','images/women-anarkali.jpg'],
    sizes:['XS','S','M','L','XL'],
    colors:['#cc2222','#1a2060','#888888'],
    desc:'Classic red anarkali-cut kurta with a scalloped hemline and gota patti border details at the wrists and hem. Paired with a gorgeous navy floral printed dupatta for a look that is effortlessly feminine. The clean background photograph captures every detail beautifully.',
    material:'Premium Cotton Silk with Gota Detailing',
    care:'Hand wash in cold water with mild detergent.',
    sku:'AL-WA-003', stock:19,
  },
  {
    id:'w4', section:'women', cat:'Printed Suit',
    name:'Terracotta Printed Cotton Suit Set',
    price:999, badge:'new', rating:4.6, reviews:93,
    img:'images/women-anarkali.jpg',
    imgs:['images/women-anarkali.jpg','images/women-grey.jpg'],
    sizes:['XS','S','M','L','XL'],
    colors:['#c05820','#a04010','#d07030'],
    desc:'Rich terracotta suit in fine printed cotton with floral daisy embroidery across the fabric. The sleeves feature delicate mirror-work cutwork borders that catch light with every movement. Complete with a dual-toned printed dupatta — effortlessly beautiful for any daytime occasion.',
    material:'Fine Printed Cotton with Mirror Cutwork',
    care:'Machine wash gentle in cold water. Do not tumble dry.',
    sku:'AL-WT-004', stock:26,
  },
  {
    id:'w5', section:'women', cat:'Lehenga Set',
    name:'Festive Couple Lehenga Collection',
    price:999, badge:'hot', rating:4.8, reviews:112,
    img:'images/women-lehenga.jpg',
    imgs:['images/women-lehenga.jpg','images/women-festive.jpg'],
    sizes:['XS','S','M','L','XL'],
    colors:['#c9a02a','#e05000','#222222'],
    desc:'A festive lehenga ensemble in coral and gold — styled here as a beautiful couple look. The heavily embroidered lehenga skirt with a shimmering yellow dupatta makes for an unforgettable celebration outfit. Pair with our Men\'s Mustard Dhoti Kurta Set for a coordinated family look.',
    material:'Premium Georgette Lehenga with Zari Border',
    care:'Dry clean only to preserve embroidery and shape.',
    sku:'AL-WL-005', stock:14,
  },
  {
    id:'w6', section:'women', cat:'Festive Wear',
    name:'Mustard Festive Dupatta Kurta',
    price:999, badge:'', rating:4.5, reviews:67,
    img:'images/women-festive.jpg',
    imgs:['images/women-festive.jpg','images/women-lehenga.jpg'],
    sizes:['XS','S','M','L','XL'],
    colors:['#c9a02a','#e06000','#888888'],
    desc:'Warm mustard kurta draped with a vibrant orange silk dupatta — a beautifully coordinated festive look that channels the golden warmth of Indian celebrations. Photographed in a lush outdoor setting, this look is ideal for haldi ceremonies, mehendi functions, and outdoor festive events.',
    material:'Premium Cotton Silk with Hand-Woven Dupatta',
    care:'Dry clean recommended. Iron on low heat.',
    sku:'AL-WF-006', stock:21,
  },

  /* ───── KIDS ───── */
  {
    id:'k1', section:'kids', cat:"Girls' Traditional Wear",
    name:"Girls' Kerala Silk Traditional Dress",
    price:999, badge:'new', rating:4.7, reviews:82,
    img:'images/kids-girls-sharara.jpg',
    imgs:['images/kids-girls-sharara.jpg','images/kids-lehenga.jpg'],
    sizes:['4Y','6Y','8Y','10Y','12Y'],
    colors:['#1a4080','#c9a02a','#2a6040'],
    desc:'Graceful blue and gold Kerala-style traditional dress for girls. The silk fabric shimmers in the light and the golden border adds a touch of royal elegance. Little girls will feel like royalty wearing this at Onam, school functions, and family celebrations.',
    material:'Pure Silk with Kasavu Gold Border',
    care:'Dry clean or gentle hand wash in cold water.',
    sku:'AL-KG-001', stock:28,
  },
  {
    id:'k2', section:'kids', cat:"Kids' Ethnic Set",
    name:"Kids' Festive Pavadai Set",
    price:999, badge:'', rating:4.5, reviews:56,
    img:'images/kids-girls-kurti.jpg',
    imgs:['images/kids-girls-kurti.jpg','images/kids-boys-casual.jpg'],
    sizes:['4Y','6Y','8Y','10Y','12Y'],
    colors:['#1a1a2a','#c9a02a','#c03030'],
    desc:'Traditional pavadai set for kids in rich heritage prints. Adorable on children of all ages — the soft fabric ensures comfort through long festivities while the traditional print keeps them looking wonderfully elegant. A timeless gift for any celebration.',
    material:'Soft Cotton-Silk with Traditional Print',
    care:'Machine wash gentle in cold water.',
    sku:'AL-KP-002', stock:33,
  },
  {
    id:'k3', section:'kids', cat:"Girls' Lehenga",
    name:"Pink Lehenga Choli — Girls",
    price:999, badge:'hot', rating:4.9, reviews:104,
    img:'images/kids-lehenga.jpg',
    imgs:['images/kids-lehenga.jpg','images/kids-girls-sharara.jpg'],
    sizes:['4Y','6Y','8Y','10Y','12Y'],
    colors:['#cc2266','#e04488','#ff8800'],
    desc:'A breathtaking pink lehenga choli for girls with gold zardozi embroidery and an orange contrast waistband. Your daughter will look like an absolute princess at weddings, birthday parties, and festivals. Complete with matching jewellery (not included), the look is truly extraordinary.',
    material:'Premium Silk Lehenga with Zardozi Embroidery',
    care:'Dry clean only to preserve embroidery.',
    sku:'AL-KL-003', stock:17,
  },
  {
    id:'k4', section:'kids', cat:"Family Festive Set",
    name:"Family Festive Collection — Blue Kurta",
    price:999, badge:'new', rating:4.8, reviews:76,
    img:'images/kids-boys-kurta.jpg',
    imgs:['images/kids-boys-kurta.jpg','images/kids-lehenga.jpg'],
    sizes:['4Y','6Y','8Y','10Y','12Y','Adult S','Adult M','Adult L'],
    colors:['#5599cc','#c02266','#c9a02a'],
    desc:'The perfect family coordination set — sky blue sequin kurta for dad and a matching pink lehenga choli for daughter. Celebrate Diwali, Eid, or any family occasion looking perfectly coordinated. Available in both adult and kids sizes for complete family coordination.',
    material:'Sequin Silk Kurta + Lehenga Choli Set',
    care:'Dry clean recommended. Handle sequins with care.',
    sku:'AL-KF-004', stock:11,
  },
  {
    id:'k5', section:'kids', cat:"Girls' Ethnic Set",
    name:"Girls' Traditional South Indian Set",
    price:999, badge:'', rating:4.6, reviews:48,
    img:'images/kids-boys-casual.jpg',
    imgs:['images/kids-boys-casual.jpg','images/kids-girls-kurti.jpg'],
    sizes:['4Y','6Y','8Y','10Y','12Y'],
    colors:['#1a1a2a','#c9a02a','#c03030'],
    desc:'A charming set of traditional South Indian attire for girls — this beautiful grouping shows how heritage wear brings children together in joy and celebration. Crafted in soft traditional fabrics with gold borders, it is the ideal outfit for heritage day, temple visits, and family puja.',
    material:'Soft Silk-Cotton with Zari Border',
    care:'Machine wash gentle cold or dry clean.',
    sku:'AL-KS-005', stock:22,
  },
];

/* ─── Categories ─── */
var CATS = [
  { id:'men',   label:'Men',          img:'images/men-sherwani.jpg',       count:4, icon:'&#128084;', bg:'#f0ede8' },
  { id:'women', label:'Women',        img:'images/women-navy.jpg',         count:6, icon:'&#128248;', bg:'#ede8f0' },
  { id:'kids',  label:'Kids',         img:'images/kids-lehenga.jpg',       count:5, icon:'&#128085;', bg:'#e8f0e8' },
  { id:'new',   label:'New Arrivals', img:'images/women-anarkali.jpg',     count:5, icon:'&#10024;',  bg:'#f0e8e8' },
];

/* ─── Helpers ─── */
function getProduct(id) {
  for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) return PRODUCTS[i]; }
  return null;
}
function getBySection(section) {
  if (section === 'all') return PRODUCTS;
  if (section === 'new') return PRODUCTS.filter(function(p){ return p.badge === 'new'; });
  return PRODUCTS.filter(function(p){ return p.section === section; });
}
function getFeatured(n) {
  return PRODUCTS.filter(function(p){ return p.badge !== ''; }).slice(0, n || 8);
}
function getRelated(id, n) {
  var p = getProduct(id);
  if (!p) return [];
  return PRODUCTS.filter(function(x){ return x.id !== id && x.section === p.section; }).slice(0, n || 4);
}
function starsHTML(r, sz) {
  sz = sz || 13;
  var out = '';
  for (var i = 0; i < 5; i++) out += i < Math.floor(r) ? '&#9733;' : '&#9734;';
  return '<span style="color:#c9a84c;font-size:' + sz + 'px;letter-spacing:1px">' + out + '</span>';
}
function productCardHTML(p) {
  var badge = p.badge === 'new' ? '<span class="badge badge-new">New In</span>'
            : p.badge === 'hot' ? '<span class="badge badge-hot">Best Seller</span>' : '';
  return '<div class="pcard anim">' +
    '<a href="product.html?id=' + p.id + '" class="pcard-img-wrap">' +
      '<img src="' + p.img + '" alt="' + p.name + '" loading="lazy" class="pcard-img" onerror="this.style.display=\'none\';this.nextSibling.style.display=\'flex\'">' +
      '<div class="pcard-ph" style="display:none">' + (p.section==='men'?'&#128084;':p.section==='women'?'&#128248;':'&#128085;') + '</div>' +
      badge +
      '<div class="pcard-overlay"><a href="product.html?id=' + p.id + '" class="pcard-view">View Product</a></div>' +
    '</a>' +
    '<div class="pcard-body">' +
      '<div class="pcard-cat">' + p.cat + '</div>' +
      '<a href="product.html?id=' + p.id + '" class="pcard-name">' + p.name + '</a>' +
      '<div class="pcard-row">' +
        '<div style="display:flex;align-items:center;gap:4px">' + starsHTML(p.rating, 11) + '<span class="pcard-rev">(' + p.reviews + ')</span></div>' +
        '<span class="pcard-price">&#8377;' + p.price.toLocaleString('en-IN') + '</span>' +
      '</div>' +
      '<button class="pcard-atc" onclick="CART_ADD(\'' + p.id + '\')">+ Add to Bag</button>' +
    '</div>' +
  '</div>';
}

/* Quick add to cart — uses first size */
function CART_ADD(id) {
  if (typeof CART === 'undefined') return;
  var p = getProduct(id);
  if (!p) return;
  var item = {}; for (var k in p) item[k] = p[k];
  item.size = p.sizes[0]; item.qty = 1;
  CART.add(item);
}
