/* =====================================================================
   I LOVE RAIN: draws section 6 of every country page.

   - A map of the country, cut into the areas from the temperature table.
     The month buttons and the Day / Night switch change the colours, the
     numbers and the sky.
   - Every area with all five months side by side, day and night.
   - A warning sign for each natural disaster.

   The words and numbers come from data/<country>.js, the map outlines from
   js/weather-shapes.js and the styling from css/style.css.
   ===================================================================== */

(function () {

  /* ---------- Colours: the same temperature is the same colour in every
     country. Blue is cold, cream is mild, and it gets darker red with heat. */
  var COLOURS = [
    [-10, "#1f5280"], [0, "#4f93b5"], [8, "#a3cbd8"], [14, "#edf0dc"], [19, "#fbe2a0"],
    [23, "#f9c463"], [27, "#f09a3e"], [31, "#dd6b2b"], [34, "#b93a1f"], [38, "#7a1515"]
  ];

  function colourFor(temp) {
    var last = COLOURS.length - 1;
    if (temp <= COLOURS[0][0]) return COLOURS[0][1];
    if (temp >= COLOURS[last][0]) return COLOURS[last][1];
    var i = 1;
    while (temp > COLOURS[i][0]) i++;
    var a = COLOURS[i - 1], b = COLOURS[i], part = (temp - a[0]) / (b[0] - a[0]);
    return "#" + [1, 3, 5].map(function (at) {
      var from = parseInt(a[1].substr(at, 2), 16), to = parseInt(b[1].substr(at, 2), 16);
      return ("0" + Math.round(from + (to - from) * part).toString(16)).slice(-2);
    }).join("");
  }

  // Dark writing on light colours, white writing on dark ones
  function inkFor(temp) { return temp > 31 || temp < 0 ? "#fff" : "#13261e"; }


  /* ---------- Sky: picked from the words in the month's note */
  function skyFor(note) {
    if (/snow/i.test(note)) return "snow";
    if (/storm|thunder/i.test(note)) return "storm";
    if (/rain.*start|shower/i.test(note)) return "showers";
    if (/rain|monsoon|wet/i.test(note)) return "rain";
    return "sun";
  }
  var SKY_ICONS = { sun: "☀️", storm: "⛈️", showers: "🌦️", rain: "🌧️", snow: "🌨️" };


  /* ---------- Where things go on each map.
     left = space to the left of the country. For each area, the middle of its
     label, and (if the label sits outside the area) where its line points to. */
  var PLACES = {
    "thailand": {
      left: 66, right: 21,
      north:     { label: [86, 92] },
      northeast: { label: [212, 160] },
      central:   { label: [30, 232],  to: [80, 226] },
      bangkok:   { label: [122, 310], to: [107, 247] },
      east:      { label: [178, 256] },
      southeast: { label: [184, 392], to: [86, 400] },
      southwest: { label: [-8, 408],  to: [44, 425] }
    },
    "laos": {
      left: 6, right: 2,
      northwest:    { label: [46, 62] },
      luangprabang: { label: [116, 126] },
      northeast:    { label: [262, 88], to: [200, 122] },
      vientiane:    { label: [70, 256], to: [126, 200] },
      central:      { label: [306, 226], to: [252, 250] },
      south:        { label: [318, 384] }
    }
  };

  // Long names go on two lines
  function twoLines(name) {
    if (name.length < 13) return [name];
    var words = name.split(" "), best = 1;
    for (var i = 1; i < words.length; i++) {
      var longest = function (n) { return Math.max(words.slice(0, n).join(" ").length, words.slice(n).join(" ").length); };
      if (longest(i) < longest(best)) best = i;
    }
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }

  function drawMap(areas, id) {
    var shapes = (self.WEATHER_SHAPES || {})[id], places = PLACES[id];
    if (!shapes || !places) return "";
    var width = shapes.width + places.left + places.right;
    var land = "", lines = "", labels = "";

    areas.forEach(function (area, i) {
      var spot = places[area.map];
      if (!spot || !shapes.areas[area.map]) return;
      land += '<path class="wx-land" data-area="' + i + '" d="' + shapes.areas[area.map] + '"/>';
      if (spot.to) {
        lines += '<line x1="' + spot.label[0] + '" y1="' + spot.label[1] + '" x2="' + spot.to[0] + '" y2="' + spot.to[1] + '"/>' +
          '<circle cx="' + spot.to[0] + '" cy="' + spot.to[1] + '" r="4"/>';
      }
      var words = twoLines(area.name);
      var w = Math.max(58, Math.max.apply(null, words.map(function (l) { return l.length; })) * 7.3 + 18);
      var h = 32 + words.length * 15;
      labels += '<g class="wx-label" data-area="' + i + '" role="button" tabindex="0" transform="translate(' + spot.label + ')">' +
        '<rect x="' + (-w / 2) + '" y="' + (-h / 2) + '" width="' + w + '" height="' + h + '" rx="12"/>' +
        words.map(function (line, n) {
          return '<text class="wx-name" y="' + (-h / 2 + 17 + n * 15) + '">' + txt(line) + '</text>';
        }).join("") +
        '<text class="wx-temp" y="' + (h / 2 - 8) + '"></text></g>';
    });

    return '<svg class="wx-map" viewBox="' + (-places.left) + ' -8 ' + width + ' ' + (shapes.height + 16) + '">' +
      land + '<g class="wx-lines">' + lines + '</g>' + labels + '</svg>';
  }


  /* ---------- Warning signs: a drawing for each kind of danger, picked from
     the words in it. Anything else gets an exclamation mark. */
  var SIGNS = [
    [/tsunami/i, '<path d="M5 41V30C7 15 19 7 31 10c8 2 11 9 8 14-2-5-8-6-11-2-4 6 1 13 15 14v5z"/><path class="line" d="M5 45q5-4 10 0t10 0 10 0 8 0"/>'],
    [/earthquake/i, '<path d="M10 24L24 11 38 24H34V34H27L22 28 25 23 20 17 23 25 18 29 22 34H14V24z"/><path class="line" d="M4 40H15L18 36 22 45 27 35 30 40H44"/>'],
    [/flood|landslide/i, '<path d="M9 23L24 9 39 23H35V32Q30 28 24 32T13 32V23z"/><path class="line" d="M5 37q5-4 9.500 0t9.500 0 9.500 0 9.500 0M9 43q5-4 10 0t10 0 10 0"/>'],
    [/smoke|fire/i, '<path d="M23 44C13 44 9 36 13 29c2 2 3 3 5 3-2-7 2-12 8-15-1 6 2 8 5 11 4 5 3 16-8 16z"/><path class="line" d="M14 20q-4-4 0-8t0-7M35 23q-4-4 0-8t0-8"/>'],
    [/storm|typhoon|cyclone/i, '<path d="M14 27a8 8 0 0 1 0-16 11 11 0 0 1 20-1 8.500 8.500 0 0 1 1 17H29L31 22H23L18 27z"/><path d="M24 25H30L27 32H32L21 45 24 35H19z"/>'],
    [/heat|hot/i, '<path d="M15 8a5 5 0 0 1 10 0V28a9 9 0 1 1-10 0z"/><circle class="hole" cx="20" cy="35" r="4.500"/><path class="holeline" d="M20 34V14"/><path class="line" d="M32 12H42M32 20H39M32 28H42"/>']
  ];
  var OTHER_SIGN = '<path d="M20.500 8H27.500L26.300 30H21.700z"/><circle cx="24" cy="38" r="3.600"/>';

  function drawSigns(list) {
    return '<ul class="wx-signs">' + (list || []).map(function (danger) {
      var match = SIGNS.filter(function (s) { return s[0].test(danger); })[0];
      return '<li><span class="wx-sign"><svg viewBox="0 0 48 52" aria-hidden="true">' + (match ? match[1] : OTHER_SIGN) + '</svg></span>' +
        '<span>' + txt(danger) + '</span></li>';
    }).join("") + '</ul>';
  }


  /* ---------- The whole section */
  self.drawWeather = function (d, country) {
    var months = d.months || [], areas = d.areas || [];

    var tabs = months.map(function (m, i) {
      return '<button type="button" class="wx-tab" data-month="' + i + '" aria-pressed="false">' +
        '<span aria-hidden="true">' + SKY_ICONS[skyFor(m.note)] + '</span>' + txt(m.month.slice(0, 3)) + '</button>';
    }).join("");

    var temps = [].concat.apply([], areas.map(function (a) { return a.day.concat(a.night); }));
    var low = Math.min.apply(null, temps), high = Math.max.apply(null, temps), bar = [];
    for (var t = low; t <= high; t++) bar.push(colourFor(t));

    var map = drawMap(areas, country.id);
    var key = !map ? "" :
      '<div class="wx-key"><span>' + low + '°C</span><i style="background:linear-gradient(90deg,' + bar.join(",") + ')"></i><span>' + high + '°C</span></div>';

    var table = areas.map(function (a) {
      return '<div class="wx-area"><h5>' + txt(a.name) + '</h5>' + (a.places ? '<p>' + txt(a.places) + '</p>' : '') +
        '<div class="wx-strip"><span></span>' +
          months.map(function (m) { return '<small>' + txt(m.month.slice(0, 3)) + '</small>'; }).join("") +
          row("day", "☀️", a.day) + row("night", "🌙", a.night) +
        '</div></div>';
    }).join("");

    // One line of the table: a sun or moon, then a temperature for each month
    function row(time, icon, temps) {
      return '<span class="wx-when" role="img" aria-label="' + time + '">' + icon + '</span>' + temps.map(function (temp, i) {
        return '<span class="wx-cell" data-month="' + i + '" data-time="' + time + '" style="background:' + colourFor(temp) + ';color:' + inkFor(temp) + '">' + temp + '°</span>';
      }).join("");
    }

    return '<div class="wx" id="wx">' +
        '<div class="wx-tabs">' + tabs + '</div>' +
        '<div class="wx-scene">' +
          '<div class="wx-sky" aria-hidden="true"><i class="wx-stars"></i><i class="wx-sun"></i><i class="wx-fall"></i></div>' +
          (map ? '<div class="wx-switch">' +
            '<button type="button" data-time="day"><span aria-hidden="true">☀️</span> Day</button>' +
            '<button type="button" data-time="night"><span aria-hidden="true">🌙</span> Night</button></div>' : '') +
          '<div class="wx-now" aria-live="polite"><strong></strong><span></span></div>' +
          map + key +
        '</div>' +
        (map ? '<p class="wx-readout" aria-live="polite"></p>' : '') +
      '</div>' +
      '<h4>🌡️ Day and night temperatures</h4>' +
      (table && '<p class="wx-from">Average highs and lows from weather stations, 2015 to 2025</p>' + table || '<p>' + txt("TODO: Day and night temperatures") + '</p>') +
      '<h4>⚠️ Natural disasters and dangers</h4>' + drawSigns(d.disasters);
  };


  /* ---------- Tapping the months and the map */
  self.setUpWeather = function (d) {
    var box = document.getElementById("wx");
    if (!box) return;
    var months = d.months || [], areas = d.areas || [], month = 0, time = "day", chosen = null;
    var section = box.parentNode, readout = box.querySelector(".wx-readout");

    function each(what, job) { [].forEach.call(section.querySelectorAll(what), job); }

    function show() {
      var m = months[month];
      var scene = box.querySelector(".wx-scene");
      scene.setAttribute("data-sky", skyFor(m.note));
      scene.setAttribute("data-now", time);
      each(".wx-switch button", function (b) { b.setAttribute("aria-pressed", String(b.dataset.time === time)); });
      box.querySelector(".wx-now strong").textContent = m.month;
      box.querySelector(".wx-now span").innerHTML = txt(m.note);
      each(".wx-tab", function (b) { b.setAttribute("aria-pressed", String(+b.dataset.month === month)); });
      each(".wx-cell", function (c) { c.classList.toggle("now", +c.dataset.month === month && c.dataset.time === time); });
      each(".wx-land", function (p) {
        p.style.fill = colourFor(areas[p.dataset.area][time][month]);
        p.classList.toggle("chosen", +p.dataset.area === chosen);
      });
      each(".wx-label", function (g) {
        var a = areas[g.dataset.area];
        g.querySelector(".wx-temp").textContent = a[time][month] + "°";
        g.setAttribute("aria-label", a.name + ", " + time + " " + a[time][month] + " degrees");
        g.classList.toggle("chosen", +g.dataset.area === chosen);
      });
      if (!readout) return;
      var a = areas[chosen];
      readout.innerHTML = !a ? "Tap an area to see the places in it" :
        '<strong>' + txt(a.name) + '</strong>' + (a.places ? ': ' + txt(a.places) : '');
    }

    function tap(e) {
      var tab = e.target.closest(".wx-tab"), area = e.target.closest("[data-area]");
      var side = e.target.closest(".wx-switch button");
      if (tab) month = +tab.dataset.month;
      else if (side) time = side.dataset.time;
      else if (area) chosen = chosen === +area.dataset.area ? null : +area.dataset.area;
      else return;
      show();
    }
    box.addEventListener("click", tap);
    box.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && e.target.closest(".wx-label")) { e.preventDefault(); tap(e); }
    });

    // If she opens it during the trip, start on the month she is in
    var today = new Date().toLocaleString("en-GB", { month: "long" });
    months.forEach(function (m, i) { if (m.month === today) month = i; });
    if (months.length) show();
  };
})();
