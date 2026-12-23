/* =====================================================================
   BEFRIENDING THE LOCALS: draws section 5 of every country page.

   Each phrase is a speech bubble. Tap one to see it full screen (that part
   is in js/country.js). Some get a special look, chosen by their English:
   - One, Two, Three: side by side, with a big number
   - Help!: bigger, in red
   - My name is Regan: a name badge
   Everything else pairs up two to a row, with longer phrases on their own.
   The words come from data/<country>.js, the styling is in css/style.css.
   ===================================================================== */

function drawPhrases(data, country) {
  var NUMBERS = { "One": 1, "Two": 2, "Three": 3 };
  var phrases = data.phrases || [];
  var warning = (REGAN_DATA.general || {}).phraseWarning;

  return '<div class="warning">⚠️ ' + txt(warning) + '</div>' +
    '<p class="phrase-hint">Tap a bubble to show it full screen</p>' +
    '<div class="phrases">' + phrases.map(bubble).join("") + '</div>' +
    bonus(data.bonusPhrase) +
    goodToKnow(data.phraseNotes);

  function look(p) {
    if (!p) return "";
    if (NUMBERS[p.english]) return "number";
    if (/^help/i.test(p.english)) return "help";
    if (/^my name is/i.test(p.english)) return "badge";
    return p.english.length > 11 ? "wide" : "small";
  }

  function bubble(p, i) {
    var kind = look(p);
    // A small bubble with nobody to share its row with goes full width
    if (kind === "small") {
      var before = 0;
      while (look(phrases[i - before - 1]) === "small") before++;
      if (before % 2 === 0 && look(phrases[i + 1]) !== "small") kind = "wide";
    }
    return '<button class="phrase phrase-' + kind + '" type="button" data-phrase="' + i + '">' +
      (kind === "number" ? '<span class="big-number" aria-hidden="true">' + NUMBERS[p.english] + '</span>' : '') +
      '<span class="en">' + txt(kind === "badge" ? "My name is" : p.english) + '</span>' +
      words(p) +
      (p.note ? '<span class="phrase-note">' + txt(p.note) + '</span>' : '') +
    '</button>';
  }

  function words(p) {
    return '<span class="local" lang="' + country.lang + '">' + txt(p.local) + '</span>' +
      '<span class="sound">' + txt(p.sound) + '</span>';
  }

  // No English for this one, on purpose
  function bonus(b) {
    if (!b) return "";
    return '<div class="bonus"><p class="bonus-label">Bonus round. Good luck figuring this one out!</p>' +
      '<button class="phrase" type="button" data-phrase="bonus">' + words(b) + '</button></div>';
  }

  function goodToKnow(notes) {
    if (!notes || !notes.length) return "";
    return '<div class="phrase-notes"><h4>📝 Good to know</h4>' + textOrList(notes) + '</div>';
  }
}
