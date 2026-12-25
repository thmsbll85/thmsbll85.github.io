/* THOMAS E. BELL — vanilla JS. Hash routing, snippet, Under Construction pages. */
(function () {
  "use strict";
  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* Bottom-bar streaming / social links */
  var linksHTML = (window.SOCIAL_LINKS || []).map(function (l) {
    var ext = l.href && l.href !== "#" ? ' target="_blank" rel="noopener"' : "";
    return '<a href="' + esc(l.href || "#") + '"' + ext + ">" + esc(l.label) + "</a>";
  }).join('<span class="bottom-sep" aria-hidden="true">\u00B7</span>');
  el("bottom-links").innerHTML = linksHTML;
  el("bottom-links-sub").innerHTML = linksHTML;

  /* Snippet player */
  var audio = el("preview-audio");
  var btn = el("hero-snippet");
  var status = el("hero-snippet-status");
  var src = window.PREVIEW_AUDIO || "";
  if (src) audio.src = src;
  function syncUI() {
    var playing = !audio.paused && !audio.ended;
    btn.innerHTML = playing ? "\u275A\u275A&nbsp; PAUSE SNIPPET" : "\u25B6&nbsp; PLAY SNIPPET";
  }
  btn.addEventListener("click", function () {
    if (!src) { status.textContent = "SNIPPET DROPPING SOON"; return; }
    status.textContent = "";
    if (audio.paused) { audio.play(); } else { audio.pause(); }
  });
  audio.addEventListener("play", syncUI);
  audio.addEventListener("pause", syncUI);
  audio.addEventListener("ended", syncUI);

  /* Routing: home hero + Under Construction subpages */
  var pages = window.CONSTRUCTION_PAGES || {};
  function route() {
    var parts = window.location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
    var name = parts[0] || "home";
    if (name === "music" && parts[1] === "standing") name = "standing";
    if (name === "contact") name = "partnerships";
    var isHome = name === "home" || !pages[name];
    el("page-home").hidden = !isHome;
    el("page-construction").hidden = isHome;
    if (!isHome) {
      el("construction-label").textContent = pages[name].label;
      el("construction-note").textContent = pages[name].note;
      document.title = "THOMAS E. BELL \u2014 " + pages[name].label.split(" \u2014 ")[0];
    } else {
      document.title = "THOMAS E. BELL";
    }
    var active = name === "standing" ? "music" : name;
    Array.prototype.forEach.call(document.querySelectorAll(".top-links a"), function (a) {
      a.classList.toggle("is-active", !isHome && a.getAttribute("data-route") === active);
    });
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
