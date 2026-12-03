(function () {
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  var sections = Array.prototype.slice.call(document.querySelectorAll("main > section[id]"));
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
  var isEnglish = document.documentElement.lang === "en";
  var menuLabel = isEnglish ? "Menu" : "Menú";
  var closeLabel = isEnglish ? "Close" : "Cerrar";
  var writeLabel = isEnglish ? "Write to me " : "Escríbeme ";

  function setMenu(open) {
    header.setAttribute("data-menu", open ? "open" : "closed");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? closeLabel : menuLabel;
  }

  function syncHeaderOffset() {
    document.documentElement.style.setProperty("--header-offset", (header.offsetHeight + 8) + "px");
  }

  function focusHeading(section) {
    var headingId = section.getAttribute("aria-labelledby");
    var heading = headingId && document.getElementById(headingId);

    if (!heading) {
      return;
    }

    heading.setAttribute("tabindex", "-1");
    heading.focus({ preventScroll: true });
  }

  syncHeaderOffset();

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);

    if (open) {
      var firstLink = nav.querySelector("a");
      if (firstLink) {
        firstLink.focus({ preventScroll: true });
      }
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    var target = event.target.nodeType === 1 ? event.target : event.target.parentElement;
    var link = target && target.closest("a[href^='#']");

    if (toggle.getAttribute("aria-expanded") === "true" && target && !header.contains(target)) {
      setMenu(false);
    }

    if (!link || link.getAttribute("href") === "#") {
      return;
    }

    var id = link.getAttribute("href").slice(1);
    var section = document.getElementById(id);

    if (id === "contenido") {
      section = document.getElementById("inicio");
    }

    if (!section || !section.classList.contains("node")) {
      return;
    }

    if (header.contains(link)) {
      setMenu(false);
    }

    window.setTimeout(function () {
      focusHeading(section);
    }, 0);
  });

  header.addEventListener("focusout", function (event) {
    if (toggle.getAttribute("aria-expanded") !== "true") {
      return;
    }

    if (!event.relatedTarget || !header.contains(event.relatedTarget)) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", function () {
    syncHeaderOffset();

    if (window.innerWidth >= 768) {
      setMenu(false);
    }
  });

  function setCurrent(id) {
    navLinks.forEach(function (link) {
      if (link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateCurrent() {
    var line = header.getBoundingClientRect().bottom + (window.innerHeight * 0.2);
    var current = sections[0];

    sections.forEach(function (section) {
      if (section.getBoundingClientRect().top <= line) {
        current = section;
      }
    });

    if (current) {
      setCurrent(current.id);
    }
  }

  var ticking = false;

  window.addEventListener("scroll", function () {
    if (ticking) {
      return;
    }

    ticking = true;
    requestAnimationFrame(function () {
      updateCurrent();
      ticking = false;
    });
  }, { passive: true });

  updateCurrent();
  window.addEventListener("hashchange", updateCurrent);
  window.addEventListener("load", function () {
    syncHeaderOffset();
    updateCurrent();
  });

  var motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  var nodes = Array.prototype.slice.call(document.querySelectorAll("main > .node"));
  var hero = document.getElementById("inicio");

  function drawNode(node) {
    node.classList.add("is-drawn");
  }

  if (motionQuery.matches) {
    nodes.forEach(drawNode);
  } else if ("IntersectionObserver" in window) {
    var flowObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          drawNode(entry.target);
          flowObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -15% 0px", threshold: 0 });

    nodes.forEach(function (node) {
      if (node !== hero) {
        flowObserver.observe(node);
      }
    });

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        if (hero) {
          drawNode(hero);
        }
      });
    });
  } else {
    nodes.forEach(drawNode);
  }

  var contactAction = document.getElementById("contacto-accion");

  if (contactAction) {
    var address = ["garcia", "brisa2007"].join("") + String.fromCharCode(64) + ["gmail", "com"].join(".");
    var mailLink = document.createElement("a");
    var arrow = document.createElement("span");

    mailLink.className = "button";
    mailLink.href = "mailto:" + address;
    mailLink.appendChild(document.createTextNode(writeLabel));
    arrow.className = "button-arrow";
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    mailLink.appendChild(arrow);
    contactAction.textContent = "";
    contactAction.appendChild(mailLink);
  }
})();
