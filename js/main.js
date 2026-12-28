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
   * Qui si scrive solo --p sulla scena; titolo, sottotitolo (opacita' 1 - 2p, zero a meta' corsa) e sfondo lo leggono in CSS.
   *
   * DISSOLVENZA (solo la prima scena): nel transito fra la prima e la seconda scena la seconda non
   * scivola sopra: sta gia' ferma sotto e la prima sfuma. La prima scena non ha corsa (.runway--none):
   * il suo titolo non si muove mai (p = 0) e la dissolvenza comincia dal primo pixel di scorrimento. L'opacita' e' ancora una funzione pura di
   * scrollY: f = progressAt(scrollY, fine corsa della prima, lunghezza del tratto .fade-gap),
   * opacita' = 1 - f. In salita e' lo stesso valore al contrario: nessun effetto "slot machine".
   *
   * FINE PAGINA: l'ultima scena non ha corsa (.runway--none) e niente la segue, quindi il massimo di
   * window.scrollY coincide con il suo inizio: li' lo scorrimento vero e --progress (= 1) finiscono insieme.
   *
   * PUNTI DI RIPOSO: lo scorrimento e' libero dentro una corsa (p tra 0 e 1: e' lo scorrimento che
   * muove i titoli). Il tratto in cui una scena ne copre un'altra, da fine corsa (p = 1) all'inizio
   * della corsa successiva, e' solo transito: se lo scorrimento si ferma li', la pagina si assesta
   * sul piu' vicino dei due estremi (restPoint / settle). L'assestamento e' un vero
   * window.scrollTo: cambia scrollY, quindi --progress, --p e ogni altra animazione seguono lo
   * stato visivo con corrispondenza 1:1 (nessuno spostamento solo grafico). */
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
      fade: el.hasAttribute("data-fade-out"), fadeLen: 0, f: -1,
      start: 0, runway: 0, p: -1, shown: false
    };
  });

  // Geometria: dipende solo dal layout, non dalla posizione di scorrimento. Si ricalcola solo
  // al caricamento, al ridimensionamento e a font pronti, mai durante lo scorrimento.
  var fadeGap = document.querySelector(".fade-gap");
  function measure() {
    var vw = document.documentElement.clientWidth;
    var topSpot = (parseFloat(getComputedStyle(root).getPropertyValue("--bar")) || 68) + 8;
    var endPx = vw >= 760 ? 34 : 26; // corpo del titolo a p = 1
    scenes.forEach(function (sc) {
      if (!sc.spacer) return;
      // la scena e' sticky, il suo spacer no: la sua posizione e' stabile
      sc.start = sc.spacer.getBoundingClientRect().top + window.scrollY - sc.el.offsetHeight;
      sc.runway = reduced ? 0 : sc.spacer.offsetHeight;
      if (sc.fade) { sc.fadeLen = fadeGap ? fadeGap.offsetHeight : 0; sc.f = -1; }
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
    scenes.forEach(function (sc, i) {
      // il blocco si apre quando la scena sta per entrare; dopo la prima scena (che sfuma) a meta' dissolvenza
      var prev = scenes[i - 1];
      var revealAt = prev && prev.fade ? prev.start + prev.runway + prev.fadeLen / 2 : sc.start - vh * 0.8;
      if (!sc.shown && y >= revealAt) {
        sc.shown = true;
        sc.panels.forEach(function (el) { el.classList.add("is-in"); });
      }
      if (sc.fade) {
        var f = progressAt(y, sc.start + sc.runway, sc.fadeLen);
        if (Math.abs(f - sc.f) > 0.0004 || (f !== sc.f && (f === 0 || f === 1))) {
          sc.f = f;
          sc.el.style.setProperty("--f", f.toFixed(4));
          if (scenes[i + 1]) scenes[i + 1].el.style.setProperty("--fin", f.toFixed(4));
          sc.el.classList.toggle("is-gone", f > 0.999);
        }
      }
      var p = progressAt(y, sc.start, sc.runway);
      if (Math.abs(p - sc.p) > 0.0004 || (p !== sc.p && (p === 0 || p === 1))) {
        sc.p = p;
        sc.el.style.setProperty("--p", p.toFixed(4));
        sc.el.classList.toggle("is-sub-gone", p > 0.25); // sottotitolo quasi svanito: non cliccabile
      }
    });
    // testata bianca quando la scena sotto di lei ha una foto o un video
    var under = null;
    scenes.forEach(function (sc, i) {
      var prev = scenes[i - 1];
      var from = !prev ? 0 : prev.fade ? prev.start + prev.runway + prev.fadeLen / 2 : sc.start - 34;
      if (y >= from) under = sc;
    });
    root.classList.toggle("on-media", !!(under && under.el.querySelector(".has-media")));
    if (dock && scenes.length) { // barra rapida: da meta' dissolvenza del primo schermo, non sull'ultimo
      var first = scenes[0], last = scenes[scenes.length - 1];
      root.classList.toggle("at-end", y >= last.start - 1);
      dock.classList.toggle("is-on", y >= first.start + first.runway + first.fadeLen / 2 && y < last.start - 1);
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
      scheduleSettle();
      ticking = false;
    });
  }
  // restPoint: nel tratto di transito fra due scene restituisce l'estremo piu' vicino, altrimenti null
  function restPoint(y) {
    for (var i = 0; i < scenes.length - 1; i++) {
      var a = scenes[i].start + scenes[i].runway; // fine corsa della scena i (p = 1)
      var b = scenes[i + 1].start;                 // inizio corsa della scena i+1 (p = 0)
      if (y > a + 1 && y < b - 1) return (y - a <= b - y) ? a : b;
    }
    return null;
  }
  var settleTimer = 0, touching = false;
  function settle() {
    if (touching) { settleTimer = setTimeout(settle, 120); return; } // mai mentre il dito e' appoggiato
    var y = window.scrollY, target = restPoint(y);
    if (target === null || Math.abs(target - y) < 1.5) return;
    window.scrollTo({ top: target, behavior: reduced ? "auto" : "smooth" });
  }
  function scheduleSettle() { clearTimeout(settleTimer); settleTimer = setTimeout(settle, 140); }
  window.addEventListener("touchstart", function () { touching = true; }, { passive: true });
  window.addEventListener("touchend", function () { touching = false; scheduleSettle(); }, { passive: true });
  window.addEventListener("touchcancel", function () { touching = false; scheduleSettle(); }, { passive: true });

  // tastiera: se il fuoco entra in un sottotitolo svanito, si torna all'inizio della sua scena
  document.addEventListener("focusin", function (e) {
    var host = e.target.closest && e.target.closest(".scene__sub");
    if (!host || !e.target.matches(":focus-visible")) return;
    scenes.forEach(function (sc) {
      if (sc.el.contains(host) && sc.p > 0) window.scrollTo({ top: sc.start, behavior: "auto" });
    });
  });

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
  // Voce del manifest: image (verticale), wide (orizzontale, facoltativa), video (facoltativo),
  // pos / posWide (object-position per schermi verticali / orizzontali, facoltativi),
  // split (sugli schermi orizzontali un media verticale occupa solo la parte destra e sfuma nel fondo).
  function loadImage(shot, spec, eager) {
    var pic = document.createElement("picture"), img = document.createElement("img");
    if (spec.wide) {
      var src = document.createElement("source");
      src.media = "(min-aspect-ratio: 1/1)"; src.srcset = MEDIA_DIR + spec.wide;
      pic.appendChild(src);
    }
    img.alt = ""; img.decoding = "async";
    if (eager) img.fetchPriority = "high";
    img.onload = function () { img.classList.add("is-ready"); };
    img.onerror = function () { pic.remove(); };
    pic.appendChild(img); shot.appendChild(pic);
    img.src = MEDIA_DIR + spec.image;
  }

  function attachVideo(shot, file) {
    var v = document.createElement("video");
    v.muted = true; v.loop = true; v.playsInline = true; v.preload = "auto";
    v.setAttribute("muted", ""); v.setAttribute("playsinline", "");
    v.addEventListener("playing", function () { v.classList.add("is-ready"); });
    v.addEventListener("error", function () { v.remove(); });
    v.src = MEDIA_DIR + file;
    shot.appendChild(v);
    return v;
  }

  function mountSlot(stage, spec) {
    var holder = stage.querySelector(".stage__media");
    if (!holder || !spec || !(spec.image || spec.video)) return;
    var shot = document.createElement("div");
    shot.className = "stage__shot" + (spec.split ? " stage__shot--split" : "");
    if (spec.pos) shot.style.setProperty("--pos", spec.pos);
    if (spec.posWide) shot.style.setProperty("--pos-wide", spec.posWide);
    holder.appendChild(shot);
    holder.classList.add("has-media"); // subito: il fondo scuro non aspetta la foto
    var hasIO = "IntersectionObserver" in window;
    if (spec.image) {
      if (!hasIO || stage.classList.contains("hero")) loadImage(shot, spec, true);
      else { // le altre foto si caricano poco prima di entrare
        var near = new IntersectionObserver(function (entries) {
          if (entries.some(function (e) { return e.isIntersecting; })) { near.disconnect(); loadImage(shot, spec, false); }
        }, { rootMargin: "150% 0px" });
        near.observe(stage);
      }
    }
    if (spec.video && !reduced && !saveData && hasIO) {
      var video = null, visible = false;
      var sync = function () { // una scena gia' sfumata (is-gone) resta nel viewport ma non si vede
        if (visible && !stage.classList.contains("is-gone")) {
          if (!video) video = attachVideo(shot, spec.video);
          if (video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
        } else if (video && !video.paused) video.pause();
      };
      new IntersectionObserver(function (entries) { visible = entries[entries.length - 1].isIntersecting; sync(); }, { threshold: 0.15 }).observe(stage);
      new MutationObserver(sync).observe(stage, { attributes: true, attributeFilter: ["class"] });
    }
  }

  fetch(MEDIA_DIR + "manifest.json", { cache: "no-cache" })
    .then(function (r) { return r.ok ? r.json() : {}; })
    .catch(function () { return {}; })
    .then(function (manifest) {
      document.querySelectorAll("[data-slot]").forEach(function (stage) {
        mountSlot(stage, manifest[stage.getAttribute("data-slot")]);
      });
      remeasure(); // il layout delle scene cambia quando c'e' un media
    });

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
