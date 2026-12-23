/* =====================================================================
   IRISH TIME: the little live clock at the top of the home page.

   It needs no internet: it takes the time from the phone's own clock and
   works out what that is in Ireland (summer time included).
   David's bedtime and the words are in data/general.js, under "irishTime".
   ===================================================================== */

(function () {
  var d = (REGAN_DATA.general || {}).irishTime || {};
  var box = document.getElementById("irish-time");
  var ireland = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Dublin", hourCycle: "h23",
    weekday: "long", hour: "numeric", minute: "numeric", second: "numeric"
  });

  var ticks = "";
  for (var i = 0; i < 12; i++) ticks += '<path d="M50 11v' + (i % 3 ? 4 : 8) + '" transform="rotate(' + i * 30 + ' 50 50)"/>';
  box.innerHTML =
    '<svg class="irish-clock" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="rim" cx="50" cy="50" r="46"/><g class="ticks">' + ticks + '</g>' +
      '<path class="hour" d="M50 50V29"/><path class="minute" d="M50 50V18"/>' +
      '<path class="second" d="M50 58V15"/><circle class="pin" cx="50" cy="50" r="4"/></svg>' +
    '<div><p class="irish-now"></p><p class="irish-david"></p></div>';

  function hand(name, degrees) {
    box.querySelector("." + name).setAttribute("transform", "rotate(" + degrees + " 50 50)");
  }

  // "8:30" becomes 510 (minutes since midnight)
  function minutes(time) {
    var part = String(time).split(":");
    return Number(part[0]) * 60 + Number(part[1] || 0);
  }

  function isAsleep(now) {
    var from = minutes(d.asleepFrom), until = minutes(d.asleepUntil);
    return from < until ? now >= from && now < until : now >= from || now < until;   // (the second one is for a bedtime before midnight)
  }

  // Only changes the words when they're different, so the page isn't redrawn every second
  function say(name, words) {
    var place = box.querySelector("." + name);
    if (place.dataset.words !== words) { place.dataset.words = words; place.innerHTML = txt(words); }
  }

  function tick() {
    var t = {};
    ireland.formatToParts(new Date()).forEach(function (part) { t[part.type] = part.value; });
    var h = Number(t.hour), m = Number(t.minute), s = Number(t.second);
    var asleep = isAsleep(h * 60 + m);

    hand("hour", h * 30 + m / 2);
    hand("minute", m * 6 + s / 10);
    hand("second", s * 6);
    say("irish-now", "**" + (h % 12 || 12) + ":" + (m < 10 ? "0" : "") + m + (h < 12 ? "am" : "pm") + "** " + t.weekday + " in Ireland");
    say("irish-david", asleep ? d.asleep : d.awake);
    box.classList.toggle("asleep", asleep);
  }

  tick();
  setInterval(tick, 1000);
  // Phones pause hidden apps, so catch up the moment she comes back
  document.addEventListener("visibilitychange", function () { if (!document.hidden) tick(); });
})();
