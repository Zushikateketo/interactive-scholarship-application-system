{
const $ = id => document.getElementById(id);
const money = n => '$' + (n % 1 ? n.toFixed(2) : n);
const cats = ['All', ...new Set(ITEMS.map(i => i.cat)), 'Saved'];
let cat = 'All', saved = [];
try { const s = JSON.parse(localStorage.getItem('dupes-saved')); if (Array.isArray(s)) saved = s; } catch {}

const link = d => d.url || STORES[d.store](encodeURIComponent(d.name));
const cheapest = i => Math.min(...i.dupes.map(d => d.price));
const saving = i => i.price ? i.price - cheapest(i) : -1; // unknown originals sort last
const sorts = {
  save: (a, b) => saving(b) - saving(a),
  price: (a, b) => cheapest(a) - cheapest(b),
  name: (a, b) => a.name.localeCompare(b.name),
};

const row = (i, d) => {
  const on = saved.includes(d.name), pct = i.price && d.price / i.price * 100;
  return `<li><div>
    <div class="top"><h3>${d.name}</h3><span class="p">${money(d.price)}</span></div>
    ${pct ? `<div class="bar"><i style="width:${pct}%"></i></div>` : ''}
    <p class="n">${pct ? `<span class="off">${Math.round(100 - pct)}% less.</span> ` : ''}${d.note}</p>
  </div><div class="act">
    <button data-save="${d.name}" aria-pressed="${on}" aria-label="Save ${d.name}">${on ? 'Saved' : 'Save'}</button>
    <a href="${link(d)}" target="_blank" rel="noopener">Find at ${d.store}</a>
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
    <div class="top"><h2>${i.name}</h2><span class="${i.price ? 'p' : 'n'}">${i.price ? money(i.price) : 'Price not confirmed'}</span></div>
    ${i.price ? '<div class="bar full"><i></i></div>' : ''}
    <ul>${i.dupes.map(d => row(i, d)).join('')}</ul></section>`).join('');
}

for (const id of ['q', 'max', 'sort']) $(id).addEventListener('input', draw);
document.addEventListener('click', e => {
  const b = e.target.closest('button');
  if (!b) return;
  const attr = b.dataset.cat ? 'cat' : 'save', v = b.dataset[attr];
  if (attr === 'cat') cat = v;
  else {
    saved = saved.includes(v) ? saved.filter(x => x !== v) : [...saved, v];
    try { localStorage.setItem('dupes-saved', JSON.stringify(saved)); } catch {}
  }
  draw(); // rebuilds the buttons, so put keyboard focus back
  document.querySelector(`[data-${attr}="${CSS.escape(v)}"]`)?.focus();
});
$('when').textContent = CHECKED;
draw();
}
