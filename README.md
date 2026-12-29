# interactive-scholarship-application-system

Scholarship queue: matches a high school senior to scholarships, sorts them by deadline, and keeps a checklist and essay draft for each one.

- `index.html`: page and styles
- `app.js`: matching, saving and the writing coach
- `data.js`: the scholarship list. `ok:0` means the 2027 date isn't confirmed on the sponsor's site.
- `build.py`: run `python3 build.py` to make `site/scholarship-queue.html`, the whole website in one file

Open `index.html` in a browser to use it. Answers save in that browser only. The writing coach and web search work only in the Claude artifact version.
