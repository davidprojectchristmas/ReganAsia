/* =====================================================================
   TRAVEL ANIMATION: the panel with the little plane that sweeps across
   when moving between pages.

   How it works, in two halves:
     1. LEAVING:  you tap a link, a panel in the next country's colours
                  slides over the screen, then the next page opens.
     2. ARRIVING: the next page starts hidden behind the same panel,
                  which then slides away.

   Next country slides left, previous country slides right, opening a
   country or the request form slides up, and going back home slides down.

   To change the speed, edit the three times below (1000 = one second).
   If "Reduce Motion" is turned on in the phone's settings, it is skipped.
   ===================================================================== */

(function () {
  var SLIDE_IN = 340;    // panel covering the old page
  var PAUSE = 160;       // short moment to read the country's name
  var SLIDE_OUT = 400;   // panel uncovering the new page

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;
  var panel = null;

  /* ---------- Building the panel ------------------------------------- */
  // trip = { way: "next" / "prev" / "up" / "down", id: country id, name: words to show }
  function addPanel(trip, step) {
    removePanel();
    panel = document.createElement("div");
    panel.className = "travel travel-" + trip.way + " " + step + (trip.id ? " theme-" + trip.id : "");
    panel.setAttribute("aria-hidden", "true");
    panel.style.setProperty("--slide-in", SLIDE_IN + "ms");
    panel.style.setProperty("--slide-out", SLIDE_OUT + "ms");
    panel.innerHTML =
      '<div class="travel-sky"><div class="travel-plane"><svg viewBox="0 0 24 24">' +
        '<path d="M22 12c0-.9-.9-1.6-2-1.6h-5L9.6 2H7.4l2.7 8.4H5.2L3.4 8H1.8l1.1 4-1.1 4h1.6l1.8-2.4h4.9L7.4 22h2.2l5.4-8.4h5c1.1 0 2-.7 2-1.6z"/>' +
      '</svg></div></div>' +
      '<div class="travel-name"></div>';
    panel.querySelector(".travel-name").textContent = trip.name;
    root.appendChild(panel);
  }

  function removePanel() {
    if (panel) panel.remove();
    panel = null;
  }

  /* ---------- 1. Leaving --------------------------------------------- */
  // Works out where a link goes. Gives back nothing for any other link.
  function tripFor(href) {
    if (href === "index.html") return { way: "down", id: "", name: "Home" };
    if (/^request\.html/.test(href || "")) return { way: "up", id: "", name: (REGAN_DATA.general || {}).requestTitle || "Request form" };
    var match = /^country\.html\?c=(.+)$/.exec(href || "");
    if (!match) return null;
    var place = function (id) { return COUNTRIES.findIndex(function (c) { return c.id === id; }); };
    var to = place(match[1]);
    if (to < 0) return null;
    if (/request\.html$/.test(location.pathname)) return { way: "down", id: match[1], name: COUNTRIES[to].name };
    var from = place(new URLSearchParams(location.search).get("c"));
    return {
      way: from < 0 ? "up" : (to > from ? "next" : "prev"),
      id: match[1],
      name: COUNTRIES[to].name
    };
  }

  document.addEventListener("click", function (e) {
    if (calm || e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var link = e.target.closest("a");
    var href = link && link.getAttribute("href");
    var trip = tripFor(href);
    if (!trip) return;

    // Leave a note for the next page, so it knows to start behind the panel
    try {
      trip.time = Date.now();
      sessionStorage.setItem("travel", JSON.stringify(trip));
    } catch (err) { return; }     // can't leave a note: just open the page normally

    e.preventDefault();
    addPanel(trip, "travel-in");
    setTimeout(function () { location.href = href; }, SLIDE_IN);
  });

  /* ---------- 2. Arriving -------------------------------------------- */
  (function () {
    var trip = null;
    try {
      trip = JSON.parse(sessionStorage.getItem("travel"));
      sessionStorage.removeItem("travel");
    } catch (err) { /* no note, no animation */ }
    if (calm || !trip || Date.now() - trip.time > 8000) return;

    addPanel(trip, "travel-cover");
    var gone = false;
    function uncover() {
      if (gone || !panel) return;
      gone = true;
      setTimeout(function () {
        if (!panel) return;
        panel.classList.replace("travel-cover", "travel-out");
        setTimeout(removePanel, SLIDE_OUT);
      }, PAUSE);
    }
    window.addEventListener("load", uncover);   // the page is ready
    setTimeout(uncover, 1200);                  // never keep her waiting longer than this
  })();

  // Swiping back can bring an old page back exactly as it was left, which
  // is behind the panel. This clears it away.
  window.addEventListener("pageshow", function (e) { if (e.persisted) removePanel(); });
})();
