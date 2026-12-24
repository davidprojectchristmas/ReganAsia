# Regan’s Asia

An offline pocket guide to Thailand, Laos, Cambodia, Vietnam, China, South Korea and Japan.
Once it's added to the iPhone Home Screen, it works with no internet.

## What's where

| Folder / file | What it is | Do you edit it? |
|---|---|---|
| `data/thailand.js` … `data/japan.js` | **All the words for each country** (one file per country) | ✅ Yes, this is where the content goes |
| `data/general.js` | Home page title, your handwritten note, the words on the present, David's bedtime, the fake phrase warning, the name of the request form | ✅ Yes |
| `js/countries.js` | The list of countries in travel order, with local names and taglines | Only to change taglines |
| `images/essentials/` | Put the opening picture and currency picture for each country here | ✅ Add photos |
| `images/wildlife/` | Put animal photos here (about 600px wide, `.jpg` or `.webp`) | ✅ Add photos |
| `sw.js` | Makes it work offline. **Bump the version every time you change anything.** | Only the version line |
| `index.html` | Home page | No |
| `js/map.js` + `js/map-shapes.js` | The map on the home page | No |
| `js/present.js` | The present she unwraps the first time | No |
| `js/irish-time.js` | The live Irish clock on the home page | No |
| `js/travel.js` | The plane animation between pages | Only to change its speed |
| `country.html` + `js/country.js` | The one shared template for all 7 country pages | Only to change the design |
| `js/essentials.js` | Draws The Essentials as a scrapbook | Only to change the design |
| `js/sections.js` | The names and icons of the 10 sections (pictures are in `images/sections/`) | Only to rename a section or change its icon |
| `request.html` + `js/request.js` | The request form Regan uses to ask for changes | Only to change its questions |
| `js/jail.js` | Draws Stay Out of Jail | Only to change the design |
| `js/wow.js` | Draws Wow. | Only to change the design |
| `js/getting-around.js` | Draws Getting Around | Only to change the design |
| `js/phrases.js` | Draws Befriending the Locals | Only to change the design |
| `js/weather.js` | Draws I Love Rain | Only to change the design |
| `js/weather-shapes.js` | The map outlines in I Love Rain | Never |
| `js/wildlife.js` | Draws Looks Like Friend, Might Not Be | Only to change the design |
| `js/woman.js` | Draws Being a Woman | Only to change the design |
| `js/tshirt.js` | Draws Put That on a Tshirt | Only to change the design |
| `js/media.js` | Draws Foreign Media | Only to change the design |
| `css/style.css` | All the colours and styling, including each country's theme | Only to change the design |
| `fonts/`, `images/icons/` | Fonts and the app icon | No |

## Filling in content

1. Open a country's data file, e.g. `data/japan.js`.
2. Replace each `"TODO: ..."` with real text. Keep the quote marks and commas.
3. Anything that still starts with `TODO` shows up in the app with a **dashed yellow outline**,
   so you can see at a glance what's left.
4. If a page ever says *"There's a typo in data/xxx.js"*, there's a missing comma or quote mark
   near your last change.

**Taxi app buttons:** under the app's name in `taxiApps`, add its logo and its App Store link as notes, e.g.
`"Grab", ["Most reliable", "images/apps/grab.jpg", "https://apps.apple.com/app/id647268330"]`.
Tapping the logo opens the App Store.

**Photos:** put the photo in `images/wildlife/`, then write its path in the data file, e.g.
`image: "images/wildlife/japan-hornet.jpg"`. It's saved for offline use automatically.

## Every time you make a change

Open `sw.js` and bump the version number on this line:

```js
var VERSION = "regan-asia-v1";   // -> "regan-asia-v2", then "regan-asia-v3", ...
```

That tells Regan's phone there's something new to download. The next time she opens the app with
internet, a message pops up saying new things were added. (The home page footer shows which
version her phone has saved.)

## Putting it live (GitHub Pages)

1. On GitHub, go to the repository → **Settings** → **Pages**.
2. Under *Build and deployment*, choose **Deploy from a branch**, branch **main**, folder **/ (root)**, then **Save**.
3. After a minute or two the site is live at `https://<your-username>.github.io/ReganAsia/`.

## Installing on Regan's iPhone

1. Open the link above in **Safari** (it must be Safari).
2. Tap the **Share** button → **Add to Home Screen** → **Add**.
3. Open it once from the Home Screen while on Wi-Fi and wait a few seconds. Everything gets saved to the phone then.
4. From then on it works in airplane mode. 🎉

**The present:** it shows when the app is opened from the Home Screen, until someone taps it and then
taps the button on the card. So if you set the app up for her, **don't tap the present**. Just close the
app, and it will still be wrapped when she opens it. To see it yourself, add `?present` to the web address:
`https://<your-username>.github.io/ReganAsia/index.html?present`
