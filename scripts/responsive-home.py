from pathlib import Path
from PIL import Image, ImageOps
import re, hashlib
sources = ['AGDPHero.webp','archive-cyprus.JPG','archive-link.JPG','archive-junction.JPG','archive-a-symmetry.JPG','agdp-founder-portrait.jpeg']
page=Path('index.html')
html=page.read_text(encoding='utf-8')
out=Path('assets/responsive')
out.mkdir(parents=True,exist_ok=True)
for i, name in enumerate(sources):
    p=Path(name)
    before=hashlib.sha256(p.read_bytes()).hexdigest()
    im=ImageOps.exif_transpose(Image.open(p)).convert('RGB')
    widths=[640,960,1280] if i==0 else [480,800,1200]
    variants=[]
    for w in widths:
        if w>=im.width: continue
        variant=out/f'{p.stem}-{w}.webp'
        resized=im.resize((w,round(im.height*w/im.width)),Image.Resampling.LANCZOS)
        opts=dict(quality=88,method=6)
        if im.info.get('icc_profile'): opts['icc_profile']=im.info['icc_profile']
        resized.save(variant,**opts)
        with Image.open(variant) as check:
            assert check.width==w
        variants.append((str(variant),w))
        print(variant,variant.stat().st_size)
    assert hashlib.sha256(p.read_bytes()).hexdigest()==before
    assert variants
    sizes='100vw' if i==0 else '(max-width: 600px) 100vw, (max-width: 1500px) 50vw, 750px'
    srcset=', '.join(f'{url} {w}w' for url,w in variants)
    if i==0: srcset+=f', {name} {im.width}w'
    def replace(m):
        tag=m.group(0)
        tag=re.sub(r'\s(?:srcset|sizes)="[^"]*"','',tag)
        if i!=0: tag=tag.replace(f'src="{name}"',f'src="{variants[-1][0]}"')
        tag=re.sub(r'width="\d+" height="\d+"',f'width="{im.width}" height="{im.height}"',tag)
        return tag[:-1]+f' srcset="{srcset}" sizes="{sizes}">'
    html,n=re.subn(r'<img\b[^>]*\bsrc="'+re.escape(name)+r'"[^>]*>',replace,html)
    assert n==1, (name,n)
page.write_text(html,encoding='utf-8')
