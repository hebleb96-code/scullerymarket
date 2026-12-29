(function () {
  "use strict";

  // Display sections for the Pura Vida-style layout. Prices come straight from menu-data.js.
  var SECTIONS = [
    { id: "featured", name: "Featured Items" },
    { id: "packs", name: "Weekly Packs", blurb: "Five lunch and dinner meals, portioned and labeled for the week." },
    { id: "comfort", name: "Comfort", blurb: "Familiar flavors, refined execution. Meals that feel like home, plated with quiet polish." },
    { id: "biohacking", name: "Biohacking", blurb: "Performance-minded plates for clarity, recovery and metabolic steadiness." },
    { id: "premium", name: "Premium", blurb: "Soft decadence. Bistro-level ingredients, composed with restraint." },
    { id: "breakfast", name: "Breakfast & Snacks", blurb: "Breakfasts and snacks, plus breakfast and snack packs." },
    { id: "drinks", name: "Cold Drink Bar", blurb: "Sealed and iced only. Milk drinks use pasteurized A2 milk." },
    { id: "market", name: "Mini Market", blurb: "A tight edit of pantry staples to finish the ritual at home." }
  ];

  var FEATURED_IDS = ["steak-chimichurri", "citrus-salmon", "bison-meatball", "chicken-harvest", "truffle-egg", "signature-karak"];

  // White-studio photo per item. null = photo not yet produced in the studio set.
  var PHOTO = {
    "pack-comfort": "steak-chimichurri", "pack-biohacker": "omega-brain", "pack-luxury": "premium-steak", "pack-build": "citrus-salmon",
    "steak-chimichurri": "steak-chimichurri", "citrus-salmon": "citrus-salmon", "bison-meatball": "bison-meatball",
    "chicken-harvest": "chicken-harvest", "turkey-meatloaf": "turkey-meatloaf",
    "blueberry-honey": "yogurt-crunch", "apple-oats": "overnight-oats", "sweet-potato-egg": "sweet-potato-egg",
    "organ-box": "organ-box", "omega-brain": "omega-brain", "glucose-steak": "glucose-steak", "ketone-bowl": "ketone-bowl",
    "ancestral-seafood": "ancestral-seafood", "mito-stack": "mito-stack", "kefir-bowl": "longevity-kefir",
    "steak-bistro": "premium-steak", "lobster-citrus": "lobster-citrus", "smoked-salmon-wellness": "smoked-salmon",
    "chicken-provencal": "chicken-provencal", "bison-bourguignon": "bison-bourguignon",
    "smoked-salmon-breakfast": "smoked-salmon", "labneh-berry": "labneh-berry", "truffle-egg": "truffle-egg",
    "bfast-comfort": "yogurt-crunch", "bfast-biohacker": "longevity-kefir", "bfast-luxury": "truffle-egg",
    "signature-karak": "iced-karak", "honey-milk": "milk-honey", "iced-coffee": "iced-coffee", "aloe-water": "aloe-water",
    "electrolyte-water": "electrolyte-water", "botanical-tea": "botanical-tea", "honey-jar": "pantry-honey", "olive-oil": "pantry-olive-oil",
    "salt-flakes": "pantry-salt", "electrolyte-refill": "pantry-electrolyte", "bone-broth": "pantry-broth", "matcha-tin": "pantry-matcha",
    "neuro-chia": "neuro-chia", "trail-mix": "trail-mix", "turkey-seed": "turkey-seed-crunch", "fat-bombs": "fat-bombs",
    "mineral-crunch": "mineral-salt-crunch", "chocolate-honeycomb": "chocolate-honeycomb", "pistachio-berry": "pistachio-berry", "snack-comfort": "trail-mix",
    "snack-biohacker": "fat-bombs", "snack-luxury": "chocolate-honeycomb"
  };

  // Hot / cold cues. locked = from the earlier menu rethink; otherwise proposed here for review.
  var TEMP = {
    "steak-chimichurri": ["HOT", true], "bison-meatball": ["HOT", true], "chicken-harvest": ["HOT", true],
    "citrus-salmon": ["COLD", true], "glucose-steak": ["HOT", true], "steak-bistro": ["HOT", true],
    "chicken-provencal": ["HOT", true], "smoked-salmon-wellness": ["COLD", true], "truffle-egg": ["HOT", true],
    "kefir-bowl": ["COLD", true], "apple-oats": ["COLD", true],
    "turkey-meatloaf": ["HOT", false], "blueberry-honey": ["COLD", false], "sweet-potato-egg": ["COLD", false],
    "organ-box": ["HOT", false], "omega-brain": ["COLD", false], "ketone-bowl": ["HOT", false],
    "ancestral-seafood": ["COLD", false], "mito-stack": ["COLD", false], "neuro-chia": ["COLD", false],
    "lobster-citrus": ["COLD", false], "bison-bourguignon": ["HOT", false], "smoked-salmon-breakfast": ["COLD", false],
    "labneh-berry": ["COLD", false]
  };

  var CAVIAR_OK = { "truffle-egg": 1, "mito-stack": 1, "smoked-salmon-breakfast": 1, "smoked-salmon-wellness": 1, "sweet-potato-egg": 1 };

  var byId = {};
  ITEMS.forEach(function (it) { byId[it.id] = it; });

  function displayName(it) { return it.name.replace(/\bLuxury\b/g, "Premium"); }
  function premiumize(s) { return (s || "").replace(/\bLuxury\b/g, "Premium"); }
  function money(n) { return "$" + (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ""); }
  function photoSrc(it) { var p = PHOTO[it.id]; return p ? "images/" + p + ".webp" : null; }
  function tempLabel(id) {
    var t = TEMP[id];
    if (!t) return "";
    return t[0] === "HOT" ? "HOT — Reheat" : "COLD — Ready to eat";
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  function sectionOf(it) {
    if (it.kind === "bulk" || it.kind === "bundle") return null; // paused offer items, not shown
    if (it.cat === "bulk") return "packs";
    if (it.kind === "breakfast" || it.kind === "snack" || it.cat === "addons") return "breakfast";
    if (it.cat === "luxury") return "premium";
    return it.cat;
  }

  var PLUS = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M11 5h2v6h6v2h-6v6h-2v-6H5v-2h6z"/></svg>';

  function photoHtml(it, cls) {
    var src = photoSrc(it);
    if (src) return '<img src="' + src + '" alt="' + esc(displayName(it)) + '" loading="lazy" />';
    return '<div class="photo-pending" aria-label="Studio photo coming soon"><span>Studio photo<br>coming soon</span></div>';
  }

  function cardDesc(it) {
    var t = tempLabel(it.id);
    return (t ? '<span class="temp">' + t + '</span> · ' : "") + esc(premiumize(it.desc));
  }

  function qtyOf(id) {
    return cart.reduce(function (a, l) { return a + (l.id === id ? l.qty : 0); }, 0);
  }

  function actionHtml(it) {
    var q = qtyOf(it.id);
    var label = esc(displayName(it));
    if (it.kind === "build") {
      if (q > 0) {
        return '<span class="qty-pill"><button type="button" data-dec="' + it.id + '" aria-label="Remove one ' + label + '">−</button><span>' + q + '</span><button type="button" data-quick="' + it.id + '" aria-label="Choose bowls for ' + label + '">+</button></span>';
      }
      return '<button class="add-btn" type="button" data-quick="' + it.id + '" aria-label="Choose bowls for ' + label + '">' + PLUS + '</button>';
    }
    if (q > 0) {
      return '<span class="qty-pill"><button type="button" data-dec="' + it.id + '" aria-label="Remove one ' + label + '">−</button><span>' + q + '</span><button type="button" data-inc="' + it.id + '" aria-label="Add one ' + label + '">+</button></span>';
    }
    return '<button class="add-btn" type="button" data-quick="' + it.id + '" aria-label="Add ' + label + '">' + PLUS + '</button>';
  }

  function syncCardActions() {
    document.querySelectorAll(".card[data-id], .feat[data-id]").forEach(function (card) {
      var it = byId[card.getAttribute("data-id")];
      var photo = card.querySelector(".card-photo, .feat-photo");
      if (!it || !photo) return;
      var old = photo.querySelector(".add-btn, .qty-pill");
      if (old) old.remove();
      photo.insertAdjacentHTML("beforeend", actionHtml(it));
    });
  }

  function cardHtml(it) {
    return '<article class="card" data-id="' + it.id + '" tabindex="0" role="button" aria-label="' + esc(displayName(it)) + '">' +
      '<div class="card-photo">' + photoHtml(it) + actionHtml(it) + '</div>' +
      '<h3>' + esc(displayName(it)) + '</h3>' +
      '<p class="desc">' + cardDesc(it) + '</p>' +
      '<p class="price">' + money(it.price) + '</p>' +
      '</article>';
  }

  function featHtml(it) {
    return '<article class="feat" data-id="' + it.id + '" tabindex="0" role="button" aria-label="' + esc(displayName(it)) + '">' +
      '<div class="feat-photo">' + photoHtml(it) + actionHtml(it) + '</div>' +
      '<h3>' + esc(displayName(it)) + '</h3>' +
      '<p class="price">' + money(it.price) + '</p>' +
      '</article>';
  }

  var feed = document.getElementById("feed");

  function render(query) {
    var q = (query || "").trim().toLowerCase();
    var match = function (it) {
      if (!q) return true;
      return (displayName(it) + " " + premiumize(it.desc) + " " + premiumize(it.long || "")).toLowerCase().indexOf(q) !== -1;
    };
    var html = "";
    var any = false;
    SECTIONS.forEach(function (sec) {
      if (sec.id === "featured") {
        var feats = FEATURED_IDS.map(function (id) { return byId[id]; }).filter(match);
        if (!feats.length) return;
        any = true;
        html += '<section class="section" id="sec-featured"><div class="section-head"><h2>Featured Items</h2>' +
          '<div class="car-nav"><button type="button" data-car="-1" aria-label="Previous featured items">‹</button><button type="button" data-car="1" aria-label="Next featured items">›</button></div></div>' +
          '<div class="carousel-wrap"><div class="carousel" id="carousel">' + feats.map(featHtml).join("") + '</div></div></section>';
        return;
      }
      var items = ITEMS.filter(function (it) { return sectionOf(it) === sec.id && match(it); });
      if (!items.length) return;
      any = true;
      html += '<section class="section" id="sec-' + sec.id + '"><div class="section-head"><h2>' + sec.name + '</h2></div>' +
        '<p class="section-blurb">' + esc(sec.blurb) + '</p>';
      if (sec.id === "breakfast") {
        var groups = [
          ["Breakfasts", items.filter(function (i) { return i.kind === "breakfast"; })],
          ["Snacks", items.filter(function (i) { return i.kind === "snack"; })],
          ["Breakfast & Snack Packs", items.filter(function (i) { return i.kind === "pack"; })]
        ];
        groups.forEach(function (g) {
          if (!g[1].length) return;
          html += '<h3 class="sub-head">' + g[0] + '</h3><div class="grid">' + g[1].map(cardHtml).join("") + '</div>';
        });
      } else {
        html += '<div class="grid">' + items.map(cardHtml).join("") + '</div>';
      }
      html += '</section>';
    });
    if (!any) html = '<p class="no-results">No items match “' + esc(query) + '”.</p>';
    feed.innerHTML = html;
  }

  function renderNav() {
    var li = SECTIONS.map(function (s, i) {
      return '<li><a href="#sec-' + s.id + '" data-sec="' + s.id + '"' + (i === 0 ? ' class="active"' : "") + '>' + s.name + '</a></li>';
    }).join("");
    document.getElementById("side-list").innerHTML = li;
    document.getElementById("m-tab-list").innerHTML = li;
  }

  // ---------- Cart ----------
  var cart = []; // {key, id, qty, picks?}
  var lineSeq = 1;
  function cartCount() { return cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function cartTotal() { return cart.reduce(function (a, l) { return a + l.qty * byId[l.id].price; }, 0); }
  function pickSummary(picks) {
    if (!picks) return "";
    return Object.keys(picks).map(function (id) {
      var n = picks[id];
      return (n > 1 ? n + "× " : "") + displayName(byId[id]);
    }).join(", ");
  }
  function addToCart(id, qty, picks) {
    if (picks) {
      cart.push({ key: "L" + lineSeq++, id: id, qty: qty, picks: picks });
    } else {
      var line = null;
      cart.forEach(function (l) { if (!line && l.id === id && !l.picks) line = l; });
      if (line) line.qty += qty; else cart.push({ key: "L" + lineSeq++, id: id, qty: qty });
    }
    renderCart();
  }
  function changeLine(key, delta) {
    cart.forEach(function (l) { if (l.key === key) l.qty += delta; });
    cart = cart.filter(function (l) { return l.qty > 0; });
    renderCart();
  }
  function changeId(id, delta) {
    var target = null;
    cart.forEach(function (l) { if (l.id === id) target = l; });
    if (!target) return;
    target.qty += delta;
    cart = cart.filter(function (l) { return l.qty > 0; });
    renderCart();
  }
  function renderCart() {
    var n = cartCount();
    document.querySelectorAll("[data-cart-count]").forEach(function (el) { el.textContent = n; });
    document.querySelectorAll("[data-cart-total]").forEach(function (el) { el.textContent = money(cartTotal()); });
    var lines = cart.length ? cart.map(function (l) {
      var it = byId[l.id];
      var src = photoSrc(it);
      var picks = pickSummary(l.picks);
      return '<div class="line">' + (src ? '<img src="' + src + '" alt="" />' : '<div class="line-nophoto"></div>') +
        '<div><div class="line-name">' + esc(displayName(it)) + '</div><div class="line-meta">' + money(it.price) + ' each</div>' +
        (picks ? '<div class="line-picks">' + esc(picks) + '</div>' : "") +
        '<div class="line-qty"><button type="button" data-dec-key="' + l.key + '" aria-label="Remove one">−</button><span>' + l.qty + '</span><button type="button" data-inc-key="' + l.key + '" aria-label="Add one">+</button></div></div>' +
        '<div class="line-price">' + money(it.price * l.qty) + '</div></div>';
    }).join("") : '<p class="cart-empty">Your order is empty. Add items from the menu to preview an order.</p>';
    document.querySelectorAll("[data-cart-lines]").forEach(function (el) { el.innerHTML = lines; });
    document.querySelectorAll("[data-cart-totals]").forEach(function (el) { el.innerHTML = '<span>Subtotal</span><span>' + money(cartTotal()) + '</span>'; });
    var bar = document.getElementById("m-order-bar");
    bar.hidden = n === 0;
    syncCardActions();
  }

  // ---------- Drawer ----------
  var backdrop = document.getElementById("backdrop");
  var drawer = document.getElementById("drawer");
  var modal = document.getElementById("modal");
  function syncBackdrop() { backdrop.hidden = drawer.hidden && modal.hidden; document.body.style.overflow = backdrop.hidden ? "" : "hidden"; }
  function openDrawer() { modal.hidden = true; drawer.hidden = false; syncBackdrop(); }
  function closeDrawer() { drawer.hidden = true; syncBackdrop(); }

  // ---------- Modal ----------
  var modalItem = null, modalQty = 1, modalPicks = {};
  function pickTotal() {
    return Object.keys(modalPicks).reduce(function (a, k) { return a + modalPicks[k]; }, 0);
  }
  function mealForName(name) {
    var want = premiumize(name).toLowerCase();
    var found = null;
    ITEMS.forEach(function (it) {
      if (!found && (displayName(it).toLowerCase() === want || it.name.toLowerCase() === String(name).toLowerCase())) found = it;
    });
    return found;
  }
  function pickListHtml() {
    var n = pickTotal();
    var bowls = ITEMS.filter(function (it) { return it.kind === "meal"; });
    return '<div class="pick-block"><div class="pick-head"><h3>Pick your 5 bowls</h3><span class="pick-count' + (n === 5 ? " done" : "") + '">' + n + ' of 5 selected</span></div>' +
      bowls.map(function (b) {
        var c = modalPicks[b.id] || 0;
        var src = photoSrc(b);
        return '<div class="pick-row' + (c ? " is-picked" : "") + '">' +
          (src ? '<img src="' + src + '" alt="" />' : '<div class="line-nophoto"></div>') +
          '<span class="pick-name">' + esc(displayName(b)) + '</span>' +
          '<span class="stepper stepper-sm"><button type="button" data-pick="' + b.id + '" data-d="-1" aria-label="Remove ' + esc(displayName(b)) + '">−</button><span>' + c + '</span><button type="button" data-pick="' + b.id + '" data-d="1" aria-label="Add ' + esc(displayName(b)) + '">+</button></span></div>';
      }).join("") + '</div>';
  }
  function refreshPickUi() {
    var block = modal.querySelector(".pick-block");
    if (!block) return;
    var scroll = modal.querySelector(".modal-scroll");
    var top = scroll.scrollTop;
    block.outerHTML = pickListHtml();
    scroll.scrollTop = top;
    updateModalBar();
  }
  function openModal(id) {
    var it = byId[id];
    if (!it) return;
    modalItem = it; modalQty = 1; modalPicks = {};
    var t = tempLabel(it.id);
    var cues = [];
    if (t) cues.push('<li class="temp-cue">' + t + '</li>');
    if (it.kind === "meal" || it.kind === "breakfast" || it.kind === "snack") {
      cues.push("<li>Eaten all " + (t ? (TEMP[it.id][0] === "HOT" ? "hot" : "cold") : "together") + ", never mixed</li>");
      cues.push("<li>Cooked and enjoy-by dates on the label</li>");
    } else if (it.kind === "pack" || it.kind === "build") {
      cues.push("<li>Packed meal-prep style</li>");
      cues.push("<li>Cooked and enjoy-by dates on the label</li>");
    }
    if (it.kind === "meal") cues.push("<li>Dressings, sauces and oils included</li>");
    if (it.kind === "drink") cues.push("<li>Sealed and served cold</li>");
    var body = '<h2 id="modal-title">' + esc(displayName(it)) + '</h2>' +
      '<p class="modal-desc">' + esc(premiumize(it.long || it.desc)) + '</p>' +
      (cues.length ? '<ul class="modal-cues">' + cues.join("") + '</ul>' : "") +
      '<div class="modal-photo">' + photoHtml(it) + '</div>' +
      '<p class="modal-price">' + money(it.price) + ((it.kind === "pack" || it.kind === "build") && /5 Meals/.test(it.name) ? ' <span style="color:#5E5E5E;font-weight:400">per 5 meals</span>' : "") + '</p>';
    if (it.meals && it.meals.length) {
      body += '<p class="modal-included">Included meals</p><ul class="modal-list">' + it.meals.map(function (m) {
        var meal = mealForName(m);
        var label = esc(premiumize(m));
        if (meal) return '<li><button type="button" class="modal-meal" data-id="' + meal.id + '">' + label + '</button></li>';
        return "<li>" + label + "</li>";
      }).join("") + '</ul>';
    }
    if (it.kind === "build") body += pickListHtml();
    if (CAVIAR_OK[it.id]) {
      body += '<div class="opt-block"><h3>Add-ons</h3><p class="opt-sub">Caviar is the only add-on. Price to be confirmed before launch.</p>' +
        '<label class="opt"><input type="checkbox" disabled /> <span>Caviar</span></label></div>';
    }
    document.getElementById("modal-body").innerHTML = body;
    updateModalBar();
    drawer.hidden = true;
    modal.hidden = false;
    modal.querySelector(".modal-scroll").scrollTop = 0;
    syncBackdrop();
  }
  function updateModalBar() {
    document.getElementById("qty-val").textContent = modalQty;
    var btn = document.getElementById("modal-add");
    if (modalItem && modalItem.kind === "build" && pickTotal() !== 5) {
      var left = 5 - pickTotal();
      btn.disabled = true;
      btn.textContent = left === 5 ? "Pick 5 bowls to continue" : ("Pick " + left + " more bowl" + (left === 1 ? "" : "s"));
    } else {
      btn.disabled = false;
      btn.textContent = "Add to order — " + money(modalItem.price * modalQty);
    }
  }
  function closeModal() { modal.hidden = true; syncBackdrop(); }

  // ---------- Events ----------
  document.addEventListener("click", function (e) {
    var pick = e.target.closest("[data-pick]");
    if (pick) {
      var pid = pick.getAttribute("data-pick");
      var delta = Number(pick.getAttribute("data-d"));
      var cur = modalPicks[pid] || 0;
      if (delta > 0 && pickTotal() >= 5) return;
      var next = cur + delta;
      if (next <= 0) delete modalPicks[pid];
      else modalPicks[pid] = next;
      refreshPickUi();
      return;
    }
    var quick = e.target.closest("[data-quick]");
    if (quick) {
      var qid = quick.getAttribute("data-quick");
      if (byId[qid] && byId[qid].kind === "build") openModal(qid);
      else addToCart(qid, 1);
      return;
    }
    var inc = e.target.closest("[data-inc]");
    if (inc) { addToCart(inc.getAttribute("data-inc"), 1); return; }
    var dec = e.target.closest("[data-dec]");
    if (dec) { changeId(dec.getAttribute("data-dec"), -1); return; }
    var incKey = e.target.closest("[data-inc-key]");
    if (incKey) { changeLine(incKey.getAttribute("data-inc-key"), 1); return; }
    var decKey = e.target.closest("[data-dec-key]");
    if (decKey) { changeLine(decKey.getAttribute("data-dec-key"), -1); return; }
    var card = e.target.closest("[data-id]");
    if (card) { openModal(card.getAttribute("data-id")); return; }
    if (e.target.closest("[data-open-cart]")) { openDrawer(); return; }
    if (e.target.closest("[data-close-cart]")) { closeDrawer(); return; }
    if (e.target.closest("[data-close-modal]")) { closeModal(); return; }
    if (e.target === backdrop) { closeDrawer(); closeModal(); return; }
    var car = e.target.closest("[data-car]");
    if (car) {
      var c = document.getElementById("carousel");
      if (c) c.scrollBy({ left: Number(car.getAttribute("data-car")) * c.clientWidth * 0.8, behavior: "smooth" });
      return;
    }
    var nav = e.target.closest("[data-sec]");
    if (nav) {
      e.preventDefault();
      var sec = nav.getAttribute("data-sec");
      document.querySelectorAll("[data-sec]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-sec") === sec); });
      var target = document.getElementById("sec-" + sec);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeDrawer(); closeModal(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches("[data-id]")) { e.preventDefault(); openModal(e.target.getAttribute("data-id")); }
  });
  document.getElementById("qty-minus").addEventListener("click", function () { if (modalQty > 1) modalQty--; updateModalBar(); });
  document.getElementById("qty-plus").addEventListener("click", function () { modalQty++; updateModalBar(); });
  document.getElementById("modal-add").addEventListener("click", function () {
    if (!modalItem) return;
    if (modalItem.kind === "build") {
      if (pickTotal() !== 5) return;
      var picks = {};
      Object.keys(modalPicks).forEach(function (k) { picks[k] = modalPicks[k]; });
      addToCart(modalItem.id, modalQty, picks);
    } else {
      addToCart(modalItem.id, modalQty);
    }
    closeModal();
  });
  document.getElementById("menu-search").addEventListener("input", function (e) { render(e.target.value); });

  // Scroll spy
  function spy() {
    var secs = Array.prototype.slice.call(document.querySelectorAll(".section"));
    var y = window.scrollY + 160;
    var current = secs.length ? secs[0].id.replace("sec-", "") : "";
    secs.forEach(function (s) { if (s.offsetTop <= y) current = s.id.replace("sec-", ""); });
    document.querySelectorAll("[data-sec]").forEach(function (a) { a.classList.toggle("active", a.getAttribute("data-sec") === current); });
  }
  window.addEventListener("scroll", spy, { passive: true });

  render("");
  renderNav();

  var params = new URLSearchParams(location.search);
  if (params.get("sample") === "1") {
    addToCart("steak-chimichurri", 1);
    addToCart("citrus-salmon", 2);
    addToCart("signature-karak", 1);
  }
  renderCart();

  if (params.get("item")) openModal(params.get("item"));

  var heroVideo = document.querySelector(".banner video");
  if (heroVideo && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroVideo.pause();
    heroVideo.removeAttribute("autoplay");
  }
})();
