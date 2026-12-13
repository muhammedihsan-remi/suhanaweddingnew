/**
 * =========================================================================
 * WEDDING WEBSITE CONFIGURATION (ഈ ഫയലിൽ മാത്രം വിവരങ്ങൾ മാറ്റിയാൽ മതി!)
 * =========================================================================
 */
const WEDDING_CONFIG = {
  // 1. Couple Names & Monogram
  partner1: "Suhana M",
  partner2: "Adil M",
  monogram: "S&A",

  // 2. Wedding Date & Time
  weddingDateISO: "2026-12-26T10:00:00",
  heroDate: "26 December 2026",
  numericDate: "26.12.2026",
  ceremonyTimeCaps: "AT IN THE MORNING",
  fullDateSentence: "Saturday, the twentysixth of December<br>at Ten In The Morning",
  seeYouDate: "Saturday, 26 12 2026",

  // 3. Calendar Display Settings (Month is 0-indexed: 0 = Jan, 7 = Aug)
  calendar: {
    year: 2026,
    monthIndex: 11, // August
    monthName: "December",
    highlightDay: 26
  },

  // 4. Venue & Travel Information
  venueName: "At Our Home",
  venueAddress: "Padinjarathara",
  venueDateSub: "Saturday, the twenty sixth of December  from 10 o'clock",
  googleMapsUrl: "https://www.google.com/maps?q=11.678008395154158,75.97460588591255",
  venuePhoto: "",
  travelCar: "Free parking.",
  travelShuttle: "Near by Padinjarathara Juma Masjid.",

  // 5. Invitation Letter Text & Back Photo
  letterGreeting: "Dear family &\nfriends",
  letterMessage:
    "We are getting married and we would love to share this day with the people closest to us. It would mean the world to see you there.",
  letterBackPhoto:
    "assets/images/letter.jpg",

  // 6. Winding Timeline Schedule ("THE DAY")
  timelineEvents: [
    {
      time: "10:00 Am",
      title: "WELCOME DRINKS",
      subtitle: "In Our Home",
      icon: "drinks"
    },
    {
      time: "11:00 Am",
      title: "CEREMONY",
      icon: "rings"
    },
    {
      time: "12:00",
      title: "PHOTOS & COCKTAILS",
      subtitle: "By the Hall",
      icon: "camera"
    },
    {
      time: "1:00 pm",
      title: "Lunch",
      subtitle: "Main hall",
      icon: "Lunch"
    },

    {
      time: "3:30 pm",
      title: "SHUTTLE TO TOWN",
      subtitle: "From the main gate",
      icon: "shuttle"
    }
  ],

  // 7. @image3 Heart-Shaped Collage Photos (40 Tiles)
  heartPhotos: [
    "assets/images/heart (1).jpeg",
    "assets/images/heart (2).jpeg",
    "assets/images/heart (3).jpeg",
    "assets/images/heart (4).jpeg",
    "assets/images/heart (5).jpeg",
    "assets/images/heart (6).jpeg",
    "assets/images/heart (7).jpeg",
    "assets/images/heart (8).jpeg",
    "assets/images/heart (9).jpeg",
    "assets/images/heart (10).jpeg",
    "assets/images/heart (11).jpeg",
    "assets/images/heart (12).jpeg",
    "assets/images/heart (13).jpeg",
    "assets/images/heart (14).jpeg",
    "assets/images/heart (15).jpeg",
  ],

  // 8. Footer Bride & Groom Portrait (Image 4)
  // നിങ്ങളുടെ Bride & Groom ഫോട്ടോ 'assets/images/couple-footer.jpg' ആയി ഇട്ട ശേഷം ഇവിടെ മാറ്റുക
  footerCouplePhoto:
    "assets/images/couple.jpeg",

  // 9. Falling Red Rose Petals Settings (Appears after box opens)
  rosePetals: {
    enabled: true,
    count: 24,
    speed: 0.95
  }
};