/* Scullery Market — mobile-first delivery storefront mockup (pre-launch preview) */
(function () {
  "use strict";

  var IMG = "images/";
  var ART = "images/art/";

  var CATEGORIES = [
    { id: "bulk", name: "Bulk Deals & Weekly Packs", short: "Bulk Deals", blurb: "Stock the week (or two) in one order. Pack prices are per 5 meals." },
    { id: "comfort", name: "Comfort Menu", short: "Comfort", blurb: "Familiar flavors, refined execution. Meals that feel like home, plated with quiet polish." },
    { id: "biohacking", name: "Biohacking Menu", short: "Biohacking", blurb: "Performance-minded plates for clarity, recovery and metabolic steadiness." },
    { id: "luxury", name: "Luxury Menu", short: "Luxury", blurb: "Soft decadence. Bistro-level ingredients, composed with restraint." },
    { id: "addons", name: "Breakfast & Snack Add-Ons", short: "Breakfast & Snacks", blurb: "Add breakfasts and snacks to any weekly pack." },
    { id: "drinks", name: "Cold Drink Bar", short: "Cold Drinks", blurb: "Sealed and iced only. Milk drinks use pasteurized A2 milk." },
    { id: "market", name: "Scullery Market · Mini Market & Pantry", short: "Mini Market", blurb: "A tight edit of pantry staples to finish the ritual at home." }
  ];

  // kind: pack | bulk | bundle | build | meal | breakfast | snack | drink | market
  var ITEMS = [
    // Bulk deals & weekly packs
    { id: "bulk-10", cat: "bulk", kind: "bulk", name: "10-Meal 2-Week Bulk Pack", price: 219, compare: 239, art: "pack-bulk", badge: "Save $20",
      desc: "Two full weeks of meals in one order. Ten lunch and dinner bowls, mixed across Comfort, Biohacking and Luxury.",
      long: "Twenty dollars less than two Comfort Packs bought separately. Pick any 10 lunch and dinner bowls across Comfort, Biohacking and Luxury, and we'll portion and label each one for the week." },
    { id: "bundle-drinks", cat: "bulk", kind: "bundle", name: "Weekly Pack + 3 Cold Drinks Bundle", price: 145, art: "pack-drink-bundle", badge: "Bundle",
      desc: "Any 5-meal weekly pack paired with three sealed, iced drinks from the Cold Drink Bar.",
      long: "Choose your 5-meal pack lane and three cold drinks. Everything arrives sealed and cold, ready for the fridge." },
    { id: "pack-comfort", cat: "bulk", kind: "pack", name: "Comfort Pack (5 Meals)", price: 119, img: "steak-chimichurri", badge: "Most Popular", promo: "Save $10 on any 5-Meal Pack", liked: "#1 Most Liked", pct: "97% (62)",
      desc: "Steak Chimichurri, Citrus Herb Salmon, Bison Meatball Vegetable, Chicken Harvest and Turkey Meatloaf.",
      meals: ["Grass-Fed Steak Chimichurri Bowl", "Citrus Herb Salmon Bowl", "Bison Meatball Vegetable Bowl", "Chicken Harvest Bowl", "Turkey Meatloaf Comfort Plate"] },
    { id: "pack-biohacker", cat: "bulk", kind: "pack", name: "Biohacker Pack (5 Meals)", price: 129, img: "omega-brain", promo: "Save $10 on any 5-Meal Pack", pct: "95% (41)",
      desc: "Organ Performance, Omega Brain, Glucose Stability Steak, Ketone Performance and Ancestral Seafood.",
      meals: ["Organ Performance Box", "Omega Brain Bowl", "Glucose Stability Steak Bowl", "Ketone Performance Bowl", "Ancestral Seafood Box"] },
    { id: "pack-luxury", cat: "bulk", kind: "pack", name: "Luxury Pack (5 Meals)", price: 149, img: "lobster-citrus", badge: "Best Value", promo: "Save $10 on any 5-Meal Pack", pct: "98% (37)",
      desc: "Steak Bistro, Lobster Citrus Grain, Smoked Salmon Wellness, Herb Chicken Provençal and Bison Bourguignon.",
      meals: ["Premium Steak Bistro Bowl", "Lobster Citrus Grain Salad", "Smoked Salmon Wellness Bowl", "Herb Chicken Provençal", "Bison Bourguignon Bowl"] },
    { id: "pack-build", cat: "bulk", kind: "build", name: "Build Your Week (5 Meals)", price: 127, img: "citrus-salmon", promo: "Save $10 on any 5-Meal Pack",
      desc: "Mix any 5 lunch and dinner bowls across Comfort, Biohacking and Luxury.",
      long: "Pick exactly five lunch and dinner bowls from any lane. Repeat favorites if you like." },

    // Comfort
    { id: "steak-chimichurri", cat: "comfort", kind: "meal", name: "Grass-Fed Steak Chimichurri Bowl", price: 24, img: "steak-chimichurri", tag: "Popular", liked: "#1 Most Liked", pct: "98% (54)",
      desc: "Herb-forward chimichurri over sliced grass-fed steak, roasted vegetables and grains.", long: "Sliced grass-fed steak finished with a bright parsley, garlic and olive oil chimichurri, served over roasted seasonal vegetables and warm grains. Our most requested Comfort bowl." },
    { id: "citrus-salmon", cat: "comfort", kind: "meal", name: "Citrus Herb Salmon Bowl", price: 24, img: "citrus-salmon", tag: "High Protein", pct: "96% (38)",
      desc: "Flaky salmon with citrus brightness and garden herbs over grains and greens.", long: "Oven-roasted salmon with lemon and orange zest, fresh dill and parsley, served with herbed grains and crisp greens." },
    { id: "bison-meatball", cat: "comfort", kind: "meal", name: "Bison Meatball Vegetable Bowl", price: 23, art: "bison-meatball", tag: "High Protein",
      desc: "Lean bison meatballs nestled in seasonal roasted vegetables." },
    { id: "chicken-harvest", cat: "comfort", kind: "meal", name: "Chicken Harvest Bowl", price: 21, art: "chicken-harvest",
      desc: "Roasted chicken with harvest vegetables and warm grains." },
    { id: "turkey-meatloaf", cat: "comfort", kind: "meal", name: "Turkey Meatloaf Comfort Plate", price: 21, art: "turkey-meatloaf",
      desc: "Classic comfort, thoughtfully rebuilt. Turkey meatloaf with a tomato glaze and sides." },
    { id: "blueberry-honey", cat: "comfort", kind: "breakfast", name: "Blueberry Honey Yogurt Crunch", price: 12, img: "blueberry-honey", tag: "Popular", pct: "97% (29)",
      desc: "Creamy yogurt layered with wild blueberries, a honey drizzle and toasted crunch." },
    { id: "apple-oats", cat: "comfort", kind: "breakfast", name: "Apple Cinnamon Overnight Oats", price: 11, art: "apple-oats",
      desc: "Slow-soaked oats with warm cinnamon spice and crisp apple." },
    { id: "sweet-potato-egg", cat: "comfort", kind: "breakfast", name: "Sweet Potato Egg Breakfast Box", price: 14, art: "sweet-potato-egg", tag: "High Protein",
      desc: "Roasted sweet potato, soft eggs and herbs. Grounded and bright." },
    { id: "trail-mix", cat: "comfort", kind: "snack", name: "Dark Chocolate Cherry Trail Mix", price: 8, art: "trail-mix",
      desc: "Bittersweet chocolate, tart cherry and toasted nuts." },
    { id: "turkey-seed", cat: "comfort", kind: "snack", name: "Turkey & Seed Crunch Box", price: 10, art: "turkey-seed", tag: "High Protein",
      desc: "Savory turkey bites with seed crunch, made for on-the-go snacking." },

    // Biohacking
    { id: "organ-box", cat: "biohacking", kind: "meal", name: "Organ Performance Box", price: 27, img: "organ-box", tag: "Popular", pct: "94% (31)",
      desc: "Nose-to-tail performance nutrition, carefully prepared and balanced.", long: "A nose-to-tail box built around organ meats, served with mineral-rich vegetables and a savory finish. Prepared carefully so it eats like a proper meal." },
    { id: "omega-brain", cat: "biohacking", kind: "meal", name: "Omega Brain Bowl", price: 26, img: "omega-brain", tag: "High Protein", liked: "#2 Most Liked", pct: "97% (44)",
      desc: "Omega-rich bowl designed for focus and cognitive fuel.", long: "Omega-rich seafood, leafy greens, avocado and seeds, composed for a clean, focused afternoon." },
    { id: "glucose-steak", cat: "biohacking", kind: "meal", name: "Glucose Stability Steak Bowl", price: 27, art: "glucose-steak", tag: "High Protein",
      desc: "Protein-forward steak bowl with fiber-rich vegetables, built for steady energy." },
    { id: "ketone-bowl", cat: "biohacking", kind: "meal", name: "Ketone Performance Bowl", price: 25, img: "ketone-bowl",
      desc: "Low-carb performance plate for ketogenic days.", long: "A low-carb plate of quality fats, protein and greens, built for ketogenic days without feeling sparse." },
    { id: "ancestral-seafood", cat: "biohacking", kind: "meal", name: "Ancestral Seafood Box", price: 28, art: "ancestral-seafood",
      desc: "Ocean proteins prepared with ancestral simplicity." },
    { id: "mito-stack", cat: "biohacking", kind: "breakfast", name: "The Mito Stack", price: 15, img: "mito-stack", tag: "Popular", pct: "95% (26)",
      desc: "Mitochondria-minded breakfast stack for sustained morning energy.", long: "A layered breakfast built around nutrient-dense fats and protein for steady morning energy." },
    { id: "neuro-chia", cat: "biohacking", kind: "breakfast", name: "Neuro Fuel Chia Protocol", price: 13, art: "neuro-chia",
      desc: "Chia foundation with brain-forward fats and micronutrients." },
    { id: "kefir-bowl", cat: "biohacking", kind: "breakfast", name: "Longevity Kefir Bowl", price: 14, art: "kefir-bowl",
      desc: "Cultured kefir base made with pasteurized sheep kefir, with longevity-minded toppings." },
    { id: "fat-bombs", cat: "biohacking", kind: "snack", name: "Adaptogen Fat Bombs", price: 9, art: "fat-bombs",
      desc: "Satiating bites with adaptogenic support." },
    { id: "mineral-crunch", cat: "biohacking", kind: "snack", name: "Mineral Salt Crunch Pack", price: 8, art: "mineral-crunch",
      desc: "Mineral-rich crunch for electrolyte-minded snacking." },

    // Luxury
    { id: "steak-bistro", cat: "luxury", kind: "meal", name: "Premium Steak Bistro Bowl", price: 32, img: "steak-bistro", tag: "Popular", pct: "98% (33)",
      desc: "Steakhouse presence in a composed wellness bowl.", long: "A premium cut of steak, seared and rested, plated bistro-style with roasted sides and a rich sauce." },
    { id: "lobster-citrus", cat: "luxury", kind: "meal", name: "Lobster Citrus Grain Salad", price: 42, img: "lobster-citrus", tag: "Popular", liked: "#3 Most Liked", pct: "99% (21)",
      desc: "Sweet lobster, citrus lift and elegant grains.", long: "Sweet lobster meat tossed with citrus, herbs and elegant grains. Light, bright and unmistakably special." },
    { id: "smoked-salmon-wellness", cat: "luxury", kind: "meal", name: "Smoked Salmon Wellness Bowl", price: 29, art: "smoked-salmon-wellness",
      desc: "Silky smoked salmon over a polished wellness base." },
    { id: "chicken-provencal", cat: "luxury", kind: "meal", name: "Herb Chicken Provençal", price: 27, art: "chicken-provencal",
      desc: "Herb-roasted chicken with Provençal tomatoes, olives and herbs." },
    { id: "bison-bourguignon", cat: "luxury", kind: "meal", name: "Bison Bourguignon Bowl", price: 31, art: "bison-bourguignon",
      desc: "Slow, wine-kissed bison. Bourguignon, reimagined." },
    { id: "smoked-salmon-breakfast", cat: "luxury", kind: "breakfast", name: "Smoked Salmon Breakfast Box", price: 19, art: "smoked-salmon-breakfast",
      desc: "Silky smoked salmon with morning accompaniments." },
    { id: "labneh-berry", cat: "luxury", kind: "breakfast", name: "Vanilla Labneh Berry Pot", price: 14, art: "labneh-berry",
      desc: "Thick vanilla labneh with seasonal berries." },
    { id: "truffle-egg", cat: "luxury", kind: "breakfast", name: "Truffle Egg Box", price: 17, art: "truffle-egg",
      desc: "Truffle-kissed eggs. Luxurious and potato-free." },
    { id: "chocolate-honeycomb", cat: "luxury", kind: "snack", name: "Dark Chocolate Honeycomb Box", price: 12, img: "chocolate-honeycomb", tag: "Popular", pct: "99% (24)",
      desc: "Shatteringly crisp honeycomb coated in dark chocolate." },
    { id: "pistachio-berry", cat: "luxury", kind: "snack", name: "Pistachio Berry Protein Pot", price: 11, art: "pistachio-berry",
      desc: "Pistachio richness with bright berry and protein." },

    // Breakfast & snack add-on packs
    { id: "bfast-comfort", cat: "addons", kind: "pack", group: "Breakfast Packs", name: "Comfort Breakfast Pack (3)", price: 36, art: "breakfast-comfort",
      desc: "Three Comfort breakfasts: Blueberry Honey Yogurt Crunch, Apple Cinnamon Overnight Oats and Sweet Potato Egg Breakfast Box.",
      meals: ["Blueberry Honey Yogurt Crunch", "Apple Cinnamon Overnight Oats", "Sweet Potato Egg Breakfast Box"] },
    { id: "bfast-biohacker", cat: "addons", kind: "pack", group: "Breakfast Packs", name: "Biohacker Breakfast Pack (3)", price: 42, art: "breakfast-biohacker",
      desc: "Three Biohacking breakfasts: The Mito Stack, Neuro Fuel Chia Protocol and Longevity Kefir Bowl.",
      meals: ["The Mito Stack", "Neuro Fuel Chia Protocol", "Longevity Kefir Bowl"] },
    { id: "bfast-luxury", cat: "addons", kind: "pack", group: "Breakfast Packs", name: "Luxury Breakfast Pack (3)", price: 48, art: "breakfast-luxury",
      desc: "Three Luxury breakfasts: Smoked Salmon Breakfast Box, Vanilla Labneh Berry Pot and Truffle Egg Box.",
      meals: ["Smoked Salmon Breakfast Box", "Vanilla Labneh Berry Pot", "Truffle Egg Box"] },
    { id: "snack-comfort", cat: "addons", kind: "pack", group: "Snack Packs", name: "Comfort Snack Pack (2)", price: 16, art: "snack-comfort",
      desc: "Two Comfort snacks: Dark Chocolate Cherry Trail Mix and Turkey & Seed Crunch Box.",
      meals: ["Dark Chocolate Cherry Trail Mix", "Turkey & Seed Crunch Box"] },
    { id: "snack-biohacker", cat: "addons", kind: "pack", group: "Snack Packs", name: "Biohacker Snack Pack (2)", price: 18, art: "snack-biohacker",
      desc: "Two Biohacking snacks: Adaptogen Fat Bombs and Mineral Salt Crunch Pack.",
      meals: ["Adaptogen Fat Bombs", "Mineral Salt Crunch Pack"] },
    { id: "snack-luxury", cat: "addons", kind: "pack", group: "Snack Packs", name: "Luxury Snack Pack (2)", price: 22, art: "snack-luxury",
      desc: "Two Luxury snacks: Dark Chocolate Honeycomb Box and Pistachio Berry Protein Pot.",
      meals: ["Dark Chocolate Honeycomb Box", "Pistachio Berry Protein Pot"] },

    // Cold drink bar
    { id: "honey-milk", cat: "drinks", kind: "drink", name: "Milk + Honey", price: 11, img: "honey-milk", tag: "Iced", pct: "96% (27)",
      desc: "Pasteurized A2 milk sweetened with raw honey. Sealed and served chilled." },
    { id: "signature-karak", cat: "drinks", kind: "drink", name: "Signature Iced Karak", price: 12, img: "signature-karak", tag: "Iced", liked: "Most Liked Drink", pct: "98% (48)",
      desc: "Our house Karak, spiced and fragrant, poured over ice and sealed for the desert heat.", long: "Black tea simmered with cardamom and warming spices, blended with pasteurized A2 milk, poured over ice and sealed." },
    { id: "electrolyte-water", cat: "drinks", kind: "drink", name: "Mineral Electrolyte Water", price: 8, art: "electrolyte-water", tag: "Sealed",
      desc: "Clean mineral water with balanced electrolytes. Hydration without the neon bottle." },
    { id: "iced-coffee", cat: "drinks", kind: "drink", name: "Iced Craft Coffee", price: 10, art: "iced-coffee", tag: "Iced",
      desc: "Smooth, carefully brewed craft coffee, chilled over ice and sealed." },
    { id: "botanical-tea", cat: "drinks", kind: "drink", name: "Botanical Iced Tea", price: 8, art: "botanical-tea", tag: "Iced",
      desc: "Lightly brewed botanical tea with garden herbs, served iced." },
    { id: "aloe-water", cat: "drinks", kind: "drink", name: "Chilled Aloe Water", price: 9, art: "aloe-water", tag: "Sealed",
      desc: "Silky aloe hydration with a quiet coolness. Premium and understated." },

    // Mini market
    { id: "honey-jar", cat: "market", kind: "market", name: "Raw Nevada Wildflower Honey Jar", price: 18, art: "honey-jar", tag: "Popular",
      desc: "Raw wildflower honey from Nevada hives, unfiltered and golden." },
    { id: "bone-broth", cat: "market", kind: "market", name: "Grass-Fed Bone Broth 32oz", price: 16, art: "bone-broth",
      desc: "Slow-simmered grass-fed bone broth, 32 oz. Rich, savory and ready to warm." },
    { id: "olive-oil", cat: "market", kind: "market", name: "Single-Origin Extra Virgin Olive Oil", price: 28, art: "olive-oil",
      desc: "Cold-pressed single-origin extra virgin olive oil with a peppery finish." },
    { id: "electrolyte-refill", cat: "market", kind: "market", name: "Mineral Electrolyte Refill Jar", price: 24, art: "electrolyte-refill",
      desc: "Refill jar of our mineral electrolyte blend for water at home." },
    { id: "matcha-tin", cat: "market", kind: "market", name: "Ceremonial Matcha Tin", price: 32, art: "matcha-tin",
      desc: "Ceremonial-grade matcha, stone-ground and vivid green, in a keepsake tin." },
    { id: "salt-flakes", cat: "market", kind: "market", name: "Sea Salt Flakes", price: 14, art: "salt-flakes",
      desc: "Crisp, pyramid-shaped sea salt flakes for finishing plates." }
  ];

  var BOWLS = ITEMS.filter(function (i) { return i.kind === "meal"; });
  var DRINKS = ITEMS.filter(function (i) { return i.kind === "drink"; });
  var WEEKLY_PACKS = ["pack-comfort", "pack-biohacker", "pack-luxury", "pack-build"];

  var DEALS = [
    { icon: "%", title: "$0 delivery fee on first pack", sub: "For founding waitlist members" },
    { icon: "−$10", title: "Save $10 on any 5-Meal Pack", sub: "Comfort, Biohacker, Luxury or Build Your Week", small: true },
    { icon: "10", title: "10-Meal 2-Week Bulk Pack · $219", sub: "Save $20 vs. two Comfort Packs", add: "bulk-10" },
    { icon: "+", title: "Weekly Pack + 3 Cold Drinks · $145", sub: "Bundle a pack with three sealed drinks", add: "bundle-drinks" }
  ];

  var FEATURED = ["pack-comfort", "citrus-salmon", "pack-luxury", "omega-brain", "signature-karak", "steak-chimichurri", "pack-biohacker", "lobster-citrus", "bulk-10", "honey-milk", "chocolate-honeycomb", "pack-build"];

  var byId = {};
  ITEMS.forEach(function (i) { byId[i.id] = i; });

  var state = { cart: [], mode: "delivery", query: "" };
  try { var saved = JSON.parse(localStorage.getItem("scullery-store-cart") || "[]"); if (Array.isArray(saved)) state.cart = saved.filter(function (l) { return byId[l.id]; }); } catch (e) {}

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function money(n) { return "$" + n.toFixed(2); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function src(item) { return item.img ? IMG + item.img + ".png" : ART + item.art + ".svg"; }
  function save() { try { localStorage.setItem("scullery-store-cart", JSON.stringify(state.cart)); } catch (e) {} }

  function qtyOf(id) { return state.cart.filter(function (l) { return l.id === id; }).reduce(function (a, l) { return a + l.qty; }, 0); }
  function count() { return state.cart.reduce(function (a, l) { return a + l.qty; }, 0); }
  function subtotal() { return state.cart.reduce(function (a, l) { return a + l.qty * l.unit; }, 0); }

  
  /* ---------- media ---------- */
  function mediaHtml(item, cls) {
    return '<img class="' + cls + '" src="' + src(item) + '" alt="' + esc(item.name) + '" loading="lazy" />';
  }

  function accountDealHtml() {
    var m = window.ScullerySignup && window.ScullerySignup.getMember();
    var title = m ? "Your founding account" : "Sign up for early access";
    var sub = m ? "Hi " + esc((m.name || "").split(" ")[0] || "there") + " · view your account" : "Free founding account · no password needed";
    return '<a class="deal-card deal-card-flat deal-card-account" href="account.html"><span class="deal-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 12a4.5 4.5 0 1 0-4.5-4.5A4.5 4.5 0 0 0 12 12zm0 2.2c-3.6 0-8 1.8-8 4.6V21h16v-2.2c0-2.8-4.4-4.6-8-4.6z"/></svg></span><div class="deal-text"><strong>' + esc(title) + "</strong><span>" + sub + '</span></div><span class="deal-chev" aria-hidden="true">›</span></a>';
  }

  /* ---------- deals ---------- */
  function renderDeals() {
    $("#deals-row").innerHTML = DEALS.map(function (d) {
      return '<div class="deal-card' + (d.add ? " is-clickable" : "") + '"' + (d.add ? ' data-open="' + d.add + '" role="button" tabindex="0"' : "") + '>' +
        '<span class="deal-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M21.4 11.6 12.4 2.6A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z"/></svg></span>' +
        '<div class="deal-text"><strong>' + esc(d.title) + "</strong><span>" + esc(d.sub) + "</span></div>" +
        (d.add ? '<span class="deal-chev" aria-hidden="true">›</span>' : "") + "</div>";
    }).join("") +
    '<div class="deal-card deal-card-flat"><span class="deal-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M21.4 11.6 12.4 2.6A2 2 0 0 0 11 2H4a2 2 0 0 0-2 2v7a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l7-7a2 2 0 0 0 0-2.8zM6.5 8A1.5 1.5 0 1 1 8 6.5 1.5 1.5 0 0 1 6.5 8z"/></svg></span><div class="deal-text"><strong>Vote on the launch menu</strong><span><a href="questionnaire.html">2-minute questionnaire →</a></span></div></div>';
    $("#deals-row").insertAdjacentHTML("beforeend", accountDealHtml());
  }

  /* ---------- categories ---------- */
  var TAB_LABELS = { bulk: "Bulk Deals", comfort: "Comfort", biohacking: "Biohacking", luxury: "Luxury", addons: "Breakfast & Snacks", drinks: "Cold Drinks", market: "Mini Market" };
  function renderCats() {
    $("#cat-list").innerHTML = '<li><button type="button" data-cat="featured" class="is-active">Featured Items</button></li>' + CATEGORIES.map(function (c) {
      return '<li><button type="button" data-cat="' + c.id + '">' + esc(TAB_LABELS[c.id] || c.short) + "</button></li>";
    }).join("");
    $("#cats-sheet-list").innerHTML = '<li><button type="button" data-cat="featured">Featured Items</button></li>' + CATEGORIES.map(function (c) {
      var n = ITEMS.filter(function (it) { return it.cat === c.id; }).length;
      return '<li><button type="button" data-cat="' + c.id + '">' + esc(c.name) + '<span class="cat-n">' + n + "</span></button></li>";
    }).join("");
  }

  /* ---------- cards ---------- */
  function plusHtml(item) {
    var q = qtyOf(item.id);
    var needsChoice = ["build", "bulk", "bundle"].indexOf(item.kind) !== -1;
    if (q > 0 && !needsChoice) {
      return '<span class="qty-pill"><button type="button" data-dec="' + item.id + '" aria-label="Remove one ' + esc(item.name) + '">−</button><span>' + q + '</span><button type="button" data-inc="' + item.id + '" aria-label="Add one ' + esc(item.name) + '">+</button></span>';
    }
    if (q > 0) return '<span class="plus-btn in-cart">' + q + "</span>";
    return '<button class="plus-btn" type="button" data-quick="' + item.id + '" aria-label="Add ' + esc(item.name) + '">+</button>';
  }

  function priceHtml(item) {
    return '<span class="price">' + money(item.price) + "</span>" + (item.compare ? ' <span class="compare">' + money(item.compare) + "</span>" : "");
  }

  function metaHtml(item) {
    var bits = [];
    if (item.pct) bits.push('<span class="liked-pct"><span class="thumb" aria-hidden="true">👍</span> ' + esc(item.pct) + "</span>");
    if (item.liked) bits.push('<span class="liked-rank">' + esc(item.liked) + "</span>");
    if (item.badge && !item.liked) bits.push('<span class="liked-rank">' + esc(item.badge) + "</span>");
    if (item.tag && !item.pct) bits.push('<span class="liked-tag">' + esc(item.tag) + "</span>");
    var s = bits.length ? '<p class="row-meta">' + bits.join('<span class="dot">•</span>') + "</p>" : "";
    if (item.promo) s += '<p class="row-promo">' + esc(item.promo) + "</p>";
    return s;
  }

  function rowHtml(item) {
    return '<article class="menu-row" data-open="' + item.id + '" data-id="' + item.id + '" tabindex="0" role="button" aria-label="' + esc(item.name) + '">' +
      '<div class="row-info">' +
        '<h3 class="row-name">' + esc(item.name) + "</h3>" +
        '<p class="row-price">' + priceHtml(item) + (item.kind === "pack" && item.cat === "bulk" ? ' <span class="per">· ' + money(item.price / 5) + "/meal</span>" : "") + "</p>" +
        '<p class="row-desc">' + esc(item.desc) + "</p>" +
        metaHtml(item) +
      "</div>" +
      '<div class="row-media">' + mediaHtml(item, "row-img") +
        (item.badge ? '<span class="photo-badge">' + esc(item.badge) + "</span>" : "") +
        plusHtml(item) + "</div>" +
    "</article>";
  }

  function featCard(item) {
    return '<article class="feat-card" data-open="' + item.id + '" data-id="' + item.id + '" tabindex="0" role="button" aria-label="' + esc(item.name) + '">' +
      '<div class="feat-media">' + mediaHtml(item, "feat-img") +
        (item.badge ? '<span class="photo-badge">' + esc(item.badge) + "</span>" : "") +
        plusHtml(item) + "</div>" +
      '<h3 class="feat-name">' + esc(item.name) + "</h3>" +
      '<p class="feat-price">' + priceHtml(item) + (item.pct ? ' <span class="feat-pct"><span class="thumb" aria-hidden="true">👍</span> ' + esc(item.pct) + "</span>" : "") + "</p>" +
      (item.liked ? '<p class="liked-rank feat-rank">' + esc(item.liked) + "</p>" : "") +
    "</article>";
  }

  function featuredHtml() {
    return '<section class="menu-section featured-section" id="sec-featured" data-cat="featured">' +
      '<div class="section-head"><h2>Featured Items</h2></div>' +
      '<div class="carousel" id="featured-carousel">' + FEATURED.map(function (id) { return featCard(byId[id]); }).join("") + "</div>" +
    "</section>";
  }

  function matches(item, q) {
    if (!q) return true;
    var hay = (item.name + " " + item.desc + " " + (item.long || "") + " " + (item.meals || []).join(" ") + " " + item.cat).toLowerCase();
    return q.toLowerCase().split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
  }

  function renderFeed() {
    var q = state.query.trim();
    var html = "";
    var total = 0;
    if (!q) html += featuredHtml();
    CATEGORIES.forEach(function (c) {
      var items = ITEMS.filter(function (it) { return it.cat === c.id && matches(it, q); });
      if (!items.length) return;
      total += items.length;
      html += '<section class="menu-section" id="sec-' + c.id + '" data-cat="' + c.id + '">';
      html += '<div class="section-head"><h2>' + esc(c.name) + '</h2><p>' + esc(c.blurb) + "</p></div>";
      if (c.id === "addons") {
        ["Breakfast Packs", "Snack Packs"].forEach(function (g) {
          var gi = items.filter(function (it) { return it.group === g; });
          if (!gi.length) return;
          html += '<h3 class="subgroup">' + g + '</h3><div class="row-list">' + gi.map(rowHtml).join("") + "</div>";
        });
      } else if (c.id === "comfort" || c.id === "biohacking" || c.id === "luxury") {
        [["meal", "Lunch & Dinner"], ["breakfast", "Breakfast"], ["snack", "Snacks"]].forEach(function (g) {
          var gi = items.filter(function (it) { return it.kind === g[0]; });
          if (!gi.length) return;
          html += '<h3 class="subgroup">' + g[1] + '</h3><div class="row-list">' + gi.map(rowHtml).join("") + "</div>";
        });
      } else {
        html += '<div class="row-list">' + items.map(rowHtml).join("") + "</div>";
      }
      html += "</section>";
    });
    if (q) {
      html = '<div class="search-summary"><strong>' + total + "</strong> result" + (total === 1 ? "" : "s") + ' for “' + esc(q) + '”</div>' + html;
      if (!total) html += '<div class="empty-results"><p>No items match “' + esc(q) + '”.</p><p>Try “steak”, “salmon”, “pack”, “karak” or “honey”.</p></div>';
    }
    $("#feed").innerHTML = html;
  }

  /* ---------- cart ---------- */
  function addLine(id, qty, opts, unit) {
    opts = opts || [];
    var key = id + "|" + opts.join(";");
    var line = state.cart.filter(function (l) { return l.key === key; })[0];
    if (line) line.qty += qty;
    else state.cart.push({ key: key, id: id, qty: qty, opts: opts, unit: unit != null ? unit : byId[id].price });
    save(); renderAll();
  }

  function renderCartBar() {
    var n = count();
    $("#cart-bar-wrap").hidden = n === 0;
    $("#cart-bar-count").textContent = n;
    $("#cart-bar-total").textContent = money(subtotal());
    document.body.classList.toggle("has-cart", n > 0);
  }

  function cartAccountHtml() {
    var m = window.ScullerySignup && window.ScullerySignup.getMember();
    return m
      ? '<a class="cart-account-link" href="account.html">Signed in as ' + esc(m.email) + ' · View account</a>'
      : '<a class="cart-account-link" href="account.html">Sign up for early access</a>';
  }

  function renderCart() {
    var body = $("#cart-body"), foot = $("#cart-foot");
    renderCartBar();
    $("#cart-mode").textContent = (state.mode === "delivery" ? "Delivery" : "Pickup") + " · Las Vegas, NV · Launching soon";
    if (!state.cart.length) {
      body.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34"><path fill="currentColor" d="M7 18a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM7.2 14h9.5c.8 0 1.4-.4 1.8-1.1L22 6H6.2l-.9-2H1v2h3l3.6 7.6-1.4 2.4C5.5 17.4 6.5 19 8 19h12v-2H8l1.1-2-.9-1z"/></svg></div><p class="cart-empty-title">Your bag is empty</p><p>Add packs, bowls, drinks or pantry items to build your launch order vote.</p></div>';
      foot.innerHTML = '<button class="btn-reserve" type="button" disabled>Reserve on Waitlist (Free Preview)</button><p class="cart-fine">Pre-launch preview · nothing is charged</p>' + cartAccountHtml();
      return;
    }
    body.innerHTML = '<ul class="cart-lines">' + state.cart.map(function (l, idx) {
      var it = byId[l.id];
      return '<li class="cart-line">' +
        '<img class="cart-line-img" src="' + src(it) + '" alt="" />' +
        '<div class="cart-line-info"><p class="cart-line-name">' + esc(it.name) + "</p>" + (l.opts.length ? '<p class="cart-line-opts">' + esc(l.opts.join(" · ")) + "</p>" : "") +
        '<div class="stepper"><button type="button" data-line="' + idx + '" data-d="-1" aria-label="Decrease">−</button><span>' + l.qty + '</span><button type="button" data-line="' + idx + '" data-d="1" aria-label="Increase">+</button></div></div>' +
        '<div class="cart-line-price">' + money(l.unit * l.qty) + "</div>" +
      "</li>";
    }).join("") + "</ul>";
    var sub = subtotal();
    var feeLabel = state.mode === "delivery" ? "Delivery fee" : "Pickup fee";
    var feeVal = state.mode === "delivery" ? '<s>$4.99</s> $0.00' : "$0.00";
    foot.innerHTML =
      '<div class="cart-row"><span>Subtotal</span><span>' + money(sub) + "</span></div>" +
      '<div class="cart-row muted"><span>' + feeLabel + '</span><span class="fee-val">' + feeVal + "</span></div>" +
      '<div class="cart-row total"><span>Estimated total</span><span>' + money(sub) + "</span></div>" +
      '<button class="btn-reserve" type="button" id="reserve-open">Reserve on Waitlist (Free Preview)</button>' +
      '<p class="cart-fine">Pre-launch preview · nothing is charged</p>' + cartAccountHtml();
  }

  function renderAll() { renderFeed(); renderCart(); spySoon(); }

  /* ---------- item modal ---------- */
  var modalItem = null, modalQty = 1, modalSel = {};

  function optionGroups(item) {
    var k = item.kind;
    if (k === "build") return { type: "pick", label: "Pick your 5 bowls", need: 5, pool: BOWLS };
    if (k === "bulk") return { type: "pick", label: "Pick your 10 bowls", need: 10, pool: BOWLS };
    if (k === "bundle") return { type: "bundle" };
    if (k === "pack") return { type: "confirm", label: "What's in the pack", meals: item.meals || [] };
    if (k === "drink") return { type: "drink" };
    if (k === "market") return { type: "market" };
    return { type: "meal" };
  }

  function checkRow(label, checked) {
    return '<label class="opt-row"><span class="opt-label">' + esc(label) + '</span><input type="checkbox" data-opt="' + esc(label) + '"' + (checked ? " checked" : "") + ' /><span class="opt-box" aria-hidden="true"></span></label>';
  }
  function radioRow(group, label, checked) {
    return '<label class="opt-row"><span class="opt-label">' + esc(label) + '</span><input type="radio" name="' + group + '" data-radio="' + group + '" value="' + esc(label) + '"' + (checked ? " checked" : "") + ' /><span class="opt-radio" aria-hidden="true"></span></label>';
  }
  function pickListHtml(pool, counts, prefix) {
    return '<div class="pick-list">' + pool.map(function (b) {
      var n = counts[b.id] || 0;
      return '<div class="pick-row' + (n ? " is-picked" : "") + '"><img src="' + src(b) + '" alt="" /><span class="pick-name">' + esc(b.name) + '<small>' + esc(catName(b.cat)) + "</small></span>" +
        '<span class="stepper stepper-sm"><button type="button" data-pick="' + prefix + b.id + '" data-d="-1" aria-label="Remove">−</button><span>' + n + '</span><button type="button" data-pick="' + prefix + b.id + '" data-d="1" aria-label="Add">+</button></span></div>';
    }).join("") + "</div>";
  }
  function catName(id) { return TAB_LABELS[id] || id; }

  function renderOptions() {
    var item = modalItem, g = optionGroups(item), h = "";
    if (g.type === "meal") {
      h += '<div class="opt-group"><div class="opt-head"><h3>Preferences</h3><span>Optional</span></div>' +
        checkRow("Sauce on the side") + checkRow("Include utensils") + checkRow("Extra napkins") + "</div>";
    } else if (g.type === "drink") {
      h += '<div class="opt-group"><div class="opt-head"><h3>Ice level</h3><span>Choose 1</span></div>' +
        radioRow("ice", "Regular ice", true) + radioRow("ice", "Light ice") + radioRow("ice", "Extra ice") + "</div>";
      var milk = item.id === "honey-milk" || item.id === "signature-karak";
      h += '<p class="opt-note-block">' + (milk ? "Made with pasteurized A2 milk. " : "") + "Sealed and served cold. Cold drinks only.</p>";
    } else if (g.type === "market") {
      h += '<p class="opt-note-block">Pantry item from the Scullery Mini Market. Add it to your pack order.</p>';
    } else if (g.type === "confirm") {
      h += '<div class="opt-group"><div class="opt-head"><h3>' + g.label + '</h3><span>Included</span></div>' +
        g.meals.map(function (m) { return checkRow(m, true); }).join("") + "</div>";
      h += '<div class="opt-group"><div class="opt-head"><h3>Preferences</h3><span>Optional</span></div>' + checkRow("Sauce on the side") + checkRow("Include utensils") + "</div>";
    } else if (g.type === "pick") {
      var picked = sum(modalSel.counts);
      h += '<div class="opt-group"><div class="opt-head"><h3>' + g.label + '</h3><span class="pick-count' + (picked === g.need ? " done" : "") + '">' + picked + " of " + g.need + " selected</span></div>" +
        pickListHtml(g.pool, modalSel.counts, "") + "</div>";
    } else if (g.type === "bundle") {
      h += '<div class="opt-group"><div class="opt-head"><h3>Choose your weekly pack</h3><span>Choose 1</span></div>' +
        WEEKLY_PACKS.map(function (pid, i) { var p = byId[pid]; return radioRow("lane", p.name + " · " + money(p.price), i === 0); }).join("") + "</div>";
      var d = sum(modalSel.drinks);
      h += '<div class="opt-group"><div class="opt-head"><h3>Choose 3 cold drinks</h3><span class="pick-count' + (d === 3 ? " done" : "") + '">' + d + ' of 3 selected</span></div>' + pickListHtml(DRINKS, modalSel.drinks, "d:") + "</div>";
    }
    $("#item-modal-options").innerHTML = h;
    updateAddBtn();
  }
  function sum(o) { return Object.keys(o).reduce(function (a, k) { return a + o[k]; }, 0); }

  function modalReady() {
    var g = optionGroups(modalItem);
    if (g.type === "pick") return sum(modalSel.counts) === g.need;
    if (g.type === "bundle") return sum(modalSel.drinks) === 3;
    return true;
  }

  function updateAddBtn() {
    var btn = $("#item-modal-add");
    var ok = modalReady();
    btn.disabled = !ok;
    btn.textContent = ok ? "Add to Cart · " + money(modalItem.price * modalQty) : (modalItem.kind === "bundle" ? "Choose 3 drinks to continue" : "Finish choosing your bowls");
    $("#item-modal-qty").textContent = modalQty;
  }

  function openItem(id) {
    var item = byId[id]; if (!item) return;
    modalItem = item; modalQty = 1; modalSel = { counts: {}, drinks: {} };
    $("#item-modal-media").innerHTML = '<img src="' + src(item) + '" alt="' + esc(item.name) + '" />' + (item.badge ? '<span class="photo-badge">' + esc(item.badge) + "</span>" : "");
    $("#item-modal-title").textContent = item.name;
    $("#item-modal-price").innerHTML = priceHtml(item) + (item.liked || item.pct ? ' <span class="modal-liked">' + (item.pct ? "👍 " + esc(item.pct) : "") + (item.liked ? (item.pct ? " · " : "") + esc(item.liked) : "") + "</span>" : "");
    $("#item-modal-desc").textContent = item.long || item.desc;
    renderOptions();
    $(".item-modal-scroll").scrollTop = 0;
    showModal($("#item-modal"));
  }

  function collectOpts() {
    var item = modalItem, g = optionGroups(item), opts = [];
    if (g.type === "pick") {
      g.pool.forEach(function (b) { var n = modalSel.counts[b.id]; if (n) opts.push(n > 1 ? n + "× " + b.name : b.name); });
    } else if (g.type === "bundle") {
      var lane = $('#item-modal input[data-radio="lane"]:checked');
      if (lane) opts.push(lane.value.split(" · ")[0]);
      DRINKS.forEach(function (b) { var n = modalSel.drinks[b.id]; if (n) opts.push(n > 1 ? n + "× " + b.name : b.name); });
    } else {
      $$("#item-modal input[data-opt]").forEach(function (c) {
        if (g.type === "confirm" && g.meals.indexOf(c.getAttribute("data-opt")) !== -1) { if (!c.checked) opts.push("No " + c.getAttribute("data-opt")); }
        else if (c.checked) opts.push(c.getAttribute("data-opt"));
      });
      var ice = $('#item-modal input[data-radio="ice"]:checked');
      if (ice && ice.value !== "Regular ice") opts.push(ice.value);
    }
    return opts;
  }

  /* ---------- sheets & modals ---------- */
  var lastFocus = null;
  function lockScroll(on) { document.body.classList.toggle("no-scroll", on); }
  var exitTimers = {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function showModal(m) {
    lastFocus = document.activeElement;
    clearTimeout(exitTimers[m.id]);
    m.classList.remove("is-closing");
    m.hidden = false; lockScroll(true);
    m.classList.remove("is-open");
    void m.offsetWidth;
    requestAnimationFrame(function () { m.classList.add("is-open"); });
  }
  function hideModals() {
    $$(".modal").forEach(function (m) {
      if (m.hidden || m.classList.contains("is-closing")) return;
      m.classList.remove("is-open");
      m.classList.add("is-closing");
      exitTimers[m.id] = setTimeout(function () {
        m.hidden = true; m.classList.remove("is-closing");
        if ($$(".modal").every(function (x) { return x.hidden; }) && $("#cart-sheet").hidden && $("#cats-sheet").hidden) lockScroll(false);
      }, reduceMotion ? 0 : 240);
    });
  }
  function openSheet(id) {
    clearTimeout(exitTimers[id]); clearTimeout(exitTimers.bd);
    $("#sheet-backdrop").hidden = false; $(id).hidden = false; lockScroll(true);
    requestAnimationFrame(function () { requestAnimationFrame(function () { $(id).classList.add("is-open"); $("#sheet-backdrop").classList.add("is-open"); }); });
  }
  function closeSheets() {
    ["#cart-sheet", "#cats-sheet"].forEach(function (id) {
      var s = $(id);
      if (s.hidden) return;
      s.classList.remove("is-open");
      exitTimers[id] = setTimeout(function () { if (!s.classList.contains("is-open")) s.hidden = true; }, reduceMotion ? 0 : 300);
    });
    var bd = $("#sheet-backdrop");
    bd.classList.remove("is-open");
    exitTimers.bd = setTimeout(function () { if (!bd.classList.contains("is-open")) bd.hidden = true; }, reduceMotion ? 0 : 300);
    if ($$(".modal").every(function (m) { return m.hidden; })) lockScroll(false);
  }

  /* ---------- reserve modal ---------- */
  function openReserve() {
    if (!state.cart.length) return;
    closeSheets();
    var rows = state.cart.map(function (l) { return '<li><span>' + l.qty + " × " + esc(byId[l.id].name) + (l.opts.length ? '<small>' + esc(l.opts.join(" · ")) + "</small>" : "") + "</span><span>" + money(l.unit * l.qty) + "</span></li>"; }).join("");
    $("#reserve-content").innerHTML =
      '<p class="eyebrow-sm">Pre-launch preview · Free</p>' +
      '<h2 id="reserve-title">Reserve on the Scullery Market waitlist</h2>' +
      '<p class="reserve-lead">Save this order as your vote. We\'ll reach out when ordering opens in Las Vegas. No payment, nothing is charged.</p>' +
      '<ul class="reserve-lines">' + rows + '</ul>' +
      '<div class="reserve-total"><span>Estimated total (' + (state.mode === "delivery" ? "Delivery" : "Pickup") + ')</span><span>' + money(subtotal()) + "</span></div>" +
      '<form id="reserve-form" novalidate>' +
        '<label>Email<input type="email" name="email" placeholder="you@email.com" required /></label>' +
        '<label>ZIP code<input type="text" name="zip" inputmode="numeric" maxlength="5" placeholder="89101" required /></label>' +
        '<p class="form-error" id="reserve-error" hidden>Please enter a valid email and a 5-digit ZIP code.</p>' +
        '<button class="btn-reserve" type="submit">Save My Order Vote</button>' +
      "</form>";
    var member = window.ScullerySignup && window.ScullerySignup.getMember();
    if (member) {
      var rf = $("#reserve-form");
      if (rf) { rf.email.value = member.email || ""; rf.zip.value = member.zip || ""; }
    }
    showModal($("#reserve-modal"));
  }

  function submitReserve(form) {
    var email = form.email.value.trim(), zip = form.zip.value.trim();
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && /^\d{5}$/.test(zip);
    $("#reserve-error").hidden = ok;
    if (!ok) return;
    var vote = { email: email, zip: zip, mode: state.mode, items: state.cart, subtotal: subtotal(), at: new Date().toISOString() };
    if (window.ScullerySignup) {
      var mem = window.ScullerySignup.upsertMember({ email: email, zip: zip, source: "cart-waitlist" });
      window.ScullerySignup.sendMember(mem, { orderVote: { mode: state.mode, items: state.cart, subtotal: subtotal() } });
      renderDeals(); renderCart();
    }
    try { var all = JSON.parse(localStorage.getItem("scullery-order-votes") || "[]"); all.push(vote); localStorage.setItem("scullery-order-votes", JSON.stringify(all)); } catch (e) {}
    $("#reserve-content").innerHTML =
      '<div class="reserve-success"><div class="success-mark" aria-hidden="true">✓</div><h2 id="reserve-title">You\'re on the list</h2>' +
      "<p>Your order vote is saved for <strong>" + esc(email) + "</strong> in " + esc(zip) + ". We'll be in touch before launch.</p>" +
      '<a class="btn-reserve" href="questionnaire.html">Vote on more menu items</a>' +
      '<a class="btn-ghost" href="account.html">View my founding account</a>' +
      '<button class="btn-ghost" type="button" data-close>Keep browsing</button></div>';
  }

  /* ---------- toast ---------- */
  var toastT;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 1800); }

  /* ---------- mode ---------- */
  function setMode(mode) {
    state.mode = mode;
    $$(".mode-btn").forEach(function (b) { var on = b.getAttribute("data-mode") === mode; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", on ? "true" : "false"); });
    if (mode === "delivery") { $("#fee-title").textContent = "$0 delivery fee, first pack"; $("#time-title").textContent = "Launching soon"; $("#time-sub").textContent = "Las Vegas delivery"; }
    else { $("#fee-title").textContent = "Free pickup at launch"; $("#time-title").textContent = "Launching soon"; $("#time-sub").textContent = "Pickup window TBA"; }
    renderCart();
  }

  /* ---------- search ---------- */
  function openSearch() {
    $("#cover-search").hidden = false;
    $("#store-search").focus();
  }
  function closeSearch() {
    $("#cover-search").hidden = true;
    setQuery("");
  }
  function setQuery(q) {
    state.query = q;
    $("#store-search").value = q;
    renderFeed(); spySoon();
  }

  /* ---------- scroll spy ---------- */
  function stickyOffset() {
    var h = $("#m-header").offsetHeight + $("#tabs").offsetHeight;
    return h + 8;
  }
  var activeCat = null;
  function setActiveCat(id) {
    if (id === activeCat) return;
    activeCat = id;
    $$("#cat-list [data-cat]").forEach(function (b) {
      var on = b.getAttribute("data-cat") === id;
      b.classList.toggle("is-active", on);
      if (on) {
        var list = $("#cat-list");
        var li = b.parentElement;
        var left = li.offsetLeft - list.clientWidth / 2 + li.offsetWidth / 2;
        list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    });
    $$("#cats-sheet-list [data-cat]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-cat") === id); });
  }
  function currentCat() {
    var secs = $$(".menu-section"); if (!secs.length) return null;
    var off = stickyOffset() + 12;
    var cur = secs[0];
    secs.forEach(function (s) { if (s.getBoundingClientRect().top - off <= 0) cur = s; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) cur = secs[secs.length - 1];
    return cur.getAttribute("data-cat");
  }
  var spyObserver = null;
  function spy() {
    if (spyObserver) spyObserver.disconnect();
    var secs = $$(".menu-section");
    if (secs.length && "IntersectionObserver" in window) {
      spyObserver = new IntersectionObserver(function () { var c = currentCat(); if (c) setActiveCat(c); }, { rootMargin: "-100px 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] });
      secs.forEach(function (s) { spyObserver.observe(s); });
    }
    var c = currentCat(); if (c) setActiveCat(c);
  }
  var spyT;
  function spySoon() { clearTimeout(spyT); spyT = setTimeout(spy, 30); }
  window.addEventListener("scroll", function () {
    var c = currentCat(); if (c) setActiveCat(c);
    var cover = $("#cover");
    $("#m-header").classList.toggle("is-visible", window.scrollY > cover.offsetHeight - 56);
  }, { passive: true });

  function scrollToCat(id) {
    if (state.query) setQuery("");
    var sec = $("#sec-" + id);
    if (!sec) return;
    var y = sec.getBoundingClientRect().top + window.scrollY - stickyOffset();
    window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
  }

  /* ---------- events ---------- */
  document.addEventListener("click", function (e) {
    var t = e.target;
    var quick = t.closest("[data-quick]");
    if (quick) { e.stopPropagation(); var it = byId[quick.getAttribute("data-quick")]; if (["build", "bulk", "bundle"].indexOf(it.kind) !== -1) openItem(it.id); else addLine(it.id, 1); return; }
    var inc = t.closest("[data-inc]");
    if (inc) { e.stopPropagation(); addLine(inc.getAttribute("data-inc"), 1); return; }
    var dec = t.closest("[data-dec]");
    if (dec) {
      e.stopPropagation(); var id = dec.getAttribute("data-dec");
      for (var i = state.cart.length - 1; i >= 0; i--) { if (state.cart[i].id === id) { state.cart[i].qty--; if (state.cart[i].qty <= 0) state.cart.splice(i, 1); break; } }
      save(); renderAll(); return;
    }
    var line = t.closest("[data-line]");
    if (line) { var idx = +line.getAttribute("data-line"); var l = state.cart[idx]; if (l) { l.qty += +line.getAttribute("data-d"); if (l.qty <= 0) state.cart.splice(idx, 1); save(); renderCart(); renderFeed(); } return; }
    var pick = t.closest("[data-pick]");
    if (pick) {
      var pid = pick.getAttribute("data-pick"), d = +pick.getAttribute("data-d");
      var bag = modalSel.counts, need = modalItem.kind === "bulk" ? 10 : 5;
      if (pid.indexOf("d:") === 0) { bag = modalSel.drinks; need = 3; pid = pid.slice(2); }
      var total = sum(bag);
      var cur = bag[pid] || 0;
      if (d > 0 && total < need) bag[pid] = cur + 1;
      if (d < 0 && cur > 0) bag[pid] = cur - 1;
      renderOptions(); return;
    }
    if (t.closest("[data-close]")) { hideModals(); return; }
    if (t.classList && t.classList.contains("modal")) { hideModals(); return; }
    var step = t.closest("#item-modal-stepper [data-step]");
    if (step) { modalQty = Math.max(1, modalQty + (+step.getAttribute("data-step"))); updateAddBtn(); return; }
    if (t.closest("#item-modal-add")) { if (!modalReady()) return; addLine(modalItem.id, modalQty, collectOpts()); hideModals(); return; }
    if (t.closest("#reserve-open")) { openReserve(); return; }
    if (t.closest("#cart-bar")) { openSheet("#cart-sheet"); return; }
    if (t.closest("[data-close-cart]") || t.id === "sheet-backdrop") { closeSheets(); return; }
    if (t.closest("#tabs-menu")) { openSheet("#cats-sheet"); return; }
    var cat = t.closest("[data-cat]");
    if (cat && (cat.closest("#cat-list") || cat.closest("#cats-sheet-list"))) {
      if (cat.closest("#cats-sheet-list")) closeSheets();
      scrollToCat(cat.getAttribute("data-cat"));
      return;
    }
    var mode = t.closest(".mode-btn");
    if (mode) { setMode(mode.getAttribute("data-mode")); return; }
    if (t.closest("[data-search-open]")) { openSearch(); return; }
    if (t.closest("#search-cancel")) { closeSearch(); return; }
    if (t.closest("#cover-back") || t.closest("#hdr-back")) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (t.closest("#share-btn")) { share(); return; }
    var open = t.closest("[data-open]");
    if (open && !t.closest(".modal")) { openItem(open.getAttribute("data-open")); return; }
  });

  function share() {
    var url = location.href;
    if (navigator.share) { navigator.share({ title: "Scullery Market", text: "Scullery Market — launching soon in Las Vegas", url: url }).catch(function () {}); return; }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(function () { toast("Link copied"); }, function () { toast("Scullery Market · Las Vegas"); });
    else toast("Scullery Market · Las Vegas");
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { hideModals(); closeSheets(); }
    if ((e.key === "Enter" || e.key === " ") && e.target.matches && e.target.matches("[data-open][tabindex]")) { e.preventDefault(); openItem(e.target.getAttribute("data-open")); }
  });
  document.addEventListener("submit", function (e) { if (e.target.id === "reserve-form") { e.preventDefault(); submitReserve(e.target); } });
  $("#store-search").addEventListener("input", function (e) {
    state.query = e.target.value; renderFeed(); spySoon();
    if (state.query) { var f = $("#tabs").getBoundingClientRect().top + window.scrollY - $("#m-header").offsetHeight; window.scrollTo({ top: Math.max(0, f) }); }
  });

  renderDeals(); renderCats(); renderAll();

  window.SculleryStore = { add: function (id, q) { addLine(id, q || 1); }, open: openItem, clear: function () { state.cart = []; save(); renderAll(); }, state: state };
})();
