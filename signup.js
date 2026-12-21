/* Scullery Market — shared founding-member signup helper (used by index.html and account.html)
   Emails are stored in this browser under "scullery_member_v1" until an endpoint is configured. */
(function () {
  "use strict";

  /* ==========================================================================
     SCULLERY_SIGNUP_ENDPOINT
     Paste the URL that should receive signups, for example:
       - Formspree:            "https://formspree.io/f/xxxxxxxx"
       - Make / Zapier hook:   "https://hook.us1.make.com/xxxx" or "https://hooks.zapier.com/hooks/catch/..."
       - Google Apps Script:   "https://script.google.com/macros/s/xxxx/exec"
     Leave it empty ("") to keep signups only in this browser's localStorage (preview mode).
     Each signup is POSTed as JSON:
       { name, email, zip, lane, marketingOptIn, savedBag, createdAt, source }
     ========================================================================== */
  var SCULLERY_SIGNUP_ENDPOINT = "";

  var KEY = "scullery_member_v1";
  var CART_KEY = "scullery-store-cart";

  function getMember() {
    try { var m = JSON.parse(localStorage.getItem(KEY) || "null"); return m && m.email ? m : null; } catch (e) { return null; }
  }
  function saveMember(m) { try { localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) {} return m; }
  function clearMember() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function getBag() {
    try { var c = JSON.parse(localStorage.getItem(CART_KEY) || "[]"); return Array.isArray(c) ? c : []; } catch (e) { return []; }
  }

  // Merge new details into the saved profile (keeps createdAt and anything not supplied).
  function upsertMember(data) {
    var prev = getMember() || {};
    var m = {
      name: data.name != null && data.name !== "" ? data.name : (prev.name || ""),
      email: (data.email || prev.email || "").trim().toLowerCase(),
      zip: data.zip != null ? data.zip : (prev.zip || ""),
      lane: data.lane || prev.lane || "",
      marketingOptIn: data.marketingOptIn != null ? !!data.marketingOptIn : (prev.marketingOptIn != null ? !!prev.marketingOptIn : true),
      savedBag: getBag(),
      createdAt: prev.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      source: data.source || prev.source || "account"
    };
    return saveMember(m);
  }

  // POST to the configured endpoint. Resolves to "local" (no endpoint), "sent", or "error".
  function sendMember(m, extra) {
    if (!SCULLERY_SIGNUP_ENDPOINT) return Promise.resolve("local");
    var payload = {
      name: m.name || "", email: m.email || "", zip: m.zip || "", lane: m.lane || "",
      marketingOptIn: !!m.marketingOptIn, savedBag: m.savedBag || getBag(), createdAt: m.createdAt, source: m.source || "account"
    };
    if (extra) Object.keys(extra).forEach(function (k) { payload[k] = extra[k]; });
    var body = JSON.stringify(payload);
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
    return fetch(SCULLERY_SIGNUP_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: body,
      signal: ctrl ? ctrl.signal : undefined,
      keepalive: true
    }).then(function (r) { return r.ok ? "sent" : "error"; }, function () {
      // Some webhook hosts don't answer CORS preflight; retry as a "simple" request.
      return fetch(SCULLERY_SIGNUP_ENDPOINT, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: body, keepalive: true })
        .then(function () { return "sent"; }, function () { return "error"; });
    }).then(function (s) { if (timer) clearTimeout(timer); return s; });
  }

  window.ScullerySignup = {
    endpoint: function () { return SCULLERY_SIGNUP_ENDPOINT; },
    key: KEY,
    getMember: getMember,
    saveMember: saveMember,
    clearMember: clearMember,
    upsertMember: upsertMember,
    sendMember: sendMember,
    getBag: getBag
  };
})();
