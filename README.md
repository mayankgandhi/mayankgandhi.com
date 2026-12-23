# mayankgandhi.com

My site, as an iPhone. The home screen holds the things I've built and the places I've worked. Open one and the phone shows it, with the story beside it. Popup's iPhone app can be pulled wider until it becomes its web dashboard.

Built on [Jon Willington's iPhone template](https://github.com/jonwillington/jonwill), used under its MIT licence. The phone, lock screen, Spotlight, menus and page layout are his. The content, the intro beside the phone, the role cards, the home-screen widgets, the static pages and the Popup screen that changes shape are mine.

## Run it

```bash
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. It is plain static files: no server code.

## Change what it says

Everything a visitor reads is in two files.

| File | What it holds |
| --- | --- |
| `src/content/site.ts` | Who I am: name, role, the intro beside the phone, the About text, email, links, city |
| `src/content/apps.ts` | One entry per icon: name, tagline, tags, text, key facts, links, screens, and the longer article |

`src/content/types.ts` lists every field an entry can have.

### Add screens to an app

Screenshots from the iOS Simulator are already the right shape. Resize them to 804×1748, put them in `public/screens/` and list them in the entry's `screens.light`, with one caption each. An entry with no screens shows its icon and tagline on the phone instead.

Cashew's and Ticker's screens are cropped from their App Store screenshots, so the bottom of each one fades out. Replace them with full simulator captures when you have them.

### A place you worked

Give the entry a `facts` list with a `Role`, a `When`, and one or two rows whose value starts with a figure, such as `"40% less development time"`. The phone then shows a card with the role, the dates and the figures in large type, and the icon joins the Experience widget on the home screen.

### Add an app

Add an entry to `APPS` in `src/content/apps.ts` and a 512px icon in `public/icons/`. Use the icon's background colour as `accent`, and set `scheme` to `"dark"` if that colour needs light text. Then re-render the link-preview cards (below).

## The Popup screen

Popup isn't shown as screenshots. `src/popup/` draws its home screen live, so it can be any width between an iPhone and a browser window.

| File | What it does |
| --- | --- |
| `scene.ts` | Every piece of the screen, with its place on the phone and its place on the web, and the maths that moves it between the two |
| `PopupLive.tsx` | The three places it appears: inside the phone, the phone that widens on desktop, and the card with a switch on phones |
| `scene.css`, `icons.ts` | Its styles and icons |

The layout, colours, type and navigation follow Popup's own code. The shop, orders and numbers in it are made up, and the page says so.

## Link-preview cards

The cards that WhatsApp, LinkedIn and Slack show for a shared link are in `public/og/`: one for the site and one per app. After changing an app's name, tagline, icon or first screen, re-render them (needs Chrome):

```bash
node scripts/render-og.mjs
```

## Images

This version of the site was committed through a connection that could only send text. So every image (the phone, app icons, screens, the map, the link-preview cards) is stored as base64 text in `packed-assets/`, and `scripts/unpack-assets.mjs` writes them into `public/` before every `npm run dev` and `npm run build`. It works as it is, including on Cloudflare.

To turn them into ordinary files and drop that step:

```bash
npm run assets:unpack
git add public && git rm -r -q packed-assets && git commit -m "Unpack images"
```

Then delete `scripts/unpack-assets.mjs` and the `predev`, `prebuild` and `assets:unpack` lines in `package.json`.

## Deploy

Cloudflare Pages, as a static site.

| Setting | Value |
| --- | --- |
| Build command | `npm run build` |
| Output directory | `dist` |

Or from your machine: `npm run deploy`.

### Addresses that must keep working

The App Store listings link to these, so they are kept exactly:

| Address | What answers |
| --- | --- |
| `/cashew`, `/ticker`, `/walnut` | The site, opened on that app, with that app's link preview |
| `/cashew/privacy-policy`, `/ticker/privacy-policy`, `/walnut/privacy-policy`, `/onelist/privacy-policy` | Static pages in `public/`, with the same wording as before |
| `/<app>/terms` | Redirects to Apple's standard licence (`public/_redirects`) |
| `/onelist` | Redirects to the home page |

The build also writes a page per app, `sitemap.xml` and `robots.txt` (see `vite.config.ts`).

## Analytics

Off. To turn Google Analytics on, put a measurement ID in `googleAnalytics` in `src/content/site.ts`. The events the site sends are listed in `src/lib/analytics.ts`.

## Licence and credits

The code is MIT: see [LICENSE](LICENSE). Images, icons, screenshots and copy are not covered: see [NOTICE.md](NOTICE.md).
