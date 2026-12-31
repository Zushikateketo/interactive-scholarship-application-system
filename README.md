# interactive-scholarship-application-system

Scholarship queue: matches a high school senior to scholarships, sorts them by deadline, and keeps a checklist and essay draft for each one.

- `index.html`: page and styles
- `app.js`: matching, saving and the writing coach
- `data.js`: the scholarship list. `ok:0` means the 2027 date isn't confirmed on the sponsor's site.
- `more.js`: the bigger list, one scholarship per line. The column guide is at the top. A `!` after a date means it's confirmed on the sponsor's site.
- The last column in `more.js` (and `WIN` in `data.js`) is how many people win. It runs the winners filter. Leave it blank if the sponsor doesn't say.
- Rule words with no profile question of their own: `cit` (US citizens or permanent residents), `col` (may only take students already in college), `upper` (college juniors and up).
- `check.mjs`: run `node check.mjs` after any change to the list. It catches duplicates, bad dates and unknown rules.
- `build.py`: run `python3 build.py` to make `site/scholarship-queue.html`, the whole website in one file

Open `index.html` in a browser to use it. Answers save in that browser only. The writing coach and web search work only in the Claude artifact version.

## Weekly update

A scheduled Claude task searches for new scholarships every Monday, adds the good ones to `more.js`, confirms upcoming dates, runs `check.mjs` and pushes to `main`. GitHub Pages then updates the site.
