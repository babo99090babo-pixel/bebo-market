document.documentElement.classList.add('js');

/* ============================================================
   بيانات المنتجات — عدّل هنا فقط
   أضف منتجاً جديداً بسطر واحد، وضع صورته في مجلد assets.
   ============================================================ */
var WHATSAPP = "249991974489";
var CATEGORIES = ["الكل", "بقالة", "عناية شخصية", "مشروبات", "ملبوسات"];
/* صور المنتجات أرسلها ببو بنفسه. لا أسعار مخترعة: price تبقى null
   حتى يرسل ببو الأسعار المؤكدة، فتظهر «السعر يُؤكَّد في واتساب»
   وتعمل السلة من غير مجموع. عند وصول سعر، ضع رقمه مكان null. */
var PRODUCTS = [
  {id:"pumpkin",  name:"قرع كرسبي — شرائح قرع مقلي",        cat:"بقالة",       unit:"علبة 200 غرام",            price:null, img:"",           badge:"اختيار ببو", hot:true},
  {id:"juhayna",  name:"زبادي جهينة — طبيعي ولايت",          cat:"بقالة",       unit:"علبة زبادي",               price:null, img:"",           badge:"",           hot:true},
  {id:"alsaada",  name:"صلصات وصوصات السعادة",               cat:"بقالة",       unit:"صلصة طماطم، كاتشب، خردل…", price:null, img:"",           badge:"",           hot:true},
  {id:"klim",     name:"لبن كليم قليل الدسم",                cat:"مشروبات",     unit:"علبة لبن بودرة",           price:null, img:"",              badge:"",           hot:true},
  {id:"coffee",   name:"بن قهوة",                            cat:"مشروبات",     unit:"كيس بن",                   price:null, img:"",        badge:"",           hot:true},
  {id:"neut-orange", name:"غسول نيتروجينا فيزيبلي كلير",     cat:"عناية شخصية", unit:"غسول وجه يومي",            price:null, img:"", badge:"اختيار ببو", hot:true},
  {id:"neut-green",  name:"غسول نيتروجينا بور آند شاين",     cat:"عناية شخصية", unit:"غسول ومقشر يومي",          price:null, img:"",  badge:"",           hot:true},
  {id:"johnson",  name:"غسول جسم جونسون فيتا ريتش",          cat:"عناية شخصية", unit:"عبوة 250 مل",              price:null, img:"",           badge:"",           hot:true},
  {id:"karseell", name:"ماسك كارسيل كولاجين للشعر",          cat:"عناية شخصية", unit:"عبوة 500 مل",              price:null, img:"",          badge:"",           hot:true},
  {id:"retinol",  name:"كريم عين ريتينول",                   cat:"عناية شخصية", unit:"عبوة 20 غرام",             price:null, img:"",           badge:"",           hot:true},

  /* منتجات ملبوسات متحركة بصور مصممة بالذكاء الاصطناعي، أسعارها حددها ببو في 2026-12-23 */
  {id:"anim-hoodie", name:"هودي — ألوان متعددة", cat:"ملبوسات", unit:"برتقالي / زيتوني / وردي", price:160000, img:"img/anim-hoodie-ai-orange.jpg", badge:"", hot:false, anim:"worn", variants:[
    {name:"هودي برتقالي", img:"img/anim-hoodie-ai-orange.jpg"},
    {name:"هودي زيتوني", img:"img/anim-hoodie-ai-olive.jpg"},
    {name:"هودي وردي", img:"img/anim-hoodie-ai-pink.jpg"}]},
  {id:"anim-shoes", name:"أحذية رياضية — ألوان متعددة", cat:"ملبوسات", unit:"أزرق / أحمر / وردي / أخضر", price:135000, img:"img/anim-shoe-ai-blue.jpg", badge:"", hot:false, anim:"worn", variants:[
    {name:"حذاء أزرق", img:"img/anim-shoe-ai-blue.jpg"},
    {name:"حذاء أحمر", img:"img/anim-shoe-ai-red.jpg"},
    {name:"حذاء وردي", img:"img/anim-shoe-ai-pink.jpg"},
    {name:"حذاء أخضر", img:"img/anim-shoe-ai-green.jpg"}]},
  {id:"anim-jackets", name:"جاكيتات Vestra — ببو لابسها", cat:"ملبوسات", unit:"Ridge Fleece / Drift Shell / Harbor Parka / Alpine Puffer", price:150000, img:"img/anim-babo-harbor.jpg", badge:"", hot:false, anim:"jackets", variants:[
    {name:"Ridge Fleece", img:"img/anim-babo-ridge.jpg"},
    {name:"Drift Shell", img:"img/anim-babo-drift.jpg"},
    {name:"Harbor Parka", img:"img/anim-babo-harbor.jpg"},
    {name:"Alpine Puffer", img:"img/anim-babo-alpine.jpg"}]},
  {id:"anim-shirts", name:"قمصان كرة القدم — ببو لابسها", cat:"ملبوسات", unit:"نيجيريا / ريال مدريد الأزرق / سانتوس / البرازيل — مارادونا للملبوسات", price:55000, img:"img/anim-babo-shirt-nigeria.jpg", badge:"", hot:false, anim:"jackets", variants:[
    {name:"قميص نيجيريا", img:"img/anim-babo-shirt-nigeria.jpg"},
    {name:"قميص ريال مدريد الأزرق", img:"img/anim-babo-shirt-realmadrid.jpg"},
    {name:"قميص سانتوس", img:"img/anim-babo-shirt-santos.jpg"},
    {name:"قميص البرازيل", img:"img/anim-babo-shirt-brazil.jpg"}]},
  /* منتجات مارادونا للملبوسات بأسعارها من كتالوج ببو ماركت (Firestore: catalog/current، والاحتياطي public/data/default-catalog.json) */
  {id:"maradona-1", name:"قميص ريال مدريد", cat:"ملبوسات", unit:"أزرق — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-2", name:"قميص سانتوس", cat:"ملبوسات", unit:"أبيض — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-3", name:"قميص مزخرف أفريقي", cat:"ملبوسات", unit:"أبيض مزخرف — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-4", name:"قميص نيجيريا", cat:"ملبوسات", unit:"أبيض وأخضر — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-5", name:"قميص ريال مدريد كلاسيكي", cat:"ملبوسات", unit:"أبيض — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-6", name:"قميص البرازيل رقم 9", cat:"ملبوسات", unit:"أصفر — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-7", name:"بلوفر الأرجنتين", cat:"ملبوسات", unit:"بيج وسماوي — مارادونا للملبوسات", price:55000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-8", name:"بلوفر ألمانيا", cat:"ملبوسات", unit:"أبيض وأسود — مارادونا للملبوسات", price:55000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-9", name:"ترينق أديداس", cat:"ملبوسات", unit:"رمادي وألوان أخرى — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-10", name:"ترينق نايكي", cat:"ملبوسات", unit:"أزرق وألوان أخرى — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-11", name:"شرابات نص", cat:"ملبوسات", unit:"ألوان متعددة — مارادونا للملبوسات", price:15000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-12", name:"شبشب رياضي", cat:"ملبوسات", unit:"كحلي — مارادونا للملبوسات", price:45000, img:"", badge:"", hot:false, store:true},
  {id:"maradona-13", name:"شنطة تمارين تشيلسي", cat:"ملبوسات", unit:"أسود وذهبي — مارادونا للملبوسات", price:35000, img:"", badge:"", hot:false, store:true}
];
/* حالة المتجر الحالية من كتالوج Firestore؛ تُحدَّث عند فتح الصفحة إن أمكن الاتصال */
var storeOpen = false;
/* ============================================================ */

var cart = {};
var favs = {};
var activeCat = "الكل";
var query = "";
var shown = 14;
var PAGE = 14;
var sortMode = "picked";

function $(id){ return document.getElementById(id); }
function byId(id){ for (var i=0;i<PRODUCTS.length;i++) if (PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function money(n){ return n == null ? "السعر يُؤكَّد في واتساب" : n.toLocaleString("en-US") + " جنيه"; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }

var toastTimer = null;
function toast(msg){
  var t = $("toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 2400);
}


/* ===== بطاقات الملبوسات المتحركة ===== */
var animState = {};
function animIdx(p){ return animState[p.id] || 0; }
function animStageHTML(p, big){
  var i = animIdx(p), v = p.variants[i];
  var pill = '';
  if (p.anim === "hoodie"){
    return '<div class="animstage" data-open-anim="' + p.id + '" role="button" tabindex="0" aria-label="افتح العرض المتحرك: ' + esc(p.name) + '"><div class="hoodiepanels">'
      + p.variants.map(function(x,j){
          return '<button type="button" class="' + (j===i?"active":"") + '" data-anim="' + p.id + '" data-anim-i="' + j + '" aria-label="' + esc(x.name) + '"><img src="' + x.img + '" alt="' + esc(x.name) + '" loading="lazy"></button>';
        }).join("")
      + '</div>' + pill + '<span class="varname">' + esc(v.name) + '</span></div>';
  }
  if (p.anim === "shoes"){
    return '<div class="animstage shoestage" data-open-anim="' + p.id + '" role="button" tabindex="0" aria-label="افتح العرض المتحرك: ' + esc(p.name) + '" style="background:' + v.bg + '">'
      + '<span class="bigword">' + esc(v.name) + '</span>' + pill
      + '<img class="shoeimg" src="' + v.img + '" alt="حذاء ' + esc(v.name) + '" loading="lazy"></div>';
  }
  /* الصور مكدّسة وتتبدل بتلاشٍ ناعم، مع أسهم تنقل يدوي بين الألوان/الصور */
  var arrows = big ? '' :
      '<button class="animnav prev" type="button" data-anim-nav="' + p.id + '" data-dir="-1" aria-label="الصورة السابقة: ' + esc(p.name) + '">›</button>'
    + '<button class="animnav next" type="button" data-anim-nav="' + p.id + '" data-dir="1" aria-label="الصورة التالية: ' + esc(p.name) + '">‹</button>';
  return '<div class="animstage jacketstage" data-open-anim="' + p.id + '" role="button" tabindex="0" aria-label="افتح العرض المتحرك: ' + esc(p.name) + ' — ' + esc(v.name) + '">'
    + p.variants.map(function(x,j){
        return '<img class="wornimg' + (j===i ? " active" : "") + '" src="' + x.img + '" alt="' + esc(p.name) + ' — ' + esc(x.name) + '" loading="' + (j===i ? "eager" : "lazy") + '" decoding="async">';
      }).join("")
    + pill + arrows + '<span class="varname">' + esc(v.name) + '</span></div>';
}
function favBtnHTML(p){
  return '<button class="fav' + (favs[p.id] ? " on" : "") + '" type="button" data-fav="' + p.id + '" aria-label="أضف ' + esc(p.name) + ' للمفضلة">'
    + '<svg viewBox="0 0 24 24" fill="' + (favs[p.id] ? "currentColor" : "none") + '" stroke="currentColor" stroke-width="2.2"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8Z"/></svg></button>';
}
function plusBtnHTML(p){
  var inCart = cart[p.id] || 0;
  if (p.store && !storeOpen) return '<button class="plus" type="button" disabled aria-label="المتجر مغلق حالياً">مغلق</button>';
  return '<button class="plus' + (inCart ? " added" : "") + '" type="button" data-add="' + p.id + '" aria-label="أضف ' + esc(p.name) + ' إلى السلة' + (inCart ? " — في السلة " + inCart : "") + '">' + (inCart ? inCart : "+") + '</button>';
}
function animCardHTML(p){
  var i = animIdx(p);
  return '<article class="card animcard" data-animcard="' + p.id + '">'
    + '<div class="pic">' + (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + favBtnHTML(p) + animStageHTML(p) + '</div>'
    + '<div class="animdots">' + p.variants.map(function(x,j){
        return '<button type="button" class="' + (j===i?"active":"") + '" data-anim="' + p.id + '" data-anim-i="' + j + '" aria-label="اختر ' + esc(x.name) + '"><img src="' + x.img + '" alt="" loading="lazy"></button>';
      }).join("") + '</div>'
    + '<div class="product-copy"><span class="cat">' + esc(p.cat) + '</span>'
    + '<h3 class="product-name">' + esc(p.name) + '</h3>'
    + '<span class="unit">' + esc(p.variants[i].name) + ' — ' + esc(p.unit) + '</span>'
    + '<div class="product-foot"><div><b class="price">' + money(p.price) + '</b>'
    + '<small>يُؤكَّد قبل الشراء</small></div>' + plusBtnHTML(p) + '</div></div></article>';
}
function renderAnimShow(){
  var box = $("animShow"), grid = $("animGrid");
  if (!box || !grid) return;
  var show = (activeCat === "الكل" && !query);
  box.hidden = !show;
  if (show) grid.innerHTML = PRODUCTS.filter(function(p){ return p.anim; }).map(animCardHTML).join("");
}
/* ===== العرض المتحرك كامل الشاشة: الضغط على البطاقة يفتحه والحركة تشتغل زي الفيديو ===== */
var animModalId = null;
var animModalTimer = null;
function renderAnimModal(){
  var p = byId(animModalId);
  if (!p) return;
  var i = animIdx(p), inCart = cart[p.id] || 0;
  $("animModalBox").innerHTML =
      '<div class="animmodal-head"><div><h3>' + esc(p.name) + '</h3>'
    + '<span class="unit">' + esc(p.variants[i].name) + ' — ' + esc(p.unit) + '</span></div>'
    + '<button class="animmodal-close" type="button" data-close-anim aria-label="إغلاق العرض المتحرك">✕</button></div>'
    + animStageHTML(p, true)
    + '<div class="animmodal-nav">'
    + '<button class="animmodal-arrow" type="button" data-anim-step="-1" aria-label="الصنف السابق">›</button>'
    + '<div class="animdots">' + p.variants.map(function(x,j){
        return '<button type="button" class="' + (j===i?"active":"") + '" data-anim-dot="' + j + '" aria-label="اختر ' + esc(x.name) + '"><img src="' + x.img + '" alt="" loading="lazy"></button>';
      }).join("") + '</div>'
    + '<button class="animmodal-arrow" type="button" data-anim-step="1" aria-label="الصنف التالي">‹</button></div>'
    + '<div class="animmodal-foot"><span class="price">' + money(p.price) + '</span>'
    + '<button class="addbtn' + (inCart ? " added" : "") + '" type="button" data-add="' + p.id + '">'
    + (inCart ? "في السلة (" + inCart + ") — أضف واحداً آخر" : "أضف إلى السلة") + '</button></div>';
}
function startAnimModalTimer(){
  clearInterval(animModalTimer);
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  animModalTimer = setInterval(function(){
    if (!animModalId || document.hidden) return;
    var p = byId(animModalId);
    animState[p.id] = (animIdx(p) + 1) % p.variants.length;
    renderAnimModal();
  }, 2200);
}
function openAnimModal(id){
  if (!byId(id)) return;
  animModalId = id;
  renderAnimModal();
  $("animModal").hidden = false;
  document.body.style.overflow = "hidden";
  startAnimModalTimer();
  var closeBtn = document.querySelector("#animModalBox .animmodal-close");
  if (closeBtn) closeBtn.focus();
}
function closeAnimModal(){
  if (!animModalId && !productModalId) return;
  animModalId = null; productModalId = null;
  clearInterval(animModalTimer);
  $("animModal").hidden = true;
  document.body.style.overflow = "";
  renderHot(); renderCatalog(); renderFavs();
}
var productModalId = null;
function openProductModal(id){
  var p = byId(id); if (!p) return;
  productModalId = id;
  var inCart = cart[p.id] || 0;
  $("animModalBox").innerHTML =
      '<div class="animmodal-head"><div><span class="eyebrow">' + esc(p.cat) + '</span><h3>' + esc(p.name) + '</h3>'
    + '<span class="unit">' + esc(p.unit) + '</span></div>'
    + '<button class="animmodal-close" type="button" data-close-anim aria-label="إغلاق">✕</button></div>'
    + '<img class="modalprod-img" src="' + p.img + '" alt="' + esc(p.name) + '">'
    + '<div class="animmodal-foot"><span class="price">' + money(p.price) + '</span>'
    + (p.store && !storeOpen
        ? '<button class="addbtn" type="button" disabled>المتجر مغلق حالياً</button>'
        : '<button class="addbtn' + (inCart ? " added" : "") + '" type="button" data-add="' + p.id + '">'
          + (inCart ? "في السلة (" + inCart + ") — أضف واحداً آخر" : "أضف إلى السلة") + '</button>')
    + '</div>';
  $("animModal").hidden = false;
  document.body.style.overflow = "hidden";
}
function stepAnimModal(dir){
  var p = byId(animModalId);
  if (!p) return;
  animState[p.id] = (animIdx(p) + dir + p.variants.length) % p.variants.length;
  renderAnimModal();
  startAnimModalTimer();
}
var animHover = {};
document.addEventListener("pointerover", function(e){
  var c = e.target.closest && e.target.closest("[data-animcard]");
  if (c) animHover[c.getAttribute("data-animcard")] = true;
});
document.addEventListener("pointerout", function(e){
  var c = e.target.closest && e.target.closest("[data-animcard]");
  if (c) delete animHover[c.getAttribute("data-animcard")];
});
setInterval(function(){
  if (document.hidden || animModalId) return;
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var changed = false;
  PRODUCTS.forEach(function(p){
    if (!p.anim || animHover[p.id]) return;
    if (!document.querySelector('[data-animcard="' + p.id + '"]')) return;
    animState[p.id] = (animIdx(p) + 1) % p.variants.length;
    changed = true;
  });
  if (changed){ renderHot(); renderCatalog(); renderFavs(); }
}, 3000);

function cardHTML(p){
  if (p.anim) return animCardHTML(p);
  return '<article class="card">'
    + '<div class="pic">' + (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') + favBtnHTML(p)
    + '<img class="pimg" src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy" data-open-product="' + p.id + '" role="button" tabindex="0" aria-label="عرض ' + esc(p.name) + '"></div>'
    + '<div class="product-copy"><span class="cat">' + esc(p.cat) + '</span>'
    + '<h3 class="product-name">' + esc(p.name) + '</h3>'
    + '<span class="unit">' + esc(p.unit) + '</span>'
    + '<div class="product-foot"><div><b class="price">' + (p.price == null ? "السعر بالتأكيد" : money(p.price)) + '</b>'
    + '<small>' + (p.price == null ? "يُؤكَّد قبل الشراء" : "يُؤكَّد قبل التنفيذ") + '</small></div>'
    + plusBtnHTML(p) + '</div></div></article>';
}
function sideHTML(p){
  return '<div class="sidecard"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">'
    + '<div><h3>' + esc(p.name) + '</h3><span class="unit">' + esc(p.unit) + '</span><br>'
    + '<span class="price">' + money(p.price) + '</span><br>'
    + '<button class="miniadd" type="button" data-add="' + p.id + '">أضف إلى السلة</button></div></div>';
}

function renderHot(){
  var g = $("hotGrid"); if (!g) return;
  g.innerHTML = ["pumpkin","juhayna","neut-green","anim-hoodie"].map(function(id){ return cardHTML(byId(id)); }).join("");
}
function renderFavs(){
  var g = $("favGrid"); if (!g) return;
  var items = PRODUCTS.filter(function(p){ return favs[p.id]; });
  g.innerHTML = items.length ? items.map(cardHTML).join("")
    : '<div class="emptygrid">المفضلة فاضية لسه — اضغط القلب على أي منتج يعجبك.</div>';
}
function filtered(){
  var list = PRODUCTS.filter(function(p){
    /* منتجات المتاجر تظهر في قسم المتاجر بس، ما في قسم المنتجات */
    if (p.store) return false;
    if (activeCat !== "الكل" && p.cat !== activeCat) return false;
    if (query && (p.name + " " + p.cat + " " + p.unit).indexOf(query) === -1) return false;
    return true;
  });
  if (sortMode === "name") list.sort(function(a,b){ return a.name.localeCompare(b.name, "ar"); });
  else if (sortMode === "price") list.sort(function(a,b){
    if (a.price == null && b.price == null) return 0;
    if (a.price == null) return 1;
    if (b.price == null) return -1;
    return a.price - b.price;
  });
  return list;
}
function renderCatalog(){
  renderAnimShow();
  var list = filtered();
  var slice = list.slice(0, shown);
  $("catalogGrid").innerHTML = slice.length ? slice.map(cardHTML).join("")
    : '<div class="emptygrid">ما لقينا منتج مطابق. جرّب كلمة تانية، أو أوصف طلبك تحت ونجهّزو ليك من السوق.</div>';
  $("catalogCount").textContent = list.length + " منتج" + (activeCat !== "الكل" ? " في قسم " + activeCat : "") + (query ? " — بحث: " + query : "");
  $("moreBtn").style.display = list.length > shown ? "" : "none";
  var chips = $("chips").children;
  for (var i=0;i<chips.length;i++) chips[i].classList.toggle("active", chips[i].getAttribute("data-cat") === activeCat);
}
function renderSide(){
  if (!$("heroSide") || !$("strip4")) return;
  $("heroSide").innerHTML = ["juhayna","klim","neut-orange"].map(function(id){ return sideHTML(byId(id)); }).join("");
  $("strip4").innerHTML = ["alsaada","coffee","karseell","johnson"].map(function(id){ return sideHTML(byId(id)); }).join("");
}
function renderMenus(){
  $("chips").innerHTML = CATEGORIES.map(function(c){
    return '<button class="chip" type="button" data-cat="' + c + '">' + c + '</button>';
  }).join("");
  $("catMenu").innerHTML = CATEGORIES.slice(1).map(function(c){
    var n = PRODUCTS.filter(function(p){ return p.cat === c && !p.store; }).length;
    return '<button type="button" data-gocat="' + c + '"><span>' + c + '</span><span class="n">' + n + ' منتج</span></button>';
  }).join("");
  $("footCats").innerHTML = CATEGORIES.slice(1).map(function(c){
    return '<li><button type="button" data-gocat="' + c + '">' + c + '</button></li>';
  }).join("");
}

function cartCount(){ var n=0; for (var k in cart) n += cart[k]; return n; }
function cartSum(){ var s=0; for (var k in cart){ if (byId(k).price == null) return null; s += byId(k).price * cart[k]; } return s; }
function renderCart(){
  var n = cartCount(), sum = cartSum();
  var cc = $("cartCount"); cc.textContent = n; cc.hidden = n === 0;
  var fc = $("favCount"); var fn = Object.keys(favs).length; fc.textContent = fn; fc.hidden = fn === 0;
  var bcc = $("bottomCartCount"); if (bcc){ bcc.textContent = n; bcc.hidden = n === 0; }
  var bfc = $("bottomFavCount"); if (bfc){ bfc.textContent = fn; bfc.hidden = fn === 0; }
  $("drawerCount").textContent = n ? "(" + n + ")" : "";
  $("cartSum").textContent = n === 0 ? "يُؤكَّدان في واتساب" : (sum == null ? "يُؤكَّدان في واتساب" : money(sum) + " قبل التوصيل");
  $("orderBtn").disabled = n === 0;
  var bar = $("mobileBar");
  bar.hidden = n === 0;
  $("mobileCartLbl").textContent = "عرض السلة (" + n + ")";
  $("mobileCartSum").textContent = sum == null ? "السعر يُؤكَّد واتساب" : money(sum);
  var ids = Object.keys(cart);
  if (!ids.length){
    $("drawerBody").innerHTML = '<div class="cartempty"><div class="big">🛒</div>سلتك فاضية لسه.<br>أضف منتجات من الصفحة وارجع هنا لإرسال الطلب.</div>';
    return;
  }
  $("drawerBody").innerHTML = ids.map(function(id){
    var p = byId(id), q = cart[id];
    return '<div class="cartitem"><img src="' + p.img + '" alt="' + esc(p.name) + '">'
      + '<div class="info"><h3>' + esc(p.name) + '</h3><span class="unit">' + esc(p.unit) + '</span><br>'
      + '<span class="lineprice">' + (p.price == null ? "السعر يُؤكَّد في واتساب" : money(p.price*q)) + '</span><br>'
      + '<button class="remove" type="button" data-remove="' + id + '">حذف</button></div>'
      + '<div class="qty"><button type="button" data-dec="' + id + '" aria-label="إنقاص الكمية">−</button><b>' + q + '</b>'
      + '<button type="button" data-inc="' + id + '" aria-label="زيادة الكمية">+</button></div></div>';
  }).join("");
}
function renderStore(){
  var items = PRODUCTS.filter(function(p){ return p.store; });
  $("storeGrid").innerHTML = items.map(cardHTML).join("");
  $("storeCount").textContent = items.length + " منتج بأسعار المتجر";
  var pill = $("storeStatus");
  pill.textContent = storeOpen ? "مفتوح الآن" : "مغلق حالياً";
  pill.className = "statuspill " + (storeOpen ? "open" : "closed");
}
function refresh(){ renderHot(); renderCatalog(); renderStore(); renderFavs(); renderCart(); }
/* تحديث حالة المتجر من كتالوج Firestore الحي؛ عند تعذر الاتصال تبقى الحالة المعروضة كما هي */
(function(){
  if (!window.fetch) return;
  fetch("https://firestore.googleapis.com/v1/projects/babo-market/databases/(default)/documents/catalog/current")
    .then(function(r){ return r.ok ? r.json() : null; })
    .then(function(doc){
      var stores = doc && doc.fields && doc.fields.stores && doc.fields.stores.arrayValue
        && doc.fields.stores.arrayValue.values;
      if (!stores || !stores.length) return;
      var f = stores[0].mapValue && stores[0].mapValue.fields;
      if (f && f.isOpen && typeof f.isOpen.booleanValue === "boolean"){
        storeOpen = f.isOpen.booleanValue;
        refresh();
      }
    })
    .catch(function(){});
})();
function addToCart(id){
  cart[id] = (cart[id] || 0) + 1;
  refresh();
  toast("اتضافت «" + byId(id).name + "» للسلة");
}
function openDrawer(){
  $("drawer").classList.add("open"); $("overlay").classList.add("open");
  $("drawer").setAttribute("aria-hidden","false");
  document.body.style.overflow = "hidden";
}
function closeDrawer(){
  $("drawer").classList.remove("open"); $("overlay").classList.remove("open");
  $("drawer").setAttribute("aria-hidden","true");
  document.body.style.overflow = "";
}
function goCat(cat){
  if (currentView !== "products") showView("products", false);
  activeCat = cat; query = ""; $("searchInput").value = ""; shown = PAGE;
  renderCatalog();
  document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
}

document.addEventListener("click", function(e){
  var nav = e.target.closest && e.target.closest("[data-anim-nav]");
  if (nav){
    e.stopPropagation();
    var np = byId(nav.getAttribute("data-anim-nav"));
    if (np){
      animState[np.id] = (animIdx(np) + (parseInt(nav.getAttribute("data-dir"),10) || 1) + np.variants.length) % np.variants.length;
      renderHot(); renderCatalog(); renderFavs();
    }
    return;
  }
  var op = e.target.closest && e.target.closest("[data-open-product]");
  if (op){ openProductModal(op.getAttribute("data-open-product")); return; }
  /* داخل العرض الكامل: ألواح الهودي تختار الصنف ولا تعيد الفتح */
  if (animModalId && e.target.closest("#animModalBox [data-anim]")){
    var mp = byId(animModalId);
    animState[mp.id] = parseInt(e.target.closest("[data-anim]").getAttribute("data-anim-i"),10) || 0;
    renderAnimModal(); startAnimModalTimer();
    return;
  }
  /* الضغط على مسرح البطاقة نفسها (بما فيه ألواح الهودي) يفتح العرض الكامل */
  var stage = !animModalId && e.target.closest("[data-animcard] .animstage");
  if (stage){ openAnimModal(stage.getAttribute("data-open-anim")); return; }
  var t = e.target.closest("[data-close-anim],[data-anim-step],[data-anim-dot],[data-open-anim],[data-anim],[data-add],[data-fav],[data-inc],[data-dec],[data-remove],[data-gocat],[data-navcat],.chip");
  if (!t) return;
  if (t.hasAttribute("data-close-anim")) closeAnimModal();
  else if (t.hasAttribute("data-anim-step")) stepAnimModal(parseInt(t.getAttribute("data-anim-step"),10) || 1);
  else if (t.hasAttribute("data-anim-dot")){
    var dp = byId(animModalId);
    if (dp){ animState[dp.id] = parseInt(t.getAttribute("data-anim-dot"),10) || 0; renderAnimModal(); startAnimModalTimer(); }
  }
  else if (t.hasAttribute("data-open-anim")) openAnimModal(t.getAttribute("data-open-anim"));
  else if (t.hasAttribute("data-anim")){ animState[t.getAttribute("data-anim")] = parseInt(t.getAttribute("data-anim-i"),10) || 0; renderHot(); renderCatalog(); renderFavs(); }
  else if (t.hasAttribute("data-add")){ addToCart(t.getAttribute("data-add")); if (animModalId) renderAnimModal(); else if (productModalId) openProductModal(productModalId); }
  else if (t.hasAttribute("data-fav")){
    var id = t.getAttribute("data-fav");
    if (favs[id]) delete favs[id]; else { favs[id] = true; toast("اتضافت «" + byId(id).name + "» للمفضلة"); }
    refresh();
  }
  else if (t.hasAttribute("data-inc")){ cart[t.getAttribute("data-inc")]++; refresh(); }
  else if (t.hasAttribute("data-dec")){
    var d = t.getAttribute("data-dec");
    cart[d]--; if (cart[d] <= 0) delete cart[d];
    refresh();
  }
  else if (t.hasAttribute("data-remove")){ delete cart[t.getAttribute("data-remove")]; refresh(); }
  else if (t.hasAttribute("data-gocat")){ $("catMenu").classList.remove("open"); goCat(t.getAttribute("data-gocat")); }
  else if (t.hasAttribute("data-navcat")){ goCat(t.getAttribute("data-navcat")); }
  else if (t.classList.contains("chip")){ activeCat = t.getAttribute("data-cat"); shown = PAGE; renderCatalog(); }
});

$("cartBtn").addEventListener("click", openDrawer);
$("mobileCartBtn").addEventListener("click", openDrawer);
if ($("bottomCartBtn")) $("bottomCartBtn").addEventListener("click", openDrawer);
if ($("bottomFavBtn")) $("bottomFavBtn").addEventListener("click", function(){ $("favBtn").click(); });
$("closeDrawer").addEventListener("click", closeDrawer);
$("overlay").addEventListener("click", closeDrawer);
document.addEventListener("keydown", function(e){
  if (e.key === "Escape"){ closeAnimModal(); closeDrawer(); $("catMenu").classList.remove("open"); }
  if (animModalId && e.key === "ArrowLeft") stepAnimModal(1);
  if (animModalId && e.key === "ArrowRight") stepAnimModal(-1);
  if (!animModalId && (e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("animstage")){
    e.preventDefault(); openAnimModal(e.target.getAttribute("data-open-anim"));
  }
});
$("favBtn").addEventListener("click", function(){ showView("favorites"); });
if ($("searchIconBtn")) $("searchIconBtn").addEventListener("click", function(){
  showView("products", false);
  document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
  setTimeout(function(){ $("searchInput").focus(); }, 350);
});
if ($("sortSelect")) $("sortSelect").addEventListener("change", function(){
  sortMode = this.value; shown = PAGE; renderCatalog();
});
$("moreBtn").addEventListener("click", function(){ shown += PAGE; renderCatalog(); });

var allBtn = $("allCatsBtn");
allBtn.addEventListener("click", function(e){
  e.stopPropagation();
  var m = $("catMenu");
  var open = m.classList.toggle("open");
  allBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
document.addEventListener("click", function(e){
  if (!e.target.closest("#catMenu")) $("catMenu").classList.remove("open");
});

$("searchForm").addEventListener("submit", function(e){
  e.preventDefault();
  query = $("searchInput").value.trim();
  if (currentView !== "products") showView("products", false);
  activeCat = "الكل"; shown = PAGE;
  renderCatalog();
  document.getElementById("catalog").scrollIntoView({behavior:"smooth"});
});
$("searchInput").addEventListener("input", function(){
  query = this.value.trim(); shown = PAGE; renderCatalog();
});

$("orderBtn").addEventListener("click", function(){
  var ids = Object.keys(cart);
  if (!ids.length) return;
  var name = $("nameInput").value.trim();
  var phone = $("phoneInput").value.trim();
  var hood = $("hoodInput").value.trim();
  var notes = $("notesInput").value.trim();
  if (!name || !phone || !hood){
    toast("أكمل الاسم ورقم الهاتف والحي أولاً");
    (!name ? $("nameInput") : !phone ? $("phoneInput") : $("hoodInput")).focus();
    return;
  }
  var lines = ["السلام عليكم ببو ماركت، عايز أطلب:"];
  ids.forEach(function(id){
    var p = byId(id);
    lines.push("• " + p.name + " (" + p.unit + ") × " + cart[id] + (p.price == null ? "" : " = " + money(p.price * cart[id])));
  });
  var sum = cartSum();
  lines.push(sum == null ? "منتظر تأكيد أسعار المنتجات ورسوم التوصيل." : "المجموع قبل رسوم التوصيل: " + money(sum));
  lines.push("الاسم: " + name);
  lines.push("الهاتف: " + phone);
  lines.push("الحي: " + hood);
  if (notes) lines.push("ملاحظات: " + notes);
  lines.push("يرجى تأكيد التوفر والأسعار ورسوم التوصيل قبل التنفيذ. الدفع عند الاستلام.");
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
});

$("describeBtn").addEventListener("click", function(){
  var txt = $("describeText").value.trim();
  if (!txt){ toast("اكتب طلبك أولاً، أو اطلب بالصورة"); $("describeText").focus(); return; }
  var msg = "السلام عليكم ببو ماركت، عايز أطلب الحاجات دي من السوق:\n" + txt + "\nمنتظر تأكيد التوفر والسعر، شكراً.";
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
});

function sendDescribe(txt){
  if (!txt){ toast("اكتب طلبك أولاً، أو اطلب بالصورة"); return false; }
  var msg = "السلام عليكم ببو ماركت، عايز أطلب الحاجات دي من السوق:\n" + txt + "\nمنتظر تأكيد التوفر والسعر، شكراً.";
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
  return true;
}
function sendPhoto(txt){
  var msg = "السلام عليكم ببو ماركت، عايز أطلب المنتج الفي الصورة الحأرفقها ليكم هسي." + (txt ? "\n" + txt : "") + "\nمنتظر تأكيد التوفر والسعر، شكراً.";
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
}
if ($("homeDescribeBtn")) $("homeDescribeBtn").addEventListener("click", function(){
  if (!sendDescribe($("homeDescribeText").value.trim())) $("homeDescribeText").focus();
});
if ($("homePhotoBtn")) $("homePhotoBtn").addEventListener("click", function(){
  sendPhoto($("homeDescribeText").value.trim());
});
$("photoBtn").addEventListener("click", function(){
  var txt = $("describeText").value.trim();
  var msg = "السلام عليكم ببو ماركت، عايز أطلب المنتج الفي الصورة الحأرفقها ليكم هسي." + (txt ? "\n" + txt : "") + "\nمنتظر تأكيد التوفر والسعر، شكراً.";
  window.open("https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
});

(function(){
  var slides = document.querySelectorAll(".heroslide");
  var dotsBox = $("heroDots");
  var cur = 0, timer = null;
  if (!slides.length || !dotsBox || !$("heroMain")) return;
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  slides.forEach(function(_, i){
    var d = document.createElement("button");
    d.type = "button";
    d.setAttribute("aria-label", "الشريحة " + (i+1));
    if (i === 0) d.classList.add("active");
    d.addEventListener("click", function(){ go(i); restart(); });
    dotsBox.appendChild(d);
  });
  function go(i){
    slides[cur].classList.remove("active");
    dotsBox.children[cur].classList.remove("active");
    cur = i;
    slides[cur].classList.add("active");
    dotsBox.children[cur].classList.add("active");
  }
  function restart(){
    clearInterval(timer);
    if (!reduced) timer = setInterval(function(){ go((cur+1) % slides.length); }, 9000);
  }
  var hero = $("heroMain");
  hero.addEventListener("pointerdown", function(){ clearInterval(timer); });
  hero.addEventListener("pointerup", restart);
  hero.addEventListener("mouseenter", function(){ clearInterval(timer); });
  hero.addEventListener("mouseleave", restart);
  restart();
})();


/* ===== التنقل بين أقسام الموقع ===== */
var VIEWS = ["home","products","stores","how","join","contact","favorites"];
var currentView = "home";
function showView(name, scroll){
  if (VIEWS.indexOf(name) === -1) name = "home";
  currentView = name;
  VIEWS.forEach(function(v){ $("view-" + v).classList.toggle("active", v === name); });
  $("storeNav").hidden = name !== "products";
  document.querySelectorAll("[data-view-link]").forEach(function(a){
    var on = a.getAttribute("data-view-link") === name;
    a.classList.toggle("active", on);
    if (on) a.setAttribute("aria-current","page"); else a.removeAttribute("aria-current");
  });
  var bf = $("bottomFavBtn"); if (bf) bf.classList.toggle("active", name === "favorites");
  $("mobileMenu").classList.remove("open");
  $("burgerBtn").setAttribute("aria-expanded","false");
  if (scroll !== false) window.scrollTo({top:0, behavior:"smooth"});
}
function routeFromHash(){
  var m = location.hash.match(/^#(?:\/|view-)(\w+)/);
  if (m) showView(m[1]);
}
window.addEventListener("hashchange", routeFromHash);
$("burgerBtn").addEventListener("click", function(){
  var open = $("mobileMenu").classList.toggle("open");
  this.setAttribute("aria-expanded", open ? "true" : "false");
});

/* صور المنتجات موجودة أصلاً في بطاقات الصفحة المرسومة مسبقاً،
   فنقرأها من الصفحة بدل تكرارها هنا وتضخيم الملف. */
document.querySelectorAll("#catalogGrid .card, #storeGrid .card").forEach(function(card){
  var fav = card.querySelector("[data-fav]"), img = card.querySelector("img.pimg");
  if (!fav || !img) return;
  var p = byId(fav.getAttribute("data-fav"));
  if (p && !p.img) p.img = img.getAttribute("src");
});

renderMenus();
renderSide();
refresh();
routeFromHash();
if (!location.hash) showView("home", false);
