// Web Server Using Docker — nav, scroll-spy, reveal, copy buttons
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Mobile navigation ---------- */

  var toggle = document.getElementById("nav-toggle");
  var menu = document.getElementById("nav-menu");

  function closeMenu() {
    if (menu) menu.classList.remove("open");
    if (toggle) toggle.setAttribute("aria-expanded", "false");
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var isOpen = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    menu.addEventListener("click", function (event) {
      if (event.target instanceof HTMLAnchorElement) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) closeMenu();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
        toggle.focus();
      }
    });
  }

  /* ---------- Sticky header shadow ---------- */

  var header = document.querySelector(".site-header");

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  }

  window.addEventListener("scroll", onScrollHeader, { passive: true });
  onScrollHeader();

  /* ---------- Active link highlighting (scroll spy) ---------- */

  var navLinks = menu ? Array.prototype.slice.call(menu.querySelectorAll(".nav-link")) : [];

  var sections = navLinks
    .map(function (link) {
      var hash = link.getAttribute("href") || "";
      return hash.charAt(0) === "#" ? document.getElementById(hash.slice(1)) : null;
    })
    .filter(Boolean);

  function updateActiveLink() {
    var scrollMid = window.scrollY + window.innerHeight * 0.35;
    var currentId = sections.length ? sections[0].id : null;

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollMid) currentId = section.id;
    });

    // Bottom of page: always highlight the last nav target
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 40) {
      currentId = sections[sections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      var isActive = (link.getAttribute("href") || "").slice(1) === currentId;
      link.classList.toggle("active", isActive);
    });
  }

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("resize", updateActiveLink);
  updateActiveLink();

  /* ---------- Scroll reveal ---------- */

  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- Copy-to-clipboard with toast ---------- */

  var toast = document.getElementById("copy-toast");
  var toastTimer = null;

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  var copyButtons = Array.prototype.slice.call(document.querySelectorAll(".copy-btn"));

  function resetButtons() {
    copyButtons.forEach(function (btn) {
      btn.classList.remove("copied");
    });
  }

  copyButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var command = btn.getAttribute("data-command") || "";
      var done = function () {
        resetButtons();
        btn.classList.add("copied");
        showToast("Command copied to clipboard");
        window.setTimeout(function () {
          btn.classList.remove("copied");
        }, 2000);
      };

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(command).then(done, function () {
          if (fallbackCopy(command)) done();
          else showToast("Copy failed — please copy manually");
        });
      } else if (fallbackCopy(command)) {
        done();
      } else {
        showToast("Copy failed — please copy manually");
      }
    });
  });
})();
