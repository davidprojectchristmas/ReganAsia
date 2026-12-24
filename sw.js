/* =====================================================================
   SERVICE WORKER: saves the whole app on the phone so it works offline.

   >>> EVERY TIME YOU CHANGE ANYTHING, BUMP THE VERSION BELOW <<<
   (regan-asia-v1 -> regan-asia-v2 -> regan-asia-v3 ...)
   That's how Regan's phone knows there's something new to download.
   ===================================================================== */

var VERSION = "regan-asia-v40";

// Every file the app needs. If you add a new file (not a picture in a data
// file, those are found automatically), add its name to this list.
var CORE_FILES = [
  "./",
  "index.html",
  "country.html",
  "request.html",
  "manifest.json",
  "css/style.css",
  "js/countries.js",
  "js/common.js",
  "js/home.js",
  "js/map-shapes.js",
  "js/map.js",
  "js/irish-time.js",
  "js/present.js",
  "js/travel.js",
  "js/sections.js",
  "js/essentials.js",
  "js/jail.js",
  "js/wow.js",
  "js/getting-around.js",
  "js/phrases.js",
  "js/weather-shapes.js",
  "js/weather.js",
  "js/wildlife.js",
  "js/woman.js",
  "js/tshirt.js",
  "js/media.js",
  "js/country.js",
  "js/request.js",
  "data/general.js",
  "fonts/fraunces.woff2",
  "fonts/caveat.woff2",
  "images/placeholder.svg",
  "images/sections/essentials.svg",
  "images/sections/jail.svg",
  "images/sections/getting-around.svg",
  "images/sections/phrases.svg",
  "images/sections/weather.svg",
  "images/sections/woman.svg",
  "images/sections/tshirt.svg",
  "images/sections/media.svg",
  "images/apps/spotify.jpg",
  "images/sections/regan.jpg",
  "images/flags/thailand.svg",
  "images/flags/laos.svg",
  "images/flags/cambodia.svg",
  "images/flags/vietnam.svg",
  "images/flags/china.svg",
  "images/flags/south-korea.svg",
  "images/flags/japan.svg",
  "images/icons/apple-touch-icon.png",
  "images/icons/icon-192.png",
  "images/icons/icon-512.png"
];

/* ---------- Find the country data files and their pictures ------------
   This reads the same data files as the app, and collects every picture
   path it finds in them (wildlife photos, hidden-spot photos), so you
   never have to list pictures by hand. */
var DATA_FILES = [];
var PICTURES = [];
try {
  importScripts("js/countries.js");
  COUNTRIES.forEach(function (c) {
    var file = "data/" + c.id + ".js";
    DATA_FILES.push(file);
    try { importScripts(file); } catch (e) { /* a typo in one file shouldn't stop the others */ }
  });
  Object.keys(REGAN_DATA).forEach(function (key) {
    findPictures(REGAN_DATA[key]);
  });
} catch (e) {
  console.log("Could not read the data files:", e);
}

function findPictures(thing) {
  if (typeof thing === "string") {
    if (/^https?:/i.test(thing)) return;   // a link to a website, not one of our pictures
    if (/\.(jpe?g|png|webp|gif|svg|avif)$/i.test(thing) && PICTURES.indexOf(thing) === -1) PICTURES.push(thing);
  } else if (thing && typeof thing === "object") {
    Object.keys(thing).forEach(function (k) { findPictures(thing[k]); });
  }
}


/* ---------- Install: download and save everything --------------------- */
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(VERSION).then(function (cache) {
      // {cache: "reload"} makes sure we get the newest copy, not an old one.
      var fresh = function (url) { return new Request(url, { cache: "reload" }); };

      // The core files and data files must all download, or the install is retried later.
      var must = cache.addAll(CORE_FILES.concat(DATA_FILES).map(fresh));

      // Pictures are saved one by one, so a single missing picture can't break the app.
      var nice = Promise.all(PICTURES.map(function (url) {
        return cache.add(fresh(url)).catch(function () { console.log("Missing picture:", url); });
      }));

      return Promise.all([must, nice]);
    }).then(function () {
      return self.skipWaiting(); // use the new version straight away
    })
  );
});


/* ---------- Activate: delete old versions ----------------------------- */
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        if (name !== VERSION) return caches.delete(name);
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});


/* ---------- Fetch: answer from the saved copy first -------------------
   Offline-first: if the file is saved on the phone, use it (instant, and
   works with no signal). Otherwise try the internet, and save what comes
   back for next time. */
self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  if (new URL(request.url).origin !== self.location.origin) return;

  event.respondWith(
    // ignoreSearch: "country.html?c=japan" uses the saved "country.html"
    caches.match(request, { ignoreSearch: true }).then(function (saved) {
      if (saved) return saved;

      return fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(VERSION).then(function (cache) { cache.put(request, copy); });
        }
        return response;
      }).catch(function () {
        // No internet and not saved: for a page, show the home page instead.
        if (request.mode === "navigate") return caches.match("index.html");
      });
    })
  );
});
