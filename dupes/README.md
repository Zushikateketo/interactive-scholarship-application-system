# Dupe finder

A static site of cheaper alternatives to popular consoles, gaming gear, tech, streetwear and sneakers, with what you give up and where to buy each one. Open `index.html` in a browser. There's nothing to install.

- `data.js`: the products. To add one, copy an existing entry.
- `check.mjs`: run `node check.mjs` after editing `data.js`. It catches duplicates, bad prices and missing links.
- `app.js`: search, filters, sorting and saved items (kept in that browser only)

Prices are regular US list prices collected from store listings and reviews in December 2026. They aren't live, so update them and `CHECKED` in `data.js` now and then. Only list products sold under their own brand, never counterfeits.
