/* =====================================================================
   FOREIGN MEDIA: the country's top 5 songs of 2026, on a cassette tape.

   The Spotify button beside each song opens its album (that part needs
   the internet). The songs are in data/<country>.js, under "media".
   ===================================================================== */

function drawMedia(d, country) {

  // A cassette in the country's colours
  function tape() {
    function reel(x) {
      return '<g class="reel" style="transform-origin:' + x + 'px 92px"><circle cx="' + x + '" cy="92" r="15" fill="#fbf8ef"/>' +
        '<path d="M' + x + ' 79v7M' + x + ' 98v7M' + (x - 13) + ' 92h7M' + (x + 6) + ' 92h7" stroke="#20242c" stroke-width="4"/></g>';
    }
    return '<svg class="tape" viewBox="0 0 300 186" aria-hidden="true">' +
      '<rect x="4" y="4" width="292" height="178" rx="14" class="tape-shell"/>' +
      '<rect x="22" y="18" width="256" height="116" rx="8" fill="#fbf8ef"/>' +
      '<path d="M34 52H266" stroke="#13261e" stroke-width="1.5" opacity=".35"/>' +
      '<text x="150" y="46" text-anchor="middle" class="tape-title">' + txt(country.name) + ' 2026</text>' +
      '<path d="M22 64H278V120H22Z" class="tape-stripe"/><path d="M22 112H278V120H22Z" class="tape-stripe-2"/>' +
      '<rect x="74" y="70" width="152" height="44" rx="22" fill="#20242c"/>' +
      '<rect x="126" y="78" width="48" height="28" rx="4" fill="#3c4450"/><path d="M126 106V78h20q10 14 0 28Z" fill="#5b3a24"/>' +
      reel(98) + reel(202) +
      '<path d="M68 182L78 146H222L232 182Z" fill="#000" opacity=".22"/>' +
      '<g fill="#13261e"><circle cx="96" cy="167" r="5"/><circle cx="204" cy="167" r="5"/><circle cx="14" cy="14" r="3"/><circle cx="286" cy="14" r="3"/><circle cx="14" cy="172" r="3"/><circle cx="286" cy="172" r="3"/></g></svg>';
  }

  function song(s, i) {
    return '<li class="song"><span class="song-place">' + (i + 1) + '</span>' +
      '<span class="song-words"><span class="song-title" lang="' + (s.lang || country.lang) + '">' + txt(s.title) + '</span>' +
        (s.meaning ? '<span class="song-meaning">' + txt(s.meaning) + '</span>' : '') +
        '<span class="song-artist">' + txt(s.artist) + '</span></span>' +
      (s.link ? '<a class="song-link" href="' + txt(s.link) + '" target="_blank" rel="noopener" aria-label="Open ' + txt(s.meaning || s.title) + ' on Spotify"><img src="images/apps/spotify.jpg" alt=""></a>' : '') +
    '</li>';
  }

  return tape() +
    '<h4 class="chart-title">Top 5 songs</h4>' +
    '<ol class="chart">' + (d.songs || []).map(song).join("") + '</ol>' +
    '<p class="chart-from">' + txt(d.chart) + '</p>' +
    (d.note ? '<p class="chart-note">' + txt(d.note) + '</p>' : '');
}
