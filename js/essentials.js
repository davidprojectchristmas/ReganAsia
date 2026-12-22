/* =====================================================================
   THE ESSENTIALS: draws section 1 of every country page as a scrapbook.

   The words come from data/<country>.js. Each fact gets its own look:
   a postcard, speech bubbles, dots, clocks, calendar pages, a road,
   a newspaper cutting and call buttons.

   If something in the data file is written in a way this file doesn't
   recognise, it is simply shown as normal text, so nothing is ever lost.
   The styling is in css/style.css under "The Essentials".
   ===================================================================== */

function drawEssentials(d, country) {

  return '<div class="ess">' +
    postcard() +
    block("languages", "Languages", languages()) +
    english() +
    block("time", "Time from Ireland", clocks()) +
    block("money", "Currency", money()) +
    block("holidays", "Holidays & festivals", holidays()) +
    block("road", "Side of the road", road()) +
    block("politics", "Political situation", politics()) +
    block("religion", "Main religions", religions()) +
    block("emergency", "Emergency number", phoneButtons(d.emergency, "Emergency")) +
    block("embassy", "Irish embassy number", phoneButtons(d.embassy, "Irish embassy")) +
  '</div>';


  /* ---------- The pieces, from top to bottom ------------------------- */

  // The opening picture, with the capital and the flag as a stamp
  function postcard() {
    return '<div class="postcard">' +
      (d.image ? '<img class="postcard-photo" src="' + safe(d.image) + '" alt="">' : '') +
      '<div class="postcard-foot">' +
        '<div><p class="ess-label">Capital</p><p class="capital">' + txt(d.capital) + '</p></div>' +
        '<div class="stamp"><img src="images/flags/' + country.id + '.svg" alt=""></div>' +
      '</div>' +
    '</div>';
  }

  // One speech bubble per language
  function languages() {
    return groups(d.languages).map(function (g) {
      return '<div class="bubble"><p class="bubble-main">' + txt(g.text) + '</p>' + small(g.notes) + '</div>';
    }).join("");
  }

  // 100 dots, with one filled in for every 1% who speak English
  function english() {
    var found = /^(\d+)\s*%$/.exec(d.englishSpeakers || "");
    if (!found) return block("languages", "English speakers", textOrList(d.englishSpeakers));
    var dots = "";
    for (var i = 0; i < 100; i++) dots += '<i' + (i < Number(found[1]) ? ' class="on"' : '') + '></i>';
    return '<section class="ess-block english">' +
      '<p class="english-number">' + found[1] + '%</p>' +
      '<p class="english-text">speak English</p>' +
      '<div class="dots" aria-hidden="true">' + dots + '</div>' +
    '</section>';
  }

  // Reads lines like "Until March 28th: **7 hours ahead**"
  function clocks() {
    var lines = String(d.timeZone).split("\n").map(function (line) {
      return /^(.+?):\s*\*{0,2}(\d+) hours? ahead\*{0,2}$/.exec(line.trim());
    });
    if (lines.indexOf(null) !== -1) return textOrList(d.timeZone);
    return '<div class="clocks">' + lines.map(function (m) {
      var hours = Number(m[2]);
      return '<div class="clock">' + clockFace(hours) +
        '<p class="clock-hours">' + hours + (hours === 1 ? ' hour' : ' hours') + ' ahead</p>' +
        '<p class="clock-when">' + txt(m[1]) + '</p></div>';
    }).join("") + '</div><p class="clock-note">Clocks show the time there when it’s noon in Ireland.</p>';
  }

  function money() {
    return groups(d.currency).map(function (g) {
      return '<p class="money-name">' + txt(g.text) + '</p>' + small(g.notes);
    }).join("") + (d.currencyImage ? '<img class="ess-img" src="' + safe(d.currencyImage) + '" alt="">' : '');
  }

  // Reads lines like "**21st Feb** - Makha Bucha (a note)".
  // A note in brackets goes on its own line, and that page gets a dashed edge.
  function holidays() {
    return groups(d.holidays).map(function (g) {
      var m = /^\*\*(.+?)\s+([A-Za-z]+)\*\*\s*-\s*(.+?)(?:\s*\(([^()]+)\))?$/.exec(g.text);
      if (!m) return '<div class="holiday plain"><div>' + textOrList(g.text) + small(g.notes) + '</div></div>';
      var days = m[1].replace(/(\d)(st|nd|rd|th)/g, "$1").replace("-", "–");
      return '<div class="holiday">' +
        '<div class="page' + (m[4] ? ' unsure' : '') + '"><span class="page-month">' + txt(m[2]) + '</span>' +
          '<span class="page-day' + (days.length > 2 ? ' long' : '') + '">' + txt(days) + '</span></div>' +
        '<div><p class="holiday-name">' + txt(m[3]) + '</p>' +
          (m[4] ? '<p class="holiday-note">' + txt(m[4].charAt(0).toUpperCase() + m[4].slice(1)) + '</p>' : '') +
          small(g.notes) + '</div>' +
      '</div>';
    }).join("");
  }

  // Reads "Left ..." or "Right ..." and puts the coloured car on that side
  function road() {
    var first = groups(d.roadSide)[0];
    var m = /^(Left|Right)\s*(.*)$/i.exec(first.text);
    if (!m) return textOrList(d.roadSide);
    return '<div class="road-row"><div><p class="road-side">' + txt(m[1]) + '</p>' +
      (m[2] ? '<p class="road-extra">' + txt(m[2].replace(/^\(|\)$/g, "")) + '</p>' : '') + small(first.notes) + '</div>' +
      roadPicture(m[1].toLowerCase() === "left") + '</div>';
  }

  // A newspaper cutting: the first line is the headline
  function politics() {
    return '<div class="paper">' + groups(d.politics).map(function (g, i) {
      return '<p class="' + (i ? 'paper-line' : 'paper-headline') + '">' + txt(g.text) + '</p>' + small(g.notes);
    }).join("") + '</div>';
  }

  function religions() {
    return '<div class="religions">' + groups(d.religions).map(function (g) {
      return '<div class="religion"><span aria-hidden="true">' + religionIcon(g.text) + '</span><div>' + txt(g.text) + small(g.notes) + '</div></div>';
    }).join("") + '</div>';
  }

  // One big button per phone number. Each number's label can be on the same
  // line ("117 - Police"), in brackets on the next line, or on the line above.
  function phoneButtons(value, defaultLabel) {
    var lines = [].concat(value).join("\n").split("\n");
    var html = "", waiting = [], numbers = 0;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i].trim();
      var m = /\+?\d[\d ]+\d/.exec(line);
      if (!m) { if (line) waiting.push(line); continue; }
      numbers++;
      var label = line.replace(m[0], "").replace(/^\s*-\s*/, "").trim();
      if (!label && /^\(.*\)$/.test((lines[i + 1] || "").trim())) {
        label = lines[++i].trim().slice(1, -1);
        label = label.charAt(0).toUpperCase() + label.slice(1);
      }
      if (waiting.length) html += '<p class="call-note">' + txt(waiting.join("\n")) + '</p>';
      waiting = [];
      html += '<a class="call" href="tel:' + m[0].replace(/ /g, "") + '">' +
        '<span class="call-text"><span class="call-number' + (m[0].length > 6 ? ' long' : '') + '">' + m[0] + '</span>' +
        '<span class="call-label">' + txt(label || defaultLabel) + '</span></span>' + phoneIcon() + '</a>';
    }
    if (!numbers) return textOrList(value);
    return html + (waiting.length ? '<p class="call-note">' + txt(waiting.join("\n")) + '</p>' : '');
  }


  /* ---------- Little drawings ---------------------------------------- */

  function clockFace(hours) {
    var ticks = "";
    for (var i = 0; i < 12; i++) {
      ticks += '<path d="M50 9v' + (i % 3 ? 5 : 9) + '" transform="rotate(' + i * 30 + ' 50 50)"/>';
    }
    return '<svg class="clock-face" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="rim" cx="50" cy="50" r="46"/><g class="ticks">' + ticks + '</g>' +
      '<path class="minute" d="M50 50V17"/>' +
      '<path class="hour" d="M50 50V28" transform="rotate(' + hours * 30 + ' 50 50)"/>' +
      '<circle class="pin" cx="50" cy="50" r="4"/></svg>';
  }

  function roadPicture(left) {
    function car(x, colour, flip) {
      return '<g transform="translate(' + x + ' ' + (flip ? 12 : 62) + ')' + (flip ? ' rotate(180 17 30)' : '') + '">' +
        '<rect width="34" height="60" rx="10" fill="' + colour + '"/>' +
        '<path d="M5 20Q17 12 29 20L27 29H7Z" fill="#0b2a1f"/><path d="M8 46H26L28 52Q17 56 6 52Z" fill="#0b2a1f"/>' +
        '<circle cx="8" cy="4" r="3" fill="#fff6c9"/><circle cx="26" cy="4" r="3" fill="#fff6c9"/></g>';
    }
    return '<svg class="road-picture" viewBox="0 0 150 134" aria-hidden="true">' +
      '<rect width="150" height="134" fill="#2f7d5b"/><rect x="15" width="120" height="134" fill="#3a403d"/>' +
      '<path d="M20 0V134M130 0V134" stroke="#fbf8ef" stroke-width="2"/>' +
      '<path d="M75 4V134" stroke="#fbf8ef" stroke-width="4" stroke-dasharray="16 12"/>' +
      car(left ? 30 : 86, "var(--accent)", false) + car(left ? 86 : 30, "#8d9691", true) + '</svg>';
  }

  function religionIcon(name) {
    if (/buddh/i.test(name)) return "☸️";
    if (/tao/i.test(name)) return "☯️";
    if (/islam|muslim/i.test(name)) return "☪️";
    if (/christ|cathol|protest/i.test(name)) return "✝️";
    if (/shint/i.test(name)) return "⛩️";
    if (/confuc/i.test(name)) return "📜";
    return "🪔";
  }

  function phoneIcon() {
    return '<svg class="call-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.55 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
  }


  /* ---------- Little helpers ----------------------------------------- */

  function block(name, label, html) {
    return '<section class="ess-block ' + name + '"><h4 class="ess-label">' + label + '</h4>' + html + '</section>';
  }

  // Pairs each line with the indented lines underneath it:
  // [ "Fruit", [ "Apples" ] ]  becomes  { text: "Fruit", notes: ["Apples"] }
  function groups(value) {
    var list = [];
    [].concat(value).forEach(function (item) {
      if (Array.isArray(item) && list.length) list[list.length - 1].notes = item;
      else list.push({ text: item === undefined ? "TODO" : String(item), notes: [] });
    });
    return list;
  }

  function small(notes) {
    return notes.length ? '<div class="ess-small">' + (notes.length > 1 ? textOrList(notes) : '<p>' + txt(notes[0]) + '</p>') + '</div>' : '';
  }

  function safe(path) {
    return String(path).replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }
}
