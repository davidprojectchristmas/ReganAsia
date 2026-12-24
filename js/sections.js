/* =====================================================================
   SECTION NAMES: the 10 sections, in the order they appear.

   Used by the country pages and by the request form, so changing a name
   here changes it in both places. (The handwritten line under each title
   and the layout are in js/country.js.)

   icon      an emoji
   image     a picture to use instead of the emoji
   message   shows the heading as a phone notification instead
   (New pictures also need adding to the list in sw.js.)
   ===================================================================== */

var SECTION_NAMES = {
  essentials:    { image: "images/sections/essentials.svg", title: "The Essentials" },
  jail:          { image: "images/sections/jail.svg", title: "Stay Out of Jail" },
  wow:           { image: "images/sections/regan.jpg", title: "Wow.",
                   message: { from: "Regan", app: "WhatsApp", text: "Wow" } },
  gettingAround: { image: "images/sections/getting-around.svg", title: "Getting Around" },
  phrases:       { image: "images/sections/phrases.svg", title: "Befriending the Locals" },
  weather:       { image: "images/sections/weather.svg", title: "I Love Rain" },
  wildlife:      { icon: "🕷️", title: "Looks Like Friend, Might Not Be" },
  woman:         { image: "images/sections/woman.svg", title: "Being a Woman" },
  tshirt:        { image: "images/sections/tshirt.svg", title: "Put That on a Tshirt" },
  media:         { image: "images/sections/media.svg", title: "Foreign Media" }
};
