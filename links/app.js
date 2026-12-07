// Links between the home page and /tools (data-keep) carry the ?utm_... tags along, so someone who came from
// a network that is open for registration still sees "open" when they come back from the games page.
(function () {
  "use strict";
  var params = new URLSearchParams(location.search), keep = new URLSearchParams();
  params.forEach(function (v, k) { if (/^utm_/.test(k)) keep.set(k, v); });
  var q = keep.toString();
  if (!q) return;
  [].forEach.call(document.querySelectorAll("a[data-keep]"), function (a) {
    a.href = a.getAttribute("href").split("?")[0] + "?" + q;
  });
})();

// Per-network registration (registration.openFor in config.json): visitors who came through e.g. /tt (utm_source=tiktok)
// see "registration open" and the button to Fireberry; everyone else sees "closed". The utm_ tags go on to Fireberry.
(function () {
  "use strict";
  var meta = document.querySelector('meta[name="reg-open-for"]');
  if (!meta) return;
  var params = new URLSearchParams(location.search);
  // "direct" = came without a network tag: typed the address, Google, /links (Itai, 7.12.2026)
  var source = (params.get("utm_source") || "direct").toLowerCase();
  if (meta.content.split(",").indexOf(source) < 0) return;
  [].forEach.call(document.querySelectorAll("[data-reg]"), function (el) { el.hidden = el.getAttribute("data-reg") !== "open"; });
  var cta = document.querySelector(".cta");
  if (cta) {
    var url = new URL(cta.href);
    params.forEach(function (v, k) { if (/^utm_/.test(k)) url.searchParams.set(k, v); });
    cta.href = url.toString();
  }
})();

// Google Analytics, only after the visitor agrees (no Google request before that).
(function () {
  "use strict";
  var meta = document.querySelector('meta[name="ga-id"]');
  var banner = document.getElementById("cc-banner");
  if (!meta || !banner) return;
  var ID = meta.content, KEY = "cc-consent-v1", loaded = false;

  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function write(c) { try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function load() {
    if (loaded || ID === "preview") return; // "preview" = the local draft: never talk to Google
    loaded = true;
    gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "granted" });
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(s);
  }

  // remove Google's cookies when someone takes their consent back
  function clearGa() {
    var host = location.hostname.split(".");
    document.cookie.split(";").forEach(function (c) {
      var name = c.split("=")[0].trim();
      if (name.indexOf("_ga") !== 0) return;
      for (var i = 0; i < host.length - 1; i++) {
        var d = host.slice(i).join(".");
        document.cookie = name + "=; Max-Age=0; path=/; domain=." + d;
      }
      document.cookie = name + "=; Max-Age=0; path=/";
    });
  }

  function choose(yes) {
    var before = read();
    write({ analytics: yes, date: new Date().toISOString() });
    banner.hidden = true;
    if (yes) load();
    else if (before && before.analytics) { clearGa(); location.reload(); }
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-cc]");
    if (b) {
      var a = b.getAttribute("data-cc");
      if (a === "accept") choose(true);
      else if (a === "reject") choose(false);
      else if (a === "open") { banner.hidden = false; banner.querySelector("button").focus(); }
      return;
    }
    if (!loaded) return; // nothing is measured without consent
    // which network people tap
    var link = e.target.closest("a.link[data-net]");
    if (link) { gtag("event", "network_click", { network: link.getAttribute("data-net"), link_url: link.href }); return; }
    // which game or tool people open (on /tools)
    var tool = e.target.closest("a[data-tool]");
    if (tool) { gtag("event", "tool_click", { tool: tool.getAttribute("data-tool"), link_url: tool.href }); return; }
    // every other link or button on the page (registration button, privacy, accessibility...)
    var el = e.target.closest("a[href], button");
    if (el) gtag("event", "button_click", { button_text: (el.textContent || "").trim().slice(0, 60), link_url: el.href || "", page: location.pathname });
  });

  // how far down the page people scroll (25/50/75/100%), each step once per visit
  var marks = [25, 50, 75, 100], sent = {};
  addEventListener("scroll", function () {
    if (!loaded) return;
    var max = document.documentElement.scrollHeight - innerHeight;
    var pct = max > 0 ? Math.round((scrollY / max) * 100) : 100;
    marks.forEach(function (m) {
      if (pct >= m && !sent[m]) { sent[m] = 1; gtag("event", "scroll_depth", { percent: m }); }
    });
  }, { passive: true });

  var c = read();
  if (c && c.analytics) load();
  else if (!c) banner.hidden = false;
})();

(function () {
  "use strict";
  if (!matchMedia("(prefers-reduced-motion: no-preference)").matches) return;
  var root = document.documentElement;
  root.classList.add("motion");

  // cards light up as they come into view (a white shine passes once)
  var cards = [].slice.call(document.querySelectorAll(".link"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add("in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.35 });
    cards.forEach(function (c) { io.observe(c); });
  } else {
    cards.forEach(function (c) { c.classList.add("in"); });
  }

  // the framed photo leans toward the mouse (desktop only)
  var hero = document.querySelector(".hero");
  if (hero && matchMedia("(hover: hover) and (pointer: fine)").matches) {
    var frame = hero.querySelector(".frame");
    var raf = 0, rx = 0, ry = 0;
    hero.addEventListener("pointermove", function (e) {
      var box = hero.getBoundingClientRect();
      ry = ((e.clientX - box.left) / box.width - 0.5) * 10;
      rx = ((e.clientY - box.top) / box.height - 0.5) * -10;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    hero.addEventListener("pointerleave", function () {
      rx = ry = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
    function apply() {
      raf = 0;
      frame.style.setProperty("--rx", rx.toFixed(2) + "deg");
      frame.style.setProperty("--ry", ry.toFixed(2) + "deg");
    }
  }
})();
