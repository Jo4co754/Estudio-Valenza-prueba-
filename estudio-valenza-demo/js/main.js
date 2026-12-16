/* Estudio Valenza (demo). JavaScript with no libraries.
   Everything is progressive enhancement: without JS the site reads in full and the form can be submitted. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };

  /* ---------- Mobile menu ---------- */
  var menuBtn = $("[data-menu-btn]"), menu = $("[data-menu]");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(open));
    });
    $$("a", menu).forEach(function (a) {
      a.addEventListener("click", function () {
        menu.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        menu.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.focus();
      }
    });
  }

  /* ---------- Soft reveal of each section ---------- */
  var reveals = $$("[data-reveal]");
  if (root.classList.contains("motion") && "IntersectionObserver" in window) {
    reveals.forEach(function (el) {
      var d = el.getAttribute("data-delay");
      if (d) el.style.setProperty("--d", d + "ms");
    });
    root.classList.add("reveal-ready");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero with scroll (desktop only, and only when motion is allowed) ---------- */
  var hero = $("[data-hero]");
  if (hero) {
    var big = window.matchMedia("(min-width: 900px)");
    var ticking = false, bound = false;
    var update = function () {
      var total = hero.offsetHeight - window.innerHeight;
      var p = total > 0 ? Math.min(1, Math.max(0, -hero.getBoundingClientRect().top / total)) : 0;
      hero.style.setProperty("--p", p.toFixed(3));
      ticking = false;
    };
    var onScroll = function () { if (!ticking) { ticking = true; window.requestAnimationFrame(update); } };
    var applyHero = function () {
      var on = big.matches && !reduce.matches;
      hero.classList.toggle("is-scrub", on);
      if (on && !bound) {
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        bound = true;
      } else if (!on && bound) {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        hero.style.removeProperty("--p");
        bound = false;
      }
      if (on) update();
    };
    applyHero();
    [big, reduce].forEach(function (m) {
      if (m.addEventListener) m.addEventListener("change", applyHero);
    });
  }

  /* ---------- Horizontal loops (photos and reviews) ---------- */
  function initLoop(el) {
    var view = $(".loop__view", el), track = $(".loop__track", el), btn = $("[data-loop-btn]", el);
    if (!view || !track) return;
    var originals = $$(":scope > li", track);
    if (!originals.length) return;
    var speed = el.classList.contains("loop--reviews") ? 38 : 48; /* px per second */
    var clones = [];

    var build = function () {
      clones.forEach(function (c) { c.remove(); });
      clones = [];
      el.classList.remove("is-looping");
      if (reduce.matches) { if (btn) btn.hidden = true; return; }
      var first = originals[0], last = originals[originals.length - 1];
      var mr = parseFloat(getComputedStyle(last).marginRight) || 0;
      var setW = last.offsetLeft + last.offsetWidth + mr - first.offsetLeft;
      if (!setW) return;
      var sets = Math.ceil(view.clientWidth / setW) + 1;
      for (var s = 1; s < sets; s++) {
        originals.forEach(function (li) {
          var c = li.cloneNode(true);
          c.setAttribute("aria-hidden", "true");
          c.setAttribute("inert", "");
          $$("img", c).forEach(function (im) { im.setAttribute("alt", ""); });
          track.appendChild(c);
          clones.push(c);
        });
      }
      el.style.setProperty("--shift", setW + "px");
      el.style.setProperty("--dur", (setW / speed).toFixed(1) + "s");
      el.classList.add("is-looping");
      if (btn) btn.hidden = false;
    };

    if (btn) {
      btn.addEventListener("click", function () {
        var paused = el.classList.toggle("is-paused");
        btn.setAttribute("aria-pressed", String(paused));
        btn.textContent = paused ? "Reanudar movimiento" : "Pausar movimiento";
      });
    }
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) {
        el.classList.toggle("is-offscreen", !es[0].isIntersecting);
      }).observe(el);
    }
    build();
    var rt;
    var lastW = view.clientWidth;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (view.clientWidth !== lastW) { lastW = view.clientWidth; build(); }
      }, 200);
    });
    if (reduce.addEventListener) reduce.addEventListener("change", build);
  }
  $$("[data-loop]").forEach(initLoop);


  /* ---------- 3D viewer: the heavy module is only requested when the button is tapped ---------- */
  var openBtn = $("[data-3d-open]"), dlg = $("[data-3d-dialog]");
  var hasGL = (function () {
    try { var c = document.createElement("canvas"); return !!(c.getContext("webgl2") || c.getContext("webgl")); } catch (e) { return false; }
  })();
  if (openBtn && dlg && typeof dlg.showModal === "function" && hasGL) {
    openBtn.hidden = false;
    var stage = $("[data-3d-stage]", dlg), vstatus = $("[data-3d-status]", dlg), viewBtns = $$("[data-3d-view]", dlg);
    var viewer = null, mod = null, token = 0;
    var load = function () { if (!mod) mod = import("./escena3d.js"); return mod; };
    ["pointerenter", "focus", "touchstart"].forEach(function (ev) {
      openBtn.addEventListener(ev, load, { once: true, passive: true });
    });
    var mark = function (name) {
      viewBtns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-3d-view") === name)); });
    };
    var fallback = function (msg) { stage.classList.remove("is-ready"); vstatus.textContent = msg; };
    openBtn.addEventListener("click", function () {
      var my = ++token;
      stage.classList.remove("is-ready"); mark("general");
      vstatus.textContent = "Cargando la escena…";
      dlg.showModal();
      load().then(function (m) {
        if (my !== token || !dlg.open) return;
        viewer = m.createViewer(stage, { reduced: reduce.matches, onLost: function () { fallback("Se perdió el contexto 3D. Te dejamos la foto."); } });
        viewer.setView("general", false);
        viewer.onFirstFrame(function () { stage.classList.add("is-ready"); vstatus.textContent = ""; });
      }).catch(function () {
        mod = null; fallback("No se pudo cargar el visor 3D. Te dejamos la foto.");
      });
    });
    viewBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var n = b.getAttribute("data-3d-view"); mark(n); if (viewer) viewer.setView(n, true);
      });
    });
    dlg.addEventListener("close", function () {
      token++; if (viewer) { viewer.dispose(); viewer = null; }
      stage.classList.remove("is-ready");
    });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
  }

  /* ---------- Form ---------- */
  var form = $("[data-form]");
  if (form) {
    var status = $("[data-status]", form);
    var fields = [
      { el: form.elements.nombre, err: "e-nombre", test: function (v) { return v.trim().length >= 2; }, msg: "Escribí tu nombre." },
      { el: form.elements.email, err: "e-email", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()); }, msg: "Escribí un correo válido, por ejemplo nombre@correo.com." },
      { el: form.elements.mensaje, err: "e-msg", test: function (v) { return v.trim().length >= 10; }, msg: "Contanos un poco más: el mensaje tiene que tener al menos 10 caracteres." },
      { el: form.elements.acepta_terminos, err: "e-terminos", test: function (_, c) { return c; }, msg: "Para enviar tenés que aceptar los términos y condiciones.", box: true },
      { el: form.elements.acepta_privacidad, err: "e-privacidad", test: function (_, c) { return c; }, msg: "Para enviar tenés que autorizar el uso de tus datos para responder la consulta.", box: true }
    ];
    var show = function (f, bad) {
      var e = document.getElementById(f.err);
      if (!e || !f.el) return;
      e.textContent = bad ? f.msg : "";
      e.hidden = !bad;
      if (bad) { f.el.setAttribute("aria-invalid", "true"); f.el.setAttribute("aria-describedby", f.err); }
      else { f.el.removeAttribute("aria-invalid"); f.el.removeAttribute("aria-describedby"); }
    };
    fields.forEach(function (f) {
      if (!f.el) return;
      f.el.addEventListener(f.box ? "change" : "input", function () {
        if (f.el.getAttribute("aria-invalid")) show(f, !f.test(f.el.value, f.el.checked));
      });
    });
    var say = function (text, kind) {
      status.textContent = text;
      status.className = "status" + (kind ? " is-" + kind : "");
    };
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      say("");
      var firstBad = null;
      fields.forEach(function (f) {
        if (!f.el) return;
        var bad = !f.test(f.el.value, f.el.checked);
        show(f, bad);
        if (bad && !firstBad) firstBad = f.el;
      });
      if (firstBad) { say("Revisá los campos marcados antes de enviar.", "err"); firstBad.focus(); return; }
      /* Honeypot field: if a bot filled it in, we fake success and send nothing. */
      if (form.elements.sitio_web && form.elements.sitio_web.value) { form.reset(); say("Gracias, recibimos tu consulta.", "ok"); return; }
      /* Demo: the form is not connected to any service yet. */
      if (form.action.indexOf("TU_ID") !== -1) {
        say("Demo: el formulario valida todo, pero no envía mensajes porque no está conectado a un servicio. En una web real se conecta a Formspree o Netlify Forms.", "ok");
        return;
      }
      var btn = $("button[type=submit]", form);
      btn.disabled = true;
      say("Enviando…");
      fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
        .then(function (r) {
          if (!r.ok) throw new Error("http " + r.status);
          var nombre = form.elements.nombre.value.trim().split(" ")[0];
          form.reset();
          say("Gracias, " + nombre + ". Recibimos tu consulta y te respondemos en dos días hábiles.", "ok");
        })
        .catch(function () { say("No pudimos enviar la consulta. Probá de nuevo en unos minutos o escribinos por correo.", "err"); })
        .then(function () { btn.disabled = false; });
    });
  }
})();
