/* SCULLERY — nav, tabs, swipe deck, questionnaire */

(function () {
  "use strict";

  // ---------- Mobile nav ----------
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ---------- Menu tabs ----------
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  if (tabBtns.length) {
    tabBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const target = btn.getAttribute("data-tab");

        tabBtns.forEach(function (b) {
          b.classList.remove("active");
          b.setAttribute("aria-selected", "false");
        });
        tabPanels.forEach(function (p) {
          p.classList.remove("active");
        });

        btn.classList.add("active");
        btn.setAttribute("aria-selected", "true");

        const panel = document.getElementById(target);
        if (panel) panel.classList.add("active");
      });
    });

    const hash = (window.location.hash || "").replace("#", "");
    if (hash) {
      const match = document.querySelector('.tab-btn[data-tab="' + hash + '"]');
      if (match) match.click();
    }
  }

  // ---------- Max-check checkbox groups ----------
  document.querySelectorAll("[data-max-checks]").forEach(function (group) {
    const max = parseInt(group.getAttribute("data-max-checks"), 10) || 0;
    if (!max) return;

    group.addEventListener("change", function (e) {
      const target = e.target;
      if (!target || target.type !== "checkbox") return;

      const checked = group.querySelectorAll('input[type="checkbox"]:checked');
      if (checked.length > max) {
        target.checked = false;
      }
    });
  });

  // ---------- Swipe deck ----------
  const MEALS = [
    {
      id: "steak-chimichurri",
      name: "Grass-Fed Steak Chimichurri Bowl",
      description: "Hearty grass-fed steak, bright chimichurri, roasted veg — comfort after a long Vegas day.",
      lane: "Comfort",
      panel: "panel-steak",
      image: "images/steak-chimichurri.png"
    },
    {
      id: "citrus-salmon",
      name: "Citrus Herb Salmon Bowl",
      description: "Flaky salmon, citrus herb glaze, seasonal greens — light, clean, satisfying.",
      lane: "Comfort",
      panel: "panel-salmon",
      image: "images/citrus-salmon.png"
    },
    {
      id: "blueberry-honey",
      name: "Blueberry Honey Yogurt Crunch",
      description: "Creamy yogurt, wild blueberries, raw honey, and a toasted crunch — breakfast that feels like care.",
      lane: "Comfort",
      panel: "panel-honey",
      image: "images/blueberry-honey.png"
    },
    {
      id: "mito-stack",
      name: "The Mito Stack",
      description: "Breakfast engineered for clarity and cellular energy — without looking like a lab experiment.",
      lane: "Biohacking",
      panel: "panel-bio",
      image: "images/mito-stack.png"
    },
    {
      id: "omega-brain",
      name: "Omega Brain Bowl",
      description: "Omega-rich fish, colorful plants, and smart fats built for focus through the desert afternoon.",
      lane: "Biohacking",
      panel: "panel-bio",
      image: "images/omega-brain.png"
    },
    {
      id: "organ-box",
      name: "Organ Performance Box",
      description: "Nose-to-tail nutrients presented with quiet elegance — performance without the gym-bro energy.",
      lane: "Biohacking",
      panel: "panel-bio",
      image: "images/organ-box.png"
    },
    {
      id: "ketone-bowl",
      name: "Ketone Performance Bowl",
      description: "Low-carb, high-signal fuel for long days — satiating, clean, protocol-friendly.",
      lane: "Biohacking",
      panel: "panel-bio",
      image: "images/ketone-bowl.png"
    },
    {
      id: "steak-bistro",
      name: "Premium Steak Bistro Bowl",
      description: "Bistro-cut steak, refined sides, soft decadence — dinner that feels like a reservation.",
      lane: "Luxury",
      panel: "panel-luxury",
      image: "images/steak-bistro.png"
    },
    {
      id: "lobster-citrus",
      name: "Lobster Citrus Grain Salad",
      description: "Sweet lobster, bright citrus, polished grains — soft luxury for evenings that deserve more.",
      lane: "Luxury",
      panel: "panel-luxury",
      image: "images/lobster-citrus.png"
    },
    {
      id: "chocolate-honeycomb",
      name: "Dark Chocolate Honeycomb Box",
      description: "Bittersweet chocolate, honeycomb crunch — a closing note that still respects the standards.",
      lane: "Luxury",
      panel: "panel-honey",
      image: "images/chocolate-honeycomb.png"
    },
    {
      id: "signature-karak",
      name: "Signature Karak",
      description: "Spiced, silky, hot or iced — the drink bar’s quiet signature.",
      lane: "Drink",
      panel: "panel-karak",
      image: "images/signature-karak.png"
    },
    {
      id: "honey-milk",
      name: "Raw Honey Milk",
      description: "Warm milk kissed with raw honey — simple, calming, unforgettable.",
      lane: "Drink",
      panel: "panel-honey",
      image: "images/honey-milk.png"
    }
  ];

  const deckRoot = document.querySelector("[data-swipe-deck]");
  const mealVotes = [];

  function syncMealVotesInput() {
    const input = document.getElementById("meal-votes-json");
    if (input) input.value = JSON.stringify(mealVotes);
  }

  function initSwipeDeck() {
    if (!deckRoot) return;

    const stage = document.getElementById("swipe-stage");
    const progressFill = document.getElementById("swipe-progress-fill");
    const currentEl = document.getElementById("swipe-current");
    const totalEl = document.getElementById("swipe-total");
    const tallyEl = document.getElementById("swipe-tally");
    const yesCountEl = document.getElementById("swipe-yes-count");
    const noCountEl = document.getElementById("swipe-no-count");
    const yesBtn = document.getElementById("swipe-yes");
    const noBtn = document.getElementById("swipe-no");
    const restartBtn = document.getElementById("swipe-restart");

    let index = 0;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let deltaX = 0;
    let activeCard = null;

    const THRESHOLD = 110;

    totalEl.textContent = String(MEALS.length);

    function laneClass(lane) {
      const l = (lane || "").toLowerCase();
      if (l === "biohacking") return "lane-bio";
      if (l === "luxury") return "lane-lux";
      if (l === "drink") return "lane-drink";
      return "lane-comfort";
    }

    function renderStack() {
      stage.innerHTML = "";
      const remaining = MEALS.slice(index);
      const visible = remaining.slice(0, 3);

      if (!visible.length) {
        showTally();
        return;
      }

      // Render back-to-front so first card is on top
      for (let i = visible.length - 1; i >= 0; i--) {
        const meal = visible[i];
        const absoluteIndex = index + i;
        const card = document.createElement("article");
        card.className = "swipe-card" + (i === 0 ? " is-top" : "");
        card.dataset.id = meal.id;
        card.style.setProperty("--stack", String(i));
        var photoHtml = meal.image
          ? '<img class="swipe-card-photo" src="' + meal.image + '" alt="' + meal.name.replace(/"/g, "") + '" loading="lazy" />'
          : "";
        card.innerHTML =
          '<div class="swipe-card-media ' + meal.panel + (meal.image ? " has-photo" : "") + '">' +
            photoHtml +
            '<span class="swipe-stamp swipe-stamp-yes">Yes</span>' +
            '<span class="swipe-stamp swipe-stamp-no">No</span>' +
            '<span class="swipe-lane-tag ' + laneClass(meal.lane) + '">' + meal.lane + "</span>" +
          "</div>" +
          '<div class="swipe-card-body">' +
            "<h3>" + meal.name + "</h3>" +
            "<p>" + meal.description + "</p>" +
          "</div>";
        stage.appendChild(card);
      }

      activeCard = stage.querySelector(".swipe-card.is-top");
      updateProgress();
      bindPointer(activeCard);
    }

    function updateProgress() {
      const shown = Math.min(index + 1, MEALS.length);
      currentEl.textContent = String(Math.min(shown, MEALS.length));
      const pct = (index / MEALS.length) * 100;
      progressFill.style.width = pct + "%";
    }

    function showTally() {
      deckRoot.classList.add("is-complete");
      progressFill.style.width = "100%";
      currentEl.textContent = String(MEALS.length);

      const yes = mealVotes.filter(function (v) { return v.vote === "yes"; }).length;
      const no = mealVotes.filter(function (v) { return v.vote === "no"; }).length;
      yesCountEl.textContent = String(yes);
      noCountEl.textContent = String(no);
      tallyEl.hidden = false;
      syncMealVotesInput();
    }

    function resetDragStyles(card) {
      if (!card) return;
      card.style.transition = "";
      card.style.transform = "";
      card.classList.remove("dragging", "lean-yes", "lean-no");
      const yesStamp = card.querySelector(".swipe-stamp-yes");
      const noStamp = card.querySelector(".swipe-stamp-no");
      if (yesStamp) yesStamp.style.opacity = "0";
      if (noStamp) noStamp.style.opacity = "0";
    }

    function applyDrag(card, x) {
      const rot = x * 0.05;
      card.style.transform = "translate(" + x + "px, 0) rotate(" + rot + "deg)";
      card.classList.toggle("lean-yes", x > 40);
      card.classList.toggle("lean-no", x < -40);
      const yesStamp = card.querySelector(".swipe-stamp-yes");
      const noStamp = card.querySelector(".swipe-stamp-no");
      if (yesStamp) yesStamp.style.opacity = String(Math.min(1, Math.max(0, x / THRESHOLD)));
      if (noStamp) noStamp.style.opacity = String(Math.min(1, Math.max(0, -x / THRESHOLD)));
    }

    function commitVote(vote) {
      if (index >= MEALS.length) return;
      const meal = MEALS[index];
      const card = activeCard;
      if (!card) return;

      mealVotes.push({
        id: meal.id,
        name: meal.name,
        lane: meal.lane,
        vote: vote
      });
      syncMealVotesInput();

      const flyX = vote === "yes" ? window.innerWidth : -window.innerWidth;
      card.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.35s";
      card.style.transform = "translate(" + flyX + "px, -20px) rotate(" + (vote === "yes" ? 18 : -18) + "deg)";
      card.style.opacity = "0";

      index += 1;
      window.setTimeout(function () {
        renderStack();
      }, 280);
    }

    function bindPointer(card) {
      if (!card) return;

      function onPointerDown(e) {
        if (e.button != null && e.button !== 0) return;
        dragging = true;
        deltaX = 0;
        startX = e.clientX;
        startY = e.clientY;
        card.classList.add("dragging");
        card.style.transition = "none";
        try { card.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
      }

      function onPointerMove(e) {
        if (!dragging) return;
        deltaX = e.clientX - startX;
        const deltaY = e.clientY - startY;
        // Prefer horizontal intent
        if (Math.abs(deltaX) > Math.abs(deltaY) || Math.abs(deltaX) > 8) {
          applyDrag(card, deltaX);
        }
      }

      function onPointerUp() {
        if (!dragging) return;
        dragging = false;
        card.classList.remove("dragging");

        if (deltaX > THRESHOLD) {
          commitVote("yes");
        } else if (deltaX < -THRESHOLD) {
          commitVote("no");
        } else {
          card.style.transition = "transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)";
          resetDragStyles(card);
        }
        deltaX = 0;
      }

      card.addEventListener("pointerdown", onPointerDown);
      card.addEventListener("pointermove", onPointerMove);
      card.addEventListener("pointerup", onPointerUp);
      card.addEventListener("pointercancel", onPointerUp);
    }

    yesBtn.addEventListener("click", function () { commitVote("yes"); });
    noBtn.addEventListener("click", function () { commitVote("no"); });

    stage.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") {
        e.preventDefault();
        commitVote("yes");
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        commitVote("no");
      }
    });

    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        mealVotes.length = 0;
        syncMealVotesInput();
        index = 0;
        deckRoot.classList.remove("is-complete");
        tallyEl.hidden = true;
        renderStack();
      });
    }

    renderStack();
  }

  initSwipeDeck();

  // ---------- Demo forms (generic) ----------
  document.querySelectorAll("form[data-demo]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const data = {};
      const fd = new FormData(form);

      fd.forEach(function (value, key) {
        if (data[key]) {
          if (!Array.isArray(data[key])) data[key] = [data[key]];
          data[key].push(value);
        } else {
          data[key] = value;
        }
      });

      console.log("Scullery demo form submission:", data);

      const note = form.querySelector(".form-note");
      const existing = form.querySelector(".demo-toast");
      if (existing) existing.remove();
      const toast = document.createElement("p");
      toast.className = "demo-toast";
      toast.textContent = "Thanks — demo submission logged to the console.";
      if (note) note.insertAdjacentElement("beforebegin", toast);
      else form.appendChild(toast);
      form.reset();
      window.setTimeout(function () { toast.remove(); }, 4000);
    });
  });

  // ---------- Questionnaire submit ----------
  const qForm = document.querySelector("form[data-questionnaire]");
  if (qForm) {
    qForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (mealVotes.length < MEALS.length) {
        const remaining = MEALS.length - mealVotes.length;
        const tally = document.getElementById("swipe-tally");
        document.getElementById("meal-vote").scrollIntoView({ behavior: "smooth", block: "start" });
        const hint = document.querySelector(".swipe-hint");
        if (hint && (!tally || tally.hidden)) {
          hint.textContent = "Please finish the meal vote (" + remaining + " left), then submit.";
          hint.classList.add("is-alert");
        }
        return;
      }

      // Soft-validate drink top-2 / priorities top-3
      const drinks = qForm.querySelectorAll('input[name="drinks"]:checked');
      const priorities = qForm.querySelectorAll('input[name="priorities"]:checked');
      if (drinks.length === 0) {
        document.getElementById("drink-interests").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }
      if (priorities.length === 0) {
        document.getElementById("priorities").scrollIntoView({ behavior: "smooth", block: "center" });
        return;
      }

      if (!qForm.checkValidity()) {
        qForm.reportValidity();
        return;
      }

      const data = {};
      const fd = new FormData(qForm);
      fd.forEach(function (value, key) {
        if (data[key]) {
          if (!Array.isArray(data[key])) data[key] = [data[key]];
          data[key].push(value);
        } else {
          data[key] = value;
        }
      });

      data.meal_votes = mealVotes.slice();
      try {
        data.meal_votes_parsed = JSON.parse(data.meal_votes_json || "[]");
      } catch (err) {
        data.meal_votes_parsed = mealVotes.slice();
      }

      const yesCount = mealVotes.filter(function (v) { return v.vote === "yes"; }).length;
      console.log("Scullery questionnaire submission:", data);

      const success = document.getElementById("q-success");
      const stats = document.getElementById("q-success-stats");
      const card = qForm.querySelector(".q-form-card");
      if (card) card.hidden = true;
      if (stats) {
        stats.textContent =
          yesCount + " meals/drinks marked Yes · " +
          (Array.isArray(data.drinks) ? data.drinks.length : data.drinks ? 1 : 0) +
          " drink interests · lane: " + (data.lane || "—");
      }
      if (success) {
        success.hidden = false;
        success.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
})();
