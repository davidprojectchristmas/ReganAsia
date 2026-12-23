/* =====================================================================
   LAOS: all the words for the LAOS page.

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

REGAN_DATA["laos"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/laos-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/laos-person.webp",   // picture at the very top
    capital: "Vientiane",
    languages: [
      "Official = **Lao**",
      ["Very similar to Isan (North-East Thailand)"]
    ],
    englishSpeakers: "2%",
    timeZone: "Until March 28th: **7 hours ahead**\nAfter March 28th: **6 hours ahead**",
    currency: [
      "Lao kip",
      ["Although some can take US dollars and Thai baht"]
    ],
    currencyImage: "images/essentials/laos-money.webp",  // picture under the currency
    holidays: [
      "**8th March** - International Women’s Day",
      "**14th-16th April** - Pi Mai, Lao New Year (might start a day earlier, on the 13th)",
      ["Largest festival of the year", "Involves large water fight"]
    ],
    roadSide: "Right (not Irish)",
    politics: [
      "Strictly communist",
      "One party, no opposition",
      "Censorship, surveillance, no protests"
    ],
    emergency: "1192 - Tourist number\n1195 - Ambulance\n1191 - Police",
    embassy: "No Irish embassy in Laos. Must contact Vietnam embassy:\n+84 24 3974 3291",
    religions: [
      "Buddhism",
      "Folk religion and worship"
    ]
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Vapes",
      "Narcotics",
      // !!! at the start makes a banned item enormous
      "!!!RELIGIOUS LEAFLETS AND PAMPHLETS"
    ],
    doNot: [
      "Order anything prefaced by “happy” on a menu (e.g. happy pizza)",
      ["Euphemism for illegal drugs"],
      "Stay overnight in a local home without village chief approval",
      "Criticise the government or Communism",
      "Join protests",
      "Gamble",
      "Photograph military or police buildings",
      "Leave your passport as a deposit for anything",
      "Overstay your 30 day visa",
      "Try to bring Lao kip into or out of the country",
      "Enter the Golden Triangle or Boten Special Economic Zones",
      "Stray from marked paths",
      ["Unexploded landmines"]
    ],
    pleaseDo: [
      "Complete Lao Digital Immigration Form before arrival",
      "Carry your documents with you"
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "Visa needed",
      stay: "Up to 30 days",
      cost: "About US$35 to US$50, bring cash if paying at the border",
      toDo: [
        "Get an e-visa before you go, or a visa on arrival",
        ["laoevisa.gov.la", "Not every crossing takes both, so check yours first"],
        "Fill in the Lao Digital Immigration Form in the 3 days before you arrive",
        ["immigration.gov.la"]
      ],
      passport: "At least 6 months left on it and 2 blank pages",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "🧣 Stay covered from shoulder to shin",
    "🙏 Greet people with “Sabaidee” and a nop",
    [
      "Nop = palms together at chest level, small bow",
      ["Nop is only for equals and those senior to you"]
    ],
    "🤲 Give and receive things with your right hand",
    ["For extra politeness, support right elbow with left hand"],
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
      [
        "Roll into a ball and scoop food",
        "Put lid back on rice basket when finished"
      ],
      "Wait until elders have started eating before eating"
    ],
    "Temple etiquette",
    [
      "Ensure knees and shoulders are covered",
      "Bring a wrap",
      "May need to wear Lao skirt if shorts/skirt not long enough",
      "Take shoes off before entry",
      ["Also applies to homes"],
      "Walk around clockwise",
      "Do not cross between a praying person and their Buddha",
      "Do not eat and drink",
      "Do not pose with Buddha statues"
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
    "🚷 Don’t step over someone sitting down or food",
    "🪑 Don’t put your feet up on tables",
    "🦶 Don’t point your feet at people or Buddha images",
    "Keep calm - raising your voice would “lose face”"
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    transport: [
      "🚆 Train",
      [
        "Links to Chinese border",
        "Don’t buy on the day of travel as often sell out",
        "Can buy at ticket offices in town if actual station is far away"
      ],
      "🚌 Buses and minivans",
      [
        "Can drive dangerously",
        "Go places trains don’t"
      ],
      "✈️ Flights",
      ["Several domestic airports"],
      "🛶 Slow boat",
      ["2 days down the Mekong river"],
      "🛟 Tubing",
      [
        "Involves going down river on inflatable",
        "Several deaths each year"
      ],
      "🛺 Tuk-tuks",
      "🛵 Scooters",
      ["Never give passport as deposit"]
    ],
    taxiApps: [
      "LOCA",
      ["The main app used", "images/apps/loca.jpg", "https://apps.apple.com/app/id1374380531"]
    ],
    payment: [
      "Most tuk-tuks and local buses only accept cash",
      "For train ticket, if LCR app doesn’t let you sign up, some websites like 12Go or Baolau take Irish cards"
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "ສະບາຍດີ", sound: "Sa-bye-**dee**" },
    { english: "Bye", local: "ລາກ່ອນ", sound: "La-**gone**",
      note: "can say Sa-bye-**dee** again\nor sohk-**dee** = good luck" },
    { english: "Thank you", local: "ຂອບໃຈ", sound: "Cawp-**jai**",
      note: "Cawp-jai **lai-lai** = thank you very much" },
    { english: "Please", local: "ກະລຸນາ", sound: "Ga-loo-**naa**" },
    { english: "One", local: "ໜຶ່ງ", sound: "Nung" },
    { english: "Two", local: "ສອງ", sound: "Sawng" },
    { english: "Three", local: "ສາມ", sound: "Saam" },
    { english: "Yes", local: "ເຈົ້າ", sound: "Jao" },
    { english: "No", local: "ບໍ່", sound: "Baw",
      note: "baw-**ao** = I don’t want" },
    { english: "Help!", local: "ຊ່ວຍແດ່", sound: "**Soo**-ay day" },
    { english: "Water", local: "ນ້ຳດື່ມ", sound: "Naam-**dum**" },
    { english: "Sorry", local: "ຂໍໂທດ", sound: "Caw-**tote**" },
    { english: "How much?", local: "ເທົ່າໃດ", sound: "Tao-**dai**" },
    { english: "Where is the toilet?", local: "ຫ້ອງນ້ຳຢູ່ໃສ", sound: "Hawng-**naam** yoo **sai**" },
    { english: "I am Irish", local: "ຂ້ອຍເປັນຄົນໄອແລນ", sound: "Coy pen con ay-**lane**" },
    { english: "My name is Regan", local: "ຂ້ອຍຊື່ ຣີແກນ", sound: "Coy-**sue** ree-**gan**" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: Where can I buy a banana
  bonusPhrase: { local: "ຊື້ກ້ວຍໄດ້ຢູ່ໃສ", sound: "**Sue** goo-ay dai you **sai**" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "Add Jao to end of sentence to be polite",
    "Locals may say Lee-gan as no strong ‘r’ sound"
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
      { month: "February", note: "Hot days, cold nights, dry" },
      { month: "March", note: "Hot and dry" },
      { month: "April", note: "Hottest month, thunderstorms" },
      { month: "May", note: "Hot, rainy season starts" },
      { month: "June", note: "Hot, humid, rain" }
    ],
    areas: [
      { name: "Northwest", map: "northwest",
        day: [30, 33, 34, 33, 32], night: [13, 16, 19, 21, 23],
        places: "Luang Namtha, Muang Xay, Huay Xai" },
      { name: "Luang Prabang", map: "luangprabang",
        day: [32, 35, 36, 36, 34], night: [16, 19, 22, 24, 25],
        places: "" },
      { name: "Northeast mountains", map: "northeast",
        day: [24, 27, 29, 29, 29], night: [11, 15, 17, 20, 21],
        places: "Phonsavan, Xam Neua" },
      { name: "Vientiane", map: "vientiane",
        day: [31, 34, 36, 35, 34], night: [18, 22, 24, 25, 25],
        places: "" },
      { name: "Central", map: "central",
        day: [32, 34, 36, 35, 33], night: [19, 22, 25, 25, 26],
        places: "Thakhek, Savannakhet" },
      { name: "South", map: "south",
        day: [34, 36, 37, 35, 33], night: [20, 24, 26, 26, 25],
        places: "Pakse, Salavan, Attapeu" }
    ],
    disasters: [
      "Extreme heat",
      "Toxic smoke from forest fires",
      "Summer storms",
      "Floods and landslides",
      "Earthquakes"
    ]
  },

  /* 7. LOOKS LIKE FRIEND, MIGHT NOT BE (wildlife) -------------------- */
  // For each picture: put a photo (about 600px wide, .jpg or .webp) in the
  // images/wildlife folder and write its path here,
  // e.g. "images/wildlife/laos-cobra.jpg". It is saved for offline use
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
