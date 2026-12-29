// Search. No libraries: it reads the query, then scores every product against it.
// 1. Pull out filters: "under $100", "$50-100", "around 200", "used", "refurbished", "brand new", "cheapest".
// 2. Match what's left word by word: exact, then same meaning, then start of a word, then typos.
// 3. Weigh each match by where it hit (name beats notes) and how rare the word is.
// 4. Every word has to match. If nothing has them all, show whatever has the most and say so. Weak matches are dropped.
const Search = (() => {
  const SAME = [
    'headphone headset cans', 'earbud bud earphone iem', 'shoe sneaker kick trainer', 'hoodie hoody sweatshirt pullover jumper',
    'jacket coat', 'pant trouser jean bottom', 'tee tshirt shirt', 'controller gamepad joystick pad', 'speaker soundbar boombox',
    'watch smartwatch timepiece', 'laptop notebook macbook computer', 'turntable vinyl', 'camera digicam cam', 'keyboard keeb kb',
    'mouse mice', 'mp3 dap walkman ipod', 'ereader kindle eink', 'synth synthesizer', 'sandal slide slipper flipflop', 'chair seat',
    'phone mobile', 'console system', 'handheld portable', 'gameboy gba', 'anc noise cancelling canceling', 'rain waterproof raincoat',
  ].map(s => s.split(' '));
  const STOP = new Set(('a an the for of to in on and or with my me i want need find buy get some something thing stuff cheap cheaper affordable budget ' +
    'dupe alternative version like similar best good vs than store shop price deal rep new under below over around').split(' '));

  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’"]|\.(?!\d)/g, '');
  const stem = w => w.length > 3 && /[^s]s$/.test(w) ? w.slice(0, -1) : w;
  const full = new Map(); // stemmed word -> how it was written, for "Showing results for"
  const words = s => norm(s).split(/[^a-z0-9.]+/).filter(Boolean).map(w => { const k = stem(w); if (!full.has(k)) full.set(k, w); return k; });
  const same = new Map();
  for (const g of SAME) for (const w of g) same.set(w, new Set([...(same.get(w) ?? []), ...g]));

  // edits needed to turn a into b, counting a swapped pair as one. Gives up past max.
  function edits(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let two = [], one = [...Array(b.length + 1).keys()];
    for (let i = 1; i <= a.length; i++) {
      const row = [i];
      for (let j = 1; j <= b.length; j++) {
        row[j] = Math.min(one[j] + 1, row[j - 1] + 1, one[j - 1] + (a[i - 1] !== b[j - 1]));
        if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) row[j] = Math.min(row[j], two[j - 2] + 1);
      }
      if (Math.min(...row) > max) return max + 1;
      two = one; one = row;
    }
    return one[b.length];
  }

  // fields: [[text, weight], ...]. Neighbouring words are also stored joined, so "game boy" and "gameboy" are the same.
  function index(fields) {
    const doc = new Map();
    for (const [text, weight] of fields) {
      const list = words(text);
      list.forEach((w, n) => {
        for (const k of [w, ...(weight > 1 && list[n + 1] ? [stem(w + list[n + 1])] : [])])
          if (!(doc.get(k) >= weight)) doc.set(k, weight);
      });
    }
    return doc;
  }

  function parse(raw) {
    let q = ` ${norm(raw)} `;
    const f = {min: 0, max: Infinity, cond: '', cheapest: false};
    const take = (re, fn) => { q = q.replace(re, (...m) => { fn(...m); return ' '; }); };
    const n = (s, k) => +s.replace(/,/g, '') * (k ? 1000 : 1);
    const N = '\\$?\\s?(\\d[\\d,]*(?:\\.\\d+)?)(k\\b)?';
    const range = (_, a, ak, b, bk) => { f.min = n(a, ak || bk); f.max = n(b, bk); };
    take(new RegExp(`between ${N} (?:and|to) ${N}`), range);
    take(/\$(\d[\d,]*)(k\b)?\s?(?:-|to)\s?\$?(\d[\d,]*)(k\b)?/, range);
    take(new RegExp(`(?:under|below|less than|cheaper than|no more than|up to|max|<=?)\\s*${N}`), (_, a, k) => { f.max = n(a, k); });
    take(new RegExp(`(?:over|above|more than|at least|>=?)\\s*${N}`), (_, a, k) => { f.min = n(a, k); });
    take(new RegExp(`(?:around|about|roughly|~)\\s*${N}`), (_, a, k) => { f.min = n(a, k) * .7; f.max = n(a, k) * 1.3; });
    take(/\$\s?(\d[\d,]*(?:\.\d+)?)(k\b)?/, (_, a, k) => { f.max = n(a, k); });
    take(/ (\d+) ?(?:bucks|dollars|usd)\b/, (_, a) => { f.max = n(a); });
    take(/ (?:used|refurb\w*|renewed|pre-?\s?owned|second-?\s?hand|open-?\s?box) /g, () => { f.cond = 'used'; });
    take(/ brand[ -]new /, () => { f.cond = 'new'; });
    take(/ (?:cheapest|lowest(?: price)?) /, () => { f.cheapest = true; });
    f.terms = [...new Set(words(q))].filter(w => !STOP.has(w));
    return f;
  }

  // how well one word fits one product: best weight times match quality
  const plain = (t, doc) => {
    let best = doc.get(t) ?? 0;
    for (const s of same.get(t) ?? []) best = Math.max(best, (doc.get(s) ?? 0) * .7);
    if (t.length > 1) for (const [w, weight] of doc)
      if (weight * .9 > best && w.startsWith(t) && (weight > 1 || t.length > 3)) best = Math.max(best, weight * (.5 + .4 * t.length / w.length));
    return best;
  };
  function closest(t, docs) { // nearest known word, for typos. Model numbers are never guessed: xm6 is not xm4.
    if (t.length < 4 || /\d/.test(t)) return null;
    const max = t.length > 7 ? 2 : 1;
    let best = null, d = max + 1, top = 0;
    for (const doc of docs) for (const [w, weight] of doc) {
      if (weight <= 1 || w.length < 4 || /\d/.test(w)) continue;
      const e = edits(t, w, max);
      if (e < d || (e === d && e <= max && weight > top)) { best = w; d = e; top = weight; }
    }
    return best;
  }

  // docs: array of index() results. Returns a score per doc (0 = no match) plus what was understood.
  function run(raw, docs) {
    const f = parse(raw), out = {...f, scores: docs.map(() => 0), fixed: [], missing: [], partial: false};
    if (!f.terms.length) { out.scores.fill(1); return out; }
    const T = f.terms, rows = [];
    T.forEach((t, n) => {
      const joins = [T[n - 1] && T[n - 1] + t, T[n + 1] && t + T[n + 1]].filter(Boolean).map(stem);
      const score = w => docs.map(doc => Math.max(plain(w, doc), ...joins.map(j => (doc.get(j) ?? 0) * 1.3)));
      let hit = score(t);
      if (!hit.some(Boolean)) {
        const fix = closest(t, docs);
        if (!fix) { out.missing.push(t); return; }
        out.fixed.push(full.get(fix) ?? fix); hit = score(fix).map(s => s * .8);
      }
      const rare = Math.log(1 + docs.length / hit.filter(Boolean).length);
      rows.push(hit.map(s => s * rare));
    });
    if (!rows.length) return out;
    const matched = docs.map((_, d) => rows.filter(r => r[d]).length), most = Math.max(...matched);
    out.partial = most < T.length;
    const total = docs.map((_, d) => matched[d] === most ? rows.reduce((s, r) => s + r[d], 0) : 0);
    const floor = Math.max(...total) * .4; // drop weak hits, like a word that only shows up in a note
    out.scores = total.map(s => s >= floor ? s : 0);
    return out;
  }
  return {index, parse, run, edits};
})();
