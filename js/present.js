/* =====================================================================
   THE PRESENT: a wrapped present that covers the home page the first time
   the app is opened from the Home Screen. Tap it and it opens.

   - It only shows in the installed app, not in Safari.
   - It counts as opened once the button on the card is tapped. Until then
     it comes back every time, so you can set the app up on the phone and
     leave the present wrapped.
   - To see it yourself any time, add ?present to the end of the web address.

   The words on the card are in data/general.js, under "present".
   ===================================================================== */

(function () {
  var root = document.documentElement;
  var preview = /[?&]present\b/.test(location.search);
  var installed = navigator.standalone === true || window.matchMedia("(display-mode: standalone)").matches;
  var opened = true;
  try { opened = localStorage.getItem("present-opened") === "yes"; } catch (e) { /* can't remember it, so don't show it */ }
  if (!preview && (!installed || opened)) return;

  var calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var PLANE = "M22 12c0-.9-.9-1.6-2-1.6h-5L9.6 2H7.4l2.7 8.4H5.2L3.4 8H1.8l1.1 4-1.1 4h1.6l1.8-2.4h4.9L7.4 22h2.2l5.4-8.4h5c1.1 0 2-.7 2-1.6z";

  var DRAWING =
    '<svg viewBox="0 0 300 330" aria-hidden="true">' +
      '<defs><pattern id="wrapping" width="52" height="52" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">' +
        '<path d="' + PLANE + '" fill="#d9b25a" opacity=".75" transform="translate(4 4) scale(.8)"/>' +
        '<circle cx="39" cy="13" r="2" fill="#8cc0a4"/><circle cx="13" cy="39" r="2" fill="#8cc0a4"/>' +
        '<path d="' + PLANE + '" fill="#8cc0a4" opacity=".6" transform="translate(30 30) scale(.8)"/></pattern></defs>' +
      '<ellipse cx="150" cy="313" rx="128" ry="12" fill="#000" opacity=".35"/>' +
      '<g><path d="M42 150H258V304q0 8-8 8H50q-8 0-8-8Z" fill="#15523a"/><path d="M42 150H258V304q0 8-8 8H50q-8 0-8-8Z" fill="url(#wrapping)"/>' +
        '<path d="M130 150h40v162h-40Z" fill="#d9b25a"/><path d="M130 150h7v162h-7ZM163 150h7v162h-7Z" fill="#b98f36"/>' +
        '<path d="M42 150H258V172H42Z" fill="#000" opacity=".28"/></g>' +
      '<g class="lid"><path d="M34 112H266q6 0 6 6V154q0 6-6 6H34q-6 0-6-6V118q0-6 6-6Z" fill="#1d6a4b"/><path d="M34 112H266q6 0 6 6V154q0 6-6 6H34q-6 0-6-6V118q0-6 6-6Z" fill="url(#wrapping)"/>' +
        '<path d="M128 112h44v48h-44Z" fill="#e3c06c"/><path d="M128 112h7v48h-7ZM165 112h7v48h-7Z" fill="#b98f36"/>' +
        '<path d="M146 104Q120 128 96 146L90 130 74 132Q112 108 146 92ZM154 104Q180 128 204 146L210 130 226 132Q188 108 154 92Z" fill="#c79c40"/>' +
        '<path d="M150 98C118 40 60 30 58 66 57 98 112 108 150 98ZM150 98C182 40 240 30 242 66 243 98 188 108 150 98Z" fill="#e3c06c"/>' +
        '<path d="M144 95C118 62 80 52 78 70 78 88 116 98 144 95ZM156 95C182 62 220 52 222 70 222 88 184 98 156 95Z" fill="#a97f2c"/>' +
        '<rect x="134" y="80" width="32" height="32" rx="10" fill="#f0d389"/>' +
        '<g class="gift-tag"><path d="M160 106Q186 122 196 148" fill="none" stroke="#f6f1e4" stroke-width="2"/>' +
          '<g transform="rotate(9 196 148)"><path d="M186 150l12-12H284q5 0 5 5V175q0 5-5 5H198l-12-12Z" fill="#fbf8ef"/><circle cx="197" cy="159" r="4" fill="#b98f36"/>' +
          '<text x="244" y="167" text-anchor="middle" class="gift-name"></text></g></g></g>' +
    '</svg>';

  // Bits of gold, green and cream that fly out when it opens
  function confetti() {
    var html = "";
    for (var i = 0; i < 44; i++) {
      var turn = Math.random() * Math.PI * 2, far = 90 + Math.random() * 190;
      html += '<i style="--x:' + Math.round(Math.cos(turn) * far) + 'px;--y:' + Math.round(Math.sin(turn) * far - 150) + 'px;' +
        '--turn:' + Math.round(Math.random() * 900 - 450) + 'deg;background:' + ["#d9b25a", "#f0d389", "#8cc0a4", "#f6f1e4", "#2f7d5b"][i % 5] + '"></i>';
    }
    return html;
  }

  var cover = document.createElement("div");
  cover.className = "present";
  cover.setAttribute("role", "dialog");
  cover.setAttribute("aria-label", "A present");
  cover.innerHTML =
    '<div class="present-flags" aria-hidden="true"></div>' +
    '<button class="present-box" type="button" aria-label="Open your present">' + DRAWING + '<span class="present-bits">' + confetti() + '</span></button>' +
    '<p class="present-hint">Tap to open</p>' +
    '<div class="present-card" hidden><div class="present-words"></div><button class="present-go" type="button"></button></div>';
  root.classList.add("has-present");
  root.appendChild(cover);

  // The words and flags go in once the data files have been read
  document.addEventListener("DOMContentLoaded", function () {
    var g = REGAN_DATA.general || {}, p = g.present || {};
    cover.querySelector(".gift-name").textContent = p.tag || "";
    cover.querySelector(".present-words").innerHTML = "<p>" + txt(p.message || g.note) + '</p><p class="sign">' + txt(g.signOff) + "</p>";
    cover.querySelector(".present-go").textContent = p.button || "Open";
    cover.querySelector(".present-flags").innerHTML = COUNTRIES.map(function (c, i) {
      var middle = i - (COUNTRIES.length - 1) / 2;    // the string of flags hangs lowest in the middle
      return '<img src="images/flags/' + c.id + '.svg" alt="" style="--i:' + middle + ';--drop:' + (9 - middle * middle) + '">';
    }).join("");
    document.body.inert = true;                       // nothing behind the present can be tapped
  });

  cover.querySelector(".present-box").addEventListener("click", function () {
    if (cover.classList.contains("opening")) return;
    cover.classList.add("opening");                   // the wobble, then the lid flies off (see css/style.css)
    setTimeout(function () {
      cover.classList.add("open");
      var card = cover.querySelector(".present-card");
      card.hidden = false;
      cover.querySelector(".present-go").focus({ preventScroll: true });
    }, calm ? 0 : 1900);
  });

  cover.querySelector(".present-go").addEventListener("click", function () {
    try { if (!preview) localStorage.setItem("present-opened", "yes"); } catch (e) { /* carry on */ }
    document.body.inert = false;
    root.classList.remove("has-present");
    cover.classList.add("gone");
    setTimeout(function () { cover.remove(); }, calm ? 0 : 500);
  });
})();
