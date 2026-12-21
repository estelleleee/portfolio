// estelle lee · playful portfolio
// project panels, notes view, and the contact view.
// The face on the home page opens the about panel.

(function () {
  "use strict";

  // --------------------------------------------------------- project data

  var DATA = {
    about: {
      kicker: "about",
      title: "hi, i'm estelle.",
      tag: "",
      body:
        "<p>student at saigon south international school in ho chi minh city, with an interest in psychology and computer science.</p>" +
        "<p>in my free time, you will see me swimming, watching movies, or chatting with my friends while drinking overpriced matchas.</p>" +
        "<p>i'm extremely lucky to call three places my home: south korea, vietnam, and california.</p>",
      link: {
        href: "https://estelleleee.github.io/estellelee/",
        label: "see my other site \u2197",
        external: true
      }
    },
    projects: {
      kicker: "projects",
      title: "things i've made.",
      tag: "(pick one)",
      body:
        '<div class="work-list">' +
          '<a class="work" href="book.html"><span>no one told me</span><span class="work-kind">book</span></a>' +
          '<a class="work" href="kvcomm.html"><span>KV comM</span><span class="work-kind">website</span></a>' +
          '<a class="work" href="insta.html"><span>think with lee</span><span class="work-kind">insta</span></a>' +
          '<button class="work" type="button" data-open="data"><span>behavioral data lab</span><span class="work-kind">data</span></button>' +
        "</div>",
      link: null
    },
    data: {
      kicker: "data",
      title: "behavioral data lab",
      tag: "(python analysis)",
      body:
        "<p>python data cleaning, statistical testing, and visualization projects in psychology and cognitive science.</p>" +
        "<p>first study: self-study habits and exam scores across 2,000 students. weekly study hours had a strong positive link with scores (r = 0.502, p = 7.17e-128), and students in extracurriculars scored about the same as everyone else.</p>",
      link: {
        href: "https://github.com/estelleleee/behavioral-data-lab",
        label: "see the repo \u2197",
        external: true
      }
    }
  };

  // -------------------------------------------------------------- panels

  var panel = document.getElementById("panel");
  var panelClose = document.getElementById("panelClose");
  var panelKicker = document.getElementById("panelKicker");
  var panelTitle = document.getElementById("panelTitle");
  var panelTag = document.getElementById("panelTag");
  var panelBody = document.getElementById("panelBody");
  var panelLink = document.getElementById("panelLink");
  var stage = document.querySelector(".stage");
  var imessageTime = document.getElementById("imessageTime");
  var contactView = document.getElementById("contactView");
  var contactBacks = [].slice.call(document.querySelectorAll(".contact-back"));
  var contactChat = document.getElementById("contactChat");
  var contactList = document.getElementById("contactList");
  var navItems = [].slice.call(document.querySelectorAll(".nav [data-tab]"));
  var navThumb = document.getElementById("navThumb");
  var currentTab = "home";
  var lastTrigger = null;

  var TAB_FOR_PANEL = {
    about: "home",
    projects: "projects",
    data: "projects"
  };

  function moveThumb(tabName) {
    var el = navItems.filter(function (item) {
      return item.dataset.tab === tabName;
    })[0];
    if (!el) return;

    currentTab = tabName;
    if (navThumb) {
      navThumb.style.width = el.offsetWidth + "px";
      navThumb.style.transform = "translate(" + el.offsetLeft + "px, -50%)";
    }
    navItems.forEach(function (item) {
      var on = item === el;
      item.classList.toggle("is-active", on);
      if (on) item.setAttribute("aria-current", "page");
      else item.removeAttribute("aria-current");
    });
  }

  function openPanel(id) {
    if (id === "contact") {
      showContact();
      return;
    }
    if (id === "notes") {
      showNotes();
      return;
    }

    var d = DATA[id];
    if (!d || !panel) return;

    if (stage) stage.classList.remove("is-contact", "is-notes");

    lastTrigger = document.activeElement;
    panelKicker.textContent = d.kicker;
    panelTitle.textContent = d.title;
    panelTag.textContent = d.tag || "";
    panelTag.hidden = !d.tag;
    panelBody.innerHTML = d.body || "";

    if (d.link) {
      panelLink.hidden = false;
      panelLink.textContent = d.link.label;
      panelLink.setAttribute("href", d.link.href);
      if (d.link.external) {
        panelLink.setAttribute("target", "_blank");
        panelLink.setAttribute("rel", "noopener");
      } else {
        panelLink.removeAttribute("target");
        panelLink.removeAttribute("rel");
      }
    } else {
      panelLink.hidden = true;
      panelLink.removeAttribute("href");
    }

    panel.classList.add("is-open");
    panel.setAttribute("aria-hidden", "false");
    panel.scrollTop = 0;

    moveThumb(TAB_FOR_PANEL[id] || "home");

    if (window.history && history.replaceState) {
      history.replaceState(null, "", "#" + id);
    }

    window.setTimeout(function () {
      if (panelClose) panelClose.focus({ preventScroll: true });
    }, 30);
  }

  // The contact view has two steps: the chat message and the contact list.
  // The round back button inside each card switches between them.
  function syncContactView() {
    if (!contactView) return;
    var listOpen = contactView.classList.contains("is-list");
    if (contactChat) contactChat.hidden = listOpen;
    if (contactList) contactList.hidden = !listOpen;
    contactBacks.forEach(function (btn) {
      btn.setAttribute("aria-expanded", listOpen ? "true" : "false");
      btn.setAttribute("aria-label", listOpen ? "Back to message" : "Back to contacts");
    });
  }

  contactBacks.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (!contactView) return;
      contactView.classList.toggle("is-list");
      syncContactView();
    });
  });

  function showContact() {
    if (!stage) return;
    if (panel && panel.classList.contains("is-open")) {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
    }
    stage.classList.remove("is-notes");
    stage.classList.add("is-contact");
    if (contactView) contactView.classList.remove("is-list");
    syncContactView();
    moveThumb("contact");

    if (window.history && history.replaceState) {
      history.replaceState(null, "", "#contact");
    }
  }

  function showNotes() {
    if (!stage) return;
    if (panel && panel.classList.contains("is-open")) {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
    }
    stage.classList.remove("is-contact");
    stage.classList.add("is-notes");
    moveThumb("notes");

    if (window.history && history.replaceState) {
      history.replaceState(null, "", "#notes");
    }
  }

  function closePanel() {
    var panelOpen = panel && panel.classList.contains("is-open");
    var contactOpen = stage && stage.classList.contains("is-contact");
    var notesOpen = stage && stage.classList.contains("is-notes");
    if (!panelOpen && !contactOpen && !notesOpen) return;

    if (panelOpen) {
      panel.classList.remove("is-open");
      panel.setAttribute("aria-hidden", "true");
    }
    if (contactOpen) {
      stage.classList.remove("is-contact");
    }
    if (notesOpen) {
      stage.classList.remove("is-notes");
    }

    moveThumb("home");

    if (window.history && history.replaceState) {
      history.replaceState(null, "", location.pathname + location.search);
    }

    if (panelOpen && lastTrigger && document.contains(lastTrigger) && typeof lastTrigger.focus === "function") {
      lastTrigger.focus({ preventScroll: true });
    }
  }

  if (panelClose) {
    panelClose.addEventListener("click", function (event) {
      event.stopPropagation();
      closePanel();
    });
  }

  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-open]");
    if (opener) {
      event.preventDefault();
      openPanel(opener.dataset.open);
      return;
    }

    if (event.target.closest("[data-home]")) {
      closePanel();
      moveThumb("home");
      return;
    }

    if (!panel || !panel.classList.contains("is-open")) return;
    if (panel.contains(event.target)) return;
    closePanel();
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") closePanel();
  });

  // Open a panel directly when arriving from a project page (index.html#about).
  function openFromHash() {
    var key = location.hash.replace("#", "");
    var map = { about: "about", projects: "projects", works: "projects", notes: "notes", contact: "contact", data: "data" };
    if (map[key]) openPanel(map[key]);
    else moveThumb("home");
  }

  moveThumb("home");
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
  window.addEventListener("resize", function () {
    moveThumb(currentTab);
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      moveThumb(currentTab);
    });
  }

  // Show the current time in the iMessage-style contact card.
  function setMessageTime() {
    if (!imessageTime) return;
    var d = new Date();
    var h = d.getHours();
    var suffix = h >= 12 ? "PM" : "AM";
    h = h % 12;
    if (h === 0) h = 12;
    var m = d.getMinutes();
    imessageTime.textContent = "Today at " + h + ":" + (m < 10 ? "0" + m : m) + " " + suffix;
  }

  setMessageTime();

  // First load: the home tiles burst out from behind the face after 1 second.
  var tileLayer = document.querySelector(".tile-layer");

  if (tileLayer) {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var faceBtn = document.getElementById("avatarBtn");

    var burstTiles = function () {
      if (reduce || !faceBtn) {
        tileLayer.classList.remove("is-pre");
        return;
      }

      var face = faceBtn.getBoundingClientRect();
      var fx = face.left + face.width / 2;
      var fy = face.top + face.height / 2;

      [].forEach.call(tileLayer.querySelectorAll(".tile"), function (tile) {
        var r = tile.getBoundingClientRect();
        tile.style.setProperty("--burst-x", (fx - (r.left + r.width / 2)).toFixed(1) + "px");
        tile.style.setProperty("--burst-y", (fy - (r.top + r.height / 2)).toFixed(1) + "px");
      });

      tileLayer.classList.add("is-burst");
      tileLayer.classList.remove("is-pre");
    };

    if (reduce) {
      burstTiles();
    } else {
      window.setTimeout(burstTiles, 1000);
    }
  }

  // Keep the footer year current.
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
