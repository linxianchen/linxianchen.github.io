(function () {
  var data = window.SITE_DATA;
  if (!data) return;

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  // Hero & Profile
  document.title = data.profile.name;
  document.getElementById("brand-name").textContent = data.profile.name;
  document.getElementById("hero-eyebrow").textContent = data.profile.eyebrow;
  document.getElementById("hero-name").textContent = data.profile.name;
  document.getElementById("hero-handle").textContent = data.profile.handle;
  document.getElementById("hero-tagline").textContent = data.profile.tagline;
  document.getElementById("hero-status").textContent = data.profile.statusNote;

  var actionsEl = document.getElementById("hero-actions");
  data.profile.links.forEach(function (link) {
    var a = el("a", link.primary ? "btn btn-primary" : "btn", link.label);
    a.href = link.href;
    if (link.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    actionsEl.appendChild(a);
  });

  // Focus Areas
  var focusGrid = document.getElementById("focus-grid");
  data.focusAreas.forEach(function (item) {
    var card = el("article", "card");
    card.appendChild(el("span", "card-index", item.index));
    card.appendChild(el("h3", "", item.title));
    card.appendChild(el("p", "", item.summary));
    var tags = el("div", "tag-row");
    item.tags.forEach(function (t) {
      tags.appendChild(el("span", "tag", t));
    });
    card.appendChild(tags);
    focusGrid.appendChild(card);
  });

  // Open Source PRs (automatically hidden when empty)
  var prSection = document.getElementById("open-source");
  var navPrLink = document.getElementById("nav-open-source");
  var prList = document.getElementById("pr-list");
  if (!data.openSource || data.openSource.length === 0) {
    if (prSection) prSection.style.display = "none";
    if (navPrLink) navPrLink.style.display = "none";
  } else {
    data.openSource.forEach(function (item) {
      var a = el("a", "pr-card");
      a.href = item.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";

      var left = el("div", "");
      var meta = el("div", "pr-meta");
      meta.appendChild(el("span", "pr-repo", item.repo));
      meta.appendChild(el("span", "pr-num", item.pr));
      meta.appendChild(el("span", "pr-area", "· " + item.area));
      left.appendChild(meta);
      left.appendChild(el("h3", "pr-title", item.title));
      left.appendChild(el("p", "pr-summary", item.summary));

      a.appendChild(left);
      a.appendChild(el("span", "status-pill", item.status));
      prList.appendChild(a);
    });
  }

  // Selected Work
  var workGrid = document.getElementById("work-grid");
  data.projects.forEach(function (proj) {
    var card = el("a", "card");
    card.href = proj.href;
    card.target = "_blank";
    card.rel = "noopener noreferrer";

    card.appendChild(el("span", "card-index", proj.category));
    card.appendChild(el("h3", "", proj.title));
    card.appendChild(el("p", "", proj.summary));

    var tags = el("div", "tag-row");
    proj.meta.forEach(function (m) {
      tags.appendChild(el("span", "tag", m));
    });
    card.appendChild(tags);

    var foot = el("div", "card-footer");
    foot.appendChild(el("span", "", proj.cta));
    foot.appendChild(el("span", "", "->"));
    card.appendChild(foot);

    workGrid.appendChild(card);
  });

  // Publications & Notes
  var pubContainer = document.getElementById("publications-container");
  if (!data.publications || data.publications.length === 0) {
    var box = el("div", "archive-placeholder");
    box.appendChild(
      el(
        "p",
        "",
        "No formal publications listed yet. Technical write-ups, benchmarks, and research papers will appear here as ongoing work matures."
      )
    );
    box.appendChild(el("span", "archive-badge", "site-data.js · ready"));
    pubContainer.appendChild(box);
  } else {
    var list = el("div", "pub-list");
    data.publications.forEach(function (pub) {
      var item = el("article", "pub-item");
      item.appendChild(el("span", "pub-year", pub.year));
      item.appendChild(el("h3", "pub-title", pub.title));
      item.appendChild(el("p", "pub-authors", pub.authors));
      item.appendChild(el("p", "pub-venue", pub.venue));
      list.appendChild(item);
    });
    pubContainer.appendChild(list);
  }

  // Footer
  document.getElementById("footer-note").textContent = data.footer.note;
  var footerLinks = document.getElementById("footer-links");
  data.footer.links.forEach(function (link) {
    var a = el("a", "", link.label);
    a.href = link.href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    footerLinks.appendChild(a);
  });

  // Theme Toggle
  var toggleBtn = document.getElementById("theme-toggle");
  var iconEl = document.getElementById("theme-icon");
  var labelEl = document.getElementById("theme-label");

  var SUN_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
  var MOON_SVG =
    '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';

  function syncThemeUI() {
    var current = document.documentElement.getAttribute("data-theme") || "light";
    var nextIsLight = current === "dark";
    iconEl.innerHTML = nextIsLight ? SUN_SVG : MOON_SVG;
    labelEl.textContent = nextIsLight ? "Light" : "Dark";
  }

  toggleBtn.addEventListener("click", function () {
    var current = document.documentElement.getAttribute("data-theme") || "light";
    var next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    syncThemeUI();
  });

  syncThemeUI();
})();
