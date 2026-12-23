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
  phrases: [
    { english: "Hi", local: "TODO", sound: "TODO" },
    { english: "Bye", local: "TODO", sound: "TODO" },
    { english: "Thank you", local: "TODO", sound: "TODO" },
    { english: "Please", local: "TODO", sound: "TODO" },
    { english: "One", local: "TODO", sound: "TODO" },
    { english: "Two", local: "TODO", sound: "TODO" },
    { english: "Three", local: "TODO", sound: "TODO" },
    { english: "No", local: "TODO", sound: "TODO" },
    { english: "Yes", local: "TODO", sound: "TODO" },
    { english: "Help!", local: "TODO", sound: "TODO" },
    { english: "I am Irish", local: "TODO", sound: "TODO" },
    { english: "My name is Regan", local: "TODO", sound: "TODO" },
    { english: "Water", local: "TODO", sound: "TODO" },
    { english: "Sorry", local: "TODO", sound: "TODO" },
    { english: "How much?", local: "TODO", sound: "TODO" },
    { english: "Where is the toilet?", local: "TODO", sound: "TODO" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: TODO
  bonusPhrase: { local: "TODO", sound: "TODO" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "TODO: A handy language note",
    "TODO: Another one"
  ],

  /* 6. I LOVE RAIN (weather) ---------------------------------------- */
  weather: {
    summary: "TODO: What the weather is like from February to June, in a sentence or two",
    months: [
      { month: "February", temp: "TODO: e.g. 22–32°C", note: "TODO: e.g. Dry and sunny" },
      { month: "March",    temp: "TODO", note: "TODO" },
      { month: "April",    temp: "TODO", note: "TODO" },
      { month: "May",      temp: "TODO", note: "TODO" },
      { month: "June",     temp: "TODO", note: "TODO" }
    ],
    disasters: [
      "TODO: Natural disaster to watch out for (and when)"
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
