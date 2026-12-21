/* =====================================================================
   THE TRIP: the 7 countries, in travel order.

   - "id" must match the data file name: id "thailand" -> data/thailand.js
     and the colour theme in css/style.css (".theme-thailand").
   - "lang" tells the phone which language the local text is in, so it
     picks the right font (this matters for Chinese vs Japanese).
   - "tagline" is the handwritten line at the top of the country's page.
     Change it to anything you like.
   - The flag on each home page button is images/flags/<id>.svg.
   ===================================================================== */

// A shared box that every data file puts its content into.
// ("self" works both in the web page and in the offline service worker.)
self.REGAN_DATA = self.REGAN_DATA || {};

self.COUNTRIES = [
  { id: "thailand",    name: "Thailand",    localName: "ประเทศไทย", lang: "th",    tagline: "Temples, tuk-tuks & mango sticky rice" },
  { id: "laos",        name: "Laos",        localName: "ລາວ",        lang: "lo",    tagline: "Slow boats down the Mekong" },
  { id: "cambodia",    name: "Cambodia",    localName: "កម្ពុជា",     lang: "km",    tagline: "Sunrise over ancient stone" },
  { id: "vietnam",     name: "Vietnam",     localName: "Việt Nam",   lang: "vi",    tagline: "Lanterns, motorbikes & phở" },
  { id: "china",       name: "China",       localName: "中国",        lang: "zh-CN", tagline: "Mountains, dumplings & dragons" },
  { id: "south-korea", name: "South Korea", localName: "대한민국",     lang: "ko",    tagline: "Palaces, BBQ & neon nights" },
  { id: "japan",       name: "Japan",       localName: "日本",        lang: "ja",    tagline: "Cherry blossoms & bullet trains" }
];
