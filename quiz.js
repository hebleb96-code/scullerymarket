/* Scullery Market — Las Vegas pre-launch vote, quiz & demand questionnaire */

/* ==========================================================================
   SCULLERY_QUIZ_ENDPOINT
   Paste the URL that should receive quiz submissions, for example:
     - Formspree:            "https://formspree.io/f/xxxxxxxx"
     - Make / Zapier hook:   "https://hook.us1.make.com/xxxx" or "https://hooks.zapier.com/hooks/catch/..."
     - Google Apps Script:   "https://script.google.com/macros/s/xxxx/exec"
   Leave it empty ("") to keep answers only in this browser's localStorage (preview mode).
   The full payload is POSTed as JSON:
     { dishVotes, wantToTry, skipped, notVoted, styles, formats, wish, spendPerMeal,
       spendPerPack, frequency, area, zip, name, email, lane, recommendedPack, timestamp, source }
   ========================================================================== */
var SCULLERY_QUIZ_ENDPOINT = "";

(function () {
  "use strict";

  var QUIZ_KEY = "scullery_quiz_v1";
  var MEMBER_KEY = "scullery_member_v1";
  var CART_KEY = "scullery-store-cart";
  var TOTAL_STEPS = 4;

  /* Only real, locked Scullery Market menu items with real photos */
  var ITEMS = [
    { id: "steak-chimichurri", name: "Grass-Fed Steak Chimichurri Bowl", price: 24, cat: "Comfort", lane: "Comfort", img: "images/steak-chimichurri.png", desc: "Sliced grass-fed steak, parsley-garlic chimichurri, roasted vegetables, warm grains." },
    { id: "citrus-salmon", name: "Citrus Herb Salmon Bowl", price: 24, cat: "Comfort", lane: "Comfort", img: "images/citrus-salmon.png", desc: "Oven-roasted salmon with lemon and orange zest, dill, herbed grains and greens." },
    { id: "blueberry-honey", name: "Blueberry Honey Yogurt Crunch", price: 12, cat: "Comfort · Breakfast", lane: "Comfort", img: "images/blueberry-honey.png", desc: "Yogurt with wild blueberries, honey drizzle and toasted crunch." },
    { id: "organ-box", name: "Organ Performance Box", price: 27, cat: "Biohacking", lane: "Biohacking", img: "images/organ-box.png", desc: "Organ meats with mineral-rich vegetables and a savory finish." },
    { id: "omega-brain", name: "Omega Brain Bowl", price: 26, cat: "Biohacking", lane: "Biohacking", img: "images/omega-brain.png", desc: "Omega-rich seafood with leafy greens, avocado and seeds." },
    { id: "ketone-bowl", name: "Ketone Performance Bowl", price: 25, cat: "Biohacking", lane: "Biohacking", img: "images/ketone-bowl.png", desc: "Low-carb plate of quality fats, protein and greens." },
    { id: "steak-bistro", name: "Premium Steak Bistro Bowl", price: 32, cat: "Luxury", lane: "Luxury", img: "images/steak-bistro.png", desc: "Seared premium steak with roasted sides and a rich sauce." },
    { id: "lobster-citrus", name: "Lobster Citrus Grain Salad", price: 42, cat: "Luxury", lane: "Luxury", img: "images/lobster-citrus.png", desc: "Lobster meat with citrus, herbs and grains." },
    { id: "signature-karak", name: "Signature Iced Karak", price: 12, cat: "Cold Drink Bar", lane: "", img: "images/signature-karak.png", desc: "Black tea, cardamom and warming spices with pasteurized A2 milk, iced." },
    { id: "honey-milk", name: "Milk + Honey (Pasteurized A2)", price: 11, cat: "Cold Drink Bar", lane: "", img: "images/honey-milk.png", desc: "Chilled pasteurized A2 milk with raw honey." }
  ];

  var LANES = {
    Comfort: { label: "Comfort", pack: "Comfort Pack", price: 119, img: "images/citrus-salmon.png" },
    Biohacking: { label: "Biohacking", pack: "Biohacker Pack", price: 129, img: "images/omega-brain.png" },
    Luxury: { label: "Luxury", pack: "Luxury Pack", price: 149, img: "images/steak-bistro.png" }
  };
  var STYLE_LANE = {
    "Clean Comfort Meals": "Comfort",
    "Biohacking / Functional": "Biohacking",
    "Luxury Chef Plates": "Luxury"
  };
  var LANE_ORDER = ["Comfort", "Biohacking", "Luxury"];

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var state = {
    step: 1,
    votes: {},          // id -> "want" | "skip"
    history: [],        // ids in vote order, for undo
    cursor: 0,
    submitted: null
  };

  /* ---------------- storage ---------------- */
  function readJSON(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key) || "null"); return v == null ? fallback : v; } catch (e) { return fallback; }
  }
  function writeJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }

  /* ---------------- navigation ---------------- */
  var stepLabel = $("#step-label");
  var progress = $("#progress");
  var progressFill = $("#progress-fill");
  var backLink = $("#back-link");
  var backLabel = $("#back-label");
  var bottombar = $("#bottombar");
  var btnContinue = $("#btn-continue");
  var bottomError = $("#bottom-error");

  function sectionFor(step) { return $('.step[data-step="' + step + '"]'); }

  function showStep(next, dir) {
    var prevEl = sectionFor(state.step);
    var nextEl = sectionFor(next);
    if (prevEl) { prevEl.hidden = true; prevEl.classList.remove("is-active"); }
    nextEl.hidden = false;
    nextEl.classList.add("is-active");
    nextEl.classList.remove("is-enter-fwd", "is-enter-back");
    void nextEl.offsetWidth;
    nextEl.classList.add(dir === "back" ? "is-enter-back" : "is-enter-fwd");
    state.step = next;
    updateChrome();
    window.scrollTo({ top: 0, behavior: "auto" });
    var h = $("h2", nextEl);
    if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); h.style.outline = "none"; }
  }

  function updateChrome() {
    var s = state.step;
    var isResult = s === "result";
    var n = isResult ? TOTAL_STEPS : s;
    stepLabel.textContent = isResult ? "Done" : "Step " + s + " of " + TOTAL_STEPS;
    progress.setAttribute("aria-valuenow", String(n));
    progressFill.style.transform = "scaleX(" + (n / TOTAL_STEPS) + ")";
    var showBackStep = typeof s === "number" && s > 1;
    backLabel.textContent = showBackStep ? "Back" : "Store";
    backLink.setAttribute("aria-label", showBackStep ? "Back to previous step" : "Back to store");
    backLink.setAttribute("href", showBackStep ? "#" : "index.html");
    bottombar.classList.toggle("is-hidden", s === 1 || isResult);
    btnContinue.textContent = s === 4 ? "Submit My Votes" : "Continue";
    hideError();
  }

  function showError(msg) { bottomError.textContent = msg; bottomError.hidden = false; }
  function hideError() { bottomError.hidden = true; }

  backLink.addEventListener("click", function (e) {
    if (typeof state.step === "number" && state.step > 1) {
      e.preventDefault();
      showStep(state.step - 1, "back");
    }
  });

  $$("[data-next]").forEach(function (b) {
    b.addEventListener("click", function () { showStep(parseInt(b.getAttribute("data-next"), 10), "fwd"); });
  });

  /* ---------------- step 1: vote deck ---------------- */
  var deck = $("#deck");
  var counter = $("#vote-counter");
  var btnSkip = $("#btn-skip");
  var btnWant = $("#btn-want");
  var voteActions = $("#vote-actions");
  var voteDone = $("#vote-done");
  var undoBtn = $("#vote-undo");

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  function cardHTML(item, i) {
    return '<div class="card-media">' +
        '<img src="' + item.img + '" alt="' + esc(item.name) + '" width="1536" height="1024" draggable="false"' + (i > 1 ? ' loading="lazy"' : '') + ' />' +
        '<span class="card-cat">' + esc(item.cat) + '</span>' +
      '</div>' +
      '<div class="card-body">' +
        '<div class="card-row"><h3 class="card-name">' + esc(item.name) + '</h3><span class="card-price">$' + item.price + '</span></div>' +
        '<p class="card-desc">' + esc(item.desc) + '</p>' +
      '</div>' +
      '<span class="stamp stamp-want" aria-hidden="true">Want to try</span>' +
      '<span class="stamp stamp-skip" aria-hidden="true">Skip</span>';
  }

  function savedCount() { return Object.keys(state.votes).filter(function (k) { return state.votes[k] === "want"; }).length; }
  function votedCount() { return Object.keys(state.votes).length; }

  function nextUnvoted(from) {
    for (var i = from; i < ITEMS.length; i++) if (!state.votes[ITEMS[i].id]) return i;
    for (var j = 0; j < from; j++) if (!state.votes[ITEMS[j].id]) return j;
    return -1;
  }

  function renderDeck() {
    deck.innerHTML = "";
    state.cursor = nextUnvoted(state.cursor);
    var done = state.cursor === -1;
    deck.hidden = done;
    voteActions.hidden = done;
    voteDone.hidden = !done;
    undoBtn.hidden = state.history.length === 0;

    if (done) {
      counter.textContent = "10 of 10 · " + savedCount() + " saved";
      var want = ITEMS.filter(function (it) { return state.votes[it.id] === "want"; });
      $("#vote-done-text").textContent = want.length
        ? "You saved " + want.length + " item" + (want.length === 1 ? "" : "s") + " to try."
        : "You skipped every item. You can still tell us what you like in the next step.";
      $("#saved-list").innerHTML = want.map(function (it) {
        return '<li><img src="' + it.img + '" alt="" /><span class="saved-name">' + esc(it.name) + '</span><span class="saved-price">$' + it.price + '</span></li>';
      }).join("");
      saveDraft();
      return;
    }

    counter.textContent = (state.cursor + 1) + " of " + ITEMS.length + " · " + savedCount() + " saved";
    var upcoming = [];
    for (var k = state.cursor; k < ITEMS.length && upcoming.length < 3; k++) if (!state.votes[ITEMS[k].id]) upcoming.push(ITEMS[k]);
    for (var m = 0; m < state.cursor && upcoming.length < 3; m++) if (!state.votes[ITEMS[m].id]) upcoming.push(ITEMS[m]);
    for (var p = upcoming.length - 1; p >= 0; p--) {
      var el = document.createElement("article");
      el.className = "card" + (p === 0 ? " is-top" : p === 1 ? " card-back" : " card-back-2");
      el.setAttribute("data-id", upcoming[p].id);
      if (p > 0) el.setAttribute("aria-hidden", "true");
      el.innerHTML = cardHTML(upcoming[p], state.cursor + p);
      deck.appendChild(el);
    }
    bindSwipe($(".card.is-top", deck));
  }

  var flying = false;
  function vote(kind) {
    if (flying || state.cursor === -1) return;
    var top = $(".card.is-top", deck);
    if (!top) return;
    var id = top.getAttribute("data-id");
    flying = true;
    var dir = kind === "want" ? 1 : -1;
    top.classList.remove("is-dragging", "is-settling");
    top.classList.add("is-flying");
    top.style.transform = "translateX(" + (dir * (deck.offsetWidth + 80)) + "px) rotate(" + (dir * 14) + "deg)";
    state.votes[id] = kind;
    state.history.push(id);
    if (navigator.vibrate) { try { navigator.vibrate(8); } catch (e) {} }
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(function () {
      flying = false;
      state.cursor = ITEMS.findIndex(function (it) { return it.id === id; }) + 1;
      renderDeck();
      saveDraft();
    }, reduce ? 0 : 300);
  }

  function bindSwipe(card) {
    if (!card) return;
    var startX = 0, startY = 0, dx = 0, active = false, decided = false, horizontal = false;
    var wantStamp = $(".stamp-want", card), skipStamp = $(".stamp-skip", card);

    card.addEventListener("pointerdown", function (e) {
      if (flying) return;
      active = true; decided = false; horizontal = false;
      startX = e.clientX; startY = e.clientY; dx = 0;
      card.classList.remove("is-settling");
    });
    card.addEventListener("pointermove", function (e) {
      if (!active) return;
      var mx = e.clientX - startX, my = e.clientY - startY;
      if (!decided && (Math.abs(mx) > 8 || Math.abs(my) > 8)) { decided = true; horizontal = Math.abs(mx) > Math.abs(my); }
      if (!horizontal) return;
      dx = mx;
      card.classList.add("is-dragging");
      try { card.setPointerCapture(e.pointerId); } catch (err) {}
      card.style.transform = "translateX(" + dx + "px) rotate(" + (dx / 22) + "deg)";
      var t = Math.min(1, Math.abs(dx) / 90);
      wantStamp.style.opacity = dx > 0 ? t : 0;
      skipStamp.style.opacity = dx < 0 ? t : 0;
    });
    function end() {
      if (!active) return;
      active = false;
      if (!horizontal) return;
      card.classList.remove("is-dragging");
      var threshold = Math.max(70, deck.offsetWidth * 0.25);
      if (dx > threshold) return vote("want");
      if (dx < -threshold) return vote("skip");
      card.classList.add("is-settling");
      card.style.transform = "";
      wantStamp.style.opacity = 0;
      skipStamp.style.opacity = 0;
    }
    card.addEventListener("pointerup", end);
    card.addEventListener("pointercancel", end);
  }

  btnSkip.addEventListener("click", function () { vote("skip"); });
  btnWant.addEventListener("click", function () { vote("want"); });
  document.addEventListener("keydown", function (e) {
    if (state.step !== 1 || state.cursor === -1) return;
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (tag === "INPUT" || tag === "TEXTAREA") return;
    if (e.key === "ArrowLeft") { e.preventDefault(); vote("skip"); }
    if (e.key === "ArrowRight") { e.preventDefault(); vote("want"); }
  });

  undoBtn.addEventListener("click", function () {
    if (flying || !state.history.length) return;
    var id = state.history.pop();
    delete state.votes[id];
    state.cursor = ITEMS.findIndex(function (it) { return it.id === id; });
    renderDeck();
    saveDraft();
  });

  $("#vote-restart").addEventListener("click", function () {
    state.votes = {}; state.history = []; state.cursor = 0;
    renderDeck();
    saveDraft();
  });

  /* ---------------- answers ---------------- */
  function multi(name) { return $$('input[name="' + name + '"]:checked').map(function (i) { return i.value; }); }
  function single(name) { var el = $('input[name="' + name + '"]:checked'); return el ? el.value : ""; }
  function decode(s) { var t = document.createElement("textarea"); t.innerHTML = s; return t.value; }

  function collect() {
    var votes = ITEMS.map(function (it) {
      return { id: it.id, name: it.name, price: it.price, category: it.cat.replace(" · ", " / "), vote: state.votes[it.id] || "not_voted" };
    });
    var lane = computeLane();
    return {
      dishVotes: votes,
      wantToTry: votes.filter(function (v) { return v.vote === "want"; }).map(function (v) { return v.name; }),
      skipped: votes.filter(function (v) { return v.vote === "skip"; }).map(function (v) { return v.name; }),
      notVoted: votes.filter(function (v) { return v.vote === "not_voted"; }).map(function (v) { return v.name; }),
      styles: multi("styles").map(decode),
      formats: multi("formats").map(decode),
      wish: $("#wish").value.trim(),
      spendPerMeal: single("spendPerMeal"),
      spendPerPack: decode(single("spendPerPack")),
      frequency: decode(single("frequency")),
      area: single("area"),
      zip: $("#zip").value.trim(),
      name: $("#first-name").value.trim(),
      email: $("#email").value.trim().toLowerCase(),
      lane: lane.key,
      recommendedPack: lane.packLabel,
      timestamp: new Date().toISOString(),
      source: "vegas-menu-vote"
    };
  }

  function computeLane() {
    var score = { Comfort: 0, Biohacking: 0, Luxury: 0 };
    ITEMS.forEach(function (it) { if (it.lane && state.votes[it.id] === "want") score[it.lane] += 1; });
    multi("styles").forEach(function (s) { var l = STYLE_LANE[decode(s)]; if (l) score[l] += 1.5; });
    var best = LANE_ORDER.slice().sort(function (a, b) { return score[b] - score[a]; });
    var top = score[best[0]];
    var tied = LANE_ORDER.filter(function (l) { return score[l] === top; });
    if (top === 0 || tied.length > 1) {
      return { key: "Mix of All", packLabel: "Build Your Week ($127)", pack: { pack: "Build Your Week", price: 127, img: "images/steak-chimichurri.png" }, label: "A mix of all three lanes" };
    }
    var L = LANES[best[0]];
    return { key: best[0], label: L.label, packLabel: L.pack + " ($" + L.price + ")", pack: L };
  }

  function saveDraft() {
    if (state.submitted) return;
    var d = collect();
    d.votesState = state.votes;
    d.draft = true;
    writeJSON(QUIZ_KEY + "_draft", d);
  }

  /* ---------------- validation & submit ---------------- */
  function validateStep(s) {
    if (s === 3) {
      if (!single("spendPerMeal")) return "Pick what you’d spend per meal.";
      if (!single("spendPerPack")) return "Pick what feels fair for a weekly pack.";
      if (!single("frequency")) return "Tell us how often you’d order.";
    }
    return "";
  }

  function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }

  btnContinue.addEventListener("click", function () {
    var s = state.step;
    if (s === 4) return submit();
    var err = validateStep(s);
    if (err) { showError(err); return; }
    saveDraft();
    showStep(s + 1, "fwd");
  });

  $("#quiz-form").addEventListener("submit", function (e) { e.preventDefault(); submit(); });

  var emailInput = $("#email");
  var emailError = $("#email-error");
  emailInput.addEventListener("input", function () { emailInput.classList.remove("is-invalid"); emailError.hidden = true; });
  $("#zip").addEventListener("input", function (e) { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 5); });

  function syncMember(p) {
    var prev = readJSON(MEMBER_KEY, null) || {};
    var bag = readJSON(CART_KEY, []);
    var m = {
      name: p.name || prev.name || "",
      email: p.email || prev.email || "",
      zip: p.zip || prev.zip || "",
      lane: p.lane || prev.lane || "",
      marketingOptIn: prev.marketingOptIn != null ? !!prev.marketingOptIn : true,
      savedBag: Array.isArray(bag) ? bag : (prev.savedBag || []),
      createdAt: prev.createdAt || p.timestamp,
      updatedAt: p.timestamp,
      source: prev.source || "vegas-menu-vote"
    };
    if (p.area) m.area = p.area; else if (prev.area) m.area = prev.area;
    writeJSON(MEMBER_KEY, m);
  }

  function postPayload(p) {
    if (!SCULLERY_QUIZ_ENDPOINT) return Promise.resolve("local");
    var body = JSON.stringify(p);
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
    return fetch(SCULLERY_QUIZ_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: body,
      signal: ctrl ? ctrl.signal : undefined,
      keepalive: true
    }).then(function (r) { return r.ok ? "sent" : "error"; }, function () {
      return fetch(SCULLERY_QUIZ_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: body, keepalive: true })
        .then(function () { return "sent"; }, function () { return "error"; });
    }).then(function (s) { if (timer) clearTimeout(timer); return s; });
  }

  function submit() {
    var email = emailInput.value.trim();
    if (!validEmail(email)) {
      emailInput.classList.add("is-invalid");
      emailError.hidden = false;
      emailInput.focus();
      return;
    }
    var zip = $("#zip").value.trim();
    if (zip && zip.length !== 5) { showError("ZIP codes are 5 digits."); return; }

    var payload = collect();
    btnContinue.disabled = true;
    btnContinue.textContent = "Submitting…";
    postPayload(payload).then(function (status) {
      payload.delivery = status;
      var all = readJSON(QUIZ_KEY, []);
      if (!Array.isArray(all)) all = all ? [all] : [];
      all.push(payload);
      writeJSON(QUIZ_KEY, all);
      try { localStorage.removeItem(QUIZ_KEY + "_draft"); } catch (e) {}
      syncMember(payload);
      state.submitted = payload;
      renderResult(payload, status);
      btnContinue.disabled = false;
      showStep("result", "fwd");
    });
  }

  /* ---------------- result ---------------- */
  function renderResult(p, status) {
    var lane = computeLane();
    $("#r-lane").textContent = lane.key === "Mix of All" ? lane.label : lane.label + " lane";
    $("#r-pack-name").textContent = lane.pack.pack;
    $("#r-pack-price").textContent = "$" + lane.pack.price + " · 5 meals";
    $("#r-pack-img").src = lane.pack.img;

    var want = ITEMS.filter(function (it) { return state.votes[it.id] === "want"; });
    $("#r-want-count").textContent = "(" + want.length + ")";
    $("#r-want-list").innerHTML = want.length ? want.map(function (it) {
      return '<li><img src="' + it.img + '" alt="" /><div class="want-body"><p class="want-name">' + esc(it.name) + '</p><p class="want-cat">' + esc(it.cat) + '</p></div><span class="want-price">$' + it.price + '</span></li>';
    }).join("") : '<li class="want-empty" style="border:0">You didn’t save any dishes this time.</li>';

    var rows = [
      ["Meals you eat most", p.styles.join(", ")],
      ["Want to try first", p.formats.join(", ")],
      ["Per single meal", p.spendPerMeal],
      ["5-meal weekly pack", p.spendPerPack],
      ["How often", p.frequency],
      ["Vegas area", [p.area, p.zip].filter(Boolean).join(" · ")],
      ["Email", p.email]
    ].filter(function (r) { return r[1]; });
    $("#r-answers").innerHTML = rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("");

    var first = p.name ? p.name + ", your" : "Your";
    $("#result-confirm").textContent = status === "error"
      ? first + " vote and email are saved on this device. We’ll sync them when you’re back online."
      : first + " vote and founding email were recorded.";
  }

  $("#retake").addEventListener("click", function () {
    state.submitted = null;
    state.votes = {}; state.history = []; state.cursor = 0;
    $$("#steps input[type=checkbox], #steps input[type=radio]").forEach(function (i) { i.checked = false; });
    ["#wish", "#zip", "#first-name", "#email"].forEach(function (s) { $(s).value = ""; });
    renderDeck();
    showStep(1, "back");
  });

  /* ---------------- restore draft / prefill ---------------- */
  (function init() {
    var draft = readJSON(QUIZ_KEY + "_draft", null);
    if (draft && draft.votesState) {
      state.votes = draft.votesState;
      state.history = Object.keys(state.votes);
      (draft.styles || []).forEach(function (v) { $$('input[name="styles"]').forEach(function (i) { if (decode(i.value) === v) i.checked = true; }); });
      (draft.formats || []).forEach(function (v) { $$('input[name="formats"]').forEach(function (i) { if (decode(i.value) === v) i.checked = true; }); });
      ["spendPerMeal", "spendPerPack", "frequency", "area"].forEach(function (n) {
        $$('input[name="' + n + '"]').forEach(function (i) { if (decode(i.value) === draft[n]) i.checked = true; });
      });
      if (draft.wish) $("#wish").value = draft.wish;
      if (draft.zip) $("#zip").value = draft.zip;
      if (draft.name) $("#first-name").value = draft.name;
      if (draft.email) emailInput.value = draft.email;
    }
    var member = readJSON(MEMBER_KEY, null);
    if (member && member.email) {
      if (!emailInput.value) emailInput.value = member.email;
      if (!$("#first-name").value && member.name) $("#first-name").value = String(member.name).split(" ")[0];
      if (!$("#zip").value && member.zip) $("#zip").value = member.zip;
    }
    $$("#steps input, #steps textarea").forEach(function (el) { el.addEventListener("change", function () { hideError(); saveDraft(); }); });
    renderDeck();
    updateChrome();
  })();
})();
