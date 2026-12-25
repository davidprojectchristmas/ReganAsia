/* =====================================================================
   CHINA: all the words for the CHINA page.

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

REGAN_DATA["china"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/china-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/china-person.webp",   // picture at the very top
    capital: "Beijing",
    languages: "Official = **Mandarin**",
    englishSpeakers: "1%",
    timeZone: "Until March 28th: **8 hours ahead**\nAfter March 28th: **7 hours ahead**",
    currency: [
      "Renminbi (base unit is yuan)",
      ["Like pound is base unit of sterling"]
    ],
    currencyImage: "images/essentials/china-money.webp",  // picture under the currency
    holidays: [
      "**Mid April** - Water-Splashing Festival (exact dates not confirmed: most likely 13th-15th April)",
      "**1st-5th May** - Labour Day “Golden Week”",
      ["Extremely busy for tourism"]
    ],
    roadSide: [
      "Right (not Irish)",
      ["Left in Hong Kong and Macau"]
    ],
    politics: [
      "Very authoritarian",
      "Communist"
    ],
    emergency: "110 - Police\n120 - Ambulance\n119 - Fire and Rescue",
    embassy: "Emergency assistance:\n+86 138 0105 6774\nGeneral queries (during office hours):\n+86 10 8531 6200",
    religions: [
      "Buddhism",
      "Taoism",
      "Islam",
      "Catholicism",
      "Protestantism"
    ]
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Narcotics",
      "Painkillers with codeine",
      "Some cold medicines",
      "Maps/books with Taiwan as a separate country"
    ],
    doNot: [
      "Criticise government or Communism",
      "Photograph military sites, police or airports",
      ["Includes while on plane"],
      "Overstay 30 day visa-free limit",
      "Use a VPN"
    ],
    pleaseDo: [
      "Fill in online Arrival Card before arrival",
      "Carry your documents with you",
      "Register accommodation online with police within 24 hours",
      ["If hotel, hotel will do it for you"]
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "No visa needed",
      stay: "Up to 30 days",
      cost: "Free",
      toDo: [
        "Fill in the online arrival card before you arrive",
        ["s.nia.gov.cn/ArrivalCardFillingPC"]
      ],
      passport: "At least 6 months left on it after you leave China",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "🤝 Greet with nod or gentle handshake",
    ["Reserved greetings are normal, not rude"],
    "🤲 Give and receive everything with both hands",
    "📇 If given a business card, look at it briefly and do not put it in your back pocket",
    "👟 May need to take off shoes if you see a shoe rack",
    "Dining",
    [
      "Wait until elders have started eating before eating",
      "Never leave chopsticks straight up in a rice bowl",
      "Don’t tap your bowl with the chopsticks",
      "Don’t point or wave your chopsticks",
      "Don’t flip a whole fish over to reach the other side",
      ["Bad luck"],
      "Leave a little food on your plate if you are full",
      ["A clean plate shows you want more"],
      "Don’t refuse tea if offered",
      ["Tap table with 2 fingers to thank them"]
    ],
    "Temple etiquette",
    [
      "Ensure shoulders and knees are covered",
      "Step over the raised threshold at the bottom of doorways",
      ["They house protective spirits"],
      "Walk clockwise and don’t point"
    ],
    "😊 Politely brush off compliments",
    "🕰️ Never give a clock as a gift",
    ["It is close to the Chinese phrase for seeing someone to their death"],
    "🎁 Don’t use white and black wrapping, or white flowers",
    [
      "These colours are for funerals",
      "Instead use red",
      ["Considered lucky"]
    ],
    "💀 Avoid the number four - don’t do things in fours",
    ["Sounds like death"]
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    keyIssue: [
      "Google Maps, Google Search and most Google services blocked in China since 2014",
      [
        "Use Apple Maps instead",
        "Back up is AMap Global"
      ]
    ],
    transport: [
      "🚄 High speed trains",
      [
        "Best for travelling between cities",
        "Book with 12306 (Chinese official app) or Trip.com (easier for visitors)"
      ],
      "🚇 City metros",
      "✈️ Flights",
      "🚕 Taxis"
    ],
    taxiApps: [
      "DiDi",
      ["Main app - works fully in English", "images/apps/didi.jpg", "https://apps.apple.com/app/id554499054"]
    ],
    payment: [
      "Alipay or WeChat Pay",
      ["Uses a QR code to pay when you link your card to your account"],
      "Many city metros take contactless"
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "你好", sound: "Nee-how" },
    { english: "Bye", local: "再见", sound: "Dzai-jyen" },
    { english: "Thank you", local: "谢谢", sound: "Shyeah-shyeah" },
    { english: "Please", local: "请", sound: "Cheeng" },
    { english: "One", local: "一", sound: "Ee" },
    { english: "Two", local: "二", sound: "Ar",
      note: "Say lee-ang guh when ordering 2 of something" },
    { english: "Three", local: "三", sound: "Sang" },
    { english: "Yes", local: "对", sound: "D’way" },
    { english: "No", local: "不是", sound: "Boo shee",
      note: "Boo-yow = I don’t want" },
    { english: "Help!", local: "救命", sound: "Jao ming" },
    { english: "Water", local: "水", sound: "Shway" },
    { english: "Sorry", local: "对不起", sound: "Doo-beh tsee" },
    { english: "How much?", local: "多少钱", sound: "Door sh-ow chyen" },
    { english: "Where is the toilet?", local: "洗手间在哪里", sound: "See show dyen zai nah-lee" },
    { english: "I am Irish", local: "我是爱尔兰人", sound: "Woh shir eye-ehr-lan-jen" },
    { english: "My name is Regan", local: "我叫 Regan", sound: "Woh t’y-ow" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: Is that your real name?
  bonusPhrase: { local: "那是你的真名吗", sound: "Nah shi needa jun-meeng mah" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "Restaurants usually serve water hot - ask for “kwang-chwen shway” for bottled water",
    "Again difficulties with R may mean you are Lee-gun"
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
      { month: "February", note: "Cold and dry north, mild south" },
      { month: "March", note: "Chilly north, warmer south" },
      { month: "April", note: "Mild, rain south" },
      { month: "May", note: "Warm, rain south" },
      { month: "June", note: "Hot, rain" }
    ],
    areas: [
      { name: "North", map: "beijing",
        day: [7, 16, 23, 29, 33], night: [-7, 0, 7, 13, 19],
        places: "Beijing" },
      { name: "Northeast", map: "northeast",
        day: [-3, 8, 17, 23, 27], night: [-17, -6, 2, 9, 16],
        places: "Harbin, Shenyang" },
      { name: "Northwest", map: "northwest",
        day: [2, 12, 20, 26, 30], night: [-11, -2, 6, 11, 17],
        places: "Urumqi, Dunhuang" },
      { name: "Central", map: "central",
        day: [11, 18, 24, 27, 31], night: [1, 7, 12, 16, 21],
        places: "Xi’an, Zhangjiajie" },
      { name: "East", map: "east",
        day: [12, 17, 23, 27, 30], night: [3, 8, 13, 18, 22],
        places: "Shanghai, Hangzhou" },
      { name: "Sichuan", map: "sichuan",
        day: [14, 19, 25, 28, 30], night: [6, 11, 15, 18, 22],
        places: "Chengdu, Chongqing" },
      { name: "Yunnan", map: "yunnan",
        day: [18, 21, 23, 25, 26], night: [4, 7, 10, 13, 16],
        places: "Kunming, Dali, Lijiang" },
      { name: "South", map: "south",
        day: [20, 23, 27, 30, 32], night: [11, 15, 18, 22, 25],
        places: "Guilin, Guangzhou, Shenzhen" },
      { name: "Hainan", map: "hainan",
        day: [23, 25, 27, 29, 29], night: [17, 19, 22, 24, 24],
        places: "Sanya" },
      { name: "Tibet", map: "tibet",
        day: [11, 14, 17, 20, 24], night: [-4, 0, 3, 7, 11],
        places: "Lhasa" }
    ],
    disasters: [
      "Sandstorms",
      "Toxic smog",
      "Floods and landslides",
      "Extreme heat",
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
      name: "Mosquito",
      emoji: "🦟",
      image: "images/wildlife/mosquito.webp",
      where: "Mostly the south, such as Guangdong, Yunnan and Hainan, when it’s warm and wet. Creepy little bastards.",
      whatToDo: "Use a strong DEET repellent (up to 50%), day and night. Put it on after sun cream. Wear long sleeves and sleep under a net. Unfortunately 4 pillows will not do anything to help you.",
      weakness: "Wind. It’s a terrible flyer so point a fan at yourself. Wouldn't recommend blowing air at it though.",
      ifItGetsYou: "Don't scratch yourself. It can get infected and you also would look flea-ridden. If you get a fever, a bad headache or aching joints, see a doctor as soon as you can. Take paracetamol, **not ibuprofen or aspirin**, until they rule out dengue fever (horrible)."
    },
    {
      name: "Stray dog",
      emoji: "🐕",
      image: "images/wildlife/stray-dog.webp",
      where: "Villages and the edges of towns.",
      whatToDo: "Stand still, arms by your sides, and look away. I don't care if it has a foot missing or anything - don't give it attention. Don’t run. When it calms down a bit, back away slowly.",
      weakness: "Boredom. If you don’t run, there’s nothing to chase.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don't just wait until it’s convenient."
    },
    {
      name: "Tibetan macaque",
      emoji: "🐒",
      image: "images/wildlife/tibetan-macaque.webp",
      where: "Mountain steps, such as Mount Emei and Huangshan.",
      whatToDo: "Keep your hands empty and food zipped away in your backpack. Don’t touch, feed or tease it unless you really really want to. Keep walking.",
      weakness: "Empty hands. If it can’t see a bag or a snack, you’re boring. Of course I think you're the best and I'm not saying you're boring. The monkey is.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don’t wait until it’s convenient."
    },
    {
      name: "Asian giant hornet",
      emoji: "🐝",
      image: "images/wildlife/asian-giant-hornet.webp",
      where: "Woods, parks and mountain paths, more in summer and autumn. But you could be unlucky enough to find one when you are there.",
      whatToDo: "Don’t swat it. Back away calmly. This is your fear of wasps on steroids. If you’ve disturbed a nest, cover your head and get at least 20 metres away. Don’t crouch down.",
      weakness: "Distance, and it’s less interested in pale clothes. It goes for dark colours, dark hair (**especially black**) and strong perfume, so wear a hat and don't smell as nice as you usually do.",
      ifItGetsYou: "Go inside or get well away, then wash the sting and cool it down. If your face swells, you feel faint or it’s hard to breathe, **call 120**."
    },
    {
      name: "Chinese cobra",
      emoji: "🐍",
      image: "images/wildlife/chinese-cobra.webp",
      where: "Fields and woods in the south, near farms and streams.",
      whatToDo: "Stop, then back away slowly and give it a clear way out. Never try to move it.",
      weakness: "Shyness. Stamp your feet and use a torch, and it usually leaves first.",
      ifItGetsYou: "Call 120, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    // How women are seen here
    views: [
      "A famous Chinese saying is that “women hold up half the sky”, and most women work.",
      "There’s still a lot of pressure to get married young. Unmarried women over about 27 are rudely called “leftover women”. What a culture.",
      "You may get stared at or asked for a photo, mostly outside big cities. It’s curiosity, and you can say no. But I know how much you love photos so go mental."
    ],
    challenges: [
      "Many public toilets are the squat kind, with no toilet paper. You may need to bring a roll around.",
      "Check the prices before you order in tea houses. Huge surprise bills are a common tourist scam."
    ],
    benefits: [
      "Many solo travellers say it’s one of the places they feel safest walking at night.",
      "Shenzhen’s metro has pink “women first” carriages at each end of the train.",
      "On 8 March many women get half the day off work, and shops run offers for women. Awful to see such rampant sexism."
    ],
    // Women, Peace and Security (WPS) Index, from Georgetown University.
    // Numbers without quotes.
    wps: { rank: 89, score: 0.685, outOf: 181, edition: "2025/26" }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  // print: the drawing on the T-shirt (see js/tshirt.js).
  // mapLink: where the location button goes. dot: where the dot sits on the
  // little map (how far across, how far down).
  // image: a photo of the spot, if you add one, e.g. "images/spots/china.jpg"
  tshirt: {
    name: "Dafen Oil Painting Village",
    print: "painting",
    image: "",
    goodFor: ["🎨 Art", "🎬 Films"],
    why: [
      "It's just a massive neighbourhood of painters. Thousands of them work here, in tiny studios and in alleyways.",
      "For years, a huge share of the world’s copies of Van Gogh and Monet were painted on these few streets. Van Gogh and Monet are famous painters Regan.",
      "There’s a documentary about it, China’s Van Goghs, where one of the painters finally goes to see the real ones. Watch it first if you want to prepare."
    ],
    where: "Shenzhen",
    mapLink: "https://maps.apple.com/?q=%E5%A4%A7%E8%8A%AC%E6%B2%B9%E7%94%BB%E6%9D%91%20%E6%B7%B1%E5%9C%B3",
    dot: [265, 262],
    open: "Every day. Most studios are open by late morning",
    price: "Free to walk around",
    tips: [
      "Some studios let you sit down and paint your own. Agree the price first.",
      "Small paintings roll up nicely in a tube, and you’re nearly allowed to haggle. Do.",
      "Shenzhen is right beside Hong Kong, if you’re passing through."
    ],
    checked: "December 2026"
  },

  /* 10. FOREIGN MEDIA ------------------------------------------------ */
  // The top 5 songs, from number 1 down. link: the album on Spotify.
  // meaning: an English (or easier to read) name for the song, if it needs one.
  // chart: where the top 5 comes from. note: an extra line underneath, or "".
  media: {
    chart: "Most played on Apple Music in China in 2026, counted by Recotop",
    note: "Spotify is blocked in China, so download these fantastic songs before you go.",
    songs: [
      { title: "晴天", meaning: "Sunny Day", artist: "Jay Chou",
        link: "https://open.spotify.com/album/41FqSrFn288xsdvADjJGxH" },
      { title: "搁浅", meaning: "Stranded", artist: "Jay Chou",
        link: "https://open.spotify.com/album/27I7fCoQRSdL9PT1nFWEPC" },
      { title: "我怀念的", meaning: "What I Miss", artist: "Stefanie Sun",
        link: "https://open.spotify.com/album/6mBrt99J1sFWMQ9LzPHLGw" },
      { title: "花海", meaning: "Floral Sea", artist: "Jay Chou",
        link: "https://open.spotify.com/album/0fkMjJ6DC98IHFWZWBC3c4" },
      { title: "爱错", meaning: "Love Gone Wrong", artist: "Leehom Wang",
        link: "https://open.spotify.com/album/5ZIVHMr3z5QzB2AB2zeSTm" }
    ]
  }
};
