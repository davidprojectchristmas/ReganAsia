/* =====================================================================
   WOW.: draws section 3 of every country page (culture and etiquette).

   The words are one list in data/<country>.js, drawn in the same order:
   - A line with indented notes under it becomes a rule with notes.
   - Lines without notes become dark green tiles.
   - An emoji at the start of a line becomes its picture.
   - Some lines get special treatment because of how they start:
       "Temple etiquette" or "In Angkor Wat"  -> a temple
       "Monks"                                -> a monk
       "Dining"                               -> a laid table
       "Keep calm - ..."                      -> a poster
   Every country keeps shared topics in the same order: clothes, greetings,
   giving and receiving, shoes, elders, dining, temples, monks, heads and
   feet, that country's own rules, unlucky four, bins, keep calm.
   The styling is in css/style.css.
   ===================================================================== */

function drawWow(list, country) {
  var html = "";
  var tiles = [];

  groups(list).forEach(function (g) {
    // Split "🦶 Don't point..." into the emoji and the words
    var match = g.text.match(/^([^\p{L}\p{N}\s“‘"']+)\s+([^]+)$/u);
    var rule = { icon: match ? match[1] : "", text: match ? match[2] : g.text, notes: g.notes };
    var special =
      /^(temple etiquette|in angkor)/i.test(rule.text) ? temple :
      /^monks/i.test(rule.text) ? monks :
      /^dining/i.test(rule.text) ? dining :
      /^keep calm/i.test(rule.text) ? poster : null;

    if (!special && !rule.notes.length) { tiles.push(rule); return; }
    html += drawTiles();
    html += (special || plain)(rule);
  });
  return html + drawTiles();


  function drawTiles() {
    if (!tiles.length) return "";
    var out = '<ul class="wow-tiles">' + tiles.map(function (r) {
      return '<li>' + icon(r) + '<span>' + txt(r.text).replace(/(\w)\/(\w)/g, "$1/<wbr>$2") + '</span></li>';
    }).join("") + '</ul>';
    tiles = [];
    return out;
  }

  function plain(r) {
    return '<div class="wow-rule">' + icon(r) + '<div><h4>' + txt(r.text) + '</h4>' + notes(r.notes) + '</div></div>';
  }

  function temple(r) {
    var type = { cambodia: "angkor", china: "pagoda", japan: "torii" }[country.id] || "gable";
    return '<div class="wow-temple ' + type + '">' + TEMPLES[type] +
      '<div class="wow-inside"><h4>' + txt(r.text) + '</h4>' + notes(r.notes) + '</div></div>';
  }

  function monks(r) {
    return '<div class="wow-monks">' + MONK + '<h4>' + txt(r.text) + '</h4>' + notes(r.notes) + '</div>';
  }

  // The cutlery depends on what the notes talk about
  function dining(r) {
    var words = JSON.stringify(r.notes);
    var cutlery =
      /fork/i.test(words) ? CUTLERY.fork + CUTLERY.spoon :
      /spoon/i.test(words) ? CUTLERY.spoon + CUTLERY.chopsticks :
      '<g transform="translate(-34 0)">' + CUTLERY.chopsticks + '</g>';
    return '<div class="wow-table">' +
      '<div class="wow-setting"><svg viewBox="0 0 360 170" aria-hidden="true">' +
        '<circle cx="180" cy="85" r="74" fill="#fffdf6"/>' +
        '<circle cx="180" cy="85" r="69" fill="none" stroke="var(--accent)" stroke-width="4"/>' +
        '<circle cx="180" cy="85" r="50" fill="none" stroke="#dcd5c2" stroke-width="1.5"/>' + cutlery +
      '</svg><h4>' + txt(r.text) + '</h4></div>' +
      '<div class="wow-menu">' + notes(r.notes) + '</div></div>';
  }

  function poster(r) {
    var parts = r.text.split(/\s+[-–]\s+/);
    return '<div class="wow-poster"><h4>' + txt(parts[0]) + '</h4>' +
      (parts[1] ? '<p>' + txt(parts.slice(1).join(" - ")) + '</p>' : '') + notes(r.notes) + '</div>';
  }

  function icon(r) {
    return '<span class="wow-icon" aria-hidden="true">' + (r.icon || "📌") + '</span>';
  }

  // Notes can have their own notes, as deep as you like
  function notes(items) {
    if (!items.length) return "";
    return '<ul>' + groups(items).map(function (g) {
      return '<li>' + txt(g.text) + notes(g.notes) + '</li>';
    }).join("") + '</ul>';
  }
}


/* ---------- The drawings ----------------------------------------------- */

var TEMPLES = {
  // Thailand and Laos: steep stacked roofs with curled tips
  gable:
    '<svg viewBox="0 0 360 132" aria-hidden="true">' +
      '<g fill="var(--accent)" stroke="var(--paper)" stroke-width="3">' +
        '<path d="M0 132V112H60V132ZM300 132V112H360V132Z" stroke="none"/>' +
        '<path d="M180 2Q186 28 204 48Q244 92 306 112Q322 114 324 98Q338 116 328 134H32Q22 116 36 98Q38 114 54 112Q116 92 156 48Q174 28 180 2Z"/>' +
        '<path d="M180 32Q186 54 202 70Q234 102 274 116Q288 118 290 106Q300 120 294 134H66Q60 120 70 106Q72 118 86 116Q126 102 158 70Q174 54 180 32Z"/>' +
      '</g>' +
      '<path d="M180 68Q204 106 246 132H114Q156 106 180 68Z" fill="var(--accent-2)"/>' +
      '<path d="M180 92L190 110L180 126L170 110Z" fill="var(--accent)"/>' +
    '</svg>',

  // Cambodia: the five towers of Angkor Wat
  angkor:
    '<svg viewBox="0 0 360 100" aria-hidden="true"><g fill="var(--accent)">' +
      [[180, 0, 1.25], [112, 30, 1], [248, 30, 1], [54, 48, .8], [306, 48, .8]].map(function (t) {
        return '<path transform="translate(' + t[0] + ' ' + t[1] + ') scale(' + t[2] + ')" ' +
          'd="M0 0L4 10Q10 14 10 22L15 24V34L19 36V46L23 48V100H-23V48L-19 46V36L-15 34V24L-10 22Q-10 14 -4 10Z"/>';
      }).join("") +
      '<path d="M0 88H360V100H0Z"/></g>' +
      '<g fill="var(--green-800)"><path d="M172 100V84Q180 74 188 84V100ZM106 100V88Q112 80 118 88V100ZM242 100V88Q248 80 254 88V100Z"/></g>' +
    '</svg>',

  // China: two roofs with turned-up corners
  pagoda:
    '<svg viewBox="0 0 360 100" aria-hidden="true">' +
      '<path d="M176 0H184V12H176Z" fill="var(--accent-2)"/>' +
      '<path d="M110 10H250Q262 34 298 32Q292 46 274 46H86Q68 46 62 32Q98 34 110 10Z" fill="var(--accent)"/>' +
      '<path d="M100 46H260V62H100Z" fill="var(--accent-2)"/>' +
      '<path d="M84 60H276Q294 86 358 78Q350 100 326 100H34Q10 100 2 78Q66 86 84 60Z" fill="var(--accent)"/>' +
    '</svg>',

  // Japan: a torii, and the text sits between its legs
  torii:
    '<svg viewBox="0 0 360 74" aria-hidden="true">' +
      '<path d="M14 24H30V74H14ZM330 24H346V74H330ZM10 48H350V60H10ZM172 26H188V50H172Z" fill="#cf3f2c"/>' +
      '<path d="M4 14Q180 30 356 14L350 32Q180 44 10 32Z" fill="#cf3f2c"/>' +
      '<path d="M0 4Q180 22 360 4L357 16Q180 32 3 16Z" fill="#1c2421"/>' +
    '</svg>'
};

var MONK =
  '<svg class="wow-monk" viewBox="0 0 100 96" aria-hidden="true">' +
    '<path d="M6 96Q8 58 34 52H66Q92 58 94 96Z" fill="#b34a12"/>' +
    '<path d="M34 52Q44 62 40 96H22Q30 70 26 55Z" fill="#8f380b"/>' +
    '<path d="M62 52Q80 54 88 68Q76 66 60 56Z" fill="#c98a5e"/>' +
    '<path d="M42 40H58V54Q50 60 42 54Z" fill="#c98a5e"/>' +
    '<ellipse cx="50" cy="26" rx="19" ry="22" fill="#d99c6e"/>' +
    '<path d="M38 26Q42 30 46 26M54 26Q58 30 62 26M44 37Q50 41 56 37" fill="none" stroke="#5a2c10" stroke-width="2" stroke-linecap="round"/>' +
  '</svg>';

var CUTLERY = {
  fork:
    '<g fill="none" stroke="#e4e9e6" stroke-linecap="round"><path d="M62 74V146" stroke-width="7"/>' +
    '<path d="M50 24V52Q50 70 62 70Q74 70 74 52V24M62 24V68" stroke-width="5"/></g>',
  spoon:
    '<ellipse cx="290" cy="46" rx="15" ry="23" fill="#e4e9e6"/>' +
    '<path d="M290 66V146" stroke="#e4e9e6" stroke-width="7" stroke-linecap="round"/>',
  chopsticks:
    '<g stroke="var(--accent-2)" stroke-width="6" stroke-linecap="round"><path d="M318 22L314 148M334 22L327 148"/></g>'
};
