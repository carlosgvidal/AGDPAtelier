from pathlib import Path
from PIL import Image, ImageOps
import hashlib
import re
import subprocess
import sys

root = Path(__file__).resolve().parents[1]
out = root / "assets/responsive"
out.mkdir(parents=True, exist_ok=True)
page = root / "index.html"
header = root / "agdp-header.html"
html = page.read_text(encoding="utf-8")
sources = {
    "AGDPHero.webp": [480, 640, 960, 1280, 1600, 1920],
    "AGDPHome.jpeg": [640, 960, 1280, 1600, 1920],
    "archive-cyprus.JPG": [480, 800, 1200],
    "archive-link.JPG": [480, 800, 1200],
    "archive-junction.JPG": [480, 800, 1200],
    "archive-a-symmetry.JPG": [480, 800, 1200],
    "agdp-founder-portrait.jpeg": [480, 800, 1200, 1600, 1920],
}
for name, widths in sources.items():
    source = root / name
    original = hashlib.sha256(source.read_bytes()).hexdigest()
    with Image.open(source) as raw:
        im = ImageOps.exif_transpose(raw).convert("RGB")
        profile = im.info.get("icc_profile")
        variants = []
        for w in widths:
            if w > im.width:
                continue
            dest = out / f"{source.stem}-{w}.webp"
            resized = im.resize((w, round(im.height * w / im.width)), Image.Resampling.LANCZOS)
            opts = dict(quality=84, method=6)
            if profile:
                opts["icc_profile"] = profile
            resized.save(dest, **opts)
            with Image.open(dest) as check:
                assert check.size == resized.size
            variants.append((f"/assets/responsive/{dest.name}", w))
            print(dest.name, dest.stat().st_size)
        assert variants
        if name == "AGDPHero.webp" or name.startswith("archive-"):
            stem = re.escape(source.stem)
            pattern = re.compile(r'<img\b[^>]*\bsrc="(?:[^"]*/)?' + stem + r'(?:-\d+)?\.(?:webp|JPG)"[^>]*>', re.I)
            sizes = "100vw" if name == "AGDPHero.webp" else "(max-width: 600px) 92vw, (max-width: 1500px) 45vw, 680px"
            def update(m):
                tag = re.sub(r'\s(?:srcset|sizes)="[^"]*"', "", m.group(0))
                fallback = next((url for url, w in variants if w == (1280 if name == "AGDPHero.webp" else 800)), variants[-1][0])
                tag = re.sub(r'\bsrc="[^"]*"', lambda _: f'src="{fallback}"', tag)
                srcset = ", ".join(f"{url} {w}w" for url, w in variants)
                return tag[:-1] + f' srcset="{srcset}" sizes="{sizes}">'
            html, count = pattern.subn(update, html)
            assert count == 1, (name, count)
    assert hashlib.sha256(source.read_bytes()).hexdigest() == original

# Keep the CSS background composition; choose screen-sized photo derivatives.
# Existing background declarations retain their original gradients and positioning.
for original, stem in [("AGDPHome.jpeg", "AGDPHome"), ("agdp-founder-portrait.jpeg", "agdp-founder-portrait")]:
    available = sorted(int(p.stem.rsplit("-", 1)[-1]) for p in out.glob(stem + "-*.webp"))
    assert available
    def bg(w):
        selected = next((x for x in available if x >= w), available[-1])
        return f"/assets/responsive/{stem}-{selected}.webp"
    html = re.sub(r'url\([\'"]?/?' + re.escape(original) + r'[\'"]?\)', lambda _: f'url("{bg(1600)}")', html)
    selector = "#dialogue" if stem == "AGDPHome" else "#about .about-hero"
    # CSS custom property is used only for the photograph, leaving gradients intact.
    html = re.sub(r'url\([\'"]?/assets/responsive/' + re.escape(stem) + r'-\d+\.webp[\'"]?\)', lambda _: "var(--" + stem.lower() + "-photo)", html)
    prop = "--" + stem.lower() + "-photo"
    block = f'<style id="responsive-{stem}">\n{selector}{{{prop}:url("{bg(1920)}")}}\n@media(max-width:1500px){{{selector}{{{prop}:url("{bg(1600)}")}}}}\n@media(max-width:1000px){{{selector}{{{prop}:url("{bg(960)}")}}}}\n@media(max-width:600px){{{selector}{{{prop}:url("{bg(800)}")}}}}\n</style>'
    html = re.sub(r'<style id="responsive-' + re.escape(stem) + r'">.*?</style>', "", html, flags=re.S)
    html = html.replace("</head>", block + "\n</head>", 1)

# Resize the original logo losslessly for its 56–80 CSS-pixel header slot.
logo = root / "AGDPLogo.png"
original = hashlib.sha256(logo.read_bytes()).hexdigest()
with Image.open(logo) as raw:
    im = ImageOps.exif_transpose(raw).convert("RGBA")
    for w in (80, 160):
        resized = im.resize((w, round(im.height * w / im.width)), Image.Resampling.LANCZOS)
        resized.save(out / f"AGDPLogo-{w}.png", optimize=True)
assert hashlib.sha256(logo.read_bytes()).hexdigest() == original
h = header.read_text(encoding="utf-8")
h, count = re.subn(r'<img\b[^>]*\bsrc="(?:/AGDPLogo\.png|/assets/responsive/AGDPLogo-\d+\.png)"[^>]*>', '<img src="/assets/responsive/AGDPLogo-80.png" srcset="/assets/responsive/AGDPLogo-80.png 1x, /assets/responsive/AGDPLogo-160.png 2x" width="80" height="80" alt="A GROSS DOMESTIC PRODUCT.">', h)
assert count == 1
header.write_text(h, encoding="utf-8")
page.write_text(html, encoding="utf-8")
subprocess.run([sys.executable, str(root / "scripts/sync-components.py")], check=True)
subprocess.run([sys.executable, str(root / "scripts/sync-components.py"), "--check"], check=True)
