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
  // Listed from most to least likely to meet. For each picture: put a photo
  // (about 600px wide, .jpg or .webp) in the images/wildlife folder and write
  // its path here, e.g. image: "images/wildlife/mosquito.jpg". It is saved for
  // offline use automatically. Without a photo, the emoji is shown.
  // credit: who took the photo, when its licence says to name them.
  wildlife: [
    {
      name: "Asian longhorned tick",
      emoji: "🕷️",
      image: "images/wildlife/longhorned-tick.webp",
      where: "Long grass and bushes, from April to November.",
      whatToDo: "Wear long sleeves, long trousers and long socks on the many hikes you will go on. Don’t sit straight on the grass. Have a shower and check your lovely pale skin afterwards.",
      weakness: "Long socks. Tuck your trousers in and it can’t get to you.",
      ifItGetsYou: "Use tweezers close to the skin and pull straight out, or let a clinic do it. **See a doctor if you get a fever or a bad stomach within two weeks**, and tell them about the tick."
    },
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
      name: "Wild boar",
      emoji: "🐗",
      image: "images/wildlife/wild-boar.webp",
      where: "Forests, and sometimes the parks and streets on the edge of Seoul and Busan.",
      whatToDo: "Don’t shout, run or turn your back. Back away slowly and get behind a tree or a wall. Call 119 to report it.",
      weakness: "Trees. Put a solid one between the two of you.",
      ifItGetsYou: "Get somewhere safe and **call 119**. Wash any wound and get it checked at a hospital."
    },
    {
      name: "Ussuri pit viper",
      emoji: "🐍",
      image: "images/wildlife/ussuri-pit-viper.webp",
      credit: { by: "Alexander A. Fomichev", link: "https://www.inaturalist.org/observations/182153702",
                licence: "CC BY 4.0", licenceLink: "https://creativecommons.org/licenses/by/4.0/" },
      where: "Grass, rocks and streams on hiking trails.",
      whatToDo: "Step back and go around it. Stay on the path, and look before you sit on a rock.",
      weakness: "Hiking boots (which I assume you won't have). It’s small and stays near the ground.",
      ifItGetsYou: "Call 119, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    },
    {
      name: "Nomura’s jellyfish",
      emoji: "🪼",
      image: "images/wildlife/nomuras-jellyfish.webp",
      credit: { by: "Janne Hellsten", link: "https://commons.wikimedia.org/wiki/File:Nomura_jellyfish_2009_Korea_b.jpg",
                licence: "CC BY 2.0", licenceLink: "https://creativecommons.org/licenses/by/2.0/" },
      where: "The sea, usually from early summer. It can be wider than you are tall. Even wider than your backpack",
      whatToDo: "Get out of the water. Don’t touch one on the beach, because it can still sting.",
      weakness: "It’s enormous, so you can see it coming. It also just drifts.",
      ifItGetsYou: "Rinse it with **sea water**, not fresh water or vinegar. Don’t rub it. Call 119 if you feel unwell."
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    // How women are seen here
    views: [
      "Korea is modern, but there’s a big gap between men’s and women’s pay, and equality is a heated topic. Absolutely get stuck in to the debate over there.",
      "Looks matter a lot here. You’ll see mirrors, beauty shops and skincare on every corner.",
      "Strangers might comment on your appearance. It’s usually meant as a compliment unless they say something negative. Then it's not."
    ],
    challenges: [
      "Hidden cameras are a known problem in some toilets, changing rooms and cheap motels. Look for odd holes, and cover them with tissue. Genuinely some people are just disgusting.",
      "The pink seats on the subway are for pregnant women. Leave them empty."
    ],
    benefits: [
      "It’s one of the safest countries in the world for walking around at night.",
      "Hostels and bathhouses often have women-only floors.",
      "Skincare heaven. Budget for it I'd say. Even better value than that Chemist Warehouse.",
      "1330 is a tourist helpline that speaks English."
    ],
    // Women, Peace and Security (WPS) Index, from Georgetown University.
    // Numbers without quotes.
    wps: { rank: 37, score: 0.815, outOf: 181, edition: "2025/26" }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  // print: the drawing on the T-shirt (see js/tshirt.js).
  // mapLink: where the location button goes. dot: where the dot sits on the
  // little map (how far across, how far down).
  // image: a photo of the spot, if you add one, e.g. "images/spots/south-korea.jpg"
  tshirt: {
    name: "Seokpajeong",
    print: "pavilion",
    image: "",
    goodFor: ["🏯 History", "🎨 Art"],
    why: [
      "A royal holiday villa from the 1800s, hidden behind an art museum. You go up through the museum and walk out into a secret garden.",
      "There’s an old pavilion by a stream, a giant pine tree that’s hundreds of years old, and a view of the mountains.",
      "The palaces get the crowds. Far fewer people know about this. And now you are one of them."
    ],
    where: "Buam-dong, Seoul",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Seokpajeong%20Seoul%20Museum%20Buam-dong%20Seoul",
    dot: [90, 75],
    open: "Wednesday to Sunday, 10:00 to 18:00. The garden closes at 17:00",
    price: "About 20,000 won, with the museum included",
    tips: [
      "Do the garden first. The last entry to it is at 16:00.",
      "Use Naver Map or KakaoMap for the bus. Google Maps isn’t much help in Korea.",
      "Buam-dong is full of nice cafés, so stay for a coffee or two or three."
    ],
    checked: "December 2026"
  },

  /* 10. FOREIGN MEDIA ------------------------------------------------ */
  // The top 5 songs, from number 1 down. link: the album on Spotify.
  // meaning: an English (or easier to read) name for the song, if it needs one.
  // chart: where the top 5 comes from. note: an extra line underneath, or "".
  media: {
    chart: "Most played on Spotify in South Korea in 2026",
    note: "",
    songs: [
      { title: "Who", artist: "Jimin",
        link: "https://open.spotify.com/album/15XcLhiVMlSOipUddTNDnr" },
      { title: "Don’t Say You Love Me", artist: "Jin",
        link: "https://open.spotify.com/album/3DmDoHxAeEiDFNWrHSKAdQ" },
      { title: "REDRED", artist: "CORTIS",
        link: "https://open.spotify.com/album/2zEdi42kfgLEySoikGJMFT" },
      { title: "Seven", artist: "Jung Kook, Latto",
        link: "https://open.spotify.com/album/5pSk3c3wVwnb2arb6ohCPU" },
      { title: "0+0", artist: "HANRORO",
        link: "https://open.spotify.com/album/2DV7iVJ7L5DRQijgjyqLyQ" }
    ]
  }
};
