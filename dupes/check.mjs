// Run `node check.mjs` after editing data.js.
import {readFileSync} from 'node:fs';
const read = f => readFileSync(new URL(f, import.meta.url), 'utf8');
const {ITEMS, DEALS} = new Function(read('data.js') + read('deals.js') + ';return {ITEMS, DEALS}')();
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
const prices = new Map(ITEMS.flatMap(i => [[i.name, i.price], ...i.dupes.map(d => [d.name, d.price])]));
for (const [name, [price, condition, seller, seen, url]] of Object.entries(DEALS)) {
  if (!prices.has(name)) errors.push(`${name}: deal doesn't match any product`);
  else if (!(price > 0 && price < prices.get(name))) errors.push(`${name}: deal isn't below the list price`);
  if (!condition || !seller || !seen || !/^https:\/\//.test(url)) errors.push(`${name}: deal is missing details`);
}
console.log(errors.length ? errors.join('\n') : `OK: ${ITEMS.length} originals, ${seen.size} dupes, ${Object.keys(DEALS).length} deals`);
process.exit(errors.length ? 1 : 0);
