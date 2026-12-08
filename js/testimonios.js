/* =========================================================================
   MILENCA NUTRICIÓN · Testimonios
   Abre el modal «Leer historia completa». El texto, el nombre y la foto
   viven en cada <article data-story> de index.html (incluido su <template>).
   Para agregar una historia, copia ese artículo; no hace falta tocar este archivo.
   ========================================================================= */
(function () {
  "use strict";

  var dialog = document.getElementById("historia");
  var closeBtn = document.getElementById("historia-cerrar");
  var titleEl = document.getElementById("historia-titulo");
  var metaEl = document.getElementById("historia-meta");
  var photoEl = document.getElementById("historia-foto");
  var textEl = document.getElementById("historia-texto");
  var bodyEl = document.getElementById("historia-cuerpo");
  if (!dialog || !closeBtn || !titleEl || !photoEl || !textEl) return;

  var lastFocus = null;
  var scrollY = 0;

  function focusable() {
    return Array.prototype.filter.call(
      dialog.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"),
      function (el) {
        if (el.disabled) return false;
        if (el.getAttribute("aria-hidden") === "true") return false;
        return el.tabIndex >= 0;
      }
    );
  }

  function lockScroll() {
    scrollY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add("story-open");
    document.body.style.position = "fixed";
    document.body.style.top = "-" + scrollY + "px";
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";
  }

  function unlockScroll() {
    document.documentElement.classList.remove("story-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollY);
  }

  function fill(article) {
    var name = article.querySelector(".who__name");
    var meta = article.querySelector(".who__meta");
    var img = article.querySelector("img");
    var tpl = article.querySelector("template");

    titleEl.textContent = name ? name.textContent.trim() : "";
    if (metaEl) metaEl.textContent = meta ? meta.textContent.trim() : "Paciente de Milenca Nutrición";

    textEl.replaceChildren();
    if (tpl && tpl.content) textEl.appendChild(tpl.content.cloneNode(true));

    if (img) {
      var srcset = img.getAttribute("srcset");
      if (srcset) photoEl.setAttribute("srcset", srcset);
      else photoEl.removeAttribute("srcset");
      photoEl.sizes = "(max-width: 560px) 76px, 96px";
      photoEl.src = img.getAttribute("src");
      photoEl.alt = img.alt || "";
      photoEl.removeAttribute("aria-hidden");
      photoEl.style.objectPosition = img.getAttribute("data-face") || "center 40%";
    }
    if (bodyEl) bodyEl.scrollTop = 0;
  }

  function openFrom(button) {
    var article = button.closest("[data-story]");
    if (!article || dialog.open) return;
    lastFocus = button;
    fill(article);
    lockScroll();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    closeBtn.focus();
  }

  function closeDialog() {
    if (dialog.open && typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
  }

  document.querySelectorAll("[data-open-story]").forEach(function (btn) {
    btn.addEventListener("click", function () { openFrom(btn); });
  });

  closeBtn.addEventListener("click", closeDialog);

  dialog.addEventListener("click", function (e) {
    if (e.target !== dialog) return;
    var rect = dialog.getBoundingClientRect();
    var inside = e.clientX >= rect.left && e.clientX <= rect.right &&
                 e.clientY >= rect.top && e.clientY <= rect.bottom;
    if (!inside) closeDialog();
  });

  dialog.addEventListener("close", function () {
    unlockScroll();
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  });

  dialog.addEventListener("keydown", function (e) {
    if (e.key !== "Tab" || !dialog.open) return;
    var items = focusable();
    if (!items.length) return;
    var first = items[0];
    var last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
})();
