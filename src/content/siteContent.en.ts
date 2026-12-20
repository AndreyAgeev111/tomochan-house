import { siteContent } from "./siteContent";
import { getGolfTournament } from "./golfTournament";

// Keep prices, links, IDs and the business calendar in the shared Japanese source.
const menuNames: Record<(typeof siteContent.menu.items)[number]["name"], string> = {
  トンテキ: "Pork steak",
  チーズスティック: "Cheese sticks",
  "海苔クリームチーズのせ（４枚）": "Nori with cream cheese (4 pieces)",
  茄子揚げ: "Fried eggplant",
  フライドポテト: "French fries",
  揚げ餅と茄子のお浸し: "Fried mochi and eggplant in dashi",
  豚肉とキムチ炒め: "Stir-fried pork and kimchi",
  かつ煮: "Pork cutlet simmered with egg",
  焼きそば: "Yakisoba noodles",
  昔ながらのナポリタン: "Classic Japanese tomato spaghetti",
  焼きそばピザ: "Yakisoba pizza",
  ポップコーン: "Popcorn",
  アスパラと生ハムのクリームチーズ春巻き: "Asparagus, prosciutto and cream cheese spring rolls",
  アサヒスーパードライ: "Asahi Super Dry",
  グレープフルーツサワー: "Grapefruit sour",
  レモンサワー: "Lemon sour",
  シークヮーサーサワー: "Shikuwasa citrus sour",
  角ハイボール: "Suntory Kaku highball",
  ウーロンハイ: "Shochu with oolong tea",
  お茶割り: "Shochu with green tea",
  ホッピー: "Hoppy",
  芋麦: "Sweet potato or barley shochu",
  ひげ茶割り: "Shochu with corn silk tea",
  ハウスワイン: "House wine",
  キンミヤ: "Kinmiya shochu",
  "吉四六(麦)": "Kitchomu barley shochu",
  陸: "Riku whisky",
  赤霧島: "Aka Kirishima shochu",
  "黒霧島(芋)": "Kuro Kirishima sweet potato shochu",
  サントリー角: "Suntory Kaku whisky",
  オールドパー: "Old Parr whisky",
  白州: "Hakushu whisky",
  山崎: "Yamazaki whisky",
  イチローズモルト: "Ichiro’s Malt",
  テキーラ１８００: "1800 Tequila",
  "テキーラいちご味、メロン味": "Strawberry or melon tequila",
  モエ: "Moët & Chandon",
  ヴーヴ: "Veuve Clicquot",
  ドンペリ: "Dom Pérignon",
  コーラ: "Cola",
  ジンジャエール: "Ginger ale",
  ウーロン茶: "Oolong tea",
  カテキン茶: "Catechin green tea",
  グレープフルーツジュース: "Grapefruit juice",
  炭酸: "Soda water",
};

const menuDescriptions = {
  "中サイズは別途¥300": "Extra shochu refill: ¥300",
  ショット: "Shot",
  シャンパン: "Champagne",
  ソフトドリンク: "Soft drink",
};

const navLabels: Record<(typeof siteContent.nav)[number]["id"], string> = {
  home: "Home",
  about: "About",
  menu: "Menu",
  events: "Calendar",
  gallery: "Gallery",
  youtube: "YouTube",
  access: "Access",
  contact: "Contact",
  reviews: "Reviews",
};

const golfTournament = getGolfTournament("en");

export const siteContentEn = {
  ...siteContent,
  business: {
    ...siteContent.business,
    name: "Tomochan House",
    nameRuby: "ともちゃん家",
    tagline: "A cozy izakaya in Ikebukuro · Karaoke & home cooking",
    description:
      "A friendly karaoke izakaya where you can relax, enjoy a drink and sing your heart out.",
    address: "Ichi Building, Room 301, 2-5-4 Ikebukuro, Toshima-ku, Tokyo",
    addressShort: "5 minutes on foot from Ikebukuro Station",
    hours: [
      { day: "Mon–Fri", time: "19:00–04:00" },
      { day: "Sat, Sun & holidays", time: "19:00–04:00" },
    ],
    closed: "Irregular closing days. Please check Instagram.",
    specialFeatures: [
      {
        icon: "🎤",
        label: "Unlimited karaoke",
        description: "Sing as much as you like, with no time limit",
      },
      { icon: "🍚", label: "Home cooking", description: "Handmade dishes prepared with care" },
      {
        icon: "👥",
        label: "Make yourself at home",
        description: "Come on your own or with friends",
      },
    ],
  },
  nav: siteContent.nav.map((item) => ({ ...item, label: navLabels[item.id] })),
  hero: {
    ...siteContent.hero,
    title: "Welcome to Tomochan House",
    subtitle: "Stay awhile, sing for free and make yourself at home at our cozy Ikebukuro izakaya.",
    badges: [
      "🏮 Karaoke izakaya in Ikebukuro",
      "🍲 Tomoko’s home cooking",
      "🐱 Unlimited karaoke",
      "No time limit",
    ],
    ctas: [
      { ...siteContent.hero.ctas[0], label: "Explore the menu" },
      { ...siteContent.hero.ctas[1], label: "Bookings & inquiries" },
    ],
  },
  about: {
    title: "About us",
    sections: [
      {
        heading: "A little home in Ikebukuro",
        content:
          "Warm homemade food and our cheerful host, Tomoko, welcome you to a place that feels like home. Chat with friends, sing your favorite karaoke songs or make new friends over a drink. Leave with a full stomach and a happy heart.",
      },
      {
        heading: "Small, friendly and relaxed",
        content:
          "We have four counter seats and one booth, so you can enjoy a visit on your own or with a group.\nKaraoke is free and there is no time limit, so there is no need to rush.\nWe can also arrange food and all-you-can-drink plans to suit your budget.",
      },
      {
        heading: "Your first visit",
        content:
          "There is no need to feel nervous about your first visit. Once you settle in, you may find it hard to leave!\nIf you have any questions, just send us a DM on Instagram.",
      },
    ],
    mascot: {
      ...siteContent.about.mascot,
      name: "Ku-chan",
      description:
        "Part of the Tomochan House family\nA regular star of our Instagram Stories!\nSet charge: men ¥2,500 / women ¥2,000\nStay as long as you like, with no extra time charge. Meow!",
    },
  },
  menu: {
    title: "Menu favorites",
    intro:
      "Craving something special? Ask Tomoko in advance — she might be able to make it for you!",
    categories: ["Food", "Drinks"],
    items: siteContent.menu.items.map((item) => ({
      ...item,
      category: item.category === "料理" ? "Food" : "Drinks",
      name: menuNames[item.name],
      price: item.price === "¥800〜" ? "¥800+" : item.price,
      ...("description" in item ? { description: menuDescriptions[item.description] } : {}),
    })),
  },
  events: {
    ...siteContent.events,
    title: "Calendar & events",
    intro: "Opening days and upcoming events at Tomochan House.",
    note: "We are also open on some Sundays and Mondays.\nPlease check Instagram for the latest updates.",
    monthlyEvents: [
      {
        ...siteContent.events.monthlyEvents[0],
        date: "Last day of every month",
        event: "Special menu dishes",
      },
      {
        ...siteContent.events.monthlyEvents[1],
        date: "December 11–13, 2026 (Fri–Sun)",
        event: "Tomochan House 2nd anniversary",
      },
      {
        ...siteContent.events.monthlyEvents[2],
        date: "Bookings & inquiries welcome",
        event: "Book your year-end party",
      },
      {
        ...siteContent.events.monthlyEvents[3],
        date: golfTournament.date,
        event: "Our first golf tournament of 2027",
      },
    ],
    holidays: [
      { date: "First Monday of the month", reason: "Regular closing day" },
      { date: "New Year period", reason: "Please check with us" },
    ],
    specialEvent: golfTournament,
  },
  gallery: {
    ...siteContent.gallery,
    title: "Gallery",
    description: "Take a look around Tomochan House.",
    images: siteContent.gallery.images.map((image, i) => ({
      ...image,
      alt: `Tomochan House: ${["booth seating", "counter seating", "yukata event"][i]}`,
      caption: ["Booth seating", "At the counter", "Yukata event"][i],
    })),
  },
  instagram: {
    ...siteContent.instagram,
    title: "Instagram",
    bio: "🐱 Drinks, karaoke and good company in Ikebukuro 🍺",
    cta: "Follow us for the latest updates!",
    ctaTitle: "Find us on Instagram",
    ctaDescription:
      "We share news, daily menu favorites and updates from the bar on Instagram.\nFollow along to see what is happening at Tomochan House.",
  },
  access: {
    ...siteContent.access,
    title: "Getting here",
    address: "Ichi Building, Room 301, 2-5-4 Ikebukuro, Toshima-ku, Tokyo",
    transit: "5 minutes on foot from JR or Tokyo Metro Ikebukuro Station",
    directions: [
      "Leave JR Ikebukuro Station via the East Exit and head north along Meiji-dori.",
      "Continue east along Sunshine-dori.",
      "Near Ikebukuro Central Library, turn into the alley on your left and look for our sign.",
      "We are in Room 301, on the third floor of the Ichi Building.",
    ],
  },
  contact: {
    ...siteContent.contact,
    title: "Bookings & inquiries",
    intro: "Get in touch to book a visit or ask us anything.",
    ctas: [
      { ...siteContent.contact.ctas[0], method: "Instagram DM" },
      { ...siteContent.contact.ctas[1], method: "Call us" },
    ],
    hours: "Opening hours: Mon–Fri 19:00–04:00 / Sat, Sun & holidays 19:00–04:00",
    faq: [
      {
        q: "Is it OK if this is my first visit?",
        a: "Of course! First-time visitors are very welcome. If you are unsure about anything, send us a DM and we will tell you a little about the bar.",
      },
      {
        q: "How can I pay?",
        a: "We accept cash, credit cards (Visa, Mastercard and JCB), PayPay and other QR code payments.",
      },
      {
        q: "Can I come on my own?",
        a: "Absolutely. Many of our guests come on their own, and we have counter seats too.",
      },
      {
        q: "Can I book the whole bar?",
        a: "Yes. Please send us a DM on Instagram for details.",
      },
      {
        q: "Can I bring my own food?",
        a: "Outside food is generally not allowed. We hope you will enjoy Tomoko’s homemade dishes instead.",
      },
    ],
  },
  reviews: {
    ...siteContent.reviews,
    title: "Tell us about your visit",
    testimonials: siteContent.reviews.testimonials.map((review, i) => ({
      ...review,
      text: [
        "Such a welcoming place, and affordable too! Everyone has fun singing karaoke together — I really recommend it. Some great singers come here regularly!",
        "The food is delicious and the drinks are reasonably priced 😆 It is such a friendly place that it makes me want to come back 🥹",
        "I have been here for drinks many times 🍻\nTomoko is wonderful: always smiling, kind and fun to talk to. Best of all, the food is homemade and delicious!\nA drink with that lovely food is the best 😭✨\nWith karaoke too, I always end up staying longer than planned 😂\nThank you, as always 🍀\nI will be back for another drink soon 🍻",
        "There is plenty of food on the menu, so it is a great first stop for the evening.\nThe atmosphere is so welcoming that I had a lovely time even on my own ♪",
      ][i],
    })),
    cta: { ...siteContent.reviews.cta, text: "Leave a review on Google Maps" },
    mascotMessage:
      "A message from Ku-chan: thank you for taking the time to leave a review! Your feedback helps us make every visit better.",
  },
  youtube: {
    ...siteContent.youtube,
    subtitle: "Get a feel for Tomochan House.",
    channelName: "Yoru ni Saku Hitotachi",
    channelDescription:
      "A documentary series about bar owners, regular guests and scenes that only appear after dark, exploring the people behind Japan’s nightlife.",
    description:
      "Tomochan House was featured on the documentary channel Yoru ni Saku Hitotachi. Meet Tomoko, get to know our regulars and discover the warm, welcoming atmosphere of the bar.",
    highlights: [
      {
        icon: "👩",
        title: "Tomoko’s story",
        content:
          "Hear how her experience in different industries inspired her to open a place where friends could gather.",
      },
      {
        icon: "👥",
        title: "The people who make it special",
        content:
          "Discover an affordable spot with unlimited karaoke, good company and close connections with our guests.",
      },
    ],
    promotion: {
      ...siteContent.youtube.promotion,
      text: "Subscribe to the Snack Navi channel by March for 10% off a bottle.",
      subtext: "Just show Tomoko your subscription.",
    },
  },
  news: [
    {
      ...siteContent.news[0],
      title: "Join our first golf tournament of 2027",
      content:
        "January 20 (Wed) at Prestige Country Club. Meet at 7:25; tee-off at 7:56. Join us at Tomochan House afterwards!",
    },
    {
      ...siteContent.news[1],
      title: "Our 2nd anniversary celebration",
      content:
        "Celebrate two years of Tomochan House with us on December 11–13 (Fri–Sun). We will be serving extra-special otoshi appetizers throughout the event!",
    },
    {
      ...siteContent.news[2],
      title: "Year-end party bookings are open",
      content:
        "Raise a glass to the end of the year. We can arrange food and all-you-can-drink plans to suit your group. Send us a DM or give us a call.",
    },
  ],
};
