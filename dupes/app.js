{
const $ = id => document.getElementById(id);
const money = n => '$' + n.toLocaleString('en-US', {minimumFractionDigits: n % 1 ? 2 : 0});
const attr = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const cats = ['All', ...new Set(ITEMS.map(i => i.cat)), 'Saved'];
let cat = 'All', saved = [];
try { const s = JSON.parse(localStorage.getItem('dupes-saved')); if (Array.isArray(s)) saved = s; } catch {}

const cheapest = i => Math.min(...i.dupes.map(d => d.price));
const saving = i => 1 - cheapest(i) / i.price;
const sorts = {
  featured: () => 0,
  save: (a, b) => saving(b) - saving(a),
  price: (a, b) => cheapest(a) - cheapest(b),
  name: (a, b) => a.name.localeCompare(b.name),
};

const deal = name => {
  const d = DEALS[name];
  if (!d) return '';
  const [price, condition, seller, seen, url, note] = d;
  return `<p class="deal"><a href="${attr(url)}" target="_blank" rel="noopener">${money(price)} at ${seller}</a> ${condition}. ${seen === 'date not shown' ? 'Date not shown' : 'Seen ' + seen}. ${note}</p>`.replace('Seen runs to', 'Runs to');
};
const row = (i, d) => {
  const on = saved.includes(d.name), pct = d.price / i.price * 100;
  return `<li><div>
    <div class="top"><h3>${d.name}</h3><span class="p">${money(d.price)}</span></div>
    <div class="bar"><i style="width:${pct}%"></i></div>
    <p><b>${Math.floor(100 - pct)}% less.</b> ${d.note}</p>
    <p class="n">The catch: ${d.catch}${d.review ? ` <a href="${attr(d.review[1])}" target="_blank" rel="noopener">Read more at ${d.review[0]}</a>` : ''}</p>
    ${deal(d.name)}
  </div><div class="act">
    <button data-save="${attr(d.name)}" aria-pressed="${on}" aria-label="Save ${attr(d.name)}">${on ? 'Saved' : 'Save'}</button>
    <a href="${attr(d.url)}" target="_blank" rel="noopener">Buy at ${d.store}</a>
  </div></li>`;
};

function draw() {
  const q = $('q').value.trim().toLowerCase(), max = +$('max').value || Infinity;
  const shown = ITEMS.map(i => ({...i, dupes: i.dupes.filter(d =>
      (cat === 'All' || (cat === 'Saved' ? saved.includes(d.name) : i.cat === cat)) &&
      d.price <= max && `${i.name} ${i.cat} ${d.name} ${d.store}`.toLowerCase().includes(q))}))
    .filter(i => i.dupes.length).sort(sorts[$('sort').value]);
  const n = shown.reduce((t, i) => t + i.dupes.length, 0);
  $('cats').innerHTML = cats.map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join('');
  $('count').textContent = n ? `${n} ${n === 1 ? 'dupe' : 'dupes'}`
    : cat === 'Saved' && !saved.length ? 'Nothing saved yet. Hit Save on anything you like.'
    : 'No matches. Try a different search or a higher max price.';
  $('list').innerHTML = shown.map(i => `<section>
    <div class="top"><h2>${i.name}</h2><span class="p">${money(i.price)}</span></div>
    <div class="bar full"><i></i></div>
    ${deal(i.name)}
    <ul>${i.dupes.map(d => row(i, d)).join('')}</ul></section>`).join('');
}

for (const id of ['q', 'max', 'sort']) $(id).addEventListener('input', draw);
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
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
draw();
}
