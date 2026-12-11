/* HUMANA — interações. Sem dependências. Carregado com defer.
   Prioriza performance: IntersectionObserver para estados, um único
   listener de scroll passivo agregado por requestAnimationFrame. */
(function () {
  "use strict";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Header: compacto (sentinela) + esconde ao descer / volta ao subir + progresso ---- */
  var header = document.querySelector(".site-header");
  if (header) {
    // Sentinela de 1px logo no topo do documento: enquanto visível, header expandido.
    var sentinel = document.createElement("div");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText = "position:absolute;top:0;left:0;width:1px;height:1px;pointer-events:none";
    document.body.prepend(sentinel);
    new IntersectionObserver(function (entries) {
      header.dataset.state = entries[0].isIntersecting ? "top" : "compact";
    }).observe(sentinel);

    var progress = header.querySelector(".progress");
    var lastY = window.scrollY;
    var ticking = false;
    function onFrame() {
      var y = window.scrollY;
      var doc = document.documentElement;
      if (progress) {
        var max = doc.scrollHeight - doc.clientHeight;
        progress.style.setProperty("--p", max > 0 ? (y / max).toFixed(4) : 0);
      }
      if (!reduceMotion) {
        // esconde só depois de passar do header expandido, e nunca perto do topo
        if (y > lastY && y > 240) header.dataset.hidden = "true";
        else header.dataset.hidden = "false";
      }
      lastY = y;
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(onFrame); }
    }, { passive: true });
    onFrame();
  }

  /* ---- Menu mobile ---- */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("menu-mobile");
  var scrim = document.querySelector(".scrim");
  function setMenu(open) {
    if (!menu) return;
    menu.dataset.open = open;
    if (scrim) scrim.dataset.open = open;
    if (toggle) toggle.setAttribute("aria-expanded", open);
    document.body.style.overflow = open === "true" ? "hidden" : "";
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(menu.dataset.open === "true" ? "false" : "true");
    });
    if (scrim) scrim.addEventListener("click", function () { setMenu("false"); });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu("false");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.dataset.open === "true") { setMenu("false"); toggle.focus(); }
    });
  }

  /* ---- Contadores: anima uma vez ao entrar na tela ---- */
  var counters = document.querySelectorAll("[data-count]");
  if (counters.length) {
    if (reduceMotion) {
      counters.forEach(function (el) { el.textContent = el.dataset.count; });
    } else {
      var io = new IntersectionObserver(function (entries, obs) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var target = el.dataset.count;
          var num = parseFloat(target.replace(/[^\d.]/g, ""));
          var prefix = target.indexOf("+") === 0 ? "+" : (/^~/.test(target) ? "~" : "");
          var suffix = /mil/i.test(target) ? "" : "";
          var start = null, dur = 1100;
          function tick(ts) {
            if (!start) start = ts;
            var p = Math.min((ts - start) / dur, 1);
            var eased = 1 - Math.pow(1 - p, 3);
            el.textContent = prefix + Math.round(num * eased).toLocaleString("pt-BR") + suffix;
            if (p < 1) requestAnimationFrame(tick);
            else el.textContent = target;
          }
          requestAnimationFrame(tick);
          obs.unobserve(el);
        });
      }, { threshold: 0.4 });
      counters.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- Subbarra de âncoras: marca o item da seção visível ---- */
  var subbarLinks = document.querySelectorAll(".subbar a[href^='#']");
  if (subbarLinks.length) {
    var map = {};
    subbarLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = a;
    });
    var secObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          subbarLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          var a = map[entry.target.id];
          if (a) a.setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { secObserver.observe(document.getElementById(id)); });
  }
})();
