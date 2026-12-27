/* Cremeria della Rocca: spago, fogli, media opzionali, barra rapida. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  if (/[?&]slots\b/.test(location.search)) root.classList.add("show-slots");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var MEDIA_DIR = "assets/media/";

  /* ---------- Spago: avanzamento dello scroll ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
      ticking = false;
    });
  }

  /* ---------- Apertura dei blocchi ---------- */
  var panels = Array.prototype.slice.call(document.querySelectorAll(".unfold"));
  if ("IntersectionObserver" in window) {
    // si osserva il contenitore: un elemento ritagliato dal clip-path non risulta mai visibile
    var owners = new Map();
    var panelIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        (owners.get(e.target) || []).forEach(function (el) {
          if (e.isIntersecting) el.classList.add("is-in");
        });
      });
    }, { threshold: 0.2 });
    panels.forEach(function (el) {
      var host = el.parentElement;
      if (!owners.has(host)) { owners.set(host, []); panelIO.observe(host); }
      owners.get(host).push(el);
    });
  } else {
    panels.forEach(function (el) { el.classList.add("is-in"); });
    root.classList.remove("js");
  }

  /* ---------- Menu su telefono ---------- */
  var menuBtn = document.querySelector(".top__menu");
  var menu = document.getElementById("menu");
  if (menuBtn && menu) {
    var setMenu = function (open) {
      menu.hidden = !open;
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.textContent = open ? "Chiudi" : "Menu";
    };
    menuBtn.addEventListener("click", function () { setMenu(menu.hidden); });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { setMenu(false); menuBtn.focus(); } });
  }

  /* ---------- Testata: compare col movimento, si dissolve a riposo ---------- */
  var topBar = document.querySelector(".top");
  if (topBar) {
    var idleTimer = 0, IDLE_MS = 1000;
    var sleepTop = function () {
      var menuOpen = menuBtn && menuBtn.getAttribute("aria-expanded") === "true";
      if (menuOpen || topBar.matches(":hover") || topBar.matches(":focus-within")) { idleTimer = setTimeout(sleepTop, 800); return; }
      topBar.classList.remove("is-awake");
    };
    var wakeTop = function () {
      topBar.classList.add("is-awake");
      clearTimeout(idleTimer);
      idleTimer = setTimeout(sleepTop, IDLE_MS);
    };
    var lastMove = 0;
    var throttledWake = function () { var n = Date.now(); if (n - lastMove > 120) { lastMove = n; wakeTop(); } };
    window.addEventListener("scroll", throttledWake, { passive: true });
    window.addEventListener("wheel", throttledWake, { passive: true });
    window.addEventListener("touchstart", wakeTop, { passive: true });
    window.addEventListener("touchmove", throttledWake, { passive: true });
    window.addEventListener("pointermove", throttledWake, { passive: true });
    window.addEventListener("keydown", wakeTop);
    wakeTop(); // si presenta all'apertura, poi si ritira
  }

  /* ---------- Barra rapida: compare dopo il primo schermo ---------- */
  var dock = document.getElementById("dock");
  var hero = document.getElementById("top");
  var dove = document.getElementById("dove");
  if (dock && hero && "IntersectionObserver" in window) {
    var heroSeen = true, doveSeen = false;
    var syncDock = function () { dock.classList.toggle("is-on", !heroSeen && !doveSeen); };
    new IntersectionObserver(function (e) { heroSeen = e[0].isIntersecting; syncDock(); }, { threshold: 0.35 }).observe(hero);
    if (dove) new IntersectionObserver(function (e) { doveSeen = e[0].isIntersecting; syncDock(); }, { threshold: 0.3 }).observe(dove);
  }

  /* ---------- Foto e video dell'utente (assets/media/manifest.json) ---------- */
  function loadImage(stageMedia, file) {
    var img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.onload = function () {
      stageMedia.appendChild(img);
      requestAnimationFrame(function () { img.classList.add("is-ready"); });
      stageMedia.classList.add("has-media");
    };
    img.src = MEDIA_DIR + file;
    return img;
  }

  function attachVideo(stageMedia, file, poster) {
    var v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "none";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("aria-hidden", "true");
    if (poster) v.poster = MEDIA_DIR + poster;
    v.addEventListener("loadeddata", function () {
      stageMedia.classList.add("has-media");
      v.classList.add("is-ready");
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
    v.addEventListener("error", function () { v.remove(); });
    v.src = MEDIA_DIR + file;
    stageMedia.appendChild(v);
    return v;
  }

  function mountSlot(stage, spec) {
    var holder = stage.querySelector(".stage__media");
    if (!holder || !spec) return;
    if (spec.image) loadImage(holder, spec.image);
    if (spec.video && !reduced && !saveData && "IntersectionObserver" in window) {
      var started = false, video;
      new IntersectionObserver(function (entries) {
        var on = entries[0].isIntersecting;
        if (on && !started) { started = true; video = attachVideo(holder, spec.video, spec.image); video.load(); }
        else if (video) { if (on) { var p = video.play(); if (p && p.catch) p.catch(function () {}); } else { video.pause(); } }
      }, { threshold: 0.15 }).observe(stage);
    }
  }

  fetch(MEDIA_DIR + "manifest.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .catch(function () { return {}; })
    .then(function (manifest) {
      document.querySelectorAll("[data-slot]").forEach(function (stage) {
        mountSlot(stage, manifest[stage.getAttribute("data-slot")]);
      });
    });

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  onScroll();
})();
