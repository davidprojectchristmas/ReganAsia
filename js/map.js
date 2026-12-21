/* =====================================================================
   THE MAP on the home page.

   Draws the country outlines (from js/map-shapes.js), then the dotted
   travel line, then a numbered dot and a name for each of the 7 countries.
   Names come from js/countries.js and colours from the country themes in
   css/style.css, so they always match the buttons below.
   ===================================================================== */

(function () {
  var shapes = self.MAP_SHAPES;
  var box = document.getElementById("map");
  if (!shapes || !box) return;

  // Where each name goes: how far right (x) and down (y) from the
  // numbered dot, and which side of that point the text sits on.
  var LABELS = {
    "thailand":    { x: -22, y: 14,  side: "end" },
    "laos":        { x: -30, y: -6,  side: "end" },
    "cambodia":    { x: 22,  y: 42,  side: "middle" },
    "vietnam":     { x: 16,  y: 8,   side: "start" },
    "china":       { x: -14, y: 5,   side: "end" },
    "south-korea": { x: -8,  y: 27,  side: "middle" },
    "japan":       { x: -6,  y: -26, side: "end" }
  };

  // How much each leg of the dotted line bends (one per hop between countries)
  var BENDS = [0.25, -0.3, 0.35, 0.18, -0.2, -0.3];

  // The dotted line: a gentle curve from each country to the next
  function routeLine() {
    var points = COUNTRIES.map(function (c) { return shapes.middles[c.id]; });
    var d = "M" + points[0];
    for (var i = 1; i < points.length; i++) {
      var a = points[i - 1], b = points[i], bend = BENDS[i - 1] || 0;
      var x = (a[0] + b[0]) / 2 - (b[1] - a[1]) * bend;
      var y = (a[1] + b[1]) / 2 + (b[0] - a[0]) * bend;
      d += "Q" + x.toFixed(1) + "," + y.toFixed(1) + " " + b;
    }
    return d;
  }

  var land = COUNTRIES.map(function (c) {
    return '<path class="map-trip theme-' + c.id + '" d="' + shapes.trip[c.id] + '"/>';
  }).join("");

  // A name with two words ("South Korea") goes on two lines
  function nameLines(name, x) {
    return name.split(" ").map(function (word, i) {
      return '<tspan x="' + x + '" dy="' + (i ? 14 : 0) + '">' + txt(word) + '</tspan>';
    }).join("");
  }

  var stops = COUNTRIES.map(function (c, i) {
    var m = shapes.middles[c.id], l = LABELS[c.id];
    return (
      '<a class="map-stop theme-' + c.id + '" href="country.html?c=' + c.id + '" tabindex="-1">' +
        '<circle cx="' + m[0] + '" cy="' + m[1] + '" r="8.5"/>' +
        '<text class="map-num" x="' + m[0] + '" y="' + (m[1] + 3.8) + '">' + (i + 1) + '</text>' +
        '<text class="map-name" y="' + (m[1] + l.y) + '" text-anchor="' + l.side + '">' + nameLines(c.name, m[0] + l.x) + '</text>' +
      '</a>'
    );
  }).join("");

  box.innerHTML =
    '<svg viewBox="0 0 ' + shapes.width + ' ' + shapes.height + '" aria-hidden="true">' +
      '<path class="map-others" d="' + shapes.others + '"/>' + land +
      '<path class="map-route" d="' + routeLine() + '"/>' +
      stops +
    '</svg>';
})();
