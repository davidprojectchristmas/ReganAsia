/* =====================================================================
   BEING A WOMAN: how women are seen, the challenges and benefits, and
   the safety score with a moon. (The worse the rank, the fuller the moon.)

   The words are in data/<country>.js, under "woman".
   ===================================================================== */

(function () {
  // The same score for home, to compare with (2025/26 index)
  var IRELAND = { name: "Ireland", rank: 13, score: 0.891, outOf: 181 };

  // How much of the moon is lit: 0 is a new moon (first place), 1 is a full
  // moon (last place)
  function moon(lit) {
    var bulge = Math.abs(2 * lit - 1) * 46;
    return '<svg viewBox="-50 -50 100 100" aria-hidden="true"><circle class="moon-dark" r="46"/>' +
      '<path class="moon-lit" d="M0 -46A46 46 0 0 1 0 46A' + bulge.toFixed(1) + ' 46 0 0 ' + (lit > 0.5 ? 1 : 0) + ' 0 -46Z"/>' +
      '<g class="moon-marks"><circle cx="14" cy="-16" r="8"/><circle cx="22" cy="14" r="5"/><circle cx="-4" cy="20" r="9"/><circle cx="-10" cy="-10" r="4"/></g></svg>';
  }

  function moonCard(name, w) {
    return '<div class="moon">' + moon(w.rank / w.outOf) +
      '<p class="moon-name">' + txt(name) + '</p>' +
      '<p class="moon-rank">#' + w.rank + '</p>' +
      '<p class="moon-score">' + w.score.toFixed(3) + ' out of 1</p></div>';
  }

  self.drawWoman = function (d, country) {
    var w = d.wps || {};
    return '<h4>💬 How women are seen</h4>' + textOrList(d.views) +
      '<h4>👚 Additional challenges/benefits of being a woman here</h4>' +
      '<div class="notes-pair">' +
        '<div class="note-card bad"><h5>Challenges</h5>' + textOrList(d.challenges) + '</div>' +
        '<div class="note-card good"><h5>Benefits</h5>' + textOrList(d.benefits) + '</div>' +
      '</div>' +
      '<h4>🌙 Safety score</h4>' +
      (typeof w.score === "number"
        ? '<div class="moons"><p class="moons-title">Women, Peace and Security Index ' + txt(w.edition) + '</p>' +
            '<div class="moons-row">' + moonCard(country.name, w) + moonCard(IRELAND.name, IRELAND) + '</div>' +
            '<p class="moons-note">Ranked out of ' + w.outOf + ' countries</p></div>'
        : '<p>' + txt("TODO: Safety score") + '</p>');
  };
})();
