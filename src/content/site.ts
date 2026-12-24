// Who this site is for. Everything personal that isn't an app lives in this file;
// the apps are in content/apps.ts.

export const SITE = {
  name: "Mayank Gandhi",
  firstName: "Mayank",
  /** Shown on the phone's contact card and in the vCard it shares. */
  role: "Builder",
  /** An employer to show beside the role, or null for none. */
  company: null as { name: string; url: string } | null,
  /** What the page says before any app is open: the pitch, in one breath. */
  intro: {
    heading: "I build whole products on my own.",
    body: "Web, iPhone and backend. This page is my phone: open an app to see what I built and how.",
    /** The same pitch as the first notification on the lock screen, which is all a phone visitor sees at first. */
    notification: "I build whole products on my own: web, iPhone and backend.",
    /** The app the main button opens. */
    start: "popup",
  },
  /** The About page's words: the line under the name, and the paragraphs below it. */
  about: {
    tagline: "Builder. I make products for iPhone and the web.",
    body: [
      "I design and build products from the first screen to the backend. My biggest project is Popup, which brings stall billing, an online shop and stock management into one system.",
      "Before Popup, I worked on iOS teams at Grab, Compass and Radius.",
    ],
  },
  /** The Experience widget on the home screen: one figure, and what it counts. */
  experience: { figure: "7+ years", label: "of software engineering experience" },
  /** The one-line summary link previews show (Open Graph, search results). */
  description:
    "Mayank Gandhi builds whole products on his own, across web, mobile and backend. This site is his iPhone: open an app to see the work.",
  email: "mayankgandhi50@gmail.com",
  /** Shown as the domain in links and the lock-screen notification. */
  domain: "mayankgandhi.com",
  /** The photo for the Find My widget and the About page: square, ~360px, in /public. */
  photo: "/me.jpg",
  linkedin: {
    url: "https://www.linkedin.com/in/mayankgandhi98/",
    label: "linkedin.com/in/mayankgandhi98",
  },
  /** Google Analytics 4 measurement ID. Only loaded in production builds; null to turn it off. */
  googleAnalytics: null as string | null,
  /** Your GitHub profile, shown in the dock. Set to null to hide it. */
  github: "https://github.com/mayankgandhi" as string | null,
  /** This site's own code, offered from the GitHub icon in the dock. */
  source: "https://github.com/mayankgandhi/mayankgandhi.com",
  /** The template this site is built on. Please keep the credit. */
  template: { name: "Jon Willington", url: "https://github.com/jonwillington/jonwill" },
  /** Call and FaceTime on the phone's contact card show this polite "no" instead. Null to skip it. */
  whatsapp: {
    title: "No calls, sorry",
    message: "My number stays off the internet. Send me an email and I'll get back to you.",
  } as { title: string; message: string } | null,
  /**
   * Where you are. Drives the phone's clock, the "Auto" dark mode (sunset here),
   * and the Find My widget.
   */
  city: {
    name: "Bengaluru",
    /** The country, and its ISO code for the little chip on the contact card. */
    country: { name: "India", code: "IN" },
    timeZone: "Asia/Kolkata",
    lat: 12.97,
    lon: 77.59,
    /** Static map renders, 1092×510, light and dark (see README: "Your map"). */
    map: { light: "/bengaluru-map.jpg", dark: "/bengaluru-map-dark.jpg" },
    /** Where the photo pin sits on the map, as percentages of the widget. */
    pin: { left: "62%", top: "56%" },
  },
};

/** The display name for an entry: the About entry is you. */
export const entryName = (e: { id: string; name: string }) => (e.id === "about" ? SITE.name : e.name);
