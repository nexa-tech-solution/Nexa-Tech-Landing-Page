import { team } from "@/components/nexa/data";
import type { Post, PostAuthor, PostTag } from "../blog.types";

// Stand-in for the CMS. Each post's body is a plain .html file in ./content,
// named after its slug, so it can be pasted into the database as-is later.
const contentBySlug = Object.fromEntries(
  Object.entries(
    // "!._*" skips the AppleDouble files macOS writes on external drives.
    import.meta.glob<string>(["./content/*.html", "!./content/._*"], {
      query: "?raw",
      import: "default",
      eager: true,
    }),
  ).map(([path, html]) => [path.replace(/^.*\/|\.html$/g, ""), html]),
);

const authors: Record<string, PostAuthor> = Object.fromEntries(
  team.map((member) => [
    member.name,
    {
      name: member.name,
      role: member.role,
      avatar: member.avatar,
      url: member.github,
    },
  ]),
);

// Roughly what the backend would precompute and store with the post.
const readingMinutes = (html: string) =>
  Math.max(
    1,
    Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length / 200),
  );

type PostMeta = {
  slug: string;
  title: string;
  excerpt: string;
  tag: PostTag;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  cover: string;
  relatedProject?: string;
};

// Newest first, as the list endpoint would return them.
const meta: PostMeta[] = [
  {
    slug: "relaxing-dress-up-games-no-timers",
    title: "Relaxing dress up games with no timers: how to pick one",
    excerpt:
      "No countdowns, no contests, no pressure. Seven things to check before you install a dress up game, a two-minute test, and a slow styling routine to try tonight.",
    tag: "Product",
    publishedAt: "2026-12-31",
    author: "Tina",
    cover: "/blog/relaxing-dress-up-games-no-timers/cover.webp",
    relatedProject: "lumi-doll-dress-up-studio",
  },
  {
    slug: "valentines-outfit-ideas-dress-up-game",
    title: "8 Valentine's Day outfit ideas for your dress up doll",
    excerpt:
      "Red velvet, berry lace and soft pink knits: eight Valentine's looks to copy, with hair, makeup and a photo scene for each, whether it is a date or a night in.",
    tag: "Product",
    publishedAt: "2026-12-31",
    author: "Tina",
    cover: "/blog/valentines-outfit-ideas-dress-up-game/cover.webp",
    relatedProject: "lumi-doll-dress-up-studio",
  },
  {
    slug: "coquette-outfit-ideas-dress-up-game",
    title: "Coquette outfit ideas for dress up games: 7 looks to copy",
    excerpt:
      "Bows, lace, pearls and soft pink. What makes an outfit coquette, seven doll looks to build piece by piece, and how to stop before it gets too much.",
    tag: "Product",
    publishedAt: "2026-12-31",
    author: "Tina",
    cover: "/blog/coquette-outfit-ideas-dress-up-game/cover.webp",
    relatedProject: "lumi-doll-dress-up-studio",
  },
  {
    slug: "cherry-blossom-outfit-ideas-dress-up-game",
    title: "Cherry blossom outfit ideas: 6 spring looks for your doll",
    excerpt:
      "Six spring outfits that stand out against pink petals, the colors that disappear into them, and how to take a cherry blossom photo you will want to keep.",
    tag: "Product",
    publishedAt: "2026-12-31",
    author: "Tina",
    cover: "/blog/cherry-blossom-outfit-ideas-dress-up-game/cover.webp",
    relatedProject: "lumi-doll-dress-up-studio",
  },
  {
    slug: "cottagecore-outfit-ideas-dress-up-game",
    title: "Cottagecore outfit ideas for dress up games: 7 cozy looks",
    excerpt:
      "Tiered dresses, straw hats, plaid and warm knits. Seven cottagecore looks for your doll, a simple color palette, and how it differs from coquette.",
    tag: "Product",
    publishedAt: "2026-12-31",
    author: "Tina",
    cover: "/blog/cottagecore-outfit-ideas-dress-up-game/cover.webp",
    relatedProject: "lumi-doll-dress-up-studio",
  },
  {
    slug: "how-to-tell-if-a-text-is-a-scam",
    title: "How to tell if a text message is a scam: 8 warning signs",
    excerpt:
      "Fake bank alerts, parcel fees and \"Hi Mum\" texts follow the same patterns. Eight signs to look for, a safe way to check, and what to do if you tapped.",
    tag: "Product",
    publishedAt: "2026-12-26",
    author: "Ethan",
    cover: "/graphic/safekin-scam-checker.webp",
    relatedProject: "safekin-scam-checker",
  },
  {
    slug: "cute-outfit-ideas-dress-up-game",
    title: "10 cute outfit ideas to try in a dress up game",
    excerpt:
      "Ten doll outfits to copy, from a cozy cafe date to a snow day, with matching hair, makeup and scenes, plus a simple formula for making your own.",
    tag: "Product",
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-31",
    author: "Tina",
    cover: "/graphic/lumi-doll-dress-up-studio.webp",
    relatedProject: "lumi-doll-dress-up-studio",
  },
  {
    slug: "how-to-protect-elderly-parents-from-scams",
    title: "How to protect elderly parents from scams: a family plan",
    excerpt:
      "One simple rule, a family code word and six steps you can set up in an afternoon. What to say to your parents, and what to do if money is already gone.",
    tag: "Product",
    publishedAt: "2026-12-26",
    author: "Tina",
    cover: "/graphic/safekin-scam-checker.webp",
    relatedProject: "safekin-scam-checker",
  },
  {
    slug: "offline-strategy-games-beginner-tips",
    title: "Offline strategy games: 9 beginner tips to conquer the world",
    excerpt:
      "How to win your first grand strategy campaign: build income, fight one neighbor at a time, prevent revolts, and choose a game that truly works offline.",
    tag: "Product",
    publishedAt: "2026-12-26",
    author: "Ethan",
    cover: "/graphic/war-territory.webp",
    relatedProject: "war-territory",
  },
  {
    slug: "bedtime-routine-for-toddlers",
    title: "A simple bedtime routine for toddlers in 30 minutes",
    excerpt:
      "Wash, brush teeth, one story, lights out. A calm routine you can repeat every night, how to pick a bedtime story, and fixes for \"one more story!\"",
    tag: "Product",
    publishedAt: "2026-12-26",
    author: "Tina",
    cover: "/graphic/dreams-bedtime-stories.webp",
    relatedProject: "dreams-bedtime-stories",
  },
  {
    slug: "how-to-record-a-lecture-and-take-notes",
    title: "How to record a lecture and turn it into useful notes",
    excerpt:
      "Ask permission, place your phone well, bookmark key moments and review only those. A simple method that turns an hour of audio into one page.",
    tag: "Product",
    publishedAt: "2026-12-26",
    author: "Ethan",
    cover: "/graphic/ai-lecture-recorder.webp",
    relatedProject: "ai-lecture-recorder",
  },
  {
    slug: "best-coloring-apps-for-kids",
    title: "How to choose the best coloring app for kids: a parent's checklist",
    excerpt:
      "What makes a kids coloring app good: no reading needed, big buttons, auto-save, stickers and fair ads. A 5-minute test and red flags to avoid.",
    tag: "Product",
    publishedAt: "2026-11-27",
    author: "Tina",
    cover: "/graphic/coloring-book-paint-draw.webp",
    relatedProject: "coloring-book-paint-and-draw",
  },
  {
    slug: "benefits-of-coloring-for-kids",
    title: "6 benefits of coloring for kids (on paper and on a tablet)",
    excerpt:
      "Fine motor skills, colors, focus, calm and creativity: what coloring does for young kids, and how paper and coloring apps compare.",
    tag: "Product",
    publishedAt: "2026-11-27",
    author: "Ethan",
    cover: "/graphic/coloring-book-paint-draw.webp",
    relatedProject: "coloring-book-paint-and-draw",
  },
  {
    slug: "screen-time-coloring-apps-for-toddlers",
    title: "Screen time for toddlers: why coloring apps are a better choice",
    excerpt:
      "Active vs passive screen time, simple rules that work for toddlers, and the parental settings to check before handing over a tablet.",
    tag: "Product",
    publishedAt: "2026-11-27",
    author: "Tina",
    cover: "/graphic/coloring-book-paint-draw.webp",
    relatedProject: "coloring-book-paint-and-draw",
  },
  {
    slug: "hotel-check-in-in-spanish",
    title: "How to check into a hotel in Spanish: phrases and a full example",
    excerpt:
      "Reservations, passports, breakfast and wifi: the Mexican Spanish phrases for every step at the front desk, plus what to say when something is wrong.",
    tag: "Product",
    publishedAt: "2026-11-27",
    author: "Tina",
    cover: "/graphic/hablito.webp",
    relatedProject: "hablito",
  },
  {
    slug: "how-to-stop-freezing-when-speaking-spanish",
    title: "How to stop freezing when you speak Spanish",
    excerpt:
      "You know the words but go blank when someone asks a question. Six practical habits that turn what you know into what you can say.",
    tag: "Product",
    publishedAt: "2026-11-26",
    author: "Ethan",
    cover: "/graphic/hablito.webp",
    relatedProject: "hablito",
  },
  {
    slug: "mexican-spanish-vs-spain-spanish",
    title: "Mexican Spanish vs Spain Spanish: the differences that matter",
    excerpt:
      "Pronunciation, ustedes vs vosotros, past tense habits and the everyday words that change. What to learn if you are heading to Mexico.",
    tag: "Product",
    publishedAt: "2026-11-25",
    author: "Tina",
    cover: "/graphic/hablito.webp",
    relatedProject: "hablito",
  },
  {
    slug: "how-to-play-xiangqi-for-beginners",
    title: "How to play Xiangqi (Chinese chess): a beginner's guide",
    excerpt:
      "The board, how every piece moves, the three rules that surprise chess players, a simple opening plan and the mistakes beginners make most.",
    tag: "Product",
    publishedAt: "2026-11-24",
    author: "Ethan",
    cover: "/graphic/coc-classic-board-games.webp",
    relatedProject: "coc-classic-board-games",
  },
  {
    slug: "how-to-schedule-meetings-across-time-zones",
    title: "How to schedule meetings across time zones without mistakes",
    excerpt:
      "Find the overlap of working hours, avoid the daylight saving trap and write times nobody has to convert. A practical guide for remote teams.",
    tag: "Product",
    publishedAt: "2026-11-23",
    author: "Tina",
    cover: "/graphic/time-converter.webp",
    relatedProject: "time-converter-world-clock",
  },
  {
    slug: "how-to-pick-a-virtual-pet-game",
    title: "How to pick a virtual pet game that feels cosy, not like a chore",
    excerpt:
      "What to look for in a virtual pet app: a pet that reacts to you, gentle care loops, fun mini-games and fair ads and purchases.",
    tag: "Product",
    publishedAt: "2026-11-22",
    author: "Tina",
    cover: "/graphic/petpal.webp",
    relatedProject: "petpal-pet-simulator",
  },
  {
    slug: "how-to-use-tarot-for-journaling",
    title: "How to use tarot for journaling: a 5-minute daily reflection",
    excerpt:
      "Use one tarot card a day as a journal prompt. Open questions, writing before looking up meanings, card prompts and a weekly look-back.",
    tag: "Product",
    publishedAt: "2026-11-21",
    author: "Ethan",
    cover: "/graphic/tarot-destiny.webp",
    relatedProject: "mystic-tarot",
  },
  {
    slug: "how-to-make-a-passport-photo-on-your-phone",
    title: "How to make a passport photo on your phone (that gets accepted)",
    excerpt:
      "The right size for your country, light, background and framing, plus the most common reasons passport photos get rejected.",
    tag: "Product",
    publishedAt: "2026-11-17",
    author: "Ethan",
    cover: "/graphic/resize-image.webp",
    relatedProject: "quick-image-pdf-resizer",
  },
  {
    slug: "how-to-free-up-iphone-storage",
    title: "How to free up iPhone storage: 6 places space is hiding",
    excerpt:
      "Duplicate photos, old screenshots, large videos and chat attachments. Where your storage goes and how to win it back safely in ten minutes.",
    tag: "Product",
    publishedAt: "2026-11-16",
    author: "Tina",
    cover: "/graphic/cleanmaster.webp",
    relatedProject: "cleanmaster",
  },
  {
    slug: "how-to-plan-your-day-with-adhd",
    title: "How to plan your day with ADHD: a simple system that sticks",
    excerpt:
      "Brain dump, pick the essentials, put tasks on a timeline and make the first step tiny. A forgiving way to plan when to-do lists do not work.",
    tag: "Product",
    publishedAt: "2026-11-15",
    author: "Tina",
    cover: "/graphic/dayflow.webp",
    relatedProject: "dayflow",
  },
  {
    slug: "how-to-spot-a-qr-code-scam",
    title: "How to spot a QR code scam (quishing): 7 warning signs",
    excerpt:
      "Fake parking stickers, fines and emails use QR codes to steal payments and passwords. Here is how to spot them before you tap.",
    tag: "Product",
    publishedAt: "2026-11-12",
    author: "Ethan",
    cover: "/graphic/scanqr.webp",
    relatedProject: "scanqr",
  },
  {
    slug: "spanish-phrases-for-mexico-travel",
    title: "50 Spanish phrases for traveling in Mexico",
    excerpt:
      "Greetings, food, buses, hotels and paying: the Mexican Spanish phrases that cover most of a trip, grouped by situation.",
    tag: "Product",
    publishedAt: "2026-11-11",
    author: "Tina",
    cover: "/graphic/hablito.webp",
    relatedProject: "hablito",
  },
  {
    slug: "adhd-time-blindness-tools",
    title: "ADHD time blindness: 7 tools that actually help",
    excerpt:
      "Calendars store time as text. These tools make time visible, which is what many ADHD brains need to stay on track.",
    tag: "Product",
    publishedAt: "2026-11-10",
    author: "Tina",
    cover: "/graphic/dayflow.webp",
    relatedProject: "dayflow",
  },
  {
    slug: "how-to-order-tacos-in-spanish",
    title: "How to order tacos in Spanish like a local",
    excerpt:
      "The taquería script, the fillings on the menu, what \"con todo\" means, and a full example conversation to practice.",
    tag: "Product",
    publishedAt: "2026-11-06",
    author: "Ethan",
    cover: "/graphic/hablito.webp",
    relatedProject: "hablito",
  },
  {
    slug: "visual-timers-for-adhd",
    title: "Visual timers for ADHD: how they work and how to use them",
    excerpt:
      "A shrinking ring instead of digits. Why visual timers help with starting, focus and transitions, and what to look for in one.",
    tag: "Product",
    publishedAt: "2026-11-03",
    author: "Ethan",
    cover: "/graphic/dayflow.webp",
    relatedProject: "dayflow",
  },
  {
    slug: "ai-in-app-design",
    title: "AI can design an app now. Are designers redundant?",
    excerpt:
      "AI makes the first draft of a screen cheap. That shifts design work to what matters most: understanding users and choosing what is right for them.",
    tag: "Design",
    publishedAt: "2026-10-10",
    author: "Tina",
    cover: "/blog/ai-in-app-design/choosing-the-right-design.webp",
    relatedProject: "ingredient-scanner",
  },
  {
    slug: "ai-trong-phat-trien-phan-mem",
    title: "AI in software development: turn change into an advantage",
    excerpt:
      "AI does not replace technical thinking. With the right process, it frees teams to focus on the decisions that make products better.",
    tag: "Engineering",
    publishedAt: "2026-10-09",
    author: "Ethan",
    cover: "/blog/ai-trong-phat-trien-phan-mem/cover.webp",
  },
  {
    slug: "ai-features-without-a-surprise-bill",
    title: "Adding AI to an app without a surprise bill",
    excerpt:
      "Most of the cost of an AI feature is decided before the first request. Model routing, caching, context size and hard limits, in order of impact.",
    tag: "Engineering",
    publishedAt: "2026-10-07",
    author: "Ethan",
    cover: "/blog/ai-features-without-a-surprise-bill/cover.webp",
  },
  {
    slug: "why-we-wrote-react-native-simple-fs",
    title: "Why we wrote our own file-system wrapper for React Native",
    excerpt:
      "Three of our apps needed to save, read and export files. Each one did it slightly differently, so we pulled the shared bits into a small library.",
    tag: "Engineering",
    publishedAt: "2026-09-18",
    author: "Ethan",
    cover: "/generated-products/react-native-simple-fs.webp",
    relatedProject: "react-native-simple-fs",
  },
  {
    slug: "comparison-pages-people-finish",
    title: "Writing comparison pages people actually finish",
    excerpt:
      "Notes from building The Home Versus: shorter verdicts up top, fewer spec tables, and a layout that respects people who only want the answer.",
    tag: "Product",
    publishedAt: "2026-08-27",
    author: "Tina",
    cover: "/graphic/the-home-versus.webp",
    relatedProject: "the-home-versus",
  },
  {
    slug: "from-web-tool-to-chrome-extension",
    title: "From web tool to Chrome extension in a weekend",
    excerpt:
      "World Time Buddy started life as our Time Converter website. Turning it into an extension was mostly about deleting UI, not adding it.",
    tag: "Engineering",
    publishedAt: "2026-08-05",
    author: "Ethan",
    cover: "/graphic/time-converter-extension.webp",
    relatedProject: "world-time-buddy",
  },
  {
    slug: "one-handed-camera-screens",
    title: "Designing a camera screen you can use with one hand",
    excerpt:
      "Ingredient Scanner is used in supermarket aisles, usually while holding a basket. That changed where every button lives.",
    tag: "Design",
    publishedAt: "2026-07-14",
    author: "Tina",
    cover: "/graphic/ingredient-scanner.webp",
    relatedProject: "ingredient-scanner",
  },
  {
    slug: "one-codebase-three-stores",
    title: "One codebase, three stores: our release checklist",
    excerpt:
      "The boring list we run before every release to App Store, Google Play and the web, and the mistakes that put each item on it.",
    tag: "Process",
    publishedAt: "2026-06-22",
    author: "Ethan",
    cover: "/graphic/petpal.webp",
    relatedProject: "petpal",
  },
  {
    slug: "store-screenshots-second-pass",
    title: "What we changed in our store screenshots on the second pass",
    excerpt:
      "Our first Tarot Destiny screenshots described features. The second set shows what it feels like to use the app.",
    tag: "Design",
    publishedAt: "2026-05-30",
    author: "Tina",
    cover: "/graphic/tarot-destiny.webp",
    relatedProject: "tarot-destiny",
  },
  {
    slug: "gps-stamps-you-can-trust",
    title: "GPS stamps you can trust on a building site",
    excerpt:
      "FieldStamp burns location, time and notes into every photo. The hard part was being honest when the phone does not know where it is.",
    tag: "Engineering",
    publishedAt: "2026-05-12",
    author: "Ethan",
    cover: "/graphic/fieldstamp-camera.webp",
    relatedProject: "fieldstamp-gps-camera",
  },
  {
    slug: "currency-converter-on-a-plane",
    title: "A currency converter that still works on a plane",
    excerpt:
      "Smart Currency Converter is used most when the network is worst. Designing offline-first changed how we store rates and what we show on screen.",
    tag: "Engineering",
    publishedAt: "2026-04-24",
    author: "Tina",
    cover: "/graphic/currency-converter.webp",
    relatedProject: "smart-currency-converter",
  },
  {
    slug: "bookmarks-before-transcripts",
    title: "Bookmarks before transcripts",
    excerpt:
      "AI Lecture Recorder can transcribe a whole lecture. We still made a single tap to mark a moment the most important button in the app.",
    tag: "Product",
    publishedAt: "2026-04-06",
    author: "Tina",
    cover: "/graphic/ai-lecture-recorder.webp",
    relatedProject: "ai-lecture-recorder",
  },
  {
    slug: "loan-maths-people-can-read",
    title: "Making loan maths people can actually read",
    excerpt:
      "Easy Loan Estimator shows the monthly payment first and the full schedule second. Here is how we turned a wall of numbers into an answer.",
    tag: "Design",
    publishedAt: "2026-03-19",
    author: "Ethan",
    cover: "/graphic/easy-loan-calculator.webp",
    relatedProject: "easy-loan-estimator",
  },
  {
    slug: "writing-horror-for-a-chat-bubble",
    title: "Writing horror for a chat bubble",
    excerpt:
      "Horror Chat Stories tells scary stories as text messages. Pacing a scare one bubble at a time is closer to editing film than writing prose.",
    tag: "Product",
    publishedAt: "2026-03-02",
    author: "Tina",
    cover: "/graphic/horror-chat-stories.webp",
    relatedProject: "horror-chat-stories",
  },
  {
    slug: "qr-scanner-that-shows-the-link",
    title: "A QR scanner that shows you the link before it opens",
    excerpt:
      "ScanQR never jumps straight to a website. A short preview step makes scanning a little slower and a lot safer.",
    tag: "Engineering",
    publishedAt: "2026-02-12",
    author: "Ethan",
    cover: "/graphic/scanqr.webp",
    relatedProject: "scanqr",
  },
  {
    slug: "coloring-app-for-small-hands",
    title: "Designing a coloring app for small hands",
    excerpt:
      "Kids do not read menus, miss small targets and tap with their whole palm. Coloring Book: Paint & Draw was built around those facts.",
    tag: "Design",
    publishedAt: "2026-01-26",
    author: "Tina",
    cover: "/graphic/coloring-book-paint-draw.webp",
    relatedProject: "coloring-book-paint-and-draw",
  },
  {
    slug: "saying-no-in-a-utility-app",
    title: "The features we said no to in an image and PDF tool",
    excerpt:
      "PixPDF could have become an editor. Keeping a written list of things it will not do kept it fast and easy to explain.",
    tag: "Process",
    publishedAt: "2026-01-08",
    author: "Ethan",
    cover: "/graphic/resize-image.webp",
    relatedProject: "quick-image-pdf-resizer",
  },
];

export const mockPosts: Post[] = meta.map(({ author, ...post }) => {
  const content = contentBySlug[post.slug] ?? "";
  return {
    ...post,
    author: authors[author] ?? authors[team[0].name],
    readingMinutes: readingMinutes(content),
    content,
  };
});
