/* =====================================================================
   LOOKS LIKE FRIEND, MIGHT NOT BE: a card for each animal.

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
          '<h4>' + txt(a.name) + '</h4>' +
          '<dl>' +
            '<div><dt>📍 Hangs around</dt><dd>' + txt(a.where) + '</dd></div>' +
            '<div><dt>👀 If you meet it</dt><dd>' + txt(a.whatToDo) + '</dd></div>' +
            '<div class="friend-weak"><dt>💪 Its weakness</dt><dd>' + txt(a.weakness) + '</dd></div>' +
            '<div class="friend-hurt"><dt>🩹 If it gets you</dt><dd>' + txt(a.ifItGetsYou) + '</dd></div>' +
          '</dl>' + creditLine(a.credit) +
        '</div></article>';
    }).join("") + '</div>';
  };
})();
