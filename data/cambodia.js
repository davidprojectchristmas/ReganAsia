/* =====================================================================
   CAMBODIA: all the words for the CAMBODIA page.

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

REGAN_DATA["cambodia"] = {

  /* 1. THE ESSENTIALS ------------------------------------------------- */
  // Pictures: put them in the images/essentials folder and write the path
  // here, e.g. "images/essentials/cambodia-money.jpg". Use "" for no picture.
  essentials: {
    image: "images/essentials/cambodia-person.webp",   // picture at the very top
    capital: "Phnom Penh",
    languages: "Official = **Khmer**",
    englishSpeakers: "22%",
    timeZone: "Until March 28th: **7 hours ahead**\nAfter March 28th: **6 hours ahead**",
    currency: [
      "Cambodian riel",
      ["Also can use US dollars"]
    ],
    currencyImage: "images/essentials/cambodia-money.webp",  // picture under the currency
    holidays: [
      "**8th March** - International Women’s Day",
      "**14th-16th April** - Choul Chnam Thmey, Khmer New Year (expected dates: could still shift slightly)",
      ["Largest festival of the year", "Involves large water fight"],
      "**1st May** - Labour Day"
    ],
    roadSide: "Right (not Irish)",
    politics: [
      "Authoritarian",
      "Centre-right controlled",
      "Some censorship",
      "Has a King"
    ],
    emergency: "117 - Police\n119 - Ambulance\n118 - Fire\n+855 31 201 2345 - 24/7 Foreigner Hotline\n+855 12 942 484 - Tourist Police in Phnom Penh",
    embassy: "No Irish embassy in Cambodia. Must contact Vietnam embassy:\n+84 24 3974 3291",
    religions: "Buddhism"
  },

  /* 2. STAY OUT OF JAIL ---------------------------------------------- */
  jail: {
    bannedItems: [
      "Vapes",
      "Narcotics"
    ],
    doNot: [
      "Go close to Thai border",
      ["Tension between militaries"],
      "Insult their monarchy",
      "Criticise the government",
      "Buy Buddha statues as souvenirs",
      ["Need export permit"],
      "Join strangers’ card games (scam)",
      "Join protests",
      "Leave your passport as a deposit for anything",
      "Overstay your 30 day visa",
      "Try to bring Cambodian riel into or out of the country",
      "Stray from marked paths",
      ["Unexploded landmines"]
    ],
    pleaseDo: [
      "Complete Cambodian e-Arrival card before arrival",
      "Bring US dollars for visa and border fees"
    ],
    // The official document at the bottom of the section (Irish passport)
    entry: {
      stamp: "Visa needed",
      stay: "Up to 30 days",
      cost: "About US$30, bring cash if paying on arrival",
      toDo: [
        "Get an e-visa before you go, or a visa on arrival",
        ["evisa.gov.kh"],
        "Fill in the e-Arrival card in the 7 days before you arrive (free)",
        ["arrival.gov.kh"]
      ],
      passport: "At least 6 months left on it and 1 blank page",
      checked: "December 2026"
    }
  },

  /* 3. WOW. (culture and etiquette) ---------------------------------- */
  wow: [
    "🙏 Greet with the sampeah",
    [
      "Sampeah = palms together, small bow",
      [
        "Higher hands and lower bow, more respect",
        "Raise hands to face height for monks"
      ],
      "Always return the sampeah"
    ],
    "🚻 Men and women do not touch while greeting",
    "👒 Take any hat off when speaking to elders/monks",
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
      "Wait until elders have started eating before eating",
      "Leave a small bit of food on your plate to show there wasn’t too little"
    ],
    "In Angkor Wat (world’s largest religious monument)",
    ["Ensure knees and shoulders covered"],
    "Monks",
    [
      "Do not touch a monk or his robes",
      "To give a monk something, put it on the ground or pass it through another man",
      "Let monks pass on footpaths",
      "Don’t sit next to them on public transport",
      "Sit lower than monks and Buddha statues when possible"
    ],
    "✋ Don’t touch people’s heads",
    "🪑 Don’t put your feet up on tables",
    "🦶 Don’t point your feet at people or Buddha images",
    "🦵 Don’t stretch your legs out in front of other people when sitting",
    "🍬 Do not give sweets or money to children",
    ["Includes buying things from child sellers"],
    "Keep calm - raising your voice would “lose face”"
  ],

  /* 4. GETTING AROUND ------------------------------------------------ */
  gettingAround: {
    transport: [
      "🚌 Buses",
      [
        "Giant Ibis and Mekong Express are safe premium companies",
        ["Because they keep 2 drivers on overnight trips"],
        "Other buses are far less safe"
      ],
      "✈️ Flights",
      [
        "2 flights per day between Phnom Penh and Siem Reap",
        ["(centre SE and centre NW)"],
        "Airports are out of town"
      ],
      "🛺 Tuk-tuks (also called remorks from the French ‘remorque’ which = trailer)",
      [
        "Main form of transport used around towns",
        "Agree price before getting in"
      ],
      "🛵 Scooters",
      ["Need licence to legally ride alone"],
      "⚠️ Watch out for bag snatchers on motorbikes and landmines"
    ],
    taxiApps: [
      "Grab",
      ["images/apps/grab.jpg", "https://apps.apple.com/app/id647268330"],
      "⚠️ Use licensed taxis or a hotel pick-up from airports"
    ],
    payment: [
      "Many prices are in dollars and change given in riel",
      "Tuk-tuks mainly take cash",
      "Bakong Tourists app is the national bank’s app for visitors - link a card"
    ]
  },

  /* 5. BEFRIENDING THE LOCALS (phrases) ------------------------------ */
  // english = what it means, local = in the local script, sound = how to say it
  // note = a small extra line (optional), **two stars** = the part to stress
  phrases: [
    { english: "Hi", local: "សួស្តី", sound: "Sohss-dai",
      note: "For elders and monks, use the respectful chom-rape-soo" },
    { english: "Bye", local: "លាហើយ", sound: "Lee-uh haoy" },
    { english: "Thank you", local: "អរគុណ", sound: "Aw-koon" },
    { english: "Please", local: "សូម", sound: "Sohm" },
    { english: "One", local: "មួយ", sound: "Muay" },
    { english: "Two", local: "ពីរ", sound: "Pee" },
    { english: "Three", local: "បី", sound: "Bye" },
    { english: "Yes", local: "ចាស", sound: "Jah" },
    { english: "No", local: "ទេ", sound: "Tay" },
    { english: "Help!", local: "ជួយផង", sound: "Joay-pong" },
    { english: "Water", local: "ទឹកសុទ្ធ", sound: "Tuck-sot" },
    { english: "Sorry", local: "សូមទោស", sound: "Somm-toe" },
    { english: "How much?", local: "ថ្លៃប៉ុន្មាន", sound: "T’lai ponman" },
    { english: "Where is the toilet?", local: "បង្គន់នៅឯណា", sound: "Bong-kun no ah-neh" },
    { english: "I am Irish", local: "ខ្ញុំជាជនជាតិអៀរឡង់", sound: "K’nyom chee chuncheat earlong" },
    { english: "My name is Regan", local: "ខ្ញុំឈ្មោះ រីហ្គែន", sound: "K’nyom ch-moh Regan" }
  ],

  // The bonus phrase: NO English is shown in the app, only these two lines.
  // Pick ONE of these for this country (whichever is easiest to translate):
  //   "My hair is black", "Where can I buy a banana", "I love Liverpool",
  //   "I promise I am not racist", "It’s my birthday today",
  //   "Is that your real name?", "I’m confused"
  // Note it here so you remember which one you picked: My hair is black
  bonusPhrase: { local: "សក់ខ្ញុំពណ៌ខ្មៅ", sound: "Sack k’nyom po k’mao" },

  // Extra notes, shown in a "Good to know" box under the phrases.
  // Add as many as you like: [ "First note", "Second note" ]
  // To hide the box, delete all the notes so only [] is left.
  phraseNotes: [
    "Tone is less important here",
    "Say “no, thank you” to politely turn down something - “Tay aw-koon”"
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
      { month: "March", note: "Hotter and dry" },
      { month: "April", note: "Hottest month, thunderstorms" },
      { month: "May", note: "Hot, rainy season starts" },
      { month: "June", note: "Hot, humid, rain" }
    ],
    areas: [
      { name: "Siem Reap", map: "siemreap",
        day: [33, 35, 36, 35, 34], night: [22, 24, 26, 26, 26],
        places: "Angkor Wat" },
      { name: "Phnom Penh", map: "phnompenh",
        day: [33, 35, 36, 36, 35], night: [23, 25, 26, 26, 26],
        places: "" },
      { name: "Northeast", map: "northeast",
        day: [34, 35, 36, 35, 33], night: [22, 24, 26, 25, 25],
        places: "Stung Treng" },
      { name: "South coast", map: "south",
        day: [32, 32, 33, 33, 31], night: [23, 24, 25, 26, 26],
        places: "Kampot" },
      { name: "Southwest coast", map: "southwest",
        day: [33, 33, 34, 33, 32], night: [23, 25, 25, 25, 24],
        places: "Koh Kong" }
    ],
    disasters: [
      "Extreme heat",
      "Lightning and storms",
      "Toxic smoke from forest fires",
      "Floods",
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
      where: "All over the place, especially at Angkor around sunrise and sunset. Creepy little bastards.",
      whatToDo: "Use a strong DEET repellent (up to 50%), day and night. Put it on after sun cream. Wear long sleeves and sleep under a net. Unfortunately 4 pillows will not do anything to help you.",
      weakness: "Wind. It’s a terrible flyer so point a fan at yourself. Wouldn't recommend blowing air at it though.",
      ifItGetsYou: "Don't scratch yourself. It can get infected and you also would look flea-ridden. If you get a fever, a bad headache or aching joints, see a doctor as soon as you can. Take paracetamol, **not ibuprofen or aspirin**, until they rule out dengue fever (horrible)."
    },
    {
      name: "Stray dog",
      emoji: "🐕",
      image: "images/wildlife/stray-dog.webp",
      where: "Beaches, side streets and temples.",
      whatToDo: "Stand still, arms by your sides, and look away. I don't care if it has a foot missing or anything - don't give it attention. Don’t run. When it calms down a bit, back away slowly.",
      weakness: "Boredom. If you don’t run, there’s nothing to chase.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don't just wait until it’s convenient."
    },
    {
      name: "Long-tailed macaque",
      emoji: "🐒",
      image: "images/wildlife/long-tailed-macaque.webp",
      where: "Around the Angkor temples, waiting for a picnic. It works in a gang - not Albanian.",
      whatToDo: "Hide food, drinks, sunglasses and plastic bags. Don’t stare or show your teeth, because it takes that as a threat. So curb your intensely friendly instinct to smile at everything and everyone. Walk away slowly.",
      weakness: "Being ignored. No snacks, no interest. I can relate to this a lot. Not about you, but about general life.",
      ifItGetsYou: "Wash it with soap and water for 15 minutes, then go straight to a hospital for rabies injections, **even for a scratch**. Don’t just wait until it’s convenient."
    },
    {
      name: "Indochinese spitting cobra",
      emoji: "🐍",
      image: "images/wildlife/spitting-cobra.webp",
      credit: { by: "Tontanthailand", link: "https://commons.wikimedia.org/wiki/File:Naja-siamensis-indochinese-spitting-cobra-southwest-thailand.jpg",
                licence: "CC BY-SA 4.0", licenceLink: "https://creativecommons.org/licenses/by-sa/4.0/" },
      where: "Fields, long grass and villages, mostly at night.",
      whatToDo: "Turn your face away and back off, because it can spit venom a couple of metres. And yes. Remember the difference between venomous and poisonous. Of course, never try to move it.",
      weakness: "Glasses. Sunglasses or ordinary ones block most of the spit. I heard apparently a fringe helps. Or just giving your boyfriend a picture of you with a fringe.",
      ifItGetsYou: "**In your eyes:** rinse them with lots of water straight away, keep going, and get to a hospital.\n**If it bites:** Call 119, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    },
    {
      name: "White-lipped pit viper",
      emoji: "🐍",
      image: "images/wildlife/white-lipped-pit-viper.webp",
      where: "Bushes, bamboo and low branches, mostly at night. It’s bright green.",
      whatToDo: "Step back and leave it be. Look before you put your hand on a branch or railing.",
      weakness: "A torch. It barely moves, so it’s easy to avoid once you’ve seen it. If you see it.",
      ifItGetsYou: "Call 119, or get to a hospital straight away. Keep the bitten arm or leg still and take off your rings. Don’t cut it, suck it or tie anything tight around it."
    }
  ],

  /* 8. BEING A WOMAN ------------------------------------------------- */
  woman: {
    // How women are seen here
    views: [
      "Girls used to be taught the Chbab Srey, an old poem telling women to be quiet, modest and obedient. Its ideas are still around, but younger people in cities are leaving them behind. I for one am glad this isn't an Irish mentality. The poem itself. Not the leaving it behind.",
      "Women run most of the market stalls and small shops, and often look after the family’s money. In case you were wondering.",
      "People may ask if you’re married or have children. They’re being friendly, not rude. If you pretend to anyone that we have a child called Hoggie, I will take this whole website down and remind you that your hair is black every day for a full year."
    ],
    challenges: [
      "Women can’t touch monks or hand them things. Ditto.",
      "Phones and bags get snatched by people on motorbikes. Wear your bag across your front, away from the road. With your bag, I think they'd have to take you as well considering its size.",
      "Watch your drink in Siem Reap and Sihanoukville, and use Grab or PassApp at night."
    ],
    benefits: [
      "Siem Reap is full of other people travelling alone. I don't know how this can be true but don't doubt the research.",
      "There are lots of cafés and craft shops run by and for Cambodian women, and they’re great. Allegedly.",
      "People are very protective of guests, so ask a shop or hotel if you need help."
    ],
    // Women, Peace and Security (WPS) Index, from Georgetown University.
    // Numbers without quotes.
    wps: { rank: 104, score: 0.667, outOf: 181, edition: "2025/26" }
  },

  /* 9. PUT THAT ON A TSHIRT (hidden gem) ----------------------------- */
  // print: the drawing on the T-shirt (see js/tshirt.js).
  // mapLink: where the location button goes. dot: where the dot sits on the
  // little map (how far across, how far down).
  // image: a photo of the spot, if you add one, e.g. "images/spots/cambodia.jpg"
  tshirt: {
    name: "The Ta Prohm Dinosaur",
    print: "dinosaur",
    image: "",
    goodFor: ["🎬 Films", "🏛️ History", "🦕 Animals (sort of)"],
    why: [
      "Carved into an 800-year-old temple is a tiny animal that looks exactly like a stegosaurus. Nobody can fully explain it. I can. It's a tiny animal that looks exactly like a stegosaurus.",
      "It’s also thought to be a rhino or a boar in front of some leaves. If that's a rhino, then someone else out there has your artistic skills. That's all I will say.",
      "It’s the same temple used in Tomb Raider, with giant tree roots pouring over the walls. Most people walk straight past the dinosaur but I think that's the coolest bit. I never saw Tomb Raider shockingly."
    ],
    where: "Angkor, Siem Reap",
    mapLink: "https://www.google.com/maps/search/?api=1&query=Ta%20Prohm%20Temple%20Siem%20Reap",
    dot: [112, 86],
    open: "Daytime. Go early, before the tour groups",
    price: "Included in the Angkor pass: $37 for 1 day, $62 for 3 days",
    tips: [
      "It’s in a doorway called Gopura III, east of the middle, in a column of little round carvings. It’s only about 30 cm wide, so save a photo of it or ask any guard for “the dinosaur”.",
      "Buy your pass from Angkor Enterprise (the official seller), and cover your shoulders and knees."
    ],
    checked: "December 2026"
  },

  /* 10. FOREIGN MEDIA ------------------------------------------------ */
  // The top 5 songs, from number 1 down. link: the album on Spotify.
  // meaning: an English (or easier to read) name for the song, if it needs one.
  // chart: where the top 5 comes from. note: an extra line underneath, or "".
  media: {
    chart: "There’s no official yearly chart for Cambodia, so these are the 2026 songs on Spotify with the most YouTube plays there (up to October)",
    note: "",
    songs: [
      { title: "មេតំបន់", meaning: "Me Tambon", artist: "Tep Piseth",
        link: "https://open.spotify.com/album/0XJ4nBLq0RZMlVf43WFIIm" },
      { title: "WAY YOU ARE", artist: "Jady, Jenna Norodom",
        link: "https://open.spotify.com/album/1yyOAKgM3XIqNgjs4Fm79U" },
      { title: "នារី High Show V2", meaning: "Neary High Show V2", artist: "Thanz",
        link: "https://open.spotify.com/album/4FPUvwlPiq1OKNgxhWj2Su" },
      { title: "BLUE STORY", artist: "VannDa",
        link: "https://open.spotify.com/album/1JKvdDu4kB4TLT49R065rv" },
      { title: "ជនទី៣", meaning: "The Third Person", artist: "Pich Solikah",
        link: "https://open.spotify.com/album/58ywfJQcWDvTxJvl7ziu8S" }
    ]
  }
};
