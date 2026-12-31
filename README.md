# Commanders and Chiefs of Staff of the Lebanese Army

An interactive dashboard of the thirty officers who have commanded the Lebanese Army or headed its
general staff since 1945. Built with React and Vite. There is no backend and nothing to configure.

## Run it on your computer

You need [Node.js](https://nodejs.org) 22.12 or newer.

1. Open this folder in VS Code (**File > Open Folder**).
2. Open a terminal (**Terminal > New Terminal**) and run:

```bash
npm install
npm run dev
```

3. Open the address it prints, usually http://localhost:5173. The page updates as you save files.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Starts the development server                 |
| `npm run build`   | Creates the production version in `dist/`     |
| `npm run preview` | Serves `dist/`, to check it before deploying  |

## Deploy to Vercel

**From GitHub:** push this folder to a repository, then on vercel.com choose **Add New > Project** and
import it. Vercel recognises Vite, so keep the default settings and press **Deploy**.

**From the terminal:** run `npx vercel` in this folder and accept the defaults, then
`npx vercel --prod` to publish.

## Where things are

```
src/
  main.jsx            Starts React, sets the page language and direction
  i18n.js             Language from the address, and all interface text in English and Arabic
  App.jsx             The three pages and which one is visible
  data/
    officers.js       The published record of each officer
    places.js         Governorates, and cazas with their map outlines
    figures.js        Text of the dashboard cards
  utils/
    officers.js       Values worked out from the records, and lookups
    dates.js          Date calculations and formatting
  hooks/              Address-based navigation, measuring, focus
  styles/
    tokens.css        Colours (light only)
    global.css        Base elements and shared classes (.card, .pill)
  components/
    dashboard/        First page: title, key figures, story figures
    map/              Birthplace map and the list beside it
    timeline/         "Time served" page
    roster/           "The full roster" page: filters, cards, table
    profile/          Officer profile window
    shared/           Pieces used by several pages
```

Each component keeps its CSS in a file of the same name next to it.

## Common changes

- **Add or correct an officer:** edit `src/data/officers.js`. The map, timeline, roster and profiles
  update by themselves. The numbers written in `src/data/figures.js` and the map notes in
  `OriginSection.jsx` are plain text, so check them too.
- **Officers still serving:** their time is counted up to `COUNTED_UNTIL` in `src/utils/officers.js`.
- **Colours:** edit `src/styles/tokens.css`.
- **Wording:** interface text is in `src/i18n.js` (`EN` and `AR`). Card text is in `src/data/figures.js`,
  written as `pick('English', 'العربية')`. Arabic ranks and languages are in `src/utils/officers.js`, and
  Arabic caza names in `src/data/places.js`.

## Page addresses

Every address starts with its language: `/en/` or `/ar/` (Arabic, right to left). `/` opens `/en/`.
The link in the top bar switches language and keeps the open page.

After the language come `#timeline`, `#roster`, `#portraits` (roster as cards) and `#table` (roster as a
table), for example `/ar/#timeline`.

`vercel.json` serves the app at `/en/` and `/ar/` and sends `/` to `/en/`. On another host, make both
paths serve `index.html`.
