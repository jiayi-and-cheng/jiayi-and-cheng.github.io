/* Jiayi & Cheng — small enhancements shared by every page. */
(function () {
  "use strict";

  /* Header: transparent at the top of the page; tucks away while scrolling
     down and comes back (with a rose background) when scrolling up. */
  var header = document.querySelector(".site-header");
  if (header) {
    var lastY = window.scrollY;
    var onScroll = function () {
      var y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 10);
      if (y > lastY && y > header.offsetHeight) {
        header.classList.add("is-hidden");
      } else if (y < lastY) {
        header.classList.remove("is-hidden");
      }
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    header.addEventListener("focusin", function () { header.classList.remove("is-hidden"); });
    onScroll();
  }

  /* Mobile menu */
  var toggle = document.querySelector(".menu-toggle");
  var menu = document.getElementById("mobile-menu");
  if (toggle && menu) {
    var closeBtn = menu.querySelector(".menu-close");
    var openMenu = function () {
      menu.hidden = false;
      document.documentElement.classList.add("menu-open");
      toggle.setAttribute("aria-expanded", "true");
      closeBtn.focus();
    };
    var closeMenu = function (returnFocus) {
      if (menu.hidden) return;
      menu.hidden = true;
      document.documentElement.classList.remove("menu-open");
      toggle.setAttribute("aria-expanded", "false");
      if (returnFocus) toggle.focus();
    };
    toggle.addEventListener("click", openMenu);
    closeBtn.addEventListener("click", function () { closeMenu(true); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeMenu(true);
    });
    var desktop = window.matchMedia("(min-width: 768px)");
    var onChange = function (e) { if (e.matches) closeMenu(false); };
    if (desktop.addEventListener) desktop.addEventListener("change", onChange);
    else if (desktop.addListener) desktop.addListener(onChange);
  }

  /* Gallery lightbox. Without JavaScript (or <dialog> support) the links
     simply open the full-size image. */
  var links = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  if (links.length && typeof HTMLDialogElement === "function") {
    var dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.setAttribute("aria-label", "Image viewer");
    dialog.innerHTML =
      '<button class="lightbox-close" type="button" aria-label="Close">&times;</button>' +
      '<img alt="">' +
      '<button class="lightbox-prev" type="button" aria-label="Previous image">&#8249;</button>' +
      '<button class="lightbox-next" type="button" aria-label="Next image">&#8250;</button>';
    document.body.appendChild(dialog);
    var big = dialog.querySelector("img");
    var current = 0;
    var show = function (i) {
      current = (i + links.length) % links.length;
      var thumb = links[current].querySelector("img");
      big.src = links[current].getAttribute("href");
      big.alt = thumb ? thumb.alt : "";
    };
    links.forEach(function (link, i) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        show(i);
        dialog.showModal();
      });
    });
    dialog.querySelector(".lightbox-prev").addEventListener("click", function () { show(current - 1); });
    dialog.querySelector(".lightbox-next").addEventListener("click", function () { show(current + 1); });
    dialog.querySelector(".lightbox-close").addEventListener("click", function () { dialog.close(); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(current - 1);
      if (e.key === "ArrowRight") show(current + 1);
    });
  }
})();
