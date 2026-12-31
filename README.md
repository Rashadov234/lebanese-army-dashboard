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
  main.jsx            Starts React and loads the global styles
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
    tokens.css        Colours, for light and dark mode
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

## Page addresses

`#timeline`, `#roster`, `#portraits` (roster as cards) and `#table` (roster as a table).
