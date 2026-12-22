/* =====================================================================
   COUNTRY PAGE TEMPLATE: the layout shared by all 7 countries.

   Change something here and it changes for every country at once.
   The words themselves live in data/<country>.js.

   The 9 sections are listed in SECTIONS below, in the order they appear.
   Each has a title, an icon, a little handwritten intro line, and a
   "draw" function that turns the data into what you see on screen.
   ===================================================================== */

(function () {

  /* ---------- Which country are we showing? -------------------------- */
  var id = new URLSearchParams(location.search).get("c");
  var index = COUNTRIES.findIndex(function (c) { return c.id === id; });
  var country = COUNTRIES[index];

  if (!country) {
    showError("Hmm, that country page doesn’t exist.");
    return;
  }

  document.body.classList.add("theme-" + country.id);
  document.title = country.name + " · Regan’s Asia";

  // Load this country's data file, then draw the page
  var script = document.createElement("script");
  script.src = "data/" + country.id + ".js";
  script.onload = function () {
    var data = REGAN_DATA[country.id];
    if (!data) {
      showError("There’s a typo in data/" + country.id + ".js, so this page can’t be shown. " +
                "Check for a missing comma or quote mark near your last change.");
      return;
    }
    drawPage(data);
  };
  script.onerror = function () {
    showError("Couldn’t load data/" + country.id + ".js.");
  };
  document.body.appendChild(script);


  /* ---------- The 9 sections (same order for every country) ---------- */
  var SECTIONS = [
    {
      key: "essentials", icon: "🧭", title: "The Essentials",
      intro: "The basics, before anything else.",
      draw: function (d) {
        var rows = [
          ["Capital", d.capital],
          ["Languages", d.languages],
          ["English speakers", d.englishSpeakers],
          ["Time from Ireland", d.timeZone],
          ["Currency", d.currency, "", d.currencyImage],
          ["Holidays & festivals", d.holidays],
          ["Side of the road", d.roadSide],
          ["Political situation", d.politics],
          ["Emergency number", d.emergency, "big phone"],
          ["Irish embassy number", d.embassy, "phone"],
          ["Main religions", d.religions]
        ];
        var top = d.imageTitle ? '<p class="img-title">' + txt(d.imageTitle) + '</p>' : '';
        return top + picture(d.image) + '<dl class="facts">' + rows.map(function (r) {
          var value = Array.isArray(r[1]) ? textOrList(r[1]) : txt(r[1]);
          if (/phone/.test(r[2])) value = callable(value);
          return '<div class="fact ' + (r[2] || "") + '"><dt>' + r[0] + '</dt><dd>' + value + picture(r[3]) + '</dd></div>';
        }).join("") + '</dl>';
      }
    },
    {
      key: "jail", icon: "🚔", title: "Stay Out of Jail",
      intro: "Rules that might surprise an Irish girl.",
      draw: function (d) {
        return (
          '<div class="rule-list banned"><h4>🚫 Common Banned Items</h4>' + textOrList(d.bannedItems) + '</div>' +
          '<div class="rule-list dont"><h4>✋ Do Not</h4>' + textOrList(d.doNot) + '</div>' +
          '<div class="rule-list do"><h4>✅ Do</h4>' + textOrList(d.pleaseDo) + '</div>'
        );
      }
    },
    {
      key: "wow", icon: "🙇", title: "Wow.",
      intro: "Culture and etiquette, so you fit right in.",
      draw: function (d) {
        return (
          '<h4>👗 What to wear</h4>' + textOrList(d.dress) +
          '<h4>👋 Saying hello</h4>' + textOrList(d.greetings) +
          '<h4>🥢 At the table</h4>' + textOrList(d.dining) +
          '<h4>🤝 Social norms</h4>' + textOrList(d.social)
        );
      }
    },
    {
      key: "gettingAround", icon: "🛺", title: "Getting Around",
      intro: "How to get from A to B.",
      draw: function (d) {
        var html =
          '<h4>🚆 Main ways to travel</h4>' + textOrList(d.transport) +
          '<h4>🚕 Taxi apps</h4>' + textOrList(d.taxiApps) +
          '<h4>🎟️ Paying for public transport</h4>' + textOrList(d.payment);
        if (d.mapsNote) html += '<h4>🗺️ Maps</h4>' + textOrList(d.mapsNote);
        return html;
      }
    },
    {
      key: "phrases", icon: "💬", title: "Befriending the Locals",
      intro: "Tap any phrase to show it big on screen.",
      draw: function (d, data) {
        var g = REGAN_DATA.general || {};
        var html = '<div class="warning">⚠️ ' + txt(g.phraseWarning) + '</div><div class="phrases">';
        (data.phrases || []).forEach(function (p, i) {
          html +=
            '<button class="phrase" type="button" data-phrase="' + i + '">' +
              '<span class="en">' + txt(p.english) + '</span>' +
              '<span class="local" lang="' + country.lang + '">' + txt(p.local) + '</span>' +
              '<span class="sound">' + txt(p.sound) + '</span>' +
            '</button>';
        });
        html += '</div>';
        var b = data.bonusPhrase;
        if (b) {
          html +=
            '<div class="bonus"><p class="bonus-label">Bonus round. Good luck figuring this one out!</p>' +
              '<button class="phrase" type="button" data-phrase="bonus">' +
                '<span class="local" lang="' + country.lang + '">' + txt(b.local) + '</span>' +
                '<span class="sound">' + txt(b.sound) + '</span>' +
              '</button>' +
            '</div>';
        }
        // Extra notes: only shown if the data file has some
        var notes = data.phraseNotes;
        if (notes && notes.length) {
          html += '<div class="phrase-notes"><h4>📝 Good to know</h4>' + textOrList(notes) + '</div>';
        }
        return html;
      }
    },
    {
      key: "weather", icon: "🌧️", title: "I Love Rain",
      intro: "Weather from February to June.",
      draw: function (d) {
        var months = (d.months || []).map(function (m) {
          return (
            '<div class="month">' +
              '<span class="month-name">' + txt(m.month) + '</span>' +
              '<span class="month-temp">' + txt(m.temp) + '</span>' +
              '<span class="month-note">' + txt(m.note) + '</span>' +
            '</div>'
          );
        }).join("");
        return (
          '<p>' + txt(d.summary) + '</p>' +
          '<div class="months">' + months + '</div>' +
          '<h4>🌪️ Natural disasters to watch for</h4>' + textOrList(d.disasters)
        );
      }
    },
    {
      key: "wildlife", icon: "🐍", title: "Looks Like Friend, Might Not Be",
      intro: "The top 5 creatures to keep an eye on.",
      draw: function (list) {
        return (list || []).map(function (a, i) {
          return (
            '<div class="animal">' +
              '<img src="' + attr(a.image || "images/placeholder.svg") + '" alt="">' +
              '<div class="animal-body">' +
                '<h4 class="animal-name"><span class="rank">' + (i + 1) + '</span>' + txt(a.name) + '</h4>' +
                '<dl>' +
                  '<dt>If you meet it</dt><dd>' + txt(a.whatToDo) + '</dd>' +
                  '<dt>Its weakness</dt><dd>' + txt(a.weakness) + '</dd>' +
                '</dl>' +
              '</div>' +
            '</div>'
          );
        }).join("");
      }
    },
    {
      key: "woman", icon: "👩", title: "Being a Woman",
      intro: "What to expect, and how safe it is.",
      draw: function (d) {
        var w = d.wps || {};
        var hasRank = typeof w.rank === "number";
        var hasScore = typeof w.score === "number";
        var rank = hasRank
          ? '#' + w.rank + ' <small>of ' + (w.outOf || 177) + ' countries</small>'
          : txt(w.rank);
        var meter = hasScore
          ? '<div class="meter"><span style="width:' + Math.max(0, Math.min(1, w.score)) * 100 + '%"></span></div>'
          : '';
        return (
          '<h4>💭 How women are seen</h4>' + textOrList(d.views) +
          '<h4>👚 What’s expected</h4>' + textOrList(d.expectations) +
          '<div class="wps">' +
            '<p class="wps-label">Women, Peace & Security Index ' + (w.edition && !/^TODO/.test(w.edition) ? txt(w.edition) : '') + '</p>' +
            '<div class="wps-rank">' + rank + '</div>' +
            meter +
            '<p class="wps-score">Score: ' + (hasScore ? w.score.toFixed(3) + ' out of 1 (higher is better)' : txt(w.score)) + '</p>' +
          '</div>'
        );
      }
    },
    {
      key: "tshirt", icon: "👕", title: "Put That on a Tshirt",
      intro: "One hidden gem that most tourists miss.",
      draw: function (d) {
        return (
          '<div class="tshirt" aria-hidden="true">' +
            '<svg viewBox="0 0 200 190"><path d="M62 14 L82 8 Q100 26 118 8 L138 14 L190 46 L168 86 L148 74 L148 184 L52 184 L52 74 L32 86 L10 46 Z" fill="var(--accent)" stroke="rgba(0,0,0,.25)" stroke-width="2"/></svg>' +
            '<div class="tshirt-print">' + txt(d.name) + '</div>' +
          '</div>' +
          (d.image ? '<img class="spot-img" src="' + attr(d.image) + '" alt="">' : '') +
          '<h4>📍 Where</h4>' + textOrList(d.where) +
          '<h4>✨ Why it’s so cool</h4>' + textOrList(d.why) +
          '<h4>🤫 Insider tip</h4>' + textOrList(d.tip)
        );
      }
    }
  ];


  /* ---------- Drawing the page --------------------------------------- */
  function drawPage(data) {
    // Header
    document.getElementById("hero").innerHTML =
      '<span class="hero-stop">Stop ' + (index + 1) + ' of ' + COUNTRIES.length + '</span>' +
      '<h1 class="hero-name">' + txt(country.name) + '</h1>' +
      '<p class="hero-local" lang="' + country.lang + '">' + txt(country.localName) + '</p>' +
      '<p class="hero-tag">' + txt(country.tagline) + '</p>';

    // The 9 fold-out sections
    document.getElementById("sections").innerHTML = SECTIONS.map(function (s, i) {
      var part = data[s.key] || {};
      var body;
      try {
        body = s.draw(part, data);
      } catch (e) {
        body = '<p class="todo">TODO: something in this section of the data file isn’t quite right.</p>';
      }
      return (
        '<details class="section" id="' + s.key + '">' +
          '<summary>' +
            '<span class="sec-icon" aria-hidden="true">' + s.icon + '</span>' +
            '<span class="sec-text">' +
              '<span class="sec-num">' + (i + 1) + ' of ' + SECTIONS.length + '</span>' +
              '<span class="sec-title">' + s.title + '</span>' +
            '</span>' +
            '<span class="sec-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '</summary>' +
          '<div class="sec-body">' +
            '<p class="sec-intro">' + s.intro + '</p>' +
            body +
          '</div>' +
        '</details>'
      );
    }).join("");

    setUpBottomBar();
    setUpOpenAll();
    setUpPhrases(data);
  }

  // Home button in the middle, previous / next country either side
  function setUpBottomBar() {
    var prev = COUNTRIES[index - 1];
    var next = COUNTRIES[index + 1];
    var html = '';
    html += prev
      ? '<a href="country.html?c=' + prev.id + '">‹ ' + txt(prev.name) + '</a>'
      : '<a href="index.html" aria-hidden="true" tabindex="-1" style="visibility:hidden"></a>';
    html += '<a class="home" href="index.html">⌂ Home</a>';
    html += next
      ? '<a href="country.html?c=' + next.id + '">' + txt(next.name) + ' ›</a>'
      : '<a href="index.html" aria-hidden="true" tabindex="-1" style="visibility:hidden"></a>';
    document.getElementById("bottom-bar").innerHTML = html;
  }

  // "Open all" / "Close all" button
  function setUpOpenAll() {
    var button = document.getElementById("toggle-all");
    var sections = document.querySelectorAll(".section");
    function anyClosed() {
      return Array.prototype.some.call(sections, function (s) { return !s.open; });
    }
    function updateLabel() { button.textContent = anyClosed() ? "Open all" : "Close all"; }
    button.onclick = function () {
      var open = anyClosed();
      sections.forEach(function (s) { s.open = open; });
      updateLabel();
    };
    sections.forEach(function (s) { s.addEventListener("toggle", updateLabel); });
    updateLabel();
  }

  // Tap a phrase -> show it full screen. Tap again -> close.
  function setUpPhrases(data) {
    var overlay = document.getElementById("big-phrase");
    document.getElementById("sections").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-phrase]");
      if (!btn) return;
      var which = btn.getAttribute("data-phrase");
      var p = which === "bonus" ? data.bonusPhrase : data.phrases[which];
      var local = document.getElementById("big-local");
      local.innerHTML = txt(p.local);
      local.setAttribute("lang", country.lang);
      document.getElementById("big-sound").innerHTML = txt(p.sound);
      overlay.hidden = false;
    });
    overlay.addEventListener("click", function () { overlay.hidden = true; });
  }

  /* ---------- Little helpers ----------------------------------------- */
  // Makes phone numbers tappable, so one tap starts a call
  function callable(html) {
    return html.replace(/\+?\d[\d ]+\d/g, function (number) {
      return '<a href="tel:' + number.replace(/ /g, "") + '">' + number + '</a>';
    });
  }

  // A picture from the data file. Leave its path as "" to show no picture.
  function picture(path) {
    return path ? '<img class="ess-img" src="' + attr(path) + '" alt="">' : '';
  }

  function attr(value) {
    return String(value).replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function showError(message) {
    document.getElementById("sections").innerHTML =
      '<div class="error-box"><p>' + message + '</p><p><a href="index.html">Back to the home page</a></p></div>';
    document.getElementById("toggle-all").hidden = true;
    document.getElementById("bottom-bar").innerHTML = '<a class="home" href="index.html">⌂ Home</a>';
  }
})();
