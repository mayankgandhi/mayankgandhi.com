// Link previews: the <title>, description and Open Graph / Twitter tags for a page.
// Used at build time (vite.config.ts) for the site's own page and for one page per app,
// so a shared link to an app previews as that app.
import { APPS as ALL_FOR_FALLBACK } from "./apps";
import { SITE } from "./site";
import type { AppEntry } from "./types";

export type Meta = { title: string; description: string; url: string; image: string };

/** Where the site lives. `origin` serves /public files; app pages are `${origin}${page}/<id>`. */
export type Where = { origin: string; page: string };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
/** Copy can carry [text](url) links; previews want the plain words. */
const plain = (s: string) => s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, "$1");

export const siteMeta = ({ origin, page }: Where): Meta => ({
  title: `${SITE.name} · ${SITE.role}`,
  description: SITE.description,
  url: `${origin}${page || "/"}`,
  image: `${origin}/og/default.jpg`,
});

export const entryMeta = (entry: AppEntry, { origin, page }: Where): Meta => ({
  title: entry.id === "about" ? SITE.name : `${entry.name} · ${SITE.name}`,
  description: plain(entry.tagline || entry.body[0] || SITE.description),
  url: `${origin}${page}/${entry.id}`,
  image: `${origin}/og/${entry.id}.jpg`,
});

/** The tags, between markers so the build can swap them for an app's. */
export const metaTags = (m: Meta) =>
  [
    "<!-- meta -->",
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<link rel="canonical" href="${esc(m.url)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(SITE.name)}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${esc(m.url)}" />`,
    `<meta property="og:image" content="${esc(m.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(m.image)}" />`,
    "<!-- /meta -->",
  ].join("\n    ");

export const META_BLOCK = /<!-- meta -->[\s\S]*?<!-- \/meta -->/;

/** Who this is, as schema.org data, so a search for the name shows the right person. */
export const personSchema = ({ origin, page }: Where) => ({
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  url: `${origin}${page || "/"}`,
  image: `${origin}${SITE.photo}`,
  description: SITE.description,
  jobTitle: "Software engineer",
  address: { "@type": "PostalAddress", addressLocality: SITE.city.name, addressCountry: SITE.city.country.code },
  sameAs: [SITE.linkedin.url, ...(SITE.github ? [SITE.github] : [])],
});

/**
 * The site as plain HTML, for anything that doesn't run JavaScript: the same words, as a
 * short page with a link to each app.
 */
export function fallback({ page }: Where) {
  const apps = ALL_FOR_FALLBACK.map(
    (e) => `<li><a href="${esc(`${page}/${e.id}`)}">${esc(e.name)}</a>: ${esc(plain(e.tagline))}</li>`,
  ).join("");
  return `<noscript>
      <main style="max-width:40rem;margin:3rem auto;padding:0 1.25rem;color:#f2f2f2;font:16px/1.6 system-ui,sans-serif">
        <h1>${esc(SITE.name)}</h1>
        <p>${esc(SITE.about.tagline)}</p>
        ${SITE.about.body.map((p) => `<p>${esc(plain(p))}</p>`).join("")}
        <h2>Work</h2>
        <ul>${apps}</ul>
        <p><a style="color:inherit" href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a> · <a style="color:inherit" href="${esc(SITE.linkedin.url)}">LinkedIn</a>${
          SITE.github ? ` · <a style="color:inherit" href="${esc(SITE.github)}">GitHub</a>` : ""
        }</p>
        <p>This site is an interactive iPhone, which needs JavaScript. Turn it on to try it.</p>
      </main>
    </noscript>`;
}
