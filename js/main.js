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

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  window.addEventListener("resize", function () {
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
