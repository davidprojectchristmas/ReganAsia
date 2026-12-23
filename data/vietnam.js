/* =====================================================================
   VIETNAM: all the words for the VIETNAM page.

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

REGAN_DATA["vietnam"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/vietnam-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/vietnam-person.webp",   // picture at the very top
    capital: "Hanoi",
    languages: "Official = **Vietnamese**",
    englishSpeakers: "10%",
    timeZone: "Until March 28th: **7 hours ahead**\nAfter March 28th: **6 hours ahead**",
    currency: "Vietnamese dong",
    currencyImage: "images/essentials/vietnam-money.webp",  // picture under the currency
    holidays: [
      "**16th April** - Hung Kings Commemoration Day",
      "**30th April** - Reunification Day",
      "**1st May** - Labour Day"
    ],
    roadSide: "Right (not Irish)",
    politics: [
      "Socialist republic",
      "Some censorship"
    ],
    emergency: "113 - Police\n115 - Ambulance\n114 - Fire and Rescue",
    embassy: "+84 24 3974 3291",
    religions: [
      "Folk religions",
      "Buddhism",
      "Catholicism"
    ]
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Vapes",
      "Narcotics",
      "Any emblems of former South Vietnam"
    ],
    doNot: [
      "Criticise the government, Communism or Ho Chi Minh",
      "Photograph military sites or border crossings",
      "Gamble",
      "Overstay your visa"
    ],
    pleaseDo: [
      "Ensure you get an e-visa before arrival",
      ["That covers the crossings/airports you will use"],
      "Give your passport for check-in at hotels",
      ["To register with police"]
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "Visa needed",
      stay: "Up to 90 days",
      cost: "US$25 for one entry, US$50 for multiple entries",
      toDo: [
        "Get an e-visa before you go",
        ["evisa.gov.vn", "You can only use the entry and exit points you pick on the form"],
        "If flying in, fill in the pre-arrival form in the 3 days before (free)",
        ["prearrival.immigration.gov.vn", "Possibly optional, but worth doing"]
      ],
      passport: "At least 6 months left on it and 2 blank pages",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "🧣 Cover shoulders and knees in pagodas and temples",
    "👋 Greet with “Xin chào” (sin-chow) and a smile",
    [
      "Handshakes are the norm, unless between genders; then use traditional greeting",
      "Traditional greeting involves palms together, slight bow",
      "Greet the oldest person first"
    ],
    "🤲 Give and take items with right hand or both",
    ["Never use just your left hand"],
    "👟 Take off shoes and hat before entering home or temple",
    "🧓 Stand when elders enter a room",
    "Dining",
    [
      "Wait until elders have started eating before eating",
      "Never leave chopsticks straight up in a rice bowl",
      "Don’t tap your bowl with the chopsticks",
      ["It calls hungry spirits"],
      "Don’t point or wave your chopsticks",
      "Lifting a rice bowl to your mouth is normal",
      "Accept food your host places in your bowl",
      ["It is a sign of warmth"],
      "Don’t refuse tea if offered"
    ],
    "✋ Don’t touch people’s heads or strangers",
    "🪑 Don’t put your feet up on tables",
    "🦶 Don’t point your feet at people or Buddha images",
    "👉 Don’t point at someone with just one finger",
    ["Use your whole hand, palm up"],
    "👋 To call someone over, wave with fingers down - not up",
    ["Fingers up is how the Vietnamese call an animal"],
    "💸 If haggling, haggle cheerfully",
    "Keep calm - raising your voice would “lose face”"
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    transport: [
      "🛏️ Sleeper trains",
      "🚆 Trains",
      [
        "Use official site (dsvn.vn) as scam sites exist at higher prices",
        "Booking early can be good idea"
      ],
      "🚇 City metro",
      "🚌 Sleeper buses",
      [
        "Cheap but far less safe than sleeper trains",
        ["241 died in sleeper bus accidents from 2019 to 2025"]
      ],
      "✈️ Flights",
      "🚕 Taxis",
      [
        "Vinasun (white cars) and Mai Linh (green cars) are the trusted companies",
        "Other firms can copy their colours so check logos and exact spellings"
      ],
      "🛵 Scooters",
      [
        "Need licence but rentals will still rent anyway",
        ["So can get arrested if caught driving"]
      ]
    ],
    taxiApps: [
      "Grab",
      ["Most popular for tourists", "images/apps/grab.jpg", "https://apps.apple.com/app/id647268330"],
      "Green SM",
      ["Xanh SM when in Vietnam", "images/apps/green-sm.jpg", "https://apps.apple.com/app/id6446425595"],
      "GrabBike",
      ["For motorbike taxi to get through traffic", "images/apps/grab.jpg", "https://apps.apple.com/app/id647268330"]
    ],
    payment: [
      "Apps are fine unless your bank blocks the foreign payment",
      "Cash needed for street taxis, buses and motorbike taxis",
      "City buses and metro take contactless",
      "Trains need to be booked online with card"
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "Xin chào", sound: "Shin-chow" },
    { english: "Bye", local: "Tạm biệt", sound: "Tah-baiyt" },
    { english: "Thank you", local: "Cảm ơn", sound: "Cam on" },
    { english: "Please", local: "Làm ơn", sound: "Lam on" },
    { english: "One", local: "Một", sound: "Moat" },
    { english: "Two", local: "Hai", sound: "High" },
    { english: "Three", local: "Ba", sound: "Bah" },
    { english: "Yes", local: "Vâng", sound: "Vahng",
      note: "This is Northern\nIn the South, it is “dza”" },
    { english: "No", local: "Không", sound: "Khaong" },
    { english: "Help!", local: "Cứu tôi với", sound: "Coo toy voy" },
    { english: "Water", local: "Nước suối", sound: "Nuke-soy" },
    { english: "Sorry", local: "Xin lỗi", sound: "Sin loy" },
    { english: "How much?", local: "Bao nhiêu tiền", sound: "Bow nyew tyen" },
    { english: "Where is the toilet?", local: "Nhà vệ sinh ở đâu", sound: "Nya vey sin ow dow" },
    { english: "I am Irish", local: "Tôi là người Ireland", sound: "Toy la n’goyee eye-lan" },
    { english: "My name is Regan", local: "Tôi tên là Regan", sound: "Toy ten la Regan" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: I promise I am not racist
  bonusPhrase: { local: "Tôi hứa tôi không phân biệt chủng tộc", sound: "Toy hua toy khaong fun byet chyung tao" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "Say “no, thank you” to politely turn down something - “Khaong, cam on”"
  ],

  /* 6. I LOVE RAIN (weather) ---------------------------------------- */
  // months: the note also picks the sky (words like "rain", "storm" or "snow").
  // areas: "day" is the average highest temperature for Feb, Mar, Apr, May and
  // Jun, and "night" is the average lowest. They come from NOAA weather station
  // records, 2015 to 2025. (Da Lat has no station there: its numbers
  // are published averages from 1964 to 1998.) "map" is the area's name in js/weather-shapes.js.
  // disasters: listed from most to least likely. Words like "flood" or
  // "earthquake" pick the drawing.
  weather: {
    months: [
      { month: "February", note: "Rain north, hot south" },
      { month: "March", note: "Damp north, very hot south" },
      { month: "April", note: "Warm north, hottest south" },
      { month: "May", note: "Very hot, rainy season starts" },
      { month: "June", note: "Very hot, rain" }
    ],
    areas: [
      { name: "High northern mountains", map: "mountains",
        day: [13, 18, 21, 22, 23], night: [9, 12, 15, 17, 19],
        places: "Sa Pa" },
      { name: "Northern valleys", map: "valleys",
        day: [21, 25, 29, 32, 33], night: [15, 18, 21, 24, 25],
        places: "Lao Cai, Cao Bang" },
      { name: "Hanoi and Haiphong", map: "hanoi",
        day: [21, 24, 28, 32, 34], night: [16, 19, 22, 25, 27],
        places: "" },
      { name: "Central coast", map: "central",
        day: [26, 29, 32, 35, 36], night: [19, 21, 23, 25, 26],
        places: "Hue, Da Nang" },
      { name: "South central coast", map: "southcentral",
        day: [27, 29, 31, 33, 33], night: [22, 24, 26, 27, 27],
        places: "Quy Nhon, Nha Trang" },
      { name: "Highlands", map: "highlands",
        day: [24, 25, 25, 25, 24], night: [12, 13, 15, 16, 16],
        places: "Da Lat" },
      { name: "Ho Chi Minh City and Mekong Delta", map: "south",
        day: [34, 35, 35, 35, 33], night: [24, 26, 27, 27, 26],
        places: "" },
      { name: "Phu Quoc island", map: "phuquoc",
        day: [31, 32, 33, 33, 31], night: [23, 24, 25, 26, 26],
        places: "" }
    ],
    disasters: [
      "Extreme heat",
      "Toxic smog",
      "Storms",
      "Flash floods and landslides",
      "Typhoons",
      "Earthquakes",
      "Tsunamis"
    ]
  },

  /* 7. LOOKS LIKE FRIEND, MIGHT NOT BE (wildlife) -------------------- */
  // For each picture: put a photo (about 600px wide, .jpg or .webp) in the
  // images/wildlife folder and write its path here,
  // e.g. "images/wildlife/vietnam-cobra.jpg". It is saved for offline use
  // automatically.
  wildlife: [
    {
      name: "TODO: Animal 1",
      image: "images/placeholder.svg",
      whatToDo: "TODO: What to do if you meet it",
      weakness: "TODO: Its weakness / how to escape"
    },
    {
      name: "TODO: Animal 2",
      image: "images/placeholder.svg",
      whatToDo: "TODO: What to do if you meet it",
      weakness: "TODO: Its weakness / how to escape"
    },
    {
      name: "TODO: Animal 3",
      image: "images/placeholder.svg",
      whatToDo: "TODO: What to do if you meet it",
      weakness: "TODO: Its weakness / how to escape"
    },
    {
      name: "TODO: Animal 4",
      image: "images/placeholder.svg",
      whatToDo: "TODO: What to do if you meet it",
      weakness: "TODO: Its weakness / how to escape"
    },
    {
      name: "TODO: Animal 5",
      image: "images/placeholder.svg",
      whatToDo: "TODO: What to do if you meet it",
      weakness: "TODO: Its weakness / how to escape"
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    views: [
      "TODO: How women are generally seen and treated"
    ],
    expectations: [
      "TODO: Clothing or things women are expected to do"
    ],
    // Women, Peace and Security (WPS) Index. Use numbers without quotes,
    // e.g.  rank: 52,  score: 0.712
    wps: {
      rank: "TODO",
      score: "TODO",
      outOf: 177,
      edition: "TODO: e.g. 2023/24"
    }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  tshirt: {
    name: "TODO: Name of the hidden spot",
    where: "TODO: Where it is / how to get there",
    why: "TODO: Why it’s so cool",
    tip: "TODO: A little insider tip",
    image: "images/placeholder.svg"
  }
};
