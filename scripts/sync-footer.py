from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
source = root / "agdp-footer.html"
footer = source.read_text(encoding="utf-8").strip()
pattern = re.compile(r'<footer\b[^>]*class="[^"]*\bagdp-global-footer\b[^"]*"[^>]*>.*?</footer>', re.S | re.I)
for path in sorted(root.rglob("*.html")):
    if path == source or any(part.startswith(".") for part in path.relative_to(root).parts):
        continue
    old = path.read_text(encoding="utf-8")
    new, count = pattern.subn(lambda _: footer, old)
    if count > 1:
        raise SystemExit(f"Multiple global footers: {path}")
    if new != old:
        path.write_text(new, encoding="utf-8")
        print(path.relative_to(root))
