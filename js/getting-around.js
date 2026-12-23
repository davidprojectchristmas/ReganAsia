/* =====================================================================
   GETTING AROUND: draws section 4 of every country page.

   - Key issue (only if there is one): a yellow road sign
   - Main forms of transport: stops on a metro line. The emoji at the
     start of a line becomes the picture on its stop.
   - Taxi apps: notifications on a phone. A note that is an App Store link
     (https://apps.apple.com/...) makes the whole notification a button.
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
      var card = '<span class="go-app" aria-hidden="true">' + txt(g.text.charAt(0)) + '</span>' +
        '<div><strong>' + txt(g.text) + '</strong>' + g.notes.filter(function (n) { return !isAppLink(n); }).map(function (n) {
          return '<span>' + txt(n) + '</span>';
        }).join("") + (link ? '<span class="go-get">Open in App Store</span>' : "") + '</div>';
      return '<li>' + (link
        ? '<a class="go-card" href="' + txt(link) + '" target="_blank" rel="noopener">' + card + '</a>'
        : '<div class="go-card">' + card + '</div>') + '</li>';
    }).join("");
    return '<div class="go-phone"><ul>' + apps + '</ul></div>' + warnings;
  }

  function isAppLink(note) { return String(note).indexOf("https://apps.apple.com/") === 0; }
  function isWarning(text) { return text.indexOf("⚠️") === 0; }
}
