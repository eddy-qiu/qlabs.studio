// Edit business details here. The homepage and case studies read from this file.

export const site = {
  email: "support@qlabs.studio",
  availability: "Taking 2 new projects for Q1 2027",
};

export type ServiceArt = "mobile" | "web" | "ai" | "site" | "tools" | "other";

export const services: {
  art: ServiceArt;
  title: string;
  body: string;
  stack: string;
}[] = [
  {
    art: "mobile",
    title: "Mobile apps",
    body: "iOS and Android apps with subscriptions, push and analytics, taken all the way through App Store and Play review.",
    stack: "Swift, React Native, Expo, StoreKit",
  },
  {
    art: "web",
    title: "Web apps and SaaS",
    body: "Dashboards, portals and SaaS products with auth, billing, roles and an admin panel.",
    stack: "Next.js, TypeScript, Postgres, Stripe",
  },
  {
    art: "ai",
    title: "AI features",
    body: "Chat, agents, document and image pipelines, and on-device models, with cost limits and evals from the start.",
    stack: "Claude, OpenAI, RAG, Core ML",
  },
  {
    art: "site",
    title: "Websites",
    body: "Marketing sites and launch pages that load fast and are easy for your team to edit.",
    stack: "Next.js, Framer, Vercel",
  },
  {
    art: "tools",
    title: "Data and automation",
    body: "Scrapers, pipelines, integrations and internal tools that replace manual work.",
    stack: "Node, Python, SQLite, cron",
  },
  {
    art: "other",
    title: "Everything else",
    body: "Mac apps, browser extensions, APIs, bots. If it is software, send it over and we will scope it.",
    stack: "Electron, WebExtensions, Node",
  },
];

export type Project = {
  slug: string;
  name: string;
  kind: string;
  year: string;
  url?: string;
  urlLabel?: string;
  tags: string[];
  intro: string;
  paragraphs: string[];
  layout: "phones" | "browser" | "mixed";
  panel: string;
  images: { src: string; alt: string; w: number; h: number }[];
  stats: [string, string][];
  stack: string[];
  built: { title: string; body: string }[];
};

const ui = (n: string, alt: string) => ({ src: `/work/pepty-ui-${n}.webp`, alt, w: 600, h: 1137 });

export const projects: Project[] = [
  {
    slug: "pepty",
    name: "Pepty",
    kind: "iOS and Android app",
    year: "2026",
    url: "https://www.pepty.app",
    urlLabel: "pepty.app",
    tags: ["Health", "Subscriptions", "AI"],
    intro:
      "A peptide tracking app we designed, built and launched, and still grow every week.",
    paragraphs: [
      "Pepty tracks protocols on a calendar, compares vendor prices, explains every compound in plain language and answers questions with an AI assistant. A 33-lesson course with quizzes keeps people coming back.",
      "We also built the business around it: subscriptions and paywalls, a creator affiliate program, a marketing site and the paid growth on Apple Search Ads and TikTok.",
    ],
    layout: "phones",
    panel: "#e9e7e3",
    images: [
      ui("04", "Pepty compound library"),
      ui("05", "Pepty compound detail with vendor pricing"),
      ui("06", "Pepty protocol calendar"),
      ui("07", "Pepty AI assistant"),
    ],
    stats: [
      ["4.9", "App Store rating, 82 reviews"],
      ["67", "compounds documented"],
      ["2", "stores, one codebase"],
    ],
    stack: ["React Native", "Expo", "Supabase", "Superwall", "Next.js", "Apple Search Ads"],
    built: [
      { title: "Tracking", body: "Protocols, doses and supply on a calendar, with reminders and streaks." },
      { title: "Learn", body: "A lesson map with quizzes and an AI assistant for follow-up questions." },
      { title: "Monetization", body: "App Store subscriptions, Superwall paywalls and a creator affiliate program." },
      { title: "Growth", body: "Apple Search Ads automation, TikTok content and a multilingual site." },
    ],
  },
  {
    slug: "betterfhr",
    name: "BetterFHR",
    kind: "Web app and data pipeline",
    year: "2026",
    url: "https://betterfhr.com",
    urlLabel: "betterfhr.com",
    tags: ["Travel", "Data", "SEO"],
    intro:
      "A search engine that finds the Amex hotel stays a $300 credit actually covers.",
    paragraphs: [
      "Amex lists its Fine Hotels and Resorts properties but not what they cost on a given night. BetterFHR checks, every day, and lets you search by city, dates, price and credit type, or browse it all on a map.",
      "Scrapers pull rates, taxes, fees and property credits for every hotel. A small Next.js app on SQLite serves search, guides and SEO pages quickly.",
    ],
    layout: "browser",
    panel: "#dfe2e6",
    images: [
      { src: "/work/betterfhr.webp", alt: "BetterFHR hotel search", w: 1600, h: 1000 },
      { src: "/work/betterfhr-2.webp", alt: "BetterFHR map and results", w: 1600, h: 1000 },
    ],
    stats: [
      ["706k", "nightly rates indexed"],
      ["3,657", "hotels tracked"],
      ["Daily", "automatic refresh"],
    ],
    stack: ["Next.js", "Node", "SQLite", "Leaflet", "Cloudflare"],
    built: [
      { title: "Pipeline", body: "Daily scrapers for rates, taxes, fees and credits across thousands of hotels." },
      { title: "Search", body: "Filters for price, credit type, chain, state and dates that respond instantly." },
      { title: "Map", body: "A clustered world map of every eligible property." },
      { title: "SEO", body: "Generated guide pages that bring in search traffic." },
    ],
  },
  {
    slug: "halley",
    name: "Halley",
    kind: "Landing page",
    year: "2026",
    url: "https://gethalley.com",
    urlLabel: "gethalley.com",
    tags: ["Dating", "Art direction", "Waitlist"],
    intro:
      "A waitlist page for a dating app built on one idea: you only match once.",
    paragraphs: [
      "Dating apps all look alike, so this page goes the other way: a painted spring landscape, an editorial serif headline and one email field.",
      "Built in React and checked on every screen size from small phones to wide desktops.",
    ],
    layout: "mixed",
    panel: "#d9e4ec",
    images: [
      { src: "/work/halley.webp", alt: "Halley landing page on desktop", w: 1600, h: 1000 },
      { src: "/work/halley-mobile.webp", alt: "Halley landing page on mobile", w: 640, h: 1385 },
    ],
    stats: [],
    stack: ["React", "Vite", "TypeScript"],
    built: [
      { title: "Art direction", body: "A visual world that says intention, not swiping." },
      { title: "Page", body: "One message and one action, tuned for signups." },
      { title: "Responsive build", body: "Checked from 320px phones to wide desktop." },
      { title: "Waitlist", body: "Email capture wired to a small backend." },
    ],
  },
];

export const alsoBuilding = [
  { name: "Growbid", kind: "SaaS", body: "Runs Apple Search Ads for subscription apps and keeps ROAS above a floor." },
  { name: "0water", kind: "iOS app", body: "A private AI chat app. The model runs on the phone, nothing leaves it." },
  { name: "wonderlove", kind: "Web app", body: "An AI travel planner with live flight search." },
];

export const steps = [
  { title: "Call", body: "Twenty minutes on what you want to build and why." },
  { title: "Quote", body: "Within two days: scope, timeline and one fixed price." },
  { title: "Build", body: "A working build every week, with a short video of what changed." },
  { title: "Launch", body: "We ship, handle store review, and hand over code and accounts." },
];

export const plans = [
  {
    name: "Teardown",
    price: "Free",
    unit: "",
    body: "A 3 minute video on what to fix in your app or site.",
    points: ["Apps, web apps or sites", "Back in 2 to 3 days", "No call needed"],
    cta: "Request a teardown",
    href: "#teardown",
    featured: false,
  },
  {
    name: "Trial week",
    price: "$1,500",
    unit: "one week",
    body: "Work with us for a week before committing to a build.",
    points: ["Clickable prototype", "Technical plan and fixed quote", "Credited toward the build"],
    cta: "Book a trial week",
    href: "#contact",
    featured: true,
  },
  {
    name: "Build",
    price: "$8k+",
    unit: "fixed price",
    body: "Design, engineering and launch, with milestones you approve.",
    points: ["Most MVPs in 4 to 8 weeks", "Store submission included", "30 days of fixes after launch"],
    cta: "Get a quote",
    href: "#contact",
    featured: false,
  },
  {
    name: "Retainer",
    price: "$2,500",
    unit: "per month",
    body: "Ongoing features and maintenance after launch.",
    points: ["Async in Slack", "Requests started within 48h", "Pause or cancel anytime"],
    cta: "Ask about retainers",
    href: "#contact",
    featured: false,
  },
];

export const compare = {
  cols: ["qlabs", "Agency", "In-house hire", "Freelancer"],
  rows: [
    ["Cost", "From $8k, fixed", "$30k+ plus change orders", "$150k+ a year", "Low rate, rework adds up"],
    ["Time to start", "Days", "Weeks of sales calls", "Months to hire", "Weeks to find one"],
    ["Your contact", "The founder, start to finish", "An account manager", "One employee", "Whoever you hired"],
    ["Scope", "Design, code and launch", "Often split across vendors", "One skill set", "Usually one piece"],
    ["Visibility", "Weekly builds and videos", "Monthly status decks", "Depends on the person", "When they have time"],
    ["Risk", "One-week trial", "Long contract", "Hard to undo", "Quality varies"],
  ],
};

export const faqs = [
  {
    q: "What can you build?",
    a: "Most software: iOS and Android apps, web apps, SaaS, AI features, websites, data pipelines, desktop apps and browser extensions. If you are not sure something is possible, ask and we will tell you straight.",
  },
  {
    q: "Who will I work with?",
    a: "The founder scopes your project, leads the build and reviews the work, and is your one point of contact the whole way. Vetted specialists join when a project needs more hands.",
  },
  {
    q: "How much does it cost?",
    a: "Most first versions land between $8k and $30k. You get a fixed quote before any work starts, and you can begin with a $1,500 trial week that counts toward the build.",
  },
  {
    q: "How fast can you ship?",
    a: "A landing page takes about a week. Most MVPs take 4 to 8 weeks, and you get a working build every week along the way.",
  },
  {
    q: "Who owns the code?",
    a: "You do, from day one: the repository, accounts, designs and credentials, with documentation so any engineer can pick it up.",
  },
  {
    q: "Can you work with my team or existing code?",
    a: "Yes. We can join your repo, finish a stalled project or extend an app someone else started.",
  },
  {
    q: "What if priorities change?",
    a: "We re-scope together, adjust the quote in writing and keep going. No surprise invoices.",
  },
];

export const projectTypes = [
  "iOS / Android app",
  "Web app / SaaS",
  "AI feature",
  "Website",
  "Data / automation",
  "Something else",
];

export const budgets = ["Under $5k", "$5k to 15k", "$15k to 30k", "$30k+", "Not sure yet"];
