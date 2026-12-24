// The mini CMS. One entry per icon on the home screen, in grid order.
// Edit copy, links and facts here; the phone and the detail panel read
// straight from this list. Icons live in /public/icons, screens in /public/screens.
//
// See content/types.ts for everything an entry can hold.
import { SITE } from "./site";
import type { AppEntry } from "./types";

export type { AppLink, MarketCell, Market, Destination, NetworkSite, AppEntry } from "./types";

/** The About page: you. Its words live in content/site.ts with the rest of you. */
export const ABOUT: AppEntry = {
  id: "about",
  name: SITE.firstName,
  icon: SITE.photo,
  accent: "#d9d6cf",
  scheme: "light",
  tagline: SITE.about.tagline,
  tags: [],
  body: SITE.about.body,
  facts: [
    { label: "Based in", value: "Bengaluru, India" },
    { label: "Experience", value: `${SITE.experience.figure} ${SITE.experience.label}` },
    { label: "At Radius", value: "40% less time to white-label apps" },
    { label: "At Compass", value: "$200K saved annually on Branch.io" },
    { label: "At Grab", value: "$150K in overdue payments recovered" },
    { label: "Education", value: "B.S. Computer Science, University of Arizona, 2019" },
  ],
  highlights: [
    "Popup: iPhone app, web dashboard, online shop and backend, built solo",
    "Cashew and Ticker are on the App Store",
    "Compass: saved $200K a year by replacing Branch.io with a native solution",
    "Grab: recovered $150K in overdue payments",
    "Radius: cut the time to white-label apps by 40% with Tuist",
  ],
  article: [
    {
      title: "My products",
      body: [
        "I design and build my own products, from the first line of code to release. The main one is [Popup](#popup), for makers who sell at a stall and online.",
        "[Cashew](#cashew) and [Ticker](#ticker) are on the App Store. [Walnut](#walnut), a health app, isn't.",
      ],
    },
    {
      title: "Previous roles",
      body: [
        "[Radius](#radius), Senior iOS Engineer, February 2023 to July 2025. I set up one modular codebase for three apps, with a shared design system and networking layer. Using Tuist to build branded versions of those apps cut the time that work took by 40%.",
        "[Compass](#compass), iOS Engineer II, July 2022 to January 2023. I led a Swift modernisation across a 35-engineer iOS team and brought in The Composable Architecture. Separately, switching from Branch.io to a native solution saved $200K a year.",
        "[Grab](#grab), iOS Engineer, January 2020 to July 2022. I built risk-management features that reached more than 10 million people. The team recovered $150K in overdue user payments.",
      ],
    },
    {
      title: "Toolkit",
      body: [
        "Web and backend, on Popup: Next.js, React and TypeScript, with PostgreSQL and Deno edge functions behind them.",
        "iPhone: Swift, SwiftUI, UIKit and Combine. The Composable Architecture, RIBs and Tuist modules. Core Data, SwiftData and Core ML. WidgetKit, MapKit and push notifications.",
      ],
    },
    {
      title: "Get in touch",
      body: [
        "If you’re building a product and want to talk about what to make or how to ship it, send me an email.",
      ],
    },
    {
      title: "This site",
      body: [
        "The phone, its lock screen and its menus come from [Jon Willington's iPhone template](https://github.com/jonwillington/jonwill). The content, the role cards and the Popup screen that widens into a browser are mine. [The code is on GitHub](https://github.com/mayankgandhi/mayankgandhi.com).",
      ],
    },
  ],
  links: [
    { label: "LinkedIn", href: SITE.linkedin.url },
    { label: "GitHub", href: SITE.github ?? "https://github.com" },
    { label: "Email", href: `mailto:${SITE.email}` },
  ],
};

/**
 * A day job: its own page, opened from the dock rather than sitting with your apps
 * on the home screen. Give it an entry like the apps below, or leave it null for none.
 */
export const WORK: AppEntry | null = null;

const SOLO = { label: "Role", value: "Designed and built solo" };

export const APPS: AppEntry[] = [
  {
    id: "popup",
    name: "Popup",
    icon: "/icons/popup.svg",
    accent: "#dee2fc",
    accentDark: "#151a3d",
    scheme: "light",
    glow: "#2340e8",
    tagline: "Sell at your stall and online, from one app.",
    tags: ["Swift 6", "SwiftUI", "Next.js 15", "TypeScript", "PostgreSQL", "Deno"],
    body: [
      "Shop software for independent makers in India who sell at a stall and online. Billing at the stall, the online shop and the back office run on one system. On the Pro plan the two share one stock, so a piece sold at the stall is gone from the website.",
      "I built all of it: the iPhone app, the web dashboard, the online shop and the backend under them.",
    ],
    facts: [
      SOLO,
      { label: "Started", value: "December 2026" },
      { label: "Release", value: "Planned for the week of December 21, 2026" },
      { label: "Price", value: "Free for 10 products. Pro is ₹599 a month" },
      { label: "Tests", value: "1,800+ database tests run before any change ships" },
    ],
    highlights: [
      "iPhone app, web dashboard and online shop, all on one backend",
      "On Pro, one stock for both: sell a piece at the stall and it comes off the website",
      "Buyers pay the seller's own UPI ID: 0% commission, and Popup never holds the money",
      "About 250 SQL migrations, 60 edge functions and 1,800+ database tests",
    ],
    article: [
      {
        title: "What",
        body: [
          "Popup is shop software for independent retailers and pop-up sellers. The till, the online shop and the back office are one system, so there is one record of everything.",
          "It covers billing at the stall, an online shop behind one link, UPI and card payments, order approval and courier booking, GST invoices and inventory.",
        ],
      },
      {
        title: "Why",
        body: [
          "Small sellers often use one tool at the stall and another online, and the stock counts never match. Popup's Pro plan keeps one count: sell a piece in one place and it's gone from the other.",
        ],
      },
      {
        title: "How",
        body: [
          "Web: Next.js 15, React and TypeScript, with Tailwind, Radix and TanStack. iPhone: Swift 6 and SwiftUI, split into modules with Tuist. Backend: PostgreSQL with row-level security and Deno edge functions.",
          "Everything relies on the database, so that is what I test most: more than 1,800 tests run before any change ships.",
          "The iPhone app and the web dashboard draw their home screens from the same feed, so the two always agree.",
        ],
      },
      {
        title: "Next",
        body: [
          "The iPhone app is for managing orders and products. Billing at the stall works in the browser on any phone. See [mypopup.shop](https://mypopup.shop) for availability.",
        ],
      },
    ],
    links: [{ label: "mypopup.shop", href: "https://mypopup.shop" }],
    live: "popup",
  },
  {
    id: "cashew",
    name: "Cashew",
    icon: "/icons/cashew.png",
    accent: "#283f44",
    accentDark: "#14272b",
    scheme: "dark",
    glow: "#f2b441",
    tagline: "Every credit card bill and due date in one place.",
    tags: ["Swift", "Core Data", "CloudKit", "Combine", "WidgetKit", "Tuist"],
    body: [
      "A credit card tracker for people with several cards. It shows each card's bill date, due date and statement in one place, and reminds you before you have to pay.",
      "No bank login and no sign-up. Your data stays on your phone and in your own iCloud.",
    ],
    facts: [
      SOLO,
      { label: "Released", value: "June 2025, on the App Store" },
      { label: "Price", value: "Free, with no ads" },
      { label: "Privacy", value: "Collects no data" },
    ],
    highlights: [
      "Every card's balance, due date and statement in one place",
      "Reminders when a bill arrives, when it's due and when it's late",
      "Widgets for the home and lock screens",
      "No bank login: your data stays on your phone and in your iCloud",
    ],
    article: [
      {
        title: "What",
        body: [
          "Add your cards once. Cashew shows what's due, when, and what you've paid, with monthly totals for each card.",
        ],
      },
      {
        title: "Why",
        body: [
          "You shouldn't need several bank apps to track several cards, or have to give one app access to your accounts. With Cashew you don't.",
        ],
      },
      {
        title: "How",
        body: [
          "The code is split into modules with Tuist. Data is stored with Core Data and synced through iCloud (CloudKit), so it never reaches a server of mine. Combine updates the screens when data changes, and WidgetKit puts the next due date on the home screen.",
        ],
      },
    ],
    links: [{ label: "Privacy policy", href: "/cashew/privacy-policy/" }],
    appStore: "https://apps.apple.com/in/app/cashew-credit-card-tracker/id6746769434",
    screens: {
      scheme: "light",
      light: ["/screens/cashew-1.jpg", "/screens/cashew-2.jpg", "/screens/cashew-3.jpg", "/screens/cashew-4.jpg"],
      captions: [
        "One card: bill date, due date and statements.",
        "All statements, unpaid ones first.",
        "Monthly spending for each card.",
        "Reminders when a bill arrives, when it's due and when it's late.",
      ],
    },
  },
  {
    id: "ticker",
    name: "Ticker",
    icon: "/icons/ticker.png",
    accent: "#fff3e4",
    accentDark: "#2a1c10",
    scheme: "light",
    glow: "#f76d1f",
    tagline: "Alarms for the schedules the Clock app can't do.",
    tags: ["SwiftUI", "Widgets", "iOS 26"],
    body: [
      "An alarm app for people who swipe reminders away. Set an alarm for any rhythm, such as every four days, every other week or the 3rd of each month, and group them into collections like bills, medication and birthdays.",
      "Your day is shown on a clock face, so you can see what's coming at a glance.",
    ],
    facts: [
      SOLO,
      { label: "Released", value: "October 2025, on the App Store" },
      { label: "Price", value: "Free, with a Pro subscription" },
      { label: "Needs", value: "iOS 26 or later" },
    ],
    highlights: [
      "Your day on a clock face",
      "Any rhythm: every 5 minutes, every 3 days, monthly on the 3rd",
      "Collections keep bills, medication and birthdays apart",
      "Rings until you deal with it",
    ],
    article: [
      {
        title: "What",
        body: [
          "Ticker is an alarm app for schedules with a rhythm: a credit card payment every other week, medication every four hours, a birthday once a year.",
        ],
      },
      {
        title: "Why",
        body: [
          "A notification is easy to swipe away, and the Clock app only repeats by weekday. Ticker is for the things in between, and it doesn't stop until you've dealt with them.",
        ],
      },
      {
        title: "How",
        body: ["Built in SwiftUI, with interactive widgets that keep the next alarm on the home screen."],
      },
    ],
    links: [{ label: "Privacy policy", href: "/ticker/privacy-policy/" }],
    appStore: "https://apps.apple.com/in/app/ticker-smart-alarms/id6753949420",
    screens: {
      scheme: "light",
      light: ["/screens/ticker-1.jpg", "/screens/ticker-2.jpg", "/screens/ticker-3.jpg"],
      captions: [
        "Today's alarms on a clock face.",
        "Bills, medication and birthdays in separate collections.",
        "Any rhythm: hourly, every few days, every other week.",
      ],
    },
  },
  {
    id: "walnut",
    name: "Walnut",
    icon: "/icons/walnut.png",
    accent: "#27376e",
    accentDark: "#141c3d",
    scheme: "dark",
    tagline: "Medical records, prescriptions and reminders in one place.",
    tags: ["SwiftUI", "SwiftData", "Tuist"],
    body: [
      "A personal health app for staying on top of medication. It reads a prescription from a photo, sets the reminders and follow-ups, and keeps test results and health readings alongside.",
    ],
    facts: [SOLO, { label: "Status", value: "Not on the App Store" }],
    highlights: [
      "Reads your medicines from a photo of a prescription",
      "Medication reminders and follow-up appointments",
      "Tracks blood pressure, blood sugar and weight over time",
    ],
    links: [{ label: "Privacy policy", href: "/walnut/privacy-policy/" }],
  },
  {
    id: "radius",
    name: "Radius",
    icon: "/icons/radius.png",
    // A shade deeper than the icon, so white text on it is easy to read.
    accent: "#213aa3",
    accentDark: "#16235c",
    scheme: "dark",
    tagline: "Senior iOS Engineer, 2023 to 2025",
    tags: ["Swift", "Tuist", "DocuSign API", "MapKit"],
    body: [
      "Radius is a brokerage and community for real estate agents. I set up one modular codebase for its three iPhone apps, with a shared design system and networking layer. Tuist made it faster to build branded versions from that codebase.",
    ],
    facts: [
      { label: "Role", value: "Senior iOS Engineer" },
      { label: "When", value: "February 2023 to July 2025" },
      { label: "Result", value: "40% less time to white-label apps" },
      { label: "Product", value: "2M+ listings" },
    ],
    links: [{ label: "radiusagent.com", href: "https://www.radiusagent.com" }],
  },
  {
    id: "compass",
    name: "Compass",
    icon: "/icons/compass.png",
    accent: "#111111",
    scheme: "dark",
    tagline: "iOS Engineer II, 2022 to 2023",
    tags: ["Swift", "TCA", "Core ML"],
    body: [
      "Compass is a real estate company. I led a Swift modernisation across its 35-engineer iOS team, bringing in The Composable Architecture to standardise how state is managed. Separately, the switch from Branch.io to a native solution reduced annual costs.",
    ],
    facts: [
      { label: "Role", value: "iOS Engineer II" },
      { label: "When", value: "July 2022 to January 2023" },
      { label: "Result", value: "$200K saved annually on Branch.io" },
      { label: "Team", value: "35 iOS engineers" },
    ],
    links: [{ label: "compass.com", href: "https://www.compass.com" }],
  },
  {
    id: "grab",
    name: "Grab",
    icon: "/icons/grab.png",
    accent: "#e2f5e9",
    accentDark: "#0c2618",
    scheme: "light",
    glow: "#00b14f",
    tagline: "iOS Engineer, 2020 to 2022",
    tags: ["Swift", "RIBs", "Risk"],
    body: [
      "Grab is an app for rides, food and payments across Southeast Asia. I designed and shipped risk-management features in its RIBs codebase. The team recovered overdue payments from users who hadn’t paid.",
    ],
    facts: [
      { label: "Role", value: "iOS Engineer" },
      { label: "When", value: "January 2020 to July 2022" },
      { label: "Result", value: "$150K in overdue payments recovered" },
      { label: "Reach", value: "10M+ people reached" },
    ],
    links: [{ label: "grab.com", href: "https://www.grab.com" }],
  },
];

/** Entries that are places I worked rather than things I made: they have a Role and a When. */
export const isRole = (e: AppEntry) => !!e.facts?.some((f) => f.label === "When");

/** The interests widget is built but hidden. Flip to bring it back. */
export const SHOW_INTERESTS = false;

export const INTERESTS: AppEntry = {
  id: "interests",
  name: "Interests",
  // Drawn in code (InterestsWidget), not an image.
  icon: null,
  accent: "#fbf8f4",
  scheme: "light",
  glow: "#ffb08a",
  tagline: "",
  tags: [],
  body: [],
  links: [],
};

export const ALL_ENTRIES: AppEntry[] = [ABOUT, ...(WORK ? [WORK] : []), ...(SHOW_INTERESTS ? [INTERESTS] : []), ...APPS];
