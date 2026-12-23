/* =====================================================================
   LOOKS LIKE FRIEND, MIGHT NOT BE: each animal sends a friend request.

   The words are in data/<country>.js, under "wildlife". Without a photo,
   the animal's emoji fills the space until one is added.
   ===================================================================== */

(function () {
  // "Photo: name, licence", needed for some of the photos
  function creditLine(c) {
    if (!c) return "";
    return '<p class="friend-credit">Photo: <a href="' + txt(c.link) + '" target="_blank" rel="noopener">' + txt(c.by) + '</a>, ' +
      '<a href="' + txt(c.licenceLink) + '" target="_blank" rel="noopener">' + txt(c.licence) + '</a> (cropped)</p>';
  }

  self.drawWildlife = function (list) {
    return '<div class="friends">' + (list || []).map(function (a) {
      var photo = a.image
        ? '<img class="friend-photo" src="' + txt(a.image) + '" alt="' + txt(a.name) + '">'
        : '<div class="friend-photo friend-emoji" aria-hidden="true">' + txt(a.emoji || "🐾") + '</div>';
      return '<article class="friend">' + photo +
        '<div class="friend-body">' +
          '<p class="friend-label">Friend request</p>' +
          '<h4>' + txt(a.name) + '</h4>' +
          '<div class="friend-answer">' +
            '<button type="button" data-reply="' + txt(a.accept || "Absolutely not.") + '">Accept</button>' +
            '<button type="button" data-reply="Correct answer.">Decline</button>' +
          '</div>' +
          '<p class="friend-reply" aria-live="polite"></p>' +
          '<dl>' +
            '<div><dt>📍 Hangs around</dt><dd>' + txt(a.where) + '</dd></div>' +
            '<div><dt>👀 If you meet it</dt><dd>' + txt(a.whatToDo) + '</dd></div>' +
            '<div class="friend-weak"><dt>💪 Its weakness</dt><dd>' + txt(a.weakness) + '</dd></div>' +
            '<div class="friend-hurt"><dt>🩹 If it gets you</dt><dd>' + txt(a.ifItGetsYou) + '</dd></div>' +
          '</dl>' + creditLine(a.credit) +
        '</div></article>';
    }).join("") + '</div>';
  };

  // Accept or Decline: shows the reply, and marks the button she pressed
  document.addEventListener("click", function (e) {
    var button = e.target.closest && e.target.closest(".friend-answer button");
    if (!button) return;
    var card = button.closest(".friend");
    card.querySelectorAll(".friend-answer button").forEach(function (b) {
      b.setAttribute("aria-pressed", b === button);
    });
    card.querySelector(".friend-reply").textContent = button.getAttribute("data-reply");
  });
})();
