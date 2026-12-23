/* ==========================================================================
   LabCycle — small, dependency-free interactions
   1. Mobile navigation toggle
   2. Active-section highlight in the primary navigation
   3. Footer copyright year
   Everything degrades gracefully: the page remains readable without JS.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var header = doc.querySelector(".site-header");
  var nav = doc.getElementById("primary-nav");
  var toggle = doc.querySelector(".nav-toggle");
  var raf = window.requestAnimationFrame || function (callback) {
    return window.setTimeout(callback, 16);
  };

  /* 1. Mobile navigation ------------------------------------------------ */
  function setMenu(open) {
    if (!nav || !toggle) {
      return;
    }
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    var label = toggle.querySelector(".sr-only");
    if (label) {
      label.textContent = open ? "Close navigation" : "Open navigation";
    }
  }

  function closeMenu() {
    if (nav && nav.classList.contains("is-open")) {
      setMenu(false);
    }
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      setMenu(!nav.classList.contains("is-open"));
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest("a")) {
        closeMenu();
      }
    });

    doc.addEventListener("click", function (event) {
      if (!nav.classList.contains("is-open")) {
        return;
      }
      if (nav.contains(event.target) || toggle.contains(event.target)) {
        return;
      }
      closeMenu();
    });

    doc.addEventListener("keydown", function (event) {
      if ((event.key === "Escape" || event.key === "Esc") && nav.classList.contains("is-open")) {
        closeMenu();
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }

  /* 2. Active-section highlight ----------------------------------------- */
  var navLinks = Array.prototype.slice.call(
    doc.querySelectorAll('.primary-nav a[href^="#"]')
  );
  var tracked = [];

  navLinks.forEach(function (link) {
    var id = link.getAttribute("href").slice(1);
    var section = doc.getElementById(id);
    if (section) {
      tracked.push({ id: id, section: section, link: link });
    }
  });

  function setActive(id) {
    tracked.forEach(function (item) {
      var isActive = item.id === id;
      item.link.classList.toggle("is-active", isActive);
      if (isActive) {
        item.link.setAttribute("aria-current", "location");
      } else {
        item.link.removeAttribute("aria-current");
      }
    });
  }

  var activeId = "";
  var ticking = false;

  function updateActive() {
    ticking = false;

    if (!tracked.length) {
      return;
    }

    var scrollTop = window.pageYOffset || root.scrollTop || 0;
    var headerHeight = header ? header.getBoundingClientRect().height : 0;
    var marker = scrollTop + headerHeight + 96;
    var current = "";

    for (var i = 0; i < tracked.length; i += 1) {
      var top = tracked[i].section.getBoundingClientRect().top + scrollTop;
      if (top <= marker) {
        current = tracked[i].id;
      } else {
        break;
      }
    }

    // When the page is scrolled to the very bottom, keep the last section active.
    if (window.innerHeight + scrollTop >= root.scrollHeight - 2) {
      current = tracked[tracked.length - 1].id;
    }

    if (current !== activeId) {
      activeId = current;
      setActive(current);
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      raf(updateActive);
    }
  }

  if (tracked.length) {
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    window.addEventListener("hashchange", requestUpdate);
    window.addEventListener("load", requestUpdate);
    // Set the correct highlight when the page opens with a #hash.
    requestUpdate();
  }

  /* 3. Footer year ------------------------------------------------------ */
  var year = doc.getElementById("year");
  if (year) {
    year.textContent = String(new Date().getFullYear());
  }
})();
