/* Qualia site script. Vanilla, no dependencies. Every feature is progressive:
   the page is complete without it. Three parts:
   1. copy buttons for install commands
   2. live release versions on the project landing pages
   3. topic filter chips on the posts index */
(function () {
  "use strict";

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  function track(eventName, params) {
    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, params || {});
    }
  }

  /* ---- 1. Copy buttons ---- */
  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  $$("button[data-copy]").forEach(function (btn) {
    btn.hidden = false; /* shown only when script runs */
    btn.addEventListener("click", function () {
      var pre = btn.parentNode.querySelector("pre");
      if (!pre) return;
      var cmd = pre.textContent.trim();
      copyText(cmd).then(function () {
        btn.textContent = "Copied";
        track("copy_install", { command: cmd.slice(0, 100), page_path: location.pathname });
      }, function () {
        btn.textContent = "Press Ctrl+C";
      });
      setTimeout(function () { btn.textContent = "Copy"; }, 1800);
    });
  });

  /* ---- 1b. Outbound clicks to PyPI, GitHub, Colab, and journal DOIs ---- */
  document.addEventListener("click", function (ev) {
    var a = ev.target && ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!a || !a.href || a.origin === location.origin) return;
    var host = (a.hostname || "").toLowerCase();
    var cat = "";
    if (host === "pypi.org") cat = "pypi";
    else if (host === "github.com") cat = "github";
    else if (host === "colab.research.google.com") cat = "colab";
    else if (host === "doi.org" || host.indexOf("sciencedirect.com") !== -1) cat = "publication";
    if (cat) {
      track("outbound_click", {
        link_category: cat,
        link_url: a.href,
        page_path: location.pathname
      });
    }
  });

  /* ---- 2. Live release versions ---- */
  var VERSION_RE = /^v?(\d+\.\d+(?:\.\d+)?(?:[-+.][0-9A-Za-z.]+)?)$/;
  function readCache(key) {
    try {
      var raw = sessionStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function writeCache(key, value) {
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
  }
  function show(el, version) {
    var m = VERSION_RE.exec(String(version || ""));
    if (!m) return;
    el.textContent = "v" + m[1];
    el.setAttribute("data-live", "true");
  }
  $$("[data-q-version]").forEach(function (el) {
    var source = el.getAttribute("data-source");
    var id = el.getAttribute("data-id");
    if (!source || !id) return;
    var key = "qv:" + source + ":" + id;
    var hit = readCache(key);
    if (hit && hit.v) { show(el, hit.v); return; }
    var url = source === "pypi"
      ? "https://pypi.org/pypi/" + encodeURIComponent(id) + "/json"
      : "https://api.github.com/repos/" + id + "/releases/latest";
    if (!window.fetch) return;
    fetch(url, { headers: { Accept: "application/json" } })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
      .then(function (j) {
        var v = source === "pypi" ? j.info && j.info.version : j.tag_name;
        if (v) { writeCache(key, { v: v }); show(el, v); }
      })
      .catch(function () { /* keep the static version */ });
  });

  /* ---- 3. Topic chips on the posts index ---- */
  var box = $("#q-topics");
  var dataEl = $("#q-topics-data");
  if (box && dataEl) {
    var items;
    try { items = JSON.parse(dataEl.textContent); } catch (e) { items = null; }
    var firstEntry = $(".post-entry");
    if (items && items.length && firstEntry) {
      var list = firstEntry.parentNode;
      var originals = $$(".post-entry", list);
      var footer = $(".page-footer");
      var status = $("#q-status");
      var out = document.createElement("div");
      out.id = "q-filtered";
      out.hidden = true;
      list.insertBefore(out, firstEntry);

      var counts = {};
      items.forEach(function (it) {
        (it.c || []).forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
      });
      var cats = Object.keys(counts)
        .filter(function (c) { return counts[c] >= 5; })
        .sort(function (a, b) { return counts[b] - counts[a] || (a < b ? -1 : 1); });

      var esc = function (s) {
        return String(s).replace(/[&<>"']/g, function (ch) {
          return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
        });
      };
      var chips = [];
      var label = function (c) { return c === "ai" ? "AI" : c.charAt(0).toUpperCase() + c.slice(1).replace(/-/g, " "); };
      var apply = function (cat) {
        chips.forEach(function (b) {
          b.setAttribute("aria-pressed", String(b.getAttribute("data-cat") === cat));
        });
        if (!cat) {
          out.hidden = true;
          out.innerHTML = "";
          originals.forEach(function (e) { e.hidden = false; });
          if (footer) footer.hidden = false;
          if (status) { status.hidden = true; status.textContent = ""; }
          return;
        }
        var rows = items.filter(function (it) { return (it.c || []).indexOf(cat) !== -1; });
        out.innerHTML = rows.map(function (it) {
          return '<article class="post-entry"><header class="entry-header"><h2>' + esc(it.t) +
            '</h2></header><div class="entry-content"><p>' + esc(it.s) +
            '</p></div><footer class="entry-footer"><span>' + esc(it.d) +
            '</span></footer><a class="entry-link" aria-label="post link to ' + esc(it.t) +
            '" href="' + esc(it.u) + '"></a></article>';
        }).join("");
        out.hidden = false;
        originals.forEach(function (e) { e.hidden = true; });
        if (footer) footer.hidden = true;
        if (status) {
          status.hidden = false;
          status.textContent = rows.length + " posts about " + label(cat).toLowerCase() + ".";
        }
      };
      var make = function (text, cat, n) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "q-chip";
        b.setAttribute("data-cat", cat || "");
        b.setAttribute("aria-pressed", cat ? "false" : "true");
        b.innerHTML = esc(text) + (n ? "<small>" + n + "</small>" : "");
        b.addEventListener("click", function () {
          var pressed = b.getAttribute("aria-pressed") === "true";
          apply(pressed || !cat ? "" : cat);
        });
        chips.push(b);
        box.appendChild(b);
      };
      make("All", "", items.length);
      cats.forEach(function (c) { make(label(c), c, counts[c]); });
      box.hidden = false;
    }
  }

  /* Contents sidebar: open on wide screens, PaperMod's closed box below. */
  var toc = document.querySelector(".q-post-cols > details.toc");
  if (toc && window.matchMedia) {
    var wide = window.matchMedia("(min-width: 1200px)");
    var sync = function () { toc.open = wide.matches; };
    sync();
    if (wide.addEventListener) wide.addEventListener("change", sync);
  }
})();
