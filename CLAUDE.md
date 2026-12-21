# ReganAsia: offline travel guide (Christmas present)

## What this is
A Progressive Web App (PWA) travel guide, made as a Christmas present for my girlfriend Regan.
She is travelling across East and Southeast Asia for about 4 months (roughly February to June).
She has an iPhone. The app must work **fully offline** once installed to her Home Screen from Safari.

## About me (the builder)
- I have only a tiny bit of coding experience. Explain things simply and keep the code easy to follow.
- I have no Apple devices, so I can't test on an iPhone myself.
- No build tools or frameworks unless really needed: plain HTML, CSS and JavaScript is preferred.

## Hosting
- GitHub Pages from this repo (public), branch `main`.
- All file paths must be relative so the site works from `username.github.io/ReganAsia/`.

## Offline requirements
- `manifest.json` (name, icons, theme colour, `display: standalone`).
- Service worker (`sw.js`) that pre-caches every page, stylesheet, script, font and image.
- A version string in `sw.js` (e.g. `regan-asia-v1`). Bump it on every update so her phone fetches the new files, and delete old caches.
- No external links for important content, no CDN fonts or scripts. Everything must be inside the repo.
- Images: compressed (around 600px wide, WebP or JPEG). Every image must be in the cache list.
- Include the Apple-specific meta tags and an apple-touch-icon for iPhone.

## Design
- Mobile-first, one-handed use, large tap targets, very readable.
- Her favourite colour is **dark green**: use it as the main colour of the app.
- Make it feel unique and personal, not like a template.
- **Each country gets its own visual theme** (accent colours, patterns, styled button on the home screen), while keeping the dark green identity throughout.
- One shared template for country pages, so design changes apply to all countries at once.

## Countries (in travel order)
1. Thailand
2. Laos
3. Cambodia
4. Vietnam
5. China
6. South Korea
7. Japan

## Sections on every country page (same order for every country)
1. **The Essentials**: capital, languages, time zone from Ireland, currency, local holidays/festivals, side of road, current political situation, emergency number, dominant religions.
2. **Stay Out of Jail**: rules and restrictions an Irish person might not know. Three lists: "Common Banned Items", "Do Not", "Do". (She doesn't smoke, won't drink outside, and won't buy cannabis, so skip those rules.)
3. **Wow.**: culture and etiquette: dress rules, greeting customs, dining etiquette, social norms.
4. **Getting Around**: transport, as short key bullet points in the same format for each country: main forms of transport, taxi apps, public transport payment, and for China, the Google Maps issue. General and country-level (exact cities and flights aren't known).
5. **Befriending the Locals**: language and phrases. Opens with a (fake) warning that one of the phrases is wrong and means something very offensive. All translations are actually correct.
   - Main phrases, translated for every country: hi, bye, thank you, please, one, two, three, no, yes, help, "I am Irish", "My name is Regan", water, sorry, "how much", "where is the toilet". Show English, local script and phonetic pronunciation.
   - Bonus phrases, one per country (chosen by which is easiest to translate in that language), shown with **no English**, only local script and phonetics: "My hair is black", "Where can I buy a banana", "I love Liverpool", "I promise I am not racist", "It's my birthday today", "Is that your real name?", "I'm confused".
6. **I Love Rain**: weather: typical weather February to June, natural disasters to be wary of, average temperatures.
7. **Looks Like Friend, Might Not Be**: wildlife: top 5 most common dangerous animals, insects or creatures per country, with a picture of each, what to do if encountered, and its weaknesses (how to escape it).
8. **Being a Woman**: cultural views on women, clothing or things women are expected to do, and a safety rating using the Women, Peace and Security (WPS) Index only (rank and score).
9. **Put That on a Tshirt**: one slightly niche but very cool hidden tourist spot per country (I'll choose the spot).

## Other
- Content is still being collected. Build with clear placeholder text that's easy to replace, ideally with content kept separate from layout (e.g. one data file per country) so I can fill it in without touching the design code.
