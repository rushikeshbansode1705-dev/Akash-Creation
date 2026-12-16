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
    landmark: "Near Galaxy One Tower, Grant Rd, Kharadi, Pune, Maharashtra 411014",
    mapShareUrl: "https://share.google/3uWDFvKm0BDoaHSmH",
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
      text: "Acrylic, mirror and metal-finish letters cut and built up with real depth, for facades and reception walls.",
      tags: ["Acrylic", "Mirror finish", "Raised logos"]
    },
    {
      id: "acp", num: "03", title: "ACP Cladding",
      text: "Aluminium composite panel fascias and full shopfront cladding, finished with your brand colours and lettering.",
      tags: ["Fascia boards", "Full shopfronts", "Outdoor"]
    },
    {
      id: "branding", num: "04", title: "Office & Interior Branding",
      text: "Reception logos, feature walls and indoor signage that carry your brand inside the space.",
      tags: ["Reception logos", "Feature walls", "Indoor"],
      filter: "3d"
    },
    {
      id: "custom", num: "05", title: "Custom Fabrication",
      text: "Marquee bulb letters, laser-cut backlit panels and one-off pieces built in our own workshop.",
      tags: ["Marquee letters", "Laser-cut", "One-off builds"]
    },
    {
      id: "print", num: "06", title: "Printed & Glow Boards",
      text: "Printed flex and backlit glow boards for menus, product walls and budget-friendly shop signs.",
      tags: ["Flex print", "Glow boards", "Menu boards"],
      filter: "custom"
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
