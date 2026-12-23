/* =====================================================================
   GETTING AROUND: draws section 4 of every country page.

   - Key issue (only if there is one): a yellow road sign
   - Main forms of transport: stops on a metro line. The emoji at the
     start of a line becomes the picture on its stop.
   - Taxi apps: notifications on a phone. A note that is a picture
     (images/apps/...) is the logo, and an App Store link
     (https://apps.apple.com/...) makes the logo a button.
   - Transport payment: a ticket
   A line starting with ⚠️ becomes a warning in any of the lists.
   The words come from data/<country>.js, the styling is in css/style.css.

   Every country lists transport in the same order: trains, metros,
   buses, flights, boats, taxis and tuk-tuks, scooters.
   ===================================================================== */

function drawGettingAround(d) {
  return keyIssue(d.keyIssue) +
    '<h4>Main forms of transport</h4>' + metroLine(d.transport) +
    '<h4>Taxi apps</h4>' + phone(d.taxiApps) +
    '<div class="go-ticket"><h4>Transport payment</h4>' + notesList(d.payment) + '</div>';

  function keyIssue(items) {
    if (!items || !items.length) return "";
    return '<div class="go-issue"><h4>Key issue</h4>' + groups(items).map(function (g) {
      return '<p>' + txt(g.text) + '</p>' + notesList(g.notes);
    }).join("") + '</div>';
  }

  function metroLine(items) {
    return '<ul class="go-line">' + groups(items).map(function (g) {
      if (isWarning(g.text)) return '<li class="go-alert">' + txt(g.text) + '</li>';
      var stop = splitEmoji(g.text);
      return '<li><span class="go-stop" aria-hidden="true">' + (stop.icon || "🚏") + '</span>' +
        '<div><strong>' + txt(stop.text) + '</strong>' + notesList(g.notes) + '</div></li>';
    }).join("") + '</ul>';
  }

  function phone(items) {
    var warnings = "";
    var apps = groups(items).map(function (g) {
      if (isWarning(g.text)) { warnings += '<p class="go-alert">' + txt(g.text) + '</p>'; return ""; }
      var link = g.notes.filter(isAppLink)[0];
      var logo = g.notes.filter(isPicture)[0];
      var words = g.notes.filter(function (n) { return !isAppLink(n) && !isPicture(n); });

      // The logo (or the app's first letter, if there's no logo)
      var icon = logo ? '<img src="' + txt(logo) + '" alt="">' : txt(g.text.charAt(0));
      icon = link
        ? '<a class="go-app" href="' + txt(link) + '" target="_blank" rel="noopener" aria-label="Get ' + txt(g.text) + ' in the App Store">' + icon + '</a>'
        : '<span class="go-app" aria-hidden="true">' + icon + '</span>';

      return '<li>' + icon + '<div><strong>' + txt(g.text) + '</strong>' + words.map(function (n) {
        return '<span>' + txt(n) + '</span>';
      }).join("") + '</div></li>';
    }).join("");
    return '<div class="go-phone"><ul>' + apps + '</ul></div>' + warnings;
  }

  function isAppLink(note) { return String(note).indexOf("https://apps.apple.com/") === 0; }
  function isPicture(note) { return String(note).indexOf("images/") === 0; }
  function isWarning(text) { return text.indexOf("⚠️") === 0; }
}
