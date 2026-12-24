/* =====================================================================
   STAY OUT OF JAIL: draws section 2 of every country page.

   Banned items become "no entry" style signs, the Do Not list goes
   behind bars, and the Do list is a checklist. Underneath is the entry
   document (visa rules for an Irish passport). The words come from
   data/<country>.js, and the styling is in css/style.css.
   ===================================================================== */

function drawJail(d, country) {

  return '<h4>Common banned items</h4>' + signs(d.bannedItems) +
    '<div class="cell"><h4>Do not</h4>' + list(d.doNot) + '</div>' +
    '<div class="checklist"><h4>Do</h4>' + list(d.pleaseDo) + '</div>' +
    (d.entry ? entryDocument(d.entry) : "");

  // Made to look like an official form, with a rubber stamp
  function entryDocument(e) {
    var needed = !/^no\b/i.test(e.stamp);          // red stamp if a visa is needed, green if not
    var name = country.name;
    var code = ("P<IRLREGAN<<" + name.toUpperCase().replace(/[^A-Z]/g, "<") + "<".repeat(40)).slice(0, 40);
    return '<div class="entry-doc">' +
      '<div class="entry-head"><h4>Entry requirements</h4><p>' + txt(name) + '</p></div>' +
      '<p class="entry-stamp' + (needed ? ' needed' : '') + '">' + txt(e.stamp) + '</p>' +
      '<dl>' +
        row("Passport", "Irish. " + e.passport) +
        row("Stay", e.stay) +
        row("Cost", e.cost) +
        '<div class="entry-todo"><dt>What to do</dt><dd>' + groups(e.toDo).map(function (g) {
          return '<p>' + txt(g.text) + notes(g) + '</p>';
        }).join("") + '</dd></div>' +
      '</dl>' +
      '<p class="entry-checked">Checked ' + txt(e.checked) + '. Check again before you leave just in case they update anything.</p>' +
      '<p class="entry-code" aria-hidden="true">' + txt(code) + '</p>' +
    '</div>';
  }

  function row(label, value) {
    return '<div><dt>' + label + '</dt><dd>' + txt(value) + '</dd></div>';
  }

  function signs(items) {
    return '<ul class="signs">' + groups(items).map(function (g) {
      var huge = g.text.indexOf("!!!") === 0;       // "!!!" at the start = a giant sign with hazard tape
      var name = huge ? g.text.slice(3).trim() : g.text;
      return '<li' + (huge ? ' class="huge"' : '') + '><span class="sign-face" aria-hidden="true">' + picture(name) + '</span>' +
        '<span class="sign-name">' + txt(name) + '</span>' + notes(g) + '</li>';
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
