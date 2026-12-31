/**
 * Checks every table in src/data/tables against the data model in src/data/model.json:
 * no missing or unknown columns, values of the right type, required values present,
 * primary keys unique, and foreign keys pointing at existing rows.
 *
 * Run with `npm run check-data`. It also runs before every build.
 */
import { readFileSync } from 'node:fs';

const DATA = new URL('../src/data/', import.meta.url);
const readJson = (path) => JSON.parse(readFileSync(new URL(path, DATA), 'utf8'));

const model = readJson('model.json');
const tableNames = [...new Set(model.map((column) => column.table))];
const tables = Object.fromEntries(tableNames.map((name) => [name, readJson(`tables/${name}.json`)]));
const errors = [];

const TYPE_CHECKS = {
  string: (value) => typeof value === 'string' && value.trim() !== '',
  number: (value) => typeof value === 'number' && Number.isFinite(value),
  integer: (value) => Number.isInteger(value),
  date: (value) => /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value)),
  color: (value) => /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(value),
};

function isValid(type, value) {
  if (type.startsWith('enum:')) return type.slice(5).split(',').includes(value);
  return TYPE_CHECKS[type](value);
}

for (const name of tableNames) {
  const columns = model.filter((column) => column.table === name);
  const columnNames = columns.map((column) => column.column);
  const rows = tables[name];

  if (!Array.isArray(rows)) {
    errors.push(`${name}: the file must be an array of rows`);
    continue;
  }

  const primaryKey = columns.filter((column) => column.key === 'primary').map((c) => c.column);
  const seenKeys = new Set();

  rows.forEach((row, index) => {
    const where = `${name}[${index}]`;

    for (const unknown of Object.keys(row).filter((key) => !columnNames.includes(key))) {
      errors.push(`${where}: unknown column "${unknown}"`);
    }

    for (const column of columns) {
      const value = row[column.column];
      if (!(column.column in row)) {
        errors.push(`${where}: missing column "${column.column}" (use null for no value)`);
      } else if (value === null) {
        if (column.required) errors.push(`${where}: "${column.column}" is required`);
      } else if (!isValid(column.type, value)) {
        errors.push(`${where}: "${column.column}" should be ${column.type}, got ${JSON.stringify(value)}`);
      } else if (column.references) {
        const [table, key] = column.references.split('.');
        if (!tables[table].some((other) => other[key] === value)) {
          errors.push(`${where}: "${column.column}" = "${value}" has no row in ${column.references}`);
        }
      }
    }

    const keyValue = JSON.stringify(primaryKey.map((column) => row[column]));
    if (seenKeys.has(keyValue)) errors.push(`${where}: duplicate primary key ${keyValue}`);
    seenKeys.add(keyValue);
  });
}

// A plain translation needs both languages; a plural text needs an "other" form in each.
const translationKeys = Object.groupBy(tables.translations, (row) => row.key);
for (const [key, rows] of Object.entries(translationKeys)) {
  for (const language of ['en', 'ar']) {
    const plain = rows.find((row) => row.plural_form === null);
    const other = rows.find((row) => row.plural_form === 'other');
    if (plain ? !plain[language] : !other?.[language]) {
      errors.push(`translations "${key}": no ${plain ? '' : '"other" '}${language} text`);
    }
  }
}

if (errors.length) {
  console.error(`Data check failed with ${errors.length} problem(s):\n- ${errors.join('\n- ')}`);
  process.exit(1);
}
console.log(`Data check passed: ${tableNames.length} tables match the model.`);
