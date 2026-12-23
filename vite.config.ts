import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

import { ALL_ENTRIES } from "./src/content/apps";
import { META_BLOCK, entryMeta, fallback, metaTags, personSchema, siteMeta, type Where } from "./src/content/meta";
import { SITE } from "./src/content/site";

const FONT_FILE = /\.(woff2?|otf|ttf)$/i;

/**
 * Dev only: GET /__fonts lists the font files in public/fonts/<Family>/ so the
 * font picker (src/dev/FontPicker.tsx) can try them on the page. Never in builds.
 */
function fontManifest(): Plugin {
  return {
    name: "font-manifest",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__fonts", (_req, res) => {
        const root = join(server.config.root, "public/fonts");
        const families: { family: string; files: string[] }[] = [];
        try {
          for (const dir of readdirSync(root)) {
            const path = join(root, dir);
            if (!statSync(path).isDirectory()) continue;
            const files = walk(path)
              .filter((f) => FONT_FILE.test(f))
              .map((f) => `/fonts/${f.slice(root.length + 1)}`);
            if (files.length) families.push({ family: dir, files });
          }
        } catch {
          // No public/fonts yet.
        }
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify(families));
      });
    },
  };
}

/**
 * Where the site is served: by default your domain, from the root. The GitHub Pages
 * workflow points SITE_URL at the repo's Pages URL instead.
 */
const where: Where = { origin: process.env.SITE_URL || `https://${SITE.domain}`, page: process.env.PAGE_PATH ?? "" };

/**
 * Writes into index.html, from content/: the title and link-preview tags, who this is in
 * a form search engines read, and a plain-text version of the site for anything that
 * doesn't run JavaScript.
 */
function linkPreviews(): Plugin {
  return {
    name: "link-previews",
    transformIndexHtml: (html) =>
      html
        .replace(META_BLOCK, metaTags(siteMeta(where)))
        .replace("<!-- schema -->", `<script type="application/ld+json">${JSON.stringify(personSchema(where))}</script>`)
        .replace("<!-- fallback -->", fallback(where)),
  };
}

/**
 * After the build: a page per app (dist/<id>/index.html), the same site with that app's own
 * title and link-preview tags. A shared link to /cashew then previews as Cashew, and the
 * page opens it. Plain files, so it works on any static host with no server code.
 * Also writes sitemap.xml and robots.txt.
 */
function appPages(): Plugin {
  let out = "dist";
  return {
    name: "app-pages",
    apply: "build",
    configResolved(config) {
      out = join(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = readFileSync(join(out, "index.html"), "utf8");
      for (const entry of ALL_ENTRIES) {
        mkdirSync(join(out, entry.id), { recursive: true });
        writeFileSync(join(out, entry.id, "index.html"), index.replace(META_BLOCK, metaTags(entryMeta(entry, where))));
      }
      const urls = [
        `${where.origin}${where.page || "/"}`,
        ...ALL_ENTRIES.map((e) => `${where.origin}${where.page}/${e.id}`),
        ...LEGAL.map((path) => `${where.origin}${path}`),
      ];
      writeFileSync(
        join(out, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${u}</loc></url>`)
          .join("\n")}\n</urlset>\n`,
      );
      writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${where.origin}/sitemap.xml\n`);
    },
  };
}

/** The static pages in /public that belong in the sitemap. */
const LEGAL = ["/cashew/privacy-policy/", "/ticker/privacy-policy/", "/walnut/privacy-policy/", "/onelist/privacy-policy/"];

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

export default defineConfig({
  // Served from the root (Cloudflare Pages) unless told otherwise: GitHub Pages sets
  // BASE_PATH=/<repo>/ (see .github/workflows/pages.yml in the template).
  base: process.env.BASE_PATH || "/",
  // Stamped on /public file URLs (lib/asset.ts) so replaced images aren't served from cache.
  define: { __BUILD__: JSON.stringify(Date.now().toString(36)) },
  plugins: [react(), tailwindcss(), fontManifest(), linkPreviews(), appPages()],
});
