(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---------------------------------------------------------
     Mobile navigation toggle
     --------------------------------------------------------- */
  var navToggle = document.getElementById("navToggle");
  var navMenu = document.getElementById("navMenu");

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------------------------------------------------------
     Footer year
     --------------------------------------------------------- */
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ---------------------------------------------------------
     Hero: type the boot command, then reveal the ASCII banner
     --------------------------------------------------------- */
  var typedCommand = document.getElementById("typedCommand");
  var typingCursor = document.getElementById("typingCursor");
  var asciiBanner = document.getElementById("asciiBanner");

  function revealBanner() {
    if (typingCursor) {
      typingCursor.remove();
    }
    if (asciiBanner) {
      asciiBanner.classList.add("is-visible");
    }
  }

  function typeCommand(text, target, onDone) {
    var index = 0;

    function typeNext() {
      if (index <= text.length) {
        target.textContent = text.slice(0, index);
        index += 1;
        setTimeout(typeNext, 65);
      } else if (typeof onDone === "function") {
        setTimeout(onDone, 350);
      }
    }

    typeNext();
  }

  if (typedCommand) {
    if (prefersReducedMotion) {
      typedCommand.textContent = "./portfolio";
      revealBanner();
    } else {
      typeCommand("./portfolio", typedCommand, revealBanner);
    }
  } else {
    revealBanner();
  }

  /* ---------------------------------------------------------
     ASCII banner: scale to fit its container so it never
     breaks the layout on narrow viewports.
     --------------------------------------------------------- */
  function fitAsciiBanner() {
    if (!asciiBanner) return;

    var container = asciiBanner.parentElement;
    var lines = asciiBanner.textContent.split("\n");
    var longestLine = lines.reduce(function (a, b) {
      return b.length > a.length ? b : a;
    }, "");
    if (!longestLine) return;

    var probe = document.createElement("span");
    probe.style.position = "absolute";
    probe.style.visibility = "hidden";
    probe.style.whiteSpace = "pre";
    probe.style.fontFamily = getComputedStyle(asciiBanner).fontFamily;
    probe.style.fontSize = "100px";
    probe.textContent = longestLine;
    document.body.appendChild(probe);
    var widthAt100 = probe.getBoundingClientRect().width;
    probe.remove();

    if (!widthAt100) return;

    var availableWidth = container.clientWidth - 8;
    var fittedSize = Math.floor((availableWidth / widthAt100) * 100);
    var clamped = Math.max(4, Math.min(fittedSize, 15));
    asciiBanner.style.fontSize = clamped + "px";
  }

  fitAsciiBanner();
  window.addEventListener("resize", fitAsciiBanner);
})();
