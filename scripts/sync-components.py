from pathlib import Path
import argparse
import re

root = Path(__file__).resolve().parents[1]
header_path = root / "agdp-header.html"
footer_path = root / "agdp-footer.html"
header = header_path.read_text(encoding="utf-8").strip()
footer = footer_path.read_text(encoding="utf-8").strip()
header_pattern = re.compile(r'<header\b[^>]*class="[^"]*\bagdp-global-header\b[^"]*"[^>]*>.*?</header>', re.S | re.I)
footer_pattern = re.compile(r'<footer\b[^>]*class="[^"]*\bagdp-global-footer\b[^"]*"[^>]*>.*?</footer>', re.S | re.I)
nav_links = re.compile(r'<a\b[^>]*>', re.I)

def page_header(path, previous):
    # Preserve anchors used by existing pages.
    old_id = re.search(r'\bid="([^"]+)"', previous.split(">", 1)[0])
    result = header
    if old_id:
        result = re.sub(r'\bid="[^"]+"', lambda _: 'id="' + old_id.group(1) + '"', result, count=1)
    rel = path.relative_to(root).as_posix()
    active = ("/intelligence/" if rel.startswith("intelligence/") else
              "/atelier.html" if rel == "atelier.html" else
              "/manifesto.html" if rel == "manifesto.html" else None)
    current = "page" if rel in ("atelier.html", "manifesto.html", "intelligence/index.html") else "location"
    def mark(match):
        tag = re.sub(r'\saria-current="[^"]*"', '', match.group(0))
        if active and ('href="' + active + '"') in tag:
            tag = tag[:-1] + ' aria-current="' + current + '">'
        return tag
    return nav_links.sub(mark, result)

parser = argparse.ArgumentParser()
parser.add_argument("--check", action="store_true")
args = parser.parse_args()
changed = []
for path in sorted(root.rglob("*.html")):
    if path in (header_path, footer_path, root / "atelier-test.html") or any(part.startswith(".") for part in path.relative_to(root).parts):
        continue
    old = path.read_text(encoding="utf-8")
    new, headers = header_pattern.subn(lambda m: page_header(path, m.group(0)), old)
    new, footers = footer_pattern.subn(lambda _: footer, new)
    # One site-owned measurement entry point, only on substantive pages.
    if headers == 1 and footers == 1 and not re.search(r'http-equiv=["\']refresh', new, re.I):
        tag = '<script src="/agdp-analytics.js" defer></script>'
        new = re.sub(r'<script\b[^>]*\bsrc=["\']/agdp-analytics\.js(?:\?[^"\']*)?["\'][^>]*>\s*</script>\s*', '', new, flags=re.I)
        new = re.sub(r'</head>', lambda _: tag + '\n</head>', new, count=1, flags=re.I)
    if headers > 1 or footers > 1:
        raise SystemExit(f"Multiple global components: {path}")
    if new != old:
        changed.append(path.relative_to(root).as_posix())
        if not args.check:
            path.write_text(new, encoding="utf-8")
for path in changed:
    print(path)
if args.check and changed:
    raise SystemExit("Global components are out of sync")
