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

All data and text live in a small JSON database. The JavaScript only loads, joins and displays it.

```
src/
  data/
    tables/             One JSON file per table: an array of rows (objects)
    model.json          The data model: one row per column of every table
    db.js               Loads the tables
    places.js           Governorates and cazas in the page's language
    figures.js          Dashboard cards in the page's language
  i18n.js               Language from the address, t('key', params) and localize(row, column)
  main.jsx              Starts React, sets the page language and direction
  App.jsx               The three pages and which one is visible
  utils/officers.js     Joins officer rows with their rank, caza and languages; lookups
  utils/dates.js        Date calculations and formatting
  hooks/                Address-based navigation, measuring, focus
  styles/               Colours (light only), base elements and shared classes
  components/           dashboard/, map/, timeline/, roster/, profile/, shared/
scripts/
  check-data.mjs        Checks every table against the model (runs before each build)
```

Each component keeps its CSS in a file of the same name next to it.

## Data model

Every file in `src/data/tables/` is one table. It is an array of objects, and each object is one row.
Every row has every column of its table, with `null` where there is no value. Column names are
`snake_case`. A translated value has one column per language: `name_en` and `name_ar`.

```mermaid
erDiagram
  governorates ||--o{ cazas : "governorate_id"
  cazas ||--o{ officers : "caza_id"
  posts ||--o{ officers : "post_id"
  ranks ||--o{ officers : "rank_id"
  officers ||--o{ officer_languages : "officer_id"
  languages ||--o{ officer_languages : "language_id"
  officers |o--o{ cards : "opens_officer_id"
  governorates |o--o{ cards : "opens_governorate_id"
  cazas |o--o{ cards : "opens_caza_id"
```

| Table | Primary key | One row is |
| --- | --- | --- |
| `officers` | `id` | One officer in one post (Toufic Salem has two rows) |
| `officer_languages` | `officer_id` + `language_id` | One language spoken by one officer |
| `posts` | `id` | Army commander or chief of staff |
| `ranks` | `id` | A military rank |
| `languages` | `id` | A spoken language |
| `cazas` | `id` | A caza, with its map outline |
| `governorates` | `id` | A governorate, with its colour and map label position |
| `cards` | `id` | A dashboard card (`card_group`: `page_link`, `key_figure` or `story`) |
| `translations` | `key` + `plural_form` | One interface text, in English and Arabic |
| `settings` | `key` | One setting (`key`, `value`, `description`) |

Every column's type, whether it is required, what it references and what it means are listed in
[`src/data/model.json`](src/data/model.json). The types are `string`, `number`, `integer`, `date`
(`YYYY-MM-DD`), `color` (`#rrggbb`) and `enum:a,b,c`.

**Translations:** a text may contain `{placeholders}`. A text that depends on a number has one row
per plural form: an exact form such as `=0`, then `one`, `two`, `few`, `many` (Arabic uses all four),
and always `other`. A language that does not use a form has `null` in that row. Notes under the map
are the keys `mapNotes.all`, `mapNotes.caza:<id>`, `mapNotes.governorate:<id>` and `mapNotes.default`.

**Checking:** `npm run check-data` reports any unknown or missing column, wrong type, missing required
value, duplicate primary key, or foreign key without a matching row. The build runs it first and stops
if the data is wrong.

## Common changes

- **Add or correct an officer:** add or edit a row in `officers.json`, and add the officer's languages
  to `officer_languages.json`. The map, timeline, roster and profiles update by themselves. The numbers
  in `cards.json` and the map notes in `translations.json` are written by hand, so check them too.
- **Officers still serving:** their time is counted up to the `counted_until` row of `settings.json`.
- **Wording:** edit `translations.json`, filling in both the `en` and `ar` columns.
- **New column or table:** add it to the table's rows and describe it in `model.json`.
- **Colours:** edit `src/styles/tokens.css`.

## Page addresses

Every address starts with its language: `/en/` or `/ar/` (Arabic, right to left). `/` opens `/en/`.
The link in the top bar switches language and keeps the open page.

After the language come `#timeline`, `#roster`, `#portraits` (roster as cards) and `#table` (roster as a
table), for example `/ar/#timeline`.

`vercel.json` serves the app at `/en/` and `/ar/` and sends `/` to `/en/`. On another host, make both
paths serve `index.html`.
