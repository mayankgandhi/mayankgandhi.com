# Phone portfolio (home page)

Mayank Gandhi's portfolio as an iPhone. Each app icon opens a real or placeholder screen on the phone, with the story beside it. Popup's iPhone app can be dragged wider until it becomes its web dashboard.

Plain HTML, CSS and JavaScript in `public/phone`, with no build step of its own.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000. A rule in `next.config.js` serves `public/phone/index.html` at `/`. Every other page is unchanged, and the previous home page is still in `src/app/(home)`.

## Edit it

Everything you are likely to change is in `public/phone/js/content.js`.

- **Screenshots:** put the image in `public/phone/assets/` and its path (`/phone/assets/name.png`) in that screen's `src`. The placeholder disappears.
- **Missing copy:** replace each `need('...')` with the real text.
- **Phone number:** set `CONTACT.phone`. Until then, Call shows as unfinished.
- **Another app:** add an entry to `APPS`, plus its page colours at the top of `public/phone/css/styles.css`. The home screen fits four icons in a row; a fifth needs a second row in `public/phone/js/main.js`.

## Still needed

- [ ] Five Cashew screenshots
- [ ] Three Grab screenshots (publicly released screens only)
- [ ] Grab: one decision on the risk work, and what it cost
- [ ] Cashew: one number
- [ ] Phone number, or a WhatsApp or booking link
- [ ] Confirm Popup's start date (February 2026 comes from the repo's first commit)

## Files

| File | What it holds |
|---|---|
| `public/phone/index.html` | Page structure |
| `public/phone/css/styles.css` | All styles, including page colours per app |
| `public/phone/js/content.js` | Copy, links and screenshots |
| `public/phone/js/icons.js` | Lucide icons |
| `public/phone/js/main.js` | Popup's two layouts, the drag, opening and closing apps, routing |
| `public/phone/assets/` | App icons |

## Links

`#popup`, `#popup/web`, `#cashew` and `#grab` open those views directly.

## Notes

- The shop, orders and sales in the Popup screens are made up. The screens are redrawn from the app's code, not screenshots.
- The Cashew and Grab icons come from their App Store listings. The Grab name and logo belong to Grab.
