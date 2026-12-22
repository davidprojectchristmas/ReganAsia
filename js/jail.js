/* =====================================================================
   STAY OUT OF JAIL: draws section 2 of every country page.

   Banned items become "no entry" style signs, the Do Not list goes
   behind bars, and the Do list is a checklist. The words come from
   data/<country>.js, and the styling is in css/style.css.
   ===================================================================== */

function drawJail(d) {

  return '<h4>Common banned items</h4>' + signs(d.bannedItems) +
    '<div class="cell"><h4>Do not</h4>' + list(d.doNot) + '</div>' +
    '<div class="checklist"><h4>Do</h4>' + list(d.pleaseDo) + '</div>';

  function signs(items) {
    return '<ul class="signs">' + groups(items).map(function (g) {
      return '<li><span class="sign-face" aria-hidden="true">' + picture(g.text) + '</span>' +
        '<span class="sign-name">' + txt(g.text) + '</span>' + notes(g) + '</li>';
    }).join("") + '</ul>';
  }

  function list(items) {
    return '<ul class="rules">' + groups(items).map(function (g) {
      var text = txt(g.text).replace(/(\w)\/(\w)/g, "$1/<wbr>$2");   // long words may break after a "/"
      return '<li><div>' + text + notes(g) + '</div></li>';
    }).join("") + '</ul>';
  }

  // The indented lines under a rule
  function notes(g) {
    return g.notes.map(function (n) { return '<span class="rule-note">' + txt(n) + '</span>'; }).join("");
  }

  // Picks a picture for the sign from the words. Anything it doesn't know gets a box.
  function picture(name) {
    var pictures = [
      [/vape/i, "💨"], [/narcotic|drug/i, "💉"], [/leaflet|pamphlet/i, "📜"], [/emblem|flag/i, "🚩"],
      [/cold medicine/i, "🤧"], [/painkiller|medicine|codeine/i, "💊"], [/map|book/i, "🗺️"],
      [/seed/i, "🌱"], [/kni(fe|ves)/i, '<span class="flip">🔪</span>']
    ];
    var match = pictures.find(function (p) { return p[0].test(name); });
    return match ? match[1] : "📦";
  }
}
