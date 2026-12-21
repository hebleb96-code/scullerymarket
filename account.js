/* Scullery Market — Sign Up / Account page logic.
   The signup endpoint is configured once, at the top of signup.js (SCULLERY_SIGNUP_ENDPOINT). */
(function () {
  "use strict";

  var S = window.ScullerySignup;
  var LANES = ["Comfort", "Biohacking", "Luxury", "Mix of All"];
  var CATALOG = {"bulk-10":["10-Meal 2-Week Bulk Pack","images/art/pack-bulk.svg"],"bundle-drinks":["Weekly Pack + 3 Cold Drinks Bundle","images/art/pack-drink-bundle.svg"],"pack-comfort":["Comfort Pack (5 Meals)","images/steak-chimichurri.png"],"pack-biohacker":["Biohacker Pack (5 Meals)","images/omega-brain.png"],"pack-luxury":["Luxury Pack (5 Meals)","images/lobster-citrus.png"],"pack-build":["Build Your Week (5 Meals)","images/citrus-salmon.png"],"steak-chimichurri":["Grass-Fed Steak Chimichurri Bowl","images/steak-chimichurri.png"],"citrus-salmon":["Citrus Herb Salmon Bowl","images/citrus-salmon.png"],"bison-meatball":["Bison Meatball Vegetable Bowl","images/art/bison-meatball.svg"],"chicken-harvest":["Chicken Harvest Bowl","images/art/chicken-harvest.svg"],"turkey-meatloaf":["Turkey Meatloaf Comfort Plate","images/art/turkey-meatloaf.svg"],"blueberry-honey":["Blueberry Honey Yogurt Crunch","images/blueberry-honey.png"],"apple-oats":["Apple Cinnamon Overnight Oats","images/art/apple-oats.svg"],"sweet-potato-egg":["Sweet Potato Egg Breakfast Box","images/art/sweet-potato-egg.svg"],"trail-mix":["Dark Chocolate Cherry Trail Mix","images/art/trail-mix.svg"],"turkey-seed":["Turkey & Seed Crunch Box","images/art/turkey-seed.svg"],"organ-box":["Organ Performance Box","images/organ-box.png"],"omega-brain":["Omega Brain Bowl","images/omega-brain.png"],"glucose-steak":["Glucose Stability Steak Bowl","images/art/glucose-steak.svg"],"ketone-bowl":["Ketone Performance Bowl","images/ketone-bowl.png"],"ancestral-seafood":["Ancestral Seafood Box","images/art/ancestral-seafood.svg"],"mito-stack":["The Mito Stack","images/mito-stack.png"],"neuro-chia":["Neuro Fuel Chia Protocol","images/art/neuro-chia.svg"],"kefir-bowl":["Longevity Kefir Bowl","images/art/kefir-bowl.svg"],"fat-bombs":["Adaptogen Fat Bombs","images/art/fat-bombs.svg"],"mineral-crunch":["Mineral Salt Crunch Pack","images/art/mineral-crunch.svg"],"steak-bistro":["Premium Steak Bistro Bowl","images/steak-bistro.png"],"lobster-citrus":["Lobster Citrus Grain Salad","images/lobster-citrus.png"],"smoked-salmon-wellness":["Smoked Salmon Wellness Bowl","images/art/smoked-salmon-wellness.svg"],"chicken-provencal":["Herb Chicken Provençal","images/art/chicken-provencal.svg"],"bison-bourguignon":["Bison Bourguignon Bowl","images/art/bison-bourguignon.svg"],"smoked-salmon-breakfast":["Smoked Salmon Breakfast Box","images/art/smoked-salmon-breakfast.svg"],"labneh-berry":["Vanilla Labneh Berry Pot","images/art/labneh-berry.svg"],"truffle-egg":["Truffle Egg Box","images/art/truffle-egg.svg"],"chocolate-honeycomb":["Dark Chocolate Honeycomb Box","images/chocolate-honeycomb.png"],"pistachio-berry":["Pistachio Berry Protein Pot","images/art/pistachio-berry.svg"],"bfast-comfort":["Comfort Breakfast Pack (3)","images/art/breakfast-comfort.svg"],"bfast-biohacker":["Biohacker Breakfast Pack (3)","images/art/breakfast-biohacker.svg"],"bfast-luxury":["Luxury Breakfast Pack (3)","images/art/breakfast-luxury.svg"],"snack-comfort":["Comfort Snack Pack (2)","images/art/snack-comfort.svg"],"snack-biohacker":["Biohacker Snack Pack (2)","images/art/snack-biohacker.svg"],"snack-luxury":["Luxury Snack Pack (2)","images/art/snack-luxury.svg"],"honey-milk":["Milk + Honey","images/honey-milk.png"],"signature-karak":["Signature Iced Karak","images/signature-karak.png"],"electrolyte-water":["Mineral Electrolyte Water","images/art/electrolyte-water.svg"],"iced-coffee":["Iced Craft Coffee","images/art/iced-coffee.svg"],"botanical-tea":["Botanical Iced Tea","images/art/botanical-tea.svg"],"aloe-water":["Chilled Aloe Water","images/art/aloe-water.svg"],"honey-jar":["Raw Nevada Wildflower Honey Jar","images/art/honey-jar.svg"],"bone-broth":["Grass-Fed Bone Broth 32oz","images/art/bone-broth.svg"],"olive-oil":["Single-Origin Extra Virgin Olive Oil","images/art/olive-oil.svg"],"electrolyte-refill":["Mineral Electrolyte Refill Jar","images/art/electrolyte-refill.svg"],"matcha-tin":["Ceremonial Matcha Tin","images/art/matcha-tin.svg"],"salt-flakes":["Sea Salt Flakes","images/art/salt-flakes.svg"]};

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(n) { return "$" + n.toFixed(2); }

  var viewSignup = $("#view-signup"), viewAccount = $("#view-account");
  var form = $("#signup-form");
  var editing = false;

  var toastT;
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2000); }

  function initials(name, email) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return String(email || "S").slice(0, 1).toUpperCase();
  }

  /* ---------- views ---------- */
  function showSignup(edit) {
    editing = !!edit;
    var m = S.getMember();
    viewSignup.hidden = false; viewAccount.hidden = true;
    $("#signup-title").textContent = editing ? "Edit Account Details" : "Join Scullery Market";
    $("#signup-submit").textContent = editing ? "Save Changes" : "Create Free Account";
    $("#cancel-edit").hidden = !editing;
    $("#header-right").textContent = editing ? "Edit Account" : "Founding Access";
    if (editing && m) {
      form.name.value = m.name || "";
      form.email.value = m.email || "";
      form.zip.value = m.zip || "";
      var lane = LANES.indexOf(m.lane) >= 0 ? m.lane : "Mix of All";
      $$('input[name="lane"]', form).forEach(function (r) { r.checked = r.value === lane; });
      form.marketingOptIn.checked = m.marketingOptIn !== false;
    }
    window.scrollTo(0, 0);
  }

  function showAccount() {
    var m = S.getMember();
    if (!m) { showSignup(false); return; }
    editing = false;
    viewSignup.hidden = true; viewAccount.hidden = false;
    $("#header-right").textContent = "Founding Access";
    $("#member-avatar").textContent = initials(m.name, m.email);
    $("#member-name").textContent = m.name || "Founding Member";
    $("#member-email").textContent = m.email;
    $("#member-zip").textContent = m.zip ? "Las Vegas, NV " + m.zip : "Las Vegas, NV";
    renderLanes(m.lane);
    var up = $("#pref-updates");
    up.textContent = m.marketingOptIn === false ? "Off" : "On · first-drop dates";
    up.classList.toggle("is-off", m.marketingOptIn === false);
    renderBag();
    window.scrollTo(0, 0);
  }

  function renderLanes(current) {
    var lane = LANES.indexOf(current) >= 0 ? current : "Mix of All";
    $("#pref-lanes").innerHTML = LANES.map(function (l) {
      return '<label class="lane-pill"><input type="radio" name="pref-lane" value="' + esc(l) + '"' + (l === lane ? " checked" : "") + ' /><span>' + esc(l) + "</span></label>";
    }).join("");
  }

  function renderBag() {
    var bag = S.getBag().filter(function (l) { return l && CATALOG[l.id]; });
    var body = $("#bag-body"), countEl = $("#bag-count");
    var n = bag.reduce(function (a, l) { return a + (+l.qty || 0); }, 0);
    if (!n) {
      countEl.textContent = "";
      body.innerHTML = '<div class="bag-empty"><p>Your bag is empty. Browse the menu to start building your first order.</p><a class="btn-ghost" href="index.html">Browse the Menu</a></div>';
      return;
    }
    countEl.textContent = n + (n === 1 ? " item" : " items");
    var sub = 0;
    body.innerHTML = '<ul class="bag-list">' + bag.map(function (l) {
      var it = CATALOG[l.id], qty = +l.qty || 1, unit = +l.unit || 0;
      sub += qty * unit;
      var opts = Array.isArray(l.opts) ? l.opts : [];
      return '<li class="bag-line"><span class="bag-qty">' + qty + '×</span><img class="bag-img" src="' + it[1] + '" alt="" loading="lazy" /><div class="bag-info"><p class="bag-name">' + esc(it[0]) + "</p>" +
        (opts.length ? '<p class="bag-opts">' + esc(opts.join(" · ")) + "</p>" : "") + '</div><span class="bag-price">' + money(qty * unit) + "</span></li>";
    }).join("") + "</ul>" +
    '<div class="bag-subtotal"><span>Subtotal</span><span>' + money(sub) + "</span></div>" +
    '<a class="btn-bag" href="index.html">Continue Building Order →</a>';
  }

  /* ---------- validation + submit ---------- */
  function setErr(input, errId, bad) {
    input.classList.toggle("is-invalid", bad);
    input.setAttribute("aria-invalid", bad ? "true" : "false");
    $("#" + errId).hidden = !bad;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var zip = form.zip.value.trim();
    var badName = name.length < 2;
    var badEmail = !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    var badZip = zip !== "" && !/^\d{5}$/.test(zip);
    setErr(form.name, "err-name", badName);
    setErr(form.email, "err-email", badEmail);
    setErr(form.zip, "err-zip", badZip);
    if (badName || badEmail || badZip) { (badName ? form.name : badEmail ? form.email : form.zip).focus(); return; }

    var laneEl = $('input[name="lane"]:checked', form);
    var wasEditing = editing;
    var m = S.upsertMember({
      name: name, email: email, zip: zip, lane: laneEl ? laneEl.value : "Mix of All",
      marketingOptIn: form.marketingOptIn.checked, source: wasEditing ? "account-edit" : "account"
    });
    var btn = $("#signup-submit");
    btn.setAttribute("aria-busy", "true");
    S.sendMember(m).then(function (status) {
      btn.removeAttribute("aria-busy");
      showAccount();
      if (status === "error") toast("Saved on this device · couldn't reach the signup service");
      else toast(wasEditing ? "Account details saved" : "Welcome to Scullery Market");
    });
  });

  ["name", "email", "zip"].forEach(function (k) {
    form[k].addEventListener("input", function () { form[k].classList.remove("is-invalid"); });
  });
  form.zip.addEventListener("input", function () { form.zip.value = form.zip.value.replace(/\D/g, "").slice(0, 5); });

  /* ---------- account actions ---------- */
  $("#pref-lanes").addEventListener("change", function (e) {
    if (e.target.name !== "pref-lane") return;
    var m = S.upsertMember({ lane: e.target.value, source: "account-lane" });
    S.sendMember(m);
    toast("Preferred lane: " + e.target.value);
  });
  $("#edit-details").addEventListener("click", function () { showSignup(true); });
  $("#cancel-edit").addEventListener("click", function () { showAccount(); });
  $("#sign-out").addEventListener("click", function () {
    S.clearMember();
    form.reset();
    showSignup(false);
    toast("Signed out");
  });

  if (S.getMember()) showAccount(); else showSignup(false);
})();
