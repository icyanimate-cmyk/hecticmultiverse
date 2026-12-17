/* ==========================================================================
   HECTIC MULTIVERSE: SITE CONTENT
   This is the only file you need to edit to update the website.
   - Text: change the words between the quotes.
   - Links: paste the full https:// address. An empty "" hides that button.
   - Dates: "YYYY-MM-DDTHH:MM" in UK time, e.g. "2027-02-14T18:00".
     A release with a date gets a live countdown; with date: "" it shows
     "Date to be announced".
   - Images: put the file in assets/img/ and write its path.
   Comic pages are listed in comics-data.js, made by tools/build_assets.py.
   ========================================================================== */

window.HECTIC = {
  brand: {
    name: "Hectic Multiverse",
    handle: "@hecticcorp",
    email: "hecticsquad2021@gmail.com",
  },

  // Links. Empty "" = the button is hidden or shows "coming soon".
  links: {
    youtube: "https://www.youtube.com/@hecticcorp",
    patreon: "https://www.patreon.com/cw/Hectic456",
    roblox: "https://www.roblox.com/communities/14600539/Hectic-ROBLOX", // Roblox community
    robloxGame: "", // TBC
    discord: "https://discord.gg/jp9pKGQKg4",
    tiktok: "https://www.tiktok.com/@hecticcorp",
    instagram: "https://www.instagram.com/hecticcorp/",
    globalcomix: "https://globalcomix.com/a/daniel-1974/qr",
    linktree: "https://linktr.ee/inkshade",
    linkme: "https://link.me/inkshade",
  },

  // Thin bar at the very top of every page. text "" hides it.
  announcement: {
    text: "New video: How I Created InkShade, the character who started Hectic Multiverse",
    href: "videos.html",
    cta: "Watch now",
    countdownTo: "", // optional date, e.g. "2027-01-10T18:00"
  },

  home: {
    title: "Hectic Adventures",
    lead: "Comics, animation and Roblox stories from the Hectic Multiverse. Follow InkShade across Robloxia in Hectic Adventures: the first three chapters are free to read here.",
  },

  // Upcoming releases. Only add a date once it is confirmed; status shows until then.
  releases: [
    {
      title: "Hectic Adventures Volume 1",
      kind: "Comic",
      date: "",
      status: "Ongoing",
      image: "assets/img/cover-v1.webp",
      text: "InkShade's journey across Robloxia to find the Moonstone.",
    },
    {
      title: "Hectic Adventures Volume 2",
      kind: "Comic",
      date: "",
      status: "Release date to be confirmed",
      image: "assets/img/char-craze-spider.webp",
      text: "The story picks up after Volume 1.",
    },
    {
      title: "Hectic: What If (Teal vs Taze)",
      kind: "Animation",
      date: "",
      status: "Coming soon",
      image: "assets/img/thumb-whatif.webp",
      text: "A one-off battle episode from the What If series.",
    },
    {
      title: "Character reveals: Princess Avi, Cookie Panda and Teal",
      kind: "Characters",
      date: "",
      status: "Reveal dates to be confirmed",
      image: "assets/img/crew.webp",
      text: "Three characters get their official reveal.",
    },
  ],

  // Comic library. Pages come from comics-data.js; this adds titles and covers.
  // Only chapters with released: true appear on the site.
  // access: "free" (every page here) or "premium" (a short preview here; the full
  // chapter is never in this folder: see PREVIEW in tools/build_assets.py).
  // Premium chapters are sold through the shop (see shop.products below); their
  // buttons appear on their own once a product has a live https:// link.
  //   premium.patreon = a Patreon post or collection with the full chapters
  // The general "Support the Creator on Patreon" button uses links.patreon and promises no perks.
  comics: [
    {
      id: "v1",
      title: "Hectic Adventures Volume 1",
      status: "Ongoing",
      cover: "assets/img/cover-v1.webp",
      premium: { patreon: "" },
      blurb: "InkShade, a former member of the Alpha Wolves, travels across Robloxia to find the Moonstone. The sets were built in Roblox Studio and posed with Moon Animator.",
      chapters: {
        1: { released: true, access: "free", title: "InkShade's Journey Begins", cover: "assets/comics/v1/c1/02.webp" },
        2: { released: true, access: "free", title: "Crazy Places", cover: "assets/comics/v1/c2/02.webp" },
        3: { released: true, access: "free", title: "Donut Order", cover: "assets/comics/v1/c3/02.webp" },
        4: { released: true, access: "premium", title: "Competition Awaits", cover: "assets/comics/v1/c4/02.webp" },
        5: { released: true, access: "premium", title: "InkShade's Backstory", cover: "assets/comics/v1/c5/02.webp" },
        6: { released: true, access: "premium", title: "The Start of an Empire", cover: "assets/comics/v1/c6/02.webp" },
      },
      // Announced but not out: shown as "Coming soon" cards, no pages, no titles until they are public.
      upcoming: [
        { label: "Chapter 7", status: "Coming soon" },
        { label: "Chapter 8", status: "Coming soon" },
        { label: "Chapter 9", status: "Coming soon" },
        { label: "Chapter 10", status: "Coming soon" },
        { label: "Volume 2", status: "Release date to be confirmed" },
      ],
    },
  ],

  // Character encyclopedia. confirmed: false shows a "Profile in progress" tag. accent: a colour picked from the character's own art.
  characters: [
    { id: "inkshade", accent: "#7a3fe0", name: "InkShade", group: "Heroes", image: "assets/img/char-inkshade.webp", role: "Lead of Hectic Adventures",
      bio: "A former member of the Alpha Wolves who travels across Robloxia to find the Moonstone. Purple cap, purple hoodie, never gives up.",
      firstAppears: "Volume 1, Chapter 1", confirmed: true },
    { id: "teal", accent: "#3ea5af", name: "Teal", group: "Heroes", image: "assets/img/char-teal.webp", role: "Ice powers",
      bio: "Grey-blue hair, teal bear buns and a full ice moveset. Faces Taze in a What If episode.",
      firstAppears: "Coming soon", confirmed: true },
    { id: "cookie-panda", accent: "#8cc63f", name: "Cookie Panda", group: "Heroes", image: "assets/img/char-cookie-panda.webp", role: "New arrival",
      bio: "Brown hair and a panda who rides on her head.",
      firstAppears: "Coming soon", confirmed: true },
    { id: "sulphidegreen", accent: "#1e9ad6", name: "SulphideGreen", group: "Heroes", image: "assets/img/char-masked.webp", role: "New arrival",
      bio: "Blue jacket, red mask. More about him lands with his first appearance.",
      firstAppears: "Coming soon", confirmed: false },
    { id: "princess-avi", name: "Princess Avi", group: "Heroes", image: "", role: "New arrival",
      bio: "Joining the multiverse soon.",
      firstAppears: "Coming soon", confirmed: false },
    { id: "kobe", name: "Kobe", group: "Heroes", image: "assets/img/page-final.webp", role: "Ally",
      bio: "Turns up when InkShade needs help most.",
      firstAppears: "Hectic Adventures", confirmed: false },
    { id: "craze-spider", accent: "#2f55e0", name: "Craze Spider", group: "Midnight Webs", image: "assets/img/char-craze-spider.webp", role: "Midnight Webs",
      bio: "Armoured, fast and wrapped in purple energy.",
      firstAppears: "Volume 1", confirmed: false },
    { id: "orange-tagger", accent: "#39b54a", name: "Orange Tagger", group: "Midnight Webs", image: "assets/img/char-orange-tagger.webp", role: "Second leader",
      bio: "Second leader of the Midnight Webs.",
      firstAppears: "Volume 1", confirmed: true },
    { id: "shadow-blake", accent: "#8a4dff", name: "Shadow Blake", group: "Midnight Webs", image: "assets/img/char-shadow-blake.webp", role: "Third leader",
      bio: "Third leader of the Midnight Webs.",
      firstAppears: "Volume 1", confirmed: true },
    { id: "minerva", accent: "#e0505a", name: "Minerva", group: "Midnight Webs", image: "assets/img/char-minerva.webp", role: "Fourth leader",
      bio: "Fourth leader of the Midnight Webs.",
      firstAppears: "Volume 1", confirmed: true },
    { id: "taze", name: "Taze", group: "Heroes", image: "", role: "Character reveal to be confirmed",
      bio: "Profile coming soon.",
      firstAppears: "Hectic: What If (Teal vs Taze)", confirmed: false },
  ],

  // Videos. Use file + poster for a local video, or youtubeId for YouTube
  // (the 11 characters after "watch?v=" or "youtu.be/"). Leave date "" if unknown.
  videos: [
    { title: "How I Created InkShade: The Character Who Started Hectic Multiverse", kind: "Episodes", file: "assets/video/comic-edit.mp4", poster: "assets/video/hero-loop.jpg", youtubeId: "", date: "2026-12-14", length: "4:40" }, // TODO client: add youtubeId
    { title: "Welcome to Hectic Multiverse!", kind: "Episodes", file: "", poster: "https://i.ytimg.com/vi/S2bLqyBZlW4/hqdefault.jpg", youtubeId: "S2bLqyBZlW4", date: "", length: "" },
    { title: "InkShade: character preview", kind: "Trailers", file: "assets/video/inkshade-preview.mp4", poster: "assets/video/inkshade-preview.jpg", youtubeId: "", date: "", length: "0:20" },
    { title: "Sketch to final page", kind: "Shorts", file: "assets/video/sketch-to-page.mp4", poster: "assets/video/sketch-to-page.jpg", youtubeId: "", date: "", length: "0:35", vertical: true },
    { title: "From Roblox scene to comic page", kind: "Shorts", file: "assets/video/roblox-to-comic-reel.mp4", poster: "assets/video/roblox-to-comic-reel.jpg", youtubeId: "", date: "", length: "0:28", vertical: true },
    { title: "Hectic comic reel", kind: "Shorts", file: "assets/video/comic-reel.mp4", poster: "assets/video/comic-reel-poster.jpg", youtubeId: "", date: "", length: "0:35", vertical: true },
  ],

  roblox: {
    games: [], // e.g. { title: "...", url: "https://www.roblox.com/games/...", image: "...", status: "In development" }
    devlog: [
      { date: "2025-09-23", title: "Volume 1 is built in Roblox Studio",
        text: "Each chapter is staged as Roblox sets and posed with the Moon Animator plugin, then lettered as comic pages." },
      { date: "", title: "Chapter 4 came from real BedWars sessions",
        text: "The BedWars Brawl Fest chapter grew out of matches played with Hectic members." },
    ],
  },

  // Patreon tiers stay hidden while published is false. The draft tiers are not in this file
  // (it is public once the site is live); add confirmed tiers here, then set published: true.
  membership: {
    published: false,
    tiers: [], // draft tiers are kept outside the site in hectic-unpublished/NOTES.md
  },

  // News. date "" for undated items.
  news: [
    { date: "2026-12-14", tag: "Animation", title: "How I Created InkShade is out",
      text: "The origin video: how InkShade, the character who started Hectic Multiverse, came to be.", image: "assets/img/thumb-first-video.webp", href: "videos.html" },
    { date: "", tag: "Comics", title: "Hectic Adventures Volume 1 is ongoing",
      text: "New chapters are on the way.", image: "assets/img/cover-v1.webp", href: "comics.html" },
    { date: "", tag: "Website", title: "The official website is in development",
      text: "New sections open here as they are ready.", image: "assets/img/crew.webp", href: "" },
    { date: "", tag: "Characters", title: "Character reveals are on the way",
      text: "Dates to be confirmed.", image: "assets/img/char-teal.webp", href: "characters.html" },
  ],

  // Shop (Fourthwall). Checkout and file delivery happen on Fourthwall; this site only links to it.
  // A product appears on the site only once BOTH its url (the live Fourthwall product page, https://)
  // and its price are filled in. Leave them "" until the product is public on Fourthwall.
  // Prices are Fourthwall's US dollar prices (its base currency); never write fixed £ prices.
  // Preview unpublished products locally with http://127.0.0.1:8765/shop.html?draft
  // Chapter titles, covers and page counts come from comics above; write only what is on sale.
  shop: {
    store: "https://hecticmultiverse-shop.fourthwall.com/", // the Fourthwall shop's home page, once it is public
    products: [
      { id: "ch4-6", chapters: [4, 5, 6], name: "Hectic Adventures Chapters 4 to 6", featured: true,
        format: "Digital edition (PDF)", price: "US$6.49", url: "https://hecticmultiverse-shop.fourthwall.com/products/hectic-adventures-chapters-4-6-bundle" },
      { id: "ch4", chapters: [4], format: "Digital edition (PDF)", price: "US$2.49", url: "https://hecticmultiverse-shop.fourthwall.com/products/hectic-adventures-chapter-4-competition-awaits" },
      { id: "ch5", chapters: [5], format: "Digital edition (PDF)", price: "US$2.49", url: "https://hecticmultiverse-shop.fourthwall.com/products/hectic-adventures-chapter-5-inkshades-backstory" },
      { id: "ch6", chapters: [6], format: "Digital edition (PDF)", price: "US$2.49", url: "https://hecticmultiverse-shop.fourthwall.com/products/hectic-adventures-chapter-6-the-start-of-an-empire" },
      // Volume 1 complete edition: add once Volume 1 is finished, e.g.
      // { id: "v1", chapters: [1, 2, 3, 4, 5, 6, 7], name: "Hectic Adventures Volume 1", format: "...", price: "", url: "" },
    ],
    // Merch and printed comics: each shows only once it has a url and a price.
    items: [], // e.g. { name: "InkShade tee", price: "US$22", image: "assets/img/...", url: "https://..." }
  },
};
