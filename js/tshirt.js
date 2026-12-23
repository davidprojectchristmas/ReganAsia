/* =====================================================================
   PUT THAT ON A TSHIRT: the hidden spot, printed on a T-shirt, with a
   price tag (where it is and what it costs) and a care label (the tips).

   The words are in data/<country>.js, under "tshirt". "print" picks one
   of the drawings below.
   ===================================================================== */

(function () {
  // Each drawing is 100 wide and 80 tall
  var PRINTS = {
    // A wooden house on a canal, with a puppet at the window
    canalhouse: '<path d="M8 34L50 8L92 34Z" fill="#8c2f23"/><path d="M50 2V9M8 34l-4-5M92 34l4-5" stroke="#8c2f23" stroke-width="3" stroke-linecap="round"/><path d="M15 34H85V62H15Z" fill="#c98a4b"/><path d="M15 43H85M15 52H85" stroke="#a76d35" stroke-width="1.5"/><rect x="36" y="37" width="28" height="22" rx="2" fill="#3a2016"/><path d="M42 59Q42 51 50 51T58 59Z" fill="#d8313a"/><circle cx="50" cy="46" r="5.5" fill="#fff4dc"/><path d="M44 43L50 34L56 43Z" fill="#f4c542"/><path d="M48 46h.1M52 46h.1" stroke="#222" stroke-width="1.8" stroke-linecap="round"/><path d="M36 37h28" stroke="#f4c542" stroke-width="3"/><path d="M22 62V72M78 62V72M50 62V72" stroke="#6b3e20" stroke-width="4"/><path d="M4 71q8-5 16 0t16 0 16 0 16 0 16 0 12 0V80H4Z" fill="#2f8f9d"/>',
    // A water buffalo with an ice cream
    buffalo: '<path d="M50 30C34 30 16 26 10 8C6 28 18 42 34 42M50 30C66 30 84 26 90 8C94 28 82 42 66 42" fill="#cfc4ad"/><path d="M31 40L14 46Q20 54 32 50M69 40L86 46Q80 54 68 50" fill="#4c4a50"/><path d="M50 26C34 26 30 38 33 52Q36 72 50 72T67 52C70 38 66 26 50 26Z" fill="#5d5b62"/><path d="M42 27q8-10 16 0-4 7-8 5t-8-5Z" fill="#37353a"/><ellipse cx="50" cy="63" rx="14" ry="10" fill="#8b868c"/><path d="M44 61h.1M56 61h.1" stroke="#2b2a2e" stroke-width="4" stroke-linecap="round"/><path d="M41 45h.1M59 45h.1" stroke="#111" stroke-width="5" stroke-linecap="round"/><path d="M44 68q6 4 12 0" stroke="#2b2a2e" stroke-width="1.8" fill="none"/><path d="M76 58L83 78L90 58Z" fill="#e0a458"/><circle cx="83" cy="54" r="8" fill="#fff6e3"/><circle cx="83" cy="45" r="3" fill="#e5484d"/>',
    // The carved dinosaur, in its stone circle
    dinosaur: '<circle cx="50" cy="40" r="38" fill="#b59f78"/><circle cx="50" cy="40" r="33" fill="#8c7853"/><circle cx="50" cy="40" r="35.5" fill="none" stroke="#e3d2ab" stroke-width="2.5" stroke-dasharray="3 4"/><g fill="#e3d2ab"><path d="M28 42l3-10 6 7 3-13 7 11 5-14 7 14 7-8 1 11 7-4-1 9Z"/><path d="M20 50Q22 42 30 41Q50 32 68 43Q76 47 82 44Q79 54 69 54L68 63H61L60 56H42L41 63H34L33 55Q22 58 20 50Z"/></g><path d="M26 48h.1" stroke="#5e4f33" stroke-width="3.5" stroke-linecap="round"/>',
    // Hands-on pottery: a blue and white vase on a wheel
    pottery: '<path d="M43 8H57Q55 16 58 20Q74 30 71 44Q68 57 59 62H41Q32 57 29 44Q26 30 42 20Q45 16 43 8Z" fill="#fbf8ef"/><path d="M42 8H58" stroke="#23508e" stroke-width="3" stroke-linecap="round"/><g fill="none" stroke="#23508e" stroke-width="2"><path d="M38 23Q50 28 62 23M34 55Q50 61 66 55"/><path d="M31 41q5-8 9-1t9 1 9-2 11 2"/></g><g fill="#23508e"><circle cx="50" cy="35" r="3"/><circle cx="45" cy="33" r="2.2"/><circle cx="55" cy="33" r="2.2"/><circle cx="47" cy="39" r="2.2"/><circle cx="53" cy="39" r="2.2"/></g><ellipse cx="50" cy="64" rx="32" ry="6" fill="#a4582f"/><path d="M18 64v3q0 6 32 6t32-6v-3q-6 6-32 6T18 64Z" fill="#7d3f20"/><path d="M8 58q-4 8 4 14M92 58q4 8-4 14" fill="none" stroke="#f7d774" stroke-width="2.5" stroke-linecap="round"/>',
    // Sunflowers in a gold frame, with a paintbrush
    painting: '<rect x="14" y="4" width="62" height="70" rx="3" fill="#d9a531"/><rect x="21" y="11" width="48" height="56" fill="#9fd0cf"/><rect x="21" y="52" width="48" height="15" fill="#e8c56a"/><path d="M36 47H54L51 64H39Z" fill="#c67b2d"/><g stroke="#4d7a3a" stroke-width="2"><path d="M45 48V32M41 48L33 34M49 48L58 36"/></g><g fill="#f4b41a"><circle cx="45" cy="25" r="9" stroke="#e08e0b" stroke-width="3" stroke-dasharray="3 2"/><circle cx="31" cy="33" r="7" stroke="#e08e0b" stroke-width="3" stroke-dasharray="3 2"/><circle cx="59" cy="35" r="7" stroke="#e08e0b" stroke-width="3" stroke-dasharray="3 2"/></g><g fill="#6b3a1a"><circle cx="45" cy="25" r="4"/><circle cx="31" cy="33" r="3"/><circle cx="59" cy="35" r="3"/></g><path d="M92 18L78 58" stroke="#7a4a22" stroke-width="4" stroke-linecap="round"/><path d="M80 53L75 72Q84 68 84 55Z" fill="#e5484d"/>',
    // A royal garden pavilion under an old pine tree
    pavilion: '<path d="M80 74Q77 52 84 38Q74 32 68 20" stroke="#6b4527" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#2f6b4a"><ellipse cx="66" cy="15" rx="20" ry="8"/><ellipse cx="86" cy="25" rx="13" ry="7"/><ellipse cx="74" cy="33" rx="15" ry="6"/></g><path d="M4 42Q14 40 20 28H50Q56 40 66 42L62 47H8Z" fill="#39424d"/><path d="M8 47H62V51H8Z" fill="#2f8f7a"/><path d="M10 49H60" stroke="#e8736c" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M15 51V70M28 51V70M42 51V70M55 51V70" stroke="#b5382e" stroke-width="4"/><path d="M11 63H59" stroke="#b5382e" stroke-width="2.5"/><path d="M6 70H64V76H6Z" fill="#b9b2a5"/><path d="M64 76H96" stroke="#7fa67a" stroke-width="4" stroke-linecap="round"/>',
    // One of the mossy stone statues, having a great time
    statue: '<path d="M22 78Q18 50 34 44H66Q82 50 78 78Z" fill="#a3a59c"/><path d="M34 58Q50 68 66 58M36 68Q50 76 64 68" stroke="#7f8279" stroke-width="2.5" fill="none"/><ellipse cx="50" cy="28" rx="19" ry="21" fill="#b7b9b0"/><path d="M31 26q-6 0-4 9t7 5M69 26q6 0 4 9t-7 5" fill="#b7b9b0"/><path d="M38 25q4-5 8 0M54 25q4-5 8 0" stroke="#4e524a" stroke-width="2.8" fill="none" stroke-linecap="round"/><path d="M39 34Q50 50 61 34Z" fill="#4e524a"/><path d="M42 35H58" stroke="#e9eae4" stroke-width="2.5"/><g fill="#6f9a4e"><path d="M33 17Q36 6 50 6T67 17Q60 11 55 15T45 13 33 17Z"/><circle cx="26" cy="56" r="4.5"/><circle cx="30" cy="51" r="3.5"/><circle cx="73" cy="60" r="4"/><circle cx="75" cy="66" r="3"/></g><path d="M31 27Q31 4 50 4T69 27" fill="none" stroke="#e5484d" stroke-width="3.5"/><rect x="26" y="23" width="8" height="14" rx="4" fill="#e5484d"/><rect x="66" y="23" width="8" height="14" rx="4" fill="#e5484d"/>'
  };

  // A small map of the country with a dot on the spot. The outline comes
  // from js/weather-shapes.js.
  function littleMap(country, dot) {
    var shapes = self.WEATHER_SHAPES[country.id];
    if (!shapes || !dot) return "";
    var size = Math.max(shapes.width, shapes.height) / 100;   // keeps the dot the same size on every map
    var land = Object.keys(shapes.areas).map(function (area) {
      return area === "okinawa" ? "" : '<path d="' + shapes.areas[area] + '"/>';   // (drawn in its own box on the weather map)
    }).join("");
    return '<svg class="spot-map" viewBox="' + [-3 * size, -3 * size, shapes.width + 6 * size, shapes.height + 6 * size].join(" ") + '" role="img" aria-label="Map of ' + txt(country.name) + ' with a dot on ' + txt(country.name) + '’s hidden spot">' +
      '<g style="stroke-width:' + size * 0.8 + '">' + land + '</g>' +
      '<circle class="spot-ring" cx="' + dot[0] + '" cy="' + dot[1] + '" r="' + size * 8 + '"/>' +
      '<circle class="spot-dot" cx="' + dot[0] + '" cy="' + dot[1] + '" r="' + size * 4 + '" style="stroke-width:' + size * 1.4 + '"/></svg>';
  }

  self.drawTshirt = function (d, country) {
    var app = /apple/.test(d.mapLink) ? "Apple Maps" : "Google Maps";
    return '<svg class="tee" viewBox="0 0 300 290" aria-hidden="true">' +
        '<path class="hanger" d="M150 34V22q0-9 9-9t8 9M150 34L62 66M150 34L238 66"/>' +
        '<path class="tee-cloth" d="M104 40Q150 76 196 40L226 50L288 104L254 146L228 126V274Q150 284 72 274V126L46 146L12 104L74 50Z"/>' +
        '<path class="tee-seam" d="M96 43Q150 88 204 43M228 126L222 92M72 126L78 92M74 264Q150 274 226 264"/>' +
        '<svg x="80" y="102" width="140" height="112" viewBox="0 0 100 80">' + (PRINTS[d.print] || "") + '</svg>' +
      '</svg>' +
      '<h4 class="tee-name">' + txt(d.name) + '</h4>' +
      '<ul class="tee-badges">' + (d.goodFor || []).map(function (g) { return '<li>' + txt(g) + '</li>'; }).join("") + '</ul>' +
      (d.image ? '<img class="spot-img" src="' + txt(d.image) + '" alt="' + txt(d.name) + '">' : '') +
      textOrList(d.why) +
      '<div class="tee-tag">' +
        '<div class="tee-where">' + littleMap(country, d.dot) +
          '<div><h5>Where</h5><p>' + txt(d.where) + '</p>' +
            '<a class="spot-link" href="' + txt(d.mapLink) + '" target="_blank" rel="noopener" aria-label="Open in ' + app + '">' +
              '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.5a8 8 0 0 0-8 8c0 5.5 8 13 8 13s8-7.5 8-13a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/></svg></a>' +
          '</div></div>' +
        '<h5>Open</h5><p>' + txt(d.open) + '</p>' +
        '<h5>Price</h5><p>' + txt(d.price) + '</p>' +
      '</div>' +
      '<div class="tee-care"><h5>Care instructions</h5>' + textOrList(d.tips) +
        '<p class="tee-checked">Times and prices checked ' + txt(d.checked) + '. Look them up again before you go.</p></div>';
  };
})();
