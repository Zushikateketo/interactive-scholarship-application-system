{
const $ = id => document.getElementById(id);
const money = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2});
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const link = (url, text) => `<a href="${esc(url)}" target="_blank" rel="noopener">${esc(text)}</a>`;
const cats = ['All', ...new Set(ITEMS.map(i => i.cat)), 'Saved'];
let cat = 'All', saved = [];
try { const s = JSON.parse(localStorage.getItem('dupes-saved')); if (Array.isArray(s)) saved = s; } catch {}

// one row per thing you can buy: every dupe, plus the original itself when someone sells it for less
const rows = ITEMS.flatMap((item, n) => [
  ...(item.buy ? [{n, item, real: true, name: item.name, buy: item.buy, fields: [[item.name, 10], [item.aka, 6], [item.buy.map(b => b[1]).join(' , '), 4], [item.cat, 4]]}] : []),
  ...item.dupes.map(d => ({n, item, d, name: d.name, buy: d.buy, fields: [[d.name, 10], [item.name, 7], [d.aka, 6], [item.aka, 3.5],
    [d.buy.map(b => b[1]).join(' , '), 4], [item.cat, 4], [`${d.note} ${d.catch}`, 1]]})),
]);
const docs = rows.map(r => Search.index(r.fields));

const photo = (x, cls) => x.img
  ? `<img class="${cls}" src="img/${x.img}.webp" alt="${esc(x.name)}" width="120" height="120" loading="lazy">`
  : `<span class="${cls} none">No photo yet</span>`;
const offer = b => b[3] + (b[5] ? `, ${esc(/^\S+ [A-Z]/.test(b[5]) ? b[5] : b[5][0].toLowerCase() + b[5].slice(1))}` : '');
const status = b => b[4] ? 'In stock when we checked.' : 'Price from a search listing, so check it first.';
const bar = pct => `<div class="bar"><i style="width:${Math.max(pct, .5)}%"></i></div>`;
const save = name => {
  const on = saved.includes(name);
  return `<button data-save="${esc(name)}" aria-pressed="${on}" aria-label="Save ${esc(name)}">${on ? 'Saved' : 'Save'}</button>`;
};
const buttons = r => `<div class="act">${save(r.name)}<a href="${esc(r.best[2])}" target="_blank" rel="noopener">Buy at ${esc(r.best[1])}</a></div>`;
const less = r => `${Math.floor(100 - r.best[0] / r.item.price * 100)}% less.`;
const others = r => r.buy.filter(b => b !== r.best).map(b => `Also ${money(b[0])} at ${link(b[2], b[1])} (${offer(b)}).`).join(' ');
const buyLine = r => `<p class="n">${offer(r.best)}. ${status(r.best)} ${others(r)}</p>`;

const realHtml = r => `<div class="real"><div>
    <div class="top"><h3>The real one for less</h3><span class="p">${money(r.best[0])}</span></div>
    ${bar(r.best[0] / r.item.price * 100)}<p><b>${less(r)}</b> Same product.</p>${buyLine(r)}</div>${buttons(r)}</div>`;
const dupeHtml = r => `<li>${photo(r.d, 'pic')}<div>
    <div class="top"><h3>${esc(r.name)}</h3><span class="p">${money(r.best[0])}</span></div>
    ${bar(r.best[0] / r.item.price * 100)}
    <p><b>${less(r)}</b> ${esc(r.d.note)}</p>
    <p class="n">The catch: ${esc(r.d.catch)} ${r.d.review ? link(r.d.review[1], `Read more at ${r.d.review[0]}`) : ''}</p>
    ${buyLine(r)}</div>${buttons(r)}</li>`;

function draw() {
  const q = $('q').value.trim(), found = Search.run(q, docs);
  const max = Math.min(+$('max').value || Infinity, found.max), cond = $('cond').value || found.cond;
  const fits = b => b[0] <= max && b[0] >= found.min && (!cond || (cond === 'new') === (b[3] === 'New'));
  const shown = rows.map((r, n) => ({...r, score: found.scores[n], best: r.buy.find(fits)}))
    .filter(r => r.score && r.best && (cat === 'All' || (cat === 'Saved' ? saved.includes(r.name) : r.item.cat === cat)));
  const groups = new Map();
  for (const r of shown) {
    const g = groups.get(r.n) ?? {item: r.item, n: r.n, rows: [], score: 0};
    g.rows.push(r); g.score = Math.max(g.score, r.score); groups.set(r.n, g);
  }
  const low = g => Math.min(...g.rows.map(r => r.best[0])), by = found.cheapest && $('sort').value === 'featured' ? 'price' : $('sort').value;
  const list = [...groups.values()].sort({
    featured: (a, b) => b.score - a.score || a.n - b.n,
    save: (a, b) => low(a) / a.item.price - low(b) / b.item.price,
    price: (a, b) => low(a) - low(b),
    name: (a, b) => a.item.name.localeCompare(b.item.name),
  }[by]);

  const dupes = shown.filter(r => r.d).length, reals = shown.length - dupes;
  const count = [dupes && `${dupes} ${dupes === 1 ? 'dupe' : 'dupes'}`, reals && `${reals} ${reals === 1 ? 'deal' : 'deals'} on the real thing`].filter(Boolean).join(' and ');
  const heard = [found.max < Infinity || found.min ? (found.min ? (found.max < Infinity ? `${money(Math.round(found.min))} to ${money(Math.round(found.max))}` : `over ${money(found.min)}`) : `under ${money(found.max)}`) : '',
    found.cond && !$('cond').value ? (found.cond === 'new' ? 'new only' : 'used or refurbished') : ''].filter(Boolean).join(', ');
  const say = [];
  if (list.length && found.partial) say.push('Nothing matched every word, so these are the closest.');
  else if (list.length && found.fixed.length) say.push(`Showing results for “${found.fixed.join(' ')}”.`);
  if (count) say.push(`${count}${heard ? `, ${heard}` : ''}.`);
  else say.push(cat === 'Saved' && !saved.length ? 'Nothing saved yet. Hit Save on anything you like.'
    : cat !== 'All' && q ? `No matches in ${cat}. Try All.` : 'No matches. Try a different search or a higher max price.');
  $('count').textContent = say.join(' ');
  $('cats').innerHTML = cats.map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  $('list').innerHTML = list.map(g => {
    const real = g.rows.find(r => r.real), ds = g.rows.filter(r => r.d).sort((a, b) => b.score - a.score);
    return `<section>${photo(g.item, 'big')}<div class="head">
      <div class="top"><h2>${esc(g.item.name)}</h2><span class="p">${money(g.item.price)}</span></div>
      <div class="bar full"><i></i></div>${real ? realHtml(real) : '<p class="n">Regular price of the original.</p>'}</div>
      ${ds.length ? `<ul>${ds.map(dupeHtml).join('')}</ul>` : ''}</section>`;
  }).join('');
}

const fields = ['q', 'max', 'cond', 'sort'];
for (const id of fields) $(id).addEventListener('input', draw);
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.try) { $('q').value = b.dataset.try; cat = 'All'; draw(); return; }
  const key = b.dataset.cat ? 'cat' : 'save', v = b.dataset[key];
  if (key === 'cat') cat = v;
  else {
    saved = saved.includes(v) ? saved.filter(x => x !== v) : [...saved, v];
    try { localStorage.setItem('dupes-saved', JSON.stringify(saved)); } catch {}
  }
  draw(); // rebuilds the buttons, so put keyboard focus back
  document.querySelector(`[data-${key}="${CSS.escape(v)}"]`)?.focus();
});

$('when').textContent = CHECKED;
$('credits').innerHTML = [...ITEMS, ...ITEMS.flatMap(i => i.dupes)].filter(x => x.credit)
  .map(x => `${esc(x.name)} photo by ${link(x.credit[2], x.credit[0])}, ${esc(x.credit[1])}.`).join(' ');

// when a new version is published, open pages reload. Keep the search as it was.
const start = s => { for (const id of fields) if (s?.[id]) $(id).value = s[id]; if (cats.includes(s?.cat)) cat = s.cat; draw(); };
const hot = window.claude?.hot;
hot?.snapshot(() => ({cat, ...Object.fromEntries(fields.map(id => [id, $(id).value]))}));
if (hot?.ready) hot.ready(start); else start(hot?.data);
}
