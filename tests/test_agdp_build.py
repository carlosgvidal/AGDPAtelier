import sys,unittest,tempfile,json,shutil
from pathlib import Path
from xml.etree import ElementTree as ET
sys.path.insert(0,str(Path(__file__).resolve().parents[1]/'scripts'))
from agdp_build import build,markdown,href,fingerprint,read,newspaper,footer_wire
ROOT=Path(__file__).resolve().parents[1]
class BuildTests(unittest.TestCase):
 def test_preview(self):
  with tempfile.TemporaryDirectory() as tmp:
   out=Path(tmp)/'site';r=build(ROOT,out,True)
   self.assertGreaterEqual(r['articles'],1)
   self.assertIn('noindex,nofollow',(out/'index.html').read_text())
   for page in out.rglob('*.html'):
    s=page.read_text()
    if 'http-equiv="refresh"' in s:continue
    self.assertIn('class="site-header"',s);self.assertIn('AGDPLogo.png',s);self.assertIn('agdp-site.css',s);self.assertIn('Singular Works',s);self.assertIn('Commissions',s);self.assertIn('class="site-footer"',s);self.assertIn('aria-label="Intelligence topics"',s);self.assertNotIn('class="masthead"',s)
   self.assertTrue((out.parent/'AGDPLogo.png').exists())
   home=(out/'index.html').read_text();self.assertIn('news-opening',home);self.assertIn('news-ribbon',home);self.assertIn('market-ticker',home);self.assertIn('market-band',home);self.assertIn('role="search"',home);self.assertIn('name="q"',home);self.assertNotIn('Editorial preview — not published.',home);self.assertNotIn('>Search</a>',home);self.assertIn('URLSearchParams',(out/'assets/search.js').read_text());self.assertIn('OANDA:XAGUSD',home);self.assertLess(home.index('market-ticker'),home.index('news-opening'));self.assertLess(home.index('news-opening'),home.index('news-ribbon'));self.assertNotIn('Reporting and documents from other sources.',home);self.assertNotIn('Research &amp; reference',home);self.assertLess(home.index('intel-disclosure'),home.index('news-footer-wire'));self.assertIn('news-lead',home)
   self.assertIn('312.9',(out/'markets/gold-jewellery-volume-value-q3-2026.html').read_text())
   self.assertEqual(len(ET.parse(out/'feed.xml').findall('./channel/item')),0)
   self.assertTrue((out/'search/index.html').exists())
   self.assertIn('url=../archive/index.html',(out/'research/index.html').read_text())
   self.assertNotIn('class="news-cover"',home);self.assertNotIn('class="article-cover"',(out/'markets/gold-jewellery-volume-value-q3-2026.html').read_text());self.assertNotIn('class="news-figures"',home);self.assertLessEqual(home.count('class="news-card external"'),4)
   self.assertTrue((out/'assets/AGDP-20261202-001/editorial-cover.webp').exists())
   self.assertNotIn('>Markets</a><a href=',home)
   self.assertIn('archive-list',(out/'archive/index.html').read_text())
 def test_original_first_layout(self):
  m=read(ROOT/'agdp-intelligence/content/AGDP-20261202-001/meta.json')
  news=[dict(m,id='TEST-'+str(i),slug='test-'+str(i),title='Original '+str(i),genre='news') for i in range(4)]
  report=dict(m,id='TEST-REPORT',slug='test-report',title='Original report',genre='report')
  w={'items':[{'title':'External source','source':'Publisher','url':'https://example.org/news','section':'Industry','kind':'news','date':'2026-12-02'}],'reading_room':[]}
  s=newspaper(news+[report],w)
  self.assertIn('news-opening-three',s);self.assertIn('news-secondary-right',s)
  self.assertNotIn('External source',s);self.assertIn('Research &amp; reports',s)
  self.assertIn('Original report',s.split('news-research',1)[1])
  self.assertNotIn('>Original report</a>',s.split('news-research',1)[0])
  self.assertIn('External source',footer_wire(w))
  crowded={'items':[dict(w['items'][0],title='External '+str(i),date='2026-12-0'+str(i+1)) for i in range(6)]}
  self.assertEqual(footer_wire(crowded).count('class="news-card external"'),4)
  self.assertNotIn('External 0',footer_wire(crowded))
  self.assertIn('news-opening-two',newspaper(news[:2],w))
  self.assertNotIn('news-secondary-right',newspaper(news[:2],w))
  self.assertNotIn('news-research',newspaper(news[:2],w))
  self.assertIn('news-opening-one',newspaper(news[:1],w))
 def test_public_locked(self):
  with tempfile.TemporaryDirectory() as tmp:
   with self.assertRaises(ValueError):build(ROOT,Path(tmp)/'site',False)
 def test_escape(self):self.assertIn('&lt;script&gt;',markdown('<script>alert(1)</script>',{}))
 def test_link(self):
  with self.assertRaises(ValueError):markdown('[bad](javascript:alert)',{})
 def test_asset(self):
  with self.assertRaises(ValueError):markdown('![test](assets/a.png)',{})
 def test_public_approval_and_revision(self):
  with tempfile.TemporaryDirectory() as tmp:
   repo=Path(tmp)/'repo';shutil.copytree(ROOT/'agdp-intelligence',repo/'agdp-intelligence');shutil.copytree(ROOT/'intelligence/assets',repo/'intelligence/assets')
   for name in ('agdp-header.html','agdp-footer.html','agdp-site.css','AGDPLogo.png'):shutil.copyfile(ROOT/name,repo/name)
   p=repo/'agdp-intelligence/content/AGDP-20261202-001';m=read(p/'meta.json')
   import datetime
   (repo/'agdp-intelligence/release.json').write_text(json.dumps({'enabled':True,'articles':{m['id']:{'sha256':fingerprint(p,m),'published_at':'2020-01-01T00:00:00Z'}}}))
   out=Path(tmp)/'public';r=build(repo,out,False)
   self.assertEqual(r['articles'],1);self.assertEqual(len(ET.parse(out/'feed.xml').findall('./channel/item')),1)
   self.assertNotIn('Editorial preview',(out/'index.html').read_text())
   (p/'article.md').write_text('changed')
   with self.assertRaises(ValueError):build(repo,Path(tmp)/'changed',False)
if __name__=='__main__':unittest.main()
