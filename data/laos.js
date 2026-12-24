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
    "Locals may say Lee-gan as no strong ‘r’ sound. This isn't racist, it's just factual"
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
      where: "All over the place, especially by the Mekong and in the rainy season. Creepy little bastards.",
      whatToDo: "Use a strong DEET repellent (up to 50%), day and night. Put it on after sun cream. Wear long sleeves and sleep under a net. Unfortunately 4 pillows will not do anything to help you.",
      weakness: "Wind. It’s a terrible flyer so point a fan at yourself. Wouldn't recommend blowing air at it though.",
      ifItGetsYou: "Don't scratch yourself. It can get infected and you also would look flea-ridden. If you get a fever, a bad headache or aching joints, see a doctor as soon as you can. Take paracetamol, **not ibuprofen or aspirin**, until they rule out dengue fever (horrible)."
    },
    {
      name: "Stray dog",
      emoji: "🐕",
      image: "images/wildlife/stray-dog.webp",
      where: "Villages, temples and guesthouse steps, often at night.",
      whatToDo: "Stand still, arms by your sides, and look away. I don't care if it has a foot missing or anything - don't give it attention. Don’t run. When it calms down a bit, back away slowly.",
      weakness: "Boredom. If you don’t run, there’s nothing to chase.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don't just wait until it’s convenient."
    },
    {
      name: "Malayan pit viper",
      emoji: "🐍",
      image: "images/wildlife/malayan-pit-viper.webp",
      credit: { by: "Gerard Chartier", link: "https://commons.wikimedia.org/wiki/File:Calloselasma_rhodostoma_102037313.jpg",
                licence: "CC BY 4.0", licenceLink: "https://creativecommons.org/licenses/by/4.0/" },
      where: "Dead leaves on forest paths and in plantations. It’s very well hidden and doesn’t move when you get close. I know this is me saying something is difficult to spot but trust that this is an objective perspective.",
      whatToDo: "Stop and step back the way you came. Stay on clear paths, and watch where you put your feet and hands.",
      weakness: "Shoes and a torch. Wear closed shoes in the forest, never flip-flops. I know you love your flip flops.",
      ifItGetsYou: "Call 1195, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    },
    {
      name: "Giant centipede",
      emoji: "🐛",
      image: "images/wildlife/giant-centipede.webp",
      where: "Damp, dark places: under logs, in bathrooms and inside shoes. Your shoes.",
      whatToDo: "Don’t pick it up or flick it with your hand. Let it leave, or trap it under a bowl to dissect and eat later.",
      weakness: "Your shoes. Shake them out every morning, before your foot finds it first.",
      ifItGetsYou: "Wash it with soap and water. Hot (not scalding) water or an ice pack both help, and so do painkillers. See a doctor if you feel unwell or it gets worse."
    },
    {
      name: "Asian forest scorpion",
      emoji: "🦂",
      image: "images/wildlife/asian-forest-scorpion.webp",
      where: "Forest floors, under rocks and in woodpiles, mostly at night.",
      whatToDo: "Leave it alone and step away. Again this feels stupid to say but I have to. I don't want there to be any confusion. Becasue of my miscommunication obviously, not due to any fault on your part. Also don’t lift rocks or logs with bare hands.",
      weakness: "UV light. It glows bright blue-green under one, so even I couldn't miss it. Just use your nearest UV light source because why not.",
      ifItGetsYou: "It usually feels like a bad bee sting, only it is far less likely you will be allergic. Wash it, cool it and take a painkiller. See a doctor if you feel unwell."
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    // How women are seen here
    views: [
      "In many Lao families the youngest daughter stays with her parents and inherits the family home.",
      "Women run most of the markets, but far fewer hold power in villages and politics.",
      "People are gentle and a bit shy. Loud behaviour can embarrass them. I know how outward and vocal you can be with regard to swearing in front of customers, but don't try this here."
    ],
    challenges: [
      "Women can’t touch monks or hand them things, including at the morning alms giving. Again, don't try break this ancient tradition.",
      "Streets get very dark and quiet early. Take a tuk-tuk after dark rather than walking alone.",
      "Watch your drink in Vang Vieng and Vientiane, and avoid free or homemade spirits."
    ],
    benefits: [
      "Street hassle is rare, and people mostly leave you alone.",
      "Buying a handwoven sinh supports the women who made it, and it gets you lots of smiles. Excellent.",
      "Family guesthouses are often run by a woman who will look out for you. Do not depend on this."
    ],
    // Women, Peace and Security (WPS) Index, from Georgetown University.
    // Numbers without quotes.
    wps: { rank: 83, score: 0.698, outOf: 181, edition: "2025/26" }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  // print: the drawing on the T-shirt (see js/tshirt.js).
  // mapLink: where the location button goes. dot: where the dot sits on the
  // little map (how far across, how far down).
  // image: a photo of the spot, if you add one, e.g. "images/spots/laos.jpg"
  tshirt: {
    name: "Laos Buffalo Dairy",
    print: "buffalo",
    image: "",
    goodFor: ["🐃 Animals", "🍦 Ice cream"],
    why: [
      "A small farm where you can feed, wash and walk water buffalo, and meet the calves. They rent the buffalos from locals which could be considered dairy prosititution. Allegedly this is ethical.",
      "They do also look after their health and give them back in better shape.",
      "They turn the milk into cheese and ice cream, in flavours like lemongrass and coconut. How just fantastic and tasty and wonderful. Lemongrass. "
    ],
    where: "Near Luang Prabang",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Laos%20Buffalo%20Dairy%20Luang%20Prabang",
    dot: [93, 134],
    open: "Daytime. Message them for tour times",
    price: "About 220,000 kip for the short tour",
    tips: [
      "Do it on the same day as Kuang Si. There’s a rescue centre for bears beside the waterfall, so you can kill two animals with one stone. Maybe one of my rare, less suitable metaphors.",
      "Wear shoes that can get muddy, and leave room for ice cream. I can't remember if you told me you like ice cream, but I'm assuming. If you don't, then don't."
    ],
    checked: "December 2026"
  },

  /* 10. FOREIGN MEDIA ------------------------------------------------ */
  // The top 5 songs, from number 1 down. link: the album on Spotify.
  // meaning: an English (or easier to read) name for the song, if it needs one.
  // chart: where the top 5 comes from. note: an extra line underneath, or "".
  media: {
    chart: "There’s no official yearly chart for Laos, so these are the 2026 songs on Spotify with the most YouTube plays there (up to October)",
    note: "",
    songs: [
      { title: "ຕາຍຍ້ອນກຽດ", meaning: "Tai Nyon Kiat", artist: "Tee Oudalay",
        link: "https://open.spotify.com/album/3NHovZbAPRenjVieTAMdSi" },
      { title: "เพราะพี่รักจริง", meaning: "Because I Really Love You", lang: "th", artist: "Nueng BK Band",
        link: "https://open.spotify.com/album/5h5pvxWR5Qo0EMc2kfXjwC" },
      { title: "ເປັນໄປບໍ່ໄດ້", meaning: "Impossible", artist: "Youd Salavan",
        link: "https://open.spotify.com/album/6oEiBW6Qs3L5ohDLpwttgY" },
      { title: "ทิ้งกันไม่ได้หรอก", meaning: "You Can’t Leave Me", lang: "th", artist: "JSPKK",
        link: "https://open.spotify.com/album/1gJ9DBHslRmnIMBSm218o6" },
      { title: "นาฬิกาทราย", meaning: "Hourglass", lang: "th", artist: "BOWKYLION, Joey Phuwasit",
        link: "https://open.spotify.com/album/0uOFuflrHAMrKt3CXmtOsW" }
    ]
  }
};
