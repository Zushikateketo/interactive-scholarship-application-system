"""Build site/scholarship-queue.html, the website as one file."""
from pathlib import Path

root = Path(__file__).parent
page = (root / "index.html").read_text(encoding="utf-8")
for name in ("data.js", "more.js", "app.js"):
    tag = f'<script src="{name}"></script>'
    assert tag in page, f"{tag} not found in index.html"
    page = page.replace(tag, "<script>\n" + (root / name).read_text(encoding="utf-8") + "</script>")
out = root / "site" / "scholarship-queue.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page, encoding="utf-8")
print("Built", out)
