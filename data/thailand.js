/* =====================================================================
   THAILAND: all the words for the THAILAND page.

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

REGAN_DATA["thailand"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/thailand-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/thailand-person.webp",   // picture at the very top
    capital: "Bangkok",
    languages: [
      "Official = **Thai**",
      ["Used as default for official communication"],
      "North-East speaks **Isan**",
      ["Day-to-day regional language", "Very close to Lao (Laos)"]
    ],
    englishSpeakers: "27%",
    timeZone: "Until March 28th: **7 hours ahead**\nAfter March 28th: **6 hours ahead**",
    currency: "Thai baht",
    currencyImage: "images/essentials/thailand-money.webp",  // picture under the currency sentence
    holidays: [
      "**21st Feb** - Makha Bucha",
      ["Important Buddhist holiday", "Monday the 22nd Feb is a bank holiday"]
    ],
    roadSide: "Left (Irish)",
    politics: [
      "Capitalist (quite anti-communist)",
      "Conservative/centre-right nationalism",
      "Semi-authoritarian",
      "Has a King"
    ],
    emergency: "1155\n(guaranteed English-speaking operators)\n1669\n(ambulance)",
    embassy: "+66 2 016 1360",
    religions: "Buddhism"
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Vapes",
      "Narcotics"
    ],
    doNot: [
      "Insult their monarchy",
      "Step on things with the royal image",
      ["Includes notes and coins"],
      "Gamble",
      "Litter",
      "Do drugs (includes marijuana)",
      "Overstay your 30 day visa-free limit",
      "Give bad online reviews",
      "Buy Buddha statues as souvenirs",
      ["Need export permit"]
    ],
    pleaseDo: [
      "Fill in TDAC and have a screenshot of your confirmation code",
      "Check if any basic medication needs a permit",
      "Carry your documents with you"
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "No visa needed",
      stay: "Up to 30 days",
      cost: "Free",
      toDo: [
        "Fill in the TDAC (arrival card) in the 3 days before you arrive",
        ["tdac.immigration.go.th"]
      ],
      passport: "At least 6 months left on it",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "🙏 Return a wai if greeted with one",
    [
      "Wai = palms together, small bow",
      [
        "Do not need to start a wai, just return it",
        "Not for staff or children - smile is enough",
        "Only shake hands if offered first"
      ]
    ],
    "Dining",
    [
      "Spoon right hand, fork left hand",
      [
        "Fork pushes food onto spoon only",
        ["Don’t put fork in your mouth"]
      ],
      "Chopsticks for noodles only",
      "Dishes are shared often",
      ["Use serving spoon, not own spoon"],
      "Sticky rice eaten by hand",
      ["Roll into a ball and scoop food"]
    ],
    "Temple etiquette",
    [
      "Sit with feet tucked behind you",
      "Ensure knees and shoulders are covered",
      "Take shoes off before entry",
      ["Also applies to homes"]
    ],
    "Monks",
    [
      "Do not touch a monk or his robes",
      "To give a monk something, put it on the ground or pass it through another man",
      "Let monks pass on footpaths",
      "Don’t sit next to them on public transport",
      "Sit lower than monks and Buddha statues when possible"
    ],
    "✋ Don’t touch people’s heads",
    "🦶 Don’t point your feet at people or Buddha images",
    "🤫 If everyone stands and is quiet, copy them",
    [
      "In respect of the nation and the Royal Family",
      [
        "Happens at 8:00am and 6:00pm in urban areas when national anthem plays",
        "Also happens before films in cinemas"
      ]
    ],
    "Keep calm - raising your voice would “lose face”"
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    transport: [
      "🛏️ Sleeper trains",
      "🚌 Buses",
      [
        "Cheapest option",
        "Thieves go for bags under buses and trains",
        "Use official government buses, not tourist buses"
      ],
      "✈️ Flights",
      [
        "Relatively cheap",
        "2 airports in Bangkok",
        [
          "Cheaper flights use Don Mueang (DMK)",
          "Premium flights use Suvarnabhumi (BKK)"
        ]
      ],
      "⛴️ Ferries",
      "🛺 Taxis, tuk-tuks, songthaews",
      [
        "For taxis, ask for meter",
        "Agree price for tuk-tuks and songthaews beforehand"
      ],
      "🛵 Scooters",
      [
        "Advisable not to use",
        "Never give passport as deposit"
      ]
    ],
    taxiApps: [
      "Grab",
      ["Most reliable", "images/apps/grab.jpg", "https://apps.apple.com/app/id647268330"],
      "Bolt",
      ["Cheaper", "images/apps/bolt.jpg", "https://apps.apple.com/app/id675033630"],
      "⚠️ Make sure driver details match before getting in"
    ],
    payment: [
      "Bangkok Metro",
      [
        "Tap a physical credit card",
        ["Some lines only accept debit cards from Thai banks"]
      ],
      "BTS Skytrain",
      ["Not contactless - buy a Rabbit card or single ticket"],
      "Airport Rail Link",
      ["Contactless"],
      "Buses/boats/tuk-tuks/songthaews",
      ["Only accept cash"]
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "สวัสดีค่ะ", sound: "Sawot-**dee** kha" },
    { english: "Bye", local: "ลาก่อนค่ะ", sound: "Laa-**gon** kha",
      note: "often say Sawot-**dee** kha again" },
    { english: "Thank you", local: "ขอบคุณค่ะ", sound: "Cawp-**kun** kha" },
    { english: "One", local: "หนึ่ง", sound: "Nung" },
    { english: "Two", local: "สอง", sound: "Sawng" },
    { english: "Three", local: "สาม", sound: "Saam" },
    { english: "Yes", local: "ใช่ค่ะ", sound: "**Chai** kha" },
    { english: "No", local: "ไม่ใช่ค่ะ", sound: "Mai-**chai** kha",
      note: "That’s not right\nI don’t want = Mai-**ao** kha" },
    { english: "Help!", local: "ช่วยด้วย", sound: "**Shoo**-i **Doo**-i" },
    { english: "Water", local: "น้ำเปล่า", sound: "Nam-**plao**" },
    { english: "Sorry", local: "ขอโทษค่ะ", sound: "Caw-**toe** kha" },
    { english: "How much?", local: "เท่าไหร่คะ", sound: "Tao-**rye** kha?" },
    { english: "Where is the toilet?", local: "ห้องน้ำอยู่ที่ไหนคะ", sound: "How-**nam** you-tin-**eye** kha?" },
    { english: "I am Irish", local: "ฉันเป็นคนไอร์แลนด์ค่ะ", sound: "Chan-pen khun eye-**lan** kha" },
    { english: "My name is Regan", local: "ฉันชื่อรีแกนค่ะ", sound: "Chan-choo ree-**gan** kha" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: It’s my birthday today
  bonusPhrase: { local: "วันนี้เป็นวันเกิดของฉันค่ะ", sound: "Wan-**nee** pen wan-**gert** kawn-**chan** kha" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "In Thai, women finish sentences with “kha” to be polite"
  ],

  /* 6. I LOVE RAIN (weather) ---------------------------------------- */
  // months: the note also picks the sky (words like "rain", "storm" or "snow").
  // areas: "day" is the average highest temperature for Feb, Mar, Apr, May and
  // Jun, and "night" is the average lowest. They come from NOAA weather station
  // records, 2015 to 2025. "map" is the area's name in js/weather-shapes.js.
  // disasters: listed from most to least likely. Words like "flood" or
  // "earthquake" pick the drawing.
  weather: {
    months: [
      { month: "February", note: "Hot and dry" },
      { month: "March", note: "Hot and dry" },
      { month: "April", note: "Hottest month, thunderstorms" },
      { month: "May", note: "Hot, rainy season starts" },
      { month: "June", note: "Hot, humid, rain" }
    ],
    areas: [
      { name: "North", map: "north",
        day: [32, 35, 36, 36, 34], night: [16, 20, 23, 24, 25],
        places: "Chiang Mai, Chiang Rai, Pai" },
      { name: "Northeast", map: "northeast",
        day: [32, 35, 37, 36, 34], night: [19, 22, 24, 25, 25],
        places: "Udon Thani, Khon Kaen" },
      { name: "Central", map: "central",
        day: [35, 37, 38, 37, 35], night: [22, 24, 25, 25, 25],
        places: "Ayutthaya, Kanchanaburi" },
      { name: "Bangkok", map: "bangkok",
        day: [34, 35, 36, 36, 35], night: [25, 27, 28, 27, 27],
        places: "" },
      { name: "East", map: "east",
        day: [32, 33, 33, 33, 32], night: [24, 25, 26, 26, 26],
        places: "Pattaya, Koh Chang" },
      { name: "South, west coast", map: "southwest",
        day: [34, 35, 35, 33, 32], night: [23, 24, 24, 25, 24],
        places: "Phuket, Krabi" },
      { name: "South, east coast", map: "southeast",
        day: [29, 30, 32, 33, 34], night: [25, 26, 26, 26, 25],
        places: "Koh Samui, Koh Phangan, Koh Tao" }
    ],
    disasters: [
      "Extreme heat",
      "Toxic smoke from forest fires",
      "Summer storms",
      "Floods and landslides",
      "Earthquakes",
      "Tsunamis"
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
      name: "Mosquito",
      emoji: "🦟",
      image: "images/wildlife/mosquito.webp",
      where: "All over the place, especially near still water and around sunrise and sunset. Creepy little bastards.",
      whatToDo: "Use a strong DEET repellent (up to 50%), day and night. Put it on after sun cream. Wear long sleeves and sleep under a net. Unfortunately 4 pillows will not do anything to help you.",
      weakness: "Wind. It’s a terrible flyer so point a fan at yourself. Wouldn't recommend blowing air at it though.",
      ifItGetsYou: "Don't scratch yourself. It can get infected and you also would look flea-ridden. If you get a fever, a bad headache or aching joints, see a doctor as soon as you can. Take paracetamol, **not ibuprofen or aspirin**, until they rule out dengue fever (horrible)."
    },
    {
      name: "Stray dog",
      emoji: "🐕",
      image: "images/wildlife/stray-dog.webp",
      where: "Beaches, temples and quiet side streets. Most of them are asleep.",
      whatToDo: "Stand still, arms by your sides, and look away. I don't care if it has a foot missing or anything - don't give it attention. Don’t run. When it calms down a bit, back away slowly.",
      weakness: "Boredom. If you don’t run, there’s nothing to chase.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don't just wait until it’s convenient."
    },
    {
      name: "Long-tailed macaque",
      emoji: "🐒",
      image: "images/wildlife/long-tailed-macaque.webp",
      where: "Temples, viewpoints and islands. It works in a gang - not Albanian.",
      whatToDo: "Hide food, drinks, sunglasses and plastic bags. Don’t stare or show your teeth, because it takes that as a threat. So curb your intensely friendly instinct to smile at everything and everyone. Walk away slowly.",
      weakness: "Being ignored. No snacks, no interest. I can relate to this a lot. Not about you, but about general life.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don’t just wait until it’s convenient."
    },
    {
      name: "Box jellyfish",
      emoji: "🪼",
      image: "images/wildlife/box-jellyfish.webp",
      credit: { by: "Totti", link: "https://commons.wikimedia.org/wiki/File:Chironex_yamaguchii_Enosui_2.jpg",
                licence: "CC BY-SA 4.0", licenceLink: "https://creativecommons.org/licenses/by-sa/4.0/" },
      where: "The sea, mostly around Gulf islands such as Koh Samui and Koh Phangan. It’s almost see-through. I don't know why you would be in the sea tbh but if you are, watch out for these.",
      whatToDo: "Swim where there are nets, and ask locals if any have been seen. A rash vest or leggings helps a lot, which I'm sure you will have packed.",
      weakness: "Vinegar. Many beaches keep a bottle on a post because obviously.",
      ifItGetsYou: "Get out of the water and pour vinegar on it for at least 30 seconds. Don’t rub it or use fresh water. **Call 1669** if the pain is bad or it’s hard to breathe. Ignore the temptation to drink the vinegar."
    },
    {
      name: "Monocled cobra",
      emoji: "🐍",
      image: "images/wildlife/monocled-cobra.webp",
      where: "Long grass, fields and sometimes gardens, mostly in the evening.",
      whatToDo: "Stop, then back away slowly and give it a clear way out. Ignore any instincts telling you to try to move it or touch it.",
      weakness: "Shyness. It would much rather leave, so stamp your feet and use a torch at night. You are fairly intimidating as it is so extra stamping should clear any of them away within a 1km range.",
      ifItGetsYou: "Call 1669, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    // How women are seen here
    views: [
      "Women run a lot of the shops, markets and businesses, and the country has had two female prime ministers.",
      "Being polite, calm and modest is still expected, especially by older people. You will have to almost change your entire personality but remember - when in Rome, etc.",
      "Foreign women are treated with respect, and solo travellers are completely normal here. Woohoo."
    ],
    challenges: [
      "Women can’t touch monks or hand them things. Put it down in front of them instead. Please don't try to touch them to prove feminism. This is a very bad idea.",
      "A few temples in Chiang Mai don’t let women into the holiest building, such as the Silver Temple’s main hall. There’ll be a sign indicating some sort of “no women” sentiment.",
      "Drink spiking happens in party areas and at full moon parties. So when you are out at these events, keep an eye on your tankard."
    ],
    benefits: [
      "It’s one of the easiest places in the world to travel alone unless you are a revolutionary attempting to overthrow their monarchy.",
      "Hostels nearly always have female-only dorms so hopefully no repeat of a guy absolutely destroying the communal bathroom."
    ],
    // Women, Peace and Security (WPS) Index, from Georgetown University.
    // Numbers without quotes.
    wps: { rank: 57, score: 0.761, outOf: 181, edition: "2025/26" }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  // print: the drawing on the T-shirt (see js/tshirt.js).
  // mapLink: where the location button goes. dot: where the dot sits on the
  // little map (how far across, how far down).
  // image: a photo of the spot, if you add one, e.g. "images/spots/thailand.jpg"
  tshirt: {
    name: "The Artist’s House\n(Baan Silapin)",
    print: "canalhouse",
    image: "",
    goodFor: ["🎨 Art", "🎭 Puppets", "🏠 History"],
    why: [
      "It's an ancient art-workshop café - not an internet café but it's surely even better. It's beside a quiet canal and has loads of paintings, masks and statues.",
      "It’s the home of a small Thai puppet theatre. It takes three people to move each puppet, and they like to tease the audience.",
      "You can drink coffee while watching incredible art and puppets. I'm only a little bit worried you might decide to stay here forever. They have a KPMG in Thailand so it could work but flights would be tricky."
    ],
    where: "Bangkok",
    mapLink: "https://www.google.com/maps/search/?api=1&query=The%20Artist%27s%20House%20Baan%20Silapin%20Khlong%20Bang%20Luang%20Bangkok",
    dot: [108, 246],
    open: "About 10:00 to 18:00",
    price: "Free. Leave something for the puppeteers",
    tips: [
      "Puppet show times have changed over the years: some sources say 14:00 every day but Wednesday, others say weekends only. You can ask your hostel to ring first.",
      "If you go at the weekend, more of the little shops along the canal will be open."
    ],
    checked: "December 2026"
  },

  /* 10. FOREIGN MEDIA ------------------------------------------------ */
  // The top 5 songs, from number 1 down. link: the album on Spotify.
  // meaning: an English (or easier to read) name for the song, if it needs one.
  // chart: where the top 5 comes from. note: an extra line underneath, or "".
  media: {
    chart: "Most played on Spotify in Thailand in 2026",
    note: "",
    songs: [
      { title: "กลัวว่าฉันจะไม่เสียใจ", meaning: "Fear", artist: "PURPEECH",
        link: "https://open.spotify.com/album/1Uwz9ZHd0kCz4cqxNCUs7K" },
      { title: "ดาวตก", meaning: "Wish", artist: "WANYAi, Z9",
        link: "https://open.spotify.com/album/1n6smSBWNrb9p3L0vFAilq" },
      { title: "Beat It Up", artist: "NCT DREAM",
        link: "https://open.spotify.com/album/7jd5hUsxFPUsM0dqfpRjmp" },
      { title: "Living Death", artist: "PUN",
        link: "https://open.spotify.com/album/13Lok3WGq1u7Kby0x9hF5Y" },
      { title: "ฝากให้เขารัก", meaning: "Fak Hai Khao Rak", artist: "Yes’sir Days",
        link: "https://open.spotify.com/album/1jnegCzaepXCGuPhyqNtdd" }
    ]
  }
};
