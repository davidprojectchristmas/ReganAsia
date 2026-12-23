/* =====================================================================
   SECTION NAMES: the 9 sections, in the order they appear.

   Used by the country pages and by the request form, so changing a name
   here changes it in both places. (The handwritten line under each title
   and the layout are in js/country.js.)

   icon      an emoji
   image     a picture to use instead of the emoji
   message   shows the heading as a phone notification instead
   (New pictures also need adding to the list in sw.js.)
   ===================================================================== */

var SECTION_NAMES = {
  essentials:    { icon: "🧭", title: "The Essentials" },
  jail:          { image: "images/sections/jail.svg", title: "Stay Out of Jail" },
  wow:           { image: "images/sections/regan.jpg", title: "Wow.",
                   message: { from: "Regan", app: "WhatsApp", text: "Wow" } },
  gettingAround: { icon: "🛺", title: "Getting Around" },
  phrases:       { icon: "💬", title: "Befriending the Locals" },
  weather:       { icon: "🌧️", title: "I Love Rain" },
  wildlife:      { icon: "🕷️", title: "Looks Like Friend, Might Not Be" },
  woman:         { icon: "👩", title: "Being a Woman" },
  tshirt:        { icon: "👕", title: "Put That on a Tshirt" }
};
