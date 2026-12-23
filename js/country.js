/* =====================================================================
   COUNTRY PAGE TEMPLATE: the layout shared by all 7 countries.

   Change something here and it changes for every country at once.
   The words themselves live in data/<country>.js.

   The 9 sections are listed in SECTIONS below, in the order they appear.
   Each has a little handwritten intro line, and a "draw" function that
   turns the data into what you see on screen. Their names and icons are
   in js/sections.js.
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
      key: "essentials",
      intro: "This is very simplified so check the other sections for specifics and details.",
      // This one has its own file: js/essentials.js
      draw: function (d) { return drawEssentials(d, country); }
    },
    {
      key: "jail",
      intro: "Regan please genuinely do not get imprisoned.",
      // This one has its own file: js/jail.js
      draw: function (d) { return drawJail(d, country); }
    },
    {
      key: "wow",
      intro: "Respect their culture - even the monk stuff.",
      // This one has its own file: js/wow.js
      draw: function (d) { return drawWow(d, country); }
    },
    {
      key: "gettingAround",
      intro: "You could just walk with your massive chunky backpack, but here's some alternatives.",
      // This one has its own file: js/getting-around.js
      draw: function (d) { return drawGettingAround(d); }
    },
    {
      key: "phrases",
      intro: "I wanted to include voice recordings of me saying these but time limited me.",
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
      key: "weather",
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
      key: "wildlife",
      intro: "These are no bueno.",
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
      key: "woman",
      intro: "I think the title says it all really. I want to clearly state that these are not my beliefs and I do not control the rules and norms of these Asian countries. It's just better to be prepared than not to be.",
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
          '<h4>👚 Additional challenges/benefits of being a woman here</h4>' + textOrList(d.expectations) +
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
      key: "tshirt",
      intro: "You can go here or not. I thought it sounded cool. Do your own research though just in case.",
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
      var name = SECTION_NAMES[s.key];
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
            sectionHeading(name, (i + 1) + ' of ' + SECTIONS.length) +
            '<span class="sec-chev" aria-hidden="true"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
          '</summary>' +
          '<div class="sec-body">' +
            '<p class="sec-intro">' + s.intro + '</p>' +
            body +
            '<a class="ask-link" href="request.html?c=' + country.id + '&s=' + s.key + '">Something wrong or missing here?</a>' +
          '</div>' +
        '</details>'
      );
    }).join("") + requestCard(country.id);

    setUpBottomBar();
    setUpOpenAll();
    setUpPhrases(data);
  }

  // The icon and title of a section, or a phone notification if it has a message
  function sectionHeading(name, number) {
    var icon = name.image ? '<img src="' + attr(name.image) + '" alt="">' : name.icon;
    var num = '<span class="sec-num">' + number + '</span>';
    var m = name.message;
    if (m) {
      return (
        '<span class="sec-text">' + num +
          '<span class="message">' +
            '<span class="message-photo" aria-hidden="true">' + icon +
              '<svg class="message-badge" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#2fae5b"/><path d="M5 6h14v10h-8l-4 3v-3H5z" fill="#fff"/></svg>' +
            '</span>' +
            '<span class="message-text">' +
              '<span class="message-top"><strong>' + txt(m.from) + '</strong><small><span>' + txt(m.app) + ' · </span>now</small></span>' +
              '<span class="message-words">' + txt(m.text) + '</span>' +
            '</span>' +
          '</span>' +
        '</span>'
      );
    }
    return (
      '<span class="sec-icon" aria-hidden="true">' + icon + '</span>' +
      '<span class="sec-text">' + num + '<span class="sec-title">' + name.title + '</span></span>'
    );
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
