/* Cremeria della Rocca: spago, fogli, media opzionali, barra rapida. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");
  if (/[?&]slots\b/.test(location.search)) root.classList.add("show-slots");

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var saveData = navigator.connection && navigator.connection.saveData;
  var MEDIA_DIR = "assets/media/";

  /* =====================================================================
   * SCENE A SCORRIMENTO: la regola dell'animazione (traccia di progetto)
   * =====================================================================
   * Ogni sezione e' una "scena" alta quanto lo schermo, inchiodata (position: sticky) per una
   * "corsa" di scorrimento (l'elemento .runway che la segue). Durante la corsa l'avanzamento p
   * va da 0 a 1 e muove: il titolone (sale e si rimpicciolisce verso il suo angolo fisso, in alto a
   * sinistra nelle scene dispari, in alto a destra nelle pari) e l'opacita' dello sfondo (50% -> 100%).
   * A corsa finita (p = 1) la scena successiva puo' scorrere in vista.
   *
   * REGOLA: p dipende SOLO dalla profondita' lineare di scorrimento, cioe' da window.scrollY.
   *   p = progressAt(scrollY, start, runway) = clamp((scrollY - start) / runway, 0, 1)
   * Non c'e' stato accumulato, ne' tempo, ne' velocita', ne' ampiezza del singolo scatto della
   * rotella o del dito, ne' inerzia: la stessa posizione da' sempre lo stesso p. Per questo
   * l'animazione e' speculare (tornando indietro ripercorre esattamente gli stessi valori) e
   * scorrere in piu' piccoli scatti o in uno solo e' indifferente. Le proprieta' guidate da --p
   * non hanno transition ne' animation a tempo (vedi css/style.css, sezione "Scene").
   * Qui si scrive solo --p sulla scena; titolo e sfondo lo leggono in CSS. */
  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function progressAt(y, start, runway) {
    return runway > 0 ? clamp01((y - start) / runway) : 0;
  }

  var scenes = Array.prototype.slice.call(document.querySelectorAll(".deck > [data-scene]")).map(function (el) {
    var spacer = el.nextElementSibling;
    while (spacer && !spacer.classList.contains("runway")) spacer = spacer.nextElementSibling;
    return {
      el: el, spacer: spacer, title: el.querySelector("[data-title]"),
      side: el.classList.contains("scene--even") ? "right" : "left",
      panels: Array.prototype.slice.call(el.querySelectorAll(".unfold")),
      start: 0, runway: 0, p: -1, shown: false
    };
  });

  // Geometria: dipende solo dal layout, non dalla posizione di scorrimento. Si ricalcola solo
  // al caricamento, al ridimensionamento e a font pronti, mai durante lo scorrimento.
  function measure() {
    var vw = document.documentElement.clientWidth;
    var topSpot = (parseFloat(getComputedStyle(root).getPropertyValue("--bar")) || 68) + 8;
    var endPx = vw >= 760 ? 34 : 26; // corpo del titolo a p = 1
    scenes.forEach(function (sc) {
      if (!sc.spacer) return;
      // la scena e' sticky, il suo spacer no: la sua posizione e' stabile
      sc.start = sc.spacer.getBoundingClientRect().top + window.scrollY - sc.el.offsetHeight;
      sc.runway = reduced ? 0 : sc.spacer.offsetHeight;
      if (!sc.title) return;
      // posizione naturale del titolo dentro la scena (offset* ignora le transform)
      var x = 0, y = 0, node = sc.title, guard = 0;
      while (node && node !== sc.el && guard++ < 20) { x += node.offsetLeft; y += node.offsetTop; node = node.offsetParent; }
      var cs = getComputedStyle(sc.el);
      var padL = parseFloat(cs.paddingLeft) || 0, padR = parseFloat(cs.paddingRight) || 0;
      var w = sc.title.offsetWidth;
      var fs = parseFloat(getComputedStyle(sc.title).fontSize) || endPx;
      var tx = sc.side === "left" ? padL - x : (sc.el.clientWidth - padR) - (x + w);
      sc.title.style.setProperty("--tx", tx.toFixed(1) + "px");
      sc.title.style.setProperty("--ty", (topSpot - y).toFixed(1) + "px");
      sc.title.style.setProperty("--s", Math.min(1, endPx / fs).toFixed(4));
      sc.title.style.setProperty("--o", sc.side === "left" ? "0 0" : "100% 0");
      sc.p = -1; // forza la riscrittura di --p
    });
  }

  var dock = document.getElementById("dock");
  function frame() {
    var y = window.scrollY, vh = window.innerHeight;
    scenes.forEach(function (sc) {
      if (!sc.shown && y >= sc.start - vh * 0.8) { // il blocco si apre quando la scena sta per entrare
        sc.shown = true;
        sc.panels.forEach(function (el) { el.classList.add("is-in"); });
      }
      var p = progressAt(y, sc.start, sc.runway);
      if (Math.abs(p - sc.p) > 0.0004 || (p !== sc.p && (p === 0 || p === 1))) {
        sc.p = p;
        sc.el.style.setProperty("--p", p.toFixed(4));
      }
    });
    if (dock && scenes.length) { // barra rapida: dopo il primo schermo, non sull'ultimo
      var first = scenes[0], last = scenes[scenes.length - 1];
      dock.classList.toggle("is-on", y >= first.start + first.runway && y < last.start);
    }
  }

  /* ---------- Spago: avanzamento dello scroll ---------- */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      root.style.setProperty("--progress", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
      frame();
      ticking = false;
    });
  }
  function remeasure() { measure(); frame(); }
  window.addEventListener("resize", remeasure, { passive: true });
  window.addEventListener("load", remeasure);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
  measure();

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

  /* ---------- Foto e video dell'utente (assets/media/manifest.json) ---------- */
  function loadImage(stageMedia, file) {
    var img = new Image();
    img.alt = "";
    img.decoding = "async";
    img.onload = function () {
      stageMedia.appendChild(img);
      requestAnimationFrame(function () { img.classList.add("is-ready"); });
      stageMedia.classList.add("has-media");
      remeasure(); // il layout della scena cambia quando arriva il media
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
      remeasure();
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
  onScroll();
})();
