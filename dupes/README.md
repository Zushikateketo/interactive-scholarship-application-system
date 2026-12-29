# Dupe finder

A static site of cheaper alternatives to popular consoles, gaming gear, tech, streetwear, sneakers, older tech and niche gear. Each one has a photo, what you give up, and a small shop that sells it. Open `index.html` in a browser. There's nothing to install.

- `data.js`: the products. To add one, copy an existing entry. The notes at the top explain each field.
- `img/`: one WebP photo per product, up to 320px a side
- `search.js`: the search. It reads price limits and condition ("headphones under 100", "used camera"), knows nicknames and similar words, fixes typos, and ranks by how well and where each word matched.
- `app.js`: puts it on the page, plus filters, sorting and saved items (kept in that browser only)
- `check.mjs`: run `node check.mjs` after any edit. It catches bad prices, missing photos, name-brand store links and searches that stopped working.

Prices aren't live. They were collected on the date in `CHECKED`, so go through them now and then. Each buy link is marked 1 if the shop was opened and had it in stock, or 0 if the price only came from a search listing.

Rules for new entries: only products sold under their own brand, never counterfeits. Link to small shops, refurbishers or the smaller brands' own stores, not big-name ones.

The photos belong to the brands and shops, or to the people credited in the footer. Get permission or swap them before using the site commercially.
