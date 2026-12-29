// Run `node check.mjs` after editing data.js or search.js.
import {readFileSync, readdirSync, existsSync} from 'node:fs';
const here = f => new URL(f, import.meta.url), read = f => readFileSync(here(f), 'utf8');
const {ITEMS, Search} = new Function(read('data.js') + read('search.js') + ';return {ITEMS, Search}')();
const errors = [], seen = new Set(), used = new Set();
const CONDITIONS = ['New', 'Open box', 'Used', 'Refurbished'];
// big-name stores we don't link to for buying
const BIG = /(^|\.)(amazon|walmart|target|bestbuy|costco|nike|adidas|reebok|apple|microsoft|xbox|playstation|sony|nintendo|razer|uniqlo|carhartt|dickies|patagonia|thenorthface|casio|jbl|dji|gopro|stussy|arcteryx)\.(com|co)$/;
const bad = (name, m) => errors.push(`${name}: ${m}`);
const photo = x => {
  if (x.img === undefined) bad(x.name, 'needs img (null if there is no photo)');
  else if (x.img) { used.add(x.img); if (!existsSync(here(`img/${x.img}.webp`))) bad(x.name, `missing photo ${x.img}`); }
};
const offers = (x, below) => {
  for (const [price, store, url, cond, ok, note] of x.buy) {
    if (!(price > 0 && price < below)) bad(x.name, `price ${price} must be below the original`);
    if (!store || !CONDITIONS.includes(cond) || ![0, 1].includes(ok)) bad(x.name, 'offer is missing details');
    if (!/^https:\/\//.test(url)) bad(x.name, `bad link ${url}`);
    else if (BIG.test(new URL(url).hostname)) bad(x.name, `links to a name-brand store (${url})`);
  }
};
for (const i of ITEMS) {
  if (seen.has(i.name)) bad(i.name, 'listed twice');
  seen.add(i.name); photo(i);
  if (!(i.price > 0)) bad(i.name, 'needs a price');
  if (!i.cat || !i.aka || !i.dupes?.length) bad(i.name, 'needs cat, aka and at least one dupe');
  if (i.buy) offers(i, i.price);
  for (const d of i.dupes ?? []) {
    if (seen.has(d.name)) bad(d.name, 'listed twice');
    seen.add(d.name); photo(d);
    for (const k of ['note', 'catch', 'aka']) if (!d[k]) bad(d.name, `missing ${k}`);
    if (!d.buy?.length) bad(d.name, 'needs somewhere to buy it'); else offers(d, i.price);
    if (d.review && !/^https:\/\//.test(d.review[1])) bad(d.name, 'bad review link');
  }
}
for (const f of readdirSync(here('img/'))) if (!used.has(f.replace('.webp', ''))) errors.push(`img/${f}: not used`);

// search: what someone types, and what the top result should be (its original)
const rows = ITEMS.flatMap(i => i.dupes.map(d => ({i, d})));
const docs = rows.map(({i, d}) => Search.index([[d.name, 10], [i.name, 7], [d.aka, 6], [i.aka, 3.5], [d.buy.map(b => b[1]).join(' , '), 4], [i.cat, 4], [`${d.note} ${d.catch}`, 1]]));
const top = q => { const r = Search.run(q, docs), m = Math.max(...r.scores); return {...r, top: m ? rows[r.scores.indexOf(m)] : null, n: r.scores.filter(Boolean).length}; };
const WANT = {
  'ps5': 'PlayStation 5 (disc)', 'play station 5': 'PlayStation 5 (disc)', 'playstaton': 'PlayStation', 'steamdeck': 'Steam Deck', 'game boy': 'Analogue Pocket', 'gameboy': 'Analogue Pocket',
  'xm6': 'Sony WH-1000XM6', 'air pods pro': 'AirPods Pro 3', 'airpds': 'AirPods', 'nupste': 'North Face', 'casioak': 'Audemars', 'royal oak': 'Audemars', 'gats': 'Maison Margiela', 'german army trainers': 'Maison Margiela',
  'dunks': 'Nike Dunk', 'stüssy': 'Stüssy', 'stussy tshirt': 'Stüssy', 'arcteryx': "Arc'teryx", 'rolex': 'Rolex', 'ipod': 'Sony Walkman', 'record player': 'Technics', 'digicam': 'Canon', 'e-reader': 'Boox', 'aeron': 'Herman Miller',
  'cheap alternative to the switch 2': 'Nintendo Switch 2', 'keychorn': '', 'headphnes under 100': '', 'mouse logitech': 'Logitech', 'synthesiser': '', 'pants for skating': 'Carhartt', 'fog hoodie': 'Fear of God',
};
for (const [q, want] of Object.entries(WANT)) {
  const r = top(q);
  if (!r.top || !r.top.i.name.startsWith(want)) errors.push(`search "${q}": got ${r.top?.i.name ?? 'nothing'}, wanted ${want || 'something'}`);
}
for (const [q, k, v] of [['headphones under $100', 'max', 100], ['ps5 under 500', 'max', 500], ['shoes $50-$100', 'min', 50], ['shoes $50-$100', 'max', 100], ['laptop under 1.5k', 'max', 1500], ['jacket over 200', 'min', 200], ['used camera', 'cond', 'used'], ['1996 nuptse', 'max', Infinity], ['xbox 360', 'max', Infinity], ['cheapest speaker', 'cheapest', true]])
  if (Search.parse(q)[k] !== v) errors.push(`search "${q}": ${k} is ${Search.parse(q)[k]}, wanted ${v}`);
if (top('zzqqxy').n) errors.push('search "zzqqxy" should find nothing');
if (!top('yeezy slides').partial) errors.push('search "yeezy slides" should say it is a partial match');

console.log(errors.length ? errors.join('\n') : `OK: ${ITEMS.length} originals, ${rows.length} dupes, ${used.size} photos, ${Object.keys(WANT).length} searches`);
process.exit(errors.length ? 1 : 0);
