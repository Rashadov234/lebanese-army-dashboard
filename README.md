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

All data and text are JSON files. The JavaScript only loads, combines and displays them.

```
src/
  data/                 The content (JSON), and the modules that load it
    officers.json       Source, the "counted until" date, and one record per officer
    places.json         Governorates (name, text colour, map label position) and cazas (outline)
    terms.json          Posts, ranks and languages, by id
    figures.json        Dashboard cards and their accent colours
  locales/
    en.json             Every interface text in English
    ar.json             The same keys in Arabic
  i18n.js               Language from the address, t('key', params) and localize()
  main.jsx              Starts React, sets the page language and direction
  App.jsx               The three pages and which one is visible
  utils/officers.js     Values worked out from the records, and lookups
  utils/dates.js        Date calculations and formatting
  hooks/                Address-based navigation, measuring, focus
  styles/               Colours (light only), base elements and shared classes
  components/           dashboard/, map/, timeline/, roster/, profile/, shared/
```

Each component keeps its CSS in a file of the same name next to it.

## How the data is written

- **Translated values** are objects with one entry per language: `{ "en": "Tyre", "ar": "صور" }`.
- **Links between files use ids:** an officer's `caza` is a caza `id` in `places.json` (`"chouf"`),
  and the caza's `governorate` is a key of `governorates`. `rank` and `languages` are keys in `terms.json`.
- **Officer fields:** `post` is `"commander"` or `"chief"`, and `endDate` is `null` while still serving.
  `mapPosition` is the birthplace, in the same coordinates as the caza outlines. `armyPage` is the
  end of the profile address: it is added to `source.profileUrlBase`. `degrees` and `registeredIn`
  are present only when the army publishes them. Records are listed in the order the officers took
  their post.
- **Locale text** may contain `{placeholders}`. A text that depends on a number is an object of plural
  forms: an exact form such as `"=0"`, then `"one"`, `"two"`, `"few"`, `"many"` (Arabic uses all
  four), and always `"other"`.
- **Map notes** (`mapNotes` in the locales) are shown under the map: `"all"` for the whole country,
  `"caza:<id>"` or `"governorate:<id>"` for one place, and `"default"` otherwise.

## Common changes

- **Add or correct an officer:** edit `src/data/officers.json`. The map, timeline, roster and profiles
  update by themselves. The numbers in `src/data/figures.json` and the map notes in the locales are
  written by hand, so check them too.
- **Officers still serving:** their time is counted up to `countedUntil` in `officers.json`.
- **Wording:** edit `src/locales/en.json` and `src/locales/ar.json`, keeping the same keys in both.
- **Colours:** edit `src/styles/tokens.css`.

## Page addresses

Every address starts with its language: `/en/` or `/ar/` (Arabic, right to left). `/` opens `/en/`.
The link in the top bar switches language and keeps the open page.

After the language come `#timeline`, `#roster`, `#portraits` (roster as cards) and `#table` (roster as a
table), for example `/ar/#timeline`.

`vercel.json` serves the app at `/en/` and `/ar/` and sends `/` to `/en/`. On another host, make both
paths serve `index.html`.
