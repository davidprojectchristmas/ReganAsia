/* =====================================================================
   JAPAN: all the words for the JAPAN page.

   HOW TO EDIT
   - Only change the text between the "quote marks".
   - Keep the quote marks, the commas and the brackets exactly as they are.
   - A list looks like [ "first", "second", "third" ]. To add a line,
     add a comma and another "quoted line". To remove one, delete it
     (and its comma).
   - For **bold** words, put two stars on each side.
   - To indent lines under another one, put a list inside the list:
     [ "Fruit", [ "Apples", "Pears" ] ]
   - Need a quote mark inside your text? Use a curly one (’ or ”).
   - Anything still starting with "TODO" shows up with a dashed outline in
     the app, so you can see at a glance what still needs filling in.
   - After saving, bump the version in sw.js (see the README).
   ===================================================================== */

REGAN_DATA["japan"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/japan-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/japan-person.webp",   // picture at the very top
    capital: "Tokyo",
    languages: "**Japanese**",
    englishSpeakers: "10%",
    timeZone: "Until March 28th: **9 hours ahead**\nAfter March 28th: **8 hours ahead**",
    currency: "Japanese yen",
    currencyImage: "images/essentials/japan-money.webp",  // picture under the currency
    holidays: [
      "**14th-16th May** - Sanja Matsuri festival (very likely, but check the Asakusa Shrine website first)",
      "**15th-16th May** - Kanda Matsuri festival (not confirmed: could be a week earlier, around 8th-9th May)"
    ],
    roadSide: "Left (Irish)",
    politics: [
      "Has an Emperor",
      "Centre-right government"
    ],
    emergency: "110 - Police\n119 - Ambulance/Fire Department\n+81 50 3816 2787 - Visitor Hotline",
    embassy: "+81 3 3263 0695",
    religions: [
      "Buddhism",
      "Shinto (Japanese spirituality)"
    ]
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Narcotics",
      "Some cold medicines",
      "Painkillers with codeine",
      "Pocket knives"
    ],
    doNot: [
      "Use phone/umbrella/earphones while cycling",
      "Cycle drunk",
      "Photograph/enter private alleys in Kyoto",
      "Photograph geisha/maiko without permission",
      "Overstay your 90 days"
    ],
    pleaseDo: [
      "Carry your passport and documents at all times",
      "Fill in ‘Visit Japan Web’ before arrival (optional)"
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "No visa needed",
      stay: "Up to 90 days",
      cost: "Free",
      toDo: [
        "Nothing to apply for",
        ["Visit Japan Web is optional, but makes the airport quicker"]
      ],
      passport: "Valid for your whole stay",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "👗 Dress neatly and show little skin",
    "🙇 Bow when greeting, thanking or apologising",
    ["For visitors, a nod can be fine"],
    "🤲 Give and receive things with both hands",
    "👟 Most buildings with floor seating require shoes off",
    [
      "Look for a shoe rack or line of shoes to check",
      "Must take off slippers on the straw mats",
      ["Walk in socks or barefoot"],
      "Many toilets have toilet slippers",
      ["Remember to change back when you finish"]
    ],
    "Dining",
    [
      "Say “itadakimasu” before eating and “gochisousama” after",
      "Do not pass food from your chopsticks to someone else",
      [
        "This is the custom after a cremation",
        "Put the food on their plate"
      ],
      "Do not spear food with chopsticks or tap them off the bowl",
      "Slurping noodles and broth is normal",
      "Lifting the rice bowl to your mouth is normal",
      "Never leave chopsticks straight up in a rice bowl",
      "Do not tip - they may chase you to return it",
      "Pay with the little tray by the till",
      ["Many smaller places only accept cash"]
    ],
    "Temple etiquette",
    [
      "Bow once when walking through a torii",
      ["Torii = big gate at a shrine"],
      "Walk on the sides of paths",
      ["The middle is for the gods"],
      "Rinse hands and mouth before praying",
      "Throwing a coin in the offering box is customary",
      ["5 yen is considered lucky"],
      "Extinguish lighted incense by waving your hand",
      ["Do not blow it out"]
    ],
    "♨️ Tattoos are banned at many Onsen",
    ["Onsen = hot springs bathing"],
    "🍙 Do not eat while walking",
    "🤧 Do not blow your nose in public",
    "🗑️ Public bins are rare"
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    transport: [
      "🚄 Bullet trains (Shinkansen)",
      [
        "Best for travel between cities",
        "Must pay for oversized bag seat if bag is bigger than 160cm total (L+W+H)"
      ],
      "🚇 Trains, subways, buses",
      ["Many and all with English signs"],
      "🚕 Taxis",
      [
        "Meter used",
        "Late night fares are ~20% higher"
      ]
    ],
    taxiApps: [
      "GO",
      [
        "Best",
        "Accepts foreign numbers and cards",
        "images/apps/go.jpg",
        "https://apps.apple.com/app/id1254341709"
      ],
      "Uber",
      ["Can work in some places", "images/apps/uber.jpg", "https://apps.apple.com/app/id368677368"],
      // No button: DiDi's app for Japan isn't in the Irish App Store
      "DiDi (Chinese app)",
      ["Can work in some places", "images/apps/didi.jpg"]
    ],
    payment: [
      "Japan Rail Pass",
      ["Not worth it unless several trips in short time"],
      "Suica card on your iPhone",
      ["Welcome Suica Mobile app made for tourists"],
      "Only some trains take contactless",
      ["So Suica is best"],
      "Cash may be needed for some taxis"
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "こんにちは", sound: "Ko-nee-chee-wa" },
    { english: "Bye", local: "さようなら", sound: "Sa-yo-nara" },
    { english: "Thank you", local: "ありがとうございます", sound: "Arigato guh-zai-mas" },
    { english: "Please", local: "お願いします", sound: "Oh-nee guy shee-mas" },
    { english: "One", local: "一", sound: "Ee-chee" },
    { english: "Two", local: "二", sound: "Nee" },
    { english: "Three", local: "三", sound: "Sahng" },
    { english: "Yes", local: "はい", sound: "Hai" },
    { english: "No", local: "いいえ", sound: "Ee-yeah" },
    { english: "Help!", local: "助けて", sound: "Tass-ke-teh" },
    { english: "Water", local: "お水", sound: "Oh-mee-zeh" },
    { english: "Sorry", local: "すみません", sound: "Soh-mee-mah-sen" },
    { english: "How much?", local: "いくらですか", sound: "Ee-koo-rah dess-ka" },
    { english: "Where is the toilet?", local: "トイレはどこですか", sound: "Toy-reh da-doko dess-ka" },
    { english: "I am Irish", local: "私はアイルランド人です", sound: "Watashi-wah eye-roh-ran-doh h’to-dess" },
    { english: "My name is Regan", local: "私の名前はリーガンです", sound: "Watashi-no-nah-mye-wah Ree-gan-dess" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: I’m confused
  bonusPhrase: { local: "混乱しています", sound: "Conran-shtay-mass" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [],

  /* 6. I LOVE RAIN (weather) ---------------------------------------- */
  // months: the note also picks the sky (words like "rain", "storm" or "snow").
  // areas: "day" is the average highest temperature for Feb, Mar, Apr, May and
  // Jun, and "night" is the average lowest. They come from NOAA weather station
  // records, 2015 to 2025. "map" is the area's name in js/weather-shapes.js.
  // disasters: listed from most to least likely. Words like "flood" or
  // "earthquake" pick the drawing.
  weather: {
    months: [
      { month: "February", note: "Cold and dry" },
      { month: "March", note: "Mild" },
      { month: "April", note: "Mild" },
      { month: "May", note: "Warm" },
      { month: "June", note: "Warm and humid, rainy season starts" }
    ],
    areas: [
      { name: "Hokkaido", map: "hokkaido",
        day: [1, 6, 13, 19, 22], night: [-6, -1, 4, 10, 14],
        places: "Sapporo" },
      { name: "Tohoku", map: "tohoku",
        day: [5, 10, 16, 21, 24], night: [-2, 1, 6, 11, 16],
        places: "Sendai, Aomori" },
      { name: "Tokyo", map: "tokyo",
        day: [11, 15, 20, 24, 27], night: [3, 6, 11, 16, 19],
        places: "Tokyo, Yokohama" },
      { name: "Japanese Alps", map: "alps",
        day: [6, 12, 18, 24, 27], night: [-4, -1, 4, 10, 15],
        places: "Nagano, Matsumoto, Takayama" },
      { name: "Kyoto and Osaka", map: "kyoto",
        day: [10, 15, 21, 25, 28], night: [2, 6, 10, 15, 20],
        places: "" },
      { name: "Hiroshima and Shikoku", map: "hiroshima",
        day: [11, 15, 20, 25, 27], night: [2, 6, 10, 15, 20],
        places: "Hiroshima, Takamatsu, Matsuyama" },
      { name: "Kyushu", map: "kyushu",
        day: [13, 17, 21, 25, 27], night: [5, 8, 13, 16, 21],
        places: "Fukuoka, Nagasaki, Kagoshima" },
      { name: "Okinawa", map: "okinawa",
        day: [20, 22, 24, 27, 30], night: [15, 17, 19, 22, 25],
        places: "Naha" }
    ],
    disasters: [
      "Earthquakes",
      "Tsunamis",
      "Heavy snow and avalanches",
      "Floods and landslides",
      "Volcanic eruptions",
      "Typhoons",
      "Extreme heat"
    ]
  },

  /* 7. LOOKS LIKE FRIEND, MIGHT NOT BE (wildlife) -------------------- */
  // Listed from most to least likely to meet. For each picture: put a photo
  // (about 600px wide, .jpg or .webp) in the images/wildlife folder and write
  // its path here, e.g. image: "images/wildlife/mosquito.jpg". It is saved for
  // offline use automatically. Without a photo, the emoji is shown.
  // credit: who took the photo, when its licence says to name them.
  wildlife: [
    {
      name: "Asian giant hornet",
      emoji: "🐝",
      image: "images/wildlife/asian-giant-hornet.webp",
      where: "Woods, parks and hiking trails, more in summer and autumn. But you could be unlucky enough to find one when you are there.",
      whatToDo: "Don’t swat it. Back away calmly. This is your fear of wasps on steroids. If you’ve disturbed a nest, cover your head and get at least 20 metres away. Don’t crouch down.",
      weakness: "Distance, and it’s less interested in pale clothes. It goes for dark colours, dark hair (**especially black**) and strong perfume, so wear a hat and don't smell as nice as you usually do.",
      ifItGetsYou: "Go inside or get well away, then wash the sting and cool it down. If your face swells, you feel faint or it’s hard to breathe, **call 119**."
    },
    {
      name: "Giant centipede",
      emoji: "🐛",
      image: "images/wildlife/mukade.webp",
      where: "Damp places: old wooden houses, bathrooms and futons. It’s called a mukade.",
      whatToDo: "Don’t grab it. Trap it under a bowl to dissect and eat later, or tell the staff, who will have seen one before.",
      weakness: "Hot water. It can’t cope with it at all.",
      ifItGetsYou: "Wash it with soap and water. Hot (not scalding) water or an ice pack both help, and so do painkillers. See a doctor if you feel unwell or it gets worse."
    },
    {
      name: "Japanese macaque",
      emoji: "🐒",
      image: "images/wildlife/japanese-macaque.webp",
      where: "Mountains, hot springs and monkey parks.",
      whatToDo: "Keep about 2 metres away. Don’t stare, touch it or show any food. If it opens its mouth wide, look away and leave.",
      weakness: "Hot baths. You do not have to bathe the monkey. Just if it happens to be in one, it’s far too relaxed to bother you.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes and see a doctor (not the monkey - the bite). Japan doesn’t have rabies, but a monkey bite still needs checking."
    },
    {
      name: "Asian black bear",
      emoji: "🐻",
      image: "images/wildlife/asian-black-bear.webp",
      where: "Mountains and forests, and sometimes the edge of towns. There have been far more sightings in the last couple of years.",
      whatToDo: "Check local warnings and carry a bell. If you see one, stay calm and back away slowly while you watch it. **Never run.**",
      weakness: "Surprises. It wants to avoid you, so make noise and let it hear you coming. If it's black, fight back (not racist, valid bear advice).",
      ifItGetsYou: "If it charges and there’s nowhere to go, lie on your front and cover your head and neck with your hands. **Call 119** as soon as it’s gone."
    },
    {
      name: "Mamushi (pit viper)",
      emoji: "🐍",
      image: "images/wildlife/mamushi.webp",
      where: "Long grass, rice fields and streams.",
      whatToDo: "Step back and go around it. Stay on the path, and look before you sit down.",
      weakness: "Boots. Great shop. It’s small and stays near the ground.",
      ifItGetsYou: "Call 119, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    // How women are seen here
    views: [
      "Japan got its first female prime minister in October 2025, but women are still rare in top jobs.",
      "Being quiet, neat and considerate is expected of everyone, and of women most of all.",
      "Travelling and eating alone is so normal that restaurants have seats made for it. This genuinely sounds brilliant."
    ],
    challenges: [
      "Groping happens on packed trains. Use the women-only carriages at rush hour, marked in pink on the platform.",
      "If it happens, shout “chikan!” (chee-kahn), and tell staff at the next station. Or fucking break their fingers.",
      "Women aren’t allowed to step into a professional sumo ring. I am devastated on your behalf."
    ],
    benefits: [
      "The highest safety score on your whole trip.",
      "Many hotels and hostels have women-only floors, with better toiletries."
    ],
    // Women, Peace and Security (WPS) Index, from Georgetown University.
    // Numbers without quotes.
    wps: { rank: 22, score: 0.866, outOf: 181, edition: "2025/26" }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  // print: the drawing on the T-shirt (see js/tshirt.js).
  // mapLink: where the location button goes. dot: where the dot sits on the
  // little map (how far across, how far down).
  // image: a photo of the spot, if you add one, e.g. "images/spots/japan.jpg"
  tshirt: {
    name: "Otagi Nenbutsu-ji",
    print: "statue",
    image: "",
    goodFor: ["🗿 Art", "⛩️ History", "😂 Very funny"],
    why: [
      "A mossy Buddhist temple on a hillside with 1,200 little stone statues, and every single one has a different face. Some of them looki fairly creepy.",
      "They were carved in the 1980s and 90s by ordinary people, most of whom had never carved anything before. So some are laughing, drinking, etc. Some people were never meant to carve rock.",
      "Arashiyama’s bamboo forest is packed. This is just up the road, and far fewer people make it this far."
    ],
    where: "Arashiyama, Kyoto",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Otagi%20Nenbutsuji%20Temple%20Kyoto",
    dot: [156, 299],
    open: "9:00 to 16:15. Closed Wednesdays, unless it’s a public holiday",
    price: "500 yen",
    tips: [
      "Get the bus up and walk back down. It’s downhill, along a beautiful old street, to the bamboo forest.",
      "Bears have been seen around Arashiyama, so go in the daytime and check the signs."
    ],
    checked: "December 2026"
  },

  /* 10. FOREIGN MEDIA ------------------------------------------------ */
  // The top 5 songs, from number 1 down. link: the album on Spotify.
  // meaning: an English (or easier to read) name for the song, if it needs one.
  // chart: where the top 5 comes from. note: an extra line underneath, or "".
  media: {
    chart: "Billboard Japan Hot 100, the whole of 2026",
    note: "",
    songs: [
      { title: "IRIS OUT", artist: "Kenshi Yonezu",
        link: "https://open.spotify.com/album/06re45NBDCPah74jnVOISQ" },
      { title: "好きすぎて滅！", meaning: "Sukisugite Metsu!", artist: "M!LK",
        link: "https://open.spotify.com/album/5NoQKWfn3PFMc8Xk365bv4" },
      { title: "爆裂愛してる", meaning: "Bakuretsu Aishiteru", artist: "M!LK",
        link: "https://open.spotify.com/album/5NoQKWfn3PFMc8Xk365bv4" },
      { title: "lulu.", artist: "Mrs. GREEN APPLE",
        link: "https://open.spotify.com/album/2bgYqKlmGJkD5ugrOyK4bI" },
      { title: "AIZO", artist: "King Gnu",
        link: "https://open.spotify.com/album/7BAFUXup2XFZpcnCmLjXmM" }
    ]
  }
};
