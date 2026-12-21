// estelle lee · project pages
// footer year, the nav pill, and the scroll sections in the browser window.
// All sections sit on one long page. A tab click scrolls to its section,
// and the active tab + address label follow the scroll.

(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // ------------------------------------------------------- section tabs + scroll

  var tabs = [].slice.call(document.querySelectorAll(".btab"));
  var panels = [].slice.call(document.querySelectorAll(".btab-panel"));
  var pageLabel = document.getElementById("pageLabel");
  var chrome = document.querySelector(".browser-chrome");
  var tabsBar = document.querySelector(".browser-tabs");
  var activeTab = tabs[0] || null;
  var ticking = false;
  var lockUntil = 0;

  function setActive(tab) {
    activeTab = tab;

    tabs.forEach(function (t) {
      var on = t === tab;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
    });

    if (pageLabel) {
      pageLabel.textContent = tab.getAttribute("data-url") || "Project " + tab.textContent.trim();
    }

    // Keep the active tab in view when the tab strip scrolls sideways (mobile).
    if (tabsBar && tabsBar.scrollWidth > tabsBar.clientWidth + 1) {
      var barRect = tabsBar.getBoundingClientRect();
      var tabRect = tab.getBoundingClientRect();
      if (tabRect.left < barRect.left) {
        tabsBar.scrollLeft -= barRect.left - tabRect.left + 12;
      } else if (tabRect.right > barRect.right) {
        tabsBar.scrollLeft += tabRect.right - barRect.right + 12;
      }
    }
  }

  function chromeOffset() {
    return (chrome ? chrome.getBoundingClientRect().height : 0) + 22;
  }

  function scrollToPanel(tab) {
    var panel = document.getElementById("panel-" + tab.getAttribute("data-tab"));
    if (!panel) return;

    lockUntil = Date.now() + 900;
    setActive(tab);

    var top = panel.getBoundingClientRect().top + window.pageYOffset - chromeOffset();
    window.scrollTo({
      top: Math.max(0, top),
      behavior: reduce ? "auto" : "smooth"
    });
  }

  function updateOnScroll() {
    ticking = false;
    if (!tabs.length || !panels.length) return;
    if (Date.now() < lockUntil) return;

    var offset = chromeOffset();
    var doc = document.documentElement;
    var atBottom = window.innerHeight + window.pageYOffset >= doc.scrollHeight - 4;
    var current = panels[0];

    if (atBottom) {
      current = panels[panels.length - 1];
    } else {
      panels.forEach(function (p) {
        if (p.getBoundingClientRect().top - offset <= 90) current = p;
      });
    }

    var id = current.id.replace("panel-", "");
    var tab = tabs.filter(function (t) {
      return t.getAttribute("data-tab") === id;
    })[0];

    if (tab && tab !== activeTab) setActive(tab);
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      scrollToPanel(tab);
    });

    tab.addEventListener("keydown", function (event) {
      var next = index;
      if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = tabs.length - 1;
      else return;

      event.preventDefault();
      tabs[next].focus();
      scrollToPanel(tabs[next]);
    });
  });

  window.addEventListener(
    "scroll",
    function () {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  window.addEventListener("resize", function () {
    window.requestAnimationFrame(updateOnScroll);
  });

  if (activeTab) setActive(activeTab);

  // Slide the nav pill under the active tab on project pages.
  var navThumb = document.getElementById("navThumb");
  var activeNav = document.querySelector(".nav [data-tab].is-active");

  function placeThumb() {
    if (!navThumb || !activeNav) return;
    navThumb.style.width = activeNav.offsetWidth + "px";
    navThumb.style.transform = "translate(" + activeNav.offsetLeft + "px, -50%)";
  }

  placeThumb();
  window.addEventListener("resize", placeThumb);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(placeThumb);
  }

  // Keep the footer year current.
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
