// Run `node check.mjs` after editing data.js.
import {readFileSync} from 'node:fs';
const ITEMS = new Function(readFileSync(new URL('data.js', import.meta.url), 'utf8') + ';return ITEMS')();
const errors = [], seen = new Set();
for (const i of ITEMS) {
  if (!(i.price > 0)) errors.push(`${i.name}: needs a price`);
  if (!i.cat || !i.dupes?.length) errors.push(`${i.name}: needs a category and at least one dupe`);
  for (const d of i.dupes ?? []) {
    if (seen.has(d.name)) errors.push(`${d.name}: listed twice`);
    seen.add(d.name);
    if (!(d.price > 0 && d.price < i.price)) errors.push(`${d.name}: price must be below the original`);
    for (const k of ['store', 'note', 'catch']) if (!d[k]) errors.push(`${d.name}: missing ${k}`);
    for (const u of [d.url, ...(d.review ? [d.review[1]] : [])])
      if (!/^https:\/\//.test(u ?? '')) errors.push(`${d.name}: bad link ${u}`);
  }
}
console.log(errors.length ? errors.join('\n') : `OK: ${ITEMS.length} originals, ${seen.size} dupes`);
process.exit(errors.length ? 1 : 0);
