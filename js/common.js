/* =====================================================================
   Small helpers shared by every page.
   ===================================================================== */

// Makes text safe to put on the page (so a "<" in your text can't break it),
// and gives anything starting with "TODO" a dashed outline.
function txt(value) {
  if (value === undefined || value === null) value = "TODO";
  var s = String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/\n/g, "<br>");          // "\n" inside your text starts a new line
  if (/^\s*TODO/.test(s)) return '<span class="todo">' + s + "</span>";
  return s;
}

// Shows either a single sentence or a bullet list, depending on what is
// in the data file ("text" or [ "a", "list" ]).
function textOrList(value) {
  if (Array.isArray(value)) {
    return "<ul>" + value.map(function (item) { return "<li>" + txt(item) + "</li>"; }).join("") + "</ul>";
  }
  return "<p>" + txt(value) + "</p>";
}

// Fills in the footer, using the general words file.
function fillFooter() {
  var el = document.getElementById("footer-text");
  if (el && REGAN_DATA.general) el.innerHTML = txt(REGAN_DATA.general.footer);
}

/* ---------- Offline support ------------------------------------------
   Registers the service worker (sw.js), which saves every file on the
   phone so the app works with no internet. When you publish a new version,
   a little message appears offering to load it. */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function (err) {
      console.log("Offline mode could not start:", err);
    });
  });

  var hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", function () {
    // The very first install isn't an "update", so only show it after that.
    if (!hadController) { hadController = true; return; }
    if (document.querySelector(".update-toast")) return;
    var toast = document.createElement("button");
    toast.className = "update-toast";
    toast.textContent = "✨ New things were added to your guide. Tap to refresh.";
    toast.onclick = function () { location.reload(); };
    document.body.appendChild(toast);
  });
}
