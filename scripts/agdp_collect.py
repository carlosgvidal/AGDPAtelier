#!/usr/bin/env python3
"""Link-only RSS/Atom collector. Adapted from EL DELTA collection principles."""
import argparse, concurrent.futures, datetime as dt, email.utils, hashlib, json, os, re
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlsplit, urlunsplit, parse_qsl, urlencode
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET
UTC=dt.timezone.utc
LIMIT=4_000_000
TRACKING={'fbclid','gclid','mc_cid','mc_eid','utm_source','utm_medium','utm_campaign'}
def stamp(): return dt.datetime.now(UTC).isoformat(timespec='seconds')
def canonical(url):
    p=urlsplit(url)
    if p.scheme not in ('http','https') or not p.hostname or p.username or p.password: raise ValueError('Invalid public URL')
    return urlunsplit((p.scheme.lower(),p.netloc.lower(),p.path or '/',urlencode([(k,v) for k,v in parse_qsl(p.query,keep_blank_values=True) if not k.lower().startswith('utm_') and k.lower() not in TRACKING]),''))
def date(value):
    if not value: return None
    for parser in (lambda v:dt.datetime.fromisoformat(v.replace('Z','+00:00')),email.utils.parsedate_to_datetime):
        try:
            d=parser(value)
            if d.tzinfo is not None: return d.astimezone(UTC).isoformat(timespec='seconds')
        except (TypeError,ValueError,OverflowError): pass
    return None
class Discovery(HTMLParser):
    def __init__(self): super().__init__();self.feeds=[]
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='link' and 'alternate' in a.get('rel','').lower().split() and a.get('type') in ('application/rss+xml','application/atom+xml') and a.get('href'): self.feeds.append(a['href'])
def fetch(url):
    url=canonical(url)
    with urlopen(Request(url,headers={'User-Agent':'AGDP-Intelligence/0.1 (RSS link monitoring)','Accept':'application/rss+xml, application/atom+xml, application/xml, text/xml, text/html;q=0.5'}),timeout=12) as response:
        data=response.read(LIMIT+1)
        if len(data)>LIMIT: raise ValueError('Response exceeds byte limit')
        return data,canonical(response.geturl())
def local(tag):return tag.rsplit('}',1)[-1]
def parse(data,base,source):
    if re.search(br'<!\s*(DOCTYPE|ENTITY)\b',data,re.I):raise ValueError('DTD/entity not permitted')
    root=ET.fromstring(data)
    if local(root.tag) not in ('rss','feed','RDF'):raise ValueError('Not RSS/Atom')
    found=[]
    for item in root.iter():
        if local(item.tag) not in ('entry','item'):continue
        fields={};link=None
        for child in item:
            key=local(child.tag)
            if key=='link':
                if child.attrib.get('rel','alternate')=='alternate':link=child.attrib.get('href') or child.text or link
            elif key in ('title','pubDate','published','updated','date'):fields.setdefault(key,''.join(child.itertext()).strip())
        title=' '.join(fields.get('title','').split())[:500]
        if not link or not title:continue
        try:url=canonical(urljoin(base,link.strip()))
        except ValueError:continue
        found.append({'id':hashlib.sha256(url.encode()).hexdigest()[:24],'title':title,'url':url,'source_id':source['id'],'source':source['name'],'section':source['section'],'published_at':date(fields.get('published') or fields.get('pubDate') or fields.get('date')),'updated_at':date(fields.get('updated')),'retrieved_at':stamp()})
    return found[:250]
def collect(source):
    try:
        url=source.get('feed')
        if not url:
            data,base=fetch(source['url']);d=Discovery();d.feed(data.decode('utf-8','replace'))
            if not d.feeds:return [],{'id':source['id'],'state':'no_discovered_feed'}
            url=urljoin(base,d.feeds[0])
        data,base=fetch(url);items=parse(data,base,source)
        return items,{'id':source['id'],'state':'ok','feed':base,'items':len(items)}
    except Exception as e:return [],{'id':source['id'],'state':'error','error':str(e)[:300]}
def atomic(path,obj):
    path.parent.mkdir(parents=True,exist_ok=True);tmp=path.with_suffix('.tmp');tmp.write_text(json.dumps(obj,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');os.replace(tmp,path)
def main():
    ap=argparse.ArgumentParser();ap.add_argument('catalog',type=Path);ap.add_argument('out',type=Path);args=ap.parse_args()
    sources=json.loads(args.catalog.read_text())['sources'];active=[s for s in sources if s['mode'] in ('feed','discover')]
    old=args.out/'archive.json';archive=json.loads(old.read_text()) if old.exists() else {'records':{}}
    status=[];new=0
    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        for items,health in pool.map(collect,active):
            status.append(health)
            for item in items:
                if item['id'] not in archive['records']:archive['records'][item['id']]=item;new+=1
    atomic(old,archive);ok=sum(x['state']=='ok' for x in status)
    atomic(args.out/'status.json',{'collected_at':stamp(),'new':new,'total':len(archive['records']),'sources':status,'manual_sources':len(sources)-len(active),'healthy_feeds':ok})
    print(f'{new} new links, {len(archive["records"])} archived, {ok} feeds parsed')
    if active and not ok: raise SystemExit(2)
if __name__=='__main__':main()
