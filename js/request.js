/* =====================================================================
   THE REQUEST FORM: turns Regan's answers into a text message and opens
   the iPhone's share menu, so she can send it with WhatsApp, Messages,
   email or anything else.

   The website never sends anything by itself, and it can't tell whether
   a message was really sent. That's why the form is never cleared
   automatically.

   The questions are in request.html. The form's name is in data/general.js.
   Countries come from js/countries.js and sections from js/sections.js.
   ===================================================================== */

(function () {

  /* ---------- The answers she can choose from ------------------------ */
  var NEW_COUNTRY = "A new country";
  var NEXT_PLACE = "Before I get to the next place";

  var TYPES = [
    "Add something new",
    "Change or update something",
    "Something's wrong",
    "Remove something",
    "Something's broken in the app"
  ];
  var PLACES = COUNTRIES.map(function (c) { return c.name; }).concat(["All countries", NEW_COUNTRY]);
  var SECTIONS = Object.keys(SECTION_NAMES).map(function (key) { return SECTION_NAMES[key].title; })
    .concat(["Something completely new", "Not sure"]);
  var NEEDED = ["Whenever", NEXT_PLACE, "ASAP"];

  var MONTHS = ["January", "February", "March", "April", "May", "June", "July",
                "August", "September", "October", "November", "December"];

  function byId(id) { return document.getElementById(id); }
  var title = (REGAN_DATA.general || {}).requestTitle || "Request form";
  var requestBox = byId("request-text");


  /* ---------- Drawing the page --------------------------------------- */
  byId("form-title").innerHTML = txt(title);
  document.title = title + " · Regan’s Asia";

  // "radio" lets her choose one answer, "checkbox" lets her choose several
  function drawChoices(boxId, name, kind, answers, picture) {
    byId(boxId).innerHTML = answers.map(function (answer) {
      return '<label class="choice">' +
        '<input type="' + kind + '" name="' + name + '" value="' + txt(answer) + '">' +
        '<span class="tick" aria-hidden="true"></span>' +
        (picture ? picture(answer) : '') +
        '<span>' + txt(answer) + '</span>' +
      '</label>';
    }).join("");
  }

  drawChoices("type-choices", "type", "radio", TYPES);
  drawChoices("country-choices", "country", "radio", PLACES, function (name) {
    var c = COUNTRIES.find(function (c) { return c.name === name; });
    return c ? '<img src="images/flags/' + c.id + '.svg" alt="">' :
      '<span class="globe" aria-hidden="true">' + (name === NEW_COUNTRY ? "✈️" : "🌏") + '</span>';
  });
  drawChoices("section-choices", "section", "checkbox", SECTIONS);
  drawChoices("needed-choices", "needed", "radio", NEEDED);


  /* ---------- Reading and filling in the form ------------------------ */
  function inputs(name) {
    return Array.prototype.slice.call(document.getElementsByName(name));
  }
  function chosen(name) {
    return inputs(name).filter(function (i) { return i.checked; }).map(function (i) { return i.value; });
  }
  function choose(name, answers) {
    inputs(name).forEach(function (i) { i.checked = (answers || []).indexOf(i.value) !== -1; });
  }

  function readForm() {
    return {
      type: chosen("type"),
      country: chosen("country"),
      section: chosen("section"),
      needed: chosen("needed"),
      newCountry: byId("new-country").value,
      request: requestBox.value,
      link: byId("link").value,
      date: byId("date").value
    };
  }

  function fillForm(a) {
    choose("type", a.type);
    choose("country", a.country);
    choose("section", a.section);
    choose("needed", a.needed);
    byId("new-country").value = a.newCountry || "";
    requestBox.value = a.request || "";
    byId("link").value = a.link || "";
    byId("date").value = a.date || "";
    showExtras();
  }

  // The country name box and the date only appear when they're needed
  function showExtras() {
    byId("new-country-box").hidden = chosen("country")[0] !== NEW_COUNTRY;
    byId("date-box").hidden = chosen("needed")[0] !== NEXT_PLACE;
  }


  /* ---------- Saving her answers on the phone ------------------------ */
  // If saving isn't possible, the form still works, it just won't remember.
  var SAVED_AS = "regan-request";

  function save() {
    try { localStorage.setItem(SAVED_AS, JSON.stringify(readForm())); } catch (e) { /* carry on */ }
  }
  function loadSaved() {
    try { return JSON.parse(localStorage.getItem(SAVED_AS)) || {}; } catch (e) { return {}; }
  }

  function somethingChanged() {
    showExtras();
    save();
    if (requestBox.value.trim()) showError("");
    byId("copy-box").hidden = true;       // that message would now be out of date
    byId("status").textContent = "";
  }
  byId("form").addEventListener("input", function (e) {
    if (e.target.id !== "message") somethingChanged();
  });
  byId("form").addEventListener("submit", function (e) { e.preventDefault(); });


  /* ---------- Opening the form --------------------------------------- */
  // "request.html?c=vietnam&s=weather" means she came from that country and section
  var address = new URLSearchParams(location.search);
  var from = COUNTRIES.find(function (c) { return c.id === address.get("c"); });
  var fromSection = SECTION_NAMES[address.get("s")];

  function fillFromPage() {
    if (!from) return;
    choose("country", [from.name]);
    choose("section", fromSection ? [fromSection.title] : []);
    showExtras();
    save();
  }

  fillForm(loadSaved());

  // Only the first time this page opens, so reloading never undoes her changes
  if (from && !(history.state && history.state.filledIn)) {
    var old = readForm();
    var samePlace = old.country[0] === from.name &&
      (!fromSection || old.section.indexOf(fromSection.title) !== -1);
    if (!old.request.trim()) {
      fillFromPage();
    } else if (!samePlace) {
      // Don't mix a request she already wrote with a different country
      var here = from.name + (fromSection ? ", " + fromSection.title : "");
      byId("old-request-text").textContent = "Your last request is still here" +
        (old.country[0] ? " (" + old.country[0] + ")" : "") + ". You can finish it, or start a new one.";
      byId("start-new").textContent = "Start a new one for " + here;
      byId("old-request").hidden = false;
    }
    try { history.replaceState({ filledIn: true }, ""); } catch (e) { /* carry on */ }
  }

  byId("bottom-bar").innerHTML =
    (from ? '<a href="country.html?c=' + from.id + '">‹ ' + txt(from.name) + '</a>' : '') +
    '<a class="home" href="index.html">⌂ Home</a>';


  /* ---------- Writing the message ------------------------------------ */
  function niceDate(year, month, day) { return day + " " + MONTHS[month - 1] + " " + year; }

  function writeMessage() {
    var a = readForm();
    var now = new Date();

    var country = a.country[0] || "Not given";
    if (country === NEW_COUNTRY) country = "New country - " + (a.newCountry.trim() || "Not given");

    var needed = a.needed[0] || "Not given";
    if (needed === NEXT_PLACE) {
      var d = a.date.split("-").map(Number);       // "2027-03-20"
      needed = a.date ? "Before " + niceDate(d[0], d[1], d[2]) : "Before the next place";
    }

    return [
      "Request from Regan, " + niceDate(now.getFullYear(), now.getMonth() + 1, now.getDate()),
      "Type: " + (a.type[0] || "Not given"),
      "Country: " + country,
      "Section: " + (a.section.join("; ") || "Not given"),
      "Request: " + a.request.trim(),
      "Link: " + (a.link.trim() || "none"),
      "Needed: " + needed
    ].join("\n");
  }


  /* ---------- Sending it --------------------------------------------- */
  byId("send").addEventListener("click", function () {
    byId("status").textContent = "";
    byId("copy-box").hidden = true;

    if (!requestBox.value.trim()) {
      showError("You forgot the most important bit. Tell me what you’d like!");
      requestBox.focus({ preventScroll: true });
      requestBox.scrollIntoView({ block: "center" });
      return;
    }

    var message = writeMessage();
    if (!navigator.share) { showCopy(message); return; }

    // This has to happen straight from her tap, or the iPhone blocks it
    try {
      navigator.share({ text: message }).then(function () {
        byId("status").textContent = "Once it’s sent, tap Clear form so it’s ready for next time.";
      }).catch(function (problem) {
        // "AbortError" just means she closed the menu, which is fine
        if (!problem || problem.name !== "AbortError") showCopy(message);
      });
    } catch (e) { showCopy(message); }
  });

  function showError(words) {
    byId("request-error").textContent = words;
    if (words) requestBox.setAttribute("aria-invalid", "true");
    else requestBox.removeAttribute("aria-invalid");
  }

  function showCopy(message) {
    byId("message").value = message;
    byId("copy").textContent = "Copy message";
    byId("copy-box").hidden = false;
    byId("copy-box").scrollIntoView({ block: "center" });
  }

  byId("copy").addEventListener("click", function () {
    var box = byId("message");
    function done() { byId("copy").textContent = "✓ Copied"; }
    function oldWay() {          // for when the phone doesn't allow the modern way
      box.focus();
      box.setSelectionRange(0, box.value.length);
      var worked = false;
      try { worked = document.execCommand("copy"); } catch (e) { /* handled below */ }
      if (worked) done();
      else byId("copy").textContent = "Press and hold the message to copy it";
    }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(box.value).then(done, oldWay);
    else oldWay();
  });


  /* ---------- Clearing it -------------------------------------------- */
  function clearForm() {
    if (!confirm("Clear everything you’ve written in this form?")) return false;
    fillForm({});
    somethingChanged();
    showError("");
    byId("old-request").hidden = true;
    return true;
  }
  byId("clear").addEventListener("click", function () {
    if (clearForm()) window.scrollTo(0, 0);
  });
  byId("start-new").addEventListener("click", function () {
    if (clearForm()) fillFromPage();
  });
})();
