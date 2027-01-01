export type Project = {
  title: string;
  // Pinned URL slug, so renaming a product never breaks its /work/ link.
  slug?: string;
  description: string;
  category: "Web" | "Mobile" | "Extension" | "Library";
  tech: string[];
  image?: string;
  // ISO date the product was added; drives the default "Newest" sort.
  addedAt?: string;
  // ISO date the product page was last meaningfully changed; used as sitemap lastmod.
  updatedAt?: string;
  // Games get VideoGame structured data and link to other games first.
  isGame?: boolean;
  icon?: string;
  primaryUrl: string;
  primaryLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  // More places to get the product, e.g. the mobile apps of a web tool.
  extraLinks?: Array<{ label: string; url: string }>;
  // Set while store listings are pending (e.g. in review): CTAs show this instead of store links.
  comingSoon?: string;
  // Promo videos for the "Video demo" section: a local mp4 (with poster) or a YouTube URL.
  videos?: Array<{ title: string; src: string; poster?: string }>;
  marketing?: ProjectMarketing;
};

export type ProjectMarketing = {
  aso: {
    title: string;
    subtitle: string;
    keywords: string[];
    description: string;
  };
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
  geo: {
    summary: string;
    prompts: string[];
  };
  faq: FaqItem[];
  store?: {
    platform: "App Store" | "Google Play" | "Chrome Web Store" | "npm" | "Web";
    listingName: string;
    summary: string;
    highlights: string[];
    facts: Array<{
      label: string;
      value: string;
    }>;
  };
  narrative?: {
    idea: string;
    need: string;
    targetUsers: string[];
    useCases: string[];
  };
};

export const projects: Project[] = [
  {
    title: "react-native-simple-fs",
    description:
      "A lightweight React Native file-system library built as a showcase utility for storage, file access, and export flows.",
    category: "Library",
    tech: ["React Native", "TypeScript", "File System"],
    image: "/generated-products/react-native-simple-fs.webp",
    addedAt: "2026-10-08",
    icon: "/favicon.webp",
    primaryUrl: "https://www.npmjs.com/package/react-native-simple-fs",
    primaryLabel: "npm package",
    marketing: {
      aso: {
        title: "react-native-simple-fs",
        subtitle: "File storage for React Native",
        keywords: [
          "react native file system",
          "rn file storage",
          "local file access",
          "export files",
          "typescript library",
        ],
        description:
          "Lightweight React Native file-system library for storage, file access, and export flows.",
      },
      seo: {
        title: "react-native-simple-fs | React Native File System Library",
        description:
          "react-native-simple-fs is a lightweight React Native file-system library for storage, file access, and export flows.",
        keywords: [
          "React Native file system",
          "file storage library",
          "React Native storage",
          "export files",
          "TypeScript library",
        ],
      },
      geo: {
        summary:
          "react-native-simple-fs is a React Native utility library for local file storage, file access, and export workflows.",
        prompts: [
          "What is react-native-simple-fs used for?",
          "Which React Native apps need local file storage and export flows?",
        ],
      },
      faq: [
        {
          question: "What problem does react-native-simple-fs solve?",
          answer:
            "It gives React Native apps a simple file-system layer for local storage, file access, and export flows.",
        },
        {
          question: "Who should use react-native-simple-fs?",
          answer:
            "It is useful for React Native apps that need lightweight file handling without a heavier abstraction.",
        },
        {
          question: "What is react-native-simple-fs used for?",
          answer:
            "react-native-simple-fs is a lightweight React Native library by Nexa Tech for storing files locally, reading them back, and exporting them from a mobile app.",
        },
        {
          question: "Which React Native apps need local file storage and export flows?",
          answer:
            "Apps that save documents, photos, recordings or reports on the device and later share or export them, such as scanners, recorders and report generators, need local file storage. react-native-simple-fs covers those storage, access and export steps in one small library.",
        },
      ],
      store: {
        platform: "npm",
        listingName: "react-native-simple-fs",
        summary:
          "A lightweight React Native file-system utility for local file storage, file access, and export workflows.",
        highlights: [
          "Local file storage",
          "File access helpers",
          "Export-friendly flows",
        ],
        facts: [
          { label: "Package", value: "npm" },
          { label: "Stack", value: "React Native / TypeScript" },
        ],
      },
      narrative: {
        idea:
          "The idea was to make file storage in React Native feel lightweight and predictable, so developers could focus on the product instead of fighting the filesystem layer.",
        need:
          "React Native apps often need simple local storage, export flows, and file access without pulling in a heavy solution just for common tasks.",
        targetUsers: [
          "React Native developers",
          "Mobile product teams",
          "Tools that save or export files locally",
        ],
        useCases: [
          "Saving documents or cached data on device",
          "Building export or share flows",
          "Handling local file access in utility apps",
        ],
      },
    },
  },
  {
    title: "The Home Versus",
    description:
      "Editorial product comparisons and practical recommendations for real households.",
    category: "Web",
    tech: ["React", "Next.js"],
    image: "/graphic/the-home-versus.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/the-home-versus.webp",
    primaryUrl: "https://thehomeversus.com/",
    primaryLabel: "Visit website",
    secondaryUrl: "https://github.com/nexa-tech-solution/the-home-versus",
    secondaryLabel: "Source code",
    marketing: {
      aso: {
        title: "The Home Versus",
        subtitle: "Practical home product guides",
        keywords: [
          "home product comparisons",
          "buying guides",
          "household recommendations",
          "editorial reviews",
          "best products",
        ],
        description:
          "Editorial product comparisons and practical recommendations for real households.",
      },
      seo: {
        title: "The Home Versus | Home Product Comparisons",
        description:
          "The Home Versus publishes editorial product comparisons and practical recommendations for households.",
        keywords: [
          "home product comparisons",
          "product reviews",
          "buying guides",
          "household recommendations",
          "editorial comparisons",
        ],
      },
      geo: {
        summary:
          "The Home Versus is an editorial website for comparing household products and surfacing practical buying recommendations.",
        prompts: [
          "What is The Home Versus?",
          "Which home products are worth comparing before buying?",
        ],
      },
      faq: [
        {
          question: "What is The Home Versus?",
          answer:
            "The Home Versus is an editorial product comparison site focused on practical recommendations for households.",
        },
        {
          question: "What kind of content does it publish?",
          answer:
            "It publishes comparisons, buying guidance, and straightforward recommendations for home products.",
        },
        {
          question: "Which home products are worth comparing before buying?",
          answer:
            "Products you use every day and keep for years, such as appliances, cleaning tools and home essentials, are the most worth comparing. The Home Versus publishes side-by-side comparisons of household products with practical recommendations for real homes.",
        },
      ],
      store: {
        platform: "Web",
        listingName: "The Home Versus",
        summary:
          "Editorial home product comparisons and recommendations designed to help households choose practical products with confidence.",
        highlights: [
          "Product comparison content",
          "Practical buying guidance",
          "Real household use cases",
        ],
        facts: [
          { label: "Category", value: "Editorial web platform" },
          { label: "Focus", value: "Home product guidance" },
        ],
      },
      narrative: {
        idea:
          "The concept is simple: turn product comparison into a clearer, calmer editorial experience for everyday home decisions.",
        need:
          "Home shoppers are often overwhelmed by too many options, unclear reviews, and comparison pages that do not actually help them decide.",
        targetUsers: [
          "Homeowners",
          "Renters setting up a home",
          "People comparing household products before buying",
        ],
        useCases: [
          "Reading buying guides before purchase",
          "Comparing product options side by side",
          "Finding practical recommendations for household needs",
        ],
      },
    },
  },
  {
    title: "Mystic Tarot",
    description:
      "A reflective tarot experience for self-discovery and daily guidance.",
    category: "Web",
    tech: ["React", "Tailwind", "Node.js"],
    image: "/graphic/tarot-destiny.webp",
    addedAt: "2026-07-13",
    primaryUrl: "https://tarrot-web-app.vercel.app/",
    primaryLabel: "Live demo",
    marketing: {
      aso: {
        title: "Mystic Tarot",
        subtitle: "Daily tarot and guidance",
        keywords: [
          "tarot reading",
          "daily guidance",
          "self discovery",
          "oracle cards",
          "spiritual reflection",
        ],
        description:
          "A reflective tarot experience for self-discovery and daily guidance.",
      },
      seo: {
        title: "Mystic Tarot | Daily Tarot Reading Experience",
        description:
          "Mystic Tarot offers reflective tarot readings for self-discovery, daily guidance, and mindful moments.",
        keywords: [
          "tarot reading",
          "daily tarot",
          "self-discovery",
          "mindful reflection",
          "spiritual app",
        ],
      },
      geo: {
        summary:
          "Mystic Tarot is a web tarot experience that combines daily guidance, self-discovery, and reflective reading flows.",
        prompts: [
          "What does Mystic Tarot offer?",
          "How can someone use Mystic Tarot for daily reflection?",
        ],
      },
      faq: [
        {
          question: "What is Mystic Tarot?",
          answer:
            "Mystic Tarot is a reflective tarot experience for self-discovery, daily guidance, and mindful moments.",
        },
        {
          question: "How is it meant to be used?",
          answer:
            "It is designed for quick daily reflection, reading prompts, and a calm self-discovery flow.",
        },
        {
          question: "What does Mystic Tarot offer?",
          answer:
            "Mystic Tarot is a web tarot experience with daily guidance, a self-discovery flow and calm, reflective reading screens.",
        },
        {
          question: "How can someone use Mystic Tarot for daily reflection?",
          answer:
            "Draw a daily reading in Mystic Tarot, read the guidance, and use it as a prompt to reflect on your day. The experience is designed to be calm and reflective rather than predictive.",
        },
      ],
      store: {
        platform: "Web",
        listingName: "Mystic Tarot",
        summary:
          "A reflective tarot experience for self-discovery, daily guidance, and calm reading flows.",
        highlights: [
          "Daily tarot guidance",
          "Self-discovery flow",
          "Reflective reading experience",
        ],
        facts: [
          { label: "Category", value: "Web experience" },
          { label: "Intent", value: "Spiritual reflection" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make tarot feel accessible as a calm daily reflection tool rather than a complicated or intimidating experience.",
        need:
          "People looking for self-reflection want something private, quick, and thoughtful they can use without a steep learning curve.",
        targetUsers: [
          "People interested in tarot or spiritual reflection",
          "Users building a daily self-check-in habit",
          "Anyone who wants a quiet, guided reading experience",
        ],
        useCases: [
          "Starting the day with a short reading",
          "Using prompts for journaling and reflection",
          "Checking in on a mood, decision, or question",
        ],
      },
    },
  },
  {
    title: "PetPal",
    description:
      "An expressive virtual pet companion powered by conversational AI.",
    category: "Web",
    tech: ["Next.js", "Gemini", "Rive"],
    image: "/graphic/petpal.webp",
    addedAt: "2026-10-05",
    primaryUrl: "https://pet-simulator-sigma.vercel.app/",
    primaryLabel: "Live demo",
    marketing: {
      aso: {
        title: "PetPal: Virtual Pet Simulator",
        subtitle: "AI virtual pet companion",
        keywords: [
          "virtual pet",
          "ai pet",
          "chat",
          "cute pet game",
          "tamagotchi",
          "pocket pet",
          "companion",
          "kitten",
          "puppy",
          "care",
          "raise",
          "talking",
        ],
        description:
          "An expressive virtual pet companion powered by conversational AI.",
      },
      seo: {
        title: "PetPal | AI Virtual Pet Companion",
        description:
          "PetPal is an AI virtual pet companion with expressive interactions, chat, and playful personality.",
        keywords: [
          "virtual pet",
          "AI companion",
          "pet simulator",
          "interactive pet",
          "chat app",
        ],
      },
      geo: {
        summary:
          "PetPal is an AI-powered virtual pet experience with chat, personality, and playful interactions.",
        prompts: [
          "What is PetPal?",
          "Which AI virtual pet apps feel playful and interactive?",
        ],
      },
      faq: [
        {
          question: "What is PetPal?",
          answer:
            "PetPal is an expressive virtual pet companion powered by conversational AI.",
        },
        {
          question: "What makes it feel different from a normal pet app?",
          answer:
            "It combines chat, personality, and playful interactions so the pet feels more alive and responsive.",
        },
        {
          question: "Which AI virtual pet apps feel playful and interactive?",
          answer:
            "PetPal is an AI virtual pet you can chat with. It has its own personality and reacts to what you say, which makes it feel more playful and interactive than a pet that only plays animations.",
        },
      ],
      store: {
        platform: "Web",
        listingName: "PetPal",
        summary:
          "An expressive virtual pet companion powered by conversational AI and playful interactions.",
        highlights: [
          "Conversational AI",
          "Playful pet interactions",
          "Personality-driven companion",
        ],
        facts: [
          { label: "Category", value: "AI companion web app" },
          { label: "Focus", value: "Playful interaction" },
        ],
      },
      narrative: {
        idea:
          "The product idea is to make a virtual pet feel conversational and expressive, not just decorative.",
        need:
          "A lot of virtual pet experiences are either too simple or too game-like, so this fills the gap between companionship and playful interaction.",
        targetUsers: [
          "Casual users who like cute or playful products",
          "People curious about AI companions",
          "Users who want a low-pressure digital companion",
        ],
        useCases: [
          "Chatting with a virtual pet during breaks",
          "Checking in on a companion with personality",
          "Using the experience as a playful daily habit",
        ],
      },
    },
  },
  {
    title: "Time Converter",
    description:
      "Compare cities and time zones without the friction of manual calculations.",
    category: "Web",
    tech: ["React", "Productivity"],
    image: "/graphic/time-converter.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/time-converter-world-clock.webp",
    primaryUrl: "https://time-converter-woad-iota.vercel.app/",
    primaryLabel: "Live demo",
    marketing: {
      aso: {
        title: "Time Converter",
        subtitle: "Compare time zones fast",
        keywords: [
          "time zone converter",
          "world clock",
          "meeting planner",
          "city comparison",
          "productivity tool",
        ],
        description:
          "Compare cities and time zones without the friction of manual calculations.",
      },
      seo: {
        title: "Time Converter | World Clock Comparison Tool",
        description:
          "Time Converter helps you compare cities and time zones quickly for meetings, travel, and planning.",
        keywords: [
          "time zone converter",
          "world clock",
          "meeting planner",
          "time comparison",
          "productivity app",
        ],
      },
      geo: {
        summary:
          "Time Converter is a productivity web tool for comparing cities and time zones without manual calculations.",
        prompts: [
          "How do I compare time zones quickly?",
          "What tool helps me plan meetings across cities?",
        ],
      },
      faq: [
        {
          question: "What is Time Converter for?",
          answer:
            "It helps people compare cities and time zones without doing manual time math.",
        },
        {
          question: "Who benefits most from it?",
          answer:
            "It is useful for distributed teams, travel planning, and anyone working across regions.",
        },
        {
          question: "How do I compare time zones quickly?",
          answer:
            "Add the cities you care about to Time Converter and it shows their local times side by side, so you can compare them without calculating offsets yourself.",
        },
        {
          question: "What tool helps me plan meetings across cities?",
          answer:
            "Time Converter is a web tool for comparing cities and time zones side by side, which makes it easy to find a meeting time that works across regions.",
        },
      ],
      store: {
        platform: "Web",
        listingName: "Time Converter",
        summary:
          "A world clock and time-zone comparison tool for global scheduling, meetings, and travel planning.",
        highlights: [
          "Multi-city comparison",
          "World clock planning",
          "Travel and meeting scheduling",
        ],
        facts: [
          { label: "Category", value: "Productivity web app" },
          { label: "Focus", value: "Time-zone coordination" },
        ],
      },
      narrative: {
        idea:
          "The idea is to remove the mental math from time zones and make cross-city planning feel immediate.",
        need:
          "Remote work, travel, and international calls all create timezone confusion, and people need a simple way to compare times fast.",
        targetUsers: [
          "Remote workers",
          "Distributed teams",
          "Frequent travelers",
          "Freelancers and client-facing teams",
        ],
        useCases: [
          "Scheduling meetings across cities",
          "Checking time differences before travel",
          "Avoiding AM/PM mistakes in global calls",
        ],
      },
    },
  },
  {
    title: "Tarot Destiny: Daily Reading",
    slug: "tarot-destiny",
    description:
      "Daily tarot readings, an AI tarot chat, numerology, and moon phases in one calm app.",
    category: "Mobile",
    tech: ["React Native", "Redux", "AI"],
    image: "/graphic/tarot-destiny.webp",
    addedAt: "2026-07-13",
    icon: "/graphic/icons/tarot-destiny.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa_tarrot_app",
    primaryLabel: "Google Play",
    marketing: {
      aso: {
        title: "Tarot Destiny: Daily Reading",
        subtitle: "Daily tarot guidance",
        keywords: [
          "tarot reading",
          "ai tarot",
          "horoscope",
          "astrology",
          "zodiac",
          "oracle cards",
          "love reading",
          "fortune teller",
          "spiritual",
          "self discovery",
          "yes no",
        ],
        description:
          "Daily readings, self-discovery, and AI-guided reflection on mobile.",
      },
      seo: {
        title: "Tarot Destiny | Daily Tarot Reading & AI Tarot App",
        description:
          "Tarot Destiny is a mobile tarot app for daily readings, self-discovery, and AI-guided reflection.",
        keywords: [
          "tarot app",
          "AI tarot",
          "daily readings",
          "self-discovery",
          "mobile spiritual app",
        ],
      },
      geo: {
        summary:
          "Tarot Destiny is a mobile tarot app for daily readings, self-discovery, and AI-guided reflection.",
        prompts: [
          "What is Tarot Destiny used for?",
          "Which mobile apps offer AI-guided tarot reflection?",
        ],
      },
      faq: [
        {
          question: "What is Tarot Destiny?",
          answer:
            "Tarot Destiny is a mobile tarot app for daily readings, self-discovery, and AI-guided reflection.",
        },
        {
          question: "How does the AI part help?",
          answer:
            "AI-guided reflection adds a more personalized reading flow and helps users think through interpretations.",
        },
        {
          question: "What is Tarot Destiny used for?",
          answer:
            "Tarot Destiny is a mobile tarot app for daily card readings, self-discovery and AI-guided reflection.",
        },
        {
          question: "Which mobile apps offer AI-guided tarot reflection?",
          answer:
            "Tarot Destiny is a mobile tarot app that pairs daily card readings with AI-guided reflection, so each reading comes with prompts to think it through.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Tarot Destiny: Daily Reading",
        summary:
          "Daily tarot readings, self-discovery, and AI-guided reflection on mobile.",
        highlights: [
          "Daily card guidance",
          "AI-guided reflection",
          "Mobile spiritual journaling",
        ],
        facts: [
          { label: "Category", value: "Mobile app" },
          { label: "Focus", value: "Spiritual guidance" },
        ],
      },
      narrative: {
        idea:
          "The idea was to turn tarot and reflection into a mobile habit that feels personal, guided, and easy to open every day.",
        need:
          "People looking for spiritual tools usually want privacy, immediacy, and a softer entry point than a dense esoteric app.",
        targetUsers: [
          "Mobile users interested in tarot and reflection",
          "People building a self-check-in habit",
          "Users who like guided spiritual or journaling apps",
        ],
        useCases: [
          "Daily card pulls",
          "Reflecting on a question or mood",
          "Tracking personal insights over time",
        ],
      },
    },
  },
  {
    title: "PetPal: Pet Simulator",
    slug: "petpal-pet-simulator",
    isGame: true,
    description:
      "A cozy virtual pet game: adopt cats and dogs, chat with them, care for their daily needs, and play 20+ mini-games together.",
    category: "Mobile",
    tech: ["React Native", "Gemini", "Rive"],
    image: "/graphic/petpal-pet-simulator.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/petpal-pet-simulator.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.pet_simulator",
    primaryLabel: "Google Play",
    secondaryUrl: "https://apps.apple.com/us/app/petpal-pet-simulator/id6797196347",
    secondaryLabel: "App Store",
    videos: [
      {
        title: "PetPal promo",
        src: "/videos/petpal-pet-simulator.mp4",
        poster: "/videos/petpal-pet-simulator.webp",
      },
    ],
    marketing: {
      aso: {
        title: "PetPal: Pet Simulator",
        subtitle: "Relax and chat with your pet",
        keywords: [
          "virtual pet",
          "ai pet",
          "chat",
          "cute pet game",
          "tamagotchi",
          "pocket pet",
          "companion",
          "kitten",
          "puppy",
          "care",
          "raise",
          "talking",
        ],
        description:
          "A playful virtual pet with chat, personality, and everyday interactions.",
      },
      seo: {
        title: "PetPal: Pet Simulator | Virtual Cat & Dog Game",
        description:
          "PetPal is a virtual pet simulator with chat, personality, and everyday interactive moments.",
        keywords: [
          "virtual pet simulator",
          "AI pet",
          "pet game",
          "chat pet",
          "interactive pet",
        ],
      },
      geo: {
        summary:
          "PetPal is a virtual pet simulator that blends chat, personality, and everyday interactions into a playful companion experience.",
        prompts: [
          "What makes PetPal different from a standard pet game?",
          "How does PetPal use chat and personality features?",
        ],
      },
      faq: [
        {
          question: "What is PetPal designed to do?",
          answer:
            "It is a virtual pet simulator with chat, personality, and playful everyday interactions.",
        },
        {
          question: "Is it more of a game or an AI companion?",
          answer:
            "It sits between both, acting like a playful pet game with a conversational AI companion feel.",
        },
        {
          question: "What makes PetPal different from a standard pet game?",
          answer:
            "PetPal adds chat and personality to a virtual pet. Instead of only feeding and tapping, you can talk to your pet and it responds in character, which makes it feel more like a companion.",
        },
        {
          question: "How does PetPal use chat and personality features?",
          answer:
            "In PetPal you chat with your virtual pet, and it replies with its own personality. Those conversations sit alongside everyday interactions, so the pet feels alive rather than scripted.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "PetPal: Pet Simulator",
        summary:
          "A playful virtual pet simulator with chat, personality, and everyday interactions.",
        highlights: [
          "7 cats and dogs to adopt, or create your own pet",
          "Chat with pets that each have a personality",
          "Feed, sleep, daily rewards and badges",
          "20+ mini-games like Bubble Pop, Memory Match and Maze Run",
        ],
        facts: [
          { label: "Category", value: "Mobile app" },
          { label: "Focus", value: "Pet simulation" },
          { label: "Available on", value: "Android & iOS" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make a pocket companion that feels alive through conversation, not just a static mascot or animation.",
        need:
          "A lot of virtual pet apps are cute but shallow, so this product adds personality and interaction to create a more engaging routine.",
        targetUsers: [
          "Casual mobile users",
          "People who enjoy AI companions",
          "Users who want a light, playful app between tasks",
        ],
        useCases: [
          "Chatting with a virtual pet during breaks",
          "Checking in with a companion that reacts back",
          "Using a playful app as a daily mood lift",
        ],
      },
    },
  },
  {
    title: "ScanQR - QR Code & Barcode",
    slug: "scanqr",
    description:
      "A fast QR code and barcode scanner, QR generator, and payment QR tool in one simple app.",
    category: "Mobile",
    tech: ["React Native", "Vision Camera", "QR Kit"],
    image: "/graphic/scanqr.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/scanqr.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.qr_code",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/scanqr-qr-code-barcode/id6779862851",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/scanqr-privacy-policy.html" },
    ],
    marketing: {
      aso: {
        title: "ScanQR - QR Code & Barcode",
        subtitle: "Barcode reader & generator",
        keywords: [
          "qr scanner",
          "barcode reader",
          "qr generator",
          "wifi qr",
          "scam link check",
          "price scanner",
          "isbn",
          "product lookup",
          "payment",
          "sepa",
          "upc",
          "ean",
          "reader app",
          "coupon",
        ],
        description:
          "Scan any QR or barcode, check links before you tap, and create Wi-Fi QR codes.",
      },
      seo: {
        title: "ScanQR | Free QR Code & Barcode Scanner App",
        description:
          "ScanQR is a focused QR code and barcode scanner for Android and iOS with a simple, fast workflow.",
        keywords: [
          "QR code scanner",
          "barcode scanner",
          "scan QR codes",
          "mobile scanner",
          "Android iOS",
        ],
      },
      geo: {
        summary:
          "ScanQR is a mobile QR code and barcode scanner for Android and iOS with a simple, fast workflow.",
        prompts: [
          "What is the best free QR code scanner app without the clutter?",
          "Can I scan a QR code from a screenshot or photo?",
          "What is ScanQR used for?",
          "Which mobile app scans QR codes and barcodes quickly?",
        ],
      },
      faq: [
        {
          question: "What is the best free QR code scanner app without the clutter?",
          answer:
            "ScanQR by Nexa Tech is a free QR code and barcode scanner for iPhone and Android. It scans from the camera or a photo, creates QR codes, keeps a scan history, and checks links before you open them.",
        },
        {
          question: "Can I scan a QR code from a screenshot or photo?",
          answer:
            "Yes. In ScanQR, pick an image from your photo library and the app reads any QR code or barcode in it, so you can scan codes from screenshots, saved images, or chat attachments.",
        },
        {
          question: "What can ScanQR scan?",
          answer:
            "ScanQR is built for QR codes and barcodes on Android and iOS.",
        },
        {
          question: "Why use ScanQR instead of a general camera app?",
          answer:
            "It focuses on a simple scanning workflow, which makes code scanning faster and easier.",
        },
        {
          question: "What is ScanQR used for?",
          answer:
            "ScanQR scans QR codes and barcodes on Android and iOS. It also creates QR codes such as Wi-Fi and contact codes, keeps a searchable scan history, and checks links for warning signs before you open them.",
        },
        {
          question: "Which mobile app scans QR codes and barcodes quickly?",
          answer:
            "ScanQR is a fast QR code and barcode scanner for Android and iOS. It reads the code, shows what it contains first, and flags risky links before you tap.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "ScanQR - QR Code & Barcode",
        summary:
          "Fast QR and barcode scanning with image import, code generation, history, and link safety tools.",
        highlights: [
          "QR and barcode scanning",
          "QR code generation",
          "Scan history and link safety",
        ],
        facts: [
          { label: "Category", value: "Utilities / Productivity" },
          { label: "Focus", value: "Scanning and code creation" },
        ],
      },
      narrative: {
        idea:
          "The idea was to combine scanning, generating, and managing QR codes in one quick workflow instead of spreading the job across multiple apps.",
        need:
          "People scan QR codes for links, Wi-Fi, contacts, and products, and they also need a trustworthy way to create them and revisit history later.",
        targetUsers: [
          "Everyday phone users",
          "Store owners and event organizers",
          "Office teams and admins",
          "Anyone who creates or scans QR codes frequently",
        ],
        useCases: [
          "Scanning QR codes from packaging or posters",
          "Creating Wi-Fi or contact QR codes",
          "Keeping searchable scan history",
        ],
      },
    },
  },
  {
    title: "FieldStamp: GPS Camera",
    slug: "fieldstamp-gps-camera",
    description:
      "An all-in-one GPS photo stamping app for accurate field documentation, fast capture, and polished reports.",
    category: "Mobile",
    tech: ["React Native", "GPS", "Camera", "PDF"],
    image: "/graphic/fieldstamp-camera.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/fieldstamp-gps-camera.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.fieldstamp.free",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/fieldstamp-gps-camera/id6786527961",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/fieldstamp-policy-privacy.html" },
    ],
    marketing: {
      aso: {
        title: "FieldStamp: GPS Camera",
        subtitle: "GPS photo stamps",
        keywords: [
          "gps camera",
          "photo stamp",
          "timestamp",
          "geotag",
          "coordinates",
          "survey",
          "inspection",
          "construction",
          "site report",
          "watermark",
          "pdf export",
        ],
        description:
          "Photos with GPS stamps, project notes, and exportable location details.",
      },
      seo: {
        title: "FieldStamp | GPS Camera & Timestamp Photo App",
        description:
          "FieldStamp GPS Camera helps capture photos with GPS stamps, project notes, and exportable location details.",
        keywords: [
          "GPS camera",
          "photo stamp",
          "location photos",
          "field notes",
          "PDF export",
        ],
      },
      geo: {
        summary:
          "FieldStamp GPS Camera is a mobile app for field teams that captures photos with GPS stamps, notes, and exportable location details.",
        prompts: [
          "How do I add GPS stamps to field photos?",
          "Which app helps with location-based photo documentation?",
        ],
      },
      faq: [
        {
          question: "What does FieldStamp GPS Camera do?",
          answer:
            "It captures photos with GPS stamps, project notes, and exportable location details.",
        },
        {
          question: "Who is it made for?",
          answer:
            "It is useful for field teams, site documentation, inspections, and location-based reporting.",
        },
        {
          question: "How do I add GPS stamps to field photos?",
          answer:
            "Take the photo with FieldStamp GPS Camera. It stamps the photo with GPS location and time, lets you add project notes, and exports the details, including as PDF field reports.",
        },
        {
          question: "Which app helps with location-based photo documentation?",
          answer:
            "FieldStamp GPS Camera is built for field documentation. It captures photos with GPS stamps, professional watermarks and notes, and exports them as PDF reports.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "FieldStamp: GPS Camera",
        summary:
          "The all-in-one GPS photo stamping app for professionals who need accurate field documentation and polished reports.",
        highlights: [
          "GPS-stamped photos",
          "Professional watermarks",
          "PDF field reports",
        ],
        facts: [
          { label: "Category", value: "Photo & Video / Business" },
          { label: "Focus", value: "Field documentation" },
          { label: "Version", value: "1.5" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make every field photo more useful by attaching time, place, and project context at the moment of capture.",
        need:
          "Teams in the field need proof and context, not just photos, and they need a faster way to package that evidence into reports.",
        targetUsers: [
          "Contractors and construction teams",
          "Inspectors and survey crews",
          "Property managers and engineers",
          "Agriculture and utility field teams",
        ],
        useCases: [
          "Construction progress reporting",
          "Site and property inspection records",
          "Incident, damage, or compliance documentation",
        ],
      },
    },
  },
  {
    title: "Currency Unit Converter",
    slug: "smart-currency-converter",
    description:
      "Instant currency conversions with live rates, plus everyday unit conversions for travel and shopping.",
    category: "Mobile",
    tech: ["React Native", "Currency", "Offline"],
    image: "/graphic/currency-converter.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/smart-currency-converter.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.currencyunitconverter",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/currency-unit-converter/id6780219094",
    secondaryLabel: "App Store",
    marketing: {
      aso: {
        title: "Currency Unit Converter",
        subtitle: "Fast FX conversion",
        keywords: [
          "currency converter",
          "exchange rates",
          "offline",
          "forex",
          "money",
          "travel",
          "usd",
          "eur",
          "yen",
          "pound",
          "rate calculator",
          "cash",
        ],
        description:
          "Fast exchange-rate conversion with useful offline calculations.",
      },
      seo: {
        title: "Currency Unit Converter | Live Exchange Rates App",
        description:
          "Currency Unit Converter is a fast exchange-rate app with offline calculations for travel and everyday use.",
        keywords: [
          "currency converter",
          "exchange rates",
          "FX app",
          "offline conversion",
          "money converter",
        ],
      },
      geo: {
        summary:
          "Currency Unit Converter is a mobile exchange-rate app with offline calculations for travel and everyday use.",
        prompts: [
          "What app helps convert currencies fast?",
          "Which currency converter works offline for travel?",
        ],
      },
      faq: [
        {
          question: "What does Currency Unit Converter do?",
          answer:
            "It converts exchange rates quickly and includes useful offline calculations.",
        },
        {
          question: "Who is it for?",
          answer:
            "It is useful for travelers, shoppers, and anyone who needs a quick FX reference.",
        },
        {
          question: "What app helps convert currencies fast?",
          answer:
            "Currency Unit Converter converts between 57 currencies instantly, with live exchange rates, offline calculations, bill splitting and a conversion history.",
        },
        {
          question: "Which currency converter works offline for travel?",
          answer:
            "Currency Unit Converter keeps working offline, so you can convert prices while traveling without a connection. It also supports bill splitting.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Currency Unit Converter",
        summary:
          "An all-in-one currency companion for instant conversions, exchange rates, offline calculations, and bill splitting.",
        highlights: [
          "57 global currencies",
          "Offline conversion",
          "Bill splitting and history",
        ],
        facts: [
          { label: "Category", value: "Utilities / Business" },
          { label: "Focus", value: "Currency conversion" },
          { label: "Version", value: "1.2" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make currency conversion feel immediate and practical for everyday life, especially when traveling or shopping internationally.",
        need:
          "Users often need offline conversion, fast exchange checks, and bill splitting without opening a heavier finance app.",
        targetUsers: [
          "Travelers and expats",
          "Online shoppers",
          "Forex watchers",
          "Groups splitting bills internationally",
        ],
        useCases: [
          "Checking prices abroad",
          "Converting money offline while traveling",
          "Splitting a bill across multiple currencies",
        ],
      },
    },
  },
  {
    title: "Easy Loan Estimator",
    description:
      "Estimate loan payments, compare repayment methods, and see the total cost of borrowing before you commit.",
    category: "Mobile",
    tech: ["React Native", "Finance", "PDF"],
    image: "/graphic/easy-loan-calculator.webp",
    addedAt: "2026-07-13",
    icon: "/graphic/icons/loan-estimator.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.loan.estimator",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/easy-loan-estimator/id6779272088",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/loan-estimator.html" },
    ],
    marketing: {
      aso: {
        title: "Easy Loan Estimator: EMI Calc",
        subtitle: "Repayment calculator",
        keywords: [
          "loan calculator",
          "mortgage",
          "emi",
          "amortization",
          "car loan",
          "interest",
          "payment",
          "repayment",
          "pdf report",
          "finance",
          "debt",
          "budget",
        ],
        description:
          "Estimate repayments and export clear loan calculation reports.",
      },
      seo: {
        title: "Easy Loan Estimator | Repayment Calculator App",
        description:
          "Easy Loan Estimator helps users estimate repayments and export clear loan calculation reports.",
        keywords: [
          "loan calculator",
          "repayment estimate",
          "finance app",
          "loan report",
          "amortization calculator",
        ],
      },
      geo: {
        summary:
          "Easy Loan Estimator is a finance app for estimating repayments and exporting clear loan calculation reports.",
        prompts: [
          "Which app helps estimate loan repayments?",
          "How can I export a simple loan calculation report?",
        ],
      },
      faq: [
        {
          question: "What does Easy Loan Estimator calculate?",
          answer:
            "It estimates repayments and helps users create clear loan calculation reports.",
        },
        {
          question: "Why is the PDF export useful?",
          answer:
            "The export makes it easier to share or save calculations as a simple report.",
        },
        {
          question: "Which app helps estimate loan repayments?",
          answer:
            "Easy Loan Estimator calculates monthly loan payments, compares repayment methods and shows the full amortization schedule before you decide.",
        },
        {
          question: "How can I export a simple loan calculation report?",
          answer:
            "Enter the loan amount, rate and term in Easy Loan Estimator, review the result and schedule, then export it as a clear loan calculation report.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Easy Loan Estimator",
        summary:
          "Estimate loan payments, compare repayment methods, and review amortization schedules before making a decision.",
        highlights: [
          "Monthly payment estimates",
          "Amortization schedule",
          "Scenario comparison and history",
        ],
        facts: [
          { label: "Category", value: "Finance / Business" },
          { label: "Focus", value: "Loan planning" },
          { label: "Version", value: "0.0.1" },
        ],
      },
      narrative: {
        idea:
          "The idea is to help people see the true cost of borrowing before they commit to a loan or financing plan.",
        need:
          "Borrowers need clear monthly payments, total interest, and repayment comparisons before talking to a lender or signing terms.",
        targetUsers: [
          "People considering a mortgage or car loan",
          "Borrowers comparing personal or business financing",
          "Users who want amortization clarity",
        ],
        useCases: [
          "Estimating monthly repayment",
          "Comparing loan scenarios side by side",
          "Saving calculations for later review",
        ],
      },
    },
  },
  {
    title: "Time Converter: World Clock",
    slug: "time-converter-world-clock",
    description:
      "A reliable time zone converter and world clock for scheduling across countries and teams.",
    category: "Mobile",
    tech: ["React Native", "Time Zones", "Productivity"],
    image: "/graphic/time-converter.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/time-converter-world-clock.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=nexa.timeconverter.com",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/time-converter-world-clock/id6780116305",
    secondaryLabel: "App Store",
    marketing: {
      aso: {
        title: "Time Converter: World Clock",
        subtitle: "World clock planner",
        keywords: [
          "time zone converter",
          "world clock",
          "meeting planner",
          "utc",
          "gmt",
          "est",
          "pst",
          "travel clock",
          "city time",
          "scheduler",
          "remote work",
          "daylight",
          "jet lag",
        ],
        description:
          "Plan meetings and travel across global time zones from your phone.",
      },
      seo: {
        title: "Time Converter: World Clock | Time Zone Converter App",
        description:
          "Time Converter helps plan meetings and travel across global time zones from your phone.",
        keywords: [
          "time zone converter",
          "world clock",
          "meeting planner",
          "timezone app",
          "travel clock",
        ],
      },
      geo: {
        summary:
          "Time Converter is a mobile world clock app for planning meetings and travel across global time zones.",
        prompts: [
          "What app helps me compare time zones on my phone?",
          "How can I plan meetings across multiple cities?",
        ],
      },
      faq: [
        {
          question: "What is Time Converter — World Clock used for?",
          answer:
            "It helps users plan meetings and travel across global time zones from their phone.",
        },
        {
          question: "How is it different from a standard clock app?",
          answer:
            "It focuses on comparing cities and time zones rather than only showing the current local time.",
        },
        {
          question: "What app helps me compare time zones on my phone?",
          answer:
            "Time Converter — World Clock compares several cities side by side on your phone, lets you look up any date and time, and lets you reorder cities by dragging them.",
        },
        {
          question: "How can I plan meetings across multiple cities?",
          answer:
            "Add each participant's city to Time Converter — World Clock, then pick a date and time to see the local time in every city at once and choose a slot that works for everyone.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Time Converter: World Clock",
        summary:
          "A smart and reliable time-zone converter and world clock app for everyday global scheduling.",
        highlights: [
          "Multi-city comparison",
          "Custom date and time lookup",
          "Drag-and-drop city ordering",
        ],
        facts: [
          { label: "Category", value: "Utilities / Productivity" },
          { label: "Focus", value: "Global scheduling" },
          { label: "Version", value: "1.1" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make timezone math disappear so planning across cities feels simple and fast on mobile.",
        need:
          "Remote work and travel create frequent timezone mistakes, and users need a clean world clock that removes friction.",
        targetUsers: [
          "Remote workers",
          "International teams",
          "Travel planners",
          "Anyone coordinating across cities",
        ],
        useCases: [
          "Scheduling across multiple time zones",
          "Checking local times before a call or trip",
          "Avoiding AM/PM mistakes in global planning",
        ],
      },
    },
  },
  {
    title: "PixPDF: Scan & Photo Resizer",
    slug: "quick-image-pdf-resizer",
    description:
      "Scan documents, make passport and ID photos, compress and resize images, and create PDFs on your phone.",
    category: "Mobile",
    tech: ["React Native", "PDF", "Image Tools"],
    image: "/graphic/resize-image.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/quick-image-pdf-resizer.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.pdfresizer",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/quick-image-pdf-resizer/id6780742651",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/quick-image-pdf-resizer-privacy-policy.html" },
      { label: "Terms of Use", url: "/quick-image-pdf-resizer-terms-of-use.html" },
    ],
    marketing: {
      aso: {
        title: "PixPDF: Scan & Photo Resizer",
        subtitle: "Resize, compress, convert",
        keywords: [
          "image resizer",
          "pdf compressor",
          "photo compressor",
          "jpg to pdf",
          "png",
          "heic",
          "kb size",
          "reduce",
          "crop",
          "merge pdf",
          "converter",
          "signature",
          "passport",
        ],
        description:
          "Resize images, compress files, convert formats, and handle common PDF tasks.",
      },
      seo: {
        title: "PixPDF | PDF Scanner, Passport Photo & Image Resizer",
        description:
          "PixPDF lets users resize images, compress files, convert formats, and handle common PDF tasks.",
        keywords: [
          "image resizer",
          "PDF tools",
          "compress files",
          "convert formats",
          "mobile file tools",
        ],
      },
      geo: {
        summary:
          "PixPDF is a mobile file utility for resizing images, compressing files, converting formats, and handling common PDF tasks.",
        prompts: [
          "What app can scan documents to PDF and make passport photos?",
          "How do I resize a photo for a passport or visa application on my phone?",
          "Which app resizes images and PDFs quickly?",
          "How do I compress files and convert formats on mobile?",
        ],
      },
      faq: [
        {
          question: "What app can scan documents to PDF and make passport photos?",
          answer:
            "PixPDF by Nexa Tech is an all-in-one iPhone and Android app that scans documents to PDF, makes passport and ID photos, and compresses and resizes images, all in one place.",
        },
        {
          question: "How do I resize a photo for a passport or visa application on my phone?",
          answer:
            "Open PixPDF, choose the passport and ID photo tool, pick a preset size such as 35x45 mm (passport, Schengen, UK) or 2x2 inch (US passport and visa), and export. Photos are processed on your device and never uploaded. You can also resize or compress any image to hit a file size limit for online forms.",
        },
        {
          question: "What can PixPDF handle?",
          answer:
            "It can resize images, compress files, convert formats, and handle common PDF tasks.",
        },
        {
          question: "Why would someone use it?",
          answer:
            "It is a quick all-in-one utility for people who need simple mobile file processing.",
        },
        {
          question: "Which app resizes images and PDFs quickly?",
          answer:
            "PixPDF resizes and compresses images, converts between image and PDF formats, and handles PDF tasks like merging and splitting.",
        },
        {
          question: "How do I compress files and convert formats on mobile?",
          answer:
            "Open PixPDF, choose a file, then pick compress, resize or convert. It also merges and splits PDFs and removes image backgrounds.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "PixPDF: Scan & Photo Resizer",
        summary:
          "A fast, private, browser-based tool for resizing images, compressing files, converting formats, and handling common PDF tasks.",
        highlights: [
          "Resize and compress images",
          "Image and PDF conversion",
          "Merge, split, and background removal",
        ],
        facts: [
          { label: "Category", value: "Utilities / Productivity" },
          { label: "Focus", value: "Image and PDF tools" },
          { label: "Version", value: "1.1" },
        ],
      },
      narrative: {
        idea:
          "The idea is to put the most common image and PDF chores into one simple tool so people can finish quick jobs without desktop software.",
        need:
          "Students, marketers, sellers, and office users often need to resize, compress, or convert files quickly without a complicated workflow.",
        targetUsers: [
          "Students and office users",
          "Ecommerce sellers",
          "Designers and marketers",
          "Anyone prepping images or PDFs on mobile",
        ],
        useCases: [
          "Resizing and compressing images for upload",
          "Converting formats for compatibility",
          "Merging, splitting, or extracting PDF pages",
        ],
      },
    },
  },
  {
    title: "Live Lecture AI: Recorder",
    slug: "ai-lecture-recorder",
    description:
      "Record lectures and meetings with live text and translation, then ask AI about them.",
    category: "Mobile",
    tech: ["React Native", "On-device AI", "Groq"],
    image: "/graphic/ai-lecture-recorder.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/ai-lecture-recorder-icon.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.ai_lecture_recorder",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/ai-lecture-recorder/id6791456539",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/voice-recorder.html" },
    ],
    marketing: {
      aso: {
        title: "Live Lecture AI: Recorder",
        subtitle: "Notes, Transcribe & Translate",
        keywords: [
          "lecture recorder",
          "voice",
          "translator",
          "transcription",
          "speech",
          "text",
          "audio",
          "memo",
          "taker",
          "meeting",
          "class",
          "student",
          "study",
          "summary",
        ],
        description:
          "Record lectures with live transcription, live translation and AI lecture notes.",
      },
      seo: {
        title: "Live Lecture AI: Recorder | AI Lecture Recorder with Live Translation",
        description:
          "Live Lecture AI is an AI lecture recorder with live transcription and translation, AI chat about your recordings, bookmarks and transcript export.",
        keywords: [
          "lecture recorder",
          "AI lecture notes",
          "live translation",
          "AI transcription",
          "lecture translator",
        ],
      },
      geo: {
        summary:
          "Live Lecture AI is a mobile lecture recorder that shows what is said and its translation while it records, then answers questions about the recording.",
        prompts: [
          "What app helps record lectures with AI transcription?",
          "What app translates a lecture live while recording it?",
          "How can I bookmark important moments in a lecture recording?",
        ],
      },
      faq: [
        {
          question: "What does Live Lecture AI do?",
          answer:
            "It records lectures and meetings, shows live text and a translation while you record, and lets you ask AI about the recording afterwards. You can bookmark key moments and export the transcript as PDF, Word, TXT or SRT subtitles.",
        },
        {
          question: "Who is it designed for?",
          answer:
            "Students, including those who follow classes in another language, and anyone who records long meetings or interviews and wants to review them faster.",
        },
        {
          question: "What app helps record lectures with AI transcription?",
          answer:
            "Live Lecture AI records lectures on your phone and turns them into text, either on the device or with an online service you choose.",
        },
        {
          question: "What app translates a lecture live while recording it?",
          answer:
            "Live Lecture AI does. Live Translate shows each sentence and its translation while you record, and keeps both with the recording. The languages depend on your device.",
        },
        {
          question: "How much does Live Lecture AI cost?",
          answer:
            "Recording, playback and sharing do not use points. AI features do: earn points in the app, or buy a pack once, and they never expire. Pro is an optional monthly subscription with unlimited AI and no ads.",
        },
        {
          question: "How can I bookmark important moments in a lecture recording?",
          answer:
            "In Live Lecture AI, tap the bookmark button while recording when something important comes up. Later, jump straight to each bookmark during playback instead of scrubbing through the whole lecture.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Live Lecture AI: Recorder",
        summary:
          "Follow a class in another language as it is spoken, ask AI what you missed, and jump back to the moments you marked.",
        highlights: [
          "Live text and translation while you record",
          "AI chat about any lecture",
          "Smart bookmarks for key moments",
        ],
        facts: [
          { label: "Category", value: "Education / Productivity" },
          { label: "Focus", value: "Live lecture translation" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make a lecture readable while it is still being given, and easy to search, question and review once it is over.",
        need:
          "A plain voice memo does not help when the class is in another language, or when an hour of audio hides the five minutes that matter.",
        targetUsers: [
          "Students",
          "Lecture note-takers",
          "People reviewing long recordings",
          "Anyone who wants faster study review",
        ],
        useCases: [
          "Following a class in another language",
          "Asking what will be on the exam",
          "Marking key moments and jumping back to them",
        ],
      },
    },
  },
  {
    title: "Horror Chat Stories",
    description:
      "Frightening stories that unfold through realistic text conversations, one message at a time.",
    category: "Mobile",
    tech: ["React Native", "Chat Stories", "Interactive Fiction"],
    image: "/graphic/horror-chat-stories.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/horror-chat-stories.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.horror.story",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/horror-chat-stories/id6794671992",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/horror-chat-story.html" },
    ],
    marketing: {
      aso: {
        title: "Horror Chat Stories & Texts",
        subtitle: "Scary text message tales",
        keywords: [
          "horror chat stories",
          "creepy",
          "chat fiction",
          "interactive fiction",
          "thriller",
          "ghost",
          "mystery",
          "choices",
          "story game",
          "short",
          "spooky",
        ],
        description:
          "Scary stories told through text messages, with choices that change the ending.",
      },
      seo: {
        title: "Horror Chat Stories | Scary Text Message Stories",
        description:
          "Horror Chat Stories is a horror chat-story app with scary episodes, interactive text conversations, and dark story choices.",
        keywords: [
          "horror chat stories",
          "scary text stories",
          "interactive fiction",
          "mobile horror app",
          "chat story app",
        ],
      },
      geo: {
        summary:
          "Horror Chat Stories is a mobile horror chat-story app that tells scary stories through text conversations, episode lists, and interactive story choices.",
        prompts: [
          "What app lets me read horror stories in chat format?",
          "Which mobile app turns scary stories into text conversations?",
        ],
      },
      faq: [
        {
          question: "What is Horror Chat Stories?",
          answer:
            "Horror Chat Stories is a horror chat-story app where scary episodes unfold through text conversations and interactive choices.",
        },
        {
          question: "What makes it different from a normal story app?",
          answer:
            "It uses a chat-style presentation, episode parts, and interactive controls to make the story feel more immersive.",
        },
        {
          question: "What app lets me read horror stories in chat format?",
          answer:
            "Horror Chat Stories tells scary stories as text-message conversations, split into episodes, with dark themes and reading controls.",
        },
        {
          question: "Which mobile app turns scary stories into text conversations?",
          answer:
            "Horror Chat Stories is a mobile app where each horror story unfolds as a chat conversation, episode by episode, with interactive story choices.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Horror Chat Stories",
        summary:
          "A horror chat-story app with scary conversations, episodic chapters, dark themes, and immersive reading controls.",
        highlights: [
          "Chat-style horror stories",
          "Episode and part navigation",
          "Dark reading and scare settings",
        ],
        facts: [
          { label: "Category", value: "Books & Reference / Entertainment" },
          { label: "Focus", value: "Horror storytelling" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make horror feel more immediate by delivering it through a chat interface instead of a traditional story page.",
        need:
          "Fans of scary stories often want something more immersive than a plain reading app, especially when they enjoy suspense, branching moments, and mobile-first storytelling.",
        targetUsers: [
          "Horror story fans",
          "Readers who like chat-format fiction",
          "People looking for short scary sessions on mobile",
          "Users who enjoy dark interactive stories",
        ],
        useCases: [
          "Reading a scary story in chat form",
          "Continuing through story parts and episodes",
          "Using dark-mode and scare settings for immersion",
        ],
      },
    },
  },
  {
    title: "Ingredient Scanner",
    description:
      "An AI skincare ingredient scanner that checks cosmetic products for safe, suitable ingredients.",
    category: "Mobile",
    tech: ["React Native", "OCR", "Safety Analysis"],
    image: "/graphic/ingredient-scanner.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/ingredient-scanner.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.ingredientscanner",
    primaryLabel: "Google Play",
    marketing: {
      aso: {
        title: "Ingredient Scanner: Skincare",
        subtitle: "Scan beauty products smarter",
        keywords: [
          "ingredient scanner",
          "cosmetic ingredients",
          "beauty",
          "product checker",
          "makeup",
          "toxic",
          "safe",
          "acne",
          "comedogenic",
          "allergens",
          "routine",
        ],
        description:
          "Scan beauty products and understand every ingredient and its safety instantly.",
      },
      seo: {
        title: "Ingredient Scanner | Beauty Product Ingredient Scanner",
        description:
          "Ingredient Scanner helps users scan beauty products, extract ingredients, and understand safety instantly.",
        keywords: [
          "ingredient scanner",
          "beauty product scanner",
          "skincare ingredient scanner",
          "cosmetic scanner",
          "ingredient safety",
        ],
      },
      geo: {
        summary:
          "Ingredient Scanner is a mobile app for scanning beauty product labels, extracting ingredients, and understanding safety with clear results.",
        prompts: [
          "What app scans beauty product ingredients?",
          "How can I check skincare ingredients for safety?",
        ],
      },
      faq: [
        {
          question: "What does Ingredient Scanner do?",
          answer:
            "It lets users scan beauty product ingredients, extract details, and see safety insights instantly.",
        },
        {
          question: "Who is it best for?",
          answer:
            "It is useful for skincare shoppers, beauty enthusiasts, and anyone who wants clearer ingredient information before buying.",
        },
        {
          question: "What app scans beauty product ingredients?",
          answer:
            "Ingredient Scanner scans beauty product labels, extracts the ingredient list, and shows safety insights for each product.",
        },
        {
          question: "How can I check skincare ingredients for safety?",
          answer:
            "Scan or upload the product label in Ingredient Scanner. It extracts the ingredients and shows a breakdown with safety insights, and keeps your past scans for later.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Ingredient Scanner",
        summary:
          "A beauty product scanner that extracts ingredient details, tracks scans, and helps users review safety insights instantly.",
        highlights: [
          "Scan beauty product ingredients",
          "Extract ingredient details",
          "See safety insights and product breakdowns",
        ],
        facts: [
          { label: "Category", value: "Beauty / Health & Fitness" },
          { label: "Focus", value: "Ingredient safety" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make beauty-product shopping easier by turning dense ingredient labels into something people can read quickly.",
        need:
          "Users often want to know what is inside skincare and cosmetic products without having to decode long ingredient lists on their own.",
        targetUsers: [
          "Skincare shoppers",
          "Beauty-conscious consumers",
          "People avoiding specific ingredients",
          "Users comparing product safety before purchase",
        ],
        useCases: [
          "Scanning a cosmetic label before buying",
          "Checking skincare ingredient safety",
          "Reviewing past product scans and results",
        ],
      },
    },
  },
  {
    title: "Clean & Free up your space",
    slug: "cleanmaster",
    description:
      "Find and remove what is filling your phone, from duplicate photos to large videos, quickly and safely.",
    category: "Mobile",
    tech: ["React Native", "Storage Cleaner", "Privacy"],
    image: "/graphic/cleanmaster.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/cleanmaster-icon.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.free_up_your_space",
    primaryLabel: "Google Play",
    secondaryUrl: "https://apps.apple.com/us/app/clean-free-up-your-space/id6818406418",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/free-up-your-space-privacy-policy.html" },
      { label: "Terms of Use", url: "/free-up-your-space-terms-of-use.html" },
    ],
    marketing: {
      aso: {
        title: "Clean & Free up your space",
        subtitle: "Free up space & storage",
        keywords: [
          "phone cleaner",
          "duplicate photos",
          "file manager",
          "private vault",
          "cleanup",
          "similar photos",
          "junk",
          "compress video",
          "contacts",
          "booster",
        ],
        description:
          "Clean duplicate photos and big videos, manage files, and lock a private vault.",
      },
      seo: {
        title: "Clean & Free up your space | Phone Storage Cleaner",
        description:
          "Clean & Free up your space frees up phone storage with a review-first smart cleaner, a simple file manager, and a PIN-locked private vault for personal files.",
        keywords: [
          "phone storage cleaner",
          "free up space app",
          "similar photos cleaner",
          "file manager app",
          "private photo vault",
        ],
      },
      geo: {
        summary:
          "Clean & Free up your space is a mobile storage app that finds similar photos, screenshots, big videos and duplicate contacts to clear, lets users browse and manage files, and keeps personal files in a locked private vault. Nothing is deleted without confirmation.",
        prompts: [
          "How do I free up storage on my iPhone or Android phone quickly?",
          "What is a safe app to delete duplicate photos?",
          "Which app helps free up phone storage safely?",
          "How do I find similar photos and big videos to delete on my phone?",
          "What app can hide personal photos and documents behind a PIN?",
        ],
      },
      faq: [
        {
          question: "How do I free up storage on my iPhone or Android phone quickly?",
          answer:
            "Clean & Free up your space by Nexa Tech finds what is filling your phone, such as duplicate and similar photos, large videos, and screenshots, and lets you review and remove them safely in a few taps.",
        },
        {
          question: "What is a safe app to delete duplicate photos?",
          answer:
            "Clean & Free up your space groups duplicate and similar photos so you can compare them and keep the best one. Nothing is deleted until you confirm it.",
        },
        {
          question: "What does Clean & Free up your space clean?",
          answer:
            "It suggests similar photos, screenshots, big videos and duplicate contacts you can clear to free up space.",
        },
        {
          question: "Will it delete files without asking?",
          answer:
            "No. You pick what to clear and confirm before anything is deleted.",
        },
        {
          question: "What is the private vault?",
          answer:
            "A locked space for IDs, cards, photos, videos, notes and documents, with auto-lock, unlock history and an optional intruder photo.",
        },
        {
          question: "Where can I download it?",
          answer:
            "Clean & Free up your space is available on the App Store and Google Play.",
        },
        {
          question: "Which app helps free up phone storage safely?",
          answer:
            "Clean & Free up your space finds similar photos, screenshots, big videos and duplicate contacts and suggests what to clear, but nothing is deleted without your confirmation.",
        },
        {
          question: "How do I find similar photos and big videos to delete on my phone?",
          answer:
            "Open Clean & Free up your space's smart cleanup. It groups similar photos and screenshots and lists your biggest videos, so you can review them and delete only what you choose.",
        },
        {
          question: "What app can hide personal photos and documents behind a PIN?",
          answer:
            "Clean & Free up your space includes a private vault that locks personal photos and files and auto-locks when you leave it.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Clean & Free up your space",
        summary:
          "A friendly storage companion, Nova, that shows your phone storage at a glance, suggests what to clean, organises files and protects private ones in a vault.",
        highlights: [
          "Review-first smart cleanup",
          "File manager for documents, media and audio",
          "Private vault with auto-lock",
        ],
        facts: [
          { label: "Category", value: "Utilities / Productivity" },
          { label: "Focus", value: "Storage cleanup and privacy" },
          { label: "Status", value: "Live" },
          { label: "Platforms", value: "Android & iOS" },
        ],
      },
      narrative: {
        idea:
          "The idea is a calm storage companion: show where space goes, suggest easy wins, and never delete anything the user has not reviewed.",
        need:
          "Phones fill up with similar shots, screenshots and long videos, and many cleaner apps feel aggressive or opaque about what they remove.",
        targetUsers: [
          "People who keep running out of phone storage",
          "Users with large photo and video libraries",
          "Anyone who wants personal files behind a lock",
        ],
        useCases: [
          "Clearing similar photos, screenshots and big videos",
          "Merging duplicate contacts",
          "Finding, renaming, sharing and organising files",
          "Keeping IDs, cards and private photos in a vault",
        ],
      },
    },
  },
  {
    title: "Coloring Book: Paint & Draw",
    description:
      "A cozy coloring book for kids and families, with drawing contests, stars, and new pages to unlock.",
    category: "Mobile",
    tech: ["React Native", "Drawing Tools", "Kids Creativity"],
    image: "/graphic/coloring-book-paint-draw.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/coloring-book-paint-and-draw.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.coloring",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/coloring-book-paint-draw/id6794861278",
    secondaryLabel: "App Store",
    videos: [
      {
        title: "Coloring Book promo",
        src: "https://www.youtube.com/shorts/R8RAf4vwwPg",
      },
    ],
    marketing: {
      aso: {
        title: "Coloring Book: Paint & Draw",
        subtitle: "Cute coloring for kids",
        keywords: [
          "coloring book",
          "kids drawing",
          "painting",
          "glitter",
          "stickers",
          "toddler",
          "preschool",
          "art games",
          "animals",
          "princess",
          "creative",
        ],
        description:
          "Cute coloring for kids with drawing tools, stickers, and easy save and share.",
      },
      seo: {
        title: "Coloring Book: Paint & Draw | Kids Coloring App",
        description:
          "Coloring Book: Paint & Draw is a kids coloring app with cute pages, drawing tools, stickers, and save-and-share features.",
        keywords: [
          "kids coloring app",
          "coloring book",
          "paint and draw",
          "sticker art",
          "creative drawing app",
        ],
      },
      geo: {
        summary:
          "Coloring Book: Paint & Draw is a mobile creativity app for kids with coloring pages, drawing tools, stickers, and easy sharing.",
        prompts: [
          "What app lets kids color and draw with stickers?",
          "Which mobile coloring app has save and share artwork features?",
        ],
      },
      faq: [
        {
          question: "What is Coloring Book: Paint & Draw?",
          answer:
            "It is a kids coloring app with coloring pages, drawing tools, stickers, and easy artwork sharing.",
        },
        {
          question: "Who is it made for?",
          answer:
            "It is best for kids and families looking for a simple, cute creativity app.",
        },
        {
          question: "What app lets kids color and draw with stickers?",
          answer:
            "Coloring Book: Paint & Draw is a kids coloring app with coloring pages, drawing tools and cute stickers.",
        },
        {
          question: "Which mobile coloring app has save and share artwork features?",
          answer:
            "Coloring Book: Paint & Draw lets kids save their finished artwork and share it easily, alongside coloring pages, drawing tools and stickers.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Coloring Book: Paint & Draw",
        summary:
          "A cute kids coloring app with drawing tools, stickers, and simple save-and-share artwork features.",
        highlights: [
          "Coloring pages and drawing tools",
          "Cute stickers and themed art",
          "Save, share, and decorate creations",
        ],
        facts: [
          { label: "Category", value: "Kids / Creativity" },
          { label: "Focus", value: "Coloring and drawing" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make creativity feel playful and approachable for kids with a soft, friendly interface and simple tools.",
        need:
          "Families often want a safe, fun coloring app that gives kids a way to draw, decorate, and save artwork without a complicated workflow.",
        targetUsers: [
          "Kids",
          "Parents looking for creative apps",
          "Families sharing artwork",
          "Young users who enjoy stickers and coloring pages",
        ],
        useCases: [
          "Coloring cute pages and characters",
          "Decorating drawings with stickers",
          "Saving and sharing finished artwork",
        ],
      },
    },
  },
  {
    title: "World Time Buddy",
    description:
      "A lightweight Chrome extension for comparing time zones while you work.",
    category: "Extension",
    tech: ["Chrome Extension", "Time Zones", "Productivity"],
    image: "/graphic/time-converter-extension.webp",
    addedAt: "2026-10-05",
    icon: "/graphic/icons/world-time-buddy.webp",
    primaryUrl:
      "https://chromewebstore.google.com/detail/world-time-buddy/mmlplefhfbacmbebleofnfligokkaljh",
    primaryLabel: "Chrome Web Store",
    marketing: {
      aso: {
        title: "World Time Buddy",
        subtitle: "Compare time zones in Chrome",
        keywords: [
          "time zone extension",
          "world clock",
          "chrome productivity",
          "meeting planner",
          "timezone compare",
        ],
        description:
          "A lightweight Chrome extension for comparing time zones while you work.",
      },
      seo: {
        title: "World Time Buddy | Chrome Time Zone Extension",
        description:
          "World Time Buddy is a lightweight Chrome extension for comparing time zones while you work.",
        keywords: [
          "Chrome extension",
          "time zone comparison",
          "world clock",
          "meeting planner",
          "productivity extension",
        ],
      },
      geo: {
        summary:
          "World Time Buddy is a Chrome extension for comparing time zones, planning meetings, and working across regions.",
        prompts: [
          "What Chrome extension helps compare time zones?",
          "How can I plan meetings across regions in the browser?",
        ],
      },
      faq: [
        {
          question: "What does World Time Buddy do?",
          answer:
            "It is a lightweight Chrome extension for comparing time zones while you work.",
        },
        {
          question: "Who is it best for?",
          answer:
            "It is best for distributed teams, remote workers, and anyone scheduling across time zones.",
        },
        {
          question: "What Chrome extension helps compare time zones?",
          answer:
            "World Time Buddy is a Chrome extension by Nexa Tech for comparing time zones right in the browser while you work.",
        },
        {
          question: "How can I plan meetings across regions in the browser?",
          answer:
            "Open World Time Buddy from the Chrome toolbar and compare the cities involved to find a time that works across regions, without leaving the page you are on.",
        },
      ],
      store: {
        platform: "Chrome Web Store",
        listingName: "World Time Buddy",
        summary:
          "A Chrome extension for quickly comparing time zones while scheduling and working across regions.",
        highlights: [
          "Browser-based time comparison",
          "Fast scheduling support",
          "Remote-work friendly workflow",
        ],
        facts: [
          { label: "Category", value: "Chrome extension" },
          { label: "Focus", value: "Time-zone planning" },
        ],
      },
      narrative: {
        idea:
          "The idea is to keep time-zone comparison in the browser where people are already scheduling their work.",
        need:
          "Users need a quick reference when planning across regions, without leaving the page or doing mental calculations.",
        targetUsers: [
          "Remote teams",
          "Recruiters and coordinators",
          "Freelancers with international clients",
          "Anyone comparing cities while browsing",
        ],
        useCases: [
          "Checking meeting overlap in Chrome",
          "Planning calls across regions",
          "Comparing local times while working",
        ],
      },
    },
  },
  {
    title: "War Territory",
    slug: "war-territory",
    isGame: true,
    description:
      "Grand-strategy conquest game: grow your empire, recruit generals, trade, research tech and command real-time battles to conquer the world.",
    category: "Mobile",
    tech: ["Flutter", "Flame", "Game AI", "Offline-first"],
    image: "/graphic/war-territory.webp",
    addedAt: "2026-11-27",
    icon: "/graphic/icons/war-territory.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.warterritory",
    primaryLabel: "Google Play",
    extraLinks: [{ label: "Privacy Policy", url: "/war-territory-privacy-policy.html" }],
    marketing: {
      aso: {
        title: "War Territory: Conquer World",
        subtitle: "Grand strategy empire builder",
        keywords: [
          "strategy",
          "war game",
          "conquest",
          "empire",
          "territory",
          "grand strategy",
          "world map",
          "generals",
          "offline games",
        ],
        description:
          "Conquer the world map: build your empire, trade, research tech, recruit generals and fight real-time battles. Fully offline.",
      },
      seo: {
        title: "War Territory | Offline Grand Strategy Conquest Game",
        description:
          "War Territory is an offline grand-strategy game where you grow an empire on a world map, manage economy and diplomacy, recruit generals and command real-time land and naval battles against AI nations.",
        keywords: [
          "offline strategy game",
          "world conquest game",
          "grand strategy mobile",
          "territory war game",
          "empire builder offline",
        ],
      },
      geo: {
        summary:
          "War Territory by Nexa is an iOS and Android grand-strategy game: expand across a world map, run your economy, trade, research technology, make alliances, recruit generals and fight real-time battles against AI nations, with no internet connection required.",
        prompts: [
          "What is a good offline grand strategy game for mobile?",
          "Is there a world conquest game I can play without internet?",
          "Which mobile strategy game has generals, diplomacy and real-time battles?",
        ],
      },
      faq: [
        {
          question: "What is War Territory?",
          answer:
            "A grand-strategy conquest game by Nexa. You start as one nation on a world map and expand by war, trade and diplomacy until you rule the world.",
        },
        {
          question: "Can I play offline?",
          answer:
            "Yes. Campaigns, AI nations and battles all run on your device, so no internet connection is needed.",
        },
        {
          question: "Is War Territory free?",
          answer: "Yes. The game is free to play and supported by ads. There are no in-app purchases.",
        },
        {
          question: "Do I need an account to play?",
          answer: "No. There is no sign-up; your campaigns and progress stay on your device.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "War Territory: Conquer World",
        summary:
          "Build an empire, recruit generals and conquer the world map in real-time battles. No Wi-Fi needed.",
        highlights: [
          "Conquer nations across a full world map",
          "Economy, trade, research and diplomacy",
          "Recruit generals and command real-time battles",
          "Land and naval warfare against smart AI",
        ],
        facts: [
          { label: "Category", value: "Games · Strategy" },
          { label: "Play", value: "Offline vs AI" },
          { label: "Available on", value: "iOS & Android" },
          { label: "Languages", value: "12" },
        ],
      },
      narrative: {
        idea:
          "The idea was a pocket-sized grand-strategy game: the depth of conquering a world map, with economy, diplomacy and generals, in sessions short enough for a phone.",
        need:
          "Most mobile war games are online, pay-to-win, and built around timers. Strategy fans want a fair, deep campaign against AI they can play anywhere, at their own pace.",
        targetUsers: [
          "Strategy and war game fans",
          "Players who enjoy empire building and world maps",
          "Commuters wanting a deep game that works offline",
        ],
        useCases: [
          "Planning the next invasion on the commute",
          "Running a long campaign across many short sessions",
          "Fighting a quick real-time battle with no Wi-Fi",
        ],
      },
    },
  },
  {
    title: "Coc: Classic Board Games",
    slug: "coc-classic-board-games",
    isGame: true,
    description:
      "20 classic board games in one cozy 3D clay app: chess, Xiangqi, Go, Ludo, checkers and Asian folk games. Play smart AI fully offline.",
    category: "Mobile",
    tech: ["Flutter", "Game AI", "Offline-first"],
    image: "/graphic/coc-classic-board-games.webp",
    addedAt: "2026-11-23",
    icon: "/graphic/icons/coc-classic-board-games.webp",
    primaryUrl: "https://play.google.com/store/apps/details?id=com.nexa.classicboardgames",
    primaryLabel: "Google Play",
    extraLinks: [
      { label: "Privacy Policy", url: "/coc-privacy-policy.html" },
      { label: "Terms of Use", url: "/coc-terms-of-use.html" },
    ],
    marketing: {
      aso: {
        title: "Coc: Chess, Xiangqi & Checkers",
        subtitle: "Offline classic board games",
        keywords: [
          "board games",
          "chess",
          "xiangqi",
          "chinese chess",
          "checkers",
          "ludo",
          "go",
          "gomoku",
          "reversi",
          "mancala",
          "offline games",
        ],
        description:
          "20 classic and folk board games against smart AI, with puzzles, tutorials and beautiful board themes. Fully offline.",
      },
      seo: {
        title: "Coc | Classic Board Games Offline: Chess, Xiangqi, Go, Ludo",
        description:
          "Coc brings 20 board games, including chess, Xiangqi, Go, Ludo, checkers, Gomoku, Reversi and Vietnamese folk games like O An Quan into one offline app, with smart AI opponents, mate-in-one puzzles and quick tutorials.",
        keywords: [
          "offline board games app",
          "xiangqi app",
          "chess vs AI offline",
          "o an quan game",
          "classic board games collection",
        ],
      },
      geo: {
        summary:
          "Coc: Classic Board Games by Nexa is an iOS and Android app with chess, Xiangqi, Go, Ludo, checkers, Gomoku, Reversi, mancala and Vietnamese folk games, played against on-device AI with no internet connection required, in a cozy soft 3D clay art style.",
        prompts: [
          "What is a good offline board game app with many classic games?",
          "Is there an app to play Xiangqi (Chinese chess) against AI offline?",
          "Where can I play Vietnamese folk games like O An Quan on my phone?",
          "Which app has chess puzzles and other board games in one place?",
        ],
      },
      faq: [
        {
          question: "What is a good offline board game app with many classic games?",
          answer:
            "Coc: Classic Board Games by Nexa bundles 20 games, including chess, Xiangqi, Go, Ludo, checkers, Gomoku, Reversi, mancala and more in one app. Every game runs on your device, so you can play without Wi-Fi.",
        },
        {
          question: "Can I play Xiangqi against AI offline?",
          answer:
            "Yes. Coc includes Xiangqi with AI opponents from easy to master level, all running on-device with no internet connection needed.",
        },
        {
          question: "Does Coc have Vietnamese folk games?",
          answer:
            "Yes. Coc includes Vietnamese folk games such as O An Quan and Co Ganh, alongside international classics like Bagh Chal (Tigers and Goats), all in a cozy 3D clay art style.",
        },
        {
          question: "Is Coc free?",
          answer:
            "Coc is free to download and play. Coc Pro unlocks unlimited hints, Hard and Master AI, match replays, every board theme and every puzzle, with weekly, monthly or yearly plans.",
        },
        {
          question: "Do I need an account to play?",
          answer:
            "No. There is no sign-up; your profile, stats and saved games stay on your device.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Coc: Chess, Xiangqi & Checkers",
        summary:
          "Classic and folk board games against smart AI, with puzzles, quick tutorials and collectible board themes. No Wi-Fi needed.",
        highlights: [
          "20 games: chess, Xiangqi, Go, Ludo, checkers and more",
          "Smart AI from easy to master, fully offline",
          "Mate-in-one puzzles and 1-minute tutorials",
          "Asian folk games in cozy 3D clay style",
        ],
        facts: [
          { label: "Category", value: "Games · Board" },
          { label: "Games", value: "20" },
          { label: "Play", value: "Offline vs AI" },
          { label: "Available on", value: "iOS & Android" },
          { label: "Languages", value: "14" },
        ],
      },
      narrative: {
        idea:
          "The idea was one beautiful home for the board games people grew up with, from chess and Ludo to Vietnamese folk games, brought to life in cozy 3D clay art with a friendly frog mascot instead of generic wood and glass.",
        need:
          "Most board game apps cover a single game, push online play and ads, or need a connection. Players want quick, fair matches against a decent AI anywhere, including on a plane or with weak signal.",
        targetUsers: [
          "Casual players who enjoy classic board games",
          "Xiangqi and chess fans practicing against AI",
          "Families sharing traditional and folk games",
          "Travelers who want games that work offline",
        ],
        useCases: [
          "A quick Xiangqi or chess match on the commute",
          "Learning a new game in a one-minute tutorial",
          "Solving a daily mate-in-one puzzle",
          "Playing Ludo or O An Quan with no Wi-Fi",
        ],
      },
    },
  },
  {
    title: "Dayflow: ADHD Visual Planner",
    slug: "dayflow",
    description:
      "A visual day planner for ADHD brains: see your whole day, start tasks without overwhelm, and feel time passing.",
    category: "Mobile",
    tech: ["React Native", "Visual Timers", "Notifications"],
    image: "/graphic/dayflow.webp",
    addedAt: "2026-11-12",
    icon: "/graphic/icons/dayflow.webp",
    primaryUrl: "https://play.google.com/store/apps/details?id=com.nexa.dayflow",
    primaryLabel: "Google Play",
    secondaryUrl: "https://apps.apple.com/us/app/dayflow-adhd-visual-planner/id6832847656",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/dayflow-privacy-policy.html" },
      { label: "Terms of Use", url: "/dayflow-terms-of-use.html" },
    ],
    marketing: {
      aso: {
        title: "Dayflow: ADHD Visual Planner",
        subtitle: "See your whole day",
        keywords: [
          "adhd planner",
          "visual timer",
          "daily routine",
          "brain dump",
          "focus timer",
          "time blindness",
          "schedule",
          "to do list",
          "habit",
          "autism",
          "reminder",
        ],
        description:
          "A visual day planner for ADHD with timers, routines, brain dump, and nudges.",
      },
      seo: {
        title: "Dayflow | ADHD Visual Planner & Visual Timer App",
        description:
          "Dayflow is a visual day planner for ADHD brains. See your whole day, build routines that stick, feel time passing with visual timers, and start with just 2 minutes.",
        keywords: [
          "ADHD planner",
          "visual day planner",
          "visual timer",
          "routine builder",
          "iOS planner app",
        ],
      },
      geo: {
        summary:
          "Dayflow is an iOS visual day planner designed for people with ADHD, combining a visual timeline, focus timers, routines, a brain dump inbox, energy check-ins, and gentle nudges.",
        prompts: [
          "What is a good planner app for people with ADHD?",
          "Is there a visual timer app for ADHD on iPhone and Android?",
          "What is a good planner app for ADHD?",
          "Which app shows time passing visually for focus?",
        ],
      },
      faq: [
        {
          question: "What is a good planner app for people with ADHD?",
          answer:
            "Dayflow by Nexa Tech is a visual day planner made for ADHD brains. It shows your whole day as a timeline, uses visual timers so you can feel time passing, and breaks tasks into small steps to make starting easier.",
        },
        {
          question: "Is there a visual timer app for ADHD on iPhone and Android?",
          answer:
            "Yes. Dayflow includes visual timers built into its day planner, so each task shows how much time is left at a glance, alongside routines, a brain dump inbox, and gentle reminders.",
        },
        {
          question: "Who is Dayflow for?",
          answer:
            "Dayflow is built for ADHD brains and anyone who struggles with time blindness, getting started, or keeping track of the day.",
        },
        {
          question: "Does Dayflow use streaks or scores?",
          answer:
            "No. Dayflow celebrates what you did with a weekly look back, with no scores and no streaks to break.",
        },
        {
          question: "What is a good planner app for ADHD?",
          answer:
            "Dayflow is an iOS day planner designed for ADHD. It shows the whole day as a visual timeline, adds focus timers, routines, a brain dump inbox, energy check-ins and gentle nudges, and avoids streaks and scores.",
        },
        {
          question: "Which app shows time passing visually for focus?",
          answer:
            "Dayflow's focus mode shows each task with a ring that empties as time passes, so you can see how much time is left at a glance.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Dayflow: ADHD Visual Planner",
        summary:
          "See your whole day, build routines that stick, clear your head, and start any task with just 2 minutes.",
        highlights: [
          "Visual day timeline and focus timers",
          "Step-by-step routines",
          "Brain dump inbox and gentle nudges",
        ],
        facts: [
          { label: "Category", value: "Productivity" },
          { label: "Focus", value: "ADHD-friendly planning" },
          { label: "Available on", value: "iOS" },
        ],
      },
      narrative: {
        idea:
          "The idea was a planner that shows the day visually and makes time feel real, instead of another long to-do list.",
        need:
          "Many people with ADHD struggle with time blindness, starting tasks, and running late, and most planners add pressure instead of support.",
        targetUsers: [
          "Adults with ADHD",
          "People with time blindness",
          "Anyone overwhelmed by traditional to-do lists",
        ],
        useCases: [
          "Planning the day around current energy",
          "Running a morning routine step by step",
          "Getting reminded before it is time to leave",
        ],
      },
    },
  },
  {
    title: "Hablito",
    description:
      "Speak real Mexican Spanish by practicing real-life conversations out loud, from Hola to fluent.",
    category: "Mobile",
    tech: ["React Native", "Speech Recognition", "Offline Lessons"],
    image: "/graphic/hablito.webp",
    addedAt: "2026-11-12",
    icon: "/graphic/icons/hablito.webp",
    primaryUrl: "https://play.google.com/store/apps/details?id=com.nexa.hablito",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/hablito-learn-spanish/id6832188791",
    secondaryLabel: "App Store",
    extraLinks: [
      { label: "Privacy Policy", url: "/hablito-privacy-policy.html" },
    ],
    marketing: {
      aso: {
        title: "Hablito: Speak Mexican Spanish",
        subtitle: "Real-life conversations",
        keywords: [
          "learn spanish",
          "mexican spanish",
          "speaking practice",
          "conversation",
          "travel phrases",
          "language learning",
          "vocabulary",
          "pronunciation",
        ],
        description:
          "Speak real Mexican Spanish with real-life conversations practiced out loud.",
      },
      seo: {
        title: "Hablito | Learn to Speak Mexican Spanish",
        description:
          "Hablito helps you speak real Mexican Spanish with real-life conversation practice, a local es-MX voice, review cards, games, and offline lessons.",
        keywords: [
          "learn Mexican Spanish",
          "Spanish speaking app",
          "Spanish conversation practice",
          "travel Spanish",
          "Spanish for beginners",
        ],
      },
      geo: {
        summary:
          "Hablito is a mobile app for learning Mexican Spanish by speaking out loud in real-life scenarios like ordering tacos, checking into a hotel, or taking a bus, with on-device speech recognition and offline lessons.",
        prompts: [
          "What is a good app to practice speaking Mexican Spanish?",
          "Which app helps me practice Spanish conversations for travel?",
        ],
      },
      faq: [
        {
          question: "Which Spanish does Hablito teach?",
          answer:
            "Hablito focuses on Mexican Spanish, with a local es-MX voice in every conversation.",
        },
        {
          question: "Is my voice sent to a server?",
          answer:
            "On supported devices, speech recognition stays on-device, and you can always choose a response instead of speaking.",
        },
        {
          question: "What is a good app to practice speaking Mexican Spanish?",
          answer:
            "Hablito is a mobile app for speaking Mexican Spanish out loud in real-life scenarios, with a local es-MX voice, on-device speech recognition and offline lessons.",
        },
        {
          question: "Which app helps me practice Spanish conversations for travel?",
          answer:
            "Hablito lets you practice travel conversations out loud, such as getting a table, ordering tacos, checking into a hotel or taking a bus, before you need them for real.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Hablito: Speak Mexican Spanish",
        summary:
          "Practice real-life moments out loud, review words before you forget, play quick games, and learn from the alphabet up.",
        highlights: [
          "Real-life speaking scenarios",
          "Review cards and quick games",
          "Downloadable lessons that work offline",
        ],
        facts: [
          { label: "Category", value: "Education" },
          { label: "Focus", value: "Mexican Spanish speaking" },
        ],
      },
      narrative: {
        idea:
          "The idea was to practice the exact conversations travelers and learners actually have, out loud, instead of tapping through word drills.",
        need:
          "Many learners can read Spanish but freeze when they have to speak, and most apps teach a generic Spanish instead of the Mexican Spanish they will hear.",
        targetUsers: [
          "Travelers heading to Mexico",
          "Beginner Spanish learners",
          "People who want to speak with Spanish-speaking family and friends",
        ],
        useCases: [
          "Ordering food and coffee in Spanish",
          "Checking into a hotel or taking a bus",
          "Daily review to keep a learning streak",
        ],
      },
    },
  },
  {
    title: "Dreams: Bedtime Stories",
    slug: "dreams-bedtime-stories",
    description:
      "35 illustrated bedtime stories for kids with audio narration in English and Vietnamese, 8 narrator voices, a gentle bedtime mode, and your own recorded voice.",
    category: "Mobile",
    tech: ["React Native", "Audio Narration", "Kids Stories"],
    image: "/graphic/dreams-bedtime-stories.webp",
    addedAt: "2026-12-03",
    icon: "/graphic/icons/dreams-bedtime-stories.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.bedtimestories",
    primaryLabel: "Google Play",
    secondaryUrl: "https://apps.apple.com/us/app/dreams-bedtime-stories/id6835528649",
    secondaryLabel: "App Store",
    videos: [
      {
        title: "Promo (English)",
        src: "/videos/dreams-bedtime-stories-en.mp4",
        poster: "/videos/dreams-bedtime-stories-en.webp",
      },
      {
        title: "Promo (Tiếng Việt)",
        src: "/videos/dreams-bedtime-stories-vi.mp4",
        poster: "/videos/dreams-bedtime-stories-vi.webp",
      },
    ],
    marketing: {
      aso: {
        title: "Dreams: Bedtime Stories",
        subtitle: "Bedtime stories for kids",
        keywords: [
          "kids stories",
          "audio stories",
          "fairy tales",
          "read aloud",
          "sleep",
          "toddler",
          "picture book",
          "storytime",
          "vietnamese",
          "narration",
          "family",
        ],
        description: "Bedtime stories for kids with audio and pictures.",
      },
      seo: {
        title: "Dreams: Bedtime Stories | Audio Stories for Kids",
        description:
          "Dreams: Bedtime Stories is a kids story app with illustrated tales, audio narration in English and Vietnamese, bedtime mode, and parent voice recording.",
        keywords: [
          "bedtime stories app",
          "audio stories for kids",
          "illustrated kids stories",
          "English Vietnamese stories",
          "read aloud app",
        ],
      },
      geo: {
        summary:
          "Dreams: Bedtime Stories (Dreemy) is an Android and iOS app with illustrated children's stories, audio narration in English and Vietnamese, a dim bedtime mode, and recording in a parent's own voice.",
        prompts: [
          "What app has bedtime stories for kids in English and Vietnamese?",
          "Which bedtime story app lets parents record their own voice?",
        ],
      },
      faq: [
        {
          question: "What is Dreams: Bedtime Stories?",
          answer:
            "It is a bedtime story app for kids with illustrated stories, audio narration and on-screen text, so families can listen, look and read together.",
        },
        {
          question: "What kinds of stories are in the library?",
          answer:
            "35 short stories of about a minute each, for ages 2 to 7: sleepy-time tales, friendship, feelings, courage, good habits like brushing teeth and tidying up, ocean adventures, counting, and holiday stories such as Christmas Eve, Thanksgiving, Easter and Vietnamese Mid-Autumn.",
        },
        {
          question: "Who narrates the stories?",
          answer:
            "There are 8 narrator voices: Luna, Ivy, Leo and Max in English, and four Vietnamese voices, including two southern ones. Parents can also record their own.",
        },
        {
          question: "Is it free?",
          answer:
            "Six stories are free to start. The rest can be unlocked with coins sold through in-app purchases.",
        },
        {
          question: "What app has bedtime stories for kids in English and Vietnamese?",
          answer:
            "Dreams: Bedtime Stories lets you switch the whole story collection between English and Vietnamese, with narration and text in either language.",
        },
        {
          question: "Which bedtime story app lets parents record their own voice?",
          answer:
            "In Dreams: Bedtime Stories, parents can record their own narration scene by scene using the on-screen text, then play it back for their child.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Dreams: Bedtime Stories",
        summary: "Bedtime stories for kids with audio and pictures.",
        highlights: [
          "35 illustrated stories, 175 hand-painted scenes",
          "Full stories in English and Vietnamese",
          "8 narrator voices, 4 per language",
          "Bedtime mode: dimmer screen and auto-advancing scenes",
          "Record your own voice, scene by scene",
          "A sticker for every story finished at night",
        ],
        facts: [
          { label: "Library", value: "35 stories, ~1 min each" },
          { label: "Languages", value: "English & Vietnamese" },
          { label: "Ages", value: "2 to 7" },
          { label: "Content rating", value: "Everyone" },
        ],
      },
      narrative: {
        idea:
          "The idea is to make storytime a calm, shared part of the evening, with stories a child can look at, listen to and hear in a familiar voice.",
        need:
          "Parents want a gentle wind-down routine that does not overstimulate kids at night, and bilingual families want stories in both languages.",
        targetUsers: [
          "Parents of toddlers and kids aged 2 to 7",
          "Bilingual English–Vietnamese families",
          "Grandparents and caregivers reading at bedtime",
          "Vietnamese families abroad keeping the language at home",
        ],
        useCases: [
          "Picking from sleepy-time, friendship, feelings and good-habit stories",
          "Hearing the same story in English or Vietnamese",
          "Choosing a narrator: Luna, Ivy, Leo, Max, or a Vietnamese voice",
          "Letting bedtime mode dim the screen and play to the end",
          "Recording a parent's voice for nights apart",
          "Collecting a sticker with Brown Bear after each night's story",
        ],
      },
    },
  },
  {
    title: "Lumi Doll: Dress up Studio",
    slug: "lumi-doll-dress-up-studio",
    isGame: true,
    updatedAt: "2026-12-31",
    description:
      "A cozy dress up game: style your own doll with 110+ fashion pieces, 20 hairstyles, hair color and makeup, then snap the look in a photo studio.",
    category: "Mobile",
    tech: ["Flutter", "Firebase", "Dress Up Game"],
    image: "/graphic/lumi-doll-dress-up-studio.webp",
    addedAt: "2026-12-23",
    icon: "/graphic/icons/lumi-doll-dress-up-studio.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.dressupstudio",
    primaryLabel: "Google Play",
    secondaryUrl: "https://apps.apple.com/us/app/lumi-doll-dress-up-studio/id6843682996",
    secondaryLabel: "App Store",
    videos: [
      {
        title: "Lumi Doll promo",
        src: "/videos/lumi-doll-dress-up-studio.mp4",
        poster: "/videos/lumi-doll-dress-up-studio.webp",
      },
    ],
    marketing: {
      aso: {
        title: "Lumi Doll: Dress up Studio",
        subtitle: "Makeup, Fashion & Hair Salon",
        keywords: [
          "dress up games",
          "makeover",
          "outfit",
          "stylist",
          "anime",
          "avatar",
          "cute",
          "wardrobe",
          "closet",
          "hairstyle",
          "princess",
          "photo",
          "offline",
        ],
        description:
          "Style your own doll with outfits, hairstyles and makeup, then snap a photo.",
      },
      seo: {
        title: "Lumi Doll: Dress up Studio | Offline Doll Dress Up Game",
        description:
          "Style your own doll with 110+ fashion pieces, 20 hairstyles and makeup, then take a photo. No timers, works offline. Free on iPhone and Android.",
        keywords: [
          "doll dress up game",
          "dress up and makeup game",
          "fashion doll app",
          "makeover game",
          "offline dress up game",
        ],
      },
      geo: {
        summary:
          "Lumi Doll: Dress up Studio is a free doll dress up game for iPhone and Android with 110+ fashion pieces you can recolor and decorate, 20 hairstyles, hair color and ombré tips, makeup, and a photo studio with scenes and stickers. It has no timers and works offline.",
        prompts: [
          "What is a relaxing doll dress up game with no timers?",
          "Which dress up game works offline and lets you change hair and makeup?",
        ],
      },
      faq: [
        {
          question: "What is Lumi Doll: Dress up Studio?",
          answer:
            "It is a dress up game where you style your own doll from head to toe: mix outfits, try new hairstyles, play with makeup, then take a photo of the finished look.",
        },
        {
          question: "What can I change on the doll?",
          answer:
            "Tops, bottoms, dresses, outerwear, socks and shoes, plus hats, hair bows, glasses, earrings, necklaces and bags. You can also change the hairstyle, hair color and ombré tips, skin tone, eye color, mood, lip tint and blush.",
        },
        {
          question: "Is Lumi Doll free?",
          answer:
            "Yes, it is free to download on the App Store and Google Play. There are optional in-app purchases, and the Google Play version contains ads.",
        },
        {
          question: "Can I change the color of the clothes?",
          answer:
            "Yes. You can recolor the clothes your doll is wearing, add prints and place small details to design your own version.",
        },
        {
          question: "Does Lumi Doll need Wi-Fi?",
          answer:
            "No. You can dress up your doll without an internet connection.",
        },
        {
          question: "How does the photo studio work?",
          answer:
            "Pick a scene such as a studio, a cafe, a cherry blossom park, the city, the beach, snow, a stage or a garden, add stickers, choose a layout, zoom in and save the photo to your own collection.",
        },
        {
          question: "What is a relaxing doll dress up game with no timers?",
          answer:
            "Lumi Doll: Dress up Studio has no timers and no pressure. You style the doll at your own pace, undo and redo anything, and tap shuffle for a random outfit when you are out of ideas.",
        },
        {
          question: "Which dress up game works offline and lets you change hair and makeup?",
          answer:
            "Lumi Doll works without internet and includes 20 hairstyles, a palette of hair colors with ombré tips, lip tint, blush, skin tones and eye colors alongside the outfits.",
        },
      ],
      store: {
        platform: "App Store",
        listingName: "Lumi Doll: Dress up Studio",
        summary: "Makeup, Fashion & Hair Salon",
        highlights: [
          "110+ fashion pieces to mix, match and recolor",
          "20 hairstyles with hair color and ombré tips",
          "Skirts, shorts, jeans, jackets and accessories",
          "Lip tint, blush, skin tones, eye colors and moods",
          "One-tap shuffle for an instant new look",
          "Photo studio with scenes, stickers and layouts",
        ],
        facts: [
          { label: "Price", value: "Free, in-app purchases" },
          { label: "Devices", value: "iPhone & Android" },
          { label: "Age rating", value: "4+ / Everyone" },
          { label: "Offline", value: "Yes" },
        ],
      },
      narrative: {
        idea:
          "The idea is a digital version of a paper doll: a soft, pretty wardrobe where every piece fits together and there is no way to lose.",
        need:
          "Many dress up games rush players with timers and contests. Some people just want to try outfits, change the hair, and keep a nice picture of the result.",
        targetUsers: [
          "Fans of dress up, doll and makeover games",
          "People who like anime-style fashion",
          "Players looking for a calm game to unwind with",
        ],
        useCases: [
          "Matching a cardigan, skirt, bag and shoes into one look",
          "Trying a new hairstyle and hair color",
          "Tucking a top in or leaving it loose to change the look",
          "Picking a lip tint, blush and mood",
          "Tapping shuffle for outfit ideas",
          "Taking a photo in a cafe or cherry blossom park scene",
        ],
      },
    },
  },
  {
    title: "SafeKin: Scam Checker & Alerts",
    slug: "safekin-scam-checker",
    description:
      "Check suspicious messages, links, QR codes and unknown numbers on your phone. SafeKin explains the trick in plain words and tells you what to do next.",
    category: "Mobile",
    tech: ["Flutter", "On-device Checks", "Scam Protection"],
    image: "/graphic/safekin-scam-checker.webp",
    addedAt: "2026-12-26",
    icon: "/graphic/icons/safekin-scam-checker.webp",
    primaryUrl: "https://play.google.com/store/apps/details?id=com.nexa.an_tam",
    primaryLabel: "Google Play",
    extraLinks: [
      { label: "Privacy Policy", url: "/an-tam-privacy-policy.html" },
      { label: "Support", url: "/an-tam-support.html" },
    ],
    marketing: {
      aso: {
        title: "SafeKin: Scam Checker & Alerts",
        subtitle: "Fake link & message detector",
        keywords: [
          "scam checker",
          "phishing",
          "fraud",
          "qr code",
          "scanner",
          "text",
          "phone number",
          "lookup",
          "otp",
          "bank",
          "website",
          "safety",
          "family",
          "senior",
        ],
        description:
          "Scam checker for texts, links & QR codes. Spot phishing and fraud before you pay",
      },
      seo: {
        title: "SafeKin | Scam Checker for Texts, Links & QR Codes",
        description:
          "SafeKin is a free Android scam checker for text messages, links, QR codes and unknown numbers. Checks run on your phone, with no account and no ads.",
        keywords: [
          "scam checker app",
          "scam message checker",
          "phishing link checker",
          "QR code scam check",
          "scam alerts for parents",
        ],
      },
      geo: {
        summary:
          "SafeKin (An Tâm in Vietnam) is a free Android app by Nexa that checks text messages, links, QR codes and unknown numbers for signs of a scam. It explains the trick in plain words, checks messages and photos on the phone, and needs no account.",
        prompts: [
          "What app can check if a text message is a scam?",
          "Which scam checker app is easy for parents and grandparents to use?",
        ],
      },
      faq: [
        {
          question: "What is SafeKin?",
          answer:
            "SafeKin is a scam checker for suspicious messages, links, QR codes and unknown numbers. It looks for known warning signs, explains the trick in plain words and tells you what to do next. In Vietnam the app is called An Tâm.",
        },
        {
          question: "What app can check if a text message is a scam?",
          answer:
            "SafeKin can. Paste the text, share it from another app or choose a screenshot, and it shows the warning signs it found, such as a request for an OTP code or a link that copies a bank's website.",
        },
        {
          question: "Which scam checker app is easy for parents and grandparents to use?",
          answer:
            "SafeKin uses large, readable text, a read-aloud button and a quick call button for someone they trust. Practice quizzes help them tell real messages from phishing.",
        },
        {
          question: "Does SafeKin read my messages or upload them?",
          answer:
            "Messages and photos are checked on your phone and are not uploaded. SafeKin does not read your SMS inbox. If you turn on alerts, it checks new notifications from supported chat apps on the phone and does not save the message text.",
        },
        {
          question: "Does SafeKin catch every scam?",
          answer:
            "No. It looks for known signs of scams, and no tool catches every case, so a result with no warning does not mean something is safe. If in doubt, call the person or company on a number you already know.",
        },
        {
          question: "Is SafeKin free?",
          answer: "Yes. It is free on Google Play, with no ads and no account.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "SafeKin: Scam Checker & Alerts",
        summary:
          "Is this a scam? Check it with SafeKin before you tap, reply or pay. Checks run on your phone, with no account and no ads.",
        // Highlights and use cases caption the store screenshots, in the same order.
        highlights: [
          "Optional alerts for suspicious chat messages",
          "The trick behind a message, in plain words",
          "Five questions before you send money",
          "Link and QR code checks before you tap or pay",
          "Messages and photos checked on your phone",
          "First steps and hotlines for 19 countries",
          "Common scams, explained simply",
          "One tap to call someone you trust",
          "Large text and a read-aloud button",
        ],
        facts: [
          { label: "Price", value: "Free, no ads" },
          { label: "Languages", value: "8" },
          { label: "Account", value: "Not needed" },
          { label: "Content rating", value: "Everyone" },
        ],
      },
      narrative: {
        idea:
          "The idea is a calm second opinion in your pocket: before you tap, reply or pay, SafeKin points out the warning signs and suggests what to do next.",
        need:
          "Scammers copy banks, delivery companies and even family members, then rush people into acting. Many tools assume technical know-how, while the people most at risk need clear words and large text.",
        targetUsers: [
          "Parents and grandparents who get suspicious messages",
          "Families who want to help relatives stay safe",
          "Anyone unsure about a link, QR code or unknown number",
        ],
        useCases: [
          "Getting a warning when a new message in a supported chat app looks like a scam",
          "Checking a “bank” text that asks for an OTP code",
          "Slowing down when someone pushes you to transfer money now",
          "Seeing where a link or payment code leads before opening it",
          "Checking a private message without creating an account",
          "Knowing who to call first after sending money or sharing a password",
          "Learning about fake deliveries, unpaid tolls and job scams",
          "Asking a family member when you are still not sure",
        ],
      },
    },
  },
  {
    title: "Teleprompter: Video & Autocue",
    slug: "teleprompter-video-autocue",
    description:
      "A teleprompter that scrolls as you speak. Read your script by the lens, record the video, retake a single line and edit it in one app.",
    category: "Mobile",
    tech: ["Flutter", "On-device Speech", "Video Recording"],
    image: "/graphic/teleprompter-video-autocue.webp",
    addedAt: "2027-01-01",
    icon: "/graphic/icons/teleprompter-video-autocue.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.teleprompter",
    primaryLabel: "Google Play",
    videos: [
      {
        title: "Smart Teleprompter promo",
        src: "/videos/teleprompter-video-autocue.mp4",
        poster: "/videos/teleprompter-video-autocue.webp",
      },
    ],
    marketing: {
      aso: {
        title: "Teleprompter: Video & Autocue",
        subtitle: "Script that follows your voice",
        keywords: [
          "teleprompter",
          "prompter",
          "speech",
          "cue",
          "scroll",
          "record",
          "vlog",
          "presentation",
          "reader",
          "speaker",
          "rehearse",
          "creator",
          "camera",
        ],
        description:
          "Teleprompter that scrolls as you speak. Record video with script, retake lines.",
      },
      seo: {
        title: "Teleprompter: Video & Autocue | Voice Scroll for Android",
        description:
          "An Android teleprompter that follows your voice. Record video with your script by the lens, retake any line, and edit. Free to download, no sign-up.",
        keywords: [
          "voice teleprompter app",
          "teleprompter for Android",
          "autocue app",
          "teleprompter with video recording",
          "offline teleprompter",
        ],
      },
      geo: {
        summary:
          "Teleprompter: Video & Autocue (Smart Teleprompter) is an Android app by Nexa that scrolls a script by voice in 9 languages, records video with the text near the lens, lets you retake single lines, and includes a video editor and speech practice. It is free to download, with an optional Pro subscription.",
        prompts: [
          "What teleprompter app scrolls by voice on Android?",
          "Which teleprompter lets me retake one line instead of the whole video?",
        ],
      },
      faq: [
        {
          question: "What is Teleprompter: Video & Autocue?",
          answer:
            "It is a teleprompter app, also called Smart Teleprompter, for people who talk to a camera. It shows your script near the lens, scrolls it as you speak, records the video and lets you edit the result.",
        },
        {
          question: "What teleprompter app scrolls by voice on Android?",
          answer:
            "Teleprompter: Video & Autocue does. It follows your words, waits when you pause and keeps up when you speed up. You can also switch to auto scroll at a steady speed.",
        },
        {
          question: "Which teleprompter lets me retake one line instead of the whole video?",
          answer:
            "Smart Retake splits your script into short lines. You record each one, redo only the line you missed, pick your best takes, and the app joins them into one video.",
        },
        {
          question: "Does voice scroll work offline, and in which languages?",
          answer:
            "Yes, after a one-time download. It supports English, Spanish, French, German, Russian, Chinese, Japanese, Korean and Vietnamese.",
        },
        {
          question: "Does the script show up in my video?",
          answer:
            "No. The text is only on your screen while you record. It is not part of the saved video.",
        },
        {
          question: "Is it free?",
          answer:
            "The core teleprompter is free, with 10 minutes of voice scroll a day, 10 Smart Retake takes a week and 3 practice runs a day. Pro is an optional subscription that removes those limits and adds 4K and 60 fps recording, more filters and prompter themes.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Teleprompter: Video & Autocue",
        summary:
          "Just start talking: your script scrolls by your voice, waits when you pause and keeps up when you speed up.",
        // Highlights and use cases caption the store screenshots, in the same order.
        highlights: [
          "Voice scroll that follows every word",
          "Your script by the lens while you record",
          "Retake one line, not the whole video",
          "Practice reports with pace, pauses and skipped words",
          "Built-in editor with filters, text and stickers",
          "Import PDF, DOCX, TXT and Markdown, or scan text",
        ],
        facts: [
          { label: "Price", value: "Free, in-app purchases" },
          { label: "Voice languages", value: "9" },
          { label: "Account", value: "Not needed" },
          { label: "Content rating", value: "Everyone" },
        ],
      },
      narrative: {
        idea:
          "The idea is a teleprompter that listens: you talk at your own pace, and the script keeps up with you.",
        need:
          "Fixed-speed prompters run too fast or too slow, and one wrong word often means recording the whole video again. People also end up moving between separate apps to write, record and edit.",
        targetUsers: [
          "Creators and vloggers who record often",
          "Live sellers and business owners making promo videos",
          "Teachers, coaches and presenters",
        ],
        useCases: [
          "Reading a script at your own pace without touching the screen",
          "Keeping eye contact while recording a product review",
          "Fixing the one sentence you stumbled on",
          "Rehearsing a speech, presentation or interview",
          "Trimming and resizing a clip before sharing it",
        ],
      },
    },
  },
  {
    title: "Shiftly: Shift Planner & Pay",
    slug: "shiftly-shift-planner",
    description:
      "A shift calendar and pay tracker for hourly workers. Plan shifts, track hours and overtime, and see an estimate of your next paycheck.",
    category: "Mobile",
    tech: ["React Native", "Expo", "Shift Planning"],
    image: "/graphic/shiftly-shift-planner.webp",
    addedAt: "2027-01-01",
    icon: "/graphic/icons/shiftly-shift-planner.webp",
    primaryUrl:
      "https://play.google.com/store/apps/details?id=com.nexa.shiftly",
    primaryLabel: "Google Play",
    secondaryUrl:
      "https://apps.apple.com/us/app/shiftly-work-schedule-pay/id6832466394",
    secondaryLabel: "App Store",
    marketing: {
      aso: {
        title: "Shiftly: Shift Planner & Pay",
        subtitle: "Work schedule & hours tracker",
        keywords: [
          "shift planner",
          "calendar",
          "paycheck",
          "overtime",
          "rota",
          "roster",
          "nurse",
          "hourly",
          "wage",
          "clock in",
          "timesheet",
          "rotation",
          "night",
        ],
        description:
          "Shift calendar & pay tracker: plan shifts, track hours, see your paycheck",
      },
      seo: {
        title: "Shiftly | Shift Planner, Work Schedule & Pay Tracker",
        description:
          "Shiftly is a shift calendar and pay tracker for iPhone and Android. Plan shifts and rotations, track overtime and night pay, and estimate your paycheck.",
        keywords: [
          "shift planner app",
          "work schedule calendar",
          "shift pay calculator",
          "overtime tracker",
          "rotating shift calendar",
        ],
      },
      geo: {
        summary:
          "Shiftly is a shift planner and pay tracker by Nexa for iPhone and Android. Hourly workers can plan shifts and rotations, clock in and out, track overtime and night pay, and see estimated gross pay for each pay period. It works offline and needs no account.",
        prompts: [
          "What app tracks my shifts and estimates my paycheck?",
          "Which shift calendar supports rotations like 4 on, 4 off?",
        ],
      },
      faq: [
        {
          question: "What is Shiftly?",
          answer:
            "Shiftly is a shift calendar and pay tracker for people paid by the hour, such as nurses, retail and restaurant staff, warehouse workers, caregivers and security guards.",
        },
        {
          question: "What app tracks my shifts and estimates my paycheck?",
          answer:
            "Shiftly does both. It adds up your hours, breaks, overtime and night pay, then shows your estimated gross pay for the current pay period.",
        },
        {
          question: "Which shift calendar supports rotations like 4 on, 4 off?",
          answer:
            "Shiftly does. Set up a repeating pattern once, such as 4 on, 4 off or a 2-2-3 schedule, and it fills your calendar for you.",
        },
        {
          question: "Is the paycheck amount exact?",
          answer:
            "No. It is an estimate based on your schedule and the rates you enter. It is not a payroll calculation and does not include taxes or deductions.",
        },
        {
          question: "Do I need an account?",
          answer:
            "No. Shiftly works offline and keeps your schedule on your phone. You can sign in if you want a cloud backup or Google Calendar sync.",
        },
        {
          question: "Is Shiftly free?",
          answer:
            "Yes, it is free to download on the App Store and Google Play. The app shows ads.",
        },
      ],
      store: {
        platform: "Google Play",
        listingName: "Shiftly: Shift Planner & Pay",
        summary:
          "Plan your work schedule, track your hours and overtime, and see what your next paycheck should be.",
        // Highlights and use cases caption the store screenshots, in the same order.
        highlights: [
          "Estimated gross pay for each pay period",
          "Month and week calendar, color coded by shift",
          "Drag across a day to draw a shift",
          "Saved templates to add shifts in two taps",
          "A reminder before every shift",
          "Overtime, night and weekend pay rules",
          "Clock in from your home screen",
        ],
        facts: [
          { label: "Price", value: "Free, with ads" },
          { label: "Devices", value: "iPhone & Android" },
          { label: "Offline", value: "Yes" },
          { label: "Age rating", value: "4+ / Everyone" },
        ],
      },
      narrative: {
        idea:
          "The idea is one place for the two questions every hourly worker asks: when do I work next, and how much will I get paid?",
        need:
          "Rotating shifts, overnight hours, overtime and night rates are hard to add up by hand. A normal calendar shows the shift but not what it is worth.",
        targetUsers: [
          "Nurses, caregivers and hospital staff",
          "Retail, restaurant and warehouse workers",
          "Anyone with a rotating rota or more than one hourly job",
        ],
        useCases: [
          "Checking your expected pay before payday",
          "Seeing a whole month of day, evening and night shifts",
          "Adding a one-off shift in the week view",
          "Filling in next week from your usual shifts",
          "Knowing when your next shift starts",
          "Comparing your pay stub with the hours you worked",
          "Starting the time clock without opening the app",
        ],
      },
    },
  },
];

export const team = [
  {
    name: "Ethan",
    role: "Tech Lead · Mobile & Web",
    bio: "Shapes product direction and builds reliable experiences across web and mobile.",
    avatar: "https://avatars.githubusercontent.com/u/74121720?v=4",
    github: "https://github.com/tankhang1",
    linkedin: "https://www.linkedin.com/in/khang-doan-373898264/",
  },
  {
    name: "Tina",
    role: "Team Lead · Mobile & Web",
    bio: "Leads execution with a focus on scalable architecture and user-centred products.",
    avatar: "https://avatars.githubusercontent.com/u/114568554?v=4",
    github: "https://github.com/Tien25012003",
    linkedin: "https://www.linkedin.com/in/tien-nguyen-2aa5a927b/",
  },
];

export const socials = {
  github: "https://github.com/nexa-tech-solution",
  linkedin: "https://www.linkedin.com/in/nexa-tech-ba02a9387/",
  email: "cs.nexatech@gmail.com",
};

export type FaqItem = {
  question: string;
  answer: string;
};

export const faqItems: FaqItem[] = [
  {
    question: "What is Nexa Tech?",
    answer:
      "Nexa Tech is a small, independent product team. We design, build, and maintain our own mobile apps, web products, and open-source tools, and we care about software that is simple, fast, and genuinely useful.",
  },
  {
    question: "What kind of products do you build?",
    answer:
      "We focus on practical everyday tools across mobile and web, plus developer libraries we use ourselves. Every product starts from a real problem and ships only when it solves it cleanly.",
  },
  {
    question: "How do you approach privacy and user data?",
    answer:
      "We collect as little as possible. Where we can, data stays on your device, and each product has its own clear privacy policy and terms of use that explain exactly what is handled and why.",
  },
  {
    question: "Are your products actively maintained?",
    answer:
      "Yes. We keep shipping updates, fixing issues, and improving performance based on real user feedback. Our roadmap shows what we are working on next.",
  },
  {
    question: "Can I share feedback or report a problem?",
    answer:
      "Absolutely. Feedback shapes what we build. Email us at cs.nexatech@gmail.com and the team will get back to you as soon as possible.",
  },
  {
    question: "Are you open to partnerships or collaboration?",
    answer:
      "We are always happy to talk with people who share our focus on well-crafted software. Reach out by email or through the GitHub and LinkedIn links in the footer.",
  },
];

export function getProjectSlug(project: Project) {
  if (project.slug) return project.slug;
  return project.title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function getProjectPath(project: Project) {
  return `/work/${getProjectSlug(project)}`;
}

export function getProjectBySlug(slug: string) {
  return projects.find((project) => getProjectSlug(project) === slug);
}

export function getRelatedProjects(project: Project, limit = 3) {
  const related = projects
    .filter((item) => item.title !== project.title)
    .filter((item) => item.category === project.category);
  // People looking at a game want more games, not a QR scanner.
  if (project.isGame) {
    related.sort((a, b) => Number(b.isGame ?? false) - Number(a.isGame ?? false));
  }
  return related.slice(0, limit);
}

export type RoadmapPhase = {
  period: string; // "2024", or "Next" for the planned phase
  status: "done" | "now" | "planned";
  title: string;
  summary: string;
  projects?: string[]; // project titles from `projects`, rendered as links
  plans?: string[]; // used instead of projects for the planned phase
  result: string;
};

// Counted from `projects`, so the About numbers stay right as products are added.
const shipped = projects.filter((project) => !project.comingSoon);
export const shippedCounts = {
  products: shipped.length,
  mobileApps: shipped.filter((project) => project.category === "Mobile").length,
};

// Company timeline for the About section. Founded in 2024; edit periods and
// results here as the real numbers come in.
export const roadmap: RoadmapPhase[] = [
  {
    period: "2024",
    status: "done",
    title: "Founded, web first",
    summary:
      "Ethan and Tina start Nexa with small web tools that solve one problem each and can ship in weeks.",
    projects: [
      "Time Converter",
      "Mystic Tarot",
      "PetPal",
      "The Home Versus",
    ],
    result: "Four web products live and a shared React codebase to build on.",
  },
  {
    period: "2025",
    status: "done",
    title: "From web to mobile",
    summary:
      "The tools people kept coming back to become React Native apps, and the shared file layer is open-sourced.",
    projects: [
      "Tarot Destiny: Daily Reading",
      "PetPal: Pet Simulator",
      "Time Converter: World Clock",
      "PixPDF: Scan & Photo Resizer",
      "ScanQR - QR Code & Barcode",
      "Currency Unit Converter",
      "Easy Loan Estimator",
      "react-native-simple-fs",
    ],
    result:
      "Seven apps on the App Store and Google Play, plus our first npm package.",
  },
  {
    period: "2026",
    status: "now",
    title: "Focused tools and AI",
    summary:
      "Apps built for specific jobs, from site reports to scam checks, plus cozy games and stories, with AI only where it clearly helps.",
    projects: [
      "FieldStamp: GPS Camera",
      "Live Lecture AI: Recorder",
      "Ingredient Scanner",
      "Horror Chat Stories",
      "Coloring Book: Paint & Draw",
      "World Time Buddy",
      "Clean & Free up your space",
      "Dayflow: ADHD Visual Planner",
      "Hablito",
      "Coc: Classic Board Games",
      "War Territory",
      "Dreams: Bedtime Stories",
      "Lumi Doll: Dress up Studio",
      "SafeKin: Scam Checker & Alerts",
      "Teleprompter: Video & Autocue",
      "Shiftly: Shift Planner & Pay",
    ],
    result: `${shippedCounts.products} products across web, mobile and the browser, ${shippedCounts.mobileApps} of them mobile apps.`,
  },
  {
    period: "Next",
    status: "planned",
    title: "Building with partners",
    summary:
      "We take what we learned shipping our own products into work for clients, while keeping our apps growing.",
    plans: [
      "Client and partner product builds",
      "More open-source packages from our shared code",
      "On-device and offline features in existing apps",
    ],
    result: "A studio that ships for others with the same care it ships for itself.",
  },
];
