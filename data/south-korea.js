/* =====================================================================
   SOUTH KOREA: all the words for the SOUTH KOREA page.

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

REGAN_DATA["south-korea"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/south-korea-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/south-korea-person.webp",   // picture at the very top
    capital: "Seoul",
    languages: "Official = **Korean**",
    englishSpeakers: "25%",
    timeZone: "Until March 28th: **9 hours ahead**\nAfter March 28th: **8 hours ahead**",
    currency: "South Korean won",
    currencyImage: "images/essentials/south-korea-money.webp",  // picture under the currency
    holidays: [
      "**1st May** - Labour Day",
      "**5th May** - Children’s Day",
      "**8th May** - Lotus Lantern Festival (not confirmed: best guess from other years, which put it on the weekend before Buddha’s Birthday)",
      "**13th May** - Buddha’s Birthday"
    ],
    roadSide: "Right (not Irish)",
    politics: [
      "Democratic republic",
      "Centre-left government"
    ],
    emergency: "112 - Police\n119 - Ambulance/Fire Department\n+82 2 1330 - Tourist Helpline",
    embassy: "+82 2 721 7200",
    religions: [
      "Christianity",
      "Buddhism",
      "“Confucianism”"
    ]
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Narcotics",
      "Poppy seeds",
      "Controlled medicine",
      ["E.g. painkillers with codeine"]
    ],
    doNot: [
      "Photograph/film strangers without permission",
      ["Particularly close-ups"],
      "Post negative reviews",
      "Join protests",
      "Gamble",
      "Overstay 90 day limit",
      "Ride e-scooter without licence"
    ],
    pleaseDo: [
      "Fill in e-Arrival card online before arrival",
      "Carry your documents with you"
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "No visa needed",
      stay: "Up to 90 days",
      cost: "Free",
      toDo: [
        "Fill in the e-Arrival card in the 3 days before you arrive",
        ["e-arrivalcard.go.kr"]
      ],
      passport: "Valid for your whole stay",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "🙇 Bow when greeting, thanking or apologising",
    "🤲 Give or receive things with both hands",
    "👟 Most buildings with floor seating require shoes off",
    ["Look for a shoe rack to check"],
    "🧓 Respect your elders",
    ["Let them sit, eat and leave first"],
    "Dining",
    [
      "Wait until elders have started eating before eating",
      "Eat rice and soup with a spoon, side dishes with chopsticks",
      ["Don’t use both at the same time"],
      "Do not lift the rice bowl to your mouth",
      "Never leave chopsticks straight up in a rice bowl",
      "Do not blow your nose at the table",
      "Do not tip - a polite thank you is better"
    ],
    "🎂 Asking someone their age is considered a polite way to get to know them",
    "🤰 Do not sit on pink public transport seats",
    ["Reserved for pregnant women"],
    "🚇 Seats at each end of a carriage are for the elderly and disabled",
    "🖍️ Never write a living person’s name in red ink",
    [
      "Seen as wishing them dead",
      "Use black or blue ink"
    ],
    "🤐 Do not compare Japanese things to Korean things",
    ["The history between the countries is a sore subject"],
    "💀 Four is an unlucky number - may be replaced with the letter F",
    "🗑️ Public rubbish bins are rare"
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    keyIssue: [
      "Google Maps only partly works for public transport",
      ["No walking or driving directions"],
      "Naver Map is the local alternative"
    ],
    transport: [
      "🚄 High speed train - KTX",
      ["Can book online at letskorail.com"],
      "🚇 Subways and buses",
      "✈️ Flights",
      "⛴️ Ferries",
      "🚕 Taxis"
    ],
    taxiApps: [
      "K.Ride",
      ["Specific tourist taxi app", "images/apps/k-ride.jpg", "https://apps.apple.com/app/id6474654222"],
      "Uber",
      ["Also works in Korea", "images/apps/uber.jpg", "https://apps.apple.com/app/id368677368"]
    ],
    payment: [
      "Korail pass",
      [
        "Unlimited train pass only available for foreign tourists",
        "Only useful for long multi-leg train journeys"
      ],
      "Can’t tap contactless on transport gates",
      [
        "Instead get T-Money card",
        [
          "Pretty much a Korean version of the Leap Card",
          "Can buy in shops"
        ],
        "Top up T-Money card with cash, or by card at many Seoul subway stations"
      ],
      "Climate card (Seoul only)",
      "⚠️ Remember to tap off buses"
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "안녕하세요", sound: "Ah-nyung-ha say oh" },
    { english: "Bye", local: "안녕히 계세요", sound: "Ah-nyung-hee geh-zayo",
      note: "Change “geh” for “ga” when the other person is leaving" },
    { english: "Thank you", local: "감사합니다", sound: "Kam-zam-needa" },
    { english: "Please", local: "주세요", sound: "Ju-zayo" },
    { english: "One", local: "하나", sound: "Hanna",
      note: "price = il" },
    { english: "Two", local: "둘", sound: "Tool",
      note: "price = ee" },
    { english: "Three", local: "셋", sound: "T’syet",
      note: "price = sam" },
    { english: "Yes", local: "네", sound: "Neigh" },
    { english: "No", local: "아니요", sound: "Ah-nee-yo" },
    { english: "Help!", local: "도와주세요", sound: "Toe-wah jo-zayo" },
    { english: "Water", local: "물", sound: "Mool" },
    { english: "Sorry", local: "죄송합니다", sound: "Chay-sung ham-needa" },
    { english: "How much?", local: "얼마예요", sound: "Ulma-yeh-yo" },
    { english: "Where is the toilet?", local: "화장실이 어디예요", sound: "Ha-jang-shir ee uh-dee yeh-yo" },
    { english: "I am Irish", local: "저는 아일랜드 사람이에요", sound: "Chan-un eye-lande saram-ee-ey-yah" },
    { english: "My name is Regan", local: "제 이름은 리건이에요", sound: "Tey-rum-en Regan" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: I love Liverpool
  bonusPhrase: { local: "저는 리버풀을 사랑해요", sound: "Chan-un ree-buh-pool-ul s’rang-ehy-yo" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "Say “no, thank you” to politely turn down something - “Gwen-cha ny-yo”"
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
      { month: "February", note: "Freezing" },
      { month: "March", note: "Chilly" },
      { month: "April", note: "Mild" },
      { month: "May", note: "Warm" },
      { month: "June", note: "Hot, humid" }
    ],
    areas: [
      { name: "Seoul", map: "seoul",
        day: [5, 12, 18, 22, 27], night: [-4, 2, 8, 13, 19],
        places: "Seoul, Incheon" },
      { name: "Gangwon", map: "gangwon",
        day: [6, 12, 18, 23, 27], night: [-4, 2, 7, 12, 18],
        places: "Sokcho, Gangneung, Chuncheon" },
      { name: "Central", map: "central",
        day: [7, 14, 20, 25, 29], night: [-4, 2, 7, 13, 19],
        places: "Daejeon, Cheongju" },
      { name: "Southeast", map: "southeast",
        day: [9, 14, 19, 24, 27], night: [-1, 4, 9, 14, 19],
        places: "Busan, Daegu, Gyeongju" },
      { name: "Southwest", map: "southwest",
        day: [8, 14, 20, 24, 28], night: [-2, 3, 8, 13, 19],
        places: "Jeonju, Gwangju" },
      { name: "Jeju Island", map: "jeju",
        day: [11, 14, 19, 22, 25], night: [4, 8, 12, 16, 20],
        places: "Jeju City, Seogwipo" }
    ],
    disasters: [
      "Toxic smog",
      "Freezing temperatures",
      "Wildfires",
      "Floods and landslides",
      "Earthquakes",
      "Typhoons",
      "Tsunamis"
    ]
  },

  /* 7. LOOKS LIKE FRIEND, MIGHT NOT BE (wildlife) -------------------- */
  // For each picture: put a photo (about 600px wide, .jpg or .webp) in the
  // images/wildlife folder and write its path here,
  // e.g. "images/wildlife/south-korea-cobra.jpg". It is saved for offline use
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
