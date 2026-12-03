#!/usr/bin/env python3
"""Deterministic, fail-closed static edition. No third-party packages."""
import argparse, datetime as dt, hashlib, html, json, re, shutil
from pathlib import Path, PurePosixPath
from urllib.parse import urlsplit
from xml.etree import ElementTree as ET
from email.utils import format_datetime

DOMAIN='https://www.agrossdomesticproduct.com'
SECTIONS=('Markets','Industry','Materials','Design','Research')
DISCLOSURE='Intelligence is an editorial initiative of a contemporary jewellery practice. Reporting and analysis are distinct from its commercial work.'
def esc(x): return html.escape(str(x),quote=True)
def read(path): return json.loads(path.read_text(encoding='utf-8'))
def write(path,s): path.parent.mkdir(parents=True,exist_ok=True);path.write_text(s,encoding='utf-8')
def http(url):
    p=urlsplit(url)
    if p.scheme!='https' or not p.netloc or p.username or p.password: raise ValueError('Expected public HTTPS URL: '+str(url))
    return esc(url)
def day(value): return dt.date.fromisoformat(value)
def display_day(value): 
    d=day(value);return f'{d.day} {d.strftime("%B")} {d.year}'
def href(meta): return meta['section'].lower()+'/'+meta['slug']+'.html'
def filename(name):
    p=PurePosixPath(name)
    if p.is_absolute() or len(p.parts)!=1 or name in ('.','..') or not re.fullmatch(r'[a-zA-Z0-9][a-zA-Z0-9._-]*',name):raise ValueError('Unsafe asset name: '+name)
    return name
def fingerprint(directory,meta):
    h=hashlib.sha256()
    for name in ['meta.json','article.md']+['assets/'+filename(a['file']) for a in sorted(meta.get('assets',[]),key=lambda x:x['file'])]:
        p=directory/name
        if p.is_symlink() or not p.is_file():raise ValueError('Missing or unsafe file: '+str(p))
        h.update(name.encode()+b'\0'+hashlib.sha256(p.read_bytes()).digest())
    return h.hexdigest()
def inline(s,assets):
    # Escape all raw markup; only explicitly supported links, images, strong and emphasis.
    pattern=r'(!?)\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|\*([^*\n]+)\*'
    parts=[];last=0
    for m in re.finditer(pattern,s):
        parts.append(esc(s[last:m.start()]))
        if m.group(2):
            label,url=m.group(2),m.group(3)
            if m.group(1):
                if url not in assets:raise ValueError('Image must be declared in assets: '+url)
                parts.append(f'<img src="{esc(assets[url])}" alt="{esc(label)}" loading="lazy" decoding="async">')
            else:parts.append(f'<a href="{http(url)}">{esc(label)}</a>')
        elif m.group(4):parts.append('<strong>'+esc(m.group(4))+'</strong>')
        else:parts.append('<em>'+esc(m.group(5))+'</em>')
        last=m.end()
    parts.append(esc(s[last:]));return ''.join(parts)
def markdown(text,assets):
    blocks=re.split(r'\n\s*\n',text.strip());out=[]
    for block in blocks:
        if block.startswith('## '):out.append('<h2>'+inline(block[3:],assets)+'</h2>')
        elif block.startswith('### '):out.append('<h3>'+inline(block[4:],assets)+'</h3>')
        elif block.startswith('|'):
            lines=block.splitlines();cells=lambda l:[c.strip() for c in l.strip().strip('|').split('|')]
            headers=cells(lines[0])
            if len(lines)<2 or not all(re.fullmatch(r':?-{3,}:?',x) for x in cells(lines[1])):raise ValueError('Malformed Markdown table')
            rows=[cells(l) for l in lines[2:]]
            if any(len(row)!=len(headers) for row in rows):raise ValueError('Uneven Markdown table')
            out.append('<div class="table-wrap"><table><thead><tr>'+''.join('<th scope="col">'+inline(x,assets)+'</th>' for x in headers)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+inline(x,assets)+'</td>' for x in row)+'</tr>' for row in rows)+'</tbody></table></div>')
        elif all(l.startswith('- ') for l in block.splitlines()):out.append('<ul>'+''.join('<li>'+inline(l[2:],assets)+'</li>' for l in block.splitlines())+'</ul>')
        else:out.append('<p>'+inline(' '.join(block.splitlines()),assets)+'</p>')
    return '\n'.join(out)
def shared_fragment(repo,name,root,prefix,preview):
    fragment=(repo/name).read_text(encoding='utf-8')
    def link(m):
        attr,value=m.group(1),m.group(2)
        if value.startswith(('https://','http://','mailto:','#','data:','/')):return m.group(0)
        if value=='intelligence/':
            return f'{attr}="{prefix}index.html"'+(' aria-current="true"' if name=='agdp-header.html' else '')
        # Preview includes the actual logo/CSS. Existing commercial pages stay on the live site in preview.
        target=root+value if not preview or attr=='src' else DOMAIN+'/'+value
        return f'{attr}="{esc(target)}"'
    return re.sub(r'(href|src)="([^"]+)"',link,fragment)
def layout(repo,title,description,rel,content,preview,home=False,article_meta=None,footer_links=''):
    depth=len(PurePosixPath(rel).parts)-1;prefix='../'*depth;root=prefix+'../'
    canonical=DOMAIN+'/intelligence/'+('' if rel=='index.html' else rel)
    robots='noindex,nofollow' if preview else 'index,follow'
    active=rel.split('/')[0] if '/' in rel else ''
    nav=''.join(f'<a href="{prefix}{target}"'+(' aria-current="page"' if (home and name=='Home') or active==name.lower() else '')+f'>{name}</a>' for name,target in [('Home','index.html'),('Archive','archive/index.html')])
    jsonld=''
    if article_meta and not preview:
        m=article_meta
        data={'@context':'https://schema.org','@type':'Article','headline':m['title'],'description':m['description'],'datePublished':m['published_at'],'author':{'@type':'Organization','name':m['author']},'publisher':{'@type':'Organization','name':'A GROSS DOMESTIC PRODUCT.'},'mainEntityOfPage':canonical,'inLanguage':'en'}
        jsonld='<script type="application/ld+json">'+json.dumps(data,ensure_ascii=False).replace('<','\\u003c')+'</script>'
    header=shared_fragment(repo,'agdp-header.html',root,prefix,preview)
    footer=shared_fragment(repo,'agdp-footer.html',root,prefix,preview)
    search_form=f"<form class=\"intel-search\" role=\"search\" action=\"{prefix}search/index.html\" method=\"get\"><label class=\"intel-sr-only\" for=\"intel-search-q\">Search Intelligence</label><input id=\"intel-search-q\" name=\"q\" type=\"search\" placeholder=\"Search Intelligence\" autocomplete=\"off\" required><button type=\"submit\" aria-label=\"Search\"><svg viewBox=\"0 0 24 24\" width=\"19\" height=\"19\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.6\" aria-hidden=\"true\"><circle cx=\"10.5\" cy=\"10.5\" r=\"6.5\"/><path d=\"m15.5 15.5 5 5\"/></svg></button></form>"
    if home:
        intro=f'<section class="intel-newspaper-head intel-inner"><div><div class="eyebrow">A GROSS DOMESTIC PRODUCT.</div><h1>Intelligence<span>.</span></h1></div>{search_form}</section><div class="color-strip" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>'
    else:
        intro=f'<div class="intel-compact intel-inner"><a href="{prefix}index.html">Intelligence.</a>{search_form}</div>'
    subnav=f'<div class="intel-subnav"><nav class="intel-inner" aria-label="Intelligence topics">{nav}</nav></div>'
    note=market_ticker() if home else ''
    return f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{esc(title)} | A GROSS DOMESTIC PRODUCT.</title><meta name="description" content="{esc(description)}"><meta name="robots" content="{robots}"><link rel="canonical" href="{esc(canonical)}"><meta property="og:title" content="{esc(title)}"><meta property="og:description" content="{esc(description)}"><meta property="og:url" content="{esc(canonical)}"><link rel="alternate" type="application/rss+xml" title="AGDP Intelligence" href="{prefix}feed.xml"><link rel="stylesheet" href="{root}agdp-site.css"><link rel="stylesheet" href="{prefix}assets/intelligence.css">{jsonld}</head><body class="intel-page">{header}{intro}{subnav}{note}<main class="intel-main intel-inner">{content}<div class="intel-disclosure"><p>{DISCLOSURE}</p><a href="{prefix}feed.xml">RSS</a></div>{footer_links}</main>{footer}</body></html>'''

def cover(m,prefix='',hero=False):
    a=m.get('cover')
    if not a:return ''
    name=filename(a['file'])
    url=prefix+'assets/'+m['id']+'/'+name
    img=f'<img src="{esc(url)}" width="{int(a["width"])}" height="{int(a["height"])}" alt="{esc(a["alt"])}" decoding="async"'+(' fetchpriority="high"' if hero else ' loading="lazy"')+'>'
    if hero:return '<figure class="article-cover">'+img+'<figcaption>'+esc(a['credit'])+'</figcaption></figure>'
    return f'<a class="news-cover" href="{prefix}{href(m)}" aria-label="{esc(m["title"])}">{img}</a>'
def card(m,prefix='',feature=False):
    visual=cover(m,prefix)
    if not visual and feature and m.get('highlights'):
        visual='<div class="news-figures" aria-label="Key figures">'+''.join('<div><strong>'+esc(x['value'])+'</strong><small>'+esc(x['label'])+'</small></div>' for x in m['highlights'])+'</div>'
    return f'<article class="news-card"><div class="eyebrow">{esc(m["section"])} · {esc(m["type"])}</div>{visual}<h3><a href="{prefix}{href(m)}">{esc(m["title"])}</a></h3><p>{esc(m["description"])}</p><div class="news-meta">{display_day(m["editorial_date"])} · AGDP Intelligence</div></article>'
def wire_card(x,compact=False):
    if x['section'] not in SECTIONS:raise ValueError('Unknown wire section')
    d=' · '+display_day(x['date']) if x.get('date') else ''
    return f'<article class="news-card external"><div class="eyebrow">{esc(x["section"])} · {esc(x["kind"])}</div><h3><a href="{http(x["url"])}">{esc(x["title"])} <span class="external-arrow" aria-label="External source">↗</span></a></h3>'+('' if compact or not x.get('context') else '<p>'+esc(x['context'])+'</p>')+f'<div class="news-meta">{esc(x["source"])}{d}</div></article>'
def ribbon(items):
    if not items:return ''
    return '<section class="news-ribbon" aria-label="Latest news"><div class="ribbon-label">Latest<br><span>From the wire</span></div><div class="ribbon-items">'+''.join(wire_card(x,True) for x in items[:4])+'</div></section>'
def section_head(title,description='',link=None):
    return '<div class="news-section-head"><h2>'+esc(title)+'</h2>'+('<p>'+esc(description)+'</p>' if description else '')+('<a href="'+esc(link)+'">View all →</a>' if link else '')+'</div>'
def market_ticker():
    return "<div class=\"market-band\"><div class=\"intel-inner\"><details class=\"market-ticker\" open><summary><span class=\"market-label\">MARKET WATCH</span><small>Precious metals &amp; equities</small></summary><div class=\"market-quotes\"><div class=\"tradingview-widget-container\"><div class=\"tradingview-widget-container__widget\"></div><div class=\"tradingview-widget-copyright\"><a href=\"https://www.tradingview.com/markets/\" rel=\"noopener nofollow\" target=\"_blank\">TradingView</a></div><script type=\"text/javascript\" src=\"https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js\" async>{\"symbols\":[{\"proName\":\"OANDA:XAUUSD\",\"description\":\"Gold · USD/oz\"},{\"proName\":\"OANDA:XAGUSD\",\"description\":\"Silver · USD/oz\"},{\"proName\":\"OANDA:XPTUSD\",\"description\":\"Platinum · USD/oz\"},{\"proName\":\"OANDA:XPDUSD\",\"description\":\"Palladium · USD/oz\"},{\"proName\":\"SIX:CFR\",\"description\":\"Richemont\"},{\"proName\":\"EURONEXT:MC\",\"description\":\"LVMH\"},{\"proName\":\"EURONEXT:KER\",\"description\":\"Kering\"},{\"proName\":\"OMXCOP:PNDORA\",\"description\":\"Pandora\"},{\"proName\":\"NYSE:SIG\",\"description\":\"Signet\"},{\"proName\":\"HKEX:1929\",\"description\":\"Chow Tai Fook\"}],\"showSymbolLogo\":false,\"isTransparent\":true,\"displayMode\":\"adaptive\",\"colorTheme\":\"light\",\"locale\":\"en\"}</script></div><p class=\"market-source\">Metals · USD/troy oz &nbsp;|&nbsp; Equities · local currency &nbsp;|&nbsp; Exchange delays may apply.</p><noscript><p>Enable JavaScript or follow the market data link for quotes.</p></noscript></div></details></div></div>"

def is_report(m):
    return m.get('genre')=='report' or m.get('type','').strip().casefold() in {
        'report','research report','market monitor','intelligence briefing','market review','sector outlook','state of jewellery'
    }
def newspaper(items,wire):
    news=[m for m in items if not is_report(m)]
    reports=[m for m in items if is_report(m)]
    top=''
    if news:
        lead=news[0];secondary=news[1:5];left=secondary[::2];right=secondary[1::2]
        variant='three' if right else 'two' if left else 'one'
        top+=section_head('The edition','Original reporting & analysis')
        top+=f'<section class="news-opening news-opening-{variant}">'
        if left:top+='<div class="news-secondary">'+''.join(card(m,feature=True) for m in left)+'</div>'
        top+='<div class="news-lead">'+card(lead,feature=True)+'</div>'
        if right:top+='<div class="news-secondary news-secondary-right">'+''.join(card(m,feature=True) for m in right)+'</div>'
        top+='</section>'
    rest=news[5:]
    if rest:top+=section_head('More news','', 'archive/index.html')+'<div class="news-grid">'+''.join(card(m) for m in rest[:9])+'</div>'
    if reports:
        top+='<section class="news-research">'+section_head('Research & reports','Original AGDP Intelligence reports','archive/index.html')+'<div class="news-grid">'+''.join(card(m,feature=True) for m in reports[:6])+'</div></section>'
    return top
def footer_wire(wire):
    external=sorted(wire['items'],key=lambda x:x.get('date',''),reverse=True)
    if not external:return ''
    return '<section class="news-ribbon news-footer-wire" aria-label="Latest news from external sources"><div class="ribbon-label">Latest<br><span>From the wire</span></div><div class="ribbon-items">'+''.join(wire_card(x,True) for x in external)+'</div></section>'

def validate(m):
    for k in ('id','title','section','type','language','slug','status','author','editorial_date','description','lede','sources'):
        if not m.get(k):raise ValueError('Missing field '+k)
    if m['section'] not in SECTIONS or m['language']!='en' or not re.fullmatch(r'[a-z0-9]+(?:-[a-z0-9]+)*',m['slug']):raise ValueError('Invalid section/language/slug')
    if m['status'] not in ('ready_for_review','approved','published','draft'):raise ValueError('Invalid status')
    day(m['editorial_date'])
    for s in m['sources']:http(s['url'])
def build(repo,out,preview):
    if out.exists() and any(out.iterdir()):raise ValueError('Output must be an empty directory; never overwrite live site')
    out.mkdir(parents=True,exist_ok=True)
    store=repo/'agdp-intelligence';release=read(store/'release.json')
    if not preview and release.get('enabled') is not True:raise ValueError('Public release not authorized')
    approved=release.get('articles',{});items=[];seen=set();versions={};dirs={}
    for p in sorted((store/'content').glob('*/meta.json')):
        m=read(p);validate(m)
        if p.parent.name!=m['id'] or m['id'] in seen:raise ValueError('Duplicate or mismatched ID')
        seen.add(m['id']);fp=fingerprint(p.parent,m);versions[m['id']]=fp
        if preview:
            if m['status']=='draft':continue
        else:
            a=approved.get(m['id'])
            if not a:continue
            if a.get('sha256')!=fp:raise ValueError('Approved version changed: '+m['id'])
            m['published_at']=a['published_at'];t=dt.datetime.fromisoformat(m['published_at'].replace('Z','+00:00'))
            if t.tzinfo is None or t>dt.datetime.now(dt.timezone.utc):raise ValueError('Invalid release timestamp')
        if any(href(x)==href(m) for x in items):raise ValueError('Duplicate route '+href(m))
        items.append(m);dirs[m['id']]=p.parent
    if not preview and set(approved)-{m['id'] for m in items}:raise ValueError('Missing approved article')
    items.sort(key=lambda m:(m.get('published_at',m['editorial_date']),m['id']),reverse=True)
    shutil.copytree(repo/'intelligence/assets',out/'assets',dirs_exist_ok=True)
    if preview:
        for name in ('agdp-site.css','AGDPLogo.png'):
            shutil.copyfile(repo/name,out.parent/name)
    for m in items:
        p=dirs[m['id']];rel=href(m);assets={}
        if m.get('cover'):
            cv=m['cover'];fn=filename(cv['file'])
            if fn not in {a['file'] for a in m.get('assets',[])} or not cv.get('alt') or not cv.get('credit') or int(cv['width'])<=0 or int(cv['height'])<=0:raise ValueError('Invalid cover metadata '+m['id'])
        for a in m.get('assets',[]):
            name=filename(a['file'])
            if Path(name).suffix.lower() not in ('.png','.jpg','.jpeg','.webp','.gif'):raise ValueError('Only raster image assets supported initially')
            dest=out/'assets'/m['id']/name;dest.parent.mkdir(parents=True,exist_ok=True);shutil.copyfile(p/'assets'/name,dest);assets['assets/'+name]='../assets/'+m['id']+'/'+name
        date_label=display_day(m.get('published_at',m['editorial_date'])[:10])
        sources='<h2>Sources</h2><ul>'+''.join(f'<li><a href="{http(s["url"])}">{esc(s["name"])}</a></li>' for s in m['sources'])+'</ul>'
        related=[x for x in items if x['id']!=m['id'] and x['section']==m['section']][:3]
        related_html='<h2>Related reading</h2><div class="wire">'+''.join(card(x,'../') for x in related)+'</div>' if related else ''
        article=f'<article class="article"><div class="eyebrow">{esc(m["section"])} · {esc(m["type"])} · {date_label}</div><h1>{esc(m["title"])}</h1><p class="lede">{esc(m["lede"])}</p><p class="byline">{esc(m["author"])}</p>'+cover(m,'../',True)+markdown((p/'article.md').read_text(encoding='utf-8'),assets)+sources+related_html+'</article>'
        write(out/rel,layout(repo,m['title'],m['description'],rel,article,preview,article_meta=m))
    wire=read(store/'wire'/'curated.json')
    # Only explicit reviewed link selection, never the raw feed archive.
    if not preview:
        actual=hashlib.sha256((store/'wire'/'curated.json').read_bytes()).hexdigest()
        if release.get('wire_sha256')!=actual:wire={'items':[],'reading_room':[]}
    home=newspaper(items,wire)
    # Retain previous category URLs as short, noindex redirects. Article routes stay permanent.
    for section in SECTIONS:
        rel=section.lower()+'/index.html'
        target='../archive/index.html'
        redirect='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url='+target+'"><title>Archive | AGDP Intelligence</title></head><body><p><a href="'+target+'">Browse the Intelligence archive</a></p></body></html>'
        write(out/rel,redirect)
    write(out/'index.html',layout(repo,'Intelligence','International jewellery industry, precious metals, gems, design and research.','index.html',home,preview,home=True,footer_links=footer_wire(wire)))
    listing=''.join(card(m,'../') for m in items)
    write(out/'archive/index.html',layout(repo,'Archive','All articles in this edition.','archive/index.html','<h1 class="news-category-title">Archive</h1><div class="archive-list">'+listing+'</div>',preview))
    search='<h1>Search</h1><label for="q">Search titles and descriptions</label><input id="q" type="search"><p id="count" aria-live="polite"></p><div id="results" class="wire">'+listing+'</div><script src="../assets/search.js" defer></script>'
    write(out/'search/index.html',layout(repo,'Search','Search Intelligence articles.','search/index.html',search,preview))
    write(out/'assets/search.js',"const q=document.getElementById('q'), cards=[...document.querySelectorAll('#results article')];const initial=new URLSearchParams(window.location.search).get('q')||'';q.value=initial;const head=document.getElementById('intel-search-q');if(head)head.value=initial;function filter(){let n=0;for(const c of cards){c.hidden=!c.textContent.toLowerCase().includes(q.value.toLowerCase().trim());if(!c.hidden)n++;}document.getElementById('count').textContent=n+' results';}q.addEventListener('input',filter);filter();\n")
    # Preview feed and sitemap intentionally contain no unpublished articles.
    rss=ET.Element('rss',version='2.0');channel=ET.SubElement(rss,'channel')
    for tag,value in [('title','AGDP Intelligence'),('link',DOMAIN+'/intelligence/'),('description','Jewellery industry and material research')]:ET.SubElement(channel,tag).text=value
    urls=ET.Element('urlset',xmlns='http://www.sitemaps.org/schemas/sitemap/0.9')
    if not preview:
        for m in items:
            url=DOMAIN+'/intelligence/'+href(m);node=ET.SubElement(channel,'item')
            for tag,val in [('title',m['title']),('link',url),('guid',url),('description',m['description']),('pubDate',format_datetime(dt.datetime.fromisoformat(m['published_at'].replace('Z','+00:00'))))]:ET.SubElement(node,tag).text=val
        for rel in ['index.html']+[s.lower()+'/index.html' for s in SECTIONS]+['archive/index.html']+[href(m) for m in items]:
            ET.SubElement(ET.SubElement(urls,'url'),'loc').text=DOMAIN+'/intelligence/'+('' if rel=='index.html' else rel)
    for name,node in [('feed.xml',rss),('sitemap.xml',urls)]:ET.ElementTree(node).write(out/name,encoding='utf-8',xml_declaration=True)
    return {'mode':'preview' if preview else 'public','articles':len(items),'routes':[href(m) for m in items],'versions':versions}
if __name__=='__main__':
    ap=argparse.ArgumentParser();ap.add_argument('--repo',type=Path,default=Path('.'));ap.add_argument('--out',required=True,type=Path);ap.add_argument('--mode',choices=['preview','public'],required=True);args=ap.parse_args()
    if args.out.resolve()==args.repo.resolve() or args.repo.resolve() in args.out.resolve().parents and args.out.resolve()==(args.repo/'intelligence').resolve():raise SystemExit('Use a separate output directory')
    print(json.dumps(build(args.repo,args.out,args.mode=='preview'),indent=2))
