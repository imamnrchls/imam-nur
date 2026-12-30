/*
  ─────────────────────────────────────────────────────────────
  ALL CONTENT LIVES HERE. Edit, save, refresh.
  ─────────────────────────────────────────────────────────────
  IMAGES   Put your files in  website/images/  and use  "images/my-file.jpg".
           A full web address (https://...) also works, but its host must be allowed in the Content-Security-Policy (see README).
  CODES    The small labels (like "PF-001-1") are decorative archive codes,
           in the spirit of the reference site. Change them freely.
*/
window.SITE = {
  name: ["IMAM", "NURCHOLIS"],          // one entry per line of the big title
  role: "People person, hiker & music lover",
  location: "Jakarta, Indonesia",
  motto: "jusqu’à la fin",
  // The easter egg behind the "+" under the motto on the About page: what it means, and where it shows up in my life.
  mottoNote: {
    meaning: "French for “until the end.” Not until it gets hard, not until someone else takes over: until the thing is done.",
    lines: [
      ["On the trail", "A climb isn't over at the summit. It's over when everyone is back down, together."],
      ["With people", "At work I look after drivers from the day they're recruited to the day they move on: not just the hire, the whole road."],
      ["In what I make", "From a system for my team to an invitation for someone's wedding day, I see things through: built, checked again, then shared."],
    ],
    close: "Less a boast than a reminder: finish what you start, and stay with the people you start it with.",
  },
  email: "imam.nurcholis@outlook.com",   // shown on About / Contact
  links: [
    { label: "Instagram", url: "https://www.instagram.com/imamnrchls/" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/imamnurcholis" },
  ],

  // Homepage background. Put a photo credit in heroCredit ({ label, url }) or leave it empty to hide it.
  // Also update the matching <img src="…"> in index.html so the browser preloads the same file.
  heroImage: "images/hero-painted-2.webp",   // drawn from images/hero-trail.webp by tools/paint.js (see README)
  heroAscii: true,   // drifting characters behind the name and on the six homepage tiles (false = off)
  heroCredit: null,

  // Footer: the line on the homepage, and the picture behind it (put your own in images/)
  footer: {
    cta: "Up for a hike, a good album or a long conversation",
    ctaLink: "say hello",
    art: "images/footer-painted.webp",   // drawn from images/footer-photo.webp by tools/paint.js (&detail=0.3&hatch=0.25)
  },

  // The second title that appears while scrolling (one entry per line)
  indexTitle: ["WHAT DO YOU", "WANT TO SEE?"],

  // The six tiles on the homepage. Each one is a menu entry.
  menu: [
    { label: "About",      code: "AB-010-7", href: "about.html",                 image: "images/tiles/about-painted.webp" },
    { label: "Gallery",    code: "GA-118-4", href: "photos.html",                image: "images/tiles/gallery-painted.webp" },
    { label: "Blog",       code: "BL-207-3", href: "https://blog.imamnur.my.id", image: "images/tiles/writing-painted.webp" },
    { label: "Portfolio",  code: "PF-001-1", href: "portfolio.html",             image: "images/tiles/portfolio-painted.webp" },
    { label: "Music",      code: "MU-129-2", href: "music.html",                 image: "images/tiles/music-painted.webp" },
    { label: "Contact",    code: "CT-024-8", href: "about.html#contact",         image: "images/tiles/contact-painted.webp" },
  ],

  about: {
    image: "images/portrait-painted.webp",   // drawn from images/portrait.webp by tools/paint.js (&w=900&scale=0.55&detail=0.6)
    caption: "Self-portrait in a convex mirror",
    ascii: true,   // the same drifting characters as the homepage, over the portrait (false = plain picture)
    // The big opening line, then one short paragraph under it
    statement: "I like to understand how things, and people, work before I try to change them.",
    intro: "I'm Imam: a psychology graduate from Diponegoro University, living in Jakarta. I spend my weeks with people, and my free days, whenever I can, outdoors.",
    // Short numbered chapters. "{records}" is replaced by the number of records on the Music page.
    // A link is optional: { label, href }.
    chapters: [
      { title: "People", text: "By day I work in human capital. I lead Driver Management at MODA, a joint venture of Astra and Toyota, and look after a frontline workforce of more than 350 people, from the day they are recruited to the day they move on. I started out in Astra's Human Capital Trainee program. What keeps me there is simple: I like people, and I like watching them grow.", link: { label: "Work", href: "portfolio.html" } },
      { title: "Trails", text: "Outside work you'll most likely find me on a mountain trail with a heavy pack, camping above the clouds, or on a road trip with friends. On ordinary days it's the gym, a run or a ride. A camera usually comes along.", link: { label: "Gallery", href: "photos.html" } },
      { title: "Sound & screen", text: "There's nearly always music in my ears: psychedelia, Britpop, and guitar bands from the nineties to now. The {records} records I keep coming back to are on the Music page. In films I go for drama, romance, and anything that gets under the skin.", link: { label: "Music", href: "music.html" } },
      { title: "Making", text: "Now and then I write: short poems, essays and notes, in Indonesian and in English. I also build small things for the web: a driver management system for my team, two sites for Akar Asa, a nature group on the slopes of Mount Merbabu, Lembar Kabar, a small studio for digital wedding and birthday invitations, and this site.", link: { label: "Blog", href: "https://blog.imamnur.my.id" } },
    ],
    // "A partial index": the records come from the Music page by themselves; these are the rest
    films: ["Sinners", "Fight Club", "Forrest Gump", "Train Dreams", "500 Days of Summer", "La La Land"],
    also: ["Hiking", "Camping above the clouds", "Road trips", "Running", "Cycling", "Photography", "Poems", "Good conversations"],
    // "At work"
    facts: [
      ["Role", "Driver Management Head, MODA (PT Mobilitas Digital Indonesia)"],
      ["Studied", "B.A. Psychology, Diponegoro University"],
      ["Certified", "Defensive Driving Master Trainer; Astra Leadership Competencies"],
      ["Methods", "ADDIE, PDCA, 8 Steps, DMAIC, DMADV, Design Thinking"],
    ],
  },

  // Words that scroll past on the Portfolio page.
  portfolioTags: ["Talent acquisition", "Competency design", "Defensive driving", "ADDIE", "PDCA", "8 Steps", "DMAIC", "Design Thinking", "Next.js", "TypeScript", "Prisma", "Garmin Connect IQ", "Psychology"],

  // Each project is one "plate" on the Portfolio page.
  //   cover / coverAlt : a screenshot or picture. Without one, the plate is drawn from  art  (see pages.js: dots, rings, bars, waves, stairs).
  //   stats            : [["350+", "what it counts"], …]  (the big figures; use real numbers only)
  //   gallery          : [{ src, caption, w, h, phone: true }, …]  shown on the project page; two phone shots in a row share one band.
  portfolio: [
    {
      id: "driver-management", code: "PF-001-1", title: "Driver Management at MODA", year: "2026", type: "Leadership",
      summary: "Leading the full employee lifecycle for a 350+ person driver workforce across Toyota, Daihatsu and FMCG accounts.",
      body: "Since January 2026 I have led the Driver Management function at MODA, covering talent acquisition, onboarding, training and development, and performance management.\n\n## What I own\n\nEnd-to-end recruitment strategy, turning client SLA requirements into competency profiles and hiring criteria. This delivered 40+ hires within two months at a 2-day average time-to-hire.\n\nCompetency-based training programs built on the ADDIE framework, plus company onboarding for every new hire.\n\nPerformance management frameworks that turn operational data into reports senior stakeholders can act on.",
      stats: [["350+", "drivers in the workforce"], ["40+", "hires in two months"], ["2 days", "average time-to-hire"]],
      art: { kind: "dots", total: 350, hi: 40, label: "350 drivers · 40 hired" },
      gallery: [],
      url: "",
    },
    {
      id: "driver-development", code: "PF-002-4", title: "Driver Recruitment & Development", year: "2024–2025", type: "Talent & training",
      summary: "Recruiting and developing drivers for high-value accounts, from first screening to continuous development.",
      body: "As Driver Development Officer (2025) and in the earlier recruitment and development role (2024), I managed the driver lifecycle end to end.\n\n## Talent acquisition\n\nRecruited and onboarded 100+ long-haul drivers within five months using competency-based screening. For the ADM Milkrun logistics scheme I recruited 27 specialized drivers in two months, to Toyota Production System standards.\n\n## Training\n\nFacilitated defensive driving training for 150+ drivers as a certified Master Trainer, and delivered safety and operational training for 100+ drivers across project sites.",
      stats: [["100+", "long-haul drivers hired in 5 months"], ["27", "milkrun specialists in 2 months"], ["150+", "drivers trained as Master Trainer"]],
      art: { kind: "rings", rings: [150, 100, 27], label: "150 trained · 100 hired · 27 milkrun" },
      gallery: [],
      url: "",
    },
    {
      id: "astra-trainee", code: "PF-003-9", title: "Astra Human Capital Trainee", year: "2024", type: "Program",
      summary: "An 11-month rotational program across Astra Group: classroom training with hands-on assignments.",
      body: "A highly competitive program combining two months of in-class training (grade A) with two on-the-job assignments.\n\n## In class\n\nEight core HC modules, from organizational development and recruitment to performance management, culture and industrial relations, plus continuous-improvement methods: 8 Steps, DMAIC, DMADV and Design Thinking.\n\n## PT Serasi Autoraya\n\nBuilt a technical competency assessment framework for 5+ critical fleet management positions. Simplified the competency framework from 13 to 7 core competencies while improving operational alignment. Delivered leadership competency training to 50+ supervisors.\n\n## PT Mobilitas Digital Indonesia\n\nStandardized driver lifecycle SOPs from recruitment to termination, designed a self-learning management system, and ran performance analytics for 30+ drivers with recommendations for customer leadership.",
      stats: [["11", "months, rotational"], ["13 → 7", "core competencies"], ["50+", "supervisors trained"]],
      art: { kind: "bars", from: 13, to: 7, label: "13 competencies → 7" },
      gallery: [],
      url: "",
    },
    {
      id: "social-commerce-research", code: "PF-004-6", title: "Customer Engagement & Purchase Intent on TikTok", year: "Research", type: "Publication",
      summary: "A study of how customer engagement relates to purchase intent in TikTok social commerce among Gen Z in Semarang.",
      body: "Published research, from my Psychology studies at Diponegoro University, on the relationship between customer engagement and product purchase intent in social commerce, focused on Generation Z in Semarang.",
      stats: [["Gen Z", "Semarang"], ["TikTok", "social commerce"], ["Published", "Diponegoro University"]],
      art: { kind: "waves", label: "engagement → purchase intent" },
      gallery: [],
      url: "",
    },
    {
      id: "moda-dmis", code: "PF-005-3", title: "MODA DMIS", year: "2026", type: "Web app",
      summary: "A Driver Management Information System I designed and built for MODA, covering the whole driver lifecycle in one place.",
      body: "DMIS replaces scattered spreadsheets with one system for the Driver Management function I lead. I designed and built it end to end, from the data model to the screens.\n\n## What it covers\n\nRecruitment → driver database → training → discipline and rewards → KPI → termination. Every module links back to the driver's profile and writes to an audit log.\n\n## Rules in the system, not in people's heads\n\nRecruitment is a staged pipeline: screening, health test, written test, driving test, interview, offer. The server decides pass or fail from set thresholds and blocks a candidate who hasn't passed. Licence (SIM/SIO) expiry alerts, a daily digest, route matching and coverage, and Excel import and export for the existing HR master.\n\n## Access by role\n\nSeven roles, from Super Admin to read-only management, defined in one permission table. Supervisors can be limited to their own pools, and sensitive data such as ID numbers and health results is shown only to the roles that need it.\n\nBuilt with Next.js, TypeScript and Prisma. Screens are in Bahasa Indonesia. Access is by company login.",
      stats: [["6", "recruitment stages"], ["7", "access roles"], ["1", "system for the whole lifecycle"]],
      cover: "images/work/dmis-dashboard.webp", coverAlt: "The DMIS dashboard: sidebar with modules and four KPI cards (figures hidden)",
      gallery: [
        { src: "images/work/dmis-dashboard.webp", caption: "Dashboard — modules for recruitment, manpower, training, incentives, discipline, KPI and termination. Figures, client names and locations are hidden for confidentiality.", w: 1600, h: 1000 },
        { src: "images/work/dmis-login.webp", caption: "Sign-in screen. Access is by company login.", w: 1440, h: 900 },
      ],
      url: "",
    },
    {
      id: "akar-asa", code: "PF-006-8", title: "Akar Asa", year: "2026", type: "Websites",
      summary: "Two sites I designed and built for Akar Asa, a nature-lovers' group from Kopeng on the slopes of Mount Merbabu: a public website and a gear-rental app.",
      body: "Akar Asa is a Kelompok Pecinta Alam from Kopeng, Semarang Regency, founded on 12 December 2017. It works on spring conservation, forest-fire response, river clean-ups, tree planting and environmental education on Mount Merbabu. I designed and built both of its sites.\n\n## Website: [akarasa.space](https://akarasa.space)\n\nThe public face of the group: its mission, history and activities, plus a library of articles. A static site, fully self-contained (fonts, images and scripts all served locally), so it stays fast and cheap to host.\n\n## Akar Asa Rental: [akar-asa.web.id](https://akar-asa.web.id)\n\nAn internal app that runs the group's outdoor gear rental day to day: inventory and stock movements, availability checks, customers, bookings and walk-ins, check-out and partial check-in with late, damage and loss fees, deposits, payments, a finance ledger, cash counts, reports and an audit log. Owner, Manager and Staff roles; screens in Bahasa Indonesia and English.\n\nBuilt with Next.js, TypeScript and Prisma, and deployed with atomic, rollback-safe releases.",
      cover: "images/work/akarasa-hero.webp", coverAlt: "The Akar Asa homepage: a pixel-art Mount Merbabu with the line “Salam Lestari, Untuk Bumi”",
      stats: [["2", "sites, designed and built"], ["3", "roles in the rental app"], ["2", "languages (ID / EN)"]],
      gallery: [
        { src: "images/work/akarasa-focus.webp", caption: "akarasa.space — “Fokus Kami”, pixel-art scenes for each focus area", w: 1440, h: 700 },
        { src: "images/work/rental-login.webp", caption: "Akar Asa Rental — sign-in screen (the app itself is behind a login)", w: 1440, h: 900 },
        { src: "images/work/akarasa-mobile.webp", caption: "akarasa.space on a phone", w: 600, h: 1300, phone: true },
        { src: "images/work/rental-mobile.webp", caption: "Akar Asa Rental on a phone", w: 600, h: 1300, phone: true },
      ],
      url: "https://akarasa.space",
    },
    {
      id: "lembar-kabar", code: "PF-007-2", title: "Lembar Kabar", year: "2026", type: "Product & website",
      summary: "A digital invitation studio I designed and built: wedding and birthday invitations, a digital guest book, and the shop that sells them.",
      body: "Lembar Kabar started with one online wedding invitation and grew into a small product. Everything on [lembarkabar.web.id](https://www.lembarkabar.web.id) is mine: the brand, the invitation themes, the shop and the tools couples use on the day.\n\n## The invitations\n\nThirteen ready-made themes, eleven for weddings and two for birthdays, in four styles: elegant, traditional, botanical and playful. They range from a dark silhouette cover to a Betawi verandah, a boarding pass and a newspaper front page. Visitors type their own names and see them on the cover of every theme before they order.\n\nOne link holds the schedule, a map, RSVP and wishes from guests, with a gallery and music in the fuller packages. Couples who want something of their own can have a custom design made from scratch.\n\n## The shop\n\nThree packages: Esensial (Rp100,000), Lengkap (Rp250,000) and Signature (Rp450,000), ready in one to five working days. Visitors save favourites, fill a cart and send the order to WhatsApp with the summary already written. Invitations stay online for three months after the event.\n\n## On the day: the digital guest book\n\nAn event dashboard for the guest list, RSVPs and moderating wishes, with a CSV export. Each guest gets a personal QR card; a tablet at the door checks guests in, and wishes appear live on a screen at the venue.",
      cover: "images/work/lembarkabar-hero.webp", coverAlt: "The Lembar Kabar homepage: “Untuk hari yang kalian janjikan.” beside a floral invitation card for Mia & Sebastian",
      stats: [["13", "invitation themes"], ["3", "packages, from Rp100,000"], ["1", "digital guest book with QR check-in"]],
      gallery: [
        { src: "images/work/lembarkabar-collection.webp", caption: "The collection: every theme shows the visitor's own names on its cover", w: 1440, h: 900 },
        { src: "images/work/lembarkabar-guestbook.webp", caption: "The digital guest book: check-in desk, live wishes screen, event dashboard and QR cards (sample data)", w: 1440, h: 900 },
        { src: "images/work/lembarkabar-mobile.webp", caption: "lembarkabar.web.id on a phone", w: 600, h: 1298, phone: true },
        { src: "images/work/wedding-mobile.webp", caption: "Where it started: a private invitation for Sifa & Yoga", w: 600, h: 1300, phone: true },
      ],
      url: "https://www.lembarkabar.web.id",
    },
    {
      id: "watch-faces", code: "PF-008-5", title: "Watch Faces", year: "2026", type: "Watch faces",
      summary: "Ten Garmin watch faces I designed and published on the Connect IQ Store under the name imemnur, from pixel-art and terminal styles to live workout dashboards.",
      body: "A side practice in very small screens: everything has to read at a glance, on a circle a few centimetres wide. I designed and published ten faces for Garmin watches on the Connect IQ Store, under the name imemnur; some are free and some are paid.\n\n## Playful\n\nSprout grows a pixel-art flower with your steps (\u201cgrown by you\u201d). Termigarm reads like a command-line prompt, with weather, heart rate and a progress bar in monospace. Agni wraps the time in a ring of fire.\n\n## Type-led\n\nSlab sets a heavy digital time between rows of small complications. Sphere stacks huge numerals over a wireframe globe. Dotted C and Pixly Pix are built from dot-matrix and pixel lettering.\n\n## Data for workouts\n\nIncinerate draws a pixel-art bonfire for your weekly intensity minutes, measured against a weekly goal. Runners Data shows pace, distance, heart rate, calories and the current heart-rate zone. Gym Data tracks session time, a live heart-rate line, time since peak and the drop after a set.",
      // Animated cover: the faces sit around a dial and a seconds hand (real time) lifts each one as it passes.
      dial: [
        { src: "images/work/faces/incinerate.webp", name: "Incinerate" },
        { src: "images/work/faces/sprout.webp", name: "Sprout" },
        { src: "images/work/faces/slab.webp", name: "Slab" },
        { src: "images/work/faces/sphere.webp", name: "Sphere" },
        { src: "images/work/faces/runners-data.webp", name: "Runners Data" },
        { src: "images/work/faces/gym-data.webp", name: "Gym Data" },
        { src: "images/work/faces/termigarm.webp", name: "Termigarm" },
        { src: "images/work/faces/agni.webp", name: "Agni" },
        { src: "images/work/faces/dotted-c.webp", name: "Dotted C" },
        { src: "images/work/faces/pixly-pix.webp", name: "Pixly Pix" },
      ],
      coverAlt: "Ten round Garmin watch faces on a navy background: Incinerate, Sprout, Slab, Sphere, Runners Data, Gym Data, Termigarm, Agni, Dotted C and Pixly Pix",
      stats: [["10", "faces on the Connect IQ Store"], ["3", "workout faces: intensity, running and gym"], ["5.0", "top rating (Gym Data, Termigarm, Agni)"]],
      gallery: [],
      url: "",
    },
  ],

  // Your own photographs. Add entries like the one below (put the file in images/). While the list is empty the Gallery page says so.
  //   { src: "images/my-photo.jpg", code: "PH-001-2", caption: "A short caption", place: "Where it was taken" },
  // Codes: PH-### for photos, VD-### for videos, each numbered on its own.
  // Music: favourite albums. "url" is the Apple Music link (Share → Copy Link). "picks" lists the track numbers
  // you recommend most; they get the + mark in the tracklist. "note" (optional) is a line on why you love the record.
  music: [
    {
      url: "https://music.apple.com/id/album/the-dark-side-of-the-moon-50th-anniversary-remastered/1665303755",
      title: "The Dark Side of the Moon", artist: "Pink Floyd", kind: "Album", year: "1973",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/49/86/18/49861852-877b-0992-fa27-58b25fa032b5/196589805232.jpg/400x400bb.webp",
      picks: [4, 5, 6, 7, 10],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Speak to Me", "1:11"], ["Breathe (In the Air)", "2:46"], ["On the Run", "3:34"], ["Time", "7:06"], ["The Great Gig In the Sky", "4:44"], ["Money", "6:22"], ["Us and Them", "7:50"], ["Any Colour You Like", "3:26"], ["Brain Damage", "3:50"], ["Eclipse", "2:07"]],
    },
    {
      url: "https://music.apple.com/id/album/the-stone-roses-remastered-2009/322969529",
      title: "The Stone Roses", artist: "The Stone Roses", kind: "Album", year: "1989",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Features115/v4/de/bd/71/debd715a-d49b-1ec8-6b4d-bf3f25e0e90b/dj.rldpqukx.jpg/400x400bb.webp",
      picks: [1, 8, 10, 11],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["I Wanna Be Adored", "4:53"], ["She Bangs the Drums", "3:52"], ["Waterfall", "4:39"], ["Don't Stop", "5:21"], ["Bye Bye Bad Man", "4:04"], ["Elizabeth My Dear", "0:53"], ["(Song for My) Sugar Spun Sister", "3:27"], ["Made of Stone", "4:15"], ["Shoot You Down", "4:13"], ["This Is the One", "4:59"], ["I Am the Resurrection", "8:13"], ["Fools Gold", "9:54"]],
    },
    {
      url: "https://music.apple.com/id/album/siamese-dream/721207206",
      title: "Siamese Dream", artist: "The Smashing Pumpkins", kind: "Album", year: "1993",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/3a/dc/08/3adc08b0-e98c-b5dd-943e-a37c7ed06205/13UABIM03615.rgb.jpg/400x400bb.webp",
      picks: [3, 7, 9, 10, 13],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Cherub Rock", "4:57"], ["Quiet", "3:43"], ["Today", "3:21"], ["Hummer", "6:56"], ["Rocket", "4:06"], ["Disarm", "3:17"], ["Soma", "6:38"], ["Geek U.S.A.", "5:13"], ["Mayonaise", "5:49"], ["Spaceboy", "4:27"], ["Silverfuck", "8:43"], ["Sweet Sweet", "1:39"], ["Luna", "3:20"]],
    },
    {
      url: "https://music.apple.com/id/album/ok-computer/1097861387",
      title: "OK Computer", artist: "Radiohead", kind: "Album", year: "1997",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/07/60/ba/0760ba0f-148c-b18f-d0ff-169ee96f3af5/634904078164.png/400x400bb.webp",
      picks: [1, 2, 4, 5, 6, 10],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Airbag", "4:48"], ["Paranoid Android", "6:27"], ["Subterranean Homesick Alien", "4:28"], ["Exit Music (For a Film)", "4:27"], ["Let Down", "5:00"], ["Karma Police", "4:24"], ["Fitter Happier", "1:57"], ["Electioneering", "3:51"], ["Climbing Up the Walls", "4:45"], ["No Surprises", "3:49"], ["Lucky", "4:19"], ["The Tourist", "5:27"]],
    },
    {
      url: "https://music.apple.com/id/album/be-here-now/207010732",
      title: "Be Here Now", artist: "Oasis", kind: "Album", year: "1997",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music/ef/d6/2c/mzi.cokrlcna.jpg/400x400bb.webp",
      picks: [4, 8, 10],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["D'You Know What I Mean?", "7:42"], ["My Big Mouth", "5:03"], ["Magic Pie", "7:19"], ["Stand By Me", "5:57"], ["I Hope, I Think, I Know", "4:22"], ["The Girl In the Dirty Shirt", "5:47"], ["Fade In-Out", "6:52"], ["Don't Go Away", "4:49"], ["Be Here Now", "5:13"], ["All Around the World", "9:20"], ["It's Gettin' Better (Man!!)", "7:00"], ["All Around the World (Reprise)", "2:08"]],
    },
    {
      url: "https://music.apple.com/id/album/american-football-25th-anniversary-edition/1754429576",
      title: "American Football", artist: "American Football", kind: "Album", year: "1999",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/3c/f1/00/3cf10033-6c61-ff25-5c3f-3b1e01dc3bf7/644110049995.png/400x400bb.webp",
      picks: [1, 2, 6],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Never Meant", "4:29"], ["The Summer Ends", "4:45"], ["Honestly?", "6:07"], ["For Sure", "3:16"], ["You Know I Should Be Leaving Soon", "3:41"], ["But the Regrets Are Killing Me", "3:54"], ["I'll See You When We're Both Not so Emotional", "3:44"], ["Stay Home", "8:11"], ["The One with the Wurlitzer", "2:45"]],
    },
    {
      url: "https://music.apple.com/id/album/for-emma-forever-ago/947059824",
      title: "For Emma, Forever Ago", artist: "Bon Iver", kind: "Album", year: "2007",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/21/2f/ea/212fea18-5fdc-ba4d-5dd7-1b07aaa88b67/656605211565.tif/400x400bb.webp",
      picks: [1, 3, 8, 9],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Flume", "3:39"], ["Lump Sum", "3:21"], ["Skinny Love", "3:59"], ["The Wolves (Act I and II)", "5:22"], ["Blindsided", "5:29"], ["Creature Fear", "3:06"], ["Team", "1:57"], ["For Emma", "3:41"], ["Re: Stacks", "6:41"]],
    },
    {
      url: "https://music.apple.com/id/album/submarine-ep/422325910",
      title: "Submarine", artist: "Alex Turner", kind: "EP", year: "2011",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/fa/a6/00/faa60001-c7aa-d51e-70a8-0b092f810d24/mzi.iylunwbj.jpg/400x400bb.webp",
      picks: [2, 4, 5],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Stuck On the Puzzle (Intro)", "0:54"], ["Hiding Tonight", "3:07"], ["Glass In the Park", "4:00"], ["It's Hard to Get Around the Wind", "4:07"], ["Stuck On the Puzzle", "3:31"], ["Piledriver Waltz", "3:25"]],
    },
    {
      url: "https://music.apple.com/id/album/peripheral-vision/1493926962",
      title: "Peripheral Vision", artist: "Turnover", kind: "Album", year: "2015",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/66/74/26/667426e1-00ac-10d7-ad69-9f6d66f23b0b/67530.jpg/400x400bb.webp",
      picks: [1, 3, 8, 10],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Cutting My Fingers Off", "3:16"], ["New Scream", "4:12"], ["Humming", "3:58"], ["Hello Euphoria", "3:46"], ["Dizzy On the Comedown", "4:16"], ["Diazepam", "3:19"], ["Like Slow Disappearing", "3:56"], ["Take My Head", "3:14"], ["Threshold", "1:28"], ["I Would Hate You If I Could", "4:03"], ["Intrapersonal", "3:46"]],
    },
    {
      url: "https://music.apple.com/id/album/currents/1440838039",
      title: "Currents", artist: "Tame Impala", kind: "Album", year: "2015",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a8/2e/b4/a82eb490-f30a-a321-461a-0383c88fec95/15UMGIM23316.rgb.jpg/400x400bb.webp",
      picks: [1, 4, 5, 13],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Let It Happen", "7:47"], ["Nangs", "1:48"], ["The Moment", "4:15"], ["Yes I'm Changing", "4:31"], ["Eventually", "5:19"], ["Gossip", "0:55"], ["The Less I Know the Better", "3:39"], ["Past Life", "3:48"], ["Disciples", "1:48"], ["'Cause I'm a Man", "4:02"], ["Reality In Motion", "4:13"], ["Love/Paranoia", "3:06"], ["New Person, Same Old Mistakes", "6:02"]],
    },
    {
      url: "https://music.apple.com/id/album/blonde/1146195596",
      title: "Blonde", artist: "Frank Ocean", kind: "Album", year: "2016",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/bb/45/68/bb4568f3-68cd-619d-fbcb-4e179916545d/BlondCover-Final.jpg/400x400bb.webp",
      picks: [3, 7, 14, 16],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Nikes", "5:14"], ["Ivy", "4:09"], ["Pink + White", "3:05"], ["Be Yourself", "1:27"], ["Solo", "4:17"], ["Skyline To", "3:05"], ["Self Control", "4:10"], ["Good Guy", "1:07"], ["Nights", "5:07"], ["Solo (Reprise)", "1:19"], ["Pretty Sweet", "2:38"], ["Facebook Story", "1:09"], ["Close to You", "1:26"], ["White Ferrari", "4:09"], ["Seigfried", "5:35"], ["Godspeed", "2:58"], ["Futura Free", "9:24"]],
    },
    {
      url: "https://music.apple.com/id/album/the-new-abnormal/1498121188",
      title: "The New Abnormal", artist: "The Strokes", kind: "Album", year: "2020",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/62/a6/ff/62a6ff2a-95c9-5302-31f4-2dcca9e40323/886448281085.jpg/400x400bb.webp",
      picks: [1, 2, 6, 8, 9],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["The Adults Are Talking", "5:09"], ["Selfless", "3:42"], ["Brooklyn Bridge To Chorus", "3:56"], ["Bad Decisions", "4:53"], ["Eternal Summer", "6:15"], ["At The Door", "5:10"], ["Why Are Sundays So Depressing", "4:36"], ["Not The Same Anymore", "5:37"], ["Ode To The Mets", "5:52"]],
    },
    {
      url: "https://music.apple.com/id/album/nurture/1894533111",
      title: "Nurture", artist: "Porter Robinson", kind: "Album", year: "2021",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f7/b0/67/f7b067e8-6759-c676-6b6d-d4f5b049d23f/858275061918_Cover.jpg/400x400bb.webp",
      picks: [2, 3, 12],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Lifelike", "1:35"], ["Look at the Sky", "5:10"], ["Get Your Wish", "3:39"], ["Wind Tempos", "6:04"], ["Musician", "3:59"], ["do-re-mi-fa-so-la-ti-do", "3:35"], ["Mother", "3:46"], ["dullscythe", "4:00"], ["Sweet Time", "4:12"], ["Mirror", "5:07"], ["Something Comforting", "4:42"], ["Blossom", "3:46"], ["Unfold", "4:46"], ["Trying to Feel Alive", "4:40"]],
    },
    {
      url: "https://music.apple.com/id/album/3d-country/1822502596",
      title: "3D Country", artist: "Geese", kind: "Album", year: "2023",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d8/9a/c1/d89ac16c-b578-7698-1b7b-f18ff9a5eea9/5400863192808_Cover.jpg/600x600bb.jpg",
      picks: [1, 2, 4, 9],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["2122", "3:53"], ["3D Country", "5:14"], ["Cowboy Nudes", "2:51"], ["I See Myself", "3:01"], ["Undoer", "7:00"], ["Crusades", "2:39"], ["Gravity Blues", "4:01"], ["Mysterious Love", "3:16"], ["Domoto", "3:48"], ["Tomorrow's Crusades", "4:32"], ["St. Elmo", "3:21"]],
    },
    {
      url: "https://music.apple.com/id/album/kontemplasi/1741330967",
      title: "Kontemplasi", artist: "Alkateri", kind: "Album", year: "2024",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/65/a2/f8/65a2f83e-adf1-129a-8d7f-cfc2a2bedfb0/859786864272_cover.jpg/600x600bb.jpg",
      picks: [1, 3, 4, 6, 8],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Penetrasi", "3:17"], ["Buang", "2:59"], ["Lebih Dari", "4:51"], ["Egosentris", "4:38"], ["BDO", "5:10"], ["Zaman", "5:52"], ["Esok", "4:56"], ["Kontemplasi", "4:33"]],
    },
    {
      url: "https://music.apple.com/id/album/getting-killed/1818548779",
      title: "Getting Killed", artist: "Geese", kind: "Album", year: "2025",
      cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0b/b8/f1/0bb8f1d7-1df0-20c0-9539-51d08058eeb1/5400863191436_Cover.jpg/400x400bb.webp",
      picks: [2, 8, 10],   // track numbers you recommend, e.g. [2, 5]
      tracks: [["Trinidad", "3:45"], ["Cobra", "3:05"], ["Husbands", "4:08"], ["Getting Killed", "4:45"], ["Islands of Men", "5:54"], ["100 Horses", "3:46"], ["Half Real", "3:22"], ["Au Pays du Cocaine", "3:31"], ["Bow Down", "3:28"], ["Taxes", "3:18"], ["Long Island City Here I Come", "6:37"]],
    },
  ],

  // A video entry uses "video" instead of "src" (plays muted in the grid while on screen, with controls in the viewer).
  // "thumb" is a smaller copy shown in the grid (the viewer loads the full "src"); for a video it is the poster frame.
  // "w"/"h" are the pixel size of the thumb, so the grid keeps its layout while images load. All three are optional.
  photos: [
    { src: "images/photos/photo-01.jpg", thumb: "images/photos/thumbs/photo-01.webp", w: 600, h: 800, code: "PH-001-2", caption: "Standing on the slope", place: "" },
    { src: "images/photos/photo-02.jpg", thumb: "images/photos/thumbs/photo-02.webp", w: 800, h: 600, code: "PH-002-6", caption: "On the ridge trail", place: "" },
    { src: "images/photos/photo-03.jpg", thumb: "images/photos/thumbs/photo-03.webp", w: 800, h: 600, code: "PH-003-1", caption: "Heading down above the clouds", place: "" },
    { src: "images/photos/photo-04.jpg", thumb: "images/photos/thumbs/photo-04.webp", w: 800, h: 600, code: "PH-004-5", caption: "Along the hillside path", place: "" },
    { src: "images/photos/photo-05.jpg", thumb: "images/photos/thumbs/photo-05.webp", w: 800, h: 600, code: "PH-005-9", caption: "Ridgeline over the clouds", place: "" },
    { src: "images/photos/photo-06.jpg", thumb: "images/photos/thumbs/photo-06.webp", w: 600, h: 800, code: "PH-006-3", caption: "Clouds and campsite below", place: "" },
    { video: "images/photos/photo-07.mp4", thumb: "images/photos/thumbs/photo-07.webp", w: 720, h: 1280, code: "VD-001-8", caption: "On the move", place: "" },
    { src: "images/photos/photo-08.jpg", thumb: "images/photos/thumbs/photo-08.webp", w: 600, h: 800, code: "PH-007-4", caption: "Koi in the pond", place: "" },
  ],
};
