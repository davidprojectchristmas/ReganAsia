/* =====================================================================
   HOME PAGE: fills in the words and builds one button per country.
   (You shouldn't need to edit this file; the words live in data/.)
   ===================================================================== */

(function () {
  var g = REGAN_DATA.general || {};

  document.getElementById("kicker").innerHTML = txt(g.kicker);
  document.getElementById("title").innerHTML = txt(g.title);
  document.getElementById("subtitle").innerHTML = txt(g.subtitle);
  document.getElementById("note").innerHTML = txt(g.note);
  document.getElementById("sign-off").innerHTML = txt(g.signOff);
  fillFooter();

  // One button per country, in travel order
  var html = COUNTRIES.map(function (c, i) {
    return (
      '<li>' +
        '<a class="stop theme-' + c.id + '" href="country.html?c=' + c.id + '">' +
          '<span class="stop-num">' + (i + 1) + '</span>' +
          '<span class="stop-body">' +
            '<span class="stop-name">' + txt(c.name) + '</span>' +
            '<span class="stop-local" lang="' + c.lang + '">' + txt(c.localName) + '</span>' +
            '<span class="stop-tag">' + txt(c.tagline) + '</span>' +
            '<span class="stop-arrow" aria-hidden="true">→</span>' +
          '</span>' +
        '</a>' +
      '</li>'
    );
  }).join("");
  document.getElementById("route").innerHTML = html;

  // Show which version of the guide is saved on the phone (handy for checking updates)
  if (window.caches) {
    caches.keys().then(function (keys) {
      var v = keys.filter(function (k) { return k.indexOf("regan-asia") === 0; }).pop();
      if (v) document.getElementById("version").textContent = "Saved for offline · " + v;
    });
  }
})();
