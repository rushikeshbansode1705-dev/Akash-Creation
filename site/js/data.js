/* ==========================================================================
   Akash Creation — site data
   Edit this file to update contact details, services or portfolio entries.
   Every project image lives in assets/projects/ (full size) and
   assets/projects/thumbs/ (grid thumbnails, same file name).
   ========================================================================== */

window.AC_DATA = {
  business: {
    name: "Akash Creation",
    phonePrimary: "+91 91565 82343",
    phonePrimaryRaw: "+919156582343",
    phoneSecondary: "074998 87637",
    phoneSecondaryRaw: "+917499887637",
    whatsapp: "917499887637",
    address: "Thite Wasti, Bank of Baroda Lane, Chitragar Chowk, Kharadi, Pune 411014",
    mapShareUrl: "https://maps.app.goo.gl/D6Vy3VTjqoJQjXmY9",
    mapCoords: "18.5456640,73.9391100",
    // Opening hours, IST. 0 = Sunday … 6 = Saturday. null = closed.
    hours: { 0: null, 1: [10, 22], 2: [10, 22], 3: [10, 22], 4: [10, 22], 5: [10, 22], 6: [10, 22] }
  },

  categories: [
    { id: "all",    label: "All work" },
    { id: "led",    label: "LED & Illuminated" },
    { id: "3d",     label: "3D Letters" },
    { id: "acp",    label: "ACP Shopfronts" },
    { id: "custom", label: "Custom Fabrication" }
  ],

  services: [
    {
      id: "led", num: "01", title: "LED Sign Boards",
      text: "Front-lit, back-lit and halo-lit letters and boards that keep your shop readable after dark.",
      tags: ["Front-lit", "Halo / back-lit", "Pixel LED"]
    },
    {
      id: "3d", num: "02", title: "3D Letters",
      text: "Acrylic, mirror and metal-finish letters built up with real depth, for facades and reception walls.",
      tags: ["Acrylic", "Mirror finish", "Raised logos"]
    },
    {
      id: "acp", num: "03", title: "ACP Paneling",
      text: "Aluminium composite panel fascias and full shopfront paneling, finished with your brand colours and lettering.",
      tags: ["Fascia boards", "Full shopfronts", "Outdoor"]
    },
    {
      id: "glow", num: "04", title: "Glow Sign Boards",
      text: "Backlit glow sign boards that light up your shop name evenly, day and night, at a budget-friendly price.",
      tags: ["Backlit", "Shop boards", "Budget-friendly"],
      filter: "led"
    },
    {
      id: "neon", num: "05", title: "Neon Sign Boards",
      text: "Custom neon signs in your choice of words, logo and colour, for shopfronts, cafes, events and interiors.",
      tags: ["Custom neon", "Logos & text", "Indoor / outdoor"],
      filter: "led"
    },
    {
      id: "print", num: "06", title: "Flex Printing",
      text: "Printed flex banners and boards for shop signs, menus, promotions and events.",
      tags: ["Flex banners", "Menu boards", "Promotions"],
      filter: "custom"
    },
    {
      id: "engrave", num: "07", title: "Carving & Engraving",
      text: "Carved and engraved names, logos and patterns for name plates, panels and decorative pieces.",
      tags: ["Carving", "Engraving", "Name plates"],
      filter: "custom"
    },
    {
      id: "gifts", num: "08", title: "Customised Gifts",
      text: "Personalised gifts made with your name, logo or message, for occasions, clients and corporate events.",
      tags: ["Personalised", "Corporate gifts", "Occasions"],
      filter: null
    },
    {
      id: "custom", num: "09", title: "Custom Signage & Fabrication",
      text: "Office branding, marquee bulb letters, decorative panels and one-off pieces built in our own workshop.",
      tags: ["Office branding", "Marquee letters", "One-off builds"]
    }
  ],

  /* Landscape photos — shown as wide tiles in the grid. */
  wideProjects: [2, 3, 4, 6, 8, 11, 13, 14, 15, 16, 17],

  /* 30 completed projects — all images from the original portfolio file. */
  projects: [
    { n: 1,  title: "Gitai Lawns & Banquets", cat: "3d",     detail: "3D acrylic letters and logo on wood-finish board, in the workshop" },
    { n: 2,  title: "Aerofleaa",              cat: "custom", detail: "Marquee bulb letters during fabrication" },
    { n: 3,  title: "Bharat Electronics",     cat: "led",    detail: "Illuminated landmark letters at night" },
    { n: 4,  title: "Sudama Bhel",            cat: "custom", detail: "Printed product board" },
    { n: 5,  title: "Deshmukh Wada",          cat: "led",    detail: "Lit Marathi letters and logo" },
    { n: 6,  title: "Gitai Sport Complex",    cat: "3d",     detail: "Raised letters on gloss black board" },
    { n: 7,  title: "Gitai Sport Complex",    cat: "3d",     detail: "Side view showing letter depth" },
    { n: 8,  title: "Hungry Bears Cafe",      cat: "led",    detail: "Lit shopfront letters, English and Marathi" },
    { n: 9,  title: "Prashasth Party Hall",   cat: "led",    detail: "Lit letters and light rings during installation" },
    { n: 10, title: "Om Mandala Panel",       cat: "custom", detail: "Laser-cut backlit decorative panel" },
    { n: 11, title: "Pooja Sanitaryware & Hardware", cat: "led", detail: "Pixel LED shop board" },
    { n: 12, title: "A to Z Caterers",        cat: "acp",    detail: "Green ACP fascia with lit letters" },
    { n: 13, title: "Deep Care Diagnostics",  cat: "acp",    detail: "Two-colour board with raised letters" },
    { n: 14, title: "Porsh — The Light Studio", cat: "led",  detail: "Lit letters across two floors" },
    { n: 15, title: "The Super Mart",         cat: "led",    detail: "Lit letters on dark fascia" },
    { n: 16, title: "Bharat Electronics",     cat: "3d",     detail: "Freestanding landmark letters by day" },
    { n: 17, title: "The Houz Commune Bar & Eatery", cat: "led", detail: "Circular halo-lit lettering" },
    { n: 18, title: "Bakewall",               cat: "acp",    detail: "Pink ACP shopfront with raised logo" },
    { n: 19, title: "RD Street Way",          cat: "3d",     detail: "Lit 3D letters on fluted panel" },
    { n: 20, title: "Sudama Misal & Pav Bhaji", cat: "acp",  detail: "Gold Marathi letters on brown ACP fascia" },
    { n: 21, title: "B12 Garden Family Restaurant", cat: "acp", detail: "Restaurant fascia board" },
    { n: 22, title: "Jazzy Threadz",          cat: "3d",     detail: "Interior acrylic letters on backlit arch" },
    { n: 23, title: "Jyotiling Trading Company", cat: "acp", detail: "Shop board with spotlights, Kharadi" },
    { n: 24, title: "Maharaja Men's Stylish Hub", cat: "custom", detail: "3D Marathi lettering board in the workshop" },
    { n: 25, title: "The Mandir Store",       cat: "led",    detail: "Lit Marathi letters" },
    { n: 26, title: "The Oregon Café",        cat: "led",    detail: "Halo-lit letters and frame" },
    { n: 27, title: "Anker Cloud",            cat: "3d",     detail: "Office reception logo" },
    { n: 28, title: "Sudama Misal & Pav Bhaji", cat: "acp",  detail: "Full shopfront with side wall graphic" },
    { n: 29, title: "Intent Amplify",         cat: "3d",     detail: "Lit 3D office logo" },
    { n: 30, title: "Shree Collection",       cat: "led",    detail: "Lit shop board" }
  ]
};
