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
    { label: "Education", value: "B.S. Computer Science, University of Arizona, 2019" },
  ],
  highlights: [
    "Popup: an iPhone app, a web dashboard and a backend, built solo",
    "Cashew and Ticker are on the App Store",
    "$200K a year saved at Compass",
    "$150K recovered at Grab, on features that reached 10M+ people",
    "40% less development time at Radius",
  ],
  article: [
    {
      title: "Now",
      body: [
        "I design and ship my own products end to end, from the first commit to the App Store. [Popup](#popup) is the main one: a shop for makers who sell at a stall and online.",
        "[Cashew](#cashew) and [Ticker](#ticker) are on the App Store. [Walnut](#walnut) is open source.",
      ],
    },
    {
      title: "Before",
      body: [
        "[Radius](#radius), Senior iOS Engineer, February 2023 to July 2025. I set up one modular codebase for three apps, with a shared design system and networking layer. Development time fell by 40%.",
        "[Compass](#compass), iOS Engineer II, July 2022 to January 2023. I led a Swift modernisation across a 35-engineer iOS team and moved it onto The Composable Architecture.",
        "[Grab](#grab), iOS Engineer, January 2020 to July 2022. I built risk-management features that reached more than 10 million people.",
      ],
    },
    {
      title: "Toolkit",
      body: [
        "Swift, SwiftUI, UIKit and Combine. The Composable Architecture, RIBs and Tuist modules. Core Data, SwiftData and Core ML. WidgetKit, MapKit and push notifications.",
        "On Popup: Next.js, React and TypeScript on the web, and PostgreSQL with Deno edge functions behind it.",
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
    scheme: "light",
    glow: "#2340e8",
    tagline: "One stock, two shops: the stall and the website.",
    tags: ["Swift 6", "SwiftUI", "Next.js 15", "TypeScript", "PostgreSQL", "Deno"],
    body: [
      "A shop for independent makers in India who sell at a stall and online. The till, the storefront and the back office run on one system, so stock, orders and money agree everywhere.",
      "I built all three parts: the iPhone app, the web dashboard and storefront, and the backend under both.",
    ],
    facts: [
      SOLO,
      { label: "Since", value: "February 2026, now in beta" },
      { label: "Backend", value: "About 250 SQL migrations and 60 edge functions" },
      { label: "Tests", value: "1,800+ database tests gate every change" },
    ],
    highlights: [
      "Three surfaces on one backend: iPhone app, web dashboard, storefront",
      "Sell a piece at the stall and it's gone from the website",
      "Buyers pay the seller directly by UPI, with 0% commission",
      "1,800+ database tests gate every change",
    ],
    article: [
      {
        title: "What",
        body: [
          "Popup is a commerce platform for independent retailers and pop-up sellers. It puts the point of sale, the online storefront and the back office in one system with a single source of truth.",
          "It covers a browser till, Razorpay and UPI payments, settlement reconciliation, GST invoices, inventory and purchases, subscription billing, email and SMS, reviews and CSV import.",
        ],
      },
      {
        title: "Why",
        body: [
          "Small sellers end up with one tool for the stall and another for the website, and the two never agree on stock. Popup keeps one stock for both shops: sell a piece in one place and it's gone from the other.",
        ],
      },
      {
        title: "How",
        body: [
          "Web: Next.js 15, React and TypeScript, with Tailwind, Radix and TanStack. iPhone: Swift 6 and SwiftUI, split into modules with Tuist. Backend: PostgreSQL with row-level security and Deno edge functions.",
          "The database is the source of truth, so it carries the tests: more than 1,800 of them run before any change ships.",
          "The iPhone and web home screens are drawn from the same feed. That is why, on this page, one can open out into the other.",
        ],
      },
      {
        title: "Next",
        body: ["Popup is in beta and free while it is. The iPhone app isn't on the App Store yet."],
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
    scheme: "dark",
    glow: "#f2b441",
    tagline: "What do I owe, and when?",
    tags: ["Swift", "Core Data", "CloudKit", "Combine", "WidgetKit", "Tuist"],
    body: [
      "A credit card tracker for people with several cards. It keeps every card's bill day, due day and statement in one place, and reminds you before anything is due.",
      "There's no bank login and no account. Your data stays on your device and in your own iCloud.",
    ],
    facts: [
      SOLO,
      { label: "Released", value: "June 2025, on the App Store" },
      { label: "Price", value: "Free, with no ads" },
      { label: "Privacy", value: "Collects no data" },
    ],
    highlights: [
      "Every card's balance, due date and statement in one place",
      "Reminders for bill day, due day and overdue",
      "Home and lock screen widgets",
      "No bank login: nothing leaves your device and iCloud",
    ],
    article: [
      {
        title: "What",
        body: [
          "Cashew tracks credit card bills. Add your cards once and it shows what's due, when, and what you've already paid, with monthly totals split by card.",
        ],
      },
      {
        title: "Why",
        body: [
          "Keeping track of several credit cards shouldn't mean several bank apps, or handing one app the keys to your accounts. Cashew asks for neither.",
        ],
      },
      {
        title: "How",
        body: [
          "The code is split into modules with Tuist. Data lives in Core Data and syncs through CloudKit, so it never touches a server of mine. Combine keeps the screens in step with the data, and WidgetKit puts the next due date on the home screen.",
        ],
      },
    ],
    links: [{ label: "Privacy policy", href: "/cashew/privacy-policy/" }],
    appStore: "https://apps.apple.com/in/app/cashew-credit-card-tracker/id6746769434",
    screens: {
      scheme: "light",
      light: ["/screens/cashew-1.jpg", "/screens/cashew-2.jpg", "/screens/cashew-3.jpg", "/screens/cashew-4.jpg"],
      captions: [
        "One card: its bill day, due day and statements.",
        "Every statement, with what's unpaid first.",
        "Spending by month, split by card.",
        "Reminders for bill day, due day and overdue.",
      ],
    },
  },
  {
    id: "ticker",
    name: "Ticker",
    icon: "/icons/ticker.png",
    accent: "#fff3e4",
    scheme: "light",
    glow: "#f76d1f",
    tagline: "Alarms for the schedules the Clock app can't do.",
    tags: ["SwiftUI", "Widgets", "iOS 26"],
    body: [
      "An alarm app for people who swipe reminders away. Set an alarm for any rhythm, such as every four days, every other week or the 3rd of each month, and group them into collections like bills, medication and birthdays.",
      "Your day is drawn on a clock face, so you see what's coming instead of reading a list.",
    ],
    facts: [
      SOLO,
      { label: "Released", value: "November 2025, on the App Store" },
      { label: "Needs", value: "iOS 26" },
    ],
    highlights: [
      "Your day mapped on an analogue clock face",
      "Any rhythm: every 5 minutes, every 3 days, monthly on the 3rd",
      "Collections keep bills, medication and birthdays apart",
      "Keeps ringing until you act",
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
        "Today, drawn on a clock face.",
        "Collections keep bills, medication and birthdays apart.",
        "Any rhythm: hourly, every few days, every other week.",
      ],
    },
  },
  {
    id: "walnut",
    name: "Walnut",
    icon: "/icons/walnut.png",
    accent: "#27376e",
    scheme: "dark",
    tagline: "Medical records, prescriptions and reminders in one place.",
    tags: ["SwiftUI", "SwiftData", "Tuist"],
    body: [
      "A personal health app for staying on top of medication. It reads a prescription from a photo, sets the reminders and follow-ups, and keeps test results and health readings alongside.",
    ],
    facts: [SOLO, { label: "Status", value: "Open source, not on the App Store" }],
    highlights: [
      "Reads medication details from a photo of a prescription",
      "Medication reminders and follow-up appointments",
      "Tracks blood pressure, blood sugar and weight over time",
    ],
    links: [
      { label: "Source on GitHub", href: "https://github.com/mayankgandhi/Walnut" },
      { label: "Privacy policy", href: "/walnut/privacy-policy/" },
    ],
  },
  {
    id: "radius",
    name: "Radius",
    icon: "/icons/radius.png",
    // A shade deeper than the icon, so white text on it is easy to read.
    accent: "#213aa3",
    scheme: "dark",
    tagline: "Senior iOS Engineer, 2023 to 2025.",
    tags: ["Tuist", "DocuSign API", "MapKit", "Performance", "Mentorship"],
    body: [
      "Radius is a brokerage and community for real estate agents. I set up one modular codebase for its three iPhone apps, with a shared design system and networking layer.",
    ],
    facts: [
      { label: "Role", value: "Senior iOS Engineer" },
      { label: "When", value: "February 2023 to July 2025" },
      { label: "Result", value: "40% less development time" },
      { label: "Scale", value: "2M+ listings" },
    ],
    links: [{ label: "radiusagent.com", href: "https://www.radiusagent.com" }],
  },
  {
    id: "compass",
    name: "Compass",
    icon: "/icons/compass.png",
    accent: "#111111",
    scheme: "dark",
    tagline: "iOS Engineer II, 2022 to 2023.",
    tags: ["TCA", "Core ML", "Swift", "Architecture"],
    body: [
      "Compass is a real estate company. I led a Swift modernisation across its 35-engineer iOS team, moving it onto The Composable Architecture so every screen manages state the same way.",
    ],
    facts: [
      { label: "Role", value: "iOS Engineer II" },
      { label: "When", value: "July 2022 to January 2023" },
      { label: "Result", value: "$200K a year saved" },
      { label: "Team", value: "35 iOS engineers" },
    ],
    links: [{ label: "compass.com", href: "https://www.compass.com" }],
  },
  {
    id: "grab",
    name: "Grab",
    icon: "/icons/grab.png",
    accent: "#e2f5e9",
    scheme: "light",
    glow: "#00b14f",
    tagline: "iOS Engineer, 2020 to 2022.",
    tags: ["RIBs", "Risk", "Scale", "Documentation"],
    body: [
      "Grab is Southeast Asia's everyday app for rides, food and payments. I designed and shipped risk-management features inside its large RIBs codebase, and wrote engineering documentation for the teams around it.",
    ],
    facts: [
      { label: "Role", value: "iOS Engineer" },
      { label: "When", value: "January 2020 to July 2022" },
      { label: "Result", value: "$150K recovered" },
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
